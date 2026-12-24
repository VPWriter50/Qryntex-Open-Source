import { test } from 'node:test';
import * as assert from 'node:assert/strict';
import { fitLinearForecast } from './forecast';

test('linear forecast recovers a perfect linear trend', () => {
  const result = fitLinearForecast([1, 3, 5], 2);
  assert.equal(result.slope, 2);
  assert.deepEqual(result.predictions, [7, 9]);
});

test('forecast rejects insufficient or invalid observations', () => {
  assert.throws(() => fitLinearForecast([1]), RangeError);
  assert.throws(() => fitLinearForecast([1, Number.NaN]), RangeError);
  assert.throws(() => fitLinearForecast([1, 2], 0), RangeError);
});
