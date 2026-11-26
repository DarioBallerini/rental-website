/* =====================================================================
   CONTENIDO DEL LOCAL: Aquiles Rental & Outdoors
   Todo lo que es propio de este local vive acá: marca, textos, fotos,
   equipos, precios, temporadas y regla de seña. El estilo visual vive
   en theme.css. La lógica (app.js) es la misma para todos los locales.
   Precios, stock y fotos: DE EJEMPLO para la demo.
   ===================================================================== */
window.LOCAL = {
  id: 'aquiles',
  nombre: 'Aquiles Rental & Outdoors',
  pueblo: 'Villa La Angostura',

  // Recreación del logo a partir de la foto del cartel (pedir el archivo original al local)
  logo: `<svg class="logo-svg" viewBox="0 0 420 300" role="img" aria-label="Aquiles Rental & Outdoors">
    <path d="M196 6 L372 206 L40 224 Z" fill="#1d1f22"/>
    <path d="M196 34 L262 108 L276 136 L330 186 L298 178 L268 150 L248 166 L224 122 L204 128 L176 176 L158 150 L130 156 L92 196 Z" fill="#f4f8fa"/>
    <g transform="skewX(-12)" style="font:900 italic 112px 'Exo 2',sans-serif;letter-spacing:-2px">
      <text x="62" y="252" fill="none" stroke="#1d1f22" stroke-width="26" stroke-linejoin="round">aquiles</text>
      <text x="62" y="252" fill="none" stroke="#f4f8fa" stroke-width="10" stroke-linejoin="round">aquiles</text>
      <text x="62" y="252" fill="#5ab4c8">aquiles</text>
    </g>
    <text x="150" y="292" fill="currentColor" style="font:800 30px 'Archivo',sans-serif">Rental &amp; Outdoors</text>
  </svg>`,

  contacto: {
    direccion: 'Cerro Bayo 69, Villa La Angostura, Neuquén',
    whatsapp: '0294 15-430-8348',
    // Mismo número en formato internacional, sin espacios (para abrir el chat de WhatsApp).
    whatsappIntl: '5492944308348',
    mapa: 'https://maps.app.goo.gl/j2czhR2hiJrCdVxEA'
  },
  google: { nota: '4,9', opiniones: 406 },

  // Reseñas reales de Google Maps (copiadas el 2026-11-25; recortes marcados con …).
  // 'idioma' es el idioma original (ese texto va tal cual); los otros idiomas son traducciones nuestras.
  // Fecha aproximada: Google solo dice "hace X meses/años" ('2024' = solo el año).
  // 'pais' muestra una bandera. Brasil se deduce por el idioma y los nombres; Google no informa el país.
  // Se muestran 4: primero las del idioma de la página, después las demás en este orden.
  resenas: [
    { autor: 'Dayana S.', fecha: '2026-08', idioma: 'pt', pais: { f: '🇧🇷', n: { es: 'Brasil', en: 'Brazil', pt: 'Brasil' } }, equipo: { es: 'Esquí', en: 'Skis', pt: 'Esqui' },
      pt: 'Nossa experiência com o Ariel foi simplesmente inesquecível… Ele teve toda a paciência do mundo para nos ensinar desde como colocar os esquis, como se posicionar, como parar e, principalmente, como não cair.',
      es: 'Nuestra experiencia con Ariel fue simplemente inolvidable… Tuvo toda la paciencia del mundo para enseñarnos desde cómo ponernos los esquís, cómo pararnos, cómo frenar y, sobre todo, cómo no caernos.',
      en: 'Our experience with Ariel was simply unforgettable… He had all the patience in the world, teaching us how to put the skis on, how to stand, how to stop and, above all, how not to fall.' },
    { autor: 'Tuane P.', fecha: '2026-10', idioma: 'pt', pais: { f: '🇧🇷', n: { es: 'Brasil', en: 'Brazil', pt: 'Brasil' } }, equipo: { es: 'Esquí', en: 'Skis', pt: 'Esqui' },
      pt: 'Atendimento maravilhoso do Ariel… atencioso, carismático e muito paciente. Os equipamentos, muito bem cuidados e com ótimos valores para locação. Recomendamos!',
      es: 'Una atención maravillosa de Ariel… atento, carismático y muy paciente. Los equipos, muy bien cuidados y a muy buen precio. ¡Lo recomendamos!',
      en: 'Wonderful service from Ariel… attentive, charismatic and very patient. The gear is very well looked after and great value. We recommend it!' },
    { autor: 'Gustavo B.', fecha: '2024', idioma: 'pt', pais: { f: '🇧🇷', n: { es: 'Brasil', en: 'Brazil', pt: 'Brasil' } }, equipo: { es: 'Snowboard', en: 'Snowboard', pt: 'Snowboard' },
      pt: 'Muito atencioso com o cliente! Me passou várias recomendações de lugares para visita na rota dos 7 lagos, aluguei todo equipamento de snow 1 dia antes de ir ao cerro bayo, já cheguei com tudo pronto.',
      es: '¡Muy atento con el cliente! Me dio varias recomendaciones de lugares para visitar en la Ruta de los 7 Lagos. Alquilé todo el equipo de snowboard un día antes de ir al Cerro Bayo y llegué con todo listo.',
      en: 'Really attentive! He gave me lots of tips on places to visit along the Seven Lakes Route. I rented all my snowboard gear the day before going to Cerro Bayo and arrived with everything ready.' },
    { autor: 'Stella S.', fecha: '2026-01', idioma: 'en', equipo: { es: 'Kayak doble', en: 'Double kayak', pt: 'Caiaque duplo' },
      en: 'Rented a double sit on top kayak for 1 day at Lake Correntoso… Had a pleasant experience arranging this with Ariel and team, who were responsive to all my questions on Whatsapp. Had great fun kayaking!',
      es: 'Alquilamos un kayak doble por un día en el lago Correntoso… Fue muy fácil coordinarlo con Ariel y su equipo, que respondieron todas mis preguntas por WhatsApp. ¡La pasamos genial!',
      pt: 'Alugamos um caiaque duplo por um dia no lago Correntoso… Foi muito fácil combinar tudo com o Ariel e a equipe, que responderam todas as minhas perguntas pelo WhatsApp. Nos divertimos muito!' },
    { autor: 'Andy K.', fecha: '2023', idioma: 'en', equipo: { es: 'Bici', en: 'Bike', pt: 'Bike' },
      en: 'I had a great experience hiring a bike from here. The owner (I think) was really nice and let me take the bike a little early… The bike was really good for the forest! Thanks so much!',
      es: 'Muy buena experiencia alquilando una bici acá. El dueño (creo) fue muy amable y me dejó retirarla un poco antes… ¡La bici andaba muy bien en el bosque! ¡Muchas gracias!',
      pt: 'Ótima experiência alugando uma bike aqui. O dono (acho) foi muito simpático e me deixou retirar a bike um pouco antes… A bike era ótima para a floresta! Muito obrigado!' },
    { autor: 'Santiago M.', fecha: '2026-05', equipo: { es: 'Bicis · 7 Lagos', en: 'Bikes · 7 Lakes', pt: 'Bikes · 7 Lagos' },
      es: 'Excelente experiencia alquilando las bicicletas para hacer la Ruta de los 7 Lagos. Las bicis estaban en muy buen estado y venían equipadas con alforjas y kit básico por si se pinchaba alguna rueda… nos dieron mapas y varios tips clave para encarar la ruta.',
      en: 'Great experience renting bikes for the Seven Lakes Route. The bikes were in very good shape and came with panniers and a basic kit in case of a flat… they gave us maps and some key tips for the ride.',
      pt: 'Excelente experiência alugando as bicicletas para fazer a Rota dos 7 Lagos. As bikes estavam em ótimo estado e vinham com alforjes e kit básico caso algum pneu furasse… nos deram mapas e várias dicas importantes para encarar a rota.' },
    { autor: 'Donatella L.', fecha: '2026-08', equipo: { es: 'Esquí y botas', en: 'Skis & boots', pt: 'Esqui e botas' },
      es: '…excelente atención: súper atento con los talles y cada detalle para que todo quede cómodo. Además, Ariel tiene la mejor onda y nos dio un montón de recomendaciones que hicieron que nos sintiéramos súper cómodos.',
      en: '…excellent service: really careful with sizes and every detail so everything fits comfortably. Plus, Ariel has the best vibe and gave us loads of tips that made us feel right at home.',
      pt: '…atendimento excelente: super atento aos tamanhos e a cada detalhe para que tudo fique confortável. Além disso, o Ariel é super gente boa e nos deu um monte de dicas que nos deixaram super à vontade.' },
    { autor: 'Jacqueline C.', fecha: '2026-04', equipo: { es: 'Kayak', en: 'Kayak', pt: 'Caiaque' },
      es: 'Unos genios les hablé al whatsap, enseguida me contactaron me trajeron el kayak al lago que yo quería y encima al venirlo al buscar se ofrecieron a alcanzarnos a mi nene y a mí al centro ! Un corazón enorme !!',
      en: 'Absolute stars. I messaged them on WhatsApp, they got back to me right away, brought the kayak to the lake I wanted, and when they came to pick it up they even offered to drive my son and me back to town! Huge hearts!!',
      pt: 'Uns gênios! Falei com eles pelo WhatsApp, logo me responderam, levaram o caiaque até o lago que eu queria e, quando vieram buscar, ainda se ofereceram para levar meu filho e eu até o centro! Um coração enorme!!' },
    { autor: 'Ivan F.', fecha: '2026-07', equipo: { es: 'Bici y esquí', en: 'Bike & skis', pt: 'Bike e esqui' },
      es: 'Ariel es un tipazo, siempre con la mejor predisposición para atender… La primera vez me explico todo sobre el recorrido, incluso me dio un mapa con recomendaciones para comer por La Angostura.',
      en: 'Ariel is a great guy, always happy to help… The first time he explained the whole route to me and even gave me a map with places to eat around La Angostura.',
      pt: 'O Ariel é gente finíssima, sempre com a melhor disposição para atender… Na primeira vez me explicou todo o percurso e até me deu um mapa com dicas de onde comer em La Angostura.' }
  ],

  // Orden de las secciones de la portada. Cambiarlo cambia el armado de la página.
  secciones: ['hero', 'categorias', 'catalogo', 'porque', 'resenas', 'banda', 'ubicacion'],

  fotos: { hero: 'img/hero.jpg', porque: 'img/local.jpg', ubicacion: 'img/lago.jpg', banda: 'img/kayak-proa.jpg' },

  textos: {
    es: {
      heroTitulo: 'Rodá, remá y esquiá en Villa La Angostura',
      heroBajada: 'Bicis, kayaks y equipos de esquí listos para salir. Reservá online y retirá en el local con el talle ya preparado.',
      porqueTitulo: 'Te asesoramos antes de salir',
      porque: [
        ['Talles a medida', 'Preparamos el cuadro de la bici y las botas según tu altura y tu número.'],
        ['Mapa de recorridos', 'Te llevás un mapa con los circuitos y nuestras recomendaciones del día.'],
        ['Kayak en el lago', 'Llevamos el kayak al lago que elijas y lo pasamos a buscar.']
      ],
      ubicacionTitulo: 'Pasá a buscar tu equipo',
      ubicacionBajada: 'En pleno centro de Villa La Angostura.'
    },
    en: {
      heroTitulo: 'Ride, paddle and ski in Villa La Angostura',
      heroBajada: 'Bikes, kayaks and ski gear ready to go. Book online and pick up at the shop with your size already set.',
      porqueTitulo: 'Expert advice before you head out',
      porque: [
        ['Sized for you', 'We set up your bike frame and boots from your height and shoe size.'],
        ['Route map', 'Take home a map of the trails and our picks for the day.'],
        ['Kayak on the lake', 'We drop the kayak at the lake you choose and pick it up later.']
      ],
      ubicacionTitulo: 'Pick up your gear',
      ubicacionBajada: 'Right in downtown Villa La Angostura.'
    },
    pt: {
      heroTitulo: 'Pedale, reme e esquie em Villa La Angostura',
      heroBajada: 'Bikes, caiaques e equipamento de esqui prontos para sair. Reserve online e retire na loja com o tamanho já separado.',
      porqueTitulo: 'Orientação antes de sair',
      porque: [
        ['Tamanho certo', 'Ajustamos o quadro da bike e as botas pela sua altura e número.'],
        ['Mapa de roteiros', 'Você leva um mapa com os circuitos e nossas dicas do dia.'],
        ['Caiaque no lago', 'Levamos o caiaque ao lago que você escolher e buscamos depois.']
      ],
      ubicacionTitulo: 'Retire seu equipamento',
      ubicacionBajada: 'No centro de Villa La Angostura.'
    }
  },

  // Temporadas: meses (0 = enero). Multiplicador sobre el precio por día de temporada alta.
  // Si una reserva cruza temporadas, cada día se cobra según la suya.
  temporadas: { alta: { meses: [0, 1, 6], mult: 1 }, media: { meses: [11, 2, 7], mult: 0.85 }, baja: { mult: 0.7 } },
  // Descuento por cantidad de días: se aplica el mayor que corresponda. El turista no los elige, se calculan solos.
  descuentos: [{ desde: 3, pct: 10 }, { desde: 6, pct: 20 }],

  // Seña: 'argentinos' (solo +54), 'todos' o 'nadie'
  sena: { regla: 'argentinos', porcentaje: 30 },
  // Reservas sin seña: horas que se guarda el equipo hasta que el local la confirma.
  confirmacionHoras: 12,
  // Precio aproximado en dólares para turistas extranjeros. Valor de ejemplo: en el producto real se actualiza solo cada día.
  dolar: { cotizacion: 1500, idiomas: ['en', 'pt'] },

  categorias: [
    { id: 'bici', img: 'img/cat-bicis.jpg', meses: null, n: { es: 'Bicis', en: 'Bikes', pt: 'Bikes' }, t: { es: 'Todo el año', en: 'All year', pt: 'O ano todo' } },
    { id: 'kayak', img: 'img/cat-kayaks.jpg', meses: [10, 3], n: { es: 'Kayaks', en: 'Kayaks', pt: 'Caiaques' }, t: { es: 'Noviembre a abril', en: 'November to April', pt: 'Novembro a abril' } },
    { id: 'ski', img: 'img/cat-esqui.jpg', meses: [5, 8], n: { es: 'Esquí y snowboard', en: 'Ski & snowboard', pt: 'Esqui e snowboard' }, t: { es: 'Junio a septiembre', en: 'June to September', pt: 'Junho a setembro' } }
  ],

  // dia = precio por día en temporada alta, en pesos. talle: 'bici' | 'bota' | null
  equipos: [
    { id: 'mtb', cat: 'bici', talle: 'bici', stock: 8, img: 'img/mtb.jpg', dia: 28000,
      n: { es: 'Mountain bike rodado 29', en: '29" mountain bike', pt: 'Mountain bike aro 29' },
      d: { es: 'Con casco, linga y kit de pinchadura.', en: 'With helmet, lock and puncture kit.', pt: 'Com capacete, cadeado e kit de reparo.' } },
    { id: 'tour', cat: 'bici', talle: 'bici', stock: 4, img: 'img/travesia.jpg', dia: 36000,
      n: { es: 'Bici de travesía 7 Lagos', en: 'Seven Lakes touring bike', pt: 'Bike de travessia 7 Lagos' },
      d: { es: 'Con alforjas, casco, linga y mapa de la ruta.', en: 'With panniers, helmet, lock and route map.', pt: 'Com alforjes, capacete, cadeado e mapa da rota.' } },
    { id: 'kid', cat: 'bici', talle: 'bici', stock: 3, img: 'img/infantil.jpg', dia: 18000,
      n: { es: 'Bici infantil', en: 'Kids\' bike', pt: 'Bike infantil' },
      d: { es: 'Rodado 20 o 24, con casco.', en: '20" or 24" wheels, with helmet.', pt: 'Aro 20 ou 24, com capacete.' } },
    { id: 'k1', cat: 'kayak', talle: null, stock: 4, img: 'img/kayak-simple.jpg', dia: 40000,
      n: { es: 'Kayak simple', en: 'Single kayak', pt: 'Caiaque individual' },
      d: { es: 'Con chaleco y remo. Te lo llevamos al lago.', en: 'Life vest and paddle. Delivered to the lake.', pt: 'Com colete e remo. Levamos ao lago.' } },
    { id: 'k2', cat: 'kayak', talle: null, stock: 3, img: 'img/kayak-doble.jpg', dia: 60000,
      n: { es: 'Kayak doble', en: 'Tandem kayak', pt: 'Caiaque duplo' },
      d: { es: 'Para dos personas, con entrega en el lago.', en: 'For two, with lake delivery.', pt: 'Para dois, com entrega no lago.' } },
    { id: 'bronce', cat: 'ski', talle: 'bota', stock: 10, img: 'img/esqui-bronce.jpg', dia: 45000,
      n: { es: 'Equipo Bronce', en: 'Bronze ski set', pt: 'Kit Bronze' },
      d: { es: 'Esquís, botas y bastones para empezar.', en: 'Skis, boots and poles for beginners.', pt: 'Esquis, botas e bastões para iniciantes.' } },
    { id: 'plata', cat: 'ski', talle: 'bota', stock: 8, img: 'img/esqui-plata.jpg', dia: 60000,
      n: { es: 'Equipo Plata', en: 'Silver ski set', pt: 'Kit Prata' },
      d: { es: 'Esquís de nivel intermedio con botas y bastones.', en: 'Intermediate skis with boots and poles.', pt: 'Esquis intermediários com botas e bastões.' } },
    { id: 'junior', cat: 'ski', talle: 'bota', stock: 6, img: 'img/esqui-junior.jpg', dia: 32000,
      n: { es: 'Equipo Junior', en: 'Junior ski set', pt: 'Kit Júnior' },
      d: { es: 'Para chicos de 6 a 14 años.', en: 'For kids aged 6 to 14.', pt: 'Para crianças de 6 a 14 anos.' } },
    { id: 'snow', cat: 'ski', talle: 'bota', stock: 5, img: 'img/snowboard.jpg', dia: 55000,
      n: { es: 'Snowboard con botas', en: 'Snowboard and boots', pt: 'Snowboard com botas' },
      d: { es: 'Tabla, fijaciones y botas.', en: 'Board, bindings and boots.', pt: 'Prancha, fixações e botas.' } }
  ]
};
