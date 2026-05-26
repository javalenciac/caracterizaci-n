(function () {
  const t = window.GOYN_TRANSFORM;

  function frequency(rows, item) {
    const counts = new Map();
    let validRespondents = 0;
    rows.forEach((record) => {
      const raw = t.getCell(record.values, item.col);
      if (t.isMissing(raw)) return;
      validRespondents += 1;
      const values = item.multi ? t.splitMultiple(raw) : [t.normalizeCategory(raw)];
      values.filter(Boolean).forEach((value) => {
        counts.set(value, (counts.get(value) || 0) + 1);
      });
    });
    const total = validRespondents;
    let entries = Array.from(counts, ([label, count]) => ({
      label,
      count,
      percent: total ? (count / total) * 100 : 0
    })).sort((a, b) => b.count - a.count || a.label.localeCompare(b.label, 'es'));
    if (item.top && entries.length > item.top) {
      const keep = entries.slice(0, item.top);
      const rest = entries.slice(item.top);
      const otherCount = rest.reduce((sum, row) => sum + row.count, 0);
      keep.push({
        label: 'Otras respuestas',
        count: otherCount,
        percent: total ? (otherCount / total) * 100 : 0
      });
      entries = keep;
    }
    return {
      label: item.label,
      col: item.col,
      total,
      entries,
      isMulti: Boolean(item.multi)
    };
  }

  function summarizeNumbers(values) {
    const n = values.length;
    if (!n) {
      return { n: 0, mean: null, sd: null, min: null, max: null };
    }
    const mean = values.reduce((sum, value) => sum + value, 0) / n;
    const variance = n > 1
      ? values.reduce((sum, value) => sum + Math.pow(value - mean, 2), 0) / (n - 1)
      : 0;
    return {
      n,
      mean,
      sd: Math.sqrt(variance),
      min: Math.min(...values),
      max: Math.max(...values)
    };
  }

  function ordinal(rows, items, scale) {
    return items.map((item) => {
      const values = rows.map((record) => t.toNumber(t.getCell(record.values, item.col)))
        .filter((value) => value !== null && value >= scale.min && value <= scale.max);
      return { label: item.label, col: item.col, ...summarizeNumbers(values) };
    });
  }

  function mode(rows, col) {
    const result = frequency(rows, { col, label: '', top: 1 });
    return result.entries[0] || null;
  }

  function formatNumber(value, digits) {
    if (value === null || value === undefined || Number.isNaN(value)) return 'Sin datos';
    return Number(value).toLocaleString('es-CO', {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits
    });
  }

  function percentage(value) {
    if (value === null || value === undefined || Number.isNaN(value)) return '0%';
    return `${formatNumber(value, 1)}%`;
  }

  window.GOYN_STATS = {
    frequency,
    ordinal,
    mode,
    summarizeNumbers,
    formatNumber,
    percentage
  };
})();
