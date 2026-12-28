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

/* ---- Presentación de cada carrera (brochures 2027, páginas 3 a 6) ----
   i = introducción (los 2 primeros párrafos se ven, el resto se abre) · o = objetivo · p = público objetivo · g = gancho del perfil · pp = perfil profesional · h = [ícono, habilidad, detalle] */
const ICONO = { pizarra: 0, diana: 1, megafono: 2, persona: 3, equipo: 4, chat: 5, etica: 6, idea: 7, problemas: 8, finanzas: 9, normas: 10, analisis: 11, responsable: 12, cambio: 13, manos: 14, mercado: 15, seguridad: 16 };
const INFO = {
  administracion: {
    i: ['Este programa te da los conocimientos y habilidades necesarios para sobresalir en el dinámico mundo empresarial: los fundamentos de la administración, las estrategias de gestión efectiva y las herramientas tecnológicas que son clave en el entorno corporativo actual.',
      'El papel de quien administra es fundamental en cualquier organización, porque planifica, organiza y controla los recursos para alcanzar objetivos estratégicos. Desarrollas competencias en gestión de recursos humanos, administración financiera, marketing, toma de decisiones informadas y, especialmente, emprendimiento.',
      'El espíritu emprendedor es esencial en los negocios de hoy, donde la innovación, la creatividad y la capacidad de identificar oportunidades son claves para el éxito. La carrera te da las herramientas para desarrollar y gestionar nuevas iniciativas, desde la concepción de una idea hasta la creación de una empresa exitosa.',
      'También trabajas la ética profesional, el trabajo en equipo, la adaptabilidad y la resiliencia, cualidades esenciales para prosperar en un mercado en constante cambio.',
      'Al finalizar estarás preparado para contribuir al éxito y la sostenibilidad de cualquier entidad, pública o privada, y para asumir el rol de emprendedor, generando nuevas ideas y soluciones.'],
    o: ['Darte una comprensión integral de los principios y prácticas de la administración, para que desarrolles estrategias de gestión que optimicen los recursos y fomenten el crecimiento de la organización.',
      'Con un enfoque práctico, cultivas habilidades interpersonales, de liderazgo y de adaptabilidad para enfrentar los desafíos de un entorno empresarial dinámico y competitivo.'],
    p: ['Jóvenes que desean desarrollar una carrera sólida en el ámbito empresarial.', 'Profesionales en activo que buscan actualizar y mejorar sus habilidades de gestión, liderazgo y emprendimiento.', 'Personas con mentalidad emprendedora, interesadas en generar ideas innovadoras y nuevas oportunidades de negocio.'],
    g: 'Sales listo para dirigir una empresa. O la tuya.',
    pp: 'Te distingues por gestionar recursos y desarrollar estrategias que optimizan el rendimiento de una organización. Manejas personas, finanzas, marketing y decisiones estratégicas, y te adaptas a lo que el mercado necesita.',
    h: [['equipo', 'Liderazgo y trabajo en equipo', 'Coordinas equipos, motivas y diriges a las personas hacia objetivos comunes.'],
      ['chat', 'Comunicación efectiva', 'Interactúas dentro y fuera de la organización con ideas claras y decisiones informadas.'],
      ['etica', 'Enfoque ético y responsable', 'Decides con principios éticos y responsabilidad social, cuidando a la organización y su entorno.'],
      ['idea', 'Mentalidad emprendedora', 'Identificas oportunidades, innovas y gestionas proyectos nuevos en una empresa existente o desde cero.'],
      ['problemas', 'Resolución de problemas', 'Analizas la situación de la empresa, entiendes su contexto y aplicas soluciones prácticas e innovadoras.']] },
  contaduria: {
    i: ['Este programa te da una comprensión sólida de los principios contables y las prácticas financieras necesarias para destacar en la contabilidad. Exploras los fundamentos, las normativas más avanzadas que guían la profesión y las herramientas tecnológicas que definen el entorno contable actual.',
      'La labor de un contador es fundamental para el éxito de cualquier organización. No solo gestiona los registros financieros con precisión: también elabora informes clave, interpreta datos y proporciona la información estratégica que hace falta para decidir bien.',
      'A lo largo de la carrera, además de la formación técnica, trabajas la ética profesional, la exactitud en el manejo de la información y la capacidad de adaptarte a los constantes cambios normativos y tecnológicos del mundo financiero.',
      'Al finalizar estarás preparado para desempeñarte en el ámbito contable de cualquier entidad, pública o privada, nacional o internacional. Tu capacidad para interpretar, analizar y gestionar datos financieros te abrirá puertas en diversas áreas del sector empresarial.'],
    o: ['Darte una formación integral y avanzada en los principios contables, las normativas vigentes y las herramientas tecnológicas que se aplican en el entorno financiero actual.',
      'Combinando teoría y práctica, desarrollas habilidades técnicas esenciales en la elaboración de estados financieros, la auditoría y el análisis de datos financieros.'],
    p: ['Jóvenes que desean comenzar su carrera en el mundo de la contabilidad.', 'Profesionales en activo que buscan actualizar, reforzar o expandir sus conocimientos en esta disciplina.', 'Personas que quieren desempeñarse en roles clave dentro de empresas, entidades financieras y otros sectores industriales.'],
    g: 'Sales listo para llevar las cuentas de cualquier empresa.',
    pp: 'Te distingues por gestionar, analizar y reportar la información financiera con precisión y eficiencia, cumpliendo las normativas fiscales y contables. Tu enfoque integral en contabilidad, auditoría y fiscalidad respalda las decisiones financieras de la empresa.',
    h: [['finanzas', 'Gestión financiera y control contable', 'Elaboras y analizas estados financieros, gestionas presupuestos y controlas los movimientos con transparencia.'],
      ['normas', 'Aplicación de normativas', 'Aplicas principios contables nacionales e internacionales (NIIF, IFRS) y cuidas que la empresa cumpla la ley fiscal.'],
      ['analisis', 'Análisis y decisiones financieras', 'Interpretas datos y generas informes que mejoran la rentabilidad y la sostenibilidad económica.'],
      ['responsable', 'Ética profesional y responsabilidad', 'Garantizas la confianza en la información contable y el cumplimiento de las obligaciones fiscales.'],
      ['problemas', 'Resolución de problemas', 'Identificas problemas financieros y contables y desarrollas soluciones prácticas para la mejora continua.'],
      ['cambio', 'Adaptación a cambios normativos', 'Te mantienes al día con las modificaciones fiscales y contables para asegurar el cumplimiento.'],
      ['manos', 'Trabajo en equipo y comunicación', 'Colaboras con otras áreas y comunicas con claridad los resultados financieros.']] },
  mercadotecnia: {
    i: ['Este programa te da las competencias y conocimientos clave para sobresalir en el mundo dinámico y competitivo del marketing: los principios de la mercadotecnia, las estrategias de promoción más efectivas y las herramientas digitales esenciales hoy.',
      'El profesional en mercadotecnia juega un papel fundamental en cualquier organización: identifica oportunidades de mercado, desarrolla comunicación impactante y crea campañas que conectan con los consumidores. Aquí abordas temas cruciales como la investigación de mercado, el comportamiento del consumidor, el branding y la gestión de redes sociales.',
      'Además de las competencias técnicas, el enfoque está en fomentar la creatividad, la innovación y la ética profesional en las prácticas de marketing.',
      'Al finalizar estarás plenamente capacitado para contribuir al crecimiento y éxito de cualquier organización, diseñando estrategias de marketing efectivas que logren resonar con su público.'],
    o: ['Darte las habilidades y conocimientos para comprender a fondo el comportamiento del consumidor y desarrollar estrategias de marketing que respondan a las demandas del mercado.',
      'Con un enfoque práctico y creativo, aprendes a diseñar campañas innovadoras y a utilizar herramientas digitales de vanguardia para maximizar su impacto y alcance.'],
    p: ['Jóvenes que buscan iniciar su carrera en el campo del marketing.', 'Profesionales con experiencia que desean actualizar y profundizar sus conocimientos en estrategias de mercadotecnia.', 'Personas interesadas en entender al consumidor, identificar tendencias y crear campañas que resalten en un entorno cada vez más digital.'],
    g: 'Sales listo para crear marcas y campañas que venden.',
    pp: 'Te distingues por diseñar, implementar y evaluar estrategias de marketing que conectan con los consumidores y maximizan el impacto comercial. Dominas la investigación de mercados, la gestión de marcas y la promoción digital.',
    h: [['mercado', 'Investigación de mercados', 'Realizas estudios, analizas tendencias y comprendes al consumidor para decidir con información clave.'],
      ['normas', 'Marketing digital y tradicional', 'Diseñas campañas en redes sociales, email marketing, publicidad en línea y medios tradicionales.'],
      ['analisis', 'Gestión de marca y posicionamiento', 'Creas y gestionas la identidad de una marca para que sea relevante en el mercado.'],
      ['problemas', 'Análisis y optimización de campañas', 'Mides ventas e interacciones en redes y aplicas ajustes para mejorar los resultados.'],
      ['idea', 'Creatividad e innovación', 'Diseñas campañas que se diferencian de la competencia y captan la atención del público.'],
      ['equipo', 'Gestión de proyectos en equipo', 'Coordinas equipos y trabajas con ventas, finanzas y diseño para ejecutar cada estrategia.'],
      ['cambio', 'Adaptación a nuevas tendencias', 'Incorporas inteligencia artificial, análisis de datos y marketing de influencia en tus campañas.'],
      ['etica', 'Ética y responsabilidad', 'Comunicas con transparencia y respetas la privacidad y los derechos de los consumidores.']] },
  secretariado: {
    i: ['Este programa te da los conocimientos y habilidades para desempeñarte de manera eficiente en el mundo administrativo y ejecutivo: los pilares de la gestión administrativa, las técnicas de organización y las herramientas tecnológicas que optimizan el trabajo.',
      'El secretariado ejecutivo es esencial en cualquier organización, porque coordina procesos, gestiona información clave y apoya directamente a la alta dirección. Desarrollas competencias en redacción de documentos profesionales, organización de reuniones y eventos, gestión de agendas y uso de herramientas digitales.',
      'Este trabajo va más allá de la administración cotidiana: también juega un rol importante en las decisiones estratégicas y en la comunicación dentro y fuera de la organización. Por eso trabajas tus habilidades interpersonales, el manejo de la confidencialidad y la ética profesional.',
      'También fortaleces la resolución de problemas, la gestión del tiempo y la comunicación efectiva, cualidades que te permiten sobresalir y aportar valor a la alta dirección.',
      'Al finalizar estarás preparado para desempeñarte con eficiencia en cualquier entorno empresarial, público o privado, gestionando procesos clave y asegurando una comunicación eficaz en todos los niveles.'],
    o: ['Darte las habilidades y conocimientos esenciales para desempeñarte de manera efectiva en roles administrativos y de apoyo ejecutivo.',
      'Con una formación que abarca la organización, la gestión del tiempo y la comunicación profesional, aprendes a coordinar actividades, manejar información confidencial y utilizar herramientas tecnológicas que optimizan la eficiencia administrativa.'],
    p: ['Jóvenes organizados que quieren trabajar en el mundo administrativo.', 'Personas que ya apoyan en oficinas y quieren crecer.', 'Quienes desean asumir responsabilidades clave en el ámbito empresarial, público o privado.'],
    g: 'Sales listo para ser el brazo derecho de cualquier gerencia.',
    pp: 'Te distingues por gestionar con eficiencia las tareas administrativas y de apoyo ejecutivo, optimizando los procesos y facilitando la toma de decisiones. Manejas agendas, comunicación corporativa, gestión documental y apoyo en decisiones estratégicas.',
    h: [['mercado', 'Gestión administrativa eficiente', 'Gestionas agendas, correspondencia, reuniones y viajes para que la información fluya sin trabas.'],
      ['normas', 'Comunicación efectiva y profesional', 'Transmites mensajes claros, precisos y oportunos, tanto escritos como verbales.'],
      ['analisis', 'Organización y planificación', 'Priorizas actividades y coordinas varios proyectos a la vez, cumpliendo plazos y objetivos.'],
      ['problemas', 'Habilidades tecnológicas avanzadas', 'Dominas software de oficina, gestión documental y plataformas de comunicación empresarial.'],
      ['idea', 'Confidencialidad y ética profesional', 'Manejas información confidencial con discreción y principios éticos.'],
      ['equipo', 'Decisiones y resolución de problemas', 'Identificas situaciones críticas y aplicas soluciones que mejoran los procesos administrativos.'],
      ['cambio', 'Mentalidad proactiva', 'Te anticipas a las necesidades y apoyas a ejecutivos y equipos para mejorar el servicio al cliente.'],
      ['etica', 'Adaptabilidad y aprendizaje continuo', 'Te mantienes al día con nuevas herramientas y metodologías de gestión administrativa.']] },
  sistemas: {
    i: ['Este programa te da los conocimientos y habilidades esenciales para desempeñarte en el mundo de la informática y las tecnologías de la información: los principios de la computación, las mejores prácticas en gestión de sistemas y las herramientas que optimizan el trabajo en las empresas.',
      'El papel del profesional en sistemas es crucial en cualquier organización, porque administra, mantiene y mejora la infraestructura tecnológica y garantiza su funcionamiento y seguridad. Desarrollas competencias en sistemas operativos, redes, bases de datos y resolución de problemas técnicos.',
      'Este trabajo va más allá de las tareas técnicas diarias: también juega un rol estratégico en las decisiones tecnológicas. Aprendes a gestionar proyectos, analizar necesidades e identificar soluciones innovadoras que mejoren la productividad de la empresa.',
      'También fortaleces la resolución de problemas complejos, la gestión del tiempo y la comunicación con equipos multidisciplinarios.',
      'Al finalizar estarás preparado para desempeñarte en cualquier entorno tecnológico, en empresas o instituciones públicas y privadas, ofreciendo soporte técnico, gestionando sistemas y enfrentando los desafíos del mundo digital.'],
    o: ['Darte una comprensión profunda y actualizada de la tecnología de la información, para que diseñes, implementes y mantengas soluciones innovadoras que optimicen los procesos de una organización.',
      'Con formación teórica y práctica en programación, redes, bases de datos y seguridad informática, desarrollas las habilidades técnicas y analíticas para afrontar un entorno tecnológico en constante evolución.'],
    p: ['Jóvenes que desean desarrollar una carrera sólida en el ámbito de la informática y la tecnología.', 'Profesionales en activo que buscan actualizar y mejorar sus habilidades en sistemas informáticos.', 'Personas interesadas en comprender las redes, la programación y la gestión de sistemas para resolver problemas con soluciones digitales.'],
    g: 'Sales listo para crear la tecnología que las empresas necesitan.',
    pp: 'Te distingues por gestionar y optimizar infraestructuras tecnológicas y desarrollar soluciones innovadoras. Tienes una visión integral de la informática: administración de redes, desarrollo de software, seguridad informática y gestión de bases de datos.',
    h: [['mercado', 'Gestión de proyectos tecnológicos', 'Planificas, ejecutas y supervisas proyectos cumpliendo plazos, presupuesto y calidad.'],
      ['normas', 'Habilidades técnicas avanzadas', 'Manejas lenguajes de programación, administración de redes y desarrollo de aplicaciones.'],
      ['manos', 'Comunicación y trabajo en equipo', 'Explicas ideas técnicas con claridad y coordinas equipos para implementar soluciones.'],
      ['seguridad', 'Seguridad informática', 'Diseñas estrategias que protegen la información y los sistemas ante amenazas cibernéticas.'],
      ['idea', 'Mentalidad innovadora y emprendedora', 'Identificas tendencias y desarrollas oportunidades de negocio basadas en la tecnología.'],
      ['cambio', 'Adaptabilidad y aprendizaje continuo', 'Aprendes nuevas herramientas, lenguajes y metodologías al ritmo de la tecnología.'],
      ['problemas', 'Resolución de problemas complejos', 'Analizas fallas, identificas sus causas y aplicas soluciones que mejoran la operación.']] }
};
/* Propuesta de valor: [posición en iconos-valor.webp, título, detalle] */
const VALOR_BASE = {
  beca: [0, 'Beca de Manejo de Paquetes', 'Totalmente gratuita en primer año.'],
  clases: [1, 'Clases técnicas', 'Lo más importante es la práctica: 70&nbsp;% práctico y 30&nbsp;% teórico.'],
  aulas: [2, 'Educación de alta calidad', 'Docentes especialistas y aulas tecnológicas con laboratorios adecuados.'],
  flex: [3, 'Flexibilidad horaria', 'Adaptada a cada estudiante.'],
  titulo: [4, 'Título en Provisión Nacional', 'Al terminar tu carrera, válido en toda Bolivia.'],
  pilares: [5, 'Educación transversal con 5 pilares', 'Tecnología, liderazgo y desarrollo personal, emprendimiento, idiomas y responsabilidad social.'],
  enfoque: [6, 'Enfoque integral', 'Orientado a los desafíos del marketing.'],
  nuevas: [7, 'Nuevas tecnologías', 'Incluye nuevas tecnologías y herramientas digitales.']
};
const VALOR = { base: ['beca', 'clases', 'aulas', 'flex', 'titulo', 'pilares'], mercadotecnia: ['enfoque', 'clases', 'aulas', 'flex', 'titulo', 'nuevas'] };

/* ---- Lo mismo que explica el bot de WhatsApp (messenger/CarrerasWhatsApp.gs): si cambia uno, cambiar el otro ----
   t = dónde trabajar · m = por qué elegirla (consigue empleo, emprende, ya trabaja) · mc = microcredenciales · pi = pilares en esta carrera · pr = proyecto propio */
const TURNOS = [['Mañana', '09:00 a 12:00'], ['Tarde', '15:00 a 18:00'], ['Noche', '18:30 a 21:30']];
const MAS = {
  administracion: {
    t: ['Empresas privadas e instituciones públicas', 'Bancos, cooperativas y ONG', 'Áreas de talento humano, compras y operaciones', 'Áreas comerciales, financieras y de presupuestos', 'Tu propio negocio'],
    m: ['Las empresas buscan a quien ponga orden en personas, dinero y proyectos. Eso es lo que aprendes aquí.', 'Aprendes a crear tu plan de negocio, calcular costos y dirigirlo.', 'Lo que ya haces en tu trabajo se convierte en título, y con él puedes postular a mejores cargos.'],
    mc: ['Oficina digital y análisis de datos', 'Operaciones, compras e inventarios', 'Finanzas para MiPyME', 'Diseño y validación de emprendimientos', 'Comercio exterior'],
    pi: ['Hojas de cálculo, datos y automatización con IA.', '', 'Foro de liderazgo empresarial y visitas a empresas.', 'Comunicación administrativa bilingüe.', 'Gestión ética e inclusiva de personas.'],
    pr: 'una tienda, un servicio o una marca con su plan de negocio' },
  contaduria: {
    t: ['Estudios contables', 'Bancos, cooperativas y aseguradoras', 'Empresas comerciales e industriales', 'Instituciones públicas', 'Tu propio estudio contable'],
    m: ['Toda empresa debe llevar cuentas e impuestos: por eso esta profesión se necesita en todos los rubros.', 'Puedes abrir tu propio estudio contable y atender a varias empresas a la vez.', 'Sumas el título a tu experiencia con números y dominas tributación, costos y análisis financiero.'],
    mc: ['Registro y conciliación contable', 'Costos operativos', 'Cumplimiento tributario', 'Análisis financiero', 'Gabinete contable digital'],
    pi: ['Software contable, Excel y automatización con IA.', '', 'Aprendes a asesorar a una gerencia con números.', 'Inglés técnico para reportes.', 'Capacitaciones gratuitas a la comunidad.'],
    pr: 'tu propio estudio de servicios contables' },
  mercadotecnia: {
    t: ['Agencias de publicidad y medios digitales', 'Empresas comerciales, marcas y tiendas', 'Áreas de ventas y atención al cliente', 'Investigación de mercados', 'Tu propia marca o agencia'],
    m: ['Las empresas necesitan vender más, y buscan a quien sepa hacerlo con estrategia y redes.', 'Aprendes a crear tu marca, ponerle precio y venderla dentro y fuera de las redes.', 'Conviertes lo que ya vendes en una profesión: estrategia, campañas y resultados que se miden.'],
    mc: ['Investigación de mercados', 'Ventas consultivas', 'Diseño de piezas comerciales', 'Campañas y medición', 'CRM y fidelización'],
    pi: ['Marketing digital y analítica con IA.', '', 'Aprendes a dirigir equipos de ventas y presentar ideas.', 'Inglés técnico de mercadotecnia.', 'Campañas con causa social.'],
    pr: 'tu propia marca o agencia' },
  secretariado: {
    t: ['Gerencias de empresas', 'Instituciones públicas, ONG y organismos', 'Hoteles y clínicas', 'Estudios profesionales', 'Tu propio servicio de asistencia y eventos'],
    m: ['Gerencias, clínicas, hoteles e instituciones necesitan a alguien de confianza que haga que todo funcione.', 'Puedes ofrecer tus propios servicios de asistencia, protocolo y organización de eventos.', 'Ganas el título y pasas de apoyar en una oficina a un nivel ejecutivo.'],
    mc: ['Recepción y agenda ejecutiva', 'Redacción profesional', 'Archivo físico-digital', 'Atención bilingüe', 'Eventos y protocolo'],
    pi: ['Oficina digital y agenda inteligente con IA.', '', 'Aprendes a representar a la gerencia con seguridad.', 'Inglés empresarial e idioma originario.', 'Organización y cuidado del medio ambiente.'],
    pr: 'tu propio servicio de eventos o de asistencia ejecutiva' },
  sistemas: {
    t: ['Empresas de software', 'Bancos y cooperativas', 'Instituciones públicas', 'Tiendas y servicios de tecnología', 'Tu propio emprendimiento digital'],
    m: ['Hoy toda empresa depende de la tecnología, y necesita a quien la cree, la conecte y la cuide.', 'Puedes crear tu propia app, vender páginas web o abrir tu servicio técnico.', 'Ganas el título y pasas de dar soporte a desarrollar software.'],
    mc: ['Soporte y mantenimiento', 'Desarrollo web', 'Datos SQL y respaldo', 'Redes y seguridad', 'Aplicaciones móviles'],
    pi: ['IA aplicada a la programación y Hackatón CCA.', '', 'Lideras equipos en el Hackatón.', 'Inglés técnico y para negocios.', 'Alfabetización digital y reciclaje tecnológico.'],
    pr: 'tu propia app, página web o servicio tecnológico' }
};
const PILARES = [[13, 'Tecnología', 'Manejo de Paquetes, Google Workspace e inteligencia artificial.'], [7, 'Emprendimiento', 'Primer año lo investigas, segundo lo creas y tercero lo ejecutas. Lo presentas en ferias y en el CCA Innova Lab.'],
  [2, 'Liderazgo', 'Oratoria y debate.'], [5, 'Idiomas', ''], [14, 'Responsabilidad social', '']];

const RUTA = [
  { anio: '1.er año', cargo: 'Asistente', lema: 'Empiezas con bases sólidas', proyecto: 'Tu proyecto propio: lo investigas',
    puntos: ['Nivelación de 4 semanas para empezar parejo', 'Manejo de Paquetes y materias oficiales', 'Clínicas de tu carrera y eventos CCA', 'Microcredenciales'] },
  { anio: '2.º año', cargo: 'Analista', lema: 'Ganas experiencia laboral', proyecto: 'Tu proyecto propio: lo creas',
    puntos: ['Pasantía laboral', 'Google Workspace', '1 materia electiva', 'Encuentro con empleadores'] },
  { anio: '3.er año', cargo: 'Coordinador', lema: 'Te insertas en el trabajo', proyecto: 'Tu proyecto propio: lo ejecutas',
    puntos: ['Práctica laboral', 'Inteligencia artificial aplicada a tu carrera', 'Inglés para Negocios', '1 materia electiva', 'Taller de empleabilidad y modalidad de graduación'] }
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
const INVERSION = { mensual: '360', cuotas: '30', regMensual: '400', inscripcion: '200', contado: '9720', regContado: '10690' };   // respaldo; el valor vigente llega del CRM
const CURSOS = CARRERAS.map(function (c) {
  return { cat: 'Carreras', marca: '', sede: 'sucre', nombre: c.nombre, modalidad: 'Presencial', duracion: '3 años', horario: 'turnos de mañana de 09:00 a 12:00, tarde de 15:00 a 18:00 y noche de 18:30 a 21:30', precio: '', inicio: '', puntos: c.habilidades, id: c.id };
});
const DETALLES_CURSO = {};
CARRERAS.forEach(function (c) {
  DETALLES_CURSO[c.nombre] = { perfil: INFO[c.id].pp, gancho: INFO[c.id].g, destrezas: INFO[c.id].h, cargos: c.cargos, trabajo: MAS[c.id].t, perfilEgreso: c.habilidades.join(', ') + '.', dirigidoA: c.ideal, contenido: c.malla,
    requisitos: ['título de bachiller', 'carnet de identidad', 'certificado de nacimiento', 'si eres BTH, también tu certificado de BTH; todo en fotocopia simple y dentro de un fólder amarillo con nepaco'],
    certificacion: 'Al terminar recibes tu título en Provisión Nacional con Resolución Ministerial, y cada año un cargo certificado: Asistente, Analista y Coordinador.' };
});
