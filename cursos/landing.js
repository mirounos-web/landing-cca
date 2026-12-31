/* Generado por armar_landing.py: no editar a mano. */
  const EN_PRUEBA = /^(localhost|127\.)/.test(location.hostname);   // en la PC no se registran leads ni visitas
  const PARAMS_URL = new URLSearchParams(window.location.search);
  const ASESOR_URL = PARAMS_URL.get('asesor') || '';
  const CODIGO_ASESOR_URL = PARAMS_URL.get('a') || '';
  const SEDE_URL = PARAMS_URL.get('sede') || '';

  // URL del backend de Apps Script (doPost) que recibe los leads. Si el
  // deployment cambia, solo hay que actualizar esta línea.
  const URL_BACKEND_LEADS = EN_PRUEBA ? "" : "https://script.google.com/macros/s/AKfycbxrRb_t2t_yDOZ3-6Xxuy8Q36PfC2vYX54CJBO3tw82EBESx-kOFj8vlOq5MkBb2BXSUA/exec";

  const LOGO_CCA_B64 = "img/bf2864aac9.webp";
  const IMG1 = "img/50a711660e.webp";
  const IMG2 = "img/b6eb6e5a6a.webp";
  const IMG3 = "img/039f7ed59f.webp";
  const IMG_BANNER30 = "img/1bdaefdcd9.webp";
  const ICONOS_CURSO = {
    "ejecutivo_bancario": "img/cf00572e5b.webp",
    "mantenimiento_pcs": "img/d402774b66.webp",
    "de_cero_programador": "img/c6b3476dd6.webp",
    "dactilografia": "img/67a1a75298.webp",
    "autocad_revit": "img/d78de13543.webp",
    "oratoria_ninos": "img/4263cd43d0.webp",
    "oratoria_adolescentes": "img/b1e041b429.webp",
    "oratoria_debate_prof": "img/712b835c3a.webp",
    "coaching_oratoria": "img/bdabc642ac.webp",
    "community_manager": "img/f9d0081a82.webp",
    "diseno_grafico": "img/519c6a81bf.webp",
    "excel_basico": "img/62c1b947a8.webp",
    "instalaciones_electricas": "img/f564e4d5da.webp",
    "ofimatica": "img/d3e2b4c7d4.webp",
  };

  const FLYER_DACTILOGRAFIA_FLYER = "img/7d7358c87f.webp";
  const FLYER_EJECUTIVO_FLYER = "img/70148027e6.webp";
  const FLYER_AUTOCAD_FLYER = "img/56943405db.webp";
  const FLYER_ORATORIA_NINOS_FLYER = "img/58cbe1eb8a.webp";
  const FLYER_ORATORIA_ADOLESCENTES_FLYER = "img/53af7a6594.webp";
  const FLYER_ORATORIA_PROF_FLYER = "img/f7d73d4355.webp";
  const FLYER_COACHING_LIDERAZGO_FLYER = "img/62a2c6cc53.webp";
  const FLYER_COMMUNITY_MANAGER_FLYER = "img/d017c20851.webp";

  const FLYER_DISENO_GRAFICO_FLYER = "img/160ab8623b.webp";
  const FLYER_EXCEL_ECONOMIA_FLYER = "img/97cf6030c1.webp";
  const FLYER_EXCEL_BASICO_FLYER = "img/99b3d4eff5.webp";
  const FLYER_INSTALACIONES_FLYER = "img/074ee0b27d.webp";
  const FLYER_MANTENIMIENTO_FLYER = "img/e0ef8e7f7e.webp";
  const FLYER_OFIMATICA_FLYER = "img/fd546219ba.webp";
  const FLYER_PROGRAMACION_FLYER = "img/3d0183acdc.webp";

  const DETALLES_CURSO = {
  "EXPERTO EN MANTENIMIENTO REPARACIÓN DE PCS E INSTALACIÓN DE CÁMARAS DE SEGURIDAD": {
      "contenido": [
          "Fundamentos de hardware: procesador, RAM, almacenamiento, placa madre y periféricos",
          "Ensamblaje y configuración de computadoras: selección de componentes, armado paso a paso y BIOS/UEFI",
          "Sistemas operativos: instalación, configuración, drivers y software básico",
          "Mantenimiento preventivo: limpieza interna y externa, optimización y herramientas de diagnóstico",
          "Mantenimiento correctivo y reparación: diagnóstico de fallas, reemplazo de componentes y recuperación de información",
          "Asesoría y soporte técnico: evaluación de equipos, recomendación de componentes y atención al cliente",
          "Fundamentos de videovigilancia: tipos de sistemas, monitoreo y grabación",
          "Planificación del sistema de cámaras: puntos estratégicos, diseño y selección de equipos",
          "Componentes: cámaras analógicas e IP, domo, bullet y PTZ, DVR/NVR, fuentes y cableado",
          "Instalación física: soportes, montaje en paredes y techos, tendido y conexión del cableado",
          "Configuración: DVR/NVR, red, acceso remoto desde la PC y el celular, detección de movimiento",
          "Pruebas, monitoreo y mantenimiento del sistema, solución de problemas y capacitación al usuario"
      ],
      "ventajas": [
          "Dos especialidades en un solo programa: PCs + cámaras de seguridad",
          "12 módulos 100% prácticos",
          "Te prepara para trabajar por tu cuenta o en empresas de soporte técnico"
      ],
      "dirigidoA": "Jóvenes y adultos que quieran aprender un oficio técnico con salida laboral inmediata, técnicos que quieran sumar la instalación de cámaras a sus servicios y emprendedores que quieran abrir su propio servicio técnico.",
      "requisitos": [
          "Fotocopia de carnet de identidad vigente",
          "Comprobante de pago de la primera cuota"
      ],
      "metodologia": "Clases presenciales prácticas: armas, reparas y configuras equipos reales, e instalas y configuras un sistema de cámaras completo.",
      "certificacion": "Certificado de Instituto CCA.",
      "perfilEgreso": "Vas a poder armar, reparar y dar mantenimiento a computadoras, instalar sistemas operativos, y diseñar, instalar y configurar sistemas de cámaras de seguridad con acceso remoto desde el celular."
  },
  "GESTIÓN TRIBUTARIA, LABORAL Y ADMINISTRATIVA PARA EMPRENDEDORES Y EMPRESARIOS": {
      "contenido": [
          "Gestión tributaria aplicada a negocios: formalización, facturación y control de ventas, impuestos y obligaciones, calendario de vencimientos",
          "Gestión laboral y administración del personal: contratos, planillas y remuneraciones, aguinaldo, vacaciones, beneficios sociales y desvinculación",
          "Gestión administrativa, financiera y control empresarial: control de ingresos y gastos, flujo de caja, costos, precios, rentabilidad e indicadores"
      ],
      "ventajas": [
          "3 módulos prácticos aplicados a tu propio negocio",
          "Terminas con tu carpeta tributaria, planilla en Excel y flujo de caja listos",
          "Virtual: estudias desde tu casa o tu negocio"
      ],
      "dirigidoA": "Emprendedores, dueños de negocios y empresarios que quieren tener su negocio en regla con impuestos, trabajadores y finanzas, y personal administrativo de pequeñas y medianas empresas.",
      "requisitos": [
          "Fotocopia de carnet de identidad vigente",
          "Comprobante de pago de la primera cuota"
      ],
      "metodologia": "Clases virtuales prácticas: simulas la formalización de un negocio, haces registros mensuales, planillas en Excel, flujo de caja y presupuesto con casos reales.",
      "certificacion": "Certificado de Instituto CCA.",
      "perfilEgreso": "Vas a poder organizar la información tributaria de tu negocio, preparar registros laborales básicos y usar herramientas administrativas para controlar tu emprendimiento y tomar mejores decisiones."
  },
  "COACHING, ORATORIA Y LIDERAZGO": {
      "contenido": [
          "Comunicación estratégica y dominio escénico: autoridad verbal, lectura del público, presencia, control corporal e improvisación",
          "Técnicas avanzadas de persuasión y argumentación: storytelling, retórica, argumentos sólidos, refutación y debate",
          "Comunicación en medios y entornos profesionales: cámara, redes sociales, marca personal, entrevistas, pitch y comunicación bajo presión",
          "Oratoria de alto impacto y proyecto final: discursos que inspiran, liderazgo, improvisación en eventos y presentación pública grabada"
      ],
      "ventajas": [
          "4 módulos con práctica en cada clase",
          "160 horas académicas certificadas",
          "Retroalimentación personalizada de tu voz, lenguaje corporal y discurso"
      ],
      "dirigidoA": "Jóvenes, universitarios, profesionales, emprendedores y líderes que quieren hablar en público con seguridad, persuadir y liderar equipos.",
      "requisitos": [
          "Fotocopia de carnet de identidad vigente",
          "Comprobante de pago de la primera cuota"
      ],
      "metodologia": "Clases presenciales 100% prácticas: simulaciones de debate, presentaciones en cámara, situaciones de crisis y un discurso final grabado y evaluado.",
      "certificacion": "Certificado de Instituto CCA por 160 horas académicas (la legalización tiene un costo aparte).",
      "perfilEgreso": "Vas a poder expresarte con seguridad, liderazgo y persuasión en reuniones, entrevistas, exposiciones y eventos, y diseñar y presentar discursos de alto impacto."
  },
  "TÉCNICO EN CONTABILIDAD Y GESTIÓN MINERA": {
      "contenido": [
          "Contabilidad aplicada al sector minero: estructura de la empresa minera, etapas del proceso y plan de cuentas especializado",
          "Registro contable de operaciones mineras: compras, materiales, mano de obra, activos y depreciación",
          "Contabilidad de costos mineros: costos de extracción, perforación, transporte y procesamiento, costo por tonelada",
          "Control contable del proceso productivo: tonelaje, ley del mineral, concentrados, kardex y conciliación con producción",
          "Comercialización y liquidación de minerales: cotizaciones, deducciones, valor bruto y neto, liquidación",
          "Tributación minera: IVA, IT, IUE, Regalía Minera, facturación y vencimientos",
          "Activos fijos, maquinaria y costos de operación: registro, depreciación, mantenimiento y combustibles",
          "Cierre contable, análisis y control: conciliaciones, cierres mensual y anual, estados financieros",
          "Gestión contable minera y proyecto final: reportes, Excel aplicado y caso integral de una empresa minera simulada"
      ],
      "ventajas": [
          "9 módulos, enfoque teórico – práctico – laboral",
          "Proyecto final integrador: de la operación al cierre contable",
          "Virtual: lunes, miércoles y viernes"
      ],
      "dirigidoA": "Bachilleres, estudiantes y técnicos que quieren trabajar en empresas, cooperativas u operaciones mineras, y personal administrativo o contable del sector minero.",
      "requisitos": [
          "Fotocopia de carnet de identidad vigente",
          "Comprobante de pago de la primera cuota"
      ],
      "metodologia": "Clases virtuales con casos prácticos de una empresa minera simulada en cada módulo: planes de cuentas, costos, liquidaciones de mineral y cierres contables.",
      "certificacion": "Certificado de Instituto CCA · Nivel Técnico Especializado.",
      "perfilEgreso": "Vas a poder apoyar técnicamente la contabilidad y administración de una empresa minera: registros contables, costos mineros, inventarios, liquidaciones de minerales, obligaciones tributarias y cierres contables."
  },
  "EXPERTO EN EXPORTACIÓN Y COMERCIO INTERNACIONAL DE MINERALES": {
      "contenido": [
          "Industria minera y mercado internacional: cadena de valor, mercados de destino, bolsas y cotizaciones",
          "Caracterización, valoración y calidad del mineral: ley, contenido metálico, humedad, análisis químico y penalidades",
          "Comercialización y liquidación internacional: precios provisionales y definitivos, deducciones, valor neto y liquidaciones",
          "Negociación internacional y contratos mineros: compradores, ofertas comerciales y cláusulas del contrato",
          "Incoterms y logística internacional: transporte, rutas, puertos, seguros y costos logísticos",
          "Trámites y normativa de exportación: SENARECOM, NIM, formularios M-02 y M-03, Aduana, DUE y SIDUNEA",
          "Tributación, regalías y cumplimiento en exportaciones mineras",
          "Medios de pago, financiamiento y gestión de riesgos: carta de crédito, cobranza documentaria, riesgos y garantías",
          "Gestión integral de una exportación minera y proyecto final: expediente completo de exportación"
      ],
      "ventajas": [
          "9 módulos de especialización profesional",
          "Proyecto final: armas un expediente de exportación real de principio a fin",
          "Virtual: lunes, miércoles y viernes"
      ],
      "dirigidoA": "Profesionales y técnicos del sector minero, comercio exterior, contabilidad o administración, y emprendedores que quieren exportar minerales.",
      "requisitos": [
          "Fotocopia de carnet de identidad vigente",
          "Comprobante de pago de la primera cuota"
      ],
      "metodologia": "Clases virtuales con casos prácticos en cada módulo: cálculo del valor de un concentrado, liquidaciones internacionales, contratos, logística y expediente de exportación.",
      "certificacion": "Certificado de Instituto CCA · Especialización Profesional.",
      "perfilEgreso": "Vas a poder gestionar operaciones de comercialización y exportación de minerales: negociar con compradores, armar expedientes de exportación, coordinar con Aduana y SENARECOM, y analizar liquidaciones, costos y riesgos."
  },
  "EXPERTO EN COMERCIO, EXPORTACIÓN Y CONTABILIDAD MINERA": {
      "contenido": [
          "Fundamentos del comercio y la actividad minera: sector minero en Bolivia, cadena de valor, precios, cotizaciones y costos básicos",
          "Comercio y exportación minera: mercados y compradores, contrato internacional, documentación, Incoterms, logística y aduana",
          "Contabilidad aplicada al sector minero: partida doble, registros de compras y ventas de minerales, libro diario y mayor",
          "Costos, gestión administrativa y proyecto final: costeo de una exportación, flujo de caja, reportes y simulación de compra y exportación"
      ],
      "ventajas": [
          "4 módulos, uno por mes",
          "72 horas académicas · 48 sesiones",
          "Talleres prácticos y simulación de una exportación real"
      ],
      "dirigidoA": "Jóvenes de 18 a 45 años, trabajadores y emprendedores del sector minero y personas que quieren entrar al comercio y exportación de minerales.",
      "requisitos": [
          "Fotocopia de carnet de identidad vigente",
          "Comprobante de pago de la primera cuota"
      ],
      "metodologia": "Clases prácticas con talleres de cotización, simulación documental de exportación, registro contable integral y un proyecto final de compra y exportación de minerales.",
      "certificacion": "Certificado de Instituto CCA por 72 horas académicas.",
      "perfilEgreso": "Vas a poder cotizar y comercializar minerales, preparar la documentación de una exportación, llevar la contabilidad básica de una operación minera y calcular costos y márgenes."
  },
  "EXPERTO EN ORATORIA PARA DEFENSAS DE TESIS Y PROYECTOS DE GRADO": {
      "contenido": [
          "Oratoria práctica, seguridad y dominio de la exposición: miedo escénico, voz, dicción, lenguaje corporal",
          "Construcción y estructuración de la defensa: problema y objetivos, marco teórico, resultados y diseño de diapositivas académicas",
          "Argumentación, respuestas al tribunal y simulacro final: preguntas difíciles, situaciones de presión y simulación integral de defensa"
      ],
      "ventajas": [
          "3 módulos 100% prácticos",
          "Simulacro de defensa ante tribunal con retroalimentación",
          "Docentes de excelencia y certificación incluida"
      ],
      "dirigidoA": "Universitarios en fase final, egresados por titularse, postgraduantes y profesionales que deben defender su tesis o proyecto de grado ante un tribunal.",
      "requisitos": [
          "Fotocopia de carnet de identidad vigente",
          "Comprobante de pago de la primera cuota"
      ],
      "metodologia": "Metodología 100% práctica: ensayas tu propia exposición, armas tu guion y diapositivas, y practicas respuestas ante un tribunal simulado.",
      "certificacion": "Certificación incluida.",
      "perfilEgreso": "Vas a poder defender tu tesis o proyecto de grado con seguridad: controlar los nervios, exponer con claridad y responder con fundamento las preguntas del tribunal."
  },
  "ASISTENTE DE CONTABILIDAD": {
    "contenido": [
      "Contabilidad comercial, estados financieros y normas NIC/NIIF",
      "Régimen tributario boliviano: IVA, IT, IUE, formularios SIAT y facturación electrónica",
      "Gestión administrativa y financiera: presupuestos y proyectos",
      "Recursos humanos: derecho laboral, planillas, aportes patronales, finiquitos",
      "Sistemas contables computarizados: Visual, SIC JAC, SIGEP, SICOES"
    ],
    "ventajas": [
      "Ruta progresiva de 5 módulos, de lo básico a lo avanzado",
      "Plataforma Moodle con clases grabadas para repasar",
      "Opción de prácticas/pasantías según convenios y cupos"
    ],
    "dirigidoA": "Bachilleres y jóvenes en busca de su primer empleo, personal administrativo que quiera formalizar sus conocimientos contables, y emprendedores que llevan la contabilidad de su propio negocio.",
    "requisitos": [
        "Fotocopia de carnet de identidad vigente",
        "Comprobante de pago de la primera cuota"
      ],
    "metodologia": "Clases presenciales con práctica directa en sistemas contables reales (Visual, SIC JAC, SIGEP), avanzando en 5 módulos de lo básico a lo avanzado.",
    "certificacion": "Certificado de Instituto CCA que acredita la formación en Asistente de Contabilidad.",
    "perfilEgreso": "Vas a poder llevar la contabilidad comercial de una empresa, presentar formularios tributarios ante el SIAT, gestionar planillas y aportes patronales, y operar los principales sistemas contables que se usan en Bolivia."
  },
  "EJECUTIVO BANCARIO": {
    "contenido": [
      "Atención al cliente: comunicación efectiva y manejo de reclamos",
      "Ley 393 de Servicios Financieros y normativa bancaria",
      "Operativa bancaria: títulos valores, boletas de garantía, líneas de crédito, QR",
      "Cajero bancario: manipulación de dinero, procedimientos de caja, DPF",
      "Análisis crediticio: las 5 C, ratios financieros",
      "Oficial de créditos: mercadeo, gestión de riesgos, cobranza"
    ],
    "ventajas": [
      "Formación integrada: atención, normativa, operativa, caja y crédito",
      "Simulaciones reales de ventanilla, formularios y carpetas de crédito",
      "Plataforma Moodle con casos reales y simulados"
    ],
    "dirigidoA": "Bachilleres que quieran ingresar al sector financiero, y personas que ya trabajan en banca y buscan formalizar y ampliar sus conocimientos en atención al cliente, caja y análisis crediticio.",
    "requisitos": [
        "Fotocopia de carnet de identidad vigente",
        "Comprobante de pago de la primera cuota"
      ],
    "metodologia": "Formación presencial con simulaciones reales de ventanilla, formularios bancarios y carpetas de crédito, con una plataforma Moodle de apoyo con casos prácticos.",
    "certificacion": "Certificado de ESAM, en convenio con la Universidad Siglo XX, que acredita la formación en Ejecutivo Bancario.",
    "perfilEgreso": "Vas a poder atender a un cliente en ventanilla, operar como cajero/a, armar una carpeta de crédito completa, y aplicar la Ley 393 de Servicios Financieros en la operativa diaria de una entidad bancaria."
  },
  "EXPERTO EN MANTENIMIENTO Y REPARACIÓN DE PCs - LAPTOPS - IMPRESORAS - INSTALACIÓN DE CÁMARAS": {
    "contenido": [
      "Mantenimiento y reparación de PC de escritorio: placa madre, BIOS, RAM, fuentes ATX",
      "Mantenimiento de laptops: pantallas, teclados, baterías, SSD/HDD/NVMe",
      "Mantenimiento de impresoras: cartucho y sistema continuo, cabezales",
      "Instalación y configuración de cámaras de seguridad (CCTV) con DVR",
      "Monitoreo remoto desde celular y respaldo de grabaciones",
      "IA como apoyo para diagnóstico de fallas"
    ],
    "ventajas": [
      "Práctica intensiva con equipos y herramientas del laboratorio",
      "Resolución de fallas reales y simuladas",
      "Aprendes a armar presupuestos y dar asesoría técnica"
    ],
    "dirigidoA": "Personas sin experiencia técnica previa que buscan un oficio con salida laboral inmediata, y técnicos empíricos que ya reparan equipos y quieren formalizar y ampliar sus conocimientos.",
    "requisitos": [
        "Fotocopia de carnet de identidad vigente",
        "Comprobante de pago de la primera cuota"
      ],
    "metodologia": "Práctica intensiva con equipos y herramientas de laboratorio, resolviendo fallas reales y simuladas, con apoyo de IA para el diagnóstico.",
    "certificacion": "Certificado de ESAM, en convenio con la Universidad Siglo XX, que acredita la formación en Mantenimiento y Reparación de PCs, Laptops, Impresoras e Instalación de Cámaras.",
    "perfilEgreso": "Vas a poder diagnosticar y reparar PCs, laptops e impresoras, instalar y configurar sistemas de cámaras CCTV con monitoreo remoto, y armar presupuestos de servicio técnico para tus propios clientes."
  },
  "HARDWARE Y ELECTRÓNICA": {
    "contenido": [
      "Electrónica: Ley de Ohm, diseño de PCB con KiCad, simulación con Multisim/Proteus",
      "Hardware: arquitectura y ensamblaje de PC, BIOS/UEFI, redes básicas",
      "Robótica: Arduino, sensores, actuadores, automatización",
      "Inglés técnico aplicado a electrónica, hardware y robótica",
      "Proyecto Integrador final: diseño, desarrollo y defensa de un sistema funcional"
    ],
    "ventajas": [
      "Ruta de 3 módulos + 1 mes de proyecto integrador",
      "Certificación por módulo + certificación integral",
      "Toolkit y prácticas con instrumentos reales",
      "Tutoría personalizada para el proyecto final"
    ],
    "dirigidoA": "Estudiantes y entusiastas de la electrónica y la robótica que buscan una base técnica sólida, y técnicos en informática que quieran ampliar su perfil hacia hardware y automatización.",
    "requisitos": [
        "Fotocopia de carnet de identidad vigente",
        "Comprobante de pago de la primera cuota"
      ],
    "metodologia": "3 módulos más 1 mes de proyecto integrador, con toolkit propio, instrumentos reales y tutoría personalizada para el proyecto final.",
    "certificacion": "Certificación por cada módulo aprobado, más una certificación integral al completar el programa.",
    "perfilEgreso": "Vas a poder diseñar y simular circuitos con KiCad y Multisim/Proteus, ensamblar y diagnosticar hardware de PC, y programar proyectos de automatización con Arduino."
  },
  "MANEJO DE PAQUETES PRESENCIAL": {
    "contenido": [
      "Productividad digital, IA y Google Workspace",
      "Word (básico a avanzado) y diagramación con Visio/draw.io",
      "Excel y Power BI: fórmulas, tablas dinámicas, dashboards",
      "PowerPoint, Canva y edición de imágenes con Photoshop/Photopea",
      "Edición de video con CapCut",
      "Proyecto integrador final y defensa de portafolio"
    ],
    "ventajas": [
      "4 módulos: productividad, documentación, Excel/Power BI y comunicación visual",
      "24 sesiones prácticas con portafolio de evidencias",
      "Computadora de uso individual durante las prácticas",
      "Incluye acceso al programa de Dactilografía"
    ],
    "dirigidoA": "Diseñado para quienes buscan pasar de la ejecución manual a la gestión inteligente de la información: público en general que quiera actualizar su perfil digital, estudiantes de colegio, pregrado y postgrado, emprendedores y freelancers, personal administrativo, y profesionales de cualquier área.",
    "requisitos": [
        "Fotocopia de carnet de identidad vigente",
        "Comprobante de pago de la primera cuota"
      ],
    "metodologia": "Programa presencial de 6 meses que desarrolla competencias operativas y de Inteligencia Artificial para automatizar documentación, gestionar flujos de trabajo en la nube, analizar datos y crear contenido multimedia.",
    "certificacion": "Incluye certificación de Instituto CCA al completar el programa.",
    "perfilEgreso": "Vas a poder automatizar informes y documentos con IA, construir dashboards en Excel y Power BI, diseñar piezas gráficas y editar video, y presentar un portafolio completo de evidencias."
  },
  "DE CERO A PROGRAMADOR": {
    "contenido": [
      "Fundamentos: Python, C++, Git/GitHub, estructuras de control",
      "Programación intermedia y orientada a objetos: clases, herencia, polimorfismo",
      "Bases de datos relacionales: modelo Entidad-Relación, SQL básico y avanzado",
      "Integración de Python y C++ con SQL, operaciones CRUD",
      "Proyecto Final Integrador"
    ],
    "ventajas": [
      "Formación progresiva, apta sin conocimientos previos",
      "Laboratorios de código desde las primeras sesiones",
      "IA como apoyo para comprensión y depuración",
      "Revisión de código y retroalimentación personalizada"
    ],
    "dirigidoA": "Personas sin experiencia previa en programación que quieran iniciarse en el desarrollo de software, y bachilleres o estudiantes que buscan una base sólida en lógica de programación y bases de datos.",
    "requisitos": [
        "Fotocopia de carnet de identidad vigente",
        "Comprobante de pago de la primera cuota"
      ],
    "metodologia": "Formación progresiva desde cero, con laboratorios de código desde las primeras sesiones, apoyo de IA para comprender y depurar errores, y revisión personalizada de cada proyecto.",
    "certificacion": "Certificado de ESAM, en convenio con la Universidad Siglo XX, que acredita la formación en Desarrollo de Software.",
    "perfilEgreso": "Vas a poder programar en Python y C++, diseñar bases de datos relacionales y escribir consultas SQL, usar Git/GitHub para control de versiones, y presentar un proyecto final integrador."
  },
  "DACTILOGRAFÍA COMPUTARIZADA + IA": {
    "contenido": [
      "Fundamentos: partes de la computadora, zonas del teclado, postura correcta",
      "Digitación: teclado alfabético y numérico, mayúsculas y puntuación",
      "Velocidad y precisión: ejercicios cronometrados de transcripción",
      "Dactilografía e IA: uso de ChatGPT para mejorar precisión y redacción"
    ],
    "ventajas": [
      "Entrenamiento progresivo con software mecanográfico",
      "Prácticas en laboratorio con plataforma Moodle",
      "Evidencias medibles: palabras por minuto y % de precisión"
    ],
    "dirigidoA": "Estudiantes, personal administrativo y cualquier persona que quiera escribir más rápido y con menos errores, con apoyo de software mecanográfico e IA para mejorar su redacción.",
    "requisitos": [
        "Fotocopia de carnet de identidad vigente",
        "Comprobante de pago de la primera cuota"
      ],
    "metodologia": "Entrenamiento progresivo con software mecanográfico y prácticas de laboratorio, con seguimiento medible de velocidad (palabras por minuto) y precisión.",
    "certificacion": "Certificado de ESAM, en convenio con la Universidad Siglo XX, que acredita la formación en Dactilografía Computarizada + IA.",
    "perfilEgreso": "Vas a escribir con mayor velocidad y precisión en el teclado alfabético y numérico, y vas a usar IA como apoyo para mejorar tu redacción."
  },
  "EXPERTO EN AUTOCAD, REVIT, SKETCHUP + PACK DE HERRAMIENTAS": {
    "contenido": [
      "AutoCAD 2D: herramientas de dibujo, anotación, layout e impresión, bloques",
      "SketchUp: modelado arquitectónico, terreno, materiales y renderizado",
      "Revit: modelado (muros, columnas, puertas, ventanas, losas), elementos avanzados",
      "Documentación final: cortes, fachadas, planos, renderizado y recorrido en video",
      "IA integrada (Autodesk AI) en el flujo de diseño"
    ],
    "ventajas": [
      "Aprendizaje centrado en proyectos desde cero",
      "Entrega de archivos editables y PDF para tu portafolio",
      "Retroalimentación personalizada sobre precisión y presentación"
    ],
    "dirigidoA": "Estudiantes y profesionales de arquitectura, construcción e ingeniería que necesiten dominar las herramientas de diseño y modelado 2D/3D más usadas del sector.",
    "requisitos": [
        "Fotocopia de carnet de identidad vigente",
        "Comprobante de pago de la primera cuota"
      ],
    "metodologia": "Aprendizaje centrado en proyectos reales desde cero, con retroalimentación personalizada sobre precisión y presentación, usando IA integrada (Autodesk AI) en el flujo de trabajo.",
    "certificacion": "Certificado de ESAM, en convenio con la Universidad Siglo XX, que acredita la formación en AutoCAD, Revit y SketchUp.",
    "perfilEgreso": "Vas a poder dibujar planos en AutoCAD 2D, modelar proyectos arquitectónicos en SketchUp y Revit, y entregar documentación final con cortes, fachadas, renders y recorridos en video."
  },
  "Oratoria, Liderazgo y Debate Estudiantil — Niños": {
    "contenido": [
      "Oratoria: hablar con confianza, control de nervios, expresión corporal",
      "Mini exposiciones e improvisación adaptadas a su edad",
      "Liderazgo: trabajo en equipo, resolución pacífica de conflictos",
      "Inteligencia emocional: manejo del enojo, empatía",
      "Debate estudiantil: preparación de exposiciones y presentación final"
    ],
    "ventajas": [
      "Actividades adaptadas a la edad: juegos, dramatizaciones",
      "Retroalimentación positiva centrada en los avances de cada niño/a",
      "Recursos visuales y acompañamiento en el uso de IA"
    ],
    "dirigidoA": "Niñas y niños que quieran ganar confianza al hablar en público, con juegos, dramatizaciones y actividades adaptadas a su edad.",
    "requisitos": [
        "Fotocopia de carnet de identidad o certificado de nacimiento del niño/a",
        "Autorización firmada del padre, madre o tutor",
        "Comprobante de pago de la primera cuota"
      ],
    "metodologia": "Actividades lúdicas adaptadas a la edad (juegos, dramatizaciones, mini exposiciones), con retroalimentación positiva centrada en los avances de cada niño/a.",
    "certificacion": "Certificado de participación de ESAM, en convenio con la Universidad Siglo XX.",
    "perfilEgreso": "Tu hijo/a va a poder expresarse con más confianza frente a un público, trabajar en equipo, y participar en un debate estudiantil."
  },
  "Oratoria, Liderazgo y Debate Estudiantil — Adolescentes": {
    "contenido": [
      "Oratoria: manejo del miedo escénico, dicción, lenguaje corporal",
      "Liderazgo juvenil: comunicación asertiva, resolución de conflictos",
      "Inteligencia emocional: reconocimiento de emociones, empatía",
      "Debate estudiantil: argumentación y contraargumentación",
      "Presentación final con debate práctico"
    ],
    "ventajas": [
      "Práctica constante con exposiciones y debates",
      "Feedback sobre voz, postura y argumentación",
      "Fortalece pensamiento crítico y convivencia"
    ],
    "dirigidoA": "Adolescentes que quieran perder el miedo escénico, mejorar su comunicación y desarrollar pensamiento crítico a través del debate.",
    "requisitos": [
        "Fotocopia de carnet de identidad vigente",
        "Autorización firmada del padre, madre o tutor (menores de edad)",
        "Comprobante de pago de la primera cuota"
      ],
    "metodologia": "Práctica constante con exposiciones y debates, con retroalimentación individual sobre voz, postura y argumentación.",
    "certificacion": "Certificado de ESAM, en convenio con la Universidad Siglo XX, que acredita la formación en Oratoria, Liderazgo y Debate Estudiantil.",
    "perfilEgreso": "Vas a poder hablar en público con seguridad, argumentar y contraargumentar en un debate, y manejar conflictos con comunicación asertiva."
  },
  "EXPERTO EN COACHING + ORATORIA Y LIDERAZGO PROFESIONAL": {
    "contenido": [
      "Oratoria profesional: discursos, voz, persuasión, storytelling",
      "Coaching: autoconocimiento y liderazgo consciente",
      "Comunicación efectiva: escucha activa, preguntas poderosas, feedback",
      "Debate profesional: argumentación, pensamiento crítico, falacias",
      "Simulación de debates y evaluación final integradora",
      "IA para construcción de discursos y análisis argumentativo"
    ],
    "ventajas": [
      "Talleres de exposición, persuasión y debate",
      "Simulaciones de entrevistas, reuniones y paneles",
      "IA para estructurar discursos"
    ],
    "dirigidoA": "Profesionales, líderes de equipo y emprendedores que necesiten comunicar con persuasión, liderar con más consciencia, y defender sus ideas en entornos de debate profesional.",
    "requisitos": [
        "Fotocopia de carnet de identidad vigente",
        "Comprobante de pago de la primera cuota"
      ],
    "metodologia": "Talleres de exposición, persuasión y debate, con simulaciones de entrevistas, reuniones y paneles, y uso de IA para estructurar discursos.",
    "certificacion": "Certificado de ESAM, en convenio con la Universidad Siglo XX, que acredita la formación en Coaching + Oratoria y Liderazgo Profesional.",
    "perfilEgreso": "Vas a poder dar discursos persuasivos, aplicar herramientas de coaching a tu liderazgo, y argumentar con solidez en un debate profesional."
  },
  "EXPERTO EN COACHING + ORATORIA Y LIDERAZGO": {
    "contenido": [
      "Oratoria: miedo escénico, lenguaje verbal y no verbal, improvisación",
      "Liderazgo: argumentación, comunicación asertiva, influencia",
      "Coaching: desarrollo personal, planificación de metas",
      "Presentación final integrando discurso, liderazgo y coaching",
      "IA (ChatGPT) para redactar y simular discursos"
    ],
    "ventajas": [
      "Metodología vivencial: exposiciones, dinámicas, feedback",
      "Espacio de práctica escénica y recursos audiovisuales",
      "Evaluación por progreso y desempeño práctico"
    ],
    "dirigidoA": "Personas que buscan perder el miedo escénico, fortalecer su liderazgo personal y trazar un plan de desarrollo con herramientas de coaching.",
    "requisitos": [
        "Fotocopia de carnet de identidad vigente",
        "Comprobante de pago de la primera cuota"
      ],
    "metodologia": "Metodología vivencial con exposiciones, dinámicas y feedback constante, apoyada en IA (ChatGPT) para redactar y simular discursos.",
    "certificacion": "Certificado de ESAM, en convenio con la Universidad Siglo XX, que acredita la formación en Coaching + Oratoria y Liderazgo.",
    "perfilEgreso": "Vas a poder hablar en público sin miedo escénico, argumentar con influencia, y planificar tus propias metas personales con herramientas de coaching."
  },
  "MARKETING DIGITAL Y CREACIÓN DE CONTENIDO CON IA": {
    "contenido": [
      "Community Management: Meta Business Suite, TikTok Business, WhatsApp Business",
      "Creación de contenido: guiones virales, grabación vertical, Canva, CapCut",
      "Publicidad digital e IA: prompts para copywriting, IA generativa",
      "Publicidad paga en Meta Ads y TikTok Business",
      "Análisis de rendimiento: KPIs y optimización de campañas"
    ],
    "ventajas": [
      "Proyecto integrador para una marca real",
      "Práctica con gestores de redes y software de edición",
      "Portafolio digital con piezas, videos y campañas reales"
    ],
    "dirigidoA": "Emprendedores que manejan las redes de su propio negocio, y personas que buscan especializarse en gestión de redes sociales, creación de contenido y publicidad digital.",
    "requisitos": [
        "Fotocopia de carnet de identidad vigente",
        "Comprobante de pago de la primera cuota"
      ],
    "metodologia": "Proyecto integrador para una marca real, con práctica directa en gestores de redes y software de edición (Canva, CapCut).",
    "certificacion": "Certificado de ESAM, en convenio con la Universidad Siglo XX, que acredita la formación en Community Manager y Marketing Digital.",
    "perfilEgreso": "Vas a poder administrar las redes sociales de una marca, crear contenido para TikTok e Instagram, correr campañas de Meta Ads y TikTok Business, y medir resultados con KPIs."
  },
  "EXPERTO EN DISEÑO GRAFICO": {
    "contenido": [
      "Photoshop: retoque profesional, fotomontajes, automatización con IA",
      "Illustrator: diseño vectorial, brand board, automatización de trazos",
      "InDesign: maquetación editorial, catálogos, flujos con IA",
      "Preparación de archivos para impresión y medios digitales",
      "IA generativa transversal en las 3 herramientas Adobe"
    ],
    "ventajas": [
      "Proyecto formativo para tu portafolio profesional",
      "Práctica directa con software Adobe e IA",
      "Entrega de archivos editables"
    ],
    "dirigidoA": "Personas interesadas en el diseño gráfico profesional, ya trabajen en publicidad y comunicación o quieran iniciar su propio emprendimiento de diseño.",
    "requisitos": [
        "Fotocopia de carnet de identidad vigente",
        "Comprobante de pago de la primera cuota"
      ],
    "metodologia": "Práctica directa con el paquete Adobe (Photoshop, Illustrator, InDesign) e IA generativa integrada en cada herramienta, con un proyecto formativo para portafolio.",
    "certificacion": "Certificado de ESAM, en convenio con la Universidad Siglo XX, que acredita la formación en Diseño Gráfico.",
    "perfilEgreso": "Vas a poder retocar y componer imágenes en Photoshop, crear diseño vectorial y branding en Illustrator, maquetar catálogos y publicaciones en InDesign, y preparar archivos para impresión y medios digitales."
  },
  "Excel + Power BI + IA para el Área Económica": {
    "contenido": [
      "Excel básico: presupuestos, flujo de caja, control financiero",
      "Excel intermedio: funciones financieras (VA, VF, TIR, VNA)",
      "Excel avanzado + Power BI: macros, Power Pivot, Power Query, dashboards",
      "Excel avanzado + IA: informes automáticos, análisis predictivo",
      "Proyecto final: dashboard ejecutivo con análisis financiero automatizado"
    ],
    "ventajas": [
      "Modalidad virtual compatible con trabajo o estudio",
      "Casos aplicados a finanzas y control gerencial",
      "Proyecto final con archivos reutilizables"
    ],
    "dirigidoA": "Profesionales de áreas económicas, financieras y administrativas que necesiten controlar presupuestos, analizar datos financieros y automatizar reportes.",
    "requisitos": [
        "Fotocopia de carnet de identidad vigente",
        "Comprobante de pago de la primera cuota"
      ],
    "metodologia": "Modalidad virtual compatible con trabajo o estudio, con casos aplicados a finanzas y control gerencial, y un proyecto final con archivos reutilizables.",
    "certificacion": "Certificado de ESAM, en convenio con la Universidad Siglo XX, que acredita la formación en Excel + Power BI + IA para el Área Económica.",
    "perfilEgreso": "Vas a poder construir presupuestos y flujos de caja, calcular indicadores financieros (VA, VF, TIR, VNA), y armar un dashboard ejecutivo con Power BI y análisis automatizado con IA."
  },
  "EXPERTO EN EXCEL BÁSICO, INTERMEDIO Y AVANZADO CON IA": {
    "contenido": [
      "Excel básico: SUMA, PROMEDIO, CONTAR.SI, formato condicional",
      "Excel intermedio: SI, funciones lógicas, BUSCARV, ÍNDICE/COINCIDIR, BUSCARX",
      "Excel avanzado + IA: macros, VBA, Power Pivot, modelado con DAX",
      "Integración de IA en entornos VBA"
    ],
    "ventajas": [
      "Aprendizaje escalonado, de lo básico a lo avanzado",
      "Casos administrativos, financieros y comerciales reales",
      "Reportes y tableros reutilizables"
    ],
    "dirigidoA": "Personas que usan Excel en su trabajo diario y quieren pasar de lo básico a un manejo avanzado, con macros, VBA e IA integrada.",
    "requisitos": [
        "Fotocopia de carnet de identidad vigente",
        "Comprobante de pago de la primera cuota"
      ],
    "metodologia": "Aprendizaje escalonado de lo básico a lo avanzado, con casos administrativos, financieros y comerciales reales.",
    "certificacion": "Certificado de ESAM, en convenio con la Universidad Siglo XX, que acredita la formación en Excel Básico, Intermedio y Avanzado con IA.",
    "perfilEgreso": "Vas a poder usar fórmulas y funciones lógicas, construir reportes con BUSCARV e ÍNDICE/COINCIDIR, automatizar tareas con macros y VBA, e integrar IA en tus hojas de cálculo."
  },
  "EXPERTO EN INSTALACIONES ELÉCTRICAS SEGURIDAD ELECTRÓNICA Y DOMÓTICA": {
    "contenido": [
      "Instalaciones eléctricas bajo norma NB-777, tableros y puesta a tierra",
      "Presupuestos eléctricos y trámites ante SIB y Alcaldía",
      "Domótica: interruptores inteligentes, integración con Alexa/Google Assistant",
      "Seguridad electrónica: CCTV, cercos eléctricos, videoporteros",
      "Proyectos finales integradores con simulación de escenarios reales"
    ],
    "ventajas": [
      "Talleres de montaje, medición y conexión supervisados",
      "Proyectos integradores con equipos de laboratorio",
      "Énfasis en protocolos preventivos y calidad técnica"
    ],
    "dirigidoA": "Personas que buscan aprender un oficio técnico con alta demanda, y electricistas empíricos que quieran formalizar sus conocimientos bajo normativa boliviana (NB-777).",
    "requisitos": [
        "Fotocopia de carnet de identidad vigente",
        "Comprobante de pago de la primera cuota"
      ],
    "metodologia": "Talleres de montaje, medición y conexión supervisados, con proyectos integradores en equipos de laboratorio y énfasis en protocolos preventivos.",
    "certificacion": "Certificado de ESAM, en convenio con la Universidad Siglo XX, que acredita la formación en Instalaciones Eléctricas, Seguridad Electrónica y Domótica.",
    "perfilEgreso": "Vas a poder diseñar y ejecutar instalaciones eléctricas bajo norma NB-777, armar presupuestos eléctricos, instalar sistemas de domótica y CCTV, y gestionar trámites ante SIB y la Alcaldía."
  },
  "OFIMÁTICA": {
    "contenido": [
      "Fundamentos digitales, Windows y conceptos de IA",
      "Word profesional: formato, tablas, generación de contenido con IA",
      "Excel: fórmulas, funciones lógicas, tablas y dashboards",
      "PowerPoint y Canva: presentaciones y piezas gráficas",
      "Google Workspace y trabajo colaborativo en la nube",
      "Proyecto final integrador: portafolio digital completo"
    ],
    "ventajas": [
      "Metodología 30% explicación / 70% práctica",
      "Portafolio digital final completo",
      "Acceso al programa de Dactilografía"
    ],
    "dirigidoA": "Personas que necesiten una base sólida de herramientas ofimáticas para el trabajo o el estudio: Word, Excel, PowerPoint y Google Workspace, con apoyo de IA.",
    "requisitos": [
        "Fotocopia de carnet de identidad vigente",
        "Comprobante de pago de la primera cuota"
      ],
    "metodologia": "Metodología 30% explicación / 70% práctica, con proyecto final integrador para armar tu propio portafolio digital.",
    "certificacion": "Certificado de ESAM, en convenio con la Universidad Siglo XX, que acredita la formación en Ofimática.",
    "perfilEgreso": "Vas a poder redactar documentos profesionales en Word, construir tablas y dashboards en Excel, armar presentaciones en PowerPoint y Canva, y trabajar de forma colaborativa en Google Workspace."
  }
};




  const CURSOS = [
    { cat: "Contabilidad y Finanzas", marca: "CCA", nombre: "ASISTENTE DE CONTABILIDAD", modalidad: "Presencial", duracion: "10 meses", horario: "Lun, Mié y Vie · 19:30-21:00", precio: "Inscripción Bs 200 · Bs 350/mes · Bs 3.500 al contado", inicio: "24 de agosto de 2026", puntos: ["Contabilidad comercial y normas NIC/NIIF", "Régimen tributario boliviano completo (IVA, IT, IUE)", "Sistemas contables reales: Visual, SIC JAC, SIGEP"], img: IMG1 },
    { cat: "Contabilidad y Finanzas", marca: "ESAM", nombre: "EJECUTIVO BANCARIO", img: FLYER_EJECUTIVO_FLYER, modalidad: "Presencial", duracion: "3 meses", horario: "Sábados · 15:00-18:00", precio: "Inscripción Bs 100 · Bs 300/mes · Bs 900 al contado", inicio: "17 de octubre de 2026", puntos: ["Ley 393 de Servicios Financieros y normativa bancaria", "Operativa de caja y análisis crediticio (las 5 C)", "Simulaciones reales de ventanilla y carpetas de crédito"] },
    { cat: "Contabilidad y Finanzas", marca: "ESAM", nombre: "Excel + Power BI + IA para el Área Económica", img: FLYER_EXCEL_ECONOMIA_FLYER, modalidad: "Virtual", duracion: "4 meses", horario: "", precio: "Inscripción Bs 100 · Bs 250/mes · Bs 700 al contado", inicio: "", puntos: ["Excel aplicado a finanzas: TIR, VNA, punto de equilibrio", "Power BI: dashboards ejecutivos, Power Query, Power Pivot", "IA para informes automáticos y análisis predictivo"] },
    { cat: "Tecnología y Soporte Técnico", marca: "CCA", nombre: "HARDWARE Y ELECTRÓNICA", modalidad: "Presencial", duracion: "10 meses + proyecto integrador", horario: "Lun a Jue · 8:00-10:00", precio: "Inscripción Bs 200 · Bs 350/mes · Bs 3.500 al contado", inicio: "3 de agosto de 2026", puntos: ["Electrónica: PCB con KiCad, simulación con Multisim/Proteus", "Hardware: ensamblaje, BIOS/UEFI, redes básicas", "Robótica con Arduino, sensores y automatización"], img: IMG2 },
    { cat: "Tecnología y Soporte Técnico", marca: "ESAM", nombre: "EXPERTO EN MANTENIMIENTO Y REPARACIÓN DE PCs - LAPTOPS - IMPRESORAS - INSTALACIÓN DE CÁMARAS", img: FLYER_MANTENIMIENTO_FLYER, modalidad: "Presencial", duracion: "3 meses", horario: "Sábados · 08:00-12:00", precio: "Inscripción Bs 100 · Bs 300/mes · Bs 900 al contado", inicio: "17 de octubre de 2026", puntos: ["Reparación de PC de escritorio, laptops e impresoras", "Instalación y monitoreo remoto de cámaras (CCTV/DVR)", "IA como apoyo para diagnóstico de fallas"] },
    { cat: "Tecnología y Soporte Técnico", marca: "ESAM", nombre: "EXPERTO EN INSTALACIONES ELÉCTRICAS SEGURIDAD ELECTRÓNICA Y DOMÓTICA", img: FLYER_INSTALACIONES_FLYER, modalidad: "Presencial", duracion: "4 meses", horario: "Sábados · 14:30-18:30", precio: "Inscripción Bs 100 · Bs 300/mes · Bs 1.200 al contado", inicio: "31 de octubre de 2026", puntos: ["Instalaciones bajo norma NB-777, tableros y puesta a tierra", "Domótica: interruptores inteligentes, Alexa/Google Assistant", "Seguridad: CCTV, cercos eléctricos, videoporteros"] },
    { cat: "Ofimática y Productividad", marca: "CCA", nombre: "MANEJO DE PAQUETES PRESENCIAL", modalidad: "Presencial", duracion: "6 meses", horario: "Sáb 15:00-19:00 · Mar y Jue 16:00-18:30 · Lun/Mié/Vie 10:00-12:00 · Lun/Mié/Vie 20:00-21:30", precio: "Inscripción Bs 140 · Bs 300/mes · Bs 1.200 al contado", inicio: "9 de octubre de 2026", puntos: ["Word, Excel + Power BI, PowerPoint, Canva, Photoshop", "Google Workspace y trabajo colaborativo en la nube", "Incluye acceso al programa de Dactilografía"], img: IMG3 },
    { cat: "Ofimática y Productividad", marca: "ESAM", nombre: "EXPERTO EN EXCEL BÁSICO, INTERMEDIO Y AVANZADO CON IA", img: FLYER_EXCEL_BASICO_FLYER, modalidad: "Presencial", duracion: "3 meses", horario: "Presencial: Sábados 12:00-15:00 · Virtual: Mar y Jue 20:00-22:00", precio: "Inscripción Bs 100 · Bs 300/mes · Bs 900 al contado", inicio: "13 de octubre de 2026 (virtual) · presencial desde el 26 de septiembre", puntos: ["De fórmulas básicas a BUSCARV, ÍNDICE/COINCIDIR", "Macros, VBA, Power Pivot y modelado con DAX", "IA integrada para generar código y prompts"] },
    { cat: "Ofimática y Productividad", marca: "ESAM", nombre: "DACTILOGRAFÍA COMPUTARIZADA + IA", img: FLYER_DACTILOGRAFIA_FLYER, modalidad: "Presencial", duracion: "3 meses", horario: "Lun y Mié 16:00-18:00 · Sáb 12:00-15:00", precio: "Inscripción Bs 100 · Bs 300/mes · Bs 900 al contado", inicio: "", puntos: ["Técnica de digitación y dominio del teclado completo", "Ejercicios cronometrados de velocidad y precisión", "IA para mejorar precisión y redacción de textos"] },
    { cat: "Ofimática y Productividad", marca: "ESAM", nombre: "OFIMÁTICA", img: FLYER_OFIMATICA_FLYER, modalidad: "Virtual", duracion: "3 meses", horario: "", precio: "Inscripción Bs 100 · Bs 250/mes · Bs 700 al contado", inicio: "", puntos: ["Word, Excel, PowerPoint, Canva y Google Workspace", "Metodología 30% teoría / 70% práctica", "Incluye acceso al programa de Dactilografía"] },
    { cat: "Programación y Sistemas", marca: "ESAM", nombre: "DE CERO A PROGRAMADOR", img: FLYER_PROGRAMACION_FLYER, modalidad: "Presencial", duracion: "3 meses", horario: "Presencial: 15:00-19:00 · Virtual: Lun/Mié/Vie 08:00-09:30", precio: "Inscripción Bs 100 · Bs 300/mes · Bs 900 al contado", inicio: "10 de octubre de 2026 presencial (reprogramado por disponibilidad de laboratorio) o 21 de septiembre de 2026 virtual", puntos: ["Python y C++, Git/GitHub, estructuras de control", "Programación orientada a objetos", "Bases de datos SQL y operaciones CRUD"] },
    { cat: "Diseño Técnico (AutoCAD / Revit)", marca: "ESAM", nombre: "EXPERTO EN AUTOCAD, REVIT, SKETCHUP + PACK DE HERRAMIENTAS", img: FLYER_AUTOCAD_FLYER, modalidad: "Presencial", duracion: "3 meses", horario: "Mar y Jue · 18:30-20:00", precio: "Bs 280/mes · Bs 750 al contado", inicio: "27 de octubre de 2026", puntos: ["AutoCAD 2D: dibujo técnico, anotación, bloques", "SketchUp: modelado arquitectónico y renderizado", "Revit: modelado BIM completo"] },
    { cat: "Oratoria y Liderazgo", marca: "ESAM", nombre: "EXPERTO EN COACHING + ORATORIA Y LIDERAZGO", img: FLYER_COACHING_LIDERAZGO_FLYER, modalidad: "Presencial", duracion: "3 meses", horario: "Sábados · 09:00-12:00", precio: "Inscripción Bs 100 · Bs 300/mes · Bs 900 al contado", inicio: "24 de octubre de 2026", puntos: ["Manejo del miedo escénico y estructura del discurso", "Argumentación, debate y comunicación asertiva", "IA para redactar y simular discursos"] },
    { cat: "Oratoria y Liderazgo", marca: "ESAM", nombre: "EXPERTO EN COACHING + ORATORIA Y LIDERAZGO PROFESIONAL", img: FLYER_ORATORIA_PROF_FLYER, modalidad: "Presencial", duracion: "3 meses", horario: "Lun y Mié · 19:00-21:00", precio: "Inscripción Bs 100 · Bs 300/mes · Bs 900 al contado", inicio: "31 de agosto de 2026", puntos: ["Oratoria profesional: storytelling y persuasión", "Coaching: autoconocimiento y liderazgo consciente", "IA para construir discursos y analizar argumentos"] },
    { cat: "Oratoria y Liderazgo", marca: "ESAM", nombre: "Oratoria, Liderazgo y Debate Estudiantil — Niños", img: FLYER_ORATORIA_NINOS_FLYER, modalidad: "Presencial", duracion: "3 meses", horario: "Sábados · 9:00-12:00", precio: "Inscripción Bs 100 · Bs 300/mes · Bs 900 al contado", inicio: "15 de agosto de 2026", puntos: ["Hablar con confianza y control de nervios", "Mini exposiciones adaptadas a su edad", "Inteligencia emocional y trabajo en equipo"], sinCert: true },
    { cat: "Oratoria y Liderazgo", marca: "ESAM", nombre: "Oratoria, Liderazgo y Debate Estudiantil — Adolescentes", img: FLYER_ORATORIA_ADOLESCENTES_FLYER, modalidad: "Presencial", duracion: "3 meses", horario: "Sábados · 9:00-12:00", precio: "Inscripción Bs 100 · Bs 300/mes · Bs 900 al contado", inicio: "15 de agosto de 2026", puntos: ["Manejo del miedo escénico y estructura de exposiciones", "Liderazgo juvenil y comunicación asertiva", "Introducción al debate estudiantil"], sinCert: true },
    { cat: "Diseño y Marketing Digital", marca: "ESAM", nombre: "MARKETING DIGITAL Y CREACIÓN DE CONTENIDO CON IA", img: FLYER_COMMUNITY_MANAGER_FLYER, modalidad: "Presencial o Virtual", duracion: "3 meses", horario: "Presencial: Sábados 15:00-19:00 · Virtual: Lun/Mié/Vie 20:00-21:30", precio: "Inscripción Bs 100 · Bs 300/mes · Bs 900 al contado", inicio: "31 de octubre de 2026 (presencial) · virtual desde el 12 de octubre", puntos: ["Meta Business Suite, TikTok Business, WhatsApp Business", "Creación de contenido: guiones virales, edición en CapCut", "Publicidad paga en Meta Ads y TikTok Ads"] },
    { cat: "Diseño y Marketing Digital", marca: "ESAM", nombre: "EXPERTO EN DISEÑO GRAFICO", img: FLYER_DISENO_GRAFICO_FLYER, modalidad: "Presencial", duracion: "3 meses", horario: "Mar y Jue · 20:00-22:00", precio: "Inscripción Bs 100 · Bs 300/mes · Bs 900 al contado", inicio: "13 de octubre de 2026", puntos: ["Photoshop: retoque profesional y fotomontajes", "Illustrator: diseño vectorial e identidad de marca", "InDesign: maquetación editorial con IA integrada"] },
    {"cat": "Oratoria y Liderazgo", "marca": "ESAM", "nombre": "EXPERTO EN ORATORIA PARA DEFENSAS DE TESIS Y PROYECTOS DE GRADO", "emoji": "🎓", "modalidad": "Presencial", "duracion": "3 meses", "horario": "Mar y Jue · 19:00-21:00", "precio": "Inversión: consulta con tu asesor", "inicio": "31 de octubre de 2026", "puntos": ["Prepara y presenta con seguridad la defensa de tu tesis o proyecto de grado", "Martes y jueves · 19:00-21:00", "3 meses · presencial"], "img": "sucre-oratoria-defensas.jpg?v=202610241150" },
    {"cat": "Diseño Técnico (AutoCAD / Revit)", "marca": "ESAM", "nombre": "REVIT INTERMEDIO AVANZADO CON BIM", "emoji": "🏗️", "modalidad": "Presencial", "duracion": "1 mes", "horario": "Sábados · 15:00-19:00", "precio": "Inversión: consulta con tu asesor", "inicio": "14 de noviembre de 2026", "puntos": ["Formación continua para quienes ya manejan Revit", "Metodología BIM", "Sábados · 15:00-19:00 · 1 mes"], "img": "sucre-revit-bim.jpg?v=202610241150" },
    // ===== OFERTA POTOSÍ (octubre 2026) =====
    {"sede": "potosi", "cat": "Tecnología y Soporte Técnico", "marca": "", "nombre": "EXPERTO EN MANTENIMIENTO REPARACIÓN DE PCS E INSTALACIÓN DE CÁMARAS DE SEGURIDAD", "emoji": "🛠️", "modalidad": "Presencial", "duracion": "3 meses", "horario": "Sábados · 17:00-19:00", "precio": "Inversión: consulta con tu asesor de Potosí", "inicio": "4 de octubre de 2026", "puntos": ["Presencial · Aula 101", "3 meses · Sábados · 17:00-19:00", "Para: 14 años en adelante"], "edades": "14 años en adelante", "cupos": 1, "aula": "Aula 101", "img": "potosi-pcs-camaras.jpg?v=202610241150" },
    {"sede": "potosi", "cat": "Contabilidad y Finanzas", "marca": "", "nombre": "GESTIÓN TRIBUTARIA, LABORAL Y ADMINISTRATIVA PARA EMPRENDEDORES Y EMPRESARIOS", "emoji": "📑", "modalidad": "Virtual", "duracion": "3 meses", "horario": "Lun/Mié/Vie · 20:00-21:30", "precio": "Inversión: consulta con tu asesor de Potosí", "inicio": "4 de noviembre de 2026", "puntos": ["Virtual", "3 meses · Lun/Mié/Vie · 20:00-21:30", "Para: 18 años en adelante"], "edades": "18 años en adelante", "cupos": 20, "aula": "", "img": "potosi-gestion-tributaria.jpg?v=202610241150" },
    {"sede": "potosi", "cat": "Oratoria y Liderazgo", "marca": "", "nombre": "COACHING, ORATORIA Y LIDERAZGO", "emoji": "🎤", "modalidad": "Presencial", "duracion": "3 meses", "horario": "Sábados · 09:00-12:00", "precio": "Inscripción Bs 130 · Mensualidad Bs 300", "inicio": "24 de octubre de 2026", "puntos": ["Presencial · Aula 103", "3 meses · Sábados · 09:00-12:00", "Para: 18 a 40 años"], "edades": "18 a 40 años", "cupos": 11, "aula": "Aula 103", "img": "potosi-coaching-oratoria.jpg?v=202610241150" },
    {"sede": "potosi", "cat": "Tecnología y Soporte Técnico", "marca": "", "nombre": "EXPERTO EN INSTALACIONES ELÉCTRICAS Y SEGURIDAD ELECTRÓNICA", "emoji": "⚡", "modalidad": "Presencial", "duracion": "3 meses", "horario": "Sábados · 15:00-18:00", "precio": "Inversión: consulta con tu asesor de Potosí", "inicio": "31 de octubre de 2026", "puntos": ["Presencial · Aula 205", "3 meses · Sábados · 15:00-18:00", "Para: 18 a 30 años"], "edades": "18 a 30 años", "cupos": 15, "aula": "Aula 205"},
    {"sede": "potosi", "cat": "Ofimática y Productividad", "marca": "", "nombre": "EXCEL EXPERTO: DE BÁSICO A AVANZADO", "emoji": "📊", "modalidad": "Presencial", "duracion": "3 meses", "horario": "Sábados · 09:00-12:00", "precio": "Inversión: consulta con tu asesor de Potosí", "inicio": "Reprogramado · fecha por confirmar", "puntos": ["Presencial · Gabinete", "3 meses · Sábados · 09:00-12:00", "Para: 15 años en adelante"], "edades": "15 años en adelante", "cupos": 15, "aula": "Gabinete", "img": "potosi-excel-experto.jpg?v=202610241150" },
    {"sede": "potosi", "cat": "Nivelación Escolar", "marca": "", "nombre": "NIVELACIÓN SECUNDARIA DE MATEMÁTICAS, FÍSICA Y QUÍMICA (INTENSIVO)", "emoji": "📐", "modalidad": "Presencial", "duracion": "1 mes", "horario": "Sábados · 13:00-15:00", "precio": "Inversión: consulta con tu asesor de Potosí", "inicio": "24 de octubre de 2026", "puntos": ["Presencial · Aula 202", "1 mes · Sábados · 13:00-15:00", "Para: 3ro y 4to de secundaria"], "edades": "3ro y 4to de secundaria", "cupos": 8, "aula": "Aula 202", "img": "potosi-nivelacion.jpg?v=202610241150" },
    {"sede": "potosi", "cat": "Minería y Comercio Exterior", "marca": "", "nombre": "TÉCNICO EN CONTABILIDAD Y GESTIÓN MINERA", "emoji": "⛏️", "modalidad": "Virtual", "duracion": "3 meses", "horario": "Lun/Mié/Vie · 18:30-20:00", "precio": "Inversión: consulta con tu asesor de Potosí", "inicio": "5 de octubre de 2026", "puntos": ["Virtual", "3 meses · Lun/Mié/Vie · 18:30-20:00", "Para: 17 años en adelante"], "edades": "17 años en adelante", "cupos": 2, "aula": "", "img": "potosi-contabilidad-minera.jpg?v=202610241150" },
    {"sede": "potosi", "cat": "Minería y Comercio Exterior", "marca": "", "nombre": "EXPERTO EN EXPORTACIÓN Y COMERCIO INTERNACIONAL DE MINERALES", "emoji": "🌎", "modalidad": "Virtual", "duracion": "3 meses", "horario": "Lun/Mié/Vie · 20:00-21:30", "precio": "Inversión: consulta con tu asesor de Potosí", "inicio": "14 de septiembre de 2026", "puntos": ["Virtual", "3 meses · Lun/Mié/Vie · 20:00-21:30"], "edades": "", "cupos": 0, "aula": "", "img": "potosi-exportacion-minerales.jpg?v=202610241150" },
    {"sede": "potosi", "cat": "Minería y Comercio Exterior", "marca": "", "nombre": "EXPERTO EN COMERCIO, EXPORTACIÓN Y CONTABILIDAD MINERA", "emoji": "💎", "modalidad": "Presencial o Virtual", "duracion": "4 meses", "horario": "Presencial: Sáb 09:00-12:00 (Aula 102) · Virtual: Lun/Mié/Vie 20:00-21:30", "precio": "Inversión: consulta con tu asesor de Potosí", "inicio": "24 de octubre de 2026 (sábados) · 26 de octubre (virtual)", "puntos": ["Presencial (sábados, Aula 102) o virtual (Lun/Mié/Vie)", "4 meses", "Para: 18 a 45 años (grupo de sábados) · el grupo de Lun/Mié/Jue ya está lleno"], "edades": "18 a 45 años (grupo de sábados)", "cupos": 40, "aula": "Aula 102", "img": "potosi-comercio-contabilidad-minera.jpg?v=202610241150" }
  ];

  const CATEGORIAS = [];
  CURSOS.forEach(function(c) { if (CATEGORIAS.indexOf(c.cat) === -1) CATEGORIAS.push(c.cat); });

  let sedeActiva = SEDE_URL === 'potosi' ? 'potosi' : 'sucre';
  let terminoBusqueda = '';

  function marcarSedeActiva() {
    document.getElementById('botonSedeSucre').classList.toggle('activa', sedeActiva === 'sucre');
    document.getElementById('botonSedePotosi').classList.toggle('activa', sedeActiva === 'potosi');
  }
  function setSede(s) { sedeActiva = s; marcarSedeActiva(); pintarCursos(); }
  function buscarCurso_(valor) { terminoBusqueda = valor.toLowerCase(); pintarCursos(); if (valor) document.getElementById('cursos').scrollIntoView({behavior:'smooth'}); }
  function irACatalogo_(marca) {
    const idPorMarca = { CCA: 'seccionCCA', ESAM: 'seccionESAM', CARRERAS: 'seccionCarreras' };
    const seccion = idPorMarca[marca] ? document.getElementById(idPorMarca[marca]) : null;
    if (seccion) { seccion.scrollIntoView({behavior:'smooth'}); return; }
    document.getElementById('cursos').scrollIntoView({behavior:'smooth'});
  }

  const MESES_INICIO = { enero:0, febrero:1, marzo:2, abril:3, mayo:4, junio:5, julio:6, agosto:7, septiembre:8, setiembre:8, octubre:9, noviembre:10, diciembre:11 };
  function hoySinHora() { const d = new Date(); d.setHours(0,0,0,0); return d; }
  function fechaInicioCurso(c) {
    const t = String(c.inicio || '').toLowerCase();
    const m = /(\d{1,2}) de (enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|setiembre|octubre|noviembre|diciembre)/.exec(t);
    if (!m) return null;
    const y = /(20\d\d)/.exec(t);
    return new Date(y ? +y[1] : new Date().getFullYear(), MESES_INICIO[m[2]], +m[1]);
  }
  /* ---- Mejoras con las skills Impeccable / Emil Kowalski / Taste (13/11/2026) ---- */
  /* Nombre para mostrar: los que vienen en MAYÚSCULAS de la oferta pasan a formato normal (el nombre interno no cambia). */
  const SIGLAS_NOMBRE = { CCA: 'CCA', ESAM: 'ESAM', USFX: 'USFX', USFXCH: 'USFXCH', ESFM: 'ESFM', BIM: 'BIM', IA: 'IA', PC: 'PC', PCS: 'PCs', II: 'II', III: 'III', BI: 'BI', RRHH: 'RR.HH.' };
  const MENORES_NOMBRE = ['de', 'del', 'la', 'las', 'los', 'el', 'y', 'e', 'en', 'con', 'a', 'al', 'para', 'por', 'o', 'u'];
  const TILDES_NOMBRE = { calculo: 'cálculo', analisis: 'análisis', gestion: 'gestión', liquidacion: 'liquidación', administracion: 'administración', informatica: 'informática', informaticos: 'informáticos', electronica: 'electrónica', electricas: 'eléctricas', electrico: 'eléctrico', tecnico: 'técnico', tecnica: 'técnica', basico: 'básico', grafico: 'gráfico', diseno: 'diseño', matematicas: 'matemáticas', fisica: 'física', quimica: 'química', ludicos: 'lúdicos', ninos: 'niños', ingles: 'inglés', domotica: 'domótica', metodologia: 'metodología', tecnologica: 'tecnológica', area: 'área', exportacion: 'exportación', importacion: 'importación', nivelacion: 'nivelación', computacion: 'computación', dactilografia: 'dactilografía', ofimatica: 'ofimática', mineria: 'minería', camaras: 'cámaras', creacion: 'creación' };
  function nombreBonito(n) {
    const t = String(n || '').replace(/\s*\(\s*/g, ' (').replace(/\s*\+\s*/g, ' + ').replace(/\s+-\s*|\s*-\s+/g, ' – ').replace(/\s+/g, ' ').trim();
    if (t.replace(/PCs/g, 'PCS') !== t.toUpperCase()) return t;   // ya viene bien escrito
    return t.toLowerCase().replace(/[a-záéíóúñü]+/g, function(w, i) {
      const s = SIGLAS_NOMBRE[w.toUpperCase()];
      if (s) return s;
      w = TILDES_NOMBRE[w] || w;
      if (i > 0 && MENORES_NOMBRE.indexOf(w) !== -1) return w;
      return w.charAt(0).toUpperCase() + w.slice(1);
    });
  }
  /* Íconos de línea (en lugar de emojis), mismo trazo que el CRM. */
  const TRAZOS_ICONO = {
    reloj: 'M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z',
    calendario: 'M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z',
    punto: 'M12 12m-4 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0',
    personas: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',
    llama: 'M12 3c1 3 4 4.5 4 8.5A4 4 0 0 1 8 11.5C8 9 10 8 10 5.5 11 6.5 11.5 7 12 3zM9.5 17a2.5 2.5 0 0 0 5 0c0-1.5-1-2.5-2.5-3.5-1.5 1-2.5 2-2.5 3.5z',
    lleno: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM5.6 5.6l12.8 12.8',
    birrete: 'M22 10 12 5 2 10l10 5 10-5zM6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5',
    maletin: 'M4 7h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1zM9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 13h18',
    ubicacion: 'M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
    microfono: 'M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3',
    calculadora: 'M6 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM8 7h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h.01M12 19h4',
    chip: 'M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4',
    pincel: 'M14 4l6 6-9 9H5v-6zM12.5 5.5l6 6',
    pantalla: 'M3 5h18v11H3zM8 20h8M12 16v4',
    pico: 'M14 4c3 0 6 1.5 7 4-3-1-6-1-9 1M12 9l-8 11',
    libro: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5zM4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5',
    obras: 'M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6'
  };
  function icono(nombre, clase) {
    return '<svg class="ic-linea' + (clase ? ' ' + clase : '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + (TRAZOS_ICONO[nombre] || TRAZOS_ICONO.birrete) + '"/></svg>';
  }
  /* Ícono del curso según su categoría, para las tarjetas sin imagen. */
  function iconoDeCurso(c) {
    const k = String(c.cat || '') + ' ' + String(c.nombre || '');
    return /orator|lideraz|coach|debate/i.test(k) ? 'microfono' : /contab|financ|banc|tribut|cajero/i.test(k) ? 'calculadora'
      : /miner|minera/i.test(k) ? 'pico' : /dise|autocad|revit|gr[aá]fic/i.test(k) ? 'pincel' : /tecnolog|soporte|hardware|el[eé]ctric|program|sistemas/i.test(k) ? 'chip'
      : /ofim|excel|paquetes|dactilo/i.test(k) ? 'pantalla' : /preuniv|nivelaci|vacacion/i.test(k) ? 'libro' : /administr|marketing|mercad|negocio/i.test(k) ? 'maletin' : 'birrete';
  }

  const WA_ICONO = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm5.5-5.8c-.3-.2-1.8-.9-2-1s-.5-.2-.7.2-.8 1-.9 1.2-.3.2-.6.1a8.2 8.2 0 0 1-4.1-3.6c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6a1.1 1.1 0 0 0-.8.4 3.4 3.4 0 0 0-1.1 2.5 5.9 5.9 0 0 0 1.2 3.1 13.4 13.4 0 0 0 5.2 4.6c1.9.8 2.7.9 3.6.7a3.1 3.1 0 0 0 2-1.4 2.5 2.5 0 0 0 .2-1.4c-.1-.2-.3-.3-.7-.5z"/></svg>';
  /* Contenido sacado de los brochures (D:\CLAUDE\BROCHURE CURSOS 2026), 14/11/2026. */
  const DETALLES_EXTRA = {
    "PREUNIVERSITARIO USFX · EXACTAS Y ECONÓMICAS": {
      frase: "Ingenierías, Economía, Contaduría y Arquitectura · USFX 2027.",
      gancho: "Prepárate de forma sólida para la admisión USFX 2027: reforzamos los contenidos clave, resolvemos pruebas tipo examen y entrenas la resolución rápida para asegurar tu cupo.",
      ventajas: ["Preparación alineada a las exigencias de cada área", "Pruebas tipo examen, banco de preguntas y maratones", "Seguimiento personalizado y asistencia visible para los padres"],
      logros: ["Ingeniería (Sistemas, Civil, Industrial, Petróleo, Mecatrónica y más)", "Economía, Ing. Comercial, Administración y Contaduría Pública", "Arquitectura y Ciencias Agrarias"],
      dirigidoA: ["Estudiantes del preuniversitario de la USFX que quieren reforzar", "Bachilleres y estudiantes de 6.º de secundaria que darán el examen directo"],
      secciones: [["Matemáticas", ["Álgebra elemental, productos notables y factorización", "Fracciones algebraicas, ecuaciones y sistemas lineales", "Teoría de exponentes"]], ["Física", ["Notación científica, unidades y vectores", "Cinemática, estática y dinámica", "Trabajo, energía, potencia y fluidos"]], ["Química", ["Materia, tabla periódica y compuestos", "Hidruros, óxidos, hidróxidos, ácidos y sales"]], ["Lenguaje y Estudios Sociales", ["Gramática, oración y acentuación", "Historia y geografía de Bolivia"]]],
      notaCont: "Duración: 3 meses · 3 horas por día."
    },
    "PREUNIVERSITARIO USFX · SALUD": {
      frase: "Medicina, Odontología, Enfermería y más · USFX 2027.",
      gancho: "Prepárate para las carreras de salud de la USFX con Biología, Química, Matemática y Lenguaje, pruebas tipo examen y seguimiento personalizado.",
      ventajas: ["Preparación alineada al examen de las carreras de salud", "Pruebas tipo examen, banco de preguntas y maratones", "Seguimiento personalizado y asistencia visible para los padres"],
      logros: ["Medicina, Odontología y Prótesis Dental", "Bioquímica, Química Farmacéutica, Biología y Enfermería", "Nutrición, Bio-imagenología, Kinesiología y Laboratorio Clínico"],
      dirigidoA: ["Estudiantes del preuniversitario de la USFX que quieren reforzar", "Bachilleres y estudiantes de 6.º de secundaria que darán el examen directo"],
      secciones: [["Biología", ["Seres vivos, bioquímica y biología celular", "Procesos celulares y genética", "Ecología y biología humana: sistemas del cuerpo", "Reproducción y embriología humana"]], ["Química", ["Materia, tabla periódica y compuestos", "Enlace, reacciones y estequiometría", "Química orgánica"]], ["Matemática y Lenguaje", ["Álgebra, ecuaciones, logaritmos y trigonometría", "Gramática, ortografía y comprensión de lectura"]]],
      notaCont: "Duración: 3 meses · 3 horas por día."
    },
    "PREUNIVERSITARIO USFX · SOCIALES": {
      frase: "Derecho, Comunicación, Psicología, Turismo y más · USFX 2027.",
      gancho: "Prepárate para las carreras sociales y de humanidades de la USFX con Estudios Sociales, Lenguaje y Filosofía, pruebas tipo examen y seguimiento personalizado.",
      ventajas: ["Preparación alineada a las exigencias de cada área", "Pruebas tipo examen, banco de preguntas y maratones", "Seguimiento personalizado y asistencia visible para los padres"],
      logros: ["Derecho, Comunicación Social y Sociología", "Psicología, Pedagogía y Trabajo Social", "Historia, Idiomas, Turismo y Gastronomía"],
      dirigidoA: ["Estudiantes del preuniversitario de la USFX que quieren reforzar", "Bachilleres y estudiantes de 6.º de secundaria que darán el examen directo"],
      secciones: [["Estudios Sociales", ["Geografía de Bolivia y de Chuquisaca", "Historia universal y pensamiento político y económico", "Culturas prehispánicas, Colonia en Charcas e Independencia", "Del siglo XIX al Estado Plurinacional"]], ["Lenguaje y Literatura", ["Lenguaje y comunicación", "Categorías gramaticales y la oración"]], ["Filosofía", ["Introducción, disciplinas y problemas filosóficos", "Lógica formal y epistemología", "Antropología y filosofía latinoamericana"]]],
      notaCont: "Duración: 3 meses · 3 horas por día."
    },
    "PSICOTÉCNICO USFX": {
      frase: "Arquitectura, Diseño de Interiores y Arte · prueba psicotécnica.",
      gancho: "Entrena el razonamiento abstracto, la aptitud espacial y la lógica visual que pide el examen psicotécnico de la USFX 2027, con ejercicios tipo examen y técnicas de resolución rápida.",
      ventajas: ["El psicotécnico vale el 50% en estas carreras", "Práctica con pruebas psicotécnicas pasadas", "Técnicas para responder rápido y sin errores"],
      logros: ["Razonamiento verbal, numérico y abstracto", "Aptitud espacial y visualización en 3D", "Rapidez, precisión y confianza en la prueba"],
      dirigidoA: ["Postulantes a Arquitectura, Diseño de Interiores y Arte y Diseño Gráfico", "Estudiantes del preuniversitario o del examen directo"],
      secciones: [["Contenido", ["Comprensión de consignas y atención", "Razonamiento verbal I y II", "Razonamiento numérico I y II", "Razonamiento abstracto", "Aptitud espacial", "Estrategias de resolución y práctica integrada"]]],
      notaCont: "Duración: 1 mes · 2 horas por día."
    },
    "PREUNIVERSITARIO ESFM (NORMAL)": {
      frase: "Prepárate para entrar a la Normal y ser maestro.",
      gancho: "Preparación estratégica para la admisión 2027 a la Escuela Superior de Formación de Maestros: te acompañamos paso a paso para que des el examen con seguridad.",
      ventajas: ["Preparación enfocada en el examen de la ESFM", "Pruebas tipo examen, banco de preguntas y maratones", "Seguimiento personalizado y asistencia visible para los padres"],
      logros: ["Razonamiento lógico y matemático", "Comprensión lectora", "Llegar seguro al examen de admisión"],
      dirigidoA: ["Bachilleres que darán el examen de la ESFM desde cero", "Aspirantes que quieren reforzar antes del examen"],
      secciones: [["Razonamiento lógico", ["Patrones, sucesiones y series", "Lógica proposicional, ordenamientos y conjuntos", "Aritmética, ecuaciones, proporciones y porcentajes", "Geometría, conteo, probabilidad y promedios", "Pensamiento crítico y simulacro"]], ["Comprensión lectora", ["Estrategias de lectura", "Tipos de texto y propósito", "Comprensión literal e inferencial"]]],
      notaCont: "Duración: 3 meses · 3 horas por día."
    }
  };
  Object.keys(DETALLES_EXTRA).forEach(function(k) { DETALLES_CURSO[k] = Object.assign({}, DETALLES_CURSO[k] || {}, DETALLES_EXTRA[k]); });
  // Preuniversitarios (Sucre). Precio y fecha los completa la planilla INVERSION / OFERTA ACADEMICA si los tiene.
  [["PREUNIVERSITARIO USFX · EXACTAS Y ECONÓMICAS", "3 meses", "3 horas por día"], ["PREUNIVERSITARIO USFX · SALUD", "3 meses", "3 horas por día"],
   ["PREUNIVERSITARIO USFX · SOCIALES", "3 meses", "3 horas por día"], ["PSICOTÉCNICO USFX", "1 mes", "2 horas por día"], ["PREUNIVERSITARIO ESFM (NORMAL)", "3 meses", "3 horas por día"]].forEach(function(p) {
    if (CURSOS.some(function(c) { return c.nombre === p[0]; })) return;
    CURSOS.push({ cat: "Preuniversitarios", marca: "", nombre: p[0], modalidad: "Presencial", duracion: p[1], horario: p[2], precio: "Inversión: consulta con tu asesor", inicio: "", fijo: true, puntos: [DETALLES_EXTRA[p[0]].frase] });
  });
  const FICHAS = [{"slug":"muebles-en-melamina","titulo":"Diseño y Fabricación de Muebles en Melamina","corto":"Muebles en melamina","crm":"MELAMINA|MELANINA","nombre":"DISEÑO Y ARMADO DE MUEBLES EN MELAMINA ILUMINACIÓN AUTOMATIZADA","marca":"ESAM","area":"tecno","frase":"Diseña en 3D, corta, arma e ilumina tus propios muebles.","gancho":"Primero diseñas el mueble en la computadora con AutoCAD, SketchUp y Revit. Después lo cortas, lo armas en el taller y le instalas iluminación LED, listo para entregar.","logros":["Modelar muebles en 2D y 3D, sacar el despiece y el presupuesto","Cortar, pegar tapacantos y ensamblar en taller","Instalar herrajes y luces LED, y entregar un mueble listo para vender"],"duracion":"4 meses","modalidad":"Presencial","img":"cursos/img/muebles-en-melamina.webp","pos":"50% 35%","publico":["Principiantes y público general","Estudiantes con vocación técnica","Carpinteros y trabajadores del rubro","Emprendedores y fabricantes independientes"],"modulos":["Diseño digital de mobiliario en melamina","Materiales, preparación y técnicas de ensamblaje","Fabricación práctica de mobiliario e instalación de accesorios"],"fijo":true},{"slug":"manejo-de-paquetes","titulo":"Experto en Manejo de Paquetes Informáticos","corto":"Manejo de paquetes","crm":"MANEJO DE PAQUETES","nombre":"MANEJO DE PAQUETES","marca":"CCA","area":"tecno","frase":"Word, Excel, Power BI, PowerPoint, Canva, Photoshop y CapCut con IA.","gancho":"Dominas las herramientas que piden en cualquier oficina y las usas con inteligencia artificial: documentos, hojas de cálculo, tableros, presentaciones, diseño y video.","logros":["Automatizar documentos, informes y tareas repetidas","Analizar datos con Excel y Power BI para tomar decisiones","Crear presentaciones, piezas gráficas y videos para tu trabajo o negocio"],"duracion":"4 meses","modalidad":"Presencial","img":"cursos/img/manejo-de-paquetes.webp","pos":"88% 30%","publico":["Público en general","Estudiantes de colegio, pregrado y postgrado","Emprendedores y freelancers","Personal administrativo","Profesionales en general"],"modulos":["Productividad digital, IA y trabajo colaborativo","Documentos profesionales y diagramación de procesos","Excel y Power BI para análisis y toma de decisiones","Comunicación visual, presentaciones y contenido digital"],"fijo":true},{"slug":"marketing-digital-con-ia","titulo":"Marketing Digital y Creación de Contenido con IA y TikTok Live","corto":"Marketing digital con IA","crm":"MARKETING( DIGITAL)? Y CREACION|CREACION DE CONTENIDO","nombre":"MARKETING Y CREACIÓN DE CONTENIDOS CON IA TIKTOK LIVE","marca":"ESAM","area":"marca","frase":"Crea contenido con IA, vende en vivo por TikTok y automatiza WhatsApp.","gancho":"Arma tu marca, tus piezas y tus videos con ChatGPT, Gemini, Claude, Canva y CapCut. Después los conviertes en ventas con anuncios, TikTok Live y WhatsApp Business. No necesitas saber programar ni diseñar.","logros":["Crear la identidad de tu marca, imágenes y videos con IA","Lanzar anuncios en Facebook, Instagram y TikTok","Vender en vivo por TikTok Live y atender con WhatsApp Business"],"duracion":"4 meses","modalidad":"Presencial o Virtual","img":"cursos/img/marketing-digital-con-ia.webp","pos":"60% 30%","publico":["Emprendedores y dueños de negocios","Trabajadores independientes y profesionales","Estudiantes y jóvenes emprendedores","Personal de marketing, ventas y atención"],"modulos":["Fundamentos del negocio digital e inteligencia artificial","Creación de contenidos y marketing digital con IA","Presencia digital, publicidad y estrategias de venta","Automatización y gestión comercial con inteligencia artificial"],"fijo":true},{"slug":"oratoria-y-liderazgo","titulo":"Oratoria y Liderazgo + Etiqueta y Protocolo","corto":"Oratoria y liderazgo","crm":"(ORATORIA|LIDERAZGO).*(ETIQUETA|PROTOCOLO)","nombre":"ORATORIA Y LIDERAZGO ETIQUETA Y PROTOCOLO","marca":"ESAM","area":"oratoria","frase":"Habla sin miedo, dirige equipos y proyecta una imagen profesional.","gancho":"Pierde el miedo a hablar en público, aprende a convencer y a dirigir grupos, y domina las normas de etiqueta y protocolo para reuniones, cenas y actos formales.","logros":["Hablar en público con seguridad y vencer el miedo escénico","Argumentar, persuadir y liderar equipos","Conducir actos formales con etiqueta y protocolo"],"duracion":"4 meses","modalidad":"Presencial","img":"cursos/img/oratoria-y-liderazgo.webp","pos":"75% 20%","publico":["Estudiantes de nivel secundario","Estudiantes universitarios","Emprendedores y líderes","Profesionales y público general"],"modulos":["Oratoria y expresión oral","Liderazgo y comunicación efectiva","Etiqueta y protocolo social y profesional","Oratoria, liderazgo y protocolo aplicado"],"fijo":true},{"slug":"de-cero-a-programador","titulo":"Experto en Programación: de Cero a Programador + IA","corto":"De cero a programador","crm":"PROGRAMADOR|PROGRAMACION","nombre":"EXPERTO EN PROGRAMACIÓN","marca":"ESAM","area":"tecno","frase":"Python, C++, bases de datos y programación asistida con IA.","gancho":"Empiezas sin saber nada y terminas construyendo tus propias aplicaciones con Python, C++ y SQL, apoyándote en ChatGPT, GitHub Copilot y Cursor AI para avanzar más rápido.","logros":["Resolver problemas con algoritmos y escribir código en Python y C++","Conectar tus programas a bases de datos SQL","Generar, corregir y optimizar código con inteligencia artificial"],"duracion":"4 meses","modalidad":"Presencial","img":"cursos/img/de-cero-a-programador.webp","pos":"60% 40%","publico":["Principiantes en programación","Estudiantes de carreras tecnológicas","Profesionales en actualización","Personal técnico y administrativo"],"modulos":["Fundamentos de programación y desarrollo de algoritmos","Programación intermedia y orientada a objetos","Bases de datos e integración de aplicaciones","Desarrollo de software asistido por inteligencia artificial"],"fijo":true},{"slug":"produccion-audiovisual","titulo":"Experto en Producción Audiovisual","corto":"Producción audiovisual","crm":"AUDIOVISUAL","nombre":"EXPERTO EN PRODUCCIÓN AUDIOVISUAL","marca":"ESAM","area":"marca","frase":"Graba, edita y anima videos con Premiere Pro, After Effects y CapCut.","gancho":"Desde el guion hasta el video terminado: cámara, luz y sonido, edición en Premiere Pro y CapCut Pro, audio en Audition, y animación con After Effects y Blender 3D.","logros":["Planificar y grabar con buena luz, encuadre y sonido","Editar videos para marcas, Reels y TikTok","Animar textos, logotipos y elementos 3D"],"duracion":"4 meses","modalidad":"Presencial","img":"cursos/img/produccion-audiovisual.webp","pos":"70% 50%","publico":["Creadores de contenido y YouTubers","Comunicadores y profesionales de marketing","Emprendedores y gestores de marca","Fotógrafos y creativos visuales"],"modulos":["Fundamentos de producción audiovisual","Edición y tratamiento de audio, Adobe Audition","Edición y montaje audiovisual, Adobe Premiere Pro","Animación y efectos visuales, Adobe After Effects y Blender 3D"],"fijo":true},{"slug":"diseno-grafico-creativo","titulo":"Diseño Gráfico Creativo: Empaques y Sublimación","corto":"Diseño gráfico creativo","crm":"SUBLIMACION|EMPAQUES|GRAFICO CREATIVO","nombre":"DISEÑO GRÁFICO CREATIVO (EMPAQUES Y SUBLIMACIÓN)","marca":"ESAM","area":"marca","frase":"Diseña marcas y empaques, y estampa tazas, poleras y regalos.","gancho":"Aprende a diseñar logotipos, etiquetas y empaques con Illustrator, Photoshop, CorelDRAW y Canva, y a estamparlos por sublimación en productos listos para vender.","logros":["Diseñar logotipos, etiquetas y empaques","Retocar fotos y preparar archivos para imprimir","Sublimar tazas, prendas y artículos promocionales para venderlos"],"duracion":"4 meses","modalidad":"Presencial","img":"cursos/img/diseno-grafico-creativo.webp","pos":"50% 40%","publico":["Estudiantes y entusiastas del diseño","Emprendedores y dueños de negocios","Freelancers y trabajadores independientes","Interesados en sublimación y creatividad"],"modulos":["Fundamentos del diseño gráfico y la sublimación","Diseño gráfico vectorial e ilustración digital","Diseño y edición de imágenes con Adobe Photoshop y Canva","Preparación de archivos, producción y comercialización de productos personalizados"],"fijo":true},{"slug":"autocad-revit-sketchup","titulo":"Experto en AutoCAD, Revit y SketchUp","corto":"AutoCAD, Revit y SketchUp","crm":"AUTOCAD","nombre":"EXPERTO EN AUTOCAD, REVIT Y SKETCHUP HERRAMIENTAS","marca":"ESAM","area":"tecno","frase":"Planos en 2D y 3D, modelos BIM y renders realistas.","gancho":"Dibuja planos precisos en AutoCAD, modela edificios con metodología BIM en Revit y presenta tus proyectos con renders y recorridos en SketchUp.","logros":["Dibujar y presentar planos en 2D y 3D","Modelar proyectos con metodología BIM","Entregar renders, recorridos virtuales y láminas"],"duracion":"4 meses","modalidad":"Presencial","img":"cursos/img/autocad-revit-sketchup.webp","pos":"50% 40%","publico":["Estudiantes de arquitectura e ingeniería","Profesionales del sector construcción","Interioristas y diseñadores independientes","Personal técnico e interesados en modelado 3D"],"modulos":["AutoCAD 2D","AutoCAD 3D","SketchUp","Revit","Documentación y presentación final del proyecto"],"fijo":true},{"slug":"instalaciones-electricas-y-domotica","titulo":"Experto en Instalaciones Eléctricas, Seguridad Electrónica y Domótica","corto":"Instalaciones eléctricas y domótica","crm":"INSTALACION(ES)? ELECTRICA","nombre":"EXPERTO EN INSTALACIONES ELECTRICAS, SEGURIDAD ELECTRÓNICA Y DOMOTICA","marca":"ESAM","area":"tecno","frase":"Electricidad del hogar, casas inteligentes, cámaras y cercos eléctricos.","gancho":"Tres especialidades en un programa: instalaciones eléctricas bajo la norma NB-777, automatización del hogar con Alexa o Google Assistant, y cámaras, cercos eléctricos y videoporteros.","logros":["Instalar y presupuestar redes eléctricas de una vivienda","Automatizar luces y sensores de una casa","Montar cámaras, cercos eléctricos, videoporteros y cerraduras"],"duracion":"4 meses","modalidad":"Presencial","img":"cursos/img/instalaciones-electricas-y-domotica.webp","pos":"50% 45%","publico":["Jóvenes con Vocación Técnica","Técnicos y Personal de Mantenimiento","Emprendedores e Instaladores Independientes","Aficionados a la Tecnología"],"modulos":["Instalaciones eléctricas","Domótica","Seguridad electrónica"],"fijo":true},{"slug":"importacion-y-aduanas","titulo":"Experto en Importación y Gestión Aduanera","corto":"Importación y aduanas","crm":"IMPORTACION|ADUAN","nombre":"IMPORTACIÓN Y GESTIÓN ADUANERA","marca":"ESAM","area":"negocios","frase":"Compra en el exterior, calcula tus costos y haz el trámite de aduana.","gancho":"Aprende a encontrar proveedores en plataformas como Alibaba, negociar con Incoterms 2020, calcular cuánto te cuesta importar y armar la documentación ante la Aduana Nacional.","logros":["Buscar proveedores y negociar compras internacionales","Calcular costos y tributos de importación en Excel","Organizar los documentos de una importación o exportación"],"duracion":"4 meses","modalidad":"Presencial","img":"cursos/img/importacion-y-aduanas.webp","pos":"50% 25%","publico":["Estudiantes y profesionales del área comercial","Emprendedores y comerciantes","Personal operativo y de logística","Interesados en el comercio internacional"],"modulos":["Fundamentos del comercio exterior y normativa aduanera","Gestión de importaciones y negociación internacional","Gestión de exportaciones y logística internacional","Documentación y gestión aduanera práctica"],"fijo":true},{"slug":"mantenimiento-de-pc-redes-y-camaras","titulo":"Experto en Mantenimiento de PC, Laptops, Impresoras, Redes y Cámaras de Seguridad","corto":"Mantenimiento de PC, redes y cámaras","crm":"MANTENIMIENTO.*(\\bPCS?\\b|COMPUTA|LAPTOP|IMPRESOR)","nombre":"EXPERTO EN MANTENIMIENTO Y REPARACIÓN DE PC, LAPTOPS, IMPRESORAS, REDES E INSTALACIÓN DE CÁMARAS DE SEGURIDAD","marca":"ESAM","area":"tecno","frase":"Repara equipos, instala redes y monta cámaras de seguridad.","gancho":"Aprendes en laboratorio con equipos reales: armas y reparas computadoras y laptops, das mantenimiento a impresoras, cableas redes e instalas cámaras con monitoreo desde el celular.","logros":["Diagnosticar y reparar PC, laptops e impresoras","Cablear y configurar redes","Instalar cámaras de seguridad y verlas desde el celular"],"duracion":"4 meses","modalidad":"Presencial","img":"cursos/img/mantenimiento-de-pc-redes-y-camaras.webp","pos":"50% 30%","publico":["Principiantes y público general","Estudiantes con vocación técnica","Técnicos del área de soporte","Emprendedores e instaladores independientes"],"modulos":["Mantenimiento y reparación de computadoras de escritorio","Mantenimiento y reparación de computadoras laptops","Mantenimiento y reparación de impresoras","Instalación y configuración de cámaras de seguridad","Redes informáticas y conectividad"],"fijo":true},{"slug":"reparacion-de-celulares","titulo":"Experto en Mantenimiento y Reparación de Celulares","corto":"Reparación de celulares","crm":"CELULAR","nombre":"EXPERTO EN MANTENIMIENTO Y REPARACIÓN DE CELULARES","marca":"ESAM","area":"tecno","frase":"Cambia pantallas y baterías, repara placas y abre tu taller.","gancho":"Diagnosticas y reparas celulares reales en laboratorio: pantallas, baterías, conectores, software y microsoldadura. También aprendes a cobrar, atender clientes y administrar tu taller.","logros":["Encontrar la falla con multímetro y fuente de alimentación","Cambiar pantallas, baterías y conectores, e iniciarte en microsoldadura","Cotizar, atender clientes y administrar tu propio taller"],"duracion":"4 meses","modalidad":"Presencial","img":"cursos/img/reparacion-de-celulares.webp","pos":"62% 40%","publico":["Principiantes y público general","Estudiantes con vocación técnica","Técnicos del área de soporte","Emprendedores e independientes"],"modulos":["Fundamentos y herramientas de reparación de celulares","Manejo de instrumentos y técnicas básicas de electrónica","Reparación física y electrónica de celulares","Software, atención al cliente y emprendimiento técnico"],"fijo":true},{"slug":"electronica","titulo":"Aprende Electrónica: repara, diseña y construye circuitos","corto":"Electrónica","crm":"^(CURSO (EN|DE) |APRENDE |EXPERTO EN )*ELECTRONICA","nombre":"APRENDE ELECTRÓNICA","marca":"ESAM","area":"tecno","frase":"Repara circuitos y construye tus propios equipos electrónicos.","gancho":"Vas desde lo más básico de la electricidad hasta diseñar, soldar y probar tu propia placa, usando multímetro, osciloscopio y programas como Multisim, Proteus y KiCad.","logros":["Medir, diagnosticar y reparar circuitos","Simular circuitos y diseñar placas PCB","Construir un dispositivo electrónico que funciona"],"duracion":"Consulta con tu asesor","modalidad":"Presencial","img":"cursos/img/electronica.webp","pos":"50% 50%","publico":["Principiantes y entusiastas de la tecnología","Estudiantes de carreras técnicas y de ingeniería","Técnicos y personal de mantenimiento","Emprendedores e innovadores (Makers)"],"modulos":["Fundamentos de electricidad y electrónica","Electrónica analógica y medición","Electrónica digital y diseño PCB"],"fijo":true},{"slug":"asistente-de-contabilidad","titulo":"Asistente de Contabilidad","crm":"ASISTENTE (DE |EN )?CONTAB","det":"ASISTENTE DE CONTABILIDAD","marca":"CCA","area":"negocios","img":"carreras/img/foto-contaduria.webp","pos":"50% 62%","duracion":"10 meses","frase":""},{"slug":"ejecutivo-bancario","titulo":"Ejecutivo Bancario","crm":"EJECUTIVO BANCARIO","det":"EJECUTIVO BANCARIO","marca":"ESAM","area":"negocios","img":"img/70148027e6.webp","pos":"50% 0","duracion":"4 meses","frase":""},{"slug":"excel-para-el-area-economica","titulo":"Excel + Power BI + IA para el Área Económica","crm":"EXCEL.*ECONOMIC","det":"Excel + Power BI + IA para el Área Económica","marca":"ESAM","area":"negocios","img":"img/97cf6030c1.webp","pos":"50% 0","duracion":"4 meses","frase":""},{"slug":"excel-basico-a-avanzado","titulo":"Experto en Excel: de Básico a Avanzado con IA","crm":"EXCEL(?!.*ECONOMIC)","det":"EXPERTO EN EXCEL BÁSICO, INTERMEDIO Y AVANZADO CON IA","marca":"ESAM","area":"tecno","img":"img/99b3d4eff5.webp","pos":"50% 0","duracion":"4 meses","frase":""},{"slug":"dactilografia-computarizada","titulo":"Dactilografía Computarizada + IA","crm":"DACTILO","det":"DACTILOGRAFÍA COMPUTARIZADA + IA","marca":"ESAM","area":"tecno","img":"img/7d7358c87f.webp","pos":"50% 0","duracion":"3 meses","frase":""},{"slug":"hardware-y-electronica","titulo":"Hardware y Electrónica","crm":"HARDWARE","det":"HARDWARE Y ELECTRÓNICA","marca":"CCA","area":"tecno","img":"cursos/img/electronica.webp","pos":"50% 0","duracion":"10 meses","frase":""},{"slug":"ofimatica","titulo":"Ofimática + Inteligencia Artificial","crm":"OFIMATICA","det":"OFIMÁTICA","marca":"ESAM","area":"tecno","img":"img/fd546219ba.webp","pos":"50% 0","duracion":"3 meses","frase":""},{"slug":"coaching-oratoria-y-liderazgo","titulo":"Experto en Coaching, Oratoria y Liderazgo","crm":"COACHING\\W+ORATORIA Y LIDERAZGO","det":"EXPERTO EN COACHING + ORATORIA Y LIDERAZGO","marca":"ESAM","area":"oratoria","img":"img/62a2c6cc53.webp","pos":"50% 0","duracion":"3 meses","frase":""},{"slug":"oratoria-y-debate-profesional","titulo":"Experto en Oratoria, Liderazgo y Debate Profesional","crm":"ORATORIA, LIDERAZGO Y DEBATE PROF","det":"EXPERTO EN COACHING + ORATORIA Y LIDERAZGO PROFESIONAL","marca":"ESAM","area":"oratoria","img":"img/f7d73d4355.webp","pos":"50% 0","duracion":"4 meses","frase":""},{"slug":"diseno-grafico-con-ia","titulo":"Experto en Diseño Gráfico + Inteligencia Artificial","crm":"DISENO GRAFICO(?!.*(SUBLIM|EMPAQ|CREATIVO))","det":"EXPERTO EN DISEÑO GRAFICO","marca":"ESAM","area":"marca","img":"img/160ab8623b.webp","pos":"50% 0","duracion":"4 meses","frase":""},{"slug":"esfm","tipo":"preu","titulo":"Preuniversitario ESFM (Normal)","nombre":"PREUNIVERSITARIO ESFM (NORMAL)","area":"preu","frase":"Para quienes quieren ser maestros: preparación para el proceso de admisión 2027 de la ESFM, desde cero o como refuerzo.","gancho":"Para quienes quieren ser maestros: preparación para el proceso de admisión 2027 de la ESFM, desde cero o como refuerzo.","logros":[],"publico":[],"duracion":"3 meses, 3 horas por día","img":"cursos/img/esfm.webp","pos":"80% 45%","modulos":["Razonamiento lógico: Patrones y sucesiones numéricas, Series de letras y patrones de figuras, Lógica proposicional y deducciones, Ordenamientos y conjuntos, Cálculo aritmético y repartos, Lenguaje algebraico y ecuaciones, Proporciones y porcentajes, Medidas y razonamiento geométrico, Conteo y pensamiento probabilístico, Datos y promedios, Pensamiento crítico y evaluación de argumentos, Resolución estratégica de problemas, Taller integral y simulacro","Comprensión lectora: Estrategias de lectura y diagnóstico, Tipos de textos y propósito comunicativo, Comprensión literal e información explícita, Ideas principales y secundarias, Vocabulario y deducción de significados, Coherencia y cohesión textual, Comprensión inferencial, Lectura crítica, Interpretación de datos y comparaciones, Síntesis de la información, Estrategias de resolución y simulacro","Conocimientos generales: Física, Matemática, Química, Geografía, Psicología, Filosofía, Historia, Biología, Técnica tecnológica, Lenguaje","Habilidades socioemocionales: Autoconocimiento e interés por la formación docente, Manejo de emociones, Empatía, Comunicación asertiva y escucha activa, Trabajo en equipo, Negociación y acuerdos, Respeto a la diversidad e inclusión, Toma de decisiones y responsabilidad, Resiliencia, Taller de juicio situacional"],"fijo":true},{"slug":"salud","tipo":"preu","titulo":"Preuniversitario USFX, área Salud","nombre":"PREUNIVERSITARIO USFX · SALUD","area":"preu","frase":"Biología, Química, Matemática y Lenguaje para postular a las carreras de salud de la USFX en la gestión 2027.","gancho":"Biología, Química, Matemática y Lenguaje para postular a las carreras de salud de la USFX en la gestión 2027.","logros":[],"publico":[],"duracion":"3 meses, 3 horas por día","img":"cursos/img/salud.webp","pos":"75% 55%","modulos":["Biología: Biología y los seres vivos, Función de relación, Bioquímica, Citofísica, Biología celular y molecular, Procesos celulares, Genética y patrones de la herencia, Ecología y ecosistemas, Órganos sensoriales, Sistema locomotor, Sistemas de relación y control del cuerpo humano, Sistemas de nutrición, Reproducción y embriología humana","Química: Nociones fundamentales, Procesos físicos y procesos químicos, Estructura de la materia, Estudio de la tabla periódica, Compuestos químicos, Hidruros, Óxidos, Hidróxidos y ácidos, Sales, Enlace químico, Reacciones químicas, Ecuaciones químicas, Estequiometría, Química orgánica","Matemáticas: Álgebra elemental, Productos notables, Residuo y cocientes notables, Descomposición factorial, MCD y MCM algebraico, Fracciones algebraicas, Ecuaciones de primer grado, Sistemas lineales, Teoría de exponentes, Radicales, Ecuaciones de segundo grado, Progresiones, Logaritmos, Geometría plana, Medición de ángulos, Funciones trigonométricas, Relaciones trigonométricas, Suma y diferencia de ángulos, Ecuaciones trigonométricas, Resolución de triángulos","Lenguaje y Literatura: El lenguaje y la comunicación, Clasificación de la palabra, Sustantivo, artículo y adjetivo, Pronombre y verbo, Categorías gramaticales invariables, La oración simple y sus elementos, La oración compuesta, Concordancia, La acentuación, Ortografía: B, V, C, S y Z, Ortografía: G, J y H, Comprensión de lectura, Razonamiento verbal, Formas elocutivas en la literatura, Lenguaje figurado, Autores bolivianos"],"fijo":true},{"slug":"exactas","tipo":"preu","titulo":"Preuniversitario USFX, áreas Exactas y Económicas","nombre":"PREUNIVERSITARIO USFX · EXACTAS Y ECONÓMICAS","area":"preu","frase":"Para postular a las ingenierías, Economía, Contaduría, Arquitectura y Ciencias Agrarias de la USFX en la gestión 2027.","gancho":"Para postular a las ingenierías, Economía, Contaduría, Arquitectura y Ciencias Agrarias de la USFX en la gestión 2027.","logros":[],"publico":[],"duracion":"3 meses, 3 horas por día","img":"cursos/img/exactas.webp","pos":"75% 55%","modulos":["Matemáticas: Álgebra elemental, Productos notables, Residuo y cocientes notables, Descomposición factorial, MCD y MCM algebraico, Fracciones algebraicas, Ecuaciones de primer grado, Sistemas lineales, Teoría de exponentes, Radicales, Ecuaciones de segundo grado, Progresiones, Logaritmos, Geometría plana, Medición de ángulos, Funciones trigonométricas, Relaciones trigonométricas, Suma y diferencia de ángulos, Ecuaciones trigonométricas, Resolución de triángulos","Física: Cifras significativas y notación científica, Sistemas de unidades, Vectores, Cinemática traslacional, Cinemática rotacional, Estática, Dinámica, Trabajo, energía y potencia, Estática de los fluidos, Temperatura y dilatación, Calorimetría, Electrostática, Electrodinámica","Química: Nociones fundamentales, Procesos físicos y procesos químicos, Estructura de la materia, Estudio de la tabla periódica, Compuestos químicos, Hidruros, Óxidos, Hidróxidos y ácidos, Sales, Enlace químico, Reacciones químicas, Ecuaciones químicas, Estequiometría, Química orgánica","Lenguaje y Literatura: El lenguaje y la comunicación, Clasificación de la palabra, Sustantivo, artículo y adjetivo, Pronombre y verbo, Categorías gramaticales invariables, La oración simple y sus elementos, La oración compuesta, Concordancia, La acentuación, Ortografía: B, V, C, S y Z, Ortografía: G, J y H, Comprensión de lectura, Razonamiento verbal, Formas elocutivas en la literatura, Lenguaje figurado, Autores bolivianos","Estudios Sociales: Geografía general de Bolivia y de Chuquisaca, Historia universal, pensamiento político y económico, Formas sociales, integración regional, geopolítica y Estado, Culturas prehispánicas en Bolivia, El periodo colonial en Charcas, Independencia, fundación de la República y consolidación del Estado, Modernización del Estado y conflictos bélicos (1879–1935), Revolución Nacional, gobiernos militares, democracia y Estado Plurinacional"],"fijo":true},{"slug":"sociales","tipo":"preu","titulo":"Preuniversitario USFX, área Social","nombre":"PREUNIVERSITARIO USFX · SOCIALES","area":"preu","frase":"Para postular a Derecho, Psicología, Comunicación, Idiomas, Turismo y otras carreras sociales y de humanidades de la USFX en la gestión 2027.","gancho":"Para postular a Derecho, Psicología, Comunicación, Idiomas, Turismo y otras carreras sociales y de humanidades de la USFX en la gestión 2027.","logros":[],"publico":[],"duracion":"3 meses, 3 horas por día","img":"cursos/img/sociales.webp","pos":"75% 55%","modulos":["Estudios Sociales: Geografía general de Bolivia y de Chuquisaca, Historia universal, pensamiento político y económico, Formas sociales, integración regional, geopolítica y Estado, Culturas prehispánicas en Bolivia, El periodo colonial en Charcas, Independencia, fundación de la República y consolidación del Estado, Modernización del Estado y conflictos bélicos (1879–1935), Revolución Nacional, gobiernos militares, democracia y Estado Plurinacional","Filosofía: Introducción a la Filosofía, Disciplinas y problemas filosóficos, Materialismo e idealismo, Lógica formal, Antropología filosófica, Epistemología, Filosofía latinoamericana","Lenguaje y Literatura: El lenguaje y la comunicación, Clasificación de la palabra, Sustantivo, artículo y adjetivo, Pronombre y verbo, Categorías gramaticales invariables, La oración simple y sus elementos, La oración compuesta, Concordancia, La acentuación, Ortografía: B, V, C, S y Z, Ortografía: G, J y H, Comprensión de lectura, Razonamiento verbal, Formas elocutivas en la literatura, Lenguaje figurado, Autores bolivianos"],"fijo":true},{"slug":"psicotecnico","tipo":"preu","titulo":"Psicotécnico USFX","nombre":"PSICOTÉCNICO USFX","area":"preu","frase":"Entrena el razonamiento abstracto, la aptitud espacial y la lógica visual. Vale la mitad de la nota para Arquitectura, Diseño de Interiores y Arte y Diseño Gráfico.","gancho":"Entrena el razonamiento abstracto, la aptitud espacial y la lógica visual. Vale la mitad de la nota para Arquitectura, Diseño de Interiores y Arte y Diseño Gráfico.","logros":[],"publico":[],"duracion":"1 mes, 2 horas por día","img":"cursos/img/psicotecnico.webp","pos":"70% 70%","modulos":["Lo que vas a entrenar: Comprensión de consignas y atención, Razonamiento verbal, Razonamiento numérico, Razonamiento lógico y deductivo, Razonamiento abstracto: series y matrices de figuras, Aptitud espacial: giros, vistas y plegado de papel, Estrategias de resolución y práctica con tiempo"],"fijo":true},{"slug":"vacacional-kids","tipo":"vaca","titulo":"Vacacional Kids, de 6 a 11 años","nombre":"CURSOS VACACIONALES NIÑOS","area":"preu","frase":"Vacaciones para aprender jugando: los niños se vuelven científicos, magos, programadores y artistas, y cierran con ferias, shows y recorridos.","gancho":"Vacaciones para aprender jugando: los niños se vuelven científicos, magos, programadores y artistas, y cierran con ferias, shows y recorridos.","logros":[],"publico":[],"duracion":"Diciembre de 2026 y enero de 2027","img":"cursos/img/vacacional-kids.webp","pos":"50% 100%","modulos":["De lunes a jueves: Oratoria y comunicación efectiva, Ofimática Kids: mi primer mundo digital, Robótica y programación Kids, Manualidades: arte, diseño y diversión","Los viernes: Pequeños guardianes: seguridad y primeros auxilios, Ciencia divertida: construye y experimenta, Juegos de ingenio y rompecabezas, Escuela de magia y trucos","Salidas, con coordinación previa: Paleontólogos por un día: visita al Parque Cretácico (diciembre), Pequeños exploradores de la granja (enero)"],"fijo":true},{"slug":"vacacional-teens","tipo":"vaca","titulo":"Vacacional Teens, de 12 a 16 años","nombre":"CURSOS VACACIONALES TEENS","area":"preu","frase":"Vacaciones con proyectos reales: armar prototipos, producir videos, usar inteligencia artificial y defender ideas con seguridad.","gancho":"Vacaciones con proyectos reales: armar prototipos, producir videos, usar inteligencia artificial y defender ideas con seguridad.","logros":[],"publico":[],"duracion":"Diciembre de 2026 y enero de 2027","img":"cursos/img/vacacional-teens.webp","pos":"50% 100%","modulos":["De lunes a jueves: Oratoria y debate, Mantenimiento de computadoras, Robótica y automatización, Creación de contenidos digitales","Los viernes: Finanzas personales para jóvenes, Inteligencia artificial aplicada, Electricidad y domótica básica, Seguridad y primeros auxilios","Salidas, con coordinación previa: Aventura al aire libre: liderazgo, retos por equipos y juegos de estrategia"],"fijo":true}];
  /* ===== Página general (15/12/2026). armar_landing.py lo mete en cursos/landing.js, que usan la página general y la página de cada curso. ===== */
  Object.assign(TILDES_NOMBRE, { actualizacion: 'actualización', creacion: 'creación', diseno: 'diseño', tecnico: 'técnico', tenico: 'técnico', reparacion: 'reparación' });
  Object.assign(TRAZOS_ICONO, {
    grafico: 'M4 20V4M4 20h16M8 16l4-5 3 3 5-7',
    cerebro: 'M9 4a3 3 0 0 0-3 3 3 3 0 0 0-1 5 3 3 0 0 0 2 5 3 3 0 0 0 5 1V6a2 2 0 0 0-3-2zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 1 5 3 3 0 0 1-2 5 3 3 0 0 1-5 1',
    salud: 'M12 20s-8-4.8-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.2 12 20 12 20zM8 12h2l1-2 2 4 1-2h2'
  });
  /* Las carreras tienen su propia página (carreras/): aquí nunca se muestran, aunque vengan en la oferta del CRM. */
  const RE_CARRERA = /^(CARRERA|T[EÉ]CNICO SUPERIOR)\b|ADMINISTRACI[OÓ]N DE EMPRESAS|CONTABILIDAD GENERAL|CONTADUR[IÍ]A GENERAL|INFORM[AÁ]TICA INDUSTRIAL|SECRETARIADO EJECUTIVO|^MERCADOTECNIA|^DISE[NÑ]O GR[AÁ]FICO TURNO|SISTEMAS INFORM[AÁ]TICOS/i;
  const esPreu = function(c) { return /preuniv|nivelaci/i.test(c.cat || '') || /preuniv|psicot[eé]cnico|\bESFM\b/i.test(c.nombre || ''); };
  const norm_ = function(x) { return String(x || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase(); };
  const AREAS = [
    { id: 'tecno', t: 'Tecnología y oficios', re: /PROGRAM|\bPCS?\b|HARDWARE|ELECTR|AUTOCAD|REVIT|MELAMINA|PAQUETES|OFIMATICA|EXCEL|DACTILO/ },
    { id: 'marca', t: 'Marketing y diseño', re: /MARKETING|CONTENIDO|COMMUNITY|DISENO GRAF|AUDIOVISUAL|SUBLIMACION/ },
    { id: 'negocios', t: 'Contabilidad y negocios', re: /CONTAB|TRIBUT|BANC|CAJERO|MINER|EXPORT|IMPORT|ADUAN|RECURSOS HUMANOS|ECONOMIC/ },
    { id: 'oratoria', t: 'Oratoria y liderazgo', re: /ORATORIA|LIDERAZGO|COACHING/ },
    { id: 'preu', t: 'Preuniversitarios y vacacionales' },
    { id: 'otros', t: 'Más cursos' }
  ];
  const areaPorId = function(id) { return AREAS.find(function(a) { return a.id === id; }); };

  /* Regla del gerente: logo CCA solo en los 3 cursos que avala el Ministerio de Educación (marca en fichas_config.py); los demás son de ESAM. */
  const CERTIFICADO = { CCA: 'Certificado del Instituto CCA, avalado por el Ministerio de Educación.', ESAM: 'Certificado de ESAM, en convenio con la Universidad Siglo XX.' };
  const marcaDe = function(c) { if (c.junta || esGrupo(c) || RE_VACA_GRADO.test(norm_(c.nombre))) return ''; const f = fichaDe(c); return f ? f.marca : 'ESAM'; };
  function logoHTML(c) { const m = marcaDe(c); return m ? '<span class="sello"><img src="' + (m === 'CCA' ? 'carreras/img/cca-color.webp' : 'cursos/img/logo-esam.webp') + '" alt="' + (m === 'CCA' ? 'Instituto CCA' : 'ESAM') + '"></span>' : ''; }

  /* FICHAS (armar_cursos.py): una por página. slug = carpeta de la página; los preuniversitarios y vacacionales comparten una sola. */
  const PAGINA_GRUPOS = 'preuniversitarios-y-vacacionales';
  const RE_GRUPO = [['psicotecnico', /PSICOT/], ['esfm', /\bESFM\b|\bNORMAL\b/], ['salud', /PREUNIV.*SALUD/], ['sociales', /PREUNIV.*SOCIAL/], ['exactas', /PREUNIV.*(EXACT|TECNOL|ECONOM|INGEN)/],
    ['vacacional-teens', /VACACION.*(TEEN|ADOLESC|JOVEN)/], ['vacacional-kids', /VACACION/]];
  FICHAS.forEach(function(f) { if (f.crm) f.re = new RegExp(f.crm); });
  const fichaPorSlug = function(s) { return FICHAS.find(function(f) { return f.slug === s; }); };
  const RE_VACA_GRADO = /VACACION.*(PRIMARIA|SECUNDARIA)/;   // Potosí: vacacionales por grado, cada uno con su propio contenido (no son los talleres Kids y Teens de Sucre)
  function fichaDe(c) {
    const n = norm_(c.nombre); if (RE_VACA_GRADO.test(n)) return undefined;
    const g = RE_GRUPO.find(function(r) { return r[1].test(n); });
    return g ? fichaPorSlug(g[0]) : FICHAS.find(function(f) { return f.re && f.re.test(n); });
  }
  const slugDe = function(c) { const f = fichaDe(c); return f ? f.slug : ''; };
  const esGrupo = function(c) { const f = fichaDe(c); return f ? !!f.tipo : esPreu(c); };
  function areaDe(c) {
    if (esGrupo(c) || RE_VACA_GRADO.test(norm_(c.nombre))) return 'preu';
    const f = fichaDe(c), n = norm_(c.nombre);
    return f ? f.area : ['oratoria', 'marca', 'negocios', 'tecno'].find(function(id) { return areaPorId(id).re.test(n); }) || 'otros';
  }
  let areaActiva = '';
  const detallesDe = function(c) { return DETALLES_CURSO[c.nombre] || {}; };
  function tituloVacacional(c) {   // "Cursos vacacionales de Primaria – Combo 6x1 Primaria de 1.º a 2.º, turno mañana" → "Vacacional de Primaria: 1.º y 2.º"
    const m = RE_VACA_GRADO.test(norm_(c.nombre)) && String(c.nombre).match(/(primaria|secundaria)\s+(?:de\s+)?(\d)\D{0,4}\s*(?:a|y|al|-)\s*(\d)/i);
    return m ? 'Vacacional de ' + m[1].charAt(0).toUpperCase() + m[1].slice(1).toLowerCase() + ': ' + m[2] + '.º y ' + m[3] + '.º' : '';
  }
  const tituloDe = function(c) { const f = fichaDe(c); return f ? f.titulo : tituloVacacional(c) || nombreBonito(c.nombre); };
  const cortoDe = function(c) { const f = fichaDe(c); return f ? f.corto || f.titulo : tituloVacacional(c) || nombreBonito(c.nombre.replace(/^EXPERTO EN /i, '')); };

  // Fechas, horarios y precios vienen SOLO del CRM: lo escrito en la página vieja puede estar vencido.
  CURSOS.forEach(function(c) { c.precio = 'Inversión: consulta con tu asesor'; c.inicio = ''; c.horario = ''; });
  FICHAS.forEach(function(f) {
    if (!f.fijo || CURSOS.some(function(c) { return (c.sede || 'sucre') === 'sucre' && slugDe(c) === f.slug && (c.fijo = true); })) return;
    CURSOS.push({ cat: f.tipo === 'vaca' ? 'Vacacionales' : 'Cursos', marca: f.marca || '', nombre: f.nombre, modalidad: f.modalidad || 'Presencial', duracion: f.duracion, horario: '', precio: 'Inversión: consulta con tu asesor', inicio: '', fijo: true, puntos: [f.frase] });
  });

  const nombreSede = function() { return sedeActiva === 'potosi' ? 'Potosí' : 'Sucre'; };
  const DIRECCION = { sucre: 'Calle Calvo N.º 18, casi esquina España', potosi: 'Calle Wenceslao Alba N.º 17, frente al Colegio Santa María' };
  // Cuando llega la oferta del CRM, solo se muestra lo que está en OFERTA ACADEMICA o en INVERSION (más los preuniversitarios del brochure).
  const OFERTA_CARGADA = { sucre: false, potosi: false }, OFERTA_FALLO = {};
  const vigente = function(c) { return !OFERTA_CARGADA[c.sede || 'sucre'] || c.enOferta || c.enInversion || c.cat === 'Cursos de este mes' || c.fijo; };
  const deLaSede = function(s) { return CURSOS.filter(function(c) { return (c.sede || 'sucre') === (s || sedeActiva) && vigente(c); }); };
  const esc = function(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  const js = function(s) { return esc(JSON.stringify(s)); };
  const nodo = function(id) { return document.getElementById(id); };
  const unaLinea = function(t) { t = String(t || ''); return t === t.toUpperCase() ? t.toLowerCase() : t; };   // "4 MESES" → "4 meses"
  const NOMBRE_MES = Object.keys(MESES_INICIO).filter(function(m) { return m !== 'setiembre'; });   // sin la variante, que corría los meses
  function inicioFuturo(c) { const f = fechaInicioCurso(c); return f && f >= hoySinHora() ? f : null; }
  const diaMes = function(f) { return f.getDate() + ' de ' + NOMBRE_MES[f.getMonth()]; };
  function textoInicio(c) {
    const f = inicioFuturo(c); if (!f) return '';
    const dias = Math.round((f - hoySinHora()) / 86400000);
    return dias === 0 ? 'Inicia hoy' : dias === 1 ? 'Inicia mañana' : dias <= 7 ? 'Inicia en ' + dias + ' días' : 'Inicia el ' + diaMes(f);
  }

  // El CRM se consulta SIN cookies: con varias cuentas de Google abiertas en el navegador no respondía (15/12/2026).
  const URL_CRM = 'https://script.google.com/macros/s/AKfycbzvVTtbBcZL9ROmPY4CnPz6J_wIm0cJZbmjr9wdtDhyfYz5Z_FbF3kUq01XORqfQORUJQ/exec';
  function pedirCatalogo(extra) {
    return fetch(URL_CRM + '?accion=catalogo&callback=c' + extra, { credentials: 'omit' }).then(function(x) { return x.text(); })
      .then(function(t) { return JSON.parse(t.slice(t.indexOf('(') + 1, t.lastIndexOf(')'))); });
  }

  // WhatsApp SIEMPRE directo, sin formulario (16/12/2026). Con ?a=CODIGO va al WhatsApp de ese asesor; si no tiene celular, al de su coordinador(a).
  // Sin código: Sucre al número general y Potosí al de su coordinadora.
  let contactoAsesor = null;   // { numero, nombre }
  function enlaceWhatsApp(nombre) {
    const s = !contactoAsesor && window.CCAAvatar && window.CCAAvatar.contacto && window.CCAAvatar.contacto();
    const numero = contactoAsesor ? contactoAsesor.numero : s ? s.numero : sedeActiva === 'potosi' ? window.CCA_CELULARES.MRP : WHATSAPP_SEDE.sucre.replace(/^591/, '');
    const txt = 'Hola, me interesa ' + (nombre ? tituloDe({ nombre: nombre }) : 'un curso') + ' en ' + nombreSede() + '. ¿Me dan información?' + (s && s.ref ? ' (Me atendió ' + s.ref + ')' : '');
    return 'https://wa.me/591' + numero + '?text=' + encodeURIComponent(txt);
  }
  function abrirWhatsApp(nombre) {
    const u = enlaceWhatsApp(nombre);
    if (/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) location.href = u; else window.open(u, '_blank', 'noopener');   // dentro de WhatsApp no se abren ventanas nuevas
  }
  if (CODIGO_ASESOR_URL) pedirCatalogo('&a=' + encodeURIComponent(CODIGO_ASESOR_URL)).then(function(r) {
    if (!r || !r.ok) return;
    if (r.contacto && r.contacto.propio && /^[67]\d{7}$/.test(String(r.contacto.numero))) contactoAsesor = { numero: String(r.contacto.numero), nombre: String(r.asesor || '') };
    if (r.sedeFija) setSede(r.sede === 'POTOSI' ? 'potosi' : 'sucre');
    if (contactoAsesor && contactoAsesor.nombre) document.querySelectorAll('.nombre-asesor').forEach(function(e) { e.textContent = ' Te atiende ' + contactoAsesor.nombre.split(' ')[0] + '.'; });
  }).catch(function(e) { console.log('Asesor: ' + e.message); });

  function marcarSedeActiva() {
    document.querySelectorAll('[data-sede]').forEach(function(b) { b.classList.toggle('on', b.dataset.sede === sedeActiva); b.setAttribute('aria-pressed', b.dataset.sede === sedeActiva); });
    document.querySelectorAll('.nombre-sede').forEach(function(s) { s.textContent = nombreSede(); });
    if (nodo('sDir')) { nodo('sDir').textContent = DIRECCION[sedeActiva]; nodo('sMapa').hidden = sedeActiva === 'potosi'; }
    document.querySelectorAll('a[data-inicio]').forEach(function(a) { a.href = 'Landing%20(2).html' + colaEnlace(); });
    if (nodo('navPreu')) nodo('navPreu').href = 'cursos/' + PAGINA_GRUPOS + '/' + colaEnlace();
  }
  const bajarA = function(id) { if (nodo(id)) nodo(id).scrollIntoView({ behavior: 'smooth' }); };
  function elegirArea(id) { areaActiva = areaActiva === id ? '' : id; terminoBusqueda = ''; nodo('buscadorCursos').value = ''; pintarCursos(); }

  /* Enlace de cada curso: su propia página, con el asesor y la sede del enlace actual. */
  function colaEnlace(extra) {
    const p = new URLSearchParams(extra || '');
    if (CODIGO_ASESOR_URL) p.set('a', CODIGO_ASESOR_URL);
    if (ASESOR_URL) p.set('asesor', ASESOR_URL);
    if (sedeActiva === 'potosi') p.set('sede', 'potosi');
    const t = p.toString(); return t ? '?' + t : '';
  }
  function enlaceCurso(c) {
    const f = fichaDe(c);
    if (esGrupo(c)) return 'cursos/' + PAGINA_GRUPOS + '/' + colaEnlace(f && !c.junta ? 'v=' + f.slug : '');
    return f ? 'cursos/' + f.slug + '/' + colaEnlace() : 'cursos/ver/' + colaEnlace('c=' + encodeURIComponent(c.nombre));
  }
  function abrirDetalle(nombre) {   // la usa Sofía
    const c = CURSOS.find(function(x) { return x.nombre === nombre; }) || { nombre: nombre }, url = enlaceCurso(c);
    if (PAGINA && PAGINA === slugDe(c)) return bajarA('contenido');
    window.open(url, '_blank', 'noopener');
  }

  /* ---- Datos del CRM, escritos para personas ---- */
  const duracionBonita = function(t) { return unaLinea(t).replace(/\bmese\b/i, 'meses').replace(/hasta dias antes/i, 'hasta días antes'); };
  const unicos = function(l) { return l.filter(function(x, i) { return x && l.indexOf(x) === i; }); };
  const miles = function(t) { return String(t).replace(/\b(\d)(\d{3})\b/g, '$1.$2'); };
  /* Planes de INVERSION. Va primero el que corresponde a la duración del próximo grupo con fecha. */
  function planesDe(c) {
    const meses = function(t) { return (String(t).match(/\d+/) || [''])[0]; }, durs = gruposDe(c).filter(function(g) { return g.f; }).map(function(g) { return meses(g.duracion); });
    const lugar = function(p) { const i = durs.indexOf(meses(p.duracion)); return i < 0 ? 99 : i; };
    return (c.planes || []).slice().sort(function(a, b) { return lugar(a) - lugar(b); });
  }
  const cuotaDe = function(p) { return p.mensual ? 'Bs ' + miles(p.mensual) + '/mes' + (p.cuotas > 1 ? ' (' + p.cuotas + ' cuotas)' : '') : ''; };
  const contadoDe = function(p) { return p.contado ? 'Bs ' + miles(p.contado) + (p.mensual ? ' al contado' : ' pago único') : ''; };
  function diasBonitos(t) { t = unaLinea(t).replace(/s[oó]lo s[aá]bados|^s[aá]bados$/, 'sábados').replace(/\s*-\s*/g, ', ').replace(/miercoles/g, 'miércoles').replace(/, ([^,]+)$/, function(m, x) { return / y /i.test(t) ? m : ' y ' + x; }); return t.charAt(0).toUpperCase() + t.slice(1); }
  const horaBonita = function(t) { return String(t || '').replace(/(\d{1,2}:\d{2})\s*[AP]\w{0,2}M\b\.?/gi, '$1').replace(/\s+A\s+/g, ' a ').replace(/^(\d{1,2}:\d{2}) (?=\d)/, '$1 a ').replace(/\s*-\s*/, ' a '); };   // la planilla de Potosí escribe "15:00PM A 18:00PM"
  const fechaCRM = function(t) { const p = String(t || '').split('/'); if (p.length !== 3) return null; const f = new Date(+p[2], p[1] - 1, +p[0]); return f >= hoySinHora() ? f : null; };
  function gruposDe(c) {   // primero los que tienen fecha, en orden
    const vistos = {};
    return (c.grupos || []).map(function(g) {
      return { f: fechaCRM(g.inicio), dias: g.dias ? diasBonitos(g.dias) : '', hora: horaBonita(g.horario), modalidad: /VIRTUAL/i.test(g.modalidad) ? 'Virtual' : 'Presencial', duracion: duracionBonita(g.duracion) };
    }).filter(function(g) { const k = [g.f, g.dias, g.hora, g.modalidad].join('|'); return (g.dias || g.hora || g.f) && !vistos[k] && (vistos[k] = 1); })
      .sort(function(a, b) { return (a.f ? +a.f : 9e15) - (b.f ? +b.f : 9e15); });
  }
  const duracionDe = function(c) { return unicos((c.grupos || []).map(function(g) { return duracionBonita(g.duracion); })).join(' o ') || duracionBonita(c.duracion); };
  const ordenInicio = function(a, b) {   // por fecha; sin fecha, primero los cursos del contenido 2027
    const fa = inicioFuturo(a), fb = inicioFuturo(b), peso = function(c) { const f = fichaDe(c); return f && f.fijo ? 0 : 1; };
    return (fa ? +fa : 9e15) - (fb ? +fb : 9e15) || peso(a) - peso(b);
  };

  const claveUnir = function(n) { return norm_(n).replace(/\([^)]*\)?/g, ' ').replace(/\b(TURNO|MODALIDAD)\s+(MANANA|TARDE|NOCHE|VIRTUAL|PRESENCIAL)\b/g, ' ').replace(/[^A-Z0-9]+/g, ' ').trim(); };
  /* Un mismo curso puede llegar varias veces del CRM (mañana, tarde, virtual): queda uno solo con todos sus grupos. */
  function unificarOferta() {
    ['sucre', 'potosi'].forEach(function(sede) {
      const juntos = {};
      CURSOS.filter(function(c) { return (c.sede || 'sucre') === sede; }).forEach(function(c) { const k = slugDe(c) || claveUnir(c.nombre); (juntos[k] = juntos[k] || []).push(c); });
      Object.keys(juntos).forEach(function(k) {
        const g = juntos[k], p = g.find(function(c) { return c.enOferta; }) || g.find(function(c) { return c.grupos; }) || g.find(function(c) { return c.enInversion; }) || g[0];
        g.forEach(function(c) {
          if (c === p) return;
          const fc = inicioFuturo(c), fp = inicioFuturo(p);
          if (fc && (!fp || fc < fp)) p.inicio = c.inicio;
          if (c.grupos) p.grupos = (p.grupos || []).concat(c.grupos);
          if (c.horario && !p.horario) p.horario = c.horario;
          if (c.fijo) p.fijo = true;
          if (c.contenido && !p.contenido) p.contenido = c.contenido;
          if (c.precioBase && !p.precioBase) { p.precio = c.precio; p.precioBase = c.precioBase; p.ancla = c.ancla; p.planes = c.planes; }
          CURSOS.splice(CURSOS.indexOf(c), 1);
        });
        const f = fichaPorSlug(k);
        if (f) {
          const base = DETALLES_CURSO[f.det] || DETALLES_CURSO[f.nombre] || {};
          DETALLES_CURSO[p.nombre] = Object.assign({}, base, f.modulos ? { contenido: f.modulos } : {}, f.logros ? { logros: f.logros, dirigidoA: f.publico, gancho: f.gancho, ventajas: [] } : {}, { frase: f.frase || base.frase }, f.marca ? { certificacion: CERTIFICADO[f.marca] } : {});
          if (f.img) p.img = f.img;
          if (f.marca) p.marca = f.marca;
        }
        const mods = unicos((p.grupos || []).map(function(x) { return /VIRTUAL/i.test(x.modalidad) ? 'Virtual' : 'Presencial'; }));
        const g0 = gruposDe(p)[0]; if (g0) p.horario = unicos([g0.dias, g0.hora]).join(', ');
        if (mods.length) p.modalidad = mods.length > 1 ? 'Presencial o Virtual' : mods[0];
      });
    });
  }

  function pintarCursos() {
    unificarOferta();
    marcarSedeActiva();
    if (nodo('gridOferta')) pintarGeneral();
    if (nodo('vivo')) pintarPaginaCurso();
    if (document.querySelector('[data-grupo]')) { document.querySelectorAll('[data-grupo]').forEach(pintarGrupo); llevarABloque(); }
  }
  // Solo se repinta si algo cambió: así las fotos no parpadean con cada respuesta del CRM.
  const pone = function(el, html) { if (el._html !== html) { el._html = html; el.innerHTML = html; } };
  function pintarFranjaProximos() {}   // la pide el módulo de la oferta; ahora la portada se pinta con pintarCursos()

  /* ================= PÁGINA GENERAL ================= */
  // Preuniversitarios y vacacionales van en una sola tarjeta porque tienen una sola página.
  function listaGeneral() {
    const sede = deLaSede(), grupo = sede.filter(esGrupo).sort(ordenInicio), l = sede.filter(function(c) { return !esGrupo(c); });
    if (grupo.length) l.push(Object.assign({}, grupo[0], { junta: true, img: 'cursos/img/preuniversitarios-y-vacacionales.webp' }));
    return l.sort(ordenInicio);
  }
  const JUNTA = { titulo: 'Preuniversitarios y vacacionales', frase: 'USFX, ESFM y psicotécnico para bachilleres. Vacacionales Kids y Teens, de 6 a 16 años.' };
  function fotoHTML(c, clase) {
    const f = fichaDe(c), src = c.img || (f && f.img);
    return src ? '<img src="' + esc(src) + '" alt="" ' + (clase ? '' : 'loading="lazy" decoding="async" ') + 'style="object-position:' + ((!c.junta && f && f.pos) || '50% 20%') + '" data-ic="' + iconoDeCurso(c) + '" onerror="fallaImg(this)">' : '<span class="sin-foto">' + icono(iconoDeCurso(c)) + '</span>';
  }
  function fallaImg(img) { const s = document.createElement('span'); s.className = 'sin-foto'; s.innerHTML = icono(img.dataset.ic); img.replaceWith(s); }
  // En Sucre la hoja PROGRAMACIÓN DE CAPACITACIONES siempre trae fecha: un grupo sin fecha futura es uno que ya empezó este mes.
  const sinFecha = function(g) { return g && sedeActiva === 'sucre' ? 'Ya empezó, consulta cupos' : 'Fecha por confirmar'; };
  function fechaHTML(c) {
    const f = inicioFuturo(c); if (!f) return '';
    const dias = Math.round((f - hoySinHora()) / 86400000);
    return '<span class="dia"><b>' + f.getDate() + '</b><span><i class="largo">' + NOMBRE_MES[f.getMonth()] + '</i><i class="corto">' + NOMBRE_MES[f.getMonth()].slice(0, 3) + '</i>' + (dias < 2 ? '<em>' + (dias ? 'mañana' : 'hoy') + '</em>' : '') + '</span></span>';
  }
  function tarjetaHTML(c) {
    const g = gruposDe(c)[0], f = fichaDe(c), d = detallesDe(c), plan = planesDe(c)[0], precio = plan ? unicos([cuotaDe(plan), contadoDe(plan)]).join(' o ') : '';
    const tit = c.junta ? JUNTA.titulo : tituloDe(c), frase = c.junta ? JUNTA.frase : d.frase || (f && f.frase) || '';
    return '<a class="card" href="' + esc(enlaceCurso(c)) + '" target="_blank" rel="noopener"><span class="foto">' + fotoHTML(c) + (fechaHTML(c) || '<span class="dia sf">' + sinFecha(g) + '</span>') + logoHTML(c) + '</span><span class="c"><strong>' + esc(tit) + '</strong>' +
      (frase ? '<span class="frase">' + esc(frase) + '</span>' : '') +
      (c.junta ? '' : '<span class="meta">' + esc(unicos([c.modalidad, duracionDe(c), g && g.dias ? g.dias.toLowerCase() + ' de ' + g.hora : '']).join(', ')) + '</span>' + (precio ? '<span class="precio">' + esc(precio) + '</span>' : '')) +
      '<span class="ver">Ver ' + (c.junta ? 'todos' : 'el curso') + '</span></span></a>';
  }
  function pintarGeneral() {
    const todos = listaGeneral(), area = areaPorId(areaActiva);
    const conFecha = todos.filter(inicioFuturo).length;
    pone(nodo('muro'), todos.slice(0, 6).map(function(c, i) {
      const g = gruposDe(c)[0];
      return '<a class="hoja' + (i ? '' : ' on') + '" href="' + esc(enlaceCurso(c)) + '" target="_blank" rel="noopener"><span class="foto">' + fotoHTML(c, 1) + logoHTML(c) + '</span>' + fechaHTML(c) +
        '<span class="pie"><strong>' + esc((c.junta ? JUNTA.titulo : cortoDe(c)).replace(/(Preuniver|vacacio|progra|instala|manteni|audio|aduani)(?=[a-zé]{4})/gi, '$1\u00ad')) + '</strong><span class="mas">' + esc(c.junta ? 'ESFM, USFX, psicotécnico y vacaciones útiles' : g && g.dias ? g.dias + ' de ' + g.hora : detallesDe(c).frase || '') + '</span></span></a>';
    }).join(''));
    nodo('muroTexto').textContent = conFecha ? 'Estos son los próximos inicios en ' + nombreSede() + '. Toca un curso y mira su contenido, horarios y precio.' : 'Mira los cursos de ' + nombreSede() + ' y reserva tu lugar. Un asesor te confirma la fecha del próximo grupo.';
    nodo('ofertaTitulo').textContent = (area ? area.t : 'Todos los cursos') + ' en ' + nombreSede();
    const conCursos = AREAS.filter(function(a) { return a.id === areaActiva || todos.some(function(c) { return areaDe(c) === a.id; }); });
    nodo('chips').innerHTML = [{ id: '', t: 'Todos' }].concat(conCursos).map(function(a) { const si = a.id === areaActiva; return '<button class="chip' + (si ? ' on' : '') + '" aria-pressed="' + si + '" onclick="elegirArea(\'' + a.id + '\')">' + a.t + '</button>'; }).join('');
    let lista = areaActiva ? todos.filter(function(c) { return areaDe(c) === areaActiva; }) : todos;
    const q = norm_(terminoBusqueda.trim());
    if (q) lista = todos.filter(function(c) { return norm_(c.nombre + ' ' + (c.junta ? JUNTA.titulo + ' ' + JUNTA.frase : tituloDe(c) + ' ' + (detallesDe(c).frase || ''))).indexOf(q) !== -1; });
    pone(nodo('gridOferta'), lista.length ? '<div class="grid">' + lista.map(tarjetaHTML).join('') + '</div>'
      : '<div class="vacio"><p>' + (q ? 'No encontramos «' + esc(terminoBusqueda) + '» en ' + nombreSede() + '. Prueba con otra palabra o pregunta a un asesor.' : 'Todavía no hay cursos publicados aquí. Un asesor te cuenta las fechas.') + '</p><button class="btn btn-wa" onclick="abrirWhatsApp(null)">' + WA_ICONO + 'Preguntar a un asesor</button></div>');
  }
  if (nodo('muro')) ['mouseover', 'focusin'].forEach(function(ev) {
    nodo('muro').addEventListener(ev, function(e) { const h = e.target.closest('.hoja'); if (h && !h.classList.contains('on')) { this.querySelectorAll('.on').forEach(function(x) { x.classList.remove('on'); }); h.classList.add('on'); } });
  });

  /* ================= PÁGINA DE UN CURSO ================= */
  const PAGINA = document.body.dataset.curso || '', NOMBRE_URL = PARAMS_URL.get('c') || '';
  function cursoDePagina() {
    const igual = function(c) { return PAGINA === 'ver' ? claveUnir(c.nombre) === claveUnir(NOMBRE_URL) : slugDe(c) === PAGINA; }, f = fichaPorSlug(PAGINA);
    return deLaSede().find(igual) || { nombre: f ? f.nombre || f.titulo : NOMBRE_URL || 'Curso', sede: sedeActiva, modalidad: '', duracion: f ? f.duracion : '', otraSede: true };
  }
  const nombrePagina = function() { return nodo('vivo') ? cursoDePagina().nombre : null; };
  const esperando = function() { return !OFERTA_CARGADA[sedeActiva] && !OFERTA_FALLO[sedeActiva]; };
  function precioHTML(c) {
    const l = planesDe(c);
    if (!l.length) return '<p class="monto">' + (esperando() ? 'Consultando el precio…' : 'Consulta el precio con tu asesor') + '</p>';
    const reg = function(p) { return p.regMensual || p.regContado; };
    return l.map(function(p) {
      const ins = p.insc && !reg(p) ? 'Inscripción Bs ' + p.insc : p.insc || (p.curso && p.mensual && sedeActiva === 'sucre') ? 'Inscripción Bs 0' : '';
      return '<div class="plan-p">' + (p.etq ? '<h3>' + (/^\d+ mes/.test(p.etq) ? 'Curso de ' : '') + esc(p.etq) + '</h3>' : '') +
        '<p class="monto">' + unicos([ins, cuotaDe(p), contadoDe(p)]).map(function(y) { return '<span>' + esc(y) + '</span>'; }).join('') + '</p>' +
        (reg(p) ? '<p class="ancla">Precio regular: <s>' + esc(unicos([p.insc && 'inscripción Bs ' + p.insc, p.regMensual && 'Bs ' + miles(p.regMensual) + '/mes', p.regContado && 'Bs ' + miles(p.regContado) + (p.mensual ? ' al contado' : ' pago único')]).join(', ')) + '</s></p>' : '') + '</div>';
    }).join('') + (l.some(reg) ? '<p class="promo">Precio promocional por 2 días desde tu consulta.</p>' : '');
  }
  function gruposHTML(c) {
    const l = gruposDe(c);
    if (!l.length) return '<p class="nada">' + (esperando() ? 'Consultando las fechas…' : c.otraSede ? 'Este curso no tiene grupo abierto en ' + nombreSede() + ' por ahora. Déjanos tus datos y te avisamos apenas se abra.' : 'Estamos armando el próximo grupo. Déjanos tus datos y te avisamos la fecha y el horario.') + '</p>';
    return '<ul class="grupos">' + l.map(function(g) { return '<li><b>' + (g.f ? diaMes(g.f) : sinFecha(g)) + '</b><span>' + esc(unicos([g.dias, g.hora]).join(', ') || 'Horario por confirmar') + '</span><span>' + esc(unicos([g.modalidad, g.duracion]).join(', ')) + '</span></li>'; }).join('') + '</ul>';
  }
  /* Contenido que llega del CRM (Potosí: lo lee del brochure que el equipo sube al Drive). En Sucre se ve el del brochure de la página. */
  function modulosHTML(l) {
    const num = !l.some(function(m) { return /^proyecto final/i.test(m.t); }) && !RE_VACA_GRADO.test(norm_(cursoDePagina().nombre)), que = num ? ['módulo', 'módulos', 'cada uno'] : ['parte', 'partes', 'cada una'];
    return '<p class="lead">El programa tiene ' + l.length + ' ' + que[l.length === 1 ? 0 : 1] + '. Toca ' + que[2] + ' para ver sus temas.</p><div class="modulos' + (num ? '' : ' sin-num') + '">' + l.map(function(m, i) {
      let h = '', abierta = false;
      m.i.forEach(function(x) {
        if (/^## /.test(x)) { h += (abierta ? '</ul>' : '') + '<h4>' + esc(x.slice(3)) + '</h4>'; abierta = false; }
        else { h += (abierta ? '' : '<ul>') + '<li>' + esc(x) + '</li>'; abierta = true; }
      });
      return '<details' + (i ? '' : ' open') + '><summary><span>' + esc(m.t) + '</span></summary><div class="temas">' + h + (abierta ? '</ul>' : '') + '</div></details>';
    }).join('') + '</div>';
  }
  function pintarContenido(c) {
    const caja = document.querySelector('#contenido .w > div'); if (!caja || PAGINA === 'ver') return;
    if (caja._propio === undefined) caja._propio = caja.innerHTML;
    const propio = !!(c.contenido && c.contenido.length), gancho = nodo('ganchoPagina');   // con brochure propio no se muestran las promesas del curso de Sucre
    if (nodo('habilidades')) nodo('habilidades').style.display = propio ? 'none' : '';
    if (gancho) { if (gancho._propio === undefined) gancho._propio = gancho.textContent; gancho.textContent = propio ? 'Verás: ' + unicos(c.contenido.slice(0, 3).map(function(m) { return m.t.charAt(0).toLowerCase() === m.t.charAt(0) || /^[A-ZÁÉÍÓÚ][a-záéíóúñ]+ (y|e) [A-Z]/.test(m.t) ? m.t : m.t.charAt(0).toLowerCase() + m.t.slice(1); })).join('; ') + '.' : gancho._propio; }
    pone(caja, c.contenido && c.contenido.length ? '<h2>Qué vas a aprender</h2>' + modulosHTML(c.contenido) : caja._propio);
  }
  function pintarPaginaCurso() {
    const c = cursoDePagina(), f = inicioFuturo(c);
    nodo('vivo').innerHTML = f ? '<b>' + esc(textoInicio(c)) + '</b> en ' + nombreSede() : c.otraSede && !esperando() ? 'Reserva tu lugar en ' + nombreSede() : 'Inscripciones abiertas en ' + nombreSede();
    nodo('diaPagina').innerHTML = fechaHTML(c);
    nodo('precio').innerHTML = precioHTML(c);
    nodo('grupos').innerHTML = gruposHTML(c);
    if (duracionDe(c)) nodo('dDuracion').textContent = duracionDe(c);
    if (c.modalidad) nodo('dModalidad').textContent = c.modalidad;
    pintarContenido(c);
    if (PAGINA === 'ver') {   // curso nuevo del CRM que aún no tiene su propia página
      const d = detallesDe(c), li = function(l) { return '<ul class="pts">' + [].concat(l || []).map(function(x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; };
      document.title = nodo('tituloPagina').textContent = tituloDe(c);
      nodo('ganchoPagina').textContent = d.gancho || d.perfilEgreso || (c.contenido ? 'Mira aquí el contenido completo, los horarios y el precio.' : 'Clases prácticas con certificado del Instituto CCA. Un asesor te envía el contenido completo por WhatsApp.');
      nodo('contenido').hidden = !d.contenido && !c.contenido; pone(nodo('contenidoVer'), (c.contenido ? modulosHTML(c.contenido) : li(d.contenido)) + (d.dirigidoA ? '<h3>Para quién es</h3>' + li(d.dirigidoA) : ''));
      if (c.img) nodo('fotoPagina').innerHTML = fotoHTML(c, 1);
    }
    const otros = listaGeneral().filter(function(x) { return inicioFuturo(x) && slugDe(x) !== PAGINA && x.nombre !== c.nombre; }).slice(0, 3);
    nodo('otros').hidden = !otros.length;
    pone(nodo('otrosLista'), otros.map(tarjetaHTML).join(''));
  }

  /* ================= PREUNIVERSITARIOS Y VACACIONALES ================= */
  function pintarGrupo(caja) {
    const c = deLaSede().find(function(x) { return slugDe(x) === caja.dataset.grupo; }) || { nombre: fichaPorSlug(caja.dataset.grupo).nombre, otraSede: true };
    const grado = /^vacacional-(kids|teens)$/.exec(caja.dataset.grupo), porGrado = grado ? deLaSede().filter(function(x) { const n = norm_(x.nombre); return RE_VACA_GRADO.test(n) && (grado[1] === 'kids' ? /PRIMARIA/ : /SECUNDARIA/).test(n); }) : [];
    [].forEach.call(caja.querySelectorAll('.txt > p, .hab, .dias, .modulos'), function(e) { e.style.display = porGrado.length ? 'none' : ''; });   // en Potosí no se muestran la descripción ni los talleres de Sucre
    if (porGrado.length) {
      caja.querySelector('.vivo').innerHTML = '<p class="nada">En ' + nombreSede() + ' el vacacional es por grado, con su propio contenido. Toca el tuyo:</p>' + porGrado.map(function(x) { return '<p style="margin-top:10px"><a class="btn btn-sol" href="' + esc(enlaceCurso(x)) + '">' + esc(tituloDe(x)) + '</a></p>'; }).join('');
      return;
    }
    caja.querySelector('.vivo').innerHTML = gruposHTML(c) + (planesDe(c).length || esperando() ? '<div class="inv">' + precioHTML(c) + '</div>' : '<p class="monto">Consulta el precio con tu asesor</p>');
  }
  // ?v=salud lleva directo a ese bloque; se repite al llegar los datos del CRM (cambian el alto) si la persona aún no tocó la página.
  let irA = PARAMS_URL.get('v') || '';
  const llevarABloque = function() { const b = irA && nodo(irA); if (b) { document.documentElement.style.scrollBehavior = 'auto'; b.scrollIntoView(); document.documentElement.style.scrollBehavior = ''; } };
  ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach(function(ev) { addEventListener(ev, function() { irA = ''; }, { once: true, passive: true }); });
  addEventListener('load', function() { setTimeout(llevarABloque, 60); });

  document.addEventListener('click', function(e) {   // botones de las páginas: data-inscribir / data-wa / data-baja
    const b = e.target.closest('[data-inscribir],[data-wa],[data-baja]'); if (!b) return;
    const caja = b.closest('[data-grupo]'), c = caja && (deLaSede().find(function(x) { return slugDe(x) === caja.dataset.grupo; }) || { nombre: fichaPorSlug(caja.dataset.grupo).nombre });
    const nombre = c ? c.nombre : nombrePagina();
    if ('baja' in b.dataset) bajarA(b.dataset.baja); else if ('wa' in b.dataset) abrirWhatsApp(nombre); else abrirModal(nombre);
  });

  /* ---- Formulario: llega a LEADS del CRM con el asesor del enlace ---- */
  let volverA = null;
  function opcionesCurso(sede, elegido) {
    return '<option value="">Todavía no sé</option>' + deLaSede(sede).sort(function(a, b) { return tituloDe(a).localeCompare(tituloDe(b)); })
      .map(function(c) { return '<option value="' + esc(c.nombre) + '"' + (c.nombre === elegido || (elegido && slugDe(c) && slugDe(c) === slugDe({ nombre: elegido })) ? ' selected' : '') + '>' + esc(tituloDe(c)) + '</option>'; }).join('');
  }
  function abrirModal(nombreCurso, quiereContacto) {
    volverA = document.activeElement;
    nodo('contenidoModal').innerHTML = '<h2 id="tModal">Reserva tu cupo</h2><p class="sub">Déjanos tus datos y un asesor te escribe por WhatsApp.</p><form id="fLead" novalidate>' +
      '<label for="mNombre">Nombre y apellidos</label><input id="mNombre" autocomplete="name" maxlength="80">' +
      '<label for="mCelular">Celular con WhatsApp</label><input id="mCelular" inputmode="tel" autocomplete="tel" maxlength="16" placeholder="Ej. 71234567">' +
      '<label for="mSede">Sede</label><select id="mSede"><option value="sucre">Sucre</option><option value="potosi"' + (sedeActiva === 'potosi' ? ' selected' : '') + '>Potosí</option></select>' +
      '<label for="mCurso">Curso</label><select id="mCurso">' + opcionesCurso(sedeActiva, nombreCurso) + '</select>' +
      '<label for="mCorreo">Correo (opcional)</label><input id="mCorreo" type="email" autocomplete="email" maxlength="90">' +
      '<label for="mComentario">Comentario (opcional)</label><textarea id="mComentario" rows="2" maxlength="400">' + (quiereContacto ? 'Quiero contactarme con un asesor.' : '') + '</textarea>' +
      '<p class="error" id="avisoModal" role="alert" hidden></p><button class="btn btn-sol" id="btnEnviarModal">Enviar mis datos</button><p class="priv">Solo usamos tus datos para atender tu consulta.</p></form>';
    nodo('fLead').addEventListener('submit', enviarFormulario);
    nodo('mSede').addEventListener('change', function() { nodo('mCurso').innerHTML = opcionesCurso(this.value, nodo('mCurso').value); });
    nodo('fondoModal').classList.add('abierto'); document.documentElement.style.overflow = 'hidden'; nodo('mNombre').focus();
  }
  function cerrarModal() {
    if (!nodo('fondoModal').classList.contains('abierto')) return;
    nodo('fondoModal').classList.remove('abierto'); document.documentElement.style.overflow = ''; if (volverA) volverA.focus({ preventScroll: true });
  }
  function enviarFormulario(e) {
    e.preventDefault();
    const nombre = nodo('mNombre').value.trim(), cel = nodo('mCelular').value.replace(/\D/g, '').replace(/^591(?=\d{8}$)/, ''), curso = nodo('mCurso').value, sede = nodo('mSede').value;
    const falla = function(t, id) { nodo('avisoModal').textContent = t; nodo('avisoModal').hidden = false; nodo(id).focus(); };
    if (nombre.length < 3) return falla('Escribe tu nombre y apellidos.', 'mNombre');
    if (!/^[67]\d{7}$/.test(cel)) return falla('Escribe un celular de 8 dígitos que empiece con 6 o 7.', 'mCelular');
    if (navigator.onLine === false) return falla('No tienes internet. Conéctate e inténtalo otra vez, o escríbenos por WhatsApp.', 'btnEnviarModal');
    const datos = { nombreCompleto: nombre, celular: cel, correo: nodo('mCorreo').value.trim(), curso: curso, comentario: nodo('mComentario').value.trim(), asesor: ASESOR_URL, a: CODIGO_ASESOR_URL, sede: sede };
    if (sede !== sedeActiva) setSede(sede);
    const wa = enlaceWhatsApp(curso || null), quien = contactoAsesor && contactoAsesor.nombre ? esc(contactoAsesor.nombre.split(' ')[0]) : 'Un asesor';
    // El CRM tarda varios segundos en guardar: se confirma al instante y el envío sigue por detrás.
    nodo('contenidoModal').innerHTML = '<h2 id="tModal" tabindex="-1">Gracias, ' + esc(nombre.split(' ')[0]) + '</h2><p class="sub">' + quien + ' te escribe por WhatsApp' + (curso ? ' sobre ' + esc(tituloDe({ nombre: curso })) + '. Si quieres ganar tiempo, completa tu inscripción ahora.' : ' y te ayuda a elegir tu curso.') + '</p>' +
      '<p class="error" id="avisoEnvio" role="alert" hidden></p>' + (curso ? '<button class="btn btn-sol" id="okIns">Completar mi inscripción</button>' : '') +
      (wa ? '<a class="btn btn-wa" href="' + esc(wa) + '" target="_blank" rel="noopener">' + WA_ICONO + 'Escribir por WhatsApp' + '</a>' : '');
    if (curso) {
      nodo('okIns').onclick = abrirInscripcion;
      nodo('marcoIns').src = 'i/?n=' + encodeURIComponent(curso) + (CODIGO_ASESOR_URL ? '&a=' + encodeURIComponent(CODIGO_ASESOR_URL) : '') + '&o=landing' + (sede === 'potosi' ? '&s=p' : '');   // se va cargando mientras el cliente lee
    }
    nodo(curso ? 'okIns' : 'tModal').focus();
    mandarLead(datos, 0);
  }
  /* Sin cookies (con varias cuentas de Google abiertas el registro se perdía). Reintenta 2 veces; el CRM no duplica un celular recién registrado. */
  function mandarLead(datos, intento) {
    (EN_PRUEBA ? Promise.resolve(console.log('PRUEBA lead', JSON.stringify(datos))) : fetch(URL_BACKEND_LEADS + '?accion=registrarLead&datos=' + encodeURIComponent(JSON.stringify(datos)), { mode: 'no-cors', credentials: 'omit', keepalive: true })).catch(function() {
      if (intento < 2) return setTimeout(function() { mandarLead(datos, intento + 1); }, 3000 * (intento + 1));
      const av = nodo('avisoEnvio'); if (av) { av.textContent = 'Tu internet falló y tus datos no llegaron. Escríbenos por WhatsApp para atenderte.'; av.hidden = false; }
      window.addEventListener('online', function() { mandarLead(datos, 0); }, { once: true });
    });
  }
  function abrirInscripcion() { cerrarModal(); nodo('inscripcion').hidden = nodo('inscripcion').inert = false; document.documentElement.style.overflow = 'hidden'; nodo('cerrarIns').focus(); }
  function cerrarInscripcion() { nodo('inscripcion').hidden = nodo('inscripcion').inert = true; document.documentElement.style.overflow = ''; }
  nodo('cerrarIns').onclick = cerrarInscripcion;
  nodo('fondoModal').addEventListener('mousedown', function(e) { if (e.target === this) cerrarModal(); });
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') { if (!nodo('inscripcion').hidden) cerrarInscripcion(); else cerrarModal(); }
    if (e.key === 'Tab' && nodo('fondoModal').classList.contains('abierto')) {
      const f = document.querySelectorAll('.modal button,.modal input,.modal select,.modal textarea,.modal a'), p = f[0], u = f[f.length - 1];
      if (e.shiftKey && document.activeElement === p) { e.preventDefault(); u.focus(); }
      else if (!e.shiftKey && document.activeElement === u) { e.preventDefault(); p.focus(); }
    }
  });

  document.querySelectorAll('[data-sede]').forEach(function(b) { b.addEventListener('click', function() { setSede(b.dataset.sede); }); });
  pintarCursos();
  /* ===== OFERTA EN VIVO: fechas, horarios y modalidad desde OFERTA ACADEMICA del CRM =====
     Si no responde, la página sigue funcionando con los datos escritos arriba. Nunca se traen cupos.
     Duración y precio (12/11/2026): de las hojas INVERSION SUCRE / INVERSION POTOSI del CRM (nunca el precio promocional). */
  (function() {
    const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
    const VACIAS = ['EXPER', 'CURSO', 'CAPAC', 'PRESE', 'VIRTU', 'BASIC', 'ESTRA', 'METOD'];
    const limpio = function(s) { return String(s == null ? '' : s).replace(/[<>"'&`]/g, '').replace(/\s+/g, ' ').trim(); };
    const norm = function(s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase(); };
    const raices = function(s) {
      return norm(s).replace(/[^A-Z0-9 ]+/g, ' ').split(' ').filter(function(w) { return w.length >= 4; }).map(function(w) { return w.slice(0, 5); })
        .filter(function(w, i, a) { return VACIAS.indexOf(w) === -1 && a.indexOf(w) === i; });
    };
    function puntaje(a, b) {
      const ra = raices(a), rb = raices(b);
      if (!ra.length || !rb.length) return 0;
      const comunes = ra.filter(function(w) { return rb.indexOf(w) !== -1; }).length;
      const menor = Math.min(ra.length, rb.length);
      return comunes >= Math.min(2, menor) && comunes / menor >= 0.7 ? comunes / Math.max(ra.length, rb.length) + comunes / menor : 0;
    }
    function fechaLarga(ddmmaaaa) {
      const p = String(ddmmaaaa || '').split('/');
      return p.length === 3 ? (+p[0]) + ' de ' + MESES[+p[1] - 1] + ' de ' + p[2] : '';
    }
    function aplicar(sede, oferta) {
      const propios = CURSOS.filter(function(c) { return (c.sede || 'sucre') === sede; });
      oferta.forEach(function(o) { if (/VIRTUAL/i.test(o.curso)) o.grupos.forEach(function(g) { g.modalidad = 'VIRTUAL'; }); });
      propios.forEach(function(c) { c.inicio = ''; delete c.cupos; });
      const usados = [];
      oferta = oferta.filter(function(o) { return !RE_CARRERA.test(limpio(o.curso)); });
      oferta.forEach(function(o) {
        const grupo = o.grupos[0] || {};
        const nombre = limpio(o.curso);
        const horario = [limpio(grupo.dias), limpio(grupo.horario)].filter(Boolean).join(' · ');
        const modalidad = grupo.modalidad === 'VIRTUAL' ? 'Virtual' : 'Presencial';
        let mejor = null, nota = 0;
        propios.forEach(function(c) {
          if (usados.indexOf(c) !== -1) return;
          const sa = slugDe(c), sb = slugDe({ nombre: nombre }), n = sa || sb ? (sa === sb ? 1 : 0) : puntaje(c.nombre, nombre);
          if (n > nota) { nota = n; mejor = c; }
        });
        if (mejor) {
          usados.push(mejor); mejor.enOferta = true; mejor.grupos = o.grupos; mejor.contenido = o.contenido; if (slugDe(mejor)) mejor.nombre = nombre;
          mejor.inicio = fechaLarga(o.inicio);
          if (horario) mejor.horario = horario;
          if (grupo.duracion) mejor.duracion = limpio(grupo.duracion);
          mejor.modalidad = modalidad;
        } else {
          const nuevo = { grupos: o.grupos, contenido: o.contenido, sede: sede, cat: 'Cursos de este mes', marca: '', nombre: nombre, emoji: '🎓', modalidad: modalidad, duracion: limpio(grupo.duracion) || 'Consulta con tu asesor', horario: horario,
            precio: 'Inversión: consulta con tu asesor', inicio: fechaLarga(o.inicio), puntos: [modalidad + (horario ? ' · ' + horario : '')] };
          CURSOS.push(nuevo);
          if (CATEGORIAS.indexOf(nuevo.cat) === -1) CATEGORIAS.push(nuevo.cat);
        }
      });
    }
    /* ---- Duración y precio desde INVERSION SUCRE / POTOSI: misma regla que invPorOferta_ del CRM ---- */
    const COMUNES_INV = ['EXPERTO', 'BASICO', 'INTERMEDIO', 'AVANZADO', 'PRESENCIAL', 'VIRTUAL', 'CURSO', 'TECNICO', 'TECNICA', 'SUPERIOR', 'CARRERA', 'PARA', 'INTELIGENCIA', 'ARTIFICIAL', 'CON', 'DEL', 'LAS', 'LOS'];
    const clavesInv = function(s) { return norm(s).replace(/\([^)]*\)/g, ' ').split(/[^A-Z0-9]+/).filter(function(w) { return w.length >= 4 && COMUNES_INV.indexOf(w) === -1; }).map(function(w) { return w.slice(0, 6); }).filter(function(w, i, a) { return a.indexOf(w) === i; }); };
    const baseInv = function(s) { return norm(s).replace(/\s*\([^)]*\)/g, '').replace(/^(CARRERA TECNICA EN|TECNICO SUPERIOR EN) /, '').replace(/\s+/g, ' ').trim(); };
    const PUBLICOS = ['NINOS', 'ADOLESCENTES', 'ESTUDIANTIL', 'PROFESIONAL', 'MAYORES'];   // si los dos nombres dicen para quién es y no coincide, son cursos distintos
    const publico = function(s) { return norm(s).split(/[^A-Z0-9]+/).filter(function(w) { return PUBLICOS.indexOf(w) !== -1; }).sort().join(' '); };
    function filasDe(filas, nombre) {
      const x = clavesInv(nombre), px = publico(nombre);
      if (!x.length) return [];
      let mejor = 0, base = '';
      filas.forEach(function(f) {
        const k = clavesInv(f.programa), n = x.filter(function(w) { return k.indexOf(w) !== -1; }).length, pk = publico(f.programa);
        const ok = (!px || !pk || px === pk) && ((n === x.length && n / k.length >= 0.5) || (n >= 3 && n / k.length >= 0.75));
        if (ok && n / k.length > mejor) { mejor = n / k.length; base = baseInv(f.programa); }
      });
      return base ? filas.filter(function(f) { return baseInv(f.programa) === base; }) : [];
    }
    function textoPrecio(f) {
      const p = [];
      if (f.mensual) p.push('Bs ' + f.mensual + '/mes' + (f.cuotas && f.cuotas !== '1' ? ' (' + f.cuotas + ' cuotas)' : ''));
      if (f.contado) p.push('Bs ' + f.contado + (f.mensual ? ' al contado' : ' pago único'));
      return p.join(' · ');
    }
    function aplicarInversion(sede, filas) {
      filas = filas.filter(function(f) { return !/carrera/i.test(f.tipo); });
      if (!filas.length) return;
      CURSOS.filter(function(c) { return (c.sede || 'sucre') === sede; }).forEach(function(c) {
        const sl = slugDe(c), mias = sl ? filas.filter(function(x) { return slugDe({ nombre: x.programa }) === sl; }) : filasDe(filas.filter(function(x) { return !slugDe({ nombre: x.programa }); }), c.nombre);
        if (!mias.length) return;
        c.enInversion = true;
        const durs = mias.filter(function(f) { return f.duracion; }).map(function(f) { return limpio(f.duracion); }).filter(function(d, i, a) { return a.indexOf(d) === i; });
        if (durs.length) c.duracion = durs.join(' o ');
        const textos = mias.map(textoPrecio).filter(function(t, i, a) { return t && a.indexOf(t) === i; });
        if (!textos.length) return;
        const paren = function(f) { const m = String(f.programa).match(/\(([^)]*)\)/); return limpio(m ? m[1] : ''); };
        const distintas = function(fn) { const v = mias.map(fn); return v.every(function(x, i) { return x && v.indexOf(x) === i; }); };
        const etiqueta = distintas(function(f) { return f.modalidad; }) ? function(f) { return limpio(f.modalidad); } : distintas(paren) ? paren : distintas(function(f) { return f.duracion; }) ? function(f) { return limpio(f.duracion); } : null;
        const precio = textos.length === 1 ? textos[0] : mias.map(function(f) { return (etiqueta ? etiqueta(f) + ': ' : '') + textoPrecio(f); }).join(' | ');
        const insc = mias.map(function(f) { return f.inscripcion; }).filter(Boolean)[0];   // 15/11/2026: inscripción de la columna P de INVERSION
        const matricula = insc ? 'Inscripción Bs ' + limpio(insc) : (String(c.precio || '').match(/^Inscripción Bs [\d.]+/) || [''])[0];
        c.precio = (matricula ? matricula + ' · ' : '') + limpio(precio);
        // 15/11/2026: precio regular (ancla) de INVERSION para tacharlo; Sofía lee c.precio con la promoción explicada.
        const etq = mias.length > 1 && etiqueta ? function(f) { return etiqueta(f); } : function() { return ''; };
        // 15/12/2026: cada plan (2, 4 o 6 meses) con su propia inscripción y su propio precio regular
        c.planes = mias.map(function(f) { return { etq: etq(f), duracion: limpio(f.duracion || ''), curso: /curso/i.test(f.tipo), insc: f.inscripcion, mensual: f.mensual, cuotas: f.cuotas, contado: f.contado, regMensual: f.regMensual, regContado: f.regContado }; }).filter(function(p) { return p.mensual || p.contado; });
        c.ancla = limpio(c.planes.filter(function(p) { return p.regMensual || p.regContado; }).map(function(p) { return (p.etq ? p.etq + ': ' : '') + [p.insc && 'Inscripción Bs ' + p.insc, p.regMensual && 'Bs ' + p.regMensual + '/mes', p.regContado && 'Bs ' + p.regContado + (p.mensual ? ' al contado' : ' pago único')].filter(Boolean).join(' · '); }).filter(function(t, i, a) { return a.indexOf(t) === i; }).join(' | '));
        if (c.ancla && /^Inscripción Bs [\d.]+/.test(c.precio)) {   // promoción: inscripción gratis (el monto de la planilla queda como regular)
          c.precio = c.precio.replace(/^Inscripción Bs [\d.]+/, 'Inscripción GRATIS 🎁');
        }
        c.precioBase = c.precio;
        if (c.ancla) c.precio = c.precioBase + ' — precio promocional por 2 días desde tu consulta (precio regular: ' + c.ancla + ')';
      });
    }
    function pedir(sede) {
      return pedirCatalogo('&sede=' + sede.toUpperCase()).then(function(r) { if (r && r.ok && ((r.cursos && r.cursos.length) || (r.inversion && r.inversion.length))) return r; throw new Error('sin datos'); });
    }
    ['sucre', 'potosi'].forEach(function(sede) {
      pedir(sede).then(function(r) { if (r.cursos && r.cursos.length) aplicar(sede, r.cursos); aplicarInversion(sede, r.inversion || []); OFERTA_CARGADA[sede] = true; pintarCursos(); pintarFranjaProximos(); }).catch(function(e) { OFERTA_FALLO[sede] = true; pintarCursos(); console.log('Oferta ' + sede + ': ' + e.message); });
    });
  })();

  // Sofía: mismos colores que la landing de carreras.
  window.CCA_AVATAR = { mejorarPagina: false, tinta: '#004C8C', tinta2: '#1D2150', sello: '#FFCF00', abajo: 24, abajoMovil: 88, segundosInvitacion: innerWidth < 700 ? 25 : 10, imgPromoWA: '', imgQR: 'carreras/img/qr-pago.webp', imgQRPotosi: 'carreras-potosi/img/qr-pago.jpeg' };   // cada sede cobra en su propia cuenta BISA (31/12/2026)
  if (EN_PRUEBA) window.CCA_AVATAR.urlVisitas = '';
  // WhatsApp del equipo (hoja USUARIOS, columna E) para Sofía; los que faltan van a su coordinador(a).
  window.CCA_CELULARES = { RSCF: '60309159', MMC: '75621208', MRP: '64372138', ASA: '68435255', VMMG: '60475971', LGN: '62463723', RBO: '62963767', ANZT: '65487106', ADMH: '60462663', MMC2: '75433448', DIPS: '69390687', DLSM: '63419511', PHC: '69901740', NPFT: '78663145', MO: '69594555', NAV: '75599527', MTPC: '75141130', JDDNB: '62540073', JVI: '74450058', EQ: '69665071', JJGN: '62378299', JLCM: '73890864', JCT: '75733585', EHA: '72362595', ARV: '72417779', JSMP: '77114181' };
