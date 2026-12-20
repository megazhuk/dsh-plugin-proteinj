import test from 'node:test'
import assert from 'node:assert/strict'
import { roundStepState } from '../client/src/progress.js'

test('round step dots use one dot per short cycle and fill as turns complete', () => {
  assert.deepEqual(roundStepState({ roundsTotal: 1, roundsRemaining: 1 }), { total: 1, remaining: 1, filled: 0 })
  assert.deepEqual(roundStepState({ roundsTotal: 3, roundsRemaining: 2 }), { total: 3, remaining: 2, filled: 1 })
  assert.deepEqual(roundStepState({ roundsTotal: 5, roundsRemaining: 1 }), { total: 5, remaining: 1, filled: 4 })
})

test('round step dots cap at five and start filling during the last five turns', () => {
  assert.deepEqual(roundStepState({ roundsTotal: 10, roundsRemaining: 5 }), { total: 5, remaining: 5, filled: 0 })
  assert.deepEqual(roundStepState({ roundsTotal: 10, roundsRemaining: 1 }), { total: 5, remaining: 1, filled: 4 })
  assert.deepEqual(roundStepState({ roundsRemaining: 2 }), { total: 5, remaining: 2, filled: 3 })
})
