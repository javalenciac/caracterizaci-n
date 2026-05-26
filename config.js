(function () {
  const palette = [
    '#fe01a0', '#b12dd2', '#245d92', '#35b779', '#f6a408',
    '#fcdd0c', '#5e2e5f', '#d232b8', '#7a4ce0', '#14a6a6'
  ];

  const groups = [
    {
      id: 'caracterizacion',
      short: 'G1',
      title: 'Caracterización',
      description: 'Perfil sociodemográfico y condiciones generales de identificación de los participantes de la organización seleccionada.',
      categorical: [
        { col: 0, label: 'Edad', top: 8 },
        { col: 2, label: 'Localidad de residencia', top: 8 },
        { col: 3, label: 'Barrio de residencia', top: 15 },
        { col: 4, label: 'Identidad de género', top: 8 },
        { col: 5, label: 'Autorreconocimiento étnico', top: 10 },
        { col: 6, label: 'Reconocimiento de discapacidad', top: 6 },
        { col: 7, label: 'Tipo de discapacidad', top: 8 },
        { col: 8, label: 'Víctima del conflicto armado', top: 6 },
        { col: 9, label: 'Condición migrante o refugiada', top: 6 },
        { col: 10, label: 'Último nivel educativo completado', top: 10 },
        { col: 11, label: 'Canales de comunicación preferidos', top: 10, multi: true }
      ]
    },
    {
      id: 'educacion-empleo',
      short: 'G2',
      title: 'Educación y empleo',
      description: 'Situación educativa, laboral y principales condiciones asociadas al acceso a estudio, trabajo e ingresos.',
      categorical: [
        { col: 12, label: 'Situación educativa y laboral actual', top: 8 },
        { col: 13, label: 'Nivel educativo actual', top: 8 },
        { col: 14, label: 'Tipo de establecimiento educativo', top: 6 },
        { col: 15, label: 'Modalidad de estudio', top: 8 },
        { col: 16, label: 'Actividad laboral o económica principal', top: 8 },
        { col: 17, label: 'Ingresos mensuales por trabajo', top: 8 },
        { col: 18, label: 'Horas diarias dedicadas al trabajo', top: 8 },
        { col: 19, label: 'Razón principal para no estudiar', top: 10, multi: true },
        { col: 20, label: 'Razón principal para no trabajar', top: 10 },
        { col: 21, label: 'Factor más importante para conseguir trabajo', top: 10 }
      ]
    },
    {
      id: 'habilidades-trabajo',
      short: 'G3',
      title: 'Habilidades para el trabajo',
      description: 'Autopercepción de capacidades digitales, comunicativas y socioocupacionales vinculadas con el trabajo o la vocación.',
      scale: { min: 1, max: 5, label: 'Escala 1 a 5' },
      ordinal: [
        { col: 22, label: 'Claridad sobre habilidades e intereses' },
        { col: 23, label: 'Uso de correo electrónico' },
        { col: 24, label: 'Consulta y descarga de información web' },
        { col: 25, label: 'Generación de contenido en redes sociales' },
        { col: 26, label: 'Manejo de herramientas ofimáticas' },
        { col: 27, label: 'Software, datos e inteligencia artificial' },
        { col: 28, label: 'Inglés para contextos laborales o académicos' }
      ]
    },
    {
      id: 'toma-decision',
      short: 'G4',
      title: 'Habilidades para la toma de decisiones socio ocupacionales',
      description: 'Preferencias de trabajo, conocimiento de oferta formativa y relación entre formación, empleo y proyecto de vida.',
      scale: { min: 0, max: 5, label: 'Escala 0 a 5' },
      ordinal: [
        { col: 29, label: 'Preferencia por tareas individuales' },
        { col: 30, label: 'Disfrute del trabajo en equipo' },
        { col: 31, label: 'Identificación con el liderazgo' },
        { col: 32, label: 'Flexibilidad para liderar o seguir' },
        { col: 33, label: 'Información sobre oferta de formación' },
        { col: 34, label: 'Diferencia entre formación laboral y superior' },
        { col: 35, label: 'Requisitos de ingreso a programas' },
        { col: 36, label: 'Condiciones logísticas de programas' },
        { col: 37, label: 'Opciones laborales alineadas al proyecto de vida' },
        { col: 38, label: 'Apertura a estudiar o trabajar en otra área' },
        { col: 39, label: 'Rutas de formación requeridas' },
        { col: 40, label: 'Oportunidades de negocio en el entorno' },
        { col: 41, label: 'Trámites para crear empresa' }
      ]
    },
    {
      id: 'bienestar',
      short: 'G5',
      title: 'Bienestar',
      description: 'Percepción de satisfacción, felicidad, salud, propósito, carácter y relaciones sociales durante los últimos meses.',
      scale: { min: 0, max: 10, label: 'Escala 0 a 10' },
      ordinal: [
        { col: 42, label: 'Satisfacción con la vida' },
        { col: 43, label: 'Felicidad habitual' },
        { col: 44, label: 'Salud física percibida' },
        { col: 45, label: 'Salud mental percibida' },
        { col: 46, label: 'Sentido y propósito' },
        { col: 47, label: 'Planes de futuro' },
        { col: 48, label: 'Actuar para promover el bien' },
        { col: 49, label: 'Renuncia presente por bienestar futuro' },
        { col: 50, label: 'Satisfacción con amistades y relaciones' },
        { col: 51, label: 'Relaciones como se desean' }
      ]
    },
    {
      id: 'participacion-cultural',
      short: 'G6',
      title: 'Participación en espacios culturales',
      description: 'Frecuencia de asistencia a actividades culturales, recreativas, deportivas, comunitarias y espirituales.',
      scale: { min: 1, max: 5, label: 'Escala 1 a 5' },
      ordinal: [
        { col: 52, label: 'Exposiciones, festivales y ferias' },
        { col: 53, label: 'Carnaval' },
        { col: 54, label: 'Parques de la ciudad' },
        { col: 55, label: 'Bibliotecas' },
        { col: 56, label: 'Monumentos, sitios o museos' },
        { col: 57, label: 'Conciertos o presentaciones musicales' },
        { col: 58, label: 'Funciones de cine' },
        { col: 59, label: 'Zoológico de Barranquilla' },
        { col: 60, label: 'Partidos deportivos' },
        { col: 61, label: 'Campeonatos deportivos barriales' },
        { col: 62, label: 'Actividad física en espacios públicos' },
        { col: 63, label: 'Eventos religiosos y espirituales' }
      ],
      categorical: [
        { col: 64, label: 'Razón principal de no asistencia frecuente', top: 8 }
      ]
    },
    {
      id: 'servicios-culturales',
      short: 'G7',
      title: 'Evaluación de servicios culturales',
      description: 'Valoración de disponibilidad, acceso, inclusión, pertinencia e información de los servicios culturales comunitarios.',
      scale: { min: 1, max: 5, label: 'Escala 1 a 5' },
      ordinal: [
        { col: 65, label: 'Suficiencia de espacios culturales' },
        { col: 66, label: 'Acceso sin barreras' },
        { col: 67, label: 'Inclusión de jóvenes y comunidades diversas' },
        { col: 68, label: 'Expresiones y tradiciones locales' },
        { col: 69, label: 'Información clara y oportuna' }
      ]
    }
  ];

  window.GOYN_CONFIG = {
    paths: {
      data: 'caracterizacion2.xlsx',
      logo: 'logo.png'
    },
    columns: {
      age: 0,
      organization: 1,
      locality: 2,
      situation: 12
    },
    palette,
    groups,
    missingValues: ['', ' ', 'NA', 'N/A', 'NO APLICA', 'No aplica', 'NS/NR', 'No sabe / No responde', 'No sabe/No responde']
  };
})();
