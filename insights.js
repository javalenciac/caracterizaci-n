(function () {
  const stats = window.GOYN_STATS;

  function levelText(mean, scale) {
    if (mean === null || mean === undefined) return 'sin datos suficientes';
    const span = scale.max - scale.min;
    const relative = span > 0 ? (mean - scale.min) / span : 0;
    if (relative >= 0.78) return 'alta dentro de la escala del instrumento';
    if (relative >= 0.56) return 'media-alta dentro de la escala del instrumento';
    if (relative >= 0.34) return 'intermedia dentro de la escala del instrumento';
    return 'baja dentro de la escala del instrumento';
  }

  function categorical(result) {
    if (!result.total || !result.entries.length) {
      return 'No hay suficientes respuestas válidas para presentar este indicador en la organización seleccionada.';
    }
    const top = result.entries[0];
    const base = result.isMulti ? 'participantes con respuesta válida' : 'respuestas válidas';
    return `En esta organización, la categoría más frecuente es ${top.label}, con ${stats.percentage(top.percent)} de los ${base} y ${top.count} registros.`;
  }

  function ordinal(results, scale) {
    const valid = results.filter((row) => row.n > 0 && row.mean !== null);
    if (!valid.length) {
      return 'No hay suficientes respuestas válidas para presentar este indicador en la organización seleccionada.';
    }
    const ordered = [...valid].sort((a, b) => b.mean - a.mean);
    const top = ordered[0];
    const low = ordered[ordered.length - 1];
    const generalMean = valid.reduce((sum, row) => sum + row.mean, 0) / valid.length;
    return `El promedio general del bloque es ${stats.formatNumber(generalMean, 2)} en una escala de ${scale.min} a ${scale.max}, con mayor valoración en ${top.label} y menor concentración promedio en ${low.label}.`;
  }

  function kpi(rows) {
    if (!rows.length) return 'No hay registros para la organización seleccionada.';
    return `El perfil resume ${rows.length} participantes con respuestas registradas en la organización seleccionada.`;
  }

  window.GOYN_INSIGHTS = { categorical, ordinal, kpi, levelText };
})();
