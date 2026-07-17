import { PillarInfo, ServiceCategory, PackageItem, BlockageArea } from './types';

export const P_SIGNIFICADO_GENERAL = 
  "El instante sagrado y sin tiempo en el que se eliminan los bloqueos del pasado, alineando la energía y la materia para dar un salto inmediato hacia la armonía, la abundancia y la perfección divina.";

export const P_SIGNIFICADO_SUB = 
  "El nombre 'Kairos Quantum' es una combinación sumamente poderosa y con un profundo significado místico, estratégico y energético. Traducido desde el enfoque de tus tres metodologías, representa el momento perfecto y sin tiempo para manifestar el orden y la perfección absoluta.";

export const PILLARS_DATA: PillarInfo[] = [
  {
    id: 'kabbalah',
    title: 'La Kabbalah (Cábala)',
    subtitle: 'El Tiempo Divino y la Vasija Perfecta',
    badge: 'Misticismo & Sincronía',
    concept1: 'El Tiempo del Milagro',
    concept1Desc: 'A diferencia de Chronos (el reloj lineal limitante), Kairos es el instante exacto de la Luz Infinita (Ofr Ein Sof) donde el mundo físico se conecta con mundos superiores para manifestar bendiciones.',
    concept2: 'La Apertura de la Vasija',
    concept2Desc: 'Representa que la vasija receptora (persona o empresa) está limpia de bloqueos ancestrales o vidas pasadas (Tikún) para recibir la abundancia espiritual preexistente.',
    icon3D: 'from-amber-400 via-yellow-600 to-amber-800'
  },
  {
    id: 'yuen',
    title: 'Método Yuen',
    subtitle: 'Neutralidad y Vacío Instantáneo',
    badge: 'Física Cuántica & Shaolin',
    concept1: 'Resultados a la Velocidad de la Luz',
    concept1Desc: 'Corrección inmediata de debilidades corporales, emocionales o financieras al entrar en el estado de vacío absoluto y perfecta neutralidad cuántica.',
    concept2: 'Borrado sin Tiempo',
    concept2Desc: 'Operar desde el "no-tiempo y no-espacio", donde el pasado no debilita ni el futuro preocupa. El punto cero donde se borran bloqueos en menos de un segundo.',
    icon3D: 'from-blue-500 via-indigo-600 to-[#1a1c4b]'
  },
  {
    id: 'quantum',
    title: 'Armonía Cuántica',
    subtitle: 'El Salto Cuántico Coherente',
    badge: 'Física Cuántica Aplicada',
    concept1: 'El Salto Cuántico',
    concept1Desc: 'Movimiento inmediato de un estado de consciencia limitante a una frecuencia de armonía y abundancia divina sin pasar por transiciones lentas o dolorosas.',
    concept2: 'Coherencia de Frecuencia',
    concept2Desc: 'Sincronización perfecta entre mente, corazón y campo electromagnético, ordenando el caos natural en resonancia vibratoria de forma natural.',
    icon3D: 'from-teal-400 via-[#d0ad73] to-slate-900'
  }
];

export const HISTORY_DATA = {
  title: 'El Nacimiento de Kairos Quantum',
  subtitle: 'El instante que lo cambia todo',
  paragraph1: '¿Alguna vez has sentido que, a pesar de dar tu máximo esfuerzo, de planificar cada estrategia y de trabajar sin descanso, hay una barrera invisible que frena tu crecimiento o el de tu negocio?',
  paragraph2: 'Durante mucho tiempo, nos han enseñado que el éxito es una línea recta que requiere tiempo cronológico, esfuerzo agotador y procesos lentos. Nos convertimos en esclavos del reloj, esperando que el futuro traiga las soluciones que hoy no encontramos. Pero las leyes del universo, de la energía y de la mente humana funcionan bajo otra lógica.',
  paragraph3: 'Kairos Quantum nació al comprender que la verdadera transformación no toma años; toma un instante. Nació de la unión de tres pilares fundamentales: la sabiduría milenaria de la Kabbalah, la precisión quirúrgica del Método Yuen y el orden perfecto de la Armonía Cuántica.',
  paragraph4: 'Kairos es el tiempo sagrado. No es el tiempo del reloj que nos limita, sino el momento perfecto donde la Luz y la oportunidad se encuentran. Quantum es el plano donde no existen las distancias ni el pasado, el lugar donde un bloqueo se puede borrar a la velocidad de la luz para dar un salto inmediato hacia una nueva realidad.',
  paragraph5: 'No somos una consultoría tradicional. Somos el punto de quiebre donde el caos operativo, los bloqueos financieros y las tensiones personales se neutralizan para dar paso al orden divino y la expansión. No tienes que esperar una vida entera para ver resultados. Tu momento es ahora.',
  tagline: 'Bienvenido a la velocidad de la neutralidad. Bienvenido a Kairos Quantum.'
};

export const SERVICES_DATA: ServiceCategory[] = [
  {
    title: 'Servicios Personales',
    subtitle: 'Bienestar y Evolución Individual (B2C)',
    description: 'Nuestras herramientas resuelven bloqueos emocionales, limitantes de abundancia y reescriben los patrones de tu árbol de la vida.',
    badge: 'Evolución Personal',
    items: [
      {
        title: 'Consultoría de Bio-Programación y Método Yuen',
        description: 'Sesiones ultra-rápidas enfocadas en borrar traumas, fobias, dolores físicos y limitaciones financieras mediante la neutralidad cuántica absoluta.',
        iconName: 'Sparkles'
      },
      {
        title: 'Alineación Cuántica de Relaciones',
        description: 'Corrección profunda de dinámicas familiares, de pareja o ancestrales, eliminando karmas recurrentes y memorias de conflicto.',
        iconName: 'HeartHandshake'
      },
      {
        title: 'Análisis de Árbol de la Vida Personal (Kabbalah)',
        description: 'Consultoría personalizada basada en tu fecha de nacimiento para mapear tu TIKÚN (corrección álmica) y disolver los bloqueos del ego.',
        iconName: 'Compass'
      },
      {
        title: 'Remoción de Bloqueos de Abundancia',
        description: 'Limpieza cuántica profunda de memorias de escasez y votos de pobreza (heredados o propios) para activar tus canales de prosperidad.',
        iconName: 'Coins'
      },
      {
        title: 'Coaching Espiritual y Meditaciones Kabbalísticas',
        description: 'Aprende el escaneo sagrado del Zohar, letras hebreas y combinaciones de nombres divinos como potentes herramientas de auto-sanación.',
        iconName: 'Sun'
      }
    ]
  },
  {
    title: 'Servicios Empresariales',
    subtitle: 'Alineación y Optimización Corporativa (B2B)',
    description: 'Optimizamos la energía y el flujo de estructuras complejas, negocios y equipos de trabajo para asegurar su máximo rendimiento comercial.',
    badge: 'Éxito Corporativo',
    items: [
      {
        title: 'Diagnóstico Estructural y Energético de Empresas',
        description: 'Aplicación de Método Yuen para testear debilidades operativas (finanzas, marketing, socios o personal) y fortalecer energéticamente el negocio.',
        iconName: 'Activity'
      },
      {
        title: 'Limpieza Cuántica de Espacios Físicos',
        description: 'Saneamiento y remoción de energías densas estancadas en oficinas, locales o terrenos para reactivar de inmediato la armonía y las ventas.',
        iconName: 'Map'
      },
      {
        title: 'Consultoría en Selección de Personal Cuántica',
        description: 'Evaluación de compatibilidad vibratoria y neutralidad de candidatos clave para asegurar que se alineen al 100% con el propósito empresarial.',
        iconName: 'Users'
      },
      {
        title: 'Fortalecimiento de Flujo Financiero y Ventas',
        description: 'Disolución de bloqueos colectivos en el negocio que sabotean el cierre de contratos, la cobranza exitosa de deudas o la expansión de marca.',
        iconName: 'TrendingUp'
      },
      {
        title: 'Resolución de Conflictos de Socios (Geometría del Negocio)',
        description: 'Nivelación energética entre directivos y fundadores para erradicar luchas de ego, agendas ocultas y alinear visiones estratégicas.',
        iconName: 'GitMerge'
      }
    ]
  }
];

export const PACKAGES_DATA: PackageItem[] = [
  {
    title: 'Mentoría VIP "Tu Propósito Cósmico"',
    subtitle: 'Enfoque Personal Individualizado',
    priceType: '4 a 6 Semanas de Transformación',
    description: 'El programa definitivo de autodescubrimiento y liberación cuántica.',
    features: [
      'Mapa astrológico kabbalístico personalizado',
      'Identificación de tu Tikún (misión de corrección)',
      'Sesiones individuales semanales con el Método Yuen',
      'Borrado inmediato de bloqueos subconscientes de vidas pasadas',
      'Soporte directo de alineación vibratoria interdiaria'
    ],
    ctaText: 'Solicitar Mentoría VIP'
  },
  {
    title: 'Retainer Energético Mensual',
    subtitle: 'Enfoque Corporativo y Negocios',
    priceType: 'Suscripción de Alto Rendimiento',
    description: 'Soporte cuántico continuo para blindar tus decisiones estratégicas.',
    features: [
      'Testeos preventivos antes de lanzamientos y contratos',
      'Alineación de socios antes de asambleas clave',
      'Limpieza energética mensual de sedes principales',
      'Fortalecimiento de equipos de ventas y KPIs operativos',
      'Soporte cuántico de emergencia para crisis financieras'
    ],
    ctaText: 'Contratar Retainer Corporativo'
  },
  {
    title: 'Talleres "Consciencia de Riqueza"',
    subtitle: 'Formación Grupal & Eventos',
    priceType: 'Acceso a Masterclass en Vivo',
    description: 'Entrena tu mente y sintoniza tu frecuencia con las leyes de prosperidad.',
    features: [
      'Secretos kabbalísticos sobre la vasija de abundancia',
      'Técnicas de auto-reprogramación Método Yuen en vivo',
      'Meditación cuántica para el borrado colectivo de escasez',
      'Acceso a grabaciones y códigos cuánticos sagrados',
      'Comunidad internacional de manifestadores cuánticos'
    ],
    ctaText: 'Inscribirme al Taller'
  }
];

export const BLOCKAGES_PRESETS: BlockageArea[] = [
  {
    id: 'abundance',
    name: 'Finanzas y Flujo de Abundancia',
    category: 'personal',
    initialCoherence: 22,
    weakness: 'Votos ancestrales de pobreza ocultos y trauma colectivo de escasez familiar en la línea paterna.',
    alignmentMethod: 'Método Yuen - Borrado de Karma de Vidas Pasadas & Expansión de Vasija Kabbalística',
    steps: [
      'Conectando con la línea media energética y testeando debilidades...',
      'Borrando memorias de pérdidas financieras en vidas pasadas a 0 - infinito.',
      'Disolviendo votos subconscientes de castidad, sacrificio y limitación.',
      'Sincronizando el Anajnu (Sincronía de Alma) con Ofr Ein Sof (Luz Infinita).',
      'Fortaleciendo la vasija de recepción de abundancia al 100% con potencial infinito.'
    ]
  },
  {
    id: 'business_flow',
    name: 'Ventas y Trabas Comerciales',
    category: 'business',
    initialCoherence: 15,
    weakness: 'Desalineación geométrica del espacio comercial y debilidad energética en el canal de atracción de clientes.',
    alignmentMethod: 'Geometría del Negocio - Neutralidad Cuántica & Saneamiento Vibratorio de Espacio',
    steps: [
      'Sintonizando la energía de la empresa con el mercado actual...',
      'Borrando energías densas acumuladas en las esquinas físicas del establecimiento.',
      'Nivelando la energía entre socios y disolviendo agendas ocultas / egos.',
      'Neutralizando el miedo colectivo de los clientes a invertir.',
      'Activando el salto cuántico hacia la frecuencia de ventas fluidas y expansión.'
    ]
  },
  {
    id: 'relationships',
    name: 'Conflictos en Relaciones / Familiar',
    category: 'personal',
    initialCoherence: 35,
    weakness: 'Karmas no resueltos de ancestros (Tikún familiar) que gatillan disputas de orgullo.',
    alignmentMethod: 'Alineación Cuántica de Relaciones - Neutralidad Yuen & Resolución de Lazos del Tikún',
    steps: [
      'Identificando la fuente del conflicto en el árbol genealógico...',
      'Borrando resentimiento y dinámicas de sometimiento/resistencia.',
      'Neutralizando la influencia de los juicios de terceros y familiares políticos.',
      'Nivelando la energía de dar y recibir entre ambas partes.',
      'Estableciendo armonía perfecta y restableciendo el orden álmico original.'
    ]
  },
  {
    id: 'corporate_clashes',
    name: 'Luchas de Poder entre Socios / Directivos',
    category: 'business',
    initialCoherence: 28,
    weakness: 'Diferencia abismal en el nivel de neutralidad de los socios, causando choques energéticos de autoridad.',
    alignmentMethod: 'Nivelación Energética de Socios - Método Yuen & Geometría Organizacional',
    steps: [
      'Analizando la compatibilidad vibratoria de la junta directiva...',
      'Borrando karmas directos, indirectos y parcialmente indirectos entre socios.',
      'Nivelando la energía del socio fuerte con el socio débil para evitar fricción.',
      'Fortaleciendo el propósito y visión única de la empresa sobre las necesidades del ego.',
      'Estabilizando la línea media corporativa para la toma de decisiones asertivas al 100%.'
    ]
  },
  {
    id: 'purpose',
    name: 'Falta de Propósito / Bloqueo del Tikún',
    category: 'personal',
    initialCoherence: 40,
    weakness: 'Desconexión con la Voz Superior y excesiva identificación con el deseo egoísta de recibir para sí mismo.',
    alignmentMethod: 'Análisis de Árbol de la Vida - Apertura de la Luz Superior',
    steps: [
      'Activando el escaneo vibratorio del Tikún álmico...',
      'Borrando la resistencia a salir de la zona de confort material.',
      'Sincronizando los tres niveles del alma (Néfesh, Rúaj, Neshamá).',
      'Fortaleciendo la intuición cuántica para el reconocimiento del llamado superior.',
      'Alineando la materia y el espíritu en un salto inmediato de claridad cósmica.'
    ]
  }
];

export const CONTACT_INFO = {
  email: 'obaz420@gmail.com',
  phones: [
    { label: 'Soporte Cuántico', number: '0412 0266943' },
    { label: 'Consultas Corporativas', number: '0426 5728637' }
  ],
  location: 'Lechería, Venezuela',
  logoUrl: 'https://i.postimg.cc/t4Zr5yDp/LOGO-WEB-KAIROS.png'
};
