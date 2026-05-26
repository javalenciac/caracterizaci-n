(function () {
  const config = window.GOYN_CONFIG;
  const stats = window.GOYN_STATS;
  const transform = window.GOYN_TRANSFORM;
  const insights = window.GOYN_INSIGHTS;
  const charting = window.GOYN_CHARTS;

  const state = {
    dataset: null,
    selectedOrganization: '',
    activeGroup: config.groups[0].id
  };

  function setDataset(dataset) {
    state.dataset = dataset;
    hydrateOrganizationSelect(dataset.organizations);
    renderTabs();
  }

  function setStatus(message, type) {
    const status = document.getElementById('loadStatus');
    if (!status) return;
    status.textContent = message;
    status.className = `status-pill${type ? ` is-${type}` : ''}`;
  }

  function hydrateOrganizationSelect(organizations) {
    const select = document.getElementById('organizationSelect');
    if (!select) return;
    select.disabled = false;
    select.innerHTML = '<option value="">Selecciona una organización</option>';
    organizations.forEach((organization) => {
      const option = document.createElement('option');
      option.value = organization;
      option.textContent = organization;
      select.appendChild(option);
    });
    select.addEventListener('change', () => {
      state.selectedOrganization = select.value;
      renderDashboard();
    });
  }

  function renderTabs() {
    const wrap = document.getElementById('tabsWrap');
    if (!wrap) return;
    wrap.innerHTML = '';
    config.groups.forEach((group) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = `tab-btn${group.id === state.activeGroup ? ' is-active' : ''}`;
      button.textContent = group.title;
      button.addEventListener('click', () => {
        state.activeGroup = group.id;
        renderTabs();
        renderDashboard();
      });
      wrap.appendChild(button);
    });
  }

  function renderDashboard() {
    if (!state.dataset || !state.selectedOrganization) {
      renderEmpty();
      renderKpis([]);
      return;
    }
    const rows = transform.filterByOrganization(state.dataset, state.selectedOrganization);
    renderKpis(rows);
    const group = config.groups.find((item) => item.id === state.activeGroup) || config.groups[0];
    renderGroup(group, rows);
    requestAnimationFrame(() => charting.resizeAll());
  }

  function renderEmpty() {
    const panel = document.getElementById('dashboardPanel');
    if (!panel) return;
    panel.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">⌁</div>
        <h2>Selecciona una organización para consultar sus resultados.</h2>
        <p>El visor presentará el perfil interno de la organización, sin comparaciones entre entidades.</p>
      </div>`;
  }

  function renderKpis(rows) {
    const grid = document.getElementById('kpiGrid');
    if (!grid) return;
    if (!rows.length) {
      grid.innerHTML = '';
      return;
    }
    const locality = stats.mode(rows, config.columns.locality);
    const age = stats.mode(rows, config.columns.age);
    const situation = stats.mode(rows, config.columns.situation);
    const cards = [
      { icon: 'users', label: 'Participantes', value: rows.length.toLocaleString('es-CO') },
      { icon: 'map-pin', label: 'Localidad más frecuente', value: locality ? locality.label : 'Sin datos' },
      { icon: 'calendar-days', label: 'Edad predominante', value: age ? age.label : 'Sin datos' },
      { icon: 'briefcase-business', label: 'Situación principal', value: situation ? situation.label : 'Sin datos' }
    ];
    grid.innerHTML = cards.map((card) => `
      <article class="kpi-card">
        <div class="kpi-icon"><i data-lucide="${card.icon}"></i></div>
        <div class="kpi-label">${escapeHtml(card.label)}</div>
        <p class="kpi-value">${escapeHtml(card.value)}</p>
      </article>`).join('');
    renderIcons();
  }

  function renderGroup(group, rows) {
    const panel = document.getElementById('dashboardPanel');
    if (!panel) return;
    const pieces = [];
    pieces.push(`
      <div class="group-layout">
        <section class="group-header">
          <div>
            <h2>${escapeHtml(group.title)}</h2>
            <p>${escapeHtml(group.description)} <strong>${escapeHtml(state.selectedOrganization)}</strong>.</p>
            ${group.scale ? `<span class="scale-note">${escapeHtml(group.scale.label)} con eje unificado</span>` : ''}
          </div>
          <div class="group-badge">${escapeHtml(group.short)}</div>
        </section>`);

    const charts = [];
    if (group.ordinal && group.ordinal.length) {
      const ordinalResults = stats.ordinal(rows, group.ordinal, group.scale);
      charts.push(renderOrdinalCard(group, ordinalResults));
      pieces.push(renderOrdinalTable(group, ordinalResults));
    }
    if (group.categorical && group.categorical.length) {
      group.categorical.forEach((item, index) => {
        const result = stats.frequency(rows, item);
        charts.push(renderCategoryCard(group, item, result, index));
      });
    }
    pieces.push(`<div class="card-grid${charts.length === 1 ? ' single' : ''}">${charts.join('')}</div>`);
    pieces.push('</div>');
    panel.innerHTML = pieces.join('');

    if (group.ordinal && group.ordinal.length) {
      const ordinalResults = stats.ordinal(rows, group.ordinal, group.scale);
      charting.ordinalMeans(`chart-${group.id}-ordinal`, ordinalResults, group.scale);
    }
    if (group.categorical && group.categorical.length) {
      group.categorical.forEach((item, index) => {
        const result = stats.frequency(rows, item);
        charting.bar(`chart-${group.id}-${index}`, result);
      });
    }
  }

  function renderOrdinalCard(group, ordinalResults) {
    return `
      <article class="chart-card">
        <div class="card-head">
          <h3>Promedio de indicadores</h3>
          <p>Medias calculadas solo con respuestas válidas de la organización seleccionada.</p>
        </div>
        <div class="chart-box tall" id="chart-${group.id}-ordinal"></div>
        <p class="insight">${escapeHtml(insights.ordinal(ordinalResults, group.scale))}</p>
      </article>`;
  }

  function renderCategoryCard(group, item, result, index) {
    return `
      <article class="chart-card">
        <div class="card-head">
          <h3>${escapeHtml(item.label)}</h3>
          <p>${result.isMulti ? 'Pregunta con selección múltiple.' : 'Distribución de respuestas válidas.'}</p>
        </div>
        <div class="chart-box" id="chart-${group.id}-${index}"></div>
        <p class="insight">${escapeHtml(insights.categorical(result))}</p>
      </article>`;
  }

  function renderOrdinalTable(group, results) {
    if (!results.length) return '';
    const rows = results.map((row) => `
      <tr>
        <td>${escapeHtml(row.label)}</td>
        <td class="num">${row.n}</td>
        <td class="num">${stats.formatNumber(row.mean, 2)}</td>
        <td class="num">${stats.formatNumber(row.sd, 2)}</td>
        <td class="num">${stats.formatNumber(row.min, 0)}</td>
        <td class="num">${stats.formatNumber(row.max, 0)}</td>
      </tr>`).join('');
    return `
      <article class="table-card">
        <div class="card-head">
          <h3>Resumen estadístico del bloque</h3>
          <p>Media, desviación estándar, mínimo, máximo y n válido para ${escapeHtml(state.selectedOrganization)}.</p>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Indicador</th>
                <th class="num">n</th>
                <th class="num">Media</th>
                <th class="num">DE</th>
                <th class="num">Mín.</th>
                <th class="num">Máx.</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </article>`;
  }

  function renderError(error) {
    const panel = document.getElementById('dashboardPanel');
    if (!panel) return;
    panel.innerHTML = `
      <div class="error-box">
        <h2>No fue posible cargar el visor</h2>
        <p>${escapeHtml(error.message || 'Revisa que caracterizacion2.xlsx esté ubicado en la raíz del repositorio.')}</p>
        <p>Verifica que el archivo de datos, el logo y los archivos del visor estén en la raíz del repositorio de GitHub Pages.</p>
      </div>`;
  }

  function renderIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  window.GOYN_UI = {
    setDataset,
    setStatus,
    renderDashboard,
    renderError
  };
})();
