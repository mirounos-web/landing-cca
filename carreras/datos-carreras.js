/* Datos de las 5 carreras · Instituto Técnico CCA · Sucre · Admisión 2027
   Fuente: brochures de D:\CLAUDE\5 CARRERAS 2027 + documentos de Admisión 2027. El precio llega en vivo del CRM (INVERSION SUCRE).
   Regla del gerente: en los textos nunca se escribe el grado; siempre "Carrera de …". */
const CARRERAS = [
  { id: 'administracion', nombre: 'Administración de Empresas', l1: 'Administración', l2: 'de Empresas', escudo: 'economia', academia: 'Economía y Finanzas',
    frase: 'Para quien organiza, decide y quiere dirigir su propio negocio.',
    sobre: 'Aprendes a manejar personas, dinero y proyectos. Sales listo para hacer crecer una empresa o para abrir la tuya.',
    cargos: ['Asistente administrativo', 'Gestión administrativa y de talento humano', 'Gestión empresarial, financiera y desarrollo de negocios'],
    malla: [
      ['Fundamento de la Administración', 'Contabilidad General para Administraciones', 'Matemática Financiera', 'Estadística para los Negocios', 'Práctica Laboral y Tributaria', 'Informática Empresarial', 'Inglés Técnico'],
      ['Organización de la Administración', 'Investigación y Estrategia de Mercado', 'Administración de Operaciones', 'Gestión del Talento Humano', 'Administración Financiera I', 'Preparación y Evaluación de Proyectos', 'Administración de Costos y Presupuestos', 'Economía de la Empresa'],
      ['Administración de la Micro, Pequeña y Mediana Empresa', 'Incubación y Modelos de Negocios', 'Administración Financiera II', 'Taller de Modalidad de Grado', 'Emprendimiento Productivo', 'Comercio Internacional', 'Gestión Estratégica']],
    habilidades: ['Liderazgo y trabajo en equipo', 'Comunicación efectiva', 'Mentalidad emprendedora', 'Resolución de problemas', 'Enfoque ético y responsable'],
    extra: ['Ofimática y Excel', 'Coaching, Oratoria y Liderazgo', 'Crea tu Negocio Inteligente con IA'],
    ideal: 'Jóvenes que quieren una carrera sólida en el mundo empresarial y personas que ya trabajan o tienen un negocio y quieren dirigirlo mejor.',
    test: 'Te gusta organizar, decidir y mover a un equipo. Aquí aprendes a dirigir una empresa, o a crear la tuya.', alt: 'Estudiante de Administración de Empresas con un informe de gestión' },
  { id: 'contaduria', nombre: 'Contaduría General', l1: 'Contaduría', l2: 'General', escudo: 'economia', academia: 'Economía y Finanzas',
    frase: 'Para quien disfruta que las cuentas cuadren al centavo.',
    sobre: 'Toda empresa necesita a alguien que lleve sus cuentas e impuestos al día. Aprendes contabilidad, costos, tributación y análisis financiero con casos reales.',
    cargos: ['Asistente contable y de registros financieros', 'Contabilidad, tributación y costos', 'Gestión contable y financiera'],
    malla: [
      ['Contabilidad I', 'Matemática Financiera', 'Informática Contable', 'Administración General', 'Legislación Laboral y Seguridad Social Aplicada', 'Economía General Aplicada', 'Documentos Comerciales y Mercantiles', 'Estadística Aplicada', 'Inglés Técnico'],
      ['Contabilidad II', 'Contabilidad de Costos I', 'Contabilidad de Sociedades', 'Contabilidad de Seguros', 'Contabilidad Bancaria y Cooperativas', 'Emprendimiento Productivo', 'Sistema Tributario'],
      ['Contabilidad Agropecuaria', 'Contabilidad de Costos II', 'Contabilidad Gubernamental', 'Contabilidad Extractiva (Minera, Petrolera y Forestal)', 'Contabilidad de Servicios (Construcción, Hotelería y Transporte)', 'Gabinete Contable Informático', 'Análisis e Interpretación de Estados Financieros', 'Taller de Modalidad de Graduación']],
    habilidades: ['Gestión financiera y control contable', 'Aplicación de normativas (NIIF)', 'Análisis y toma de decisiones financieras', 'Adaptación a cambios normativos', 'Ética y responsabilidad profesional'],
    extra: ['Ofimática y Excel', 'Ejecutivo Bancario', 'Crea tu Negocio Inteligente con IA'],
    ideal: 'Jóvenes que quieren desarrollarse en contabilidad y finanzas, y personas que ya trabajan con números y quieren su título.',
    test: 'Eres de orden, detalle y números claros. Aquí aprendes a llevar las cuentas de cualquier empresa.', alt: 'Estudiante de Contaduría General con una calculadora' },
  { id: 'mercadotecnia', nombre: 'Mercadotecnia', l1: 'Mercado', l2: 'tecnia', escudo: 'marketing', academia: 'Marketing e Innovación',
    frase: 'Para quien convence, crea y vive en las redes.',
    sobre: 'Aprendes a entender al cliente, crear marcas y vender con campañas que funcionan, dentro y fuera de las redes sociales.',
    cargos: ['Marketing, ventas y atención al cliente', 'Diseño publicitario y medios digitales', 'Gestión de marketing y ventas'],
    malla: [
      ['Fundamentos de Mercadotecnia', 'Comportamiento del Consumidor', 'Servicio y Atención al Cliente', 'Informática Aplicada a la Mercadotecnia', 'Inglés Técnico de Mercadotecnia', 'Análisis Económico y Contabilidad Aplicada a la Mercadotecnia', 'Estadística Aplicada a la Mercadotecnia', 'Introducción a Técnicas de Ventas'],
      ['Gestión de Producto y Marca', 'Determinación de Costos para la Fijación de Precios', 'Gestión de Distribución', 'Publicidad y Producción Audiovisual', 'Mercadotecnia Pública de Servicios y Social', 'Diseño Gráfico Publicitario', 'Investigación de Mercados', 'Mercadotecnia Directa y Relaciones Públicas'],
      ['Dirección y Promoción de Ventas', 'Mercadotecnia Estratégica', 'Mercadotecnia Internacional', 'Mercadotecnia Relacional y CRM', 'Mercadotecnia Digital', 'Emprendimiento Productivo', 'Taller de Modalidad de Graduación', 'Análisis de la Competencia y Técnicas de Negociación']],
    habilidades: ['Investigación de mercados', 'Estrategias de marketing digital y tradicional', 'Gestión de marca y posicionamiento', 'Creatividad para comunicar', 'Análisis y mejora de campañas'],
    extra: ['Community Manager y Marketing Digital', 'Diseño Gráfico + IA', 'Crea tu Negocio Inteligente con IA'],
    ideal: 'Jóvenes creativos que quieren trabajar en marketing, y personas que ya venden o emprenden y quieren hacerlo con estrategia.',
    test: 'Tienes ideas y sabes contagiarlas. Aquí aprendes a convertirlas en marcas, campañas y ventas.', alt: 'Estudiante de Mercadotecnia con una tableta de redes sociales' },
  { id: 'secretariado', nombre: 'Secretariado Ejecutivo', l1: 'Secretariado', l2: 'Ejecutivo', escudo: 'economia', academia: 'Economía y Finanzas',
    frase: 'Para quien hace que todo salga a tiempo y bien presentado.',
    sobre: 'Aprendes redacción, idiomas, archivo digital, protocolo y eventos. Te preparas para ser la persona de confianza de cualquier gerencia.',
    cargos: ['Asistente ejecutivo', 'Gestión documental y soporte ejecutivo', 'Organización de eventos, protocolo y secretariado directivo'],
    malla: [
      ['Gestión Secretarial I', 'Gramática Normativa', 'Redacción y Correspondencia I', 'Ofimática I', 'Documentos Mercantiles', 'Archivística Física y Digital', 'Idioma Originario I', 'Mecanografía Computarizada', 'Inglés Comercial I'],
      ['Gestión Secretarial II', 'Inglés Comercial II', 'Redacción y Correspondencia II', 'Ofimática II', 'Contabilidad I', 'Relaciones Humanas y Ética Profesional', 'Idioma Originario II', 'Gestión Documental y Archivo'],
      ['Administración Organizacional y Medio Ambiente', 'Inglés Empresarial', 'Redacción y Correspondencia III', 'Taller de Modalidad de Graduación', 'Contabilidad II', 'Relaciones Públicas y Organización de Eventos']],
    habilidades: ['Gestión administrativa eficiente', 'Comunicación efectiva y profesional', 'Organización y planificación', 'Dominio de herramientas digitales', 'Confidencialidad y ética'],
    extra: ['Ofimática y Excel', 'Oratoria y Liderazgo', 'Ejecutivo Bancario'],
    ideal: 'Jóvenes organizados que quieren trabajar en el mundo administrativo, y personas que ya apoyan en oficinas y quieren crecer.',
    test: 'Eres la persona que ordena, escribe bien y no olvida nada. Aquí te preparas para acompañar a cualquier gerencia.', alt: 'Estudiante de Secretariado Ejecutivo con un tablero de informes' },
  { id: 'sistemas', nombre: 'Sistemas Informáticos', l1: 'Sistemas', l2: 'Informáticos', escudo: 'ingenieria', academia: 'Ingeniería y Tecnologías Informáticas',
    frase: 'Para quien quiere saber cómo funciona, y construirlo.',
    sobre: 'Programas, armas redes, diseñas páginas y aplicaciones, y administras bases de datos. Aprendes haciendo, desde el primer año.',
    cargos: ['Soporte informático y desarrollo básico', 'Desarrollo tecnológico', 'Desarrollo de software y soluciones informáticas'],
    malla: [
      ['Matemática para la Informática', 'Programación I', 'Inglés Técnico', 'Hardware de Computadoras', 'Taller de Sistemas Operativos', 'Ofimática y Tecnología Multimedia', 'Diseño y Programación Web I'],
      ['Estadística', 'Programación II', 'Estructura de Datos', 'Redes de Computadoras I', 'Programación para Dispositivos Móviles I', 'Análisis y Diseño de Sistemas I', 'Diseño y Programación Web II', 'Base de Datos I'],
      ['Emprendimiento Productivo', 'Diseño y Programación Web III', 'Gestión y Mejoramiento de la Calidad de Software', 'Redes de Computadoras II', 'Taller de Modalidad de Graduación', 'Análisis y Diseño de Sistemas II', 'Programación para Dispositivos Móviles II', 'Base de Datos II']],
    habilidades: ['Gestión de proyectos tecnológicos', 'Programación, redes y bases de datos', 'Seguridad informática y protección de datos', 'Mentalidad innovadora', 'Resolución de problemas complejos'],
    extra: ['Mantenimiento de PCs', 'Experto en Programación', 'Instalaciones Eléctricas y Domótica'],
    ideal: 'Jóvenes a quienes les gusta la tecnología, y personas que ya trabajan en informática y quieren actualizarse y titularse.',
    test: 'Te pica la curiosidad por la tecnología. Aquí aprendes a programar, armar redes y crear tus propias soluciones.', alt: 'Estudiante de Sistemas Informáticos con una computadora portátil' }
];

const RUTA = [
  { anio: '1.er año', cargo: 'Asistente', lema: 'Empiezas con bases sólidas', proyecto: 'Tu proyecto propio: lo investigas',
    puntos: ['Nivelación de 4 semanas para empezar parejo', 'Manejo de Paquetes y materias oficiales', 'Clínicas de tu carrera y eventos CCA', 'Microcredenciales'] },
  { anio: '2.º año', cargo: 'Analista', lema: 'Ganas experiencia laboral', proyecto: 'Tu proyecto propio: lo creas',
    puntos: ['Pasantía laboral', 'Google Workspace', 'Electiva de especialización: eliges una', 'Encuentro con empleadores'] },
  { anio: '3.er año', cargo: 'Coordinador', lema: 'Te insertas en el trabajo', proyecto: 'Tu proyecto propio: lo ejecutas',
    puntos: ['Práctica laboral', 'Inteligencia artificial aplicada a tu carrera', 'Inglés para Negocios', 'Taller de empleabilidad y modalidad de graduación'] }
];

const TEST = [
  { q: '¿Qué te sale más natural?', o: [['Organizar a la gente y repartir tareas', 'administracion'], ['Sacar cuentas y que todo cuadre', 'contaduria'], ['Convencer a los demás con una idea', 'mercadotecnia'], ['Escribir bien y tener todo en orden', 'secretariado'], ['Arreglar lo que falla en la computadora', 'sistemas']] },
  { q: 'En un trabajo de grupo, ¿qué te toca casi siempre?', o: [['Armar el plan y coordinar', 'administracion'], ['Llevar la plata y los gastos', 'contaduria'], ['Hacer el afiche y exponer', 'mercadotecnia'], ['Redactar y cuidar las fechas', 'secretariado'], ['Preparar todo lo digital', 'sistemas']] },
  { q: 'Si pudieras aprender algo este mes, sería…', o: [['Cómo abrir un negocio', 'administracion'], ['Cómo funcionan los impuestos y los costos', 'contaduria'], ['Cómo hacer campañas en redes', 'mercadotecnia'], ['Idiomas, protocolo y eventos', 'secretariado'], ['Cómo crear una aplicación', 'sistemas']] },
  { q: '¿Dónde te ves trabajando?', o: [['Dirigiendo una empresa, quizá la mía', 'administracion'], ['En un banco, una empresa o mi propia oficina contable', 'contaduria'], ['En una agencia o manejando una marca', 'mercadotecnia'], ['Junto a una gerencia, coordinando todo', 'secretariado'], ['Creando software o soluciones tecnológicas', 'sistemas']] }
];

/* ---- Lo que lee Sofía (misma forma que la landing general) ---- */
const EN_PRUEBA = /^(localhost|127\.)/.test(location.hostname);   // en la PC no se registran leads ni visitas
const URL_BACKEND_LEADS = EN_PRUEBA ? '' : 'https://script.google.com/macros/s/AKfycbxrRb_t2t_yDOZ3-6Xxuy8Q36PfC2vYX54CJBO3tw82EBESx-kOFj8vlOq5MkBb2BXSUA/exec';
let sedeActiva = 'sucre';
const INVERSION = { mensual: '360', cuotas: '30', regMensual: '400', inscripcion: '200', contado: '' };   // respaldo; el valor vigente llega del CRM
const CURSOS = CARRERAS.map(function (c) {
  return { cat: 'Carreras', marca: '', sede: 'sucre', nombre: c.nombre, modalidad: 'Presencial', duracion: '3 años', horario: 'turnos de mañana, tarde y noche', precio: '', inicio: '', puntos: c.habilidades, id: c.id };
});
const DETALLES_CURSO = {};
CARRERAS.forEach(function (c) {
  DETALLES_CURSO[c.nombre] = { perfilEgreso: c.habilidades.join(', ') + '.', dirigidoA: c.ideal, contenido: c.malla,
    requisitos: ['título de bachiller', 'carnet de identidad', 'certificado de nacimiento', 'si eres BTH, también tu certificado de BTH; todo en fotocopia simple y dentro de un folder'],
    certificacion: 'Al terminar recibes tu título en Provisión Nacional con Resolución Ministerial, y cada año un cargo certificado: Asistente, Analista y Coordinador.' };
});
