(function () {
  async function init() {
    const ui = window.GOYN_UI;
    try {
      ui.setStatus('Cargando datos', '');
      const workbook = await window.GOYN_DATA_LOADER.loadWorkbook();
      const dataset = window.GOYN_TRANSFORM.prepareDataset(workbook.matrix);
      if (!dataset.organizations.length) {
        throw new Error('No se encontraron organizaciones válidas en el archivo de datos.');
      }
      ui.setDataset(dataset);
      ui.setStatus(`${dataset.organizations.length} organizaciones disponibles`, 'ready');
    } catch (error) {
      ui.setStatus('Revisión requerida', 'error');
      ui.renderError(error);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
