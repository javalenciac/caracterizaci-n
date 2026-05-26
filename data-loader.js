(function () {
  function assertLibrary() {
    if (!window.XLSX) {
      throw new Error('No fue posible iniciar el lector del archivo Excel.');
    }
  }

  async function loadWorkbook() {
    assertLibrary();
    const source = new URL(window.GOYN_CONFIG.paths.data, document.baseURI);
    source.searchParams.set('v', String(Date.now()));
    const response = await fetch(source.href);
    if (!response.ok) {
      throw new Error('No fue posible cargar caracterizacion2.xlsx.');
    }
    const contentType = response.headers.get('content-type') || '';
    if (contentType.includes('text/html')) {
      throw new Error('El archivo de datos no está disponible en la raíz del repositorio.');
    }
    const buffer = await response.arrayBuffer();
    const workbook = window.XLSX.read(buffer, { type: 'array' });
    const firstSheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[firstSheetName];
    const matrix = window.XLSX.utils.sheet_to_json(sheet, {
      header: 1,
      raw: false,
      defval: ''
    });
    if (!matrix.length) {
      throw new Error('El archivo de datos no contiene registros disponibles.');
    }
    return { sheetName: firstSheetName, matrix };
  }

  window.GOYN_DATA_LOADER = { loadWorkbook };
})();
