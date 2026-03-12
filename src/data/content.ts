export const content = {
  seo: {
    siteUrl: 'https://viajescordoba.com.ar',
    defaultTitle: 'Viajes Cordoba',
    home: {
      title: 'Viajes Cordoba - Circuitos y turismo en las Sierras de Cordoba',
      description:
        'Agencia de viajes y circuitos en Carlos Paz, Cordoba. Organizamos recorridos con criterio por las Sierras, Traslasierra, Punilla y mas. Consulta sin compromiso.',
    },
    catalog: {
      title: 'Circuitos en las Sierras de Cordoba - Viajes Cordoba',
      description:
        '6 circuitos con recorrido real por Traslasierra, Punilla, Alta Gracia y Cordoba Capital. Organizados desde Carlos Paz. Consulta sin compromiso.',
    },
  },
  brand: {
    name: 'Viajes Cordoba',
    tagline: 'Circuitos con criterio. Sin apuro.',
    synttekLine: 'Queres una landing como esta para tu negocio? -> synttek.com.ar',
    whatsappUrl:
      'https://wa.me/54351XXXXXXX?text=Hola%2C+quisiera+consultar+sobre+un+circuito',
    instagramUrl: 'https://instagram.com/viajescordoba',
    email: 'hola@viajescordoba.com.ar',
    phone: '+54 351 XXX-XXXX',
    location: 'Carlos Paz, Cordoba, Argentina',
    schedule: 'Lun a Vie - 9 a 18hs - Sab 9 a 13hs',
  },
  nav: {
    links: [
      { label: 'Circuitos', href: '/circuitos' },
      { label: 'Nosotros', href: '/#nosotros' },
      { label: 'Como funciona', href: '/#proceso' },
      { label: 'Testimonios', href: '/#testimonios' },
      { label: 'Contacto', href: '/#contacto' },
    ],
    cta: 'Consultar',
  },
  hero: {
    label: 'VIAJES CORDOBA · CARLOS PAZ',
    titleLines: ['Cordoba tiene', 'lugares que', 'todavia no sabes.'],
    subtitle: 'Circuitos disenados para quienes viajan con criterio. No con apuro.',
    intro:
      'Hay una diferencia entre conocer un lugar y haberlo vivido. Viajes Cordoba existe para lo segundo.',
    ctaPrimary: 'Ver circuitos',
    ctaSecondary: 'Habla con nosotros',
    scrollCue: 'Descubri mas',
    badge: 'Est. 2018 · Carlos Paz, Cordoba',
    image: {
      title: 'Placeholder hero',
      caption: 'Visual temporal para la portada principal.',
      alt: 'Placeholder editorial para la imagen principal de sierras cordobesas en horario diurno.',
      tone: 'hero' as const,
    },
  },
  manifiesto: {
    sectionNumber: '01',
    label: '- QUIENES SOMOS',
    titleLines: ['No vendemos viajes.', 'Organizamos el tiempo', 'que no queres desperdiciar.'],
    subtitle:
      'Somos de aca. Conocemos cada ruta, cada temporada, cada parada que vale la pena.',
    paragraphs: [
      'La mayoria de los viajes se planifican igual: un buscador, un precio, una promesa. Despues viene la realidad.',
      'Viajes Cordoba nacio de otra logica. Un viaje bien hecho no se improvisa ni se vende a gritos. Se construye con conocimiento de cada camino, cada clima y cada lugar que todavia no aparecio en ningun algoritmo. Conocemos la provincia como se conoce algo que se quiere de verdad: con tiempo, con detalle y con respeto.',
    ],
    stats: [
      { value: 6, prefix: '+', suffix: '', label: 'anos organizando circuitos en Cordoba' },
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
        description: 'Cada parada tiene un motivo. Nada esta porque si.',
      },
      {
        title: 'Atencion antes, durante y despues',
        description: 'El viaje no empieza cuando subis al auto. Empieza cuando nos consultas.',
      },
      {
        title: 'Precios que se explican solos',
        description: 'Sin letras chicas ni sorpresas al final.',
      },
      {
        title: 'Conocimiento local, no folletos',
        description: 'Sabemos que esta abierto, que vale la pena y que conviene evitar.',
      },
    ],
    quote: '"Viajar bien no es caro. Es dificil de improvisar."',
    cta: 'Conoce nuestro metodo',
    closing:
      'Hay un tipo de viajero que ya no cree en las promesas de las agencias. Que aprendio a desconfiar de las fotos perfectas y los "todo incluido" que incluyen todo menos lo importante. Para ese viajero existe Viajes Cordoba. No prometemos lo extraordinario. Prometemos lo preciso.',
    image: {
      title: 'Placeholder manifiesto',
      caption: 'Espacio reservado para paisaje serrano con presencia humana.',
      alt: 'Placeholder para imagen lateral de manifiesto con paisaje serrano y figura humana.',
      tone: 'earth' as const,
    },
  },
  circuitos: {
    sectionNumber: '02',
    label: '- CIRCUITOS',
    titleLines: ['Cada circuito es una', 'decision que no vas', 'a lamentar.'],
    subtitle: 'Disenados para distintos ritmos. Todos con el mismo criterio.',
    intro:
      'No hacemos paquetes genericos. Hacemos recorridos que funcionan porque los entendemos: el tiempo real que llevan, lo que cansa y lo que sorprende, cuando ir y cuando no.',
    quote: '"El mejor circuito no es el mas largo. Es el que volves a querer hacer."',
    primaryCta: 'Ver todos los circuitos',
    secondaryCta: 'Arma el tuyo',
  },
  catalogo: {
    label: '- CIRCUITOS · VIAJES CORDOBA',
    titleLines: ['Seis maneras', 'de entender', 'la provincia.'],
    subtitle: 'Circuitos con recorrido real. Ninguno esta porque si.',
    intro:
      '480 km2 de sierras. Veinte anos de historia local. Seis circuitos que salieron de conocer el territorio de primera mano.',
    stats: [
      { value: 6, suffix: '', label: 'circuitos disponibles' },
      { value: 300, suffix: '', label: 'dias de sol al ano en las sierras' },
      { value: 2790, suffix: 'm', label: 'altura maxima del Cerro Champaqui' },
      { value: 0, suffix: '', label: 'relleno en el itinerario' },
    ],
    filtersEmpty:
      'Por ahora no tenemos circuitos en esa categoria. Pero podemos disenar uno para vos.',
    filtersCta: 'Consultar circuito a medida',
    ctaBanner: {
      label: '- NINGUNO CIERRA EXACTAMENTE?',
      titleLines: ['Lo armamos', 'para vos.'],
      text: 'No es un paquete. Es una conversacion. Contanos que queres vivir y te proponemos el recorrido.',
      cta: 'Consultar circuito a medida',
    },
  },
  detalleCircuito: {
    introLabel: '- SOBRE ESTE CIRCUITO',
    destacadosTitleLines: ['Que hace unico', 'este circuito.'],
    galeriaLabel: '- POSTALES DEL RECORRIDO',
    galeriaTitleLines: ['Lo que aparece', 'cuando el camino', 'esta bien elegido.'],
    itinerarioLabel: '- ITINERARIO',
    itinerarioTitleLines: ['El recorrido,', 'dia por dia.'],
    itinerarioSubtitle: 'Sin relleno. Cada parada tiene un motivo.',
    incluyeLabel: '- LO CONCRETO',
    incluyeTitle: 'Que incluye el precio',
    noIncluyeTitle: 'Que no incluye',
    incluyeFootnote: 'Si queres que incluya algo mas, lo conversamos.',
    testimoniosLabel: '- EXPERIENCIAS REALES',
    testimoniosTitleLines: ['Este circuito tambien', 'se entiende por', 'como vuelve la gente.'],
    ctaLabel: '- CONSULTA DIRECTA',
    ctaTitleLines: ['Este es', 'tu circuito?'],
    ctaSubtitle: 'Consultanos sin compromiso. Respondemos en menos de 24 horas.',
    suggestedTitle: 'Tambien podria interesarte',
    missingTitle: 'Este circuito no existe (todavia).',
    missingSubtitle: 'Pero si tenes una idea, lo armamos juntos.',
    missingPrimaryCta: 'Ver los que si existen',
    missingSecondaryCta: 'Consultar circuito a medida',
  },
  proceso: {
    sectionNumber: '03',
    label: '- COMO FUNCIONA',
    titleLines: ['Asi funciona', 'trabajar con nosotros.', 'Sin complicaciones.'],
    subtitle: 'Cuatro pasos. Ninguna letra chica. Todo claro desde el principio.',
    intro:
      'Organizar un viaje no deberia ser una tarea. Deberia ser el primer momento en que empezas a disfrutarlo. Por eso nuestro proceso es simple, directo y sin sorpresas.',
    steps: [
      {
        number: '01',
        title: 'Consulta sin compromiso',
        description:
          'Contanos que tenes en mente: fechas, cuantas personas, que tipo de viaje buscas. No hace falta que tengas todo claro. Para eso estamos.',
      },
      {
        number: '02',
        title: 'Te armamos una propuesta real',
        description:
          'En 48 horas tenes un itinerario detallado, con precios reales, opciones de alojamiento y todo lo que necesitas saber para decidir.',
      },
      {
        number: '03',
        title: 'Lo ajustamos juntos',
        description:
          'Si algo no cierra, lo cambiamos. El circuito es tuyo. Nosotros solo traemos el conocimiento del territorio.',
      },
      {
        number: '04',
        title: 'Viajas. Nosotros estamos.',
        description:
          'Durante todo el viaje tenes contacto directo con nosotros. No un call center. Una persona que conoce tu itinerario de memoria.',
      },
    ],
    guarantee:
      'Si algo no sale como lo planificamos por causas que dependen de nosotros, lo resolvemos o te devolvemos lo que corresponde. Asi de simple.',
    quote: '"Un buen viaje se nota en que no tuviste que improvisar nada."',
    cta: 'Empeza tu consulta',
  },
  testimonios: {
    sectionNumber: '04',
    label: '- LO QUE DICEN',
    titleLines: ['No lo decimos nosotros.', 'Lo dicen quienes', 'ya viajaron.'],
    subtitle:
      'Sin testimonios fabricados. Sin cinco estrellas obligatorias. Solo lo que la gente escribe cuando vuelve.',
    metrics: [
      { value: '4.9 / 5', label: 'Calificacion promedio' },
      { value: '840+', label: 'Viajeros satisfechos' },
      { value: '6 anos', label: 'Organizando circuitos' },
      { value: '0', label: 'Viajes que no cumplieron lo prometido' },
    ],
    quote:
      '"La mejor agencia es la que no recordas haber necesitado, porque todo funciono."',
    cta: 'Quiero vivir esto',
  },
  contacto: {
    sectionNumber: '05',
    label: '- HABLEMOS',
    titleLines: ['Tu proximo viaje', 'empieza con', 'una pregunta.'],
    subtitle:
      'No necesitas tener todo claro para consultarnos. Solo el deseo de ir a algun lado.',
    intro:
      'Respondemos en menos de 24 horas. Sin formularios interminables. Sin bots. Con una persona real que ya conoce las rutas de las que vas a hablar.',
    closing:
      'Cada consulta que llega aca es atendida por alguien que conoce el territorio del que va a hablar. No hay scripts ni respuestas automaticas. Hay conocimiento real y disposicion genuina.',
    detail:
      'Si ya tenes un destino en mente, genial. Si no tenes ni idea de adonde ir pero sabes que necesitas salir, mejor todavia: esos son los viajes que mas nos gustan organizar.',
    formOptions: ['Proximo mes', 'En 2-3 meses', 'Mas adelante', 'No se todavia'],
    quote: '"No hace falta saber adonde. Solo hace falta querer ir."',
    closingEditorial:
      'Detras de cada viaje hay una decision. No la de comprar un paquete, sino la de elegir como queres usar tu tiempo libre. Viajes Cordoba existe para que esa decision sea buena. Para que cuando estes en el medio de las sierras, o caminando por un pueblo que no aparece en ningun ranking, sepas que alguien penso ese momento con cuidado. Eso es lo que hacemos. Y lo vamos a seguir haciendo, una consulta a la vez.',
    submit: 'Envia tu consulta',
    whatsappCta: 'Consulta por WhatsApp',
  },
  footer: {
    agency: ['Quienes somos', 'Como funciona', 'Testimonios', 'Preguntas frecuentes'],
    copyright: '© 2024 Viajes Cordoba · Todos los derechos reservados',
    credit: 'Desarrollado por Synttek - Agencia de desarrollo web · Carlos Paz, Cordoba',
  },
} as const
