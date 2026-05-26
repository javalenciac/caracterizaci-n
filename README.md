# Caracterización de beneficiarios GOYN Barranquilla

Dashboard estático para GitHub Pages orientado a presentar resultados por organización de la caracterización de beneficiarios GOYN Barranquilla.

## Estructura requerida en la raíz del repositorio

Todos los archivos deben quedar directamente en la raíz:

```text
/
├── index.html
├── styles.css
├── config.js
├── data-loader.js
├── transform.js
├── stats.js
├── insights.js
├── charts.js
├── ui.js
├── app.js
├── caracterizacion2.xlsx
├── logo.png
└── README.md
```

## Archivo de datos

El visor carga automáticamente:

```text
caracterizacion2.xlsx
```

El nombre debe mantenerse exactamente igual, sin tilde y en minúscula inicial. El archivo incluido en este paquete ya fue renombrado así para facilitar su publicación.

## Logo

El visor usa:

```text
logo.png
```

Debe estar en la raíz del repositorio, junto a `index.html`.

## Librerías utilizadas

El archivo `index.html` carga las siguientes librerías desde CDN:

- SheetJS `xlsx.full.min.js`, para leer el Excel en el navegador.
- Apache ECharts `echarts.min.js`, para renderizar gráficos interactivos.
- Lucide Icons `lucide.min.js`, para iconografía de tarjetas.

Si prefieres no depender de CDN, descarga esas librerías y cambia las rutas en `index.html` para que apunten a archivos locales ubicados también en la raíz del repositorio.

## Funcionamiento del visor

El dashboard exige seleccionar una organización. Después de la selección, calcula todos los indicadores únicamente para esa organización. No presenta comparaciones entre organizaciones, rankings, brechas ni contrastes contra el total general.

El visor incluye siete pestañas:

1. Caracterización.
2. Educación y empleo.
3. Habilidades para el trabajo.
4. Habilidades para la toma de decisiones socio ocupacionales.
5. Bienestar.
6. Participación en espacios culturales.
7. Evaluación de servicios culturales.

Los gráficos categóricos muestran distribuciones internas de frecuencia. Los bloques ordinales muestran medias con ejes unificados según la escala del grupo, más una tabla con n válido, media, desviación estándar, mínimo y máximo.

## Publicación en GitHub Pages

1. Crea un repositorio en GitHub.
2. Sube todos los archivos del proyecto directamente a la raíz del repositorio.
3. Verifica que `index.html`, `caracterizacion2.xlsx` y `logo.png` estén al mismo nivel.
4. En GitHub, abre `Settings > Pages`.
5. En `Build and deployment`, selecciona la rama principal y la carpeta raíz.
6. Guarda la configuración y abre la URL publicada por GitHub Pages.

## Prueba local

Por restricciones de seguridad del navegador, no abras `index.html` directamente con doble clic. Usa un servidor local en la carpeta del proyecto:

```bash
python -m http.server 8000
```

Luego abre:

```text
http://localhost:8000
```

## Reemplazo de datos

Para actualizar el visor, reemplaza `caracterizacion2.xlsx` por una nueva versión con la misma estructura general de columnas. No es necesario editar el código si se conservan los bloques del instrumento.
