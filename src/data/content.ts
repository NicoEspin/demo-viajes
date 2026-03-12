export const content = {
  brand: {
    name: 'Viajes Córdoba',
    tagline: 'Circuitos con criterio. Sin apuro.',
    synttekLine: '¿Querés una landing como esta para tu negocio? → synttek.com.ar',
    whatsappUrl:
      'https://wa.me/54351XXXXXXX?text=Hola%2C+quisiera+consultar+sobre+un+circuito',
    instagramUrl: 'https://instagram.com/viajescordoba',
    email: 'hola@viajescordoba.com.ar',
    phone: '+54 351 XXX-XXXX',
    location: 'Carlos Paz, Córdoba, Argentina',
    schedule: 'Lun a Vie · 9 a 18hs · Sáb 9 a 13hs',
  },
  nav: {
    links: [
      { label: 'Circuitos', href: '#circuitos' },
      { label: 'Nosotros', href: '#nosotros' },
      { label: 'Cómo funciona', href: '#proceso' },
      { label: 'Testimonios', href: '#testimonios' },
      { label: 'Contacto', href: '#contacto' },
    ],
    cta: 'Consultar',
  },
  hero: {
    label: 'VIAJES CÓRDOBA · CARLOS PAZ',
    titleLines: ['Córdoba tiene', 'lugares que', 'todavía no sabés.'],
    subtitle: 'Circuitos diseñados para quienes viajan con criterio. No con apuro.',
    intro:
      'Hay una diferencia entre conocer un lugar y haberlo vivido. Viajes Córdoba existe para lo segundo.',
    ctaPrimary: 'Ver circuitos',
    ctaSecondary: 'Hablá con nosotros',
    scrollCue: 'Descubrí más',
    badge: 'Est. 2018 · Carlos Paz, Córdoba',
    image: {
      title: 'Placeholder hero',
      caption: 'Visual temporal para la portada principal.',
      alt: 'Placeholder editorial para la imagen principal de sierras cordobesas en horario diurno.',
      tone: 'hero' as const,
    },
  },
  manifiesto: {
    sectionNumber: '01',
    label: '— QUIÉNES SOMOS',
    titleLines: ['No vendemos viajes.', 'Organizamos el tiempo', 'que no querés desperdiciar.'],
    subtitle:
      'Somos de acá. Conocemos cada ruta, cada temporada, cada parada que vale la pena.',
    paragraphs: [
      'La mayoría de los viajes se planifican igual: un buscador, un precio, una promesa. Después viene la realidad.',
      'Viajes Córdoba nació de otra lógica. Un viaje bien hecho no se improvisa ni se vende a gritos. Se construye con conocimiento de cada camino, cada clima y cada lugar que todavía no apareció en ningún algoritmo. Conocemos la provincia como se conoce algo que se quiere de verdad: con tiempo, con detalle y con respeto.',
    ],
    stats: [
      { value: 6, prefix: '+', suffix: '', label: 'años organizando circuitos en Córdoba' },
      { value: 840, prefix: '+', suffix: '', label: 'viajeros que volvieron a consultarnos' },
      { value: 100, prefix: '', suffix: '%', label: 'de nuestras rutas recorridas por nosotros primero' },
    ],
    bullets: [
      {
        title: 'Circuitos con recorrido real',
        description: 'Cada ruta fue caminada por nosotros antes de ofrecerse.',
      },
      {
        title: 'Sin relleno en el itinerario',
        description: 'Cada parada tiene un motivo. Nada está porque sí.',
      },
      {
        title: 'Atención antes, durante y después',
        description: 'El viaje no empieza cuando subís al auto. Empieza cuando nos consultás.',
      },
      {
        title: 'Precios que se explican solos',
        description: 'Sin letras chicas ni sorpresas al final.',
      },
      {
        title: 'Conocimiento local, no folletos',
        description: 'Sabemos qué está abierto, qué vale la pena y qué conviene evitar.',
      },
    ],
    quote: '"Viajar bien no es caro. Es difícil de improvisar."',
    cta: 'Conocé nuestro método',
    closing:
      'Hay un tipo de viajero que ya no cree en las promesas de las agencias. Que aprendió a desconfiar de las fotos perfectas y los "todo incluido" que incluyen todo menos lo importante. Para ese viajero existe Viajes Córdoba. No prometemos lo extraordinario. Prometemos lo preciso.',
    image: {
      title: 'Placeholder manifiesto',
      caption: 'Espacio reservado para paisaje serrano con presencia humana.',
      alt: 'Placeholder para imagen lateral de manifiesto con paisaje serrano y figura humana.',
      tone: 'earth' as const,
    },
  },
  circuitos: {
    sectionNumber: '02',
    label: '— CIRCUITOS',
    titleLines: ['Cada circuito es una', 'decisión que no vas', 'a lamentar.'],
    subtitle: 'Diseñados para distintos ritmos. Todos con el mismo criterio.',
    intro:
      'No hacemos paquetes genéricos. Hacemos recorridos que funcionan porque los entendemos: el tiempo real que llevan, lo que cansa y lo que sorprende, cuándo ir y cuándo no.',
    cards: [
      {
        tag: 'Más elegido',
        tagVariant: 'featured' as const,
        featured: false,
        title: 'Camino de las Sierras',
        meta: '3 días · 2 noches · Tranquilo',
        description:
          'Desde Carlos Paz hacia Traslasierra. Pueblos, ríos y silencios que no se encuentran en temporada alta.',
        price: 'Desde $85.000 por persona',
        cta: 'Ver detalle',
        image: {
          title: 'Camino de las Sierras',
          caption: 'Placeholder editorial para ruta de montaña.',
          alt: 'Placeholder del circuito Camino de las Sierras.',
          tone: 'earth' as const,
        },
      },
      {
        tag: 'Ideal para parejas',
        tagVariant: 'default' as const,
        featured: false,
        title: 'Alta Gracia y la Historia',
        meta: '1 día · Cultural',
        description:
          'Un recorrido que conecta la arquitectura jesuítica con la infancia del Che Guevara. Menos turístico de lo que parece.',
        price: 'Desde $22.000 por persona',
        cta: 'Ver detalle',
        image: {
          title: 'Alta Gracia',
          caption: 'Placeholder editorial para arquitectura histórica.',
          alt: 'Placeholder del circuito Alta Gracia y la Historia.',
          tone: 'cielo' as const,
        },
      },
      {
        tag: 'Familiar',
        tagVariant: 'default' as const,
        featured: false,
        title: 'Punilla Norte',
        meta: '2 días · 1 noche · Activo',
        description:
          'Cosquín, La Falda, La Cumbre. El circuito más clásico, rediseñado para que tenga sentido.',
        price: 'Desde $48.000 por persona',
        cta: 'Ver detalle',
        image: {
          title: 'Punilla Norte',
          caption: 'Placeholder para lago, sierra y descanso familiar.',
          alt: 'Placeholder del circuito Punilla Norte.',
          tone: 'surface' as const,
        },
      },
      {
        tag: 'Para repetidores',
        tagVariant: 'default' as const,
        featured: false,
        title: 'Traslasierra Profundo',
        meta: '4 días · 3 noches · Aventura suave',
        description:
          'Mina Clavero, Nono, Los Hornillos. Para quienes ya conocen lo obvio y buscan algo distinto.',
        price: 'Desde $115.000 por persona',
        cta: 'Ver detalle',
        image: {
          title: 'Traslasierra Profundo',
          caption: 'Placeholder para valle profundo y ritmo lento.',
          alt: 'Placeholder del circuito Traslasierra Profundo.',
          tone: 'hero' as const,
        },
      },
      {
        tag: 'Patrimonio UNESCO',
        tagVariant: 'default' as const,
        featured: false,
        title: 'Córdoba Capital + Jesuitas',
        meta: '2 días · 1 noche · Cultural',
        description:
          'La ciudad, la manzana jesuítica y los pueblos alrededor. Un circuito para entender dónde estás parado.',
        price: 'Desde $52.000 por persona',
        cta: 'Ver detalle',
        image: {
          title: 'Córdoba Capital',
          caption: 'Placeholder para ciudad y patrimonio.',
          alt: 'Placeholder del circuito Córdoba Capital + Jesuitas.',
          tone: 'cielo' as const,
        },
      },
      {
        tag: 'El más nuestro',
        tagVariant: 'default' as const,
        title: 'Circuito a Medida',
        meta: 'Según tu tiempo · La que quieras',
        description:
          'Si ya tenés una idea, la terminamos juntos. Si no tenés ninguna, mejor: empezamos desde cero.',
        price: 'Precio: Consultá',
        cta: 'Armá el tuyo',
        featured: true,
        image: {
          title: 'Circuito a Medida',
          caption: 'Placeholder para mapa, brújula y planificación.',
          alt: 'Placeholder del circuito a medida.',
          tone: 'ink' as const,
        },
      },
    ],
    quote: '"El mejor circuito no es el más largo. Es el que volvés a querer hacer."',
    primaryCta: 'Ver todos los circuitos',
    secondaryCta: 'Armá el tuyo',
  },
  proceso: {
    sectionNumber: '03',
    label: '— CÓMO FUNCIONA',
    titleLines: ['Así funciona', 'trabajar con nosotros.', 'Sin complicaciones.'],
    subtitle: 'Cuatro pasos. Ninguna letra chica. Todo claro desde el principio.',
    intro:
      'Organizar un viaje no debería ser una tarea. Debería ser el primer momento en que empezás a disfrutarlo. Por eso nuestro proceso es simple, directo y sin sorpresas.',
    steps: [
      {
        number: '01',
        title: 'Consultá sin compromiso',
        description:
          'Contanos qué tenés en mente: fechas, cuántas personas, qué tipo de viaje buscás. No hace falta que tengas todo claro. Para eso estamos.',
      },
      {
        number: '02',
        title: 'Te armamos una propuesta real',
        description:
          'En 48 horas tenés un itinerario detallado, con precios reales, opciones de alojamiento y todo lo que necesitás saber para decidir.',
      },
      {
        number: '03',
        title: 'Lo ajustamos juntos',
        description:
          'Si algo no cierra, lo cambiamos. El circuito es tuyo. Nosotros solo traemos el conocimiento del territorio.',
      },
      {
        number: '04',
        title: 'Viajás. Nosotros estamos.',
        description:
          'Durante todo el viaje tenés contacto directo con nosotros. No un call center. Una persona que conoce tu itinerario de memoria.',
      },
    ],
    guarantee:
      'Si algo no sale como lo planificamos por causas que dependen de nosotros, lo resolvemos o te devolvemos lo que corresponde. Así de simple.',
    quote: '"Un buen viaje se nota en que no tuviste que improvisar nada."',
    cta: 'Empezá tu consulta',
  },
  testimonios: {
    sectionNumber: '04',
    label: '— LO QUE DICEN',
    titleLines: ['No lo decimos nosotros.', 'Lo dicen quienes', 'ya viajaron.'],
    subtitle:
      'Sin testimonios fabricados. Sin cinco estrellas obligatorias. Solo lo que la gente escribe cuando vuelve.',
    items: [
      {
        name: 'Mariana R.',
        city: 'Buenos Aires',
        quote:
          'Fui con mi marido a Traslasierra sin saber nada de la zona. Volví queriendo vivir ahí. El itinerario fue perfecto: ni demasiado, ni poco. Eso es difícil de lograr.',
      },
      {
        name: 'Familia Gutiérrez',
        city: 'Rosario',
        quote:
          'Viajamos con tres chicos de 6, 9 y 12 años. No es fácil planificar para esa combinación. Ellos lo lograron. Los nenes todavía hablan del viaje.',
      },
      {
        name: 'Lucas P.',
        city: 'Córdoba Capital',
        quote: 'Soy cordobés y no conocía la mitad de lo que me mostraron. Eso dice todo.',
      },
      {
        name: 'Valentina M.',
        city: 'Mendoza',
        quote:
          'Lo que más me gustó no fue el paisaje, sino que en ningún momento me sentí sola. Siempre había alguien disponible. Eso no lo encontré en ningún otro lado.',
      },
      {
        name: 'Pablo y Sofía',
        city: 'Santa Fe',
        quote:
          'Era nuestro viaje de aniversario. Pedimos algo especial y lo entendieron de inmediato. Sin preguntas de más, sin paquetes genéricos. Solo lo que queríamos.',
      },
    ],
    metrics: [
      { value: '4.9 / 5', label: 'Calificación promedio' },
      { value: '840+', label: 'Viajeros satisfechos' },
      { value: '6 años', label: 'Organizando circuitos' },
      { value: '0', label: 'Viajes que no cumplieron lo prometido' },
    ],
    quote:
      '"La mejor agencia es la que no recordás haber necesitado, porque todo funcionó."',
    cta: 'Quiero vivir esto',
  },
  contacto: {
    sectionNumber: '05',
    label: '— HABLEMOS',
    titleLines: ['Tu próximo viaje', 'empieza con', 'una pregunta.'],
    subtitle:
      'No necesitás tener todo claro para consultarnos. Solo el deseo de ir a algún lado.',
    intro:
      'Respondemos en menos de 24 horas. Sin formularios interminables. Sin bots. Con una persona real que ya conoce las rutas de las que vas a hablar.',
    closing:
      'Cada consulta que llega acá es atendida por alguien que conoce el territorio del que va a hablar. No hay scripts ni respuestas automáticas. Hay conocimiento real y disposición genuina.',
    detail:
      'Si ya tenés un destino en mente, genial. Si no tenés ni idea de adónde ir pero sabés que necesitás salir, mejor todavía: esos son los viajes que más nos gustan organizar.',
    formOptions: ['Próximo mes', 'En 2-3 meses', 'Más adelante', 'No sé todavía'],
    quote: '"No hace falta saber adónde. Solo hace falta querer ir."',
    closingEditorial:
      'Detrás de cada viaje hay una decisión. No la de comprar un paquete, sino la de elegir cómo querés usar tu tiempo libre. Viajes Córdoba existe para que esa decisión sea buena. Para que cuando estés en el medio de las sierras, o caminando por un pueblo que no aparece en ningún ranking, sepas que alguien pensó ese momento con cuidado. Eso es lo que hacemos. Y lo vamos a seguir haciendo, una consulta a la vez.',
    submit: 'Enviá tu consulta',
    whatsappCta: 'Consultá por WhatsApp',
  },
  footer: {
    circuits: [
      'Camino de las Sierras',
      'Traslasierra Profundo',
      'Alta Gracia',
      'Punilla Norte',
      'Circuito a Medida',
    ],
    agency: ['Quiénes somos', 'Cómo funciona', 'Testimonios', 'Preguntas frecuentes'],
    copyright: '© 2024 Viajes Córdoba · Todos los derechos reservados',
    credit: 'Desarrollado por Synttek — Agencia de desarrollo web · Carlos Paz, Córdoba',
  },
} as const
