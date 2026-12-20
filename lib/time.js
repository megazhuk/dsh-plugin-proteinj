/** Time helpers for proteinj. All stored instants are UTC milliseconds. */

const zoneFormatters = new Map()

/** Largest delay one Node.js setTimeout call accepts without clamping to 1 ms. */
export const MAX_TIMER_DELAY_MS = 2_147_483_647

/** One safe timer step; callers must re-arm when the returned delay ends before the deadline. */
export function timerStepDelay(dueAt, now = Date.now()) {
  if (!Number.isFinite(dueAt)) return null
  return Math.min(MAX_TIMER_DELAY_MS, Math.max(0, dueAt - now))
}

function formatterFor(timeZone) {
  let formatter = zoneFormatters.get(timeZone)
  if (!formatter) {
    formatter = new Intl.DateTimeFormat('en-CA', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hourCycle: 'h23',
    })
    zoneFormatters.set(timeZone, formatter)
  }
  return formatter
}

export function isValidTimeZone(value) {
  if (typeof value !== 'string' || value.length === 0) return false
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: value }).format(new Date())
    return true
  } catch {
    return false
  }
}

/** Wall-clock fields for one instant in an IANA zone. */
export function zonedParts(epochMs, timeZone) {
  const values = {}
  for (const part of formatterFor(timeZone).formatToParts(new Date(epochMs))) {
    if (part.type !== 'literal') values[part.type] = Number(part.value)
  }
  return {
    year: values.year,
    month: values.month,
    day: values.day,
    hour: values.hour,
    minute: values.minute,
    second: values.second,
  }
}

/** Convert a wall-clock time in an IANA zone to a UTC instant. */
export function zonedDateTimeToEpoch(year, month, day, hour, minute, timeZone) {
  const wanted = Date.UTC(year, month - 1, day, hour, minute, 0, 0)
  let instant = wanted
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const observed = zonedParts(instant, timeZone)
    const observedAsUtc = Date.UTC(
      observed.year,
      observed.month - 1,
      observed.day,
      observed.hour,
      observed.minute,
      observed.second,
    )
    const adjustment = wanted - observedAsUtc
    if (adjustment === 0) break
    instant += adjustment
  }
  const observed = zonedParts(instant, timeZone)
  if (
    observed.year === year
    && observed.month === month
    && observed.day === day
    && observed.hour === hour
    && observed.minute === minute
  ) return instant

  // The requested wall-clock time does not exist (a spring-forward gap).
  // Resolve it forward by shifting over the gap rather than oscillating
  // around the two possible UTC offsets and returning an earlier local time.
  const offsets = new Set()
  for (const probe of [wanted - 86_400_000, wanted, wanted + 86_400_000]) {
    const parts = zonedParts(probe, timeZone)
    offsets.add(Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute, parts.second) - probe)
  }
  return Math.max(...Array.from(offsets, offset => wanted - offset))
}

/** Parse HH:MM, rejecting impossible clock values. */
export function parseClock(value) {
  if (typeof value !== 'string') return null
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(value)
  return match ? { hour: Number(match[1]), minute: Number(match[2]) } : null
}

/**
 * First daily occurrence strictly after `afterMs` in the rule's zone.
 * `time` is local HH:MM. Returns null for invalid input.
 */
export function nextDailyOccurrence(time, timeZone, afterMs) {
  const clock = parseClock(time)
  if (!clock || !isValidTimeZone(timeZone)) return null
  const localNow = zonedParts(afterMs, timeZone)
  const base = Date.UTC(localNow.year, localNow.month - 1, localNow.day)
  for (let offset = 0; offset < 4; offset += 1) {
    const day = new Date(base + offset * 86_400_000)
    const candidate = zonedDateTimeToEpoch(
      day.getUTCFullYear(),
      day.getUTCMonth() + 1,
      day.getUTCDate(),
      clock.hour,
      clock.minute,
      timeZone,
    )
    if (candidate > afterMs) return candidate
  }
  return null
}

/** First interval occurrence strictly after `afterMs`, never crossing more than one step. */
export function firstIntervalOccurrence(anchorMs, intervalMs, afterMs, includeAnchor = false) {
  if (!Number.isFinite(anchorMs) || !Number.isFinite(intervalMs) || intervalMs <= 0) return null
  if (includeAnchor && anchorMs > afterMs) return anchorMs
  if (afterMs < anchorMs) return anchorMs
  const steps = Math.max(1, Math.floor((afterMs - anchorMs) / intervalMs) + 1)
  return anchorMs + steps * intervalMs
}

/** Next occurrence of an existing repeating time rule after a skipped/fired due time. */
export function nextRepeatingDue(rule, afterMs) {
  if (rule.scheduleKind === 'interval') {
    return firstIntervalOccurrence(rule.dueAt, rule.intervalMs, afterMs, false)
  }
  if (rule.scheduleKind === 'daily') {
    return nextDailyOccurrence(rule.time, rule.timezone, afterMs)
  }
  return null
}

export function newRuleDue(mode, input, now, timezone) {
  if (mode === 'after') {
    const delayMs = input.minutes * 60_000
    return { triggerKind: 'time', recurrence: 'once', scheduleKind: 'delay', dueAt: now + delayMs, delayMs }
  }
  if (mode === 'interval') {
    const intervalMs = input.minutes * 60_000
    return {
      triggerKind: 'time',
      recurrence: 'repeat',
      scheduleKind: 'interval',
      dueAt: now + intervalMs,
      intervalMs,
    }
  }
  if (mode === 'at') {
    return {
      triggerKind: 'time',
      recurrence: 'once',
      scheduleKind: 'at',
      dueAt: input.at,
      timezone,
    }
  }
  if (mode === 'daily') {
    const tz = typeof input.timezone === 'string' && isValidTimeZone(input.timezone) ? input.timezone : 'UTC'
    return {
      triggerKind: 'time',
      recurrence: 'repeat',
      scheduleKind: 'daily',
      time: input.time,
      timezone: tz,
      dueAt: nextDailyOccurrence(input.time, tz, now),
    }
  }
  if (mode === 'afterRounds') {
    return {
      triggerKind: 'round',
      recurrence: 'once',
      scheduleKind: 'afterRounds',
      roundsTotal: input.rounds,
      roundsRemaining: input.rounds,
    }
  }
  if (mode === 'everyRounds') {
    return {
      triggerKind: 'round',
      recurrence: 'repeat',
      scheduleKind: 'everyRounds',
      roundsTotal: input.rounds,
      roundsRemaining: input.rounds,
    }
  }
  return null
}
