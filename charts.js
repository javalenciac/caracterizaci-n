(function () {
  const palette = window.GOYN_CONFIG.palette;
  const stats = window.GOYN_STATS;
  const charts = new Map();

  function dispose(id) {
    const current = charts.get(id);
    if (current) {
      current.dispose();
      charts.delete(id);
    }
  }

  function init(id) {
    dispose(id);
    const element = document.getElementById(id);
    if (!element || !window.echarts) return null;
    const chart = window.echarts.init(element, null, { renderer: 'canvas' });
    charts.set(id, chart);
    return chart;
  }

  function shorten(text, limit) {
    if (!text) return '';
    return text.length > limit ? `${text.slice(0, limit - 1)}…` : text;
  }

  function bar(id, result) {
    const chart = init(id);
    if (!chart) return;
    if (!result.entries.length) {
      chart.setOption(emptyOption('Sin datos válidos'));
      return;
    }
    const data = [...result.entries].reverse();
    chart.setOption({
      color: palette,
      grid: { left: 22, right: 34, top: 18, bottom: 18, containLabel: true },
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        formatter(params) {
          const item = params[0];
          const row = data[item.dataIndex];
          return `<strong>${row.label}</strong><br>${row.count} registros<br>${stats.percentage(row.percent)}`;
        }
      },
      xAxis: {
        type: 'value',
        axisLabel: { color: '#6f6475' },
        splitLine: { lineStyle: { color: 'rgba(94,46,95,0.1)' } }
      },
      yAxis: {
        type: 'category',
        data: data.map((row) => shorten(row.label, 36)),
        axisLabel: { color: '#251d2a', fontWeight: 700 }
      },
      series: [{
        type: 'bar',
        data: data.map((row, index) => ({ value: row.count, itemStyle: { color: palette[index % palette.length] } })),
        barMaxWidth: 24,
        label: { show: true, position: 'right', formatter: '{c}', color: '#5e2e5f', fontWeight: 800 },
        emphasis: { focus: 'series' }
      }]
    });
  }

  function ordinalMeans(id, results, scale) {
    const chart = init(id);
    if (!chart) return;
    const valid = results.filter((row) => row.n > 0).reverse();
    if (!valid.length) {
      chart.setOption(emptyOption('Sin datos válidos'));
      return;
    }
    chart.setOption({
      color: palette,
      grid: { left: 18, right: 48, top: 24, bottom: 22, containLabel: true },
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        formatter(params) {
          const row = valid[params[0].dataIndex];
          return `<strong>${row.label}</strong><br>Media: ${stats.formatNumber(row.mean, 2)}<br>DE: ${stats.formatNumber(row.sd, 2)}<br>n válido: ${row.n}`;
        }
      },
      xAxis: {
        type: 'value',
        min: scale.min,
        max: scale.max,
        axisLabel: { color: '#6f6475' },
        splitLine: { lineStyle: { color: 'rgba(94,46,95,0.1)' } }
      },
      yAxis: {
        type: 'category',
        data: valid.map((row) => shorten(row.label, 44)),
        axisLabel: { color: '#251d2a', fontWeight: 700 }
      },
      series: [{
        type: 'bar',
        data: valid.map((row, index) => ({ value: Number(row.mean.toFixed(2)), itemStyle: { color: palette[index % palette.length] } })),
        barMaxWidth: 22,
        label: { show: true, position: 'right', color: '#5e2e5f', fontWeight: 900 },
        markLine: {
          symbol: 'none',
          lineStyle: { type: 'dashed', color: 'rgba(94,46,95,0.35)' },
          data: [{ xAxis: (scale.min + scale.max) / 2 }],
          label: { formatter: 'Punto medio', color: '#6f6475' }
        }
      }]
    });
  }

  function emptyOption(text) {
    return {
      title: {
        text,
        left: 'center',
        top: 'middle',
        textStyle: { color: '#6f6475', fontSize: 16, fontWeight: 800 }
      },
      xAxis: { show: false },
      yAxis: { show: false },
      series: []
    };
  }

  function resizeAll() {
    charts.forEach((chart) => chart.resize());
  }

  window.addEventListener('resize', resizeAll);
  window.GOYN_CHARTS = { bar, ordinalMeans, resizeAll, dispose };
})();
