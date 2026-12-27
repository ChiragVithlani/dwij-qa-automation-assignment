
type RecordRow = Record<string, string>;

export function compareRecords(
  expected: RecordRow[],
  actual: RecordRow[],
  key: string
) {
  const missing: string[] = [];
  const unexpected: string[] = [];
  const mismatched: object[] = [];

  // Check duplicate keys
  for (const rows of [expected, actual]) {
    const ids = rows.map(row => row[key]);

    if (ids.some(id => !id) || new Set(ids).size !== ids.length) {
      throw new Error('Duplicate or missing key found');
    }
  }

  // Compare expected records with actual records
  expected.forEach(expectedRow => {
    const id = expectedRow[key];

    const actualRow = actual.find(row => row[key] === id);

    if (!actualRow) {
      missing.push(id);
      return;
    }

    const differences: Record<string, object> = {};

    Object.keys(expectedRow).forEach(field => {
      if (field === key) return;

      const e = expectedRow[field].trim();
      const a = actualRow[field]?.trim() ?? '';

      const equal = !isNaN(Number(e)) && e !== '' &&
                    !isNaN(Number(a)) && a !== ''
        ? Number(e) === Number(a)
        : e.toLowerCase() === a.toLowerCase();

      if (!equal) {
        differences[field] = {
          expected: e,
          actual: a
        };
      }
    });

    if (Object.keys(differences).length > 0) {
      mismatched.push({ key: id, fields: differences });
    }
  });

  // Find unexpected records
  actual.forEach(row => {
    if (!expected.some(item => item[key] === row[key])) {
      unexpected.push(row[key]);
    }
  });

  return { missing, unexpected, mismatched };
}
