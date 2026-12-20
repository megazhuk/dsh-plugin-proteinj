import test from 'node:test'
import assert from 'node:assert/strict'
import {
  firstIntervalOccurrence,
  newRuleDue,
  nextDailyOccurrence,
  nextRepeatingDue,
  parseClock,
  timerStepDelay,
  MAX_TIMER_DELAY_MS,
  zonedParts,
} from '../lib/time.js'

test('clock parsing accepts only real HH:MM values', () => {
  assert.deepEqual(parseClock('08:00'), { hour: 8, minute: 0 })
  assert.deepEqual(parseClock('23:59'), { hour: 23, minute: 59 })
  assert.equal(parseClock('24:00'), null)
  assert.equal(parseClock('8:00'), null)
  assert.equal(parseClock(undefined), null)
})

test('daily occurrence is the next 08:00 Moscow time', () => {
  const before = nextDailyOccurrence('08:00', 'Europe/Moscow', Date.UTC(2026, 11, 20, 4, 0, 0))
  assert.equal(new Date(before).toISOString(), '2026-12-20T05:00:00.000Z')
  const after = nextDailyOccurrence('08:00', 'Europe/Moscow', Date.UTC(2026, 11, 20, 5, 0, 1))
  assert.equal(new Date(after).toISOString(), '2026-12-21T05:00:00.000Z')
})

test('interval skips every missed slot instead of replaying a burst', () => {
  const anchor = Date.UTC(2026, 11, 20, 8, 0, 0)
  assert.equal(firstIntervalOccurrence(anchor, 20 * 60_000, anchor + 20 * 60_000 - 1), anchor + 20 * 60_000)
  // Three hours later the next slot is on the original cadence and strictly in the future.
  assert.equal(firstIntervalOccurrence(anchor, 20 * 60_000, anchor + 3 * 60 * 60_000), anchor + 3 * 60 * 60_000 + 20 * 60_000)
})

test('new rules use expected anchors and recurrence', () => {
  const now = 1_800_000_000_000
  assert.deepEqual(newRuleDue('after', { minutes: 20 }, now, 'UTC'), {
    triggerKind: 'time', recurrence: 'once', scheduleKind: 'delay', dueAt: now + 1_200_000, delayMs: 1_200_000,
  })
  const repeated = newRuleDue('interval', { minutes: 20 }, now, 'UTC')
  assert.equal(repeated.dueAt, now + 1_200_000)
  assert.equal(repeated.intervalMs, 1_200_000)
  assert.equal(repeated.recurrence, 'repeat')
  assert.deepEqual(newRuleDue('afterRounds', { rounds: 5 }, now, 'UTC'), {
    triggerKind: 'round', recurrence: 'once', scheduleKind: 'afterRounds', roundsTotal: 5, roundsRemaining: 5,
  })
  const cyclic = newRuleDue('everyRounds', { rounds: 10 }, now, 'UTC')
  assert.equal(cyclic.recurrence, 'repeat')
  assert.equal(cyclic.roundsTotal, 10)
  assert.equal(cyclic.roundsRemaining, 10)
})

test('next repeating time occurrence never lands in the past', () => {
  const now = 1_800_000_000_000
  const rule = {
    triggerKind: 'time', recurrence: 'repeat', scheduleKind: 'interval',
    dueAt: now, intervalMs: 60_000, updatedAt: now,
  }
  assert.equal(nextRepeatingDue(rule, now), now + 60_000)
  assert.equal(nextRepeatingDue(rule, now + 61_000), now + 120_000)
})

test('the first interval occurrence after an earlier instant is the anchor itself', () => {
  const anchor = 1_800_000_000_000
  assert.equal(firstIntervalOccurrence(anchor, 60_000, anchor - 1), anchor)
  assert.equal(firstIntervalOccurrence(anchor, 60_000, anchor), anchor + 60_000)
})

test('a far-future timer is split into a safe setTimeout step', () => {
  const now = 1_800_000_000_000
  const thirtyDaysLater = now + 30 * 24 * 60 * 60_000
  assert.equal(timerStepDelay(thirtyDaysLater, now), MAX_TIMER_DELAY_MS)
  assert.ok(timerStepDelay(thirtyDaysLater, now) <= 2_147_483_647)
  assert.equal(timerStepDelay(now - 1000, now), 0)
})

test('a daily occurrence in a spring-forward gap moves forward to a valid local time', () => {
  const berlin = nextDailyOccurrence('02:30', 'Europe/Berlin', Date.UTC(2026, 2, 29, 0, 0, 0))
  assert.equal(new Date(berlin).toISOString(), '2026-03-29T01:30:00.000Z')
  assert.equal(zonedParts(berlin, 'Europe/Berlin').hour, 3)
  assert.equal(zonedParts(berlin, 'Europe/Berlin').minute, 30)

  const newYork = nextDailyOccurrence('02:30', 'America/New_York', Date.UTC(2026, 2, 8, 0, 0, 0))
  assert.equal(new Date(newYork).toISOString(), '2026-03-08T07:30:00.000Z')
  assert.equal(zonedParts(newYork, 'America/New_York').hour, 3)
})
