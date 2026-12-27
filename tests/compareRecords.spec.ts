import { test, expect } from '@playwright/test';
import { readFileSync } from 'fs';
import { join } from 'path';
import { compareRecords } from '../utils/compareRecords';

function loadCSV(filePath: string) {
  const content = readFileSync(filePath, 'utf-8').trim();

  const lines = content.split(/\r?\n/);
  const headers = lines[0].split(',');

  return lines.slice(1).map(line => {
    const values = line.split(',');

    return Object.fromEntries(
      headers.map((header, index) => [
        header,
        values[index]
      ])
    );
  });
}

test('Compare expected and actual CSV records', () => {

  const expected = loadCSV(
    join(process.cwd(), 'data', 'expected.csv')
  );

  const actual = loadCSV(
    join(process.cwd(), 'data', 'actual.csv')
  );

  const result = compareRecords(
    expected,
    actual,
    'policy_id'
  );

  console.log(JSON.stringify(result, null, 2));

  expect(result.missing).toEqual(['P1004']);

  expect(result.unexpected).toEqual(['P1006']);

  expect(result.mismatched).toHaveLength(2);

});
