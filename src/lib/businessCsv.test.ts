import test from 'node:test';
import assert from 'node:assert/strict';
import { exportObligationsCsv, parseObligationsCsv } from './businessCsv';

test('parses required obligation fields and normalized headers', () => {
  const items = parseObligationsCsv('Supplier,Amount,Due In Days,Importance\nRent,1200,2,9\n');
  assert.deepEqual(items, [{ id: 'csv-1', supplier: 'Rent', amount: 1200, dueInDays: 2, importance: 9 }]);
});

test('supports quoted supplier names with commas and escaped quotes', () => {
  const items = parseObligationsCsv('supplier,amount,dueInDays,importance\n"North, ""East"" Ltd",500,3,7');
  assert.equal(items[0].supplier, 'North, "East" Ltd');
});

test('rejects missing headers, invalid values and oversized row counts', () => {
  assert.throws(() => parseObligationsCsv('supplier,amount\nRent,2'), /Required columns/);
  assert.throws(() => parseObligationsCsv('supplier,amount,dueInDays,importance\nRent,-2,2,9'), /Row 2: amount/);
  assert.throws(() => parseObligationsCsv('supplier,amount,dueInDays,importance\nRent,2,2,11'), /Row 2: importance/);
  const many = 'supplier,amount,dueInDays,importance\n' + Array.from({ length: 501 }, () => 'Rent,1,1,1').join('\n');
  assert.throws(() => parseObligationsCsv(many), /limited to 500/);
});

test('exports portable CSV with safe quoting', () => {
  const csv = exportObligationsCsv([{ id: '1', supplier: 'A, B', amount: 99, dueInDays: 4, importance: 5 }]);
  assert.equal(csv, 'supplier,amount,dueInDays,importance\n"A, B",99,4,5');
  assert.deepEqual(parseObligationsCsv(csv).map(({ supplier, amount }) => ({ supplier, amount })), [{ supplier: 'A, B', amount: 99 }]);
});
