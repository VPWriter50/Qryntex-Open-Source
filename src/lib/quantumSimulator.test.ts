import { test } from 'node:test';
import * as assert from 'node:assert/strict';
import { applyCnot, applyHadamard, initialTwoQubitState, measureProbabilities } from './quantumSimulator';

test('H on q0 followed by CNOT creates a Bell state', () => {
  const state = applyCnot(applyHadamard(initialTwoQubitState(), 0), 0, 1);
  const probabilities = measureProbabilities(state);
  assert.ok(Math.abs(probabilities[0] - 0.5) < 1e-10);
  assert.ok(Math.abs(probabilities[1]) < 1e-10);
  assert.ok(Math.abs(probabilities[2]) < 1e-10);
  assert.ok(Math.abs(probabilities[3] - 0.5) < 1e-10);
  assert.ok(Math.abs(probabilities.reduce((sum, value) => sum + value, 0) - 1) < 1e-10);
});

test('CNOT rejects identical control and target', () => {
  assert.throws(() => applyCnot(initialTwoQubitState(), 1, 1), RangeError);
});
