(function () {
  const config = window.GOYN_CONFIG;

  function cleanText(value) {
    if (value === null || value === undefined) return '';
    return String(value)
      .replace(/[\r\n\t]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function normalizeCategory(value) {
    const text = cleanText(value)
      .replace(/^[a-z]\)\s*/i, '')
      .replace(/^\d+[.)]\s*/, '')
      .replace(/\s+,/g, ',')
      .replace(/,\s+/g, ', ');
    return text;
  }

  function isMissing(value) {
    const text = cleanText(value);
    if (!text) return true;
    return config.missingValues.some((missing) => missing.toLowerCase() === text.toLowerCase());
  }

  function toNumber(value) {
    if (isMissing(value)) return null;
    const text = cleanText(value).replace(',', '.');
    const number = Number(text);
    return Number.isFinite(number) ? number : null;
  }

  function splitMultiple(value) {
    if (isMissing(value)) return [];
    return cleanText(value)
      .split(/,(?!\s*\d)/g)
      .map(normalizeCategory)
      .filter(Boolean);
  }

  function getCell(row, col) {
    return row && col >= 0 ? row[col] : '';
  }

  function prepareDataset(matrix) {
    const headers = matrix[0] || [];
    const rows = matrix.slice(1)
      .map((row, rowIndex) => ({ rowIndex: rowIndex + 2, values: row }))
      .filter((item) => !isMissing(getCell(item.values, config.columns.organization)));
    const organizations = Array.from(new Set(rows.map((item) => cleanText(getCell(item.values, config.columns.organization)))))
      .filter(Boolean)
      .sort((a, b) => a.localeCompare(b, 'es'));
    return { headers, rows, organizations };
  }

  function filterByOrganization(dataset, organization) {
    if (!organization) return [];
    return dataset.rows.filter((item) => cleanText(getCell(item.values, config.columns.organization)) === organization);
  }

  window.GOYN_TRANSFORM = {
    cleanText,
    normalizeCategory,
    isMissing,
    toNumber,
    splitMultiple,
    getCell,
    prepareDataset,
    filterByOrganization
  };
})();
