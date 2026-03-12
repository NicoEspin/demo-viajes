export type DificultadType = 'Tranquilo' | 'Activo' | 'Aventura suave' | 'Cultural' | 'A medida'
export type PublicoType = 'Parejas' | 'Familias' | 'Solos' | 'Grupos' | 'Repetidores' | 'Todos'

export interface PuntoItinerario {
  tiempo: string
  lugar: string
  descripcion: string
  tipo: 'visita' | 'comida' | 'alojamiento' | 'traslado' | 'actividad'
}

export interface DiaItinerario {
  dia: number
  titulo: string
  descripcion: string
  puntos: PuntoItinerario[]
  alojamiento?: string
  imagen?: string
}

export interface Circuito {
  id: string
  nombre: string
  tagline: string
  descripcion: string
  descripcionCorta: string
  duracion: string
  duracionDias: number
  dificultad: DificultadType
  publico: PublicoType[]
  precio: number
  precioTexto: string
  precioConsultar: boolean
  tag: string
  tagVariant: 'featured' | 'default'
  imagenHero: string
  imagenCard: string
  imagenes: string[]
  region: string
  partida: string
  destacados: string[]
  incluye: string[]
  noIncluye: string[]
  itinerario: DiaItinerario[]
  mejorEpoca: string
  altitudMax?: string
  distanciaKm?: number
  testimonioIds?: string[]
}

export interface Testimonio {
  id: string
  name: string
  city: string
  quote: string
  circuitoIds: string[]
}

export const testimonios: Testimonio[] = [
  {
    id: 't1',
    name: 'Mariana R.',
    city: 'Buenos Aires',
    quote:
      'Fui con mi marido a Traslasierra sin saber nada de la zona. Volvi queriendo vivir ahi. El itinerario fue perfecto: ni demasiado, ni poco. Eso es dificil de lograr.',
    circuitoIds: ['camino-sierras', 'traslasierra-profundo'],
  },
  {
    id: 't2',
    name: 'Familia Gutierrez',
    city: 'Rosario',
    quote:
      'Viajamos con tres chicos de 6, 9 y 12 anos. No es facil planificar para esa combinacion. Ellos lo lograron. Los nenes todavia hablan del viaje.',
    circuitoIds: ['punilla-norte'],
  },
  {
    id: 't3',
    name: 'Lucas P.',
    city: 'Cordoba Capital',
    quote: 'Soy cordobes y no conocia la mitad de lo que me mostraron. Eso dice todo.',
    circuitoIds: ['traslasierra-profundo', 'cordoba-capital-jesuitas'],
  },
  {
    id: 't4',
    name: 'Valentina M.',
    city: 'Mendoza',
    quote:
      'Lo que mas me gusto no fue el paisaje, sino que en ningun momento me senti sola. Siempre habia alguien disponible. Eso no lo encontre en ningun otro lado.',
    circuitoIds: ['camino-sierras'],
  },
  {
    id: 't5',
    name: 'Pablo y Sofia',
    city: 'Santa Fe',
    quote:
      'Era nuestro viaje de aniversario. Pedimos algo especial y lo entendieron de inmediato. Sin preguntas de mas, sin paquetes genericos. Solo lo que queriamos.',
    circuitoIds: ['alta-gracia-historia', 'circuito-medida'],
  },
]

export const circuitos: Circuito[] = [
  {
    id: 'camino-sierras',
    nombre: 'Camino de las Sierras',
    tagline: 'La ruta que conecta dos mundos: Punilla y Traslasierra por las Altas Cumbres.',
    descripcion:
      'La Ruta Provincial 34, conocida como el Camino de las Altas Cumbres, es una de las ocho rutas escenicas declaradas por la provincia de Cordoba. Con unos 100 kilometros de extension, atraviesa la Pampa de Achala -una meseta de granito a casi 2.000 metros sobre el nivel del mar- y desciende hacia el Valle de Traslasierra por un camino de cornisa que cambia el paisaje con cada curva. Este circuito lo pensamos para quienes quieren entender la escala real de las sierras: no desde una foto, sino desde adentro.',
    descripcionCorta:
      'Desde Carlos Paz hacia Traslasierra por las Altas Cumbres. Pueblos, rios y silencios que no se encuentran en temporada alta.',
    duracion: '3 dias · 2 noches',
    duracionDias: 3,
    dificultad: 'Tranquilo',
    publico: ['Parejas', 'Solos', 'Grupos'],
    precio: 85000,
    precioTexto: 'Desde $85.000 por persona',
    precioConsultar: false,
    tag: 'Mas elegido',
    tagVariant: 'featured',
    imagenHero: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1920&q=85',
    imagenCard: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80',
    imagenes: [
      'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1200&q=80',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80',
      'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1200&q=80',
    ],
    region: 'Punilla / Traslasierra',
    partida: 'Villa Carlos Paz',
    destacados: [
      'Cruce completo de la Pampa de Achala a 1.979 msnm',
      'Avistaje de condores en el Parque Nacional Quebrada del Condorito',
      'Cinco puentes colgantes historicos de 1918 sobre arroyos de montana',
      'Descenso por el camino de cornisa hacia Mina Clavero con vistas unicas',
      'Pueblos de artesanos nativos en el Camino de los Artesanos (18 km)',
    ],
    incluye: [
      'Traslados en vehiculo 4x4 con guia local certificado',
      '2 noches de alojamiento en hosteria boutique en Mina Clavero',
      'Desayunos incluidos',
      'Paradas en miradores y senderos cortos (hasta 3 km)',
      'Entrada al Parque Nacional Quebrada del Condorito',
      'Agua y snacks de montana durante los traslados',
    ],
    noIncluye: [
      'Almuerzos y cenas',
      'Gastos personales',
      'Actividades opcionales: cabalgatas, kayak en rio Mina Clavero',
    ],
    mejorEpoca: 'Primavera (sep-nov) y otono (mar-may). En invierno puede haber nieve en las cumbres.',
    altitudMax: '1.979 msnm (Pampa de Achala)',
    distanciaKm: 280,
    itinerario: [
      {
        dia: 1,
        titulo: 'Carlos Paz -> Pampa de Achala -> Condorito',
        descripcion:
          'Salida temprana para aprovechar la luz de la manana en el ascenso. El camino empieza serpenteante entre piedras y vegetacion baja. A medida que se gana altura, el paisaje se vuelve austero y enorme.',
        puntos: [
          { tiempo: '08:00', lugar: 'Villa Carlos Paz', descripcion: 'Salida. Desayuno en la ruta.', tipo: 'traslado' },
          {
            tiempo: '10:30',
            lugar: 'Camino de las Altas Cumbres (RP34)',
            descripcion: 'Parada en los miradores panoramicos sobre el Valle de Punilla. Fotografia obligada.',
            tipo: 'visita',
          },
          {
            tiempo: '12:00',
            lugar: 'Parque Nacional Quebrada del Condorito',
            descripcion: 'Sendero de 8 km ida y vuelta hasta el balcon norte. Con suerte, condores en vuelo a altura visual.',
            tipo: 'actividad',
          },
          {
            tiempo: '15:00',
            lugar: 'Parador Las Altas Cumbres',
            descripcion: 'Almuerzo en parador de ruta: sandwiches de bondiola en pan casero, especialidad del lugar.',
            tipo: 'comida',
          },
          {
            tiempo: '18:00',
            lugar: 'Mina Clavero',
            descripcion: 'Llegada. Check-in en hosteria. Caminata libre por la Av. San Martin peatonal.',
            tipo: 'alojamiento',
          },
        ],
        alojamiento: 'Hosteria boutique, Mina Clavero',
        imagen: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80',
      },
      {
        dia: 2,
        titulo: 'Mina Clavero · Nono · Villa Cura Brochero',
        descripcion:
          'El dia mas lento del circuito, y el que mas se recuerda. Mina Clavero tiene uno de los rios mas transparentes de la Argentina. Nono esconde el Museo Rocsen, uno de los mas extranos y extraordinarios del pais.',
        puntos: [
          {
            tiempo: 'Manana',
            lugar: 'Rio Mina Clavero',
            descripcion: 'Bano en el rio de arena y agua cristalina. Playas naturales sin infraestructura turistica masiva.',
            tipo: 'actividad',
          },
          {
            tiempo: '11:00',
            lugar: 'Nono - Museo Polifacetico Rocsen',
            descripcion: 'Museo unico en su tipo: mas de 30.000 piezas de todas las epocas y culturas. Administrado por una familia franco-argentina desde 1969.',
            tipo: 'visita',
          },
          {
            tiempo: '13:30',
            lugar: 'Restaurant Las Pircas (Nono)',
            descripcion: 'Menu de degustacion serrano: panes caseros, fiambres, escabeches, cabrito. Vista a las sierras.',
            tipo: 'comida',
          },
          {
            tiempo: '16:00',
            lugar: 'Villa Cura Brochero',
            descripcion: 'Pueblo de espiritualidad y tranquilidad. Museo Brocheriano: 16 salas sobre la vida del primer santo argentino.',
            tipo: 'visita',
          },
          { tiempo: 'Noche', lugar: 'Mina Clavero', descripcion: 'Regreso y cena libre.', tipo: 'alojamiento' },
        ],
        alojamiento: 'Hosteria boutique, Mina Clavero',
        imagen: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=1200&q=80',
      },
      {
        dia: 3,
        titulo: 'Los Hornillos · Camino de Artesanos · Regreso',
        descripcion:
          'La manana mas tranquila, disenada para no apurar el cierre. Los Hornillos es uno de esos pueblos que hacen preguntar por que no se quedo mas dias.',
        puntos: [
          {
            tiempo: '09:00',
            lugar: 'Los Hornillos',
            descripcion: 'Pueblo que descansa entre cerros. Rio Panaholma para caminata a orillas del agua.',
            tipo: 'visita',
          },
          {
            tiempo: '11:00',
            lugar: 'Camino de los Artesanos',
            descripcion: '18 km de ruta donde 12 familias nativas exponen artesanias exclusivas de la zona. Sin presion de compra.',
            tipo: 'visita',
          },
          {
            tiempo: '14:00',
            lugar: 'Regreso por RP34',
            descripcion: 'Almuerzo en parador de ruta. Llegada a Carlos Paz aprox. 18:00 hs.',
            tipo: 'traslado',
          },
        ],
        imagen: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1200&q=80',
      },
    ],
    testimonioIds: ['t1', 't4'],
  },
  {
    id: 'alta-gracia-historia',
    nombre: 'Alta Gracia y la Historia',
    tagline: 'Un recorrido que conecta la arquitectura jesuitica del siglo XVII con la infancia del Che Guevara.',
    descripcion:
      'Alta Gracia es la ciudad mas densa en capas historicas de toda Cordoba. En el mismo radio de pocas cuadras conviven una estancia jesuitica del 1600 declarada Patrimonio de la Humanidad por la UNESCO, la casa donde crecio Ernesto "Che" Guevara, el museo del compositor espanol Manuel de Falla, y el dique artificial mas antiguo de la provincia -construido en 1659-. Este circuito esta disenado para quienes viajan por cultura y salen con mas preguntas que respuestas. En el buen sentido.',
    descripcionCorta:
      'Un recorrido que conecta la arquitectura jesuitica con la infancia del Che Guevara. Menos turistico de lo que parece.',
    duracion: '1 dia',
    duracionDias: 1,
    dificultad: 'Cultural',
    publico: ['Parejas', 'Solos', 'Todos'],
    precio: 22000,
    precioTexto: 'Desde $22.000 por persona',
    precioConsultar: false,
    tag: 'Ideal para parejas',
    tagVariant: 'default',
    imagenHero: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?w=1920&q=85',
    imagenCard: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800&q=80',
    imagenes: [
      'https://images.unsplash.com/photo-1518684079-3c830dcef090?w=1200&q=80',
      'https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?w=1200&q=80',
      'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1200&q=80',
      'https://images.unsplash.com/photo-1527631746610-bca00a040d60?w=1200&q=80',
    ],
    region: 'Valle de Paravachasca',
    partida: 'Villa Carlos Paz o Cordoba Capital',
    destacados: [
      'Estancia Jesuitica de Alta Gracia - Patrimonio de la Humanidad UNESCO (ano 2000)',
      'Villa Nydia: la casa donde vivio Ernesto Guevara entre 1935 y 1943',
      'Tajamar jesuitico de 1659 - dique artificial mas antiguo de Cordoba',
      'Museo Manuel de Falla: objetos del compositor en la casa donde murio en 1946',
      'Visita guiada gratuita a la Estancia dos veces por dia',
    ],
    incluye: [
      'Traslado ida y vuelta desde Carlos Paz o Cordoba Capital',
      'Guia cultural especializado en historia jesuitica y siglo XX',
      'Entradas a la Estancia Jesuitica y Museo del Che Guevara',
      'Tiempo libre en el casco historico',
    ],
    noIncluye: [
      'Almuerzo (se recomienda La Mia Cucina o El Parador del Lago)',
      'Museo Manuel de Falla (entrada separada, optativa)',
      'Museo Dubois (arqueologia, optativo)',
    ],
    mejorEpoca: 'Todo el ano. En verano, salida antes de las 9 hs para evitar calor.',
    distanciaKm: 80,
    itinerario: [
      {
        dia: 1,
        titulo: 'Alta Gracia - Un dia completo',
        descripcion:
          'Circuito disenado para hacerlo a pie en el casco historico. Las distancias entre los puntos principales son menores a 15 minutos caminando.',
        puntos: [
          { tiempo: '09:00', lugar: 'Partida desde Carlos Paz', descripcion: 'Traslado por RN5 directo a Alta Gracia (45 min).', tipo: 'traslado' },
          {
            tiempo: '10:00',
            lugar: 'Estancia Jesuitica - Museo del Virrey Liniers',
            descripcion: 'Construida por los jesuitas en el siglo XVII. Residencia posterior del Virrey Liniers. Visita guiada gratuita con recreacion de la vida colonial.',
            tipo: 'visita',
          },
          {
            tiempo: '11:30',
            lugar: 'Tajamar e Iglesia Nuestra Senora de la Merced',
            descripcion: 'El lago artificial de 1659 frente a la Iglesia. Uno de los espacios urbanos mas bellos de Cordoba.',
            tipo: 'visita',
          },
          { tiempo: '12:30', lugar: 'Almuerzo libre', descripcion: 'Recomendamos los alrededores del Tajamar o la Plaza Manuel de Falla.', tipo: 'comida' },
          {
            tiempo: '14:00',
            lugar: 'Villa Nydia - Museo del Che Guevara',
            descripcion: 'La casa de estilo ingles donde vivio la familia Guevara. Fotos de infancia, objetos personales, recorrido cronologico de la vida de Ernestito.',
            tipo: 'visita',
          },
          {
            tiempo: '15:30',
            lugar: 'Museo Manuel de Falla (optativo)',
            descripcion: 'El chalet donde murio el compositor espanol en 1946. Mini piano ingles The Eavestaff que usaba. Muy pequeno, muy intimo.',
            tipo: 'visita',
          },
          { tiempo: '17:00', lugar: 'Regreso', descripcion: 'Llegada a Carlos Paz o Cordoba aprox. 18:00 hs.', tipo: 'traslado' },
        ],
        imagen: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?w=1200&q=80',
      },
    ],
    testimonioIds: ['t5'],
  },
  {
    id: 'punilla-norte',
    nombre: 'Punilla Norte',
    tagline: 'Cosquin, La Falda, La Cumbre. El circuito mas clasico de Cordoba, redisenado para que tenga sentido.',
    descripcion:
      'El Valle de Punilla es el circuito turistico mas visitado de Cordoba y, por eso mismo, el mas dificil de hacer bien. Todo el mundo lo recorre; pocos lo entienden. Este circuito toma lo mejor de tres ciudades con identidades completamente distintas -la energia festivalera de Cosquin, la elegancia serrana de La Falda con sus Siete Cascadas, y la tranquilidad alta y aireada de La Cumbre con su Cristo Redentor- y los conecta con el tiempo necesario para que cada parada tenga peso.',
    descripcionCorta:
      'Cosquin, La Falda, La Cumbre. El circuito mas clasico, redisenado para que tenga sentido.',
    duracion: '2 dias · 1 noche',
    duracionDias: 2,
    dificultad: 'Activo',
    publico: ['Familias', 'Grupos', 'Todos'],
    precio: 48000,
    precioTexto: 'Desde $48.000 por persona',
    precioConsultar: false,
    tag: 'Familiar',
    tagVariant: 'default',
    imagenHero: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=1920&q=85',
    imagenCard: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=800&q=80',
    imagenes: [
      'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=1200&q=80',
      'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1200&q=80',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80',
      'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1200&q=80',
    ],
    region: 'Valle de Punilla',
    partida: 'Villa Carlos Paz',
    destacados: [
      'Cosquin: Cerro Pan de Azucar en aerosilla con vista panoramica del Valle',
      'La Falda: Siete Cascadas, caminata entre saltos de agua en quebrada serrana',
      'La Cumbre: Cristo Redentor y Cerro Cuchi Corral - paraiso del parapente',
      'Villa Giardino: el Jardin de Punilla, Molino de Thea y Camino de Artesanos',
      'Mirador del Lago San Roque en el regreso - el mejor de la provincia',
    ],
    incluye: [
      'Traslados completos con guia local',
      '1 noche de alojamiento en La Falda o La Cumbre',
      'Desayuno incluido',
      'Aerosilla al Cerro Pan de Azucar en Cosquin',
      'Caminata guiada a las Siete Cascadas',
    ],
    noIncluye: [
      'Almuerzos y cenas',
      'Actividades de aventura opcionales: parapente en La Cumbre, trekking Cerro Uritorco en Capilla del Monte',
      'Entrada al Parque Reserva Natural Tatu Carreta',
    ],
    mejorEpoca: 'Todo el ano. En enero hay Cosquin Rock y Festival Nacional de Folklore - reservar con anticipacion.',
    altitudMax: '1.141 msnm (La Cumbre)',
    distanciaKm: 160,
    itinerario: [
      {
        dia: 1,
        titulo: 'Carlos Paz -> Cosquin -> La Falda',
        descripcion:
          'El primer dia sube gradualmente: de la ciudad del lago al pueblo del folklore, y despues a la tranquilidad de las cascadas.',
        puntos: [
          { tiempo: '09:00', lugar: 'Carlos Paz -> Cosquin (40 min)', descripcion: 'Traslado por RN38 bordeando el valle.', tipo: 'traslado' },
          {
            tiempo: '10:00',
            lugar: 'Cosquin - Cerro Pan de Azucar',
            descripcion: 'Aerosilla hasta la cima. Vista de 360° del Valle de Punilla. Reserva Natural Tatu Carreta a los pies del cerro.',
            tipo: 'actividad',
          },
          {
            tiempo: '12:30',
            lugar: 'Almuerzo en Cosquin',
            descripcion: 'Ciudad chica, buena gastronomia serrana. La feria artesanal en la costanera del rio.',
            tipo: 'comida',
          },
          {
            tiempo: '14:30',
            lugar: 'La Falda - Siete Cascadas',
            descripcion: 'Caminata de 4 km por una quebrada entre saltos de agua. Nivel accesible, paisaje extraordinario.',
            tipo: 'actividad',
          },
          {
            tiempo: '18:00',
            lugar: 'Check-in La Falda',
            descripcion: 'Alojamiento en hotel serrano. Cena libre en el centro de La Falda.',
            tipo: 'alojamiento',
          },
        ],
        alojamiento: 'Hotel serrano, La Falda',
        imagen: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1200&q=80',
      },
      {
        dia: 2,
        titulo: 'La Cumbre · Villa Giardino · Regreso',
        descripcion:
          'El dia mas tranquilo y el mas alto. La Cumbre es el punto mas sereno del circuito, y Villa Giardino el cierre perfecto antes de volver.',
        puntos: [
          {
            tiempo: '09:00',
            lugar: 'La Cumbre - Cristo Redentor',
            descripcion: 'La imagen sobre el cerro con vista panoramica al valle. Punto de lanzamiento para parapente (opcional).',
            tipo: 'visita',
          },
          {
            tiempo: '11:00',
            lugar: 'La Cumbre - Cerro Cuchi Corral',
            descripcion: 'Mirador natural sobre una quebrada profunda. Una de las vistas mas dramaticas de Punilla.',
            tipo: 'visita',
          },
          {
            tiempo: '13:00',
            lugar: 'Almuerzo en La Cumbre',
            descripcion: 'Ciudad con gastronomia de nivel: panaderias, chocolaterias, restaurantes de cocina regional.',
            tipo: 'comida',
          },
          {
            tiempo: '15:00',
            lugar: 'Villa Giardino',
            descripcion: 'El Jardin de Punilla. Molino de Thea y Camino de los Artesanos local.',
            tipo: 'visita',
          },
          { tiempo: '17:00', lugar: 'Regreso a Carlos Paz', descripcion: 'Por RN38. Parada opcional en mirador del Lago San Roque.', tipo: 'traslado' },
        ],
        imagen: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=1200&q=80',
      },
    ],
    testimonioIds: ['t2'],
  },
  {
    id: 'traslasierra-profundo',
    nombre: 'Traslasierra Profundo',
    tagline: 'Para quienes ya conocen lo obvio y buscan algo distinto. Mina Clavero, Nono, Los Hornillos, Yacanto.',
    descripcion:
      'Traslasierra tiene sol trescientos dias al ano y una geografia que todavia no aparece en los rankings masivos. Este es el circuito mas largo que ofrecemos y el mas dificil de hacer con apuro, porque la zona premia la lentitud. Cuatro dias en los que el paisaje cambia de cara con cada pueblo: el rio de Mina Clavero, la espiritualidad de Cura Brochero, la cocina extraordinaria de Nono, el silencio de Los Hornillos y la altura salvaje del Champaqui desde Yacanto. Para repetidores que ya conocen lo facil y buscan lo verdadero.',
    descripcionCorta:
      'Mina Clavero, Nono, Los Hornillos. Para quienes ya conocen lo obvio y buscan algo distinto.',
    duracion: '4 dias · 3 noches',
    duracionDias: 4,
    dificultad: 'Aventura suave',
    publico: ['Repetidores', 'Parejas', 'Solos'],
    precio: 115000,
    precioTexto: 'Desde $115.000 por persona',
    precioConsultar: false,
    tag: 'Para repetidores',
    tagVariant: 'default',
    imagenHero: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=85',
    imagenCard: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    imagenes: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80',
      'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1200&q=80',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80',
      'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1200&q=80',
      'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=1200&q=80',
    ],
    region: 'Traslasierra',
    partida: 'Villa Carlos Paz',
    destacados: [
      'Rio Mina Clavero: declarado una de las siete maravillas naturales de Argentina',
      'Museo Polifacetico Rocsen en Nono: 30.000 piezas de todas las culturas',
      'Los Hornillos: pueblo que descansa entre cerros sin turismo masivo',
      'Yacanto: portal al Cerro Champaqui (2.790 msnm), el mas alto de Cordoba',
      'Dique La Vina en Las Rabonas: considerado el mas alto de Latinoamerica',
    ],
    incluye: [
      'Traslados completos con guia local experto en la region',
      '3 noches de alojamiento (1 en Mina Clavero, 1 en Nono, 1 en Los Hornillos)',
      'Desayunos incluidos',
      'Entrada al Museo Rocsen',
      'Caminata guiada al Dique La Vina',
      'Actividad de rio en Mina Clavero',
    ],
    noIncluye: [
      'Almuerzos y cenas',
      'Ascenso al Champaqui (2 dias adicionales, se puede extender el circuito)',
      'Cabalgatas en San Javier',
      'Deportes nauticos en el Dique La Vina',
    ],
    mejorEpoca: 'Otono (mar-may) y primavera (sep-nov). El verano es apto pero con mucho calor en el valle.',
    altitudMax: '1.979 msnm (acceso a Pampa de Achala)',
    distanciaKm: 420,
    itinerario: [
      {
        dia: 1,
        titulo: 'Carlos Paz -> Altas Cumbres -> Mina Clavero',
        descripcion:
          'El ingreso mas dramatico al valle: cruzar las cumbres de dia, con todas las paradas que merece la ruta.',
        puntos: [
          { tiempo: '08:00', lugar: 'Partida', descripcion: 'Salida temprana para aprovechar la luz en las cumbres.', tipo: 'traslado' },
          {
            tiempo: '10:00',
            lugar: 'Parque Nacional Quebrada del Condorito',
            descripcion: 'Sendero corto hasta el balcon norte. Avistaje de condores.',
            tipo: 'actividad',
          },
          { tiempo: '14:00', lugar: 'Mina Clavero', descripcion: 'Llegada al rio. Playas de arena y agua cristalina.', tipo: 'alojamiento' },
          {
            tiempo: 'Tarde',
            lugar: 'Rio Mina Clavero',
            descripcion: 'Tarde libre en el rio. Peatonal Av. San Martin al atardecer.',
            tipo: 'actividad',
          },
        ],
        alojamiento: 'Hosteria, Mina Clavero',
      },
      {
        dia: 2,
        titulo: 'Nono · Museo Rocsen · Villa Cura Brochero',
        descripcion:
          'El dia mas inesperado del circuito. Nadie espera encontrar el museo mas extrano de Argentina en un pueblo de montana.',
        puntos: [
          {
            tiempo: '10:00',
            lugar: 'Nono - Museo Polifacetico Rocsen',
            descripcion: 'Creado por Juan Santiago Bouchon, un frances que llego a Argentina y nunca se fue. Mas de 30.000 piezas imposibles de clasificar.',
            tipo: 'visita',
          },
          { tiempo: '13:30', lugar: 'Restaurant Las Pircas', descripcion: 'La mejor comida serrana de la zona. Reserva obligatoria.', tipo: 'comida' },
          {
            tiempo: '16:00',
            lugar: 'Villa Cura Brochero',
            descripcion: 'El pueblo del primer santo argentino. Museo Brocheriano y Parque Tematico.',
            tipo: 'visita',
          },
        ],
        alojamiento: 'Hosteria, Nono',
      },
      {
        dia: 3,
        titulo: 'Los Hornillos · Las Rabonas · Yacanto',
        descripcion: 'El dia mas silencioso. Tres pueblos que no compiten con nadie.',
        puntos: [
          { tiempo: '09:00', lugar: 'Los Hornillos', descripcion: 'Pueblo entre cerros y montes. Rio Panaholma para caminata.', tipo: 'visita' },
          {
            tiempo: '12:00',
            lugar: 'Las Rabonas - Dique La Vina',
            descripcion: 'El dique mas alto de Latinoamerica. Deportes nauticos opcionales.',
            tipo: 'visita',
          },
          {
            tiempo: '16:00',
            lugar: 'Yacanto de Calamuchita',
            descripcion: 'Portal al Champaqui. Vista del cerro mas alto de Cordoba.',
            tipo: 'visita',
          },
        ],
        alojamiento: 'Hosteria, Los Hornillos',
      },
      {
        dia: 4,
        titulo: 'San Javier · Panaholma · Regreso',
        descripcion: 'Cierre tranquilo. San Javier para el rio, Panaholma para los artesanos.',
        puntos: [
          { tiempo: 'Manana', lugar: 'San Javier', descripcion: 'Balnearios naturales sobre el rio. Cabalgata optativa.', tipo: 'actividad' },
          { tiempo: '13:00', lugar: 'Panaholma', descripcion: 'Rio de aguas calidas y paradores de pescadores.', tipo: 'visita' },
          { tiempo: '16:00', lugar: 'Regreso a Carlos Paz', descripcion: 'Por el Camino de las Altas Cumbres. Llegada aprox. 19:00 hs.', tipo: 'traslado' },
        ],
      },
    ],
    testimonioIds: ['t1', 't3'],
  },
  {
    id: 'cordoba-capital-jesuitas',
    nombre: 'Cordoba Capital + Jesuitas',
    tagline: 'La ciudad, la Manzana Jesuitica Patrimonio UNESCO, y los pueblos del Camino de las Estancias.',
    descripcion:
      'Cordoba capital es una ciudad universitaria con 400 anos de historia visible. El nucleo del centro historico concentra la Manzana Jesuitica -declarada Patrimonio de la Humanidad junto con las estancias de la provincia en el ano 2000-, la catedral mas antigua de Argentina todavia en pie, y la Universidad Nacional que funciona desde 1613. Este circuito combina la ciudad con el Camino de las Estancias Jesuiticas: Jesus Maria, Santa Catalina y Caroya, tres complejos rurales que muestran como los jesuitas construyeron un sistema economico y cultural que duro 170 anos.',
    descripcionCorta:
      'La ciudad, la manzana jesuitica y los pueblos alrededor. Un circuito para entender donde estas parado.',
    duracion: '2 dias · 1 noche',
    duracionDias: 2,
    dificultad: 'Cultural',
    publico: ['Todos', 'Solos', 'Parejas'],
    precio: 52000,
    precioTexto: 'Desde $52.000 por persona',
    precioConsultar: false,
    tag: 'Patrimonio UNESCO',
    tagVariant: 'default',
    imagenHero: 'https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?w=1920&q=85',
    imagenCard: 'https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?w=800&q=80',
    imagenes: [
      'https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?w=1200&q=80',
      'https://images.unsplash.com/photo-1518684079-3c830dcef090?w=1200&q=80',
      'https://images.unsplash.com/photo-1527631746610-bca00a040d60?w=1200&q=80',
      'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1200&q=80',
    ],
    region: 'Cordoba Capital + Sierras Chicas',
    partida: 'Villa Carlos Paz',
    destacados: [
      'Manzana Jesuitica de Cordoba - Patrimonio de la Humanidad UNESCO (2000)',
      'Iglesia Catedral de Cordoba: la mas antigua de Argentina en actividad continua',
      'Universidad Nacional de Cordoba: fundada en 1613, la primera de Argentina',
      'Estancia Jesuitica de Jesus Maria: vinos coloniales y museo de arte religioso',
      'Estancia de Santa Catalina: la mas conservada de todas las estancias jesuiticas',
    ],
    incluye: [
      'Traslados completos',
      'Guia cultural especializado en patrimonio jesuitico',
      'Entrada a la Manzana Jesuitica',
      'Entrada a las Estancias de Jesus Maria y Santa Catalina',
      '1 noche de alojamiento en Cordoba Capital (hotel centrico)',
      'Desayuno incluido',
    ],
    noIncluye: [
      'Almuerzos y cenas',
      'Museos adicionales de la ciudad (Museo Caraffa, Museo Historico Provincial)',
      'Actividades nocturnas en la ciudad',
    ],
    mejorEpoca: 'Todo el ano. Cordoba Capital funciona en cualquier estacion.',
    distanciaKm: 120,
    itinerario: [
      {
        dia: 1,
        titulo: 'Cordoba Capital - Manzana Jesuitica + Ciudad',
        descripcion:
          'La historia de la ciudad se entiende mejor si se empieza por el centro historico antes de que lleguen los grupos de turismo masivo.',
        puntos: [
          { tiempo: '09:00', lugar: 'Carlos Paz -> Cordoba Capital (45 min)', descripcion: 'Traslado por autopista.', tipo: 'traslado' },
          {
            tiempo: '10:00',
            lugar: 'Manzana Jesuitica',
            descripcion: 'Iglesia de la Compania de Jesus (1645), Colegio Nacional de Monserrat, Rectorado UNC. Visita guiada ~90 minutos.',
            tipo: 'visita',
          },
          {
            tiempo: '12:00',
            lugar: 'Catedral de Cordoba',
            descripcion: 'Construccion iniciada en 1577. La mas antigua de Argentina en uso continuo.',
            tipo: 'visita',
          },
          { tiempo: '13:30', lugar: 'Almuerzo en el Centro', descripcion: 'Mercado Norte o restaurantes del Paseo del Buen Pastor.', tipo: 'comida' },
          {
            tiempo: '15:30',
            lugar: 'Barrio Nueva Cordoba + Museo Caraffa (optativo)',
            descripcion: 'El museo de arte provincial. Arte latinoamericano contemporaneo.',
            tipo: 'visita',
          },
          {
            tiempo: '18:00',
            lugar: 'Check-in hotel centrico',
            descripcion: 'Tarde y noche libres. Recomendamos la zona del Pasaje Santa Catalina para cenar.',
            tipo: 'alojamiento',
          },
        ],
        alojamiento: 'Hotel centrico, Cordoba Capital',
      },
      {
        dia: 2,
        titulo: 'Estancias Jesuiticas - Jesus Maria + Santa Catalina',
        descripcion:
          'Las estancias muestran la escala del proyecto jesuitico: no eran capillas sino sistemas productivos completos con vinedos, molinos y talleres.',
        puntos: [
          {
            tiempo: '09:00',
            lugar: 'Estancia Jesuitica de Jesus Maria',
            descripcion: 'La mejor bodega colonial de la Argentina. Vinos de pie de cerro. Museo de arte religioso del periodo colonial.',
            tipo: 'visita',
          },
          { tiempo: '12:00', lugar: 'Almuerzo en Jesus Maria', descripcion: 'Gastronomia regional, ciudad tranquila.', tipo: 'comida' },
          {
            tiempo: '14:00',
            lugar: 'Estancia de Santa Catalina',
            descripcion: 'La estancia mas conservada del circuito jesuitico. Sigue en manos de la misma familia desde 1774.',
            tipo: 'visita',
          },
          { tiempo: '17:00', lugar: 'Regreso a Carlos Paz', descripcion: 'Por Sierras Chicas. Llegada aprox. 19:00 hs.', tipo: 'traslado' },
        ],
      },
    ],
    testimonioIds: ['t3'],
  },
  {
    id: 'circuito-medida',
    nombre: 'Circuito a Medida',
    tagline: 'Si ya tenes una idea, la terminamos juntos. Si no tenes ninguna, mejor: empezamos desde cero.',
    descripcion:
      'No todos los viajes entran en una plantilla. Hay personas que quieren cinco dias de aventura con ninos pequenos. Hay parejas que buscan un aniversario sin actividades forzadas. Hay grupos de amigos que quieren el rio, los pueblos y comer bien, sin mas. Para todos ellos existe el Circuito a Medida: un proceso de diseno colaborativo donde vos traes el deseo y nosotros traemos el conocimiento del territorio. El resultado es un itinerario que no existia antes de esa conversacion.',
    descripcionCorta:
      'Si ya tenes una idea, la terminamos juntos. Si no tenes ninguna, mejor: empezamos desde cero.',
    duracion: 'Segun tu tiempo',
    duracionDias: 0,
    dificultad: 'A medida',
    publico: ['Todos'],
    precio: 0,
    precioTexto: 'Precio a consultar',
    precioConsultar: true,
    tag: 'El mas nuestro',
    tagVariant: 'featured',
    imagenHero: 'https://images.unsplash.com/photo-1527631746610-bca00a040d60?w=1920&q=85',
    imagenCard: 'https://images.unsplash.com/photo-1527631746610-bca00a040d60?w=800&q=80',
    imagenes: [
      'https://images.unsplash.com/photo-1527631746610-bca00a040d60?w=1200&q=80',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80',
      'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1200&q=80',
    ],
    region: 'Toda Cordoba',
    partida: 'A definir',
    destacados: [
      'Propuesta inicial en menos de 48 horas habiles',
      'Itinerario ajustable hasta que cierre perfectamente',
      'Podemos combinar zonas que los paquetes estandar no conectan',
      'Opcion de circuito con vehiculo propio + guia independiente',
      'Extensiones posibles: gastronomia, artesanias, enoturismo',
    ],
    incluye: [
      'Consulta inicial sin cargo',
      'Propuesta de itinerario detallada con opciones',
      'Coordinacion de alojamiento y traslados',
      'Acompanamiento durante todo el viaje',
    ],
    noIncluye: ['Depende del diseno del circuito - se especifica en la propuesta'],
    mejorEpoca: 'Disenado para cualquier epoca del ano.',
    itinerario: [],
    testimonioIds: ['t5'],
  },
]

export const circuitoMedida = circuitos.find((circuito) => circuito.id === 'circuito-medida')!
export const circuitosCatalogo = circuitos.filter((circuito) => circuito.id !== circuitoMedida.id)

export function getCircuitoById(id?: string) {
  return circuitos.find((circuito) => circuito.id === id)
}

export function getCircuitoTestimonials(circuito: Circuito, minimum = 2) {
  const directos = testimonios.filter((testimonio) => circuito.testimonioIds?.includes(testimonio.id))

  if (directos.length >= minimum) {
    return directos
  }

  const fallback = testimonios.filter((testimonio) => !directos.some((item) => item.id === testimonio.id))
  return [...directos, ...fallback].slice(0, minimum)
}

export function getSuggestedCircuitos(circuito: Circuito, limit = 3) {
  return circuitosCatalogo
    .filter((item) => item.id !== circuito.id)
    .sort((a, b) => {
      const score = (candidate: Circuito) => {
        const sameRegion = candidate.region === circuito.region ? 4 : 0
        const samePublico = candidate.publico.filter((item) => circuito.publico.includes(item)).length
        const sameDifficulty = candidate.dificultad === circuito.dificultad ? 2 : 0
        const priceDistance = Math.abs(candidate.precio - circuito.precio)
        const priceScore = circuito.precioConsultar || candidate.precioConsultar ? 0 : Math.max(0, 3 - priceDistance / 30000)
        return sameRegion + samePublico + sameDifficulty + priceScore
      }

      return score(b) - score(a)
    })
    .slice(0, limit)
}

export function buildWhatsAppUrl(message: string) {
  return `https://wa.me/54351XXXXXXX?text=${encodeURIComponent(message)}`
}

export function getTestimonioInitials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}
