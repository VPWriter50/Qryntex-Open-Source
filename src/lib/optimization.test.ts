import { test } from 'node:test';
import * as assert from 'node:assert/strict';
import { runGreedySelection, runSimulatedAnnealing, type OptimizationWorkItem } from './optimization';

const items: OptimizationWorkItem[] = [
  { id: 'rent', supplier: 'Rent', amount: 7000, dueInDays: 2, importance: 10 },
  { id: 'parts', supplier: 'Parts', amount: 18000, dueInDays: 5, importance: 9 },
  { id: 'software', supplier: 'Software', amount: 3500, dueInDays: 7, importance: 7 },
  { id: 'marketing', supplier: 'Marketing', amount: 5000, dueInDays: 28, importance: 2 },
];

test('annealing is deterministic for the same input', () => {
  assert.deepEqual(runSimulatedAnnealing(items, 25000), runSimulatedAnnealing(items, 25000));
});

test('both strategies stay within the supplied budget', () => {
  for (const result of [runGreedySelection(items, 25000), runSimulatedAnnealing(items, 25000)]) {
    assert.ok(result.spent <= 25000);
    assert.ok(result.selected.every((id) => items.some((item) => item.id === id)));
  }
});

test('zero budget selects no positive-cost obligations', () => {
  assert.deepEqual(runSimulatedAnnealing(items, 0), { selected: [], score: 0, spent: 0 });
  assert.equal(runGreedySelection(items, 0).spent, 0);
});

test('invalid budgets are rejected', () => {
  assert.throws(() => runSimulatedAnnealing(items, -1), RangeError);
  assert.throws(() => runGreedySelection(items, Number.NaN), RangeError);
});
