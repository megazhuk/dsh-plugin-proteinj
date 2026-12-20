export function roundStepState(rule) {
  const total = Math.max(1, Math.min(5, Number.isFinite(rule.roundsTotal) ? rule.roundsTotal : 5))
  const remaining = Math.max(0, Math.min(total, rule.roundsRemaining ?? 0))
  return { total, remaining, filled: total - remaining }
}
