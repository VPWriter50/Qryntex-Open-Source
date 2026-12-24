import type { OptimizationWorkItem } from './optimization';

const MAX_ROWS = 500;
const REQUIRED_HEADERS = ['supplier', 'amount', 'dueindays', 'importance'] as const;

function parseRows(source: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let quoted = false;
  for (let index = 0; index < source.length; index += 1) {
    const char = source[index];
    if (quoted) {
      if (char === '"' && source[index + 1] === '"') { field += '"'; index += 1; }
      else if (char === '"') quoted = false;
      else field += char;
    } else if (char === '"' && field.length === 0) quoted = true;
    else if (char === ',') { row.push(field.trim()); field = ''; }
    else if (char === '\n') { row.push(field.trim()); if (row.some((cell) => cell.length)) rows.push(row); row = []; field = ''; }
    else if (char !== '\r') field += char;
  }
  if (quoted) throw new Error('CSV contains an unclosed quoted field.');
  row.push(field.trim());
  if (row.some((cell) => cell.length)) rows.push(row);
  return rows;
}

export function parseObligationsCsv(source: string): OptimizationWorkItem[] {
  if (typeof source !== 'string' || !source.trim()) throw new Error('CSV file is empty.');
  if (source.length > 1_000_000) throw new Error('CSV file exceeds the 1 MB limit.');
  const rows = parseRows(source);
  if (rows.length < 2) throw new Error('CSV needs a header row and at least one obligation.');
  const headers = rows[0].map((header) => header.toLowerCase().replace(/[ _-]/g, ''));
  const indexes = REQUIRED_HEADERS.map((header) => headers.indexOf(header));
  if (indexes.some((index) => index < 0)) throw new Error('Required columns: supplier, amount, dueInDays, importance.');
  const dataRows = rows.slice(1);
  if (dataRows.length > MAX_ROWS) throw new Error(`CSV is limited to ${MAX_ROWS} obligations.`);
  return dataRows.map((cells, index) => {
    const rowNumber = index + 2;
    const supplier = cells[indexes[0]]?.trim() ?? '';
    const amount = Number(cells[indexes[1]]);
    const dueInDays = Number(cells[indexes[2]]);
    const importance = Number(cells[indexes[3]]);
    if (!supplier || supplier.length > 160) throw new Error(`Row ${rowNumber}: supplier is required (maximum 160 characters).`);
    if (!Number.isFinite(amount) || amount <= 0 || amount > 1_000_000_000_000) throw new Error(`Row ${rowNumber}: amount must be a positive number no greater than 1 trillion.`);
    if (!Number.isInteger(dueInDays) || dueInDays < 0 || dueInDays > 3650) throw new Error(`Row ${rowNumber}: dueInDays must be a whole number from 0 to 3650.`);
    if (!Number.isInteger(importance) || importance < 1 || importance > 10) throw new Error(`Row ${rowNumber}: importance must be a whole number from 1 to 10.`);
    return { id: `csv-${index + 1}`, supplier, amount, dueInDays, importance };
  });
}

export function exportObligationsCsv(items: OptimizationWorkItem[]): string {
  const escape = (value: string | number) => {
    const text = String(value);
    return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  };
  return [
    'supplier,amount,dueInDays,importance',
    ...items.map((item) => [item.supplier, item.amount, item.dueInDays, item.importance].map(escape).join(',')),
  ].join('\n');
}
