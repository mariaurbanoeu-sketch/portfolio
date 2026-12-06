/* Paula Urbano · web para reclutadores (v6): de Figma a la web */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var root = document.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  var T = window.T || function (s) { return s; };
  var en = root.lang === 'en';
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* ---------- vídeos: los nuevos van en video/v6 con su portada al lado ---------- */
  var V = 'video/v6/';
  var OLD = { 'video/kpanel-m.mp4': 'img/kpanel-m.webp', 'video/kpanel-d.mp4': 'img/kpanel-d.webp', 'video/ea-m.mp4?v=2': 'img/ea-m.webp?v=2', 'video/nacar-m.mp4': 'img/nacar-m.webp', 'video/zk-m.mp4': 'img/zk-m.webp' };
  var VQ = function (v) { return /^nails-/.test(v) ? '?v=2' : ''; };
  var src = function (v) { return /^video\//.test(v) ? v : V + v + '.mp4' + VQ(v); };
  var poster = function (v) { return OLD[v] || (/^video\//.test(v) ? '' : V + v + '.webp' + VQ(v)); };
  var vtag = function (v, auto) { return '<video muted playsinline loop preload="none"' + (poster(v) ? ' poster="' + poster(v) + '"' : '') + ' data-src="' + src(v) + '"' + (auto ? ' data-auto' : '') + '><track kind="captions" srclang="es" label="Sin sonido" src="video/v6/sin-sonido.vtt"></video>'; };
  var phone = function (v) { return '<div class="phone">' + vtag(v) + '</div>'; };

  /* ---------- los proyectos ---------- */
  var P = [
    { id: 'nails', sec: 'webs', name: 'Nails by MelyG', kind: 'Web con reservas, probador y gift cards', year: '2026',
      client: 'Mely G., Katy (Texas)', role: 'Diseño UX/UI y código', tools: 'Figma, HTML, CSS, JavaScript, GSAP, Square',
      url: 'https://nailsbymelyg.com/', host: 'nailsbymelyg.com', live: 'https://nailsbymelyg.com/?vista=portfolio', shot: 'img/nails-d.webp?v=2',
      desc: 'Estudio de manicura rusa en Katy, Texas. Las clientas se prueban colores y formas, reservan y regalan gift cards desde la web.',
      lay: 'three', media: ['nails-portada-d', 'nails-portada-t', 'nails-portada-m'],
      clips: [['nails-disena-d', 'Diseña tu manicura: color, forma y acabado antes de reservar.'], ['nails-fichas-d', 'Fichas del look: cada trabajo real se abre con todos sus detalles.'], ['nails-gift-d', 'Gift cards con nombre, mensaje y color, que se pagan con Square.']],
      phones: ['nails-portada-m', 'nails-disena-m'], pb: '#EADBD8', lh: [100, 100, 100],
      quote: ['Superó todas mis expectativas. Sin duda, un trabajo de 10/10.', 'Mely G., Nails by MelyG'],
      steps: { pal: ['#54202E', '#8C3445', '#F5F0E9', '#D8C6AE', '#292321'], tb: '#F5F0E9', tc: '#54202E', fd: 'Nails Display', fs: 'Nails Sans', fn: ['Cormorant Garamond', 'DM Sans'], btn: 'Reservar cita', hx: 0 } },
    { id: 'kronox', sec: 'webs', name: 'Kronox', kind: 'Web y panel para que el cliente la gestione solo', year: '2026',
      client: 'Kronox, Sevilla', role: 'UX/UI y código', tools: 'HTML, CSS, JavaScript, Firebase',
      url: 'https://kronoxprod.netlify.app/', host: 'kronoxprod.netlify.app', live: 'https://kronoxprod.netlify.app/', shot: 'img/v6/kronox-inicio.webp',
      desc: 'Director de videoclips en Sevilla: sus videos, reseñas y condiciones en un sitio, y un panel propio para actualizarlo sin depender de nadie.',
      lay: 'kronox', media: ['kronox-portada-d', 'kronox-portada-t', 'video/kpanel-m.mp4'],
      clips: [['video/kpanel-d.mp4', 'Su panel propio: Kronox actualiza la web sin depender de nadie.'], ['kronox-portada-t', 'La misma web en tablet, con los videoclips a mano.']],
      phones: ['kronox-portada-m', 'video/kpanel-m.mp4'], pb: '#121214', lh: [100, 96, 100],
      steps: { pal: ['#08080A', '#282828', '#9D9A94', '#F5F2EC'], tb: '#101011', tc: '#F5F2EC', fd: 'Kronox Display', fs: 'Archivo', fn: ['Cinzel', 'Archivo'], hx: 1 } },
    { id: 'nacar', sec: 'webs', name: 'Nácar Estilismo', kind: 'Tienda online en seis idiomas, con Shopify', year: '2025',
      client: 'Nácar Estilismo, Sevilla', role: 'UX/UI y tema de Shopify', tools: 'Shopify, Liquid',
      url: 'https://zkzt1f-s1.myshopify.com/', host: 'Tienda de Nácar', liveVid: 'nacar-tienda-d', shot: 'img/nacar-d.webp',
      desc: 'Tienda de ropa en Sevilla, con Shopify y en seis idiomas. La cesta se abre a un lado para que nadie pierda la página en la que estaba.',
      lay: 'nacar', media: ['nacar-portada-d', 'nacar-portada-m'], tint: '#F2E8DF',
      clips: [['nacar-cesta-d', 'La cesta se abre a un lado: nadie pierde la página en la que estaba.'], ['nacar-idioma-d', 'Seis idiomas desde el mismo menú.']],
      phones: ['nacar-portada-m', 'video/nacar-m.mp4'], pb: '#F2E8DF',
      steps: { pal: ['#4A3C30', '#A6907C', '#F2E8DF', '#FBF7F2'], tb: '#FBF7F2', tc: '#4A3C30', fd: 'Nacar Display', fs: 'Nacar Sans', fn: ['Fraunces', 'Manrope'], btn: 'Ver colección', hx: 2 } },
    { id: 'cebritart', sec: 'webs', name: 'Cebritart', kind: 'Web de un ilustrador fallero', year: '2026',
      client: 'Miguel Ruiz (@cebritart), València', role: 'Diseño y desarrollo', tools: 'HTML, CSS, JavaScript',
      url: 'https://cebritart.com/', host: 'cebritart.com', live: 'https://cebritart.com/', shot: 'img/v6/cebritart-inicio.webp',
      desc: 'Miguel Ruiz dibuja València a tinta y quiere ser artista fallero. Su web es su taller: la pared con sus láminas, el corcho con lo que se hizo viral, la capilla y una mesa para pintar sus dibujos.',
      lay: 'three', media: ['cebritart-portada-d', 'cebritart-portada-t', 'cebritart-portada-m'],
      clips: [['cebritart-nit-d', 'Se hace de noche en València y empiezan los fuegos.'], ['cebritart-capella-d', 'La capilla, con sus ilustraciones religiosas.']],
      phones: ['cebritart-portada-m'], pb: '#E9E5DD' },
    { id: 'amigos', sec: 'webs', name: 'Entre Amigos', kind: 'App web para repartir ayuda', year: '2025',
      client: 'Para un grupo de amigos', role: 'Investigación, UX/UI y código', tools: 'HTML, CSS, JavaScript',
      host: 'Entre Amigos', live: 'demos/entre-amigos.html', mobile: true, shot: 'img/ea-m.webp?v=2',
      desc: 'App para organizar ayuda tras los terremotos en Venezuela. Ligera para que cargue rápido aunque la conexión sea mala.',
      lay: 'amigos', media: ['amigos-portada-m', 'video/ea-m.mp4?v=2'], tint: '#0F1E3D' },
    { id: 'zk', sec: 'webs', name: 'Zoguekidd', kind: 'Portfolio de videoclips', year: '2025',
      client: 'Zoguekidd', role: 'Diseño y desarrollo', tools: 'HTML, CSS, JavaScript',
      url: 'https://zoguekidd.netlify.app/', host: 'zoguekidd.netlify.app', live: 'https://zoguekidd.netlify.app/', shot: 'img/zk-d.webp',
      desc: 'Portfolio de videoclips. Usa la misma base que la web de Kronox, con una estética totalmente distinta.',
      lay: 'wide', media: ['zk-portada-d'], ar: '979/420', phones: ['video/zk-m.mp4'], pb: '#141414' },
    { id: 'jairo', sec: 'webs', name: 'Jairo Azogue', kind: 'Portfolio de un editor de vídeo', year: '2025',
      client: 'Jairo Azogue', role: 'Diseño y desarrollo',
      url: 'https://jairoazogue.com/', host: 'jairoazogue.com', live: 'https://jairoazogue.com/', shot: 'img/jairo.webp',
      desc: 'Director y editor de vídeo. Su trabajo ordenado por tipo de pieza y sus herramientas como si fueran su escritorio. Ya está en su propio dominio.',
      lay: 'wide', media: ['jairo-portada-d'], ar: '979/440' },
    { id: 'cata', sec: 'webs', name: 'Catalina Silva', kind: 'Portfolio de 3D y animación', year: '2025',
      client: 'Catalina Silva', role: 'Diseño y desarrollo',
      url: 'https://catalinasilva.netlify.app/', host: 'catalinasilva.netlify.app', live: 'https://catalinasilva.netlify.app/', shot: 'img/cata-d.webp',
      desc: 'La hicimos para que pudiera pedir prácticas en estudios de 3D.',
      lay: 'wide', media: ['cata-portada-d'], ar: '979/440',
      quote: ['Siento que realmente me representa como persona.', 'Catalina Silva, 3D y animación'] },
    { id: 'cita', sec: 'figma', name: 'Cita previa sin ayuda', kind: 'App diseñada en Figma', year: '2026',
      client: 'Personas mayores. Concepto personal, no oficial', role: 'Investigación, flujos, wireframes, diseño y prototipo', tools: 'Figma',
      figma: 'https://www.figma.com/design/Aox8IAWurH3wWZhzninJ3l', canvas: 'cita-figma',
      desc: 'Rediseño conceptual de la cita previa de GVA +Salut para que la gente mayor pida cita con el médico sola.',
      tall: ['cita-bienvenida', 'cita-inicio', 'cita-quien', 'cita-cuando', 'cita-hora', 'cita-revisa', 'cita-cita', 'cita-mis-citas'],
      clips: [['cita-arranque', 'Al abrir la app, el logo oficial entra y sube justo a su sitio en la bienvenida.']],
      gal: ['img/figma/cita-portada.webp', 'img/figma/cita-flujo.webp', 'img/figma/cita-idiomas.webp'] },
    { id: 'justo', sec: 'figma', name: 'Justo', kind: 'App diseñada en Figma', role: 'UX/UI y prototipo en Figma', tools: 'Figma',
      figma: 'https://www.figma.com/design/9rGtyGbIO9ybLslENWOWLu/proyecto-1?node-id=75-1054', canvas: 'justo-figma',
      desc: 'App para no desperdiciar comida: te da ideas de recetas con lo que ya tienes en casa y te hace la lista por pasillos del súper.',
      tall: ['justo-bienvenida', 'justo-hoy', 'justo-plato', 'justo-cocinar', 'justo-lista', 'justo-logros'] },
    { id: 'chia', sec: 'figma', name: 'Chía', kind: 'App diseñada en Figma', role: 'UX/UI y prototipo en Figma', tools: 'Figma',
      figma: 'https://www.figma.com/design/C6iQ2MRf1XWpKnOwZ7gpjN/chia-app', canvas: 'chia-figma',
      desc: 'App para cuidar a tu perrita cumpliendo tus propios hábitos: agua, paseo, comida y estudio. Cada hábito da semillas para vestirla.',
      tall: ['chia-login', 'chia-bienvenida', 'chia-inicio', 'chia-habitos', 'chia-paseito', 'chia-noche', 'chia-armario', 'chia-perfil'] },
    { id: 'dtr', sec: 'figma', name: 'DTR', kind: 'Tienda online diseñada en Figma', role: 'UX/UI y prototipo en Figma', tools: 'Figma',
      figma: 'https://www.figma.com/proto/O1BYlgEZKLjiQEM1RxontS/Web-Detroit?node-id=13-2&starting-point-node-id=534%3A1999', canvas: 'dtr-figma',
      desc: 'Tienda online de una marca de ropa inventada: home, colecciones, producto, carrito, favoritos y login.',
      clips: [['dtr-inicio', 'La home entera, de arriba abajo.']],
      gal: ['img/figma/dtr-editorial.webp', 'img/figma/dtr-menu.webp', 'img/figma/dtr-hoodies.webp', 'img/figma/dtr-jersey.webp', 'img/figma/dtr-jeans.webp', 'img/figma/dtr-cesta.webp', 'img/figma/dtr-favoritos.webp', 'img/figma/dtr-checkout.webp', 'img/figma/dtr-buscar.webp', 'img/figma/dtr-perfil.webp'] },
    { id: 'vora', sec: 'marca', name: 'Vora', kind: 'Identidad de marca', year: '2024', role: 'Naming, logo, carta, señalética y merch', tools: 'Illustrator, Photoshop',
      cover: { pb: '#AB4729', logo: 'img/logos/vora.svg' },
      desc: 'Beach club en El Saler. "Vora" significa orilla en valenciano: hice el nombre, el logo, la carta, la señalética y el merch.',
      gal: ['img/v6/vora-entrada.webp', 'img/v6/vora-carta.webp', 'img/v6/vora-luz.webp', 'img/v6/vora-carta-abierta.webp', 'img/v6/vora-llevar.webp', 'img/v6/vora-bolsa.webp', 'img/v6/vora-mantel.webp'] },
    { id: 'cafe', sec: 'marca', name: 'Café del Sur', kind: 'Identidad de marca', year: '2024', role: 'Rediseño de marca y packaging', tools: 'Illustrator, Photoshop',
      cover: { pb: '#FBE9D6', logo: 'img/logos/cafe.svg' },
      desc: 'Una marca de café con una imagen muy anticuada. La rediseñé para que pareciera un café de especialidad.',
      gal: ['img/cafe-2.webp?v=2', 'img/cafe-1.webp?v=2', 'img/cafe-3.webp?v=2'] },
    { id: 'nidoo', sec: 'marca', name: 'Nidoo', kind: 'Identidad de marca', year: '2024', role: 'Marca, personajes, papelería y logo animado', tools: 'Illustrator, After Effects',
      cover: { pb: '#2D1B7F', logo: 'img/logos/nidoo.svg' },
      desc: 'Un estudio de diseño digital: la marca, los personajes, la papelería y la web.',
      clips: [['nidoo-logo', 'El logo, animado.']], gal: ['img/nidoo-2.webp?v=3', 'img/nidoo-1.webp?v=3', 'img/nidoo-3.webp?v=3', 'img/v6/nidoo-post.webp'] }
  ];


  /* ---------- cada caso como problema y solución, con 2 o 3 decisiones de una línea ---------- */
  /* notas de cada wireframe, en el mismo orden que los números */
  var WF = {"nails": ["Barra de temporada: cuenta las citas libres antes de Navidad para animar a reservar.", "\"Reservar cita\" siempre a la vista. Cambio ES / EN en el menú: el estudio está en Texas.", "Probador: la clienta elige color, forma y acabado antes de reservar y llega con el diseño decidido.", "Fichas del look con trabajos reales: cada una se abre con todos sus detalles.", "Gift cards con nombre, mensaje y color, que se pagan con Square.", "Cierre con una sola acción: reservar."], "kronox": ["Estética oscura de cine, para que mande el vídeo.", "Portada con su showreel a pantalla completa: el trabajo habla primero.", "Videoclips en 16:9. Los sube él desde su panel pegando el enlace de YouTube; el título se coge solo.", "Fotos, textos, tarifas y reseñas también se cambian desde el panel, incluso desde el móvil."], "nacar": ["Buscador, idioma, cuenta, favoritos y cesta siempre arriba. Seis idiomas desde el mismo menú.", "Novedades con favorito, nombre y precio en cada prenda.", "Garantías antes del pie: pago seguro, envío gratis y devoluciones."], "cebritart": ["En valenciano y en castellano: el cambio está en el menú.", "La web es su taller: cada sección es un rincón de un taller real.", "La pared de láminas, con filtros por serie.", "Al bajar se hace de noche en València y llegan los fuegos.", "En la capilla puedes encenderle una vela a la Virgen.", "En la mesa de dibujo eliges una de sus ilustraciones y la coloreas.", "Los encargos se piden rellenando un albarán, paso a paso."], "amigos": ["Ligera: carga aunque la conexión sea mala.", "Una pestaña por tarea: necesidades, venta, acopio y locales y donantes.", "Filtro por ubicación para ver lo que hay cerca.", "Lo primero que se ve: publicar y donar."], "zk": ["Misma base que Kronox con otra estética: blanco y negro y un solo color de acento.", "Sus trabajos lo primero, en cuadrícula de vídeo."], "jairo": ["CV y contacto desde la portada: pensado para quien contrata.", "Un proyecto destacado, con cómo está hecho.", "El trabajo ordenado por tipo: videoclips, motion, 3D e identidad.", "Sus herramientas presentadas como su escritorio."], "cata": ["Su personaje la acompaña por toda la web.", "Una sección por disciplina: animación, 3D, identidad, vídeo y web.", "Cada modelo 3D se puede ver en sólido o en wireframe.", "Sus programas como su estuche: Blender, Cinema 4D, Animate, Procreate e Illustrator."]};
  var CASE = {
    nails: { reto: 'Que las clientas vieran su trabajo, eligieran su manicura y reservaran sin tener que escribirle.', sol: 'Web propia con probador de manicura, reservas, gift cards que se pagan con Square y versión en inglés.',
      dec: ['Probador antes de reservar: la clienta llega sabiendo color, forma y acabado.', 'Fichas del look con trabajos reales: convencen más que cualquier texto.', 'Español e inglés, porque su estudio está en Texas.'] },
    kronox: { reto: 'Un director de videoclips que quería actualizar su web sin depender de nadie.', sol: 'Su web y un panel propio para subir videoclips, fotos, textos, tarifas y reseñas.',
      dec: ['Pega el enlace de YouTube y el título se coge solo.', 'Estética oscura de cine, para que manden sus vídeos.', 'Panel con pestañas sencillas que también se usa desde el móvil.'] },
    nacar: { reto: 'Vender ropa en seis idiomas desde una tienda sencilla de usar.', sol: 'Tema de Shopify propio en seis idiomas, con cesta lateral y cambio de idioma en el menú.',
      dec: ['La cesta se abre a un lado: nadie pierde la página en la que estaba.', 'El idioma se cambia desde el mismo menú.', 'Tonos tierra y mucha foto: la ropa es la protagonista.'] },
    cebritart: { reto: 'Que un ilustrador fallero tuviera una web tan artesanal como sus dibujos.', sol: 'Una web que es su taller, donde se puede jugar: colorear sus ilustraciones y dejarle una vela a la Virgen.',
      dec: ['En la mesa de dibujo puedes colorear sus ilustraciones.', 'En la capilla puedes dejarle una vela a la Virgen.', 'Al bajar se hace de noche en València y llegan los fuegos.'] },
    amigos: { reto: 'Organizar la ayuda tras los terremotos en Venezuela, con conexiones muy malas.', sol: 'App web ligera para publicar necesidades y coordinar acopio, locales, donantes y voluntarios.',
      dec: ['Una pestaña por tarea: necesidades, venta, acopio y locales y donantes.', 'Cada necesidad se marca como comprada y recibida, con mapa y WhatsApp.', 'Ligera para que cargue aunque la conexión sea mala.'] },
    zk: { reto: 'Un portfolio de videoclips con identidad propia.', sol: 'Su web con sus trabajos y quién es, sobre la misma base que Kronox.',
      dec: ['Reutilicé la base de Kronox y cambié toda la estética.', 'Blanco y negro con un único color de acento.'] },
    jairo: { reto: 'Ordenar el trabajo de un editor de vídeo que hace de todo.', sol: 'Un portfolio en su propio dominio, con el trabajo por tipo de pieza y sus herramientas.',
      dec: ['El trabajo ordenado por tipo: videoclips, motion, 3D e identidad.', 'Sus herramientas presentadas como su escritorio.'] },
    cata: { reto: 'Conseguir prácticas en estudios de 3D.', sol: 'Un portfolio que, como dice ella, la representa como persona.',
      dec: ['Secciones por disciplina: animación, 3D, identidad y vídeo.', 'Su personaje acompaña toda la web.'] },
    cita: { reto: 'Solo 3 de cada 10 personas de más de 65 años saben pedir cita médica por internet. Las demás acaban pidiéndosela a un hijo o a una nieta.', sol: 'Un rediseño de la cita previa de GVA +Salut: la primera vez pasas de 12 pasos a 8, y las siguientes a 6.',
      dec: ['Entras escaneando la tarjeta sanitaria, sin SMS ni la fecha de emisión que casi nadie sabe.', 'Una pregunta por pantalla y, antes de confirmar, un resumen con "Cambiar" en cada dato.', 'Letra de 16 px como mínimo, botones grandes, colores que pasan WCAG y "Llamar al centro" en todas las pantallas.', 'En valenciano y en castellano, con el logo oficial sin tocar y el aviso de que es un concepto.'] },
    justo: { reto: 'Se tira mucha comida porque no sabes qué cocinar con lo que tienes en la nevera.', sol: 'Una app que te da ideas de recetas con lo que ya tienes en casa, para aprovecharlo antes de que se estropee.' },
    chia: { reto: 'Cumplir tus propios hábitos cuesta.', sol: 'Una app en la que cada hábito cumplido cuida a tu perrita.' },
    dtr: { reto: 'Diseñar una tienda online completa para una marca de ropa.', sol: 'Home, colecciones, producto, cesta, favoritos, checkout y login, todo prototipado en Figma.' },
    vora: { reto: 'Un beach club en El Saler sin nombre ni imagen.', sol: 'Nombre, logo, carta, señalética y merch.',
      dec: ['"Vora" significa orilla en valenciano.', 'Colores de tierra y mar: teja, oliva y arena.'] },
    cafe: { reto: 'Una marca de café con una imagen muy anticuada.', sol: 'Un rediseño para que parezca un café de especialidad, con su packaging.',
      dec: ['Rojo y crema: sus colores de siempre, más actuales.'] },
    nidoo: { reto: 'Dar identidad a un estudio de diseño digital.', sol: 'Marca, personajes, papelería, web y logo animado.',
      dec: ['Índigo y naranja como colores principales.'] }
  };

  /* ---------- texto que rueda ---------- */
  var roll = function (el) {
    if (el._rl) return; el._rl = 1;
    var t = el.textContent, mk = function () { var s = document.createElement('span'); t.split('').forEach(function (c, i) { var x = document.createElement('i'); x.textContent = c; x.style.setProperty('--i', i); s.appendChild(x); }); return s; };
    var w = document.createElement('span'); w.className = 'rl'; w.setAttribute('aria-hidden', 'true'); w.appendChild(mk()); w.appendChild(mk());
    if (!el.getAttribute('aria-label') && /^(A|BUTTON)$/.test(el.tagName)) el.setAttribute('aria-label', t.trim());
    el.textContent = ''; el.appendChild(w);
  };
  if (!reduce) { $$('[data-roll]').forEach(roll);  }

  /* ---------- hora de Valencia ---------- */
  var clocks = $$('#clock, .clock2');
  var tick = function () { var s; try { s = new Intl.DateTimeFormat('es-ES', { timeZone: 'Europe/Madrid', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date()); } catch (e) { s = ''; } clocks.forEach(function (c) { c.textContent = s; }); };
  tick(); setInterval(tick, 20000);

  /* ---------- scroll con inercia ---------- */
  var lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new window.Lenis({ duration: 1.1, easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); }, smoothWheel: true });
    var raf = function (t) { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf);
    $$('a[href^="#"]').forEach(function (a) { a.addEventListener('click', function (e) { var id = a.getAttribute('href'); if (id.length < 2) return; var t = $(id); if (!t) return; e.preventDefault(); lenis.scrollTo(t, { offset: -10 }); }); });
  }

  /* ---------- carga: el código se escribe y se convierte en la web ---------- */
  var ld = $('#ld');
  var startPage = function () { root.classList.remove('ld-on'); if (lenis) lenis.start(); };
  var hlLater = null;
  if (root.classList.contains('ld-on') && ld) {
    if (lenis) lenis.stop();
    try { sessionStorage.setItem('ld', '1'); } catch (e) {}
    var LN = en
      ? ['<section class="hero">', '  <h1>I design websites', '      and then I build them.</h1>', '</section>', '', '.hero h1 { color: #5A2731; }']
      : ['<section class="hero">', '  <h1>Diseño webs', '      y después las programo.</h1>', '</section>', '', '.hero h1 { color: #5A2731; }'];
    var codeEl = $('#ldCode'), done = false, tm = [];
    var rowsL = LN.map(function () { var r = document.createElement('span'); r.className = 'hx-ln'; codeEl.appendChild(r); return r; });
    var finish = function () {
      if (done) return; done = true; tm.forEach(clearTimeout);
      ld.classList.add('build');
      setTimeout(function () { ld.classList.add('out'); startPage(); setTimeout(function () { ld.remove(); }, 900); }, reduce ? 0 : 520);
    };
    $('#ldSkip').addEventListener('click', finish);
    addEventListener('keydown', function kd(e) { if (e.key === 'Escape' || e.key === 'Enter') { removeEventListener('keydown', kd); finish(); } });
    hlLater = function () {
      if (reduce) { rowsL.forEach(function (r, i) { r.innerHTML = hl(LN[i]) || ' '; }); tm.push(setTimeout(finish, 400)); return; }
      var li = 0, ci = 0;
      (function step() {
        if (done) return;
        if (li >= LN.length) { tm.push(setTimeout(finish, 380)); return; }
        var L = LN[li], r = rowsL[li]; r.classList.add('typing');
        ci += 3 + (Math.random() * 3 | 0);
        if (ci >= L.length) { r.innerHTML = hl(L) || ' '; r.classList.remove('typing'); li++; ci = 0; tm.push(setTimeout(step, 40)); }
        else { r.textContent = L.slice(0, ci); tm.push(setTimeout(step, 14)); }
      })();
      tm.push(setTimeout(finish, 3200)); /* nunca más de 3 s */
    };
  } else if (ld) ld.remove();

  /* ---------- cabecera ---------- */
  var hd = $('#hd');
  var onScroll = function () { hd.classList.toggle('solid', window.scrollY > 40); };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- portada: lo diseño, lo programo, funciona ---------- */
  var HXD = [
    { fig: 'Nails by MelyG / Portada', img: 'img/nails-d.webp?v=2', url: 'nailsbymelyg.com', file: 'hero.html',
      layers: ['Portada', 'Nav', 'Hero', 'Título', 'Botón', 'Foto', 'Gift card'], sel: [4, 27, 48, 32],
      code: ['<section class="hero">', '  <h1>Uñas que <em>inspiran</em></h1>', '  <a class="btn" href="reservar.html">', '    Reservar cita', '  </a>', '</section>', '', 'h1 {', '  font-family: var(--serif);', '  font-weight: 500;', '  color: var(--burgundy);', '}', '.hero h1 {', '  font-size: clamp(58px, 10.4vw, 156px);', '}'] },
    { fig: 'Kronox / Inicio', img: 'img/v6/kronox-inicio.webp', url: 'kronoxprod.netlify.app', file: 'index.html',
      layers: ['Inicio', 'Nav', 'Hero', 'Logo', 'Lema', 'Botones', 'Videoclips'], sel: [37, 27, 26, 18],
      code: ['<section class="hero">', '  <img class="hero__logo"', '       src="kronox.svg" alt="Kronox">', '  <p class="hero__lema">', '    Director · Filmmaker · Op. cámara', '  </p>', '  <a class="btn" href="#reserva">', '    Reservar sesión', '  </a>', '</section>'] },
    { fig: 'Nácar Estilismo / Inicio', img: 'img/nacar-d.webp', url: 'tienda de Nácar en Shopify', file: 'portada.liquid',
      layers: ['Inicio', 'Cabecera', 'Portada', 'Título', 'Botón', 'Productos', 'Pie'], sel: [26, 34, 48, 24],
      code: ['<h1 class="portada__t">', '  {{ section.settings.titulo }}', '</h1>', '<a class="btn"', '   href="{{ section.settings.enlace }}">', "  {{ 'general.ver_coleccion' | t }}", '</a>', '', '{% schema %}', '  { "name": "Portada", "settings": [ … ] }', '{% endschema %}'] }
  ];
  var hesc = function (c) { return c === '<' ? '&lt;' : c === '>' ? '&gt;' : '&amp;'; };
  var hl = function (line) {
    if (/^\s*\/\//.test(line)) return '<span class="c-cm">' + line.replace(/[<>&]/g, hesc) + '</span>';
    if (/^[.#\w][^<{]*\{\s*$/.test(line) || /^\}\s*$/.test(line)) return '<span class="c-fn">' + line.replace(/[<>&]/g, hesc) + '</span>';
    return line.replace(/("[^"]*"|'[^']*')|(\{\{.*?\}\}|\{%.*?%\})|(<\/?[\w-]+|\/?>)|\b(const|await|async|function|new)\b|([<>&])/g, function (m, st, lq, tg, kw, ch) {
      if (st) return '<span class="c-st">' + st.replace(/[<>&]/g, hesc) + '</span>';
      if (lq) return '<span class="c-lq">' + lq.replace(/[<>&]/g, hesc) + '</span>';
      if (tg) return '<span class="c-tg">' + tg.replace(/[<>&]/g, hesc) + '</span>';
      if (kw) return '<span class="c-kw">' + kw + '</span>';
      return hesc(ch);
    });
  };
  if (hlLater) hlLater();

  (function () {
    var stage = $('#hxStage'); if (!stage) return;
    var hx = stage.parentNode, hero = $('#top'), started = false;
    var DW = 5000, cur = -1, timers = [], vis = true, auto = true, first0 = false;
    var picks = $$('.hx-pick button'), wins = $$('.hx-w', stage), sel = $('.hx-sel', stage), code = $('#hxCode');
    var figI = $('#hxFigI'), webA = $('#hxWebI'), webB = $('#hxWebI2'), url = $('#hxUrl');
    var layers = $$('.hx-layers li', stage), figT = $('#hxFigT'), codeT = $('#hxCodeT');
    HXD.forEach(function (d) { var im = new Image(); im.src = d.img; });
    var later = function (fn, ms) { timers.push(setTimeout(fn, ms)); };
    var stop = function () { timers.forEach(clearTimeout); timers = []; };
    var typeCode = function (lines, done) {
      code.innerHTML = ''; var rows = lines.map(function () { var r = document.createElement('span'); r.className = 'hx-ln'; code.appendChild(r); return r; });
      if (reduce) { rows.forEach(function (r, i) { r.innerHTML = hl(lines[i]) || ' '; }); if (done) done(); return; }
      var li = 0, ci = 0;
      (function step() {
        if (li >= lines.length) { if (done) done(); return; }
        var L = lines[li], r = rows[li]; r.classList.add('typing');
        ci += 3 + (Math.random() * 3 | 0);
        if (ci >= L.length) { r.innerHTML = hl(L) || ' '; r.classList.remove('typing'); li++; ci = 0; later(step, 35); }
        else { r.textContent = L.slice(0, ci); later(step, 12); }
      })();
    };
    var typeUrl = function (t) { t = T(t); if (reduce) { url.textContent = t; return; } var i = 0; url.textContent = ''; (function s() { i++; url.textContent = t.slice(0, i); if (i < t.length) later(s, 28); })(); };
    var setSel = function (d) { ['--sl', '--st', '--sw', '--sh'].forEach(function (k, i) { sel.style.setProperty(k, d.sel[i] + '%'); }); };
    var tabs = function (i) {
      picks.forEach(function (b, k) { b.classList.remove('on', 'done'); b.setAttribute('aria-pressed', String(k === i)); if (k < i) b.classList.add('done'); });
      void picks[i].offsetWidth; picks[i].style.setProperty('--dw', (cur < 0 || first0 ? DW + 1600 : DW) + 'ms'); picks[i].classList.add('on');
      if (!auto) picks[i].classList.add('done');
      /* la línea de progreso del borde de la ventana */
      var pr = $('#hxProg'); if (pr) { pr.classList.remove('on'); void pr.offsetWidth; pr.style.setProperty('--dw', (cur < 0 || first0 ? DW + 1600 : DW) + 'ms'); if (auto && !reduce) pr.classList.add('on'); }
    };
    var play = function (i, first) {
      stop(); first0 = !!first; tabs(i); cur = i; var d = HXD[i];
      figT.textContent = d.fig.split(' / ').map(function (x, k) { return k ? T(x) : x; }).join(' / '); codeT.textContent = d.file;
      layers.forEach(function (li, k) { li.textContent = T(d.layers[k]); li.classList.toggle('on', k === 3); });
      setSel(d);
      if (first) {
        figI.src = d.img; webA.src = d.img; url.textContent = '';
        later(function () { wins[0].classList.add('in'); }, reduce ? 0 : 200);
        later(function () { sel.classList.add('in'); }, reduce ? 0 : 900);
        later(function () { wins[1].classList.add('in'); }, reduce ? 0 : 1000);
        later(function () { typeCode(d.code, function () { wins[2].classList.add('in'); later(function () { typeUrl(d.url); }, 300); }); }, reduce ? 0 : 1300);
      } else {
        figI.classList.add('sw'); later(function () { figI.src = d.img; figI.classList.remove('sw'); }, 260);
        code.classList.add('out');
        later(function () {
          code.classList.remove('out');
          typeCode(d.code, function () {
            webB.src = d.img; webB.classList.remove('wipe'); void webB.offsetWidth; webB.classList.add('wipe');
            typeUrl(d.url); later(function () { webA.src = d.img; webB.classList.remove('wipe'); }, 950);
          });
        }, 280);
      }
      if (auto && !reduce) later(function next() { if (!vis || document.hidden) { later(next, 800); return; } play((cur + 1) % HXD.length); }, first ? DW + 1600 : DW);
    };
    picks.forEach(function (b, i) { b.addEventListener('click', function () { auto = false; if (!started) start(); play(i); }); });
    /* pulsar las ventanas pasa a la siguiente web (y sigue sola) */
    stage.addEventListener('click', function () { if (!started) start(); play((cur + 1) % HXD.length); });
    /* el ratón inclina un poco el escenario; al bajar, las ventanas se separan */
    var tx = 0, ty = 0, nx = 0, ny = 0, sp = 0, rf = 0;
    var tk = function () {
      rf = 0; nx += (tx - nx) * .08; ny += (ty - ny) * .08;
      var r = hx.getBoundingClientRect(), p = Math.max(0, Math.min(1, (innerHeight * .25 - r.top) / Math.max(1, r.height)));
      sp += (p - sp) * .2;
      hx.style.setProperty('--nx', nx.toFixed(4)); hx.style.setProperty('--ny', ny.toFixed(4)); hx.style.setProperty('--sp', sp.toFixed(4));
      if (Math.abs(tx - nx) > .001 || Math.abs(ty - ny) > .001 || Math.abs(p - sp) > .001) rf = requestAnimationFrame(tk);
    };
    var kick = function () { if (!rf && !reduce) rf = requestAnimationFrame(tk); };
    if (!reduce && fine) hx.addEventListener('pointermove', function (e) { var r = hx.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width * 2 - 1; ty = (e.clientY - r.top) / r.height * 2 - 1; kick(); });
    hx.addEventListener('pointerleave', function () { tx = 0; ty = 0; kick(); });
    addEventListener('scroll', kick, { passive: true });
    new IntersectionObserver(function (es) { vis = es[0].isIntersecting; }, { threshold: .1 }).observe(hx);
    var start = function () { if (started) return; started = true; play(0, true); };
    var ready = function () { if (!root.classList.contains('ld-on')) { start(); mo.disconnect(); } };
    var mo = new MutationObserver(ready); mo.observe(root, { attributes: true, attributeFilter: ['class'] }); ready();
  })();

  /* ---------- los bloques: entran como boceto de Figma y se rellenan con el vídeo ---------- */
  var box = function (label, tag, ar, inner, cls) {
    return '<div class="bx"><p class="bx-l"><span>' + esc(label) + '</span>' + (tag ? '<b>' + esc(tag) + '</b>' : '') + '</p><div class="bx-f" style="--ar:' + ar + '"><div class="bx-v' + (cls ? ' ' + cls : '') + '"' + (inner.pb ? ' style="--pb:' + inner.pb + '"' : '') + '>' + inner.h + '</div></div></div>';
  };
  var lay = function (p) {
    var n = T(p.name), m = p.media;
    if (p.lay === 'three') return box(n + ' / ' + T('Escritorio'), '1440 px', '620/388', { h: vtag(m[0]) }) + box(T('Tablet'), '834 px', '834/1112', { h: vtag(m[1]) }) + box(T('Móvil'), '390 px', '390/844', { h: vtag(m[2]) });
    if (p.lay === 'kronox') return box(n + ' / ' + T('Portada'), '1440 px', '979/420', { h: vtag(m[0]) }) + box(n + ' / ' + T('Tablet'), '834 px', '650/406', { h: vtag(m[1]) }) + box(n + ' / ' + T('Panel en el móvil'), '', '309/406', { h: phone(m[2]), pb: '#101011' }, 'tint');
    if (p.lay === 'nacar') return box(n + ' / ' + T('Escritorio'), '1440 px', '740/462', { h: vtag(m[0]) }) + box(T('Móvil'), '390 px', '219/462', { h: phone(m[1]), pb: p.tint }, 'tint');
    if (p.lay === 'amigos') return box(n + ' / ' + T('Móvil'), '390 px', '979/600', { h: phone(m[0]) + phone(m[1]), pb: p.tint }, 'duo');
    return box(n + ' / ' + T('Portada'), '1440 px', p.ar || '979/420', { h: vtag(m[0]) });
  };
  var link = function (p) {
    var a = '<button type="button" class="lnk" data-open="' + p.id + '">' + esc(T('Ver caso')) + '</button>';
    if (p.url) a += '<a class="lnk ext" href="' + p.url + '" target="_blank" rel="noopener" aria-label="' + esc(T('Visitar la web') + ': ' + T(p.name)) + '">' + esc(T('Visitar la web')) + ' ↗</a>';
    return a;
  };
  var idx = function (id) { for (var k = 0; k < P.length; k++) if (P[k].id === id) return k; return -1; };
  var webs = $('#pjWebs'), figs = $('#pjFigma'), brands = $('#pjMarca');
  P.forEach(function (p, i) {
    if (p.sec === 'webs') {
      var a = document.createElement('article'); a.className = 'pj'; a.id = 'p-' + p.id;
      a.innerHTML = '<div class="pj-m"><h3>' + esc(T(p.name)) + '</h3><p class="pj-k">' + esc(T(p.kind)) + '</p>' + (p.year ? '<p class="pj-y">' + p.year + '</p>' : '') + '<p class="pj-a">' + link(p) + '</p></div>' +
        '<div class="pj-v lay-' + p.lay + '" data-open="' + p.id + '" role="link" tabindex="-1" aria-label="' + esc(T('Ver caso') + ': ' + T(p.name)) + '">' + lay(p) + '</div>';
      webs.appendChild(a);
    } else {
      var c = document.createElement('article'); c.className = 'card'; c.id = 'p-' + p.id;
      var inner = p.cover ? box(T(p.name) + ' / Logo', '', '4/3', { h: '<img src="' + p.cover.logo + '" alt="" loading="lazy">', pb: p.cover.pb }, 'logo')
        : box(T(p.name) + ' / ' + T('Lienzo de Figma'), '', '1/1', { h: vtag(p.canvas) }, 'canvas');
      c.innerHTML = '<div data-open="' + p.id + '">' + inner + '</div><h3>' + esc(T(p.name)) + '</h3><p>' + esc(T(p.kind)) + (p.year ? ', ' + p.year : '') + '</p>' + '<button type="button" class="lnk" data-open="' + p.id + '">' + esc(T('Ver caso')) + '</button>';
      (p.sec === 'figma' ? figs : brands).appendChild(c);
    }
  });
  /* ---------- logos animados: cada marca entra a su manera ----------
     Vora: el sol amanece desde la orilla y las letras suben como una ola.
     Café del Sur: la hoja brota y las letras caen como cuando se sirve el café.
     Nidoo: las dos piezas del símbolo llegan de lados opuestos y anidan; las letras entran detrás. */
  var NS = 'http://www.w3.org/2000/svg', svgCache = {};
  var wrap = function (el, role, d) { var g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'u r-' + role); g.style.setProperty('--d', Math.round(d)); el.parentNode.insertBefore(g, el); g.appendChild(el); return g; };
  var bx = function (el) { try { return el.getBBox(); } catch (e) { return { x: 0, y: 0, width: 0, height: 0 }; } };
  var group = function (parent, role, d) { var g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'u r-' + role); g.style.setProperty('--d', d); while (parent.firstChild) g.appendChild(parent.firstChild); parent.appendChild(g); return g; };
  var setup = {
    /* Vora: el sol sale de la orilla, las letras suben de izquierda a derecha y después aparece \"Beach club\" */
    vora: function (svg) {
      var sol = $('#sol', svg), vb = svg.viewBox.baseVal;
      if (sol) {
        var b = sol.getBBox(), cx = b.x + b.width / 2, cy = b.y + b.height, R = Math.hypot(b.width / 2, b.height) * 1.05;
        var cp = document.createElementNS(NS, 'clipPath'); cp.id = 'vsun' + Math.random().toString(36).slice(2, 7);
        var c = document.createElementNS(NS, 'circle'); c.setAttribute('cx', cx); c.setAttribute('cy', cy); c.setAttribute('class', 'sun-c'); c.style.setProperty('--R', R + 'px');
        cp.appendChild(c); svg.insertBefore(cp, svg.firstChild); sol.setAttribute('clip-path', 'url(#' + cp.id + ')');
        sol.classList.add('sun'); sol.style.setProperty('--oy', (cy - vb.y) + 'px'); sol.style.setProperty('--ox', (cx - vb.x) + 'px');
      }
      $$('#nombre > path', svg).map(function (p) { return { p: p, x: bx(p).x }; }).sort(function (a, b) { return a.x - b.x; })
        .forEach(function (o, i) { wrap(o.p, 'rise', 420 + i * 70); });
      var lm = $('#lema', svg); if (lm) group(lm, 'rise', 900);
    },
    /* Nidoo: las dos piezas del símbolo aparecen y encajan; después entra la palabra */
    nidoo: function (svg) {
      var e = $('#s-ese > path', svg), c = $('#s-color', svg);
      if (c) wrap(c, 'pop', 0); if (e) wrap(e, 'pop', 140);
      var lt = $('#letras', svg); if (lt) group(lt, 'rise', 420);
    },
    /* Café del Sur: brota la hoja y después sube el nombre entero */
    cafe: function (svg) {
      var els = $$('path, use', svg).filter(function (el) { return !el.closest('defs, clipPath'); });
      var boxes = els.map(function (el) { var r = bx(el), m = el.getCTM && el.getCTM(); var cy = r.y + r.height / 2, y = m ? m.f + cy * m.d + (r.x + r.width / 2) * m.b : cy; return { el: el, y: y }; });
      var top = Math.min.apply(null, boxes.map(function (b) { return b.y; })), bot = Math.max.apply(null, boxes.map(function (b) { return b.y; }));
      boxes.forEach(function (b) { var leaf = (b.y - top) / Math.max(1, bot - top) < .18; wrap(b.el, leaf ? 'leaf' : 'rise', leaf ? 0 : 320); });
    }
  };
  var inlineLogo = function (img) {
    var u = img.getAttribute('src'); if (!/\.svg$/.test(u)) return;
    var brand = (u.match(/([\w-]+)\.svg$/) || [])[1];
    (svgCache[u] = svgCache[u] || fetch(u).then(function (r) { return r.text(); })).then(function (t) {
      var w = document.createElement('div'); w.innerHTML = t; var svg = w.querySelector('svg'); if (!svg) return;
      svg.removeAttribute('width'); svg.removeAttribute('height'); svg.setAttribute('aria-hidden', 'true');
      svg.setAttribute('class', 'lg lg-' + brand);
      img.parentNode.replaceChild(svg, img);
      /* se colocan primero para poder medir las piezas */
      try { if (setup[brand]) setup[brand](svg); } catch (e) {}
    }).catch(function () {});
  };
  var logos = function (scope) { $$('.bx-v.logo > img, .case-hero.logo > img, .case-next-m.logo > img', scope).forEach(inlineLogo); };
  logos(document);

  /* los vídeos solo se cargan cuando se ven, y se paran al salir */
  var play = function (v) { if (!v || reduce) return; if (!v.src) v.src = v.dataset.src; var pp = v.play(); if (pp && pp.catch) pp.catch(function () {}); };
  /* escribe el código línea a línea, con cursor, y lo colorea al acabar cada línea */
  var typeIn = function (pre) {
    var LN = HXD[+pre.dataset.hx].code, rows = $$('.hx-ln', pre), li = 0, ci = 0;
    (function step() {
      if (!pre.isConnected) return;
      if (li >= LN.length) { var cur = document.createElement('span'); cur.className = 'hx-ln typing'; pre.appendChild(cur); return; }
      var L = LN[li], r = rows[li]; r.classList.add('typing');
      if (ci === 0 && r.offsetTop + r.offsetHeight * 2 > pre.scrollTop + pre.clientHeight) pre.scrollTo({ top: r.offsetTop + r.offsetHeight * 2 - pre.clientHeight, behavior: 'smooth' });
      ci += 1 + (Math.random() * 2 | 0);
      if (ci >= L.length) { r.innerHTML = hl(L) || ' '; r.classList.toggle('typing', false); li++; ci = 0; setTimeout(step, li < LN.length && !LN[li].trim() ? 60 : 160); }
      else { r.textContent = L.slice(0, ci); setTimeout(step, 24 + (Math.random() * 30 | 0)); }
    })();
  };
  /* empieza solo si sigue a la vista un momento después (las imágenes de encima cargan tarde y lo empujan) */
  var cio = new IntersectionObserver(function (es) { es.forEach(function (e) { var pre = e.target; if (!e.isIntersecting) return; setTimeout(function () { var r = pre.getBoundingClientRect(); if (pre.dataset.on || r.top > innerHeight * .75 || r.bottom < innerHeight * .2) return; pre.dataset.on = 1; cio.unobserve(pre); typeIn(pre); }, 450); }); }, { threshold: [.45, .8, 1] });
  var vio = new IntersectionObserver(function (es) { es.forEach(function (e) { var v = e.target; if (e.isIntersecting) play(v); else if (!v.paused) v.pause(); }); }, { rootMargin: '120px 0px' });
  var watch = function (scope) { $$('video[data-src]', scope).forEach(function (v) { vio.observe(v); if (reduce && !v.src) { v.preload = 'metadata'; } }); };
  watch(document);
  /* boceto → vídeo, una sola vez por bloque, de izquierda a derecha */
  var bio = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return; bio.unobserve(e.target);
      var bs = $$('.bx', e.target); bs.forEach(function (b, k) { setTimeout(function () { b.classList.add('on'); }, reduce ? 0 : 140 + k * 160); });
    });
  }, { threshold: .28 });
  $$('.pj-v, .card > div').forEach(function (g) { bio.observe(g); });

  /* ---------- el caso ---------- */
  var sheet = $('#sheet'), body = $('#shBody'), lastFocus = null, liveCleanup = null, curCase = -1;
  var live = function (p) {
    var bx = document.createElement('div'); bx.className = 'live';
    if (!p.mobile && matchMedia('(max-width:760px)').matches) p = Object.assign({}, p, { mobile: true });
    bx.innerHTML = '<p class="live-h"><b>' + esc(T('Pruébala tú')) + '</b><span>' + esc(T(p.mobile ? 'Úsala como en el móvil' : 'Estírala desde el tirador para verla en móvil')) + '</span></p>' +
      '<div class="live-st"><div class="live-fr"><div class="live-bar"><i></i><i></i><i></i><span>' + esc(T(p.host)) + '</span></div><div class="live-vp"><img src="' + p.shot + '" alt=""><iframe title="' + esc(T(p.name)) + '" loading="lazy" sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"></iframe><button type="button" class="live-go"><span class="lg-c"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V11m0-1.5a1.5 1.5 0 0 1 3 0V11m0-.5a1.5 1.5 0 0 1 3 0v4.5a6 6 0 0 1-6 6h-1a6 6 0 0 1-4.9-2.5L3.6 15a1.5 1.5 0 0 1 2.3-1.9L9 15.5"/></svg><b>' + esc(T('Entra y pruébala')) + '</b><small>' + esc(T(p.mobile ? 'Toca para navegar por la web real' : 'Haz clic para navegar por la web real')) + '</small></span></button><button type="button" class="live-x">' + esc(T('Salir')) + ' ✕</button></div></div>' +
      (p.mobile ? '' : '<button type="button" class="live-handle" aria-label="' + esc(T('Estirar la web')) + '"><span class="live-px"></span></button>') + '</div>';
    var st = $('.live-st', bx), fr = $('.live-fr', bx), vp = $('.live-vp', bx), ifr = $('iframe', bx), h = $('.live-handle', bx), px = $('.live-px', bx);
    var Vw = p.mobile ? 390 : 1280, W = 0, k = 1, w = 0, H = 0;
    var paint = function (nw) { w = nw; var v = Math.round(w / k); fr.style.width = w + 'px'; vp.style.height = H + 'px'; ifr.style.width = v + 'px'; ifr.style.height = (H / k) + 'px'; ifr.style.transform = 'scale(' + k + ')'; if (h) { h.style.left = (fr.offsetLeft + w) + 'px'; px.textContent = v + ' px'; } };
    var fit = function () { W = st.clientWidth; if (p.mobile) { H = Math.min(680, innerHeight * .75); k = H / 844; paint(Vw * k); } else { k = W / Vw; H = W * .62; paint(W); } };
    ifr.addEventListener('load', function () { if (ifr.getAttribute('src')) vp.classList.add('ok'); });
    setTimeout(function () { ifr.src = p.live; fit(); }, 450);
    requestAnimationFrame(fit); addEventListener('resize', fit);
    if (h) {
      var x0 = 0, w0 = 0;
      h.addEventListener('pointerdown', function (e) { e.preventDefault(); h.setPointerCapture(e.pointerId); x0 = e.clientX; w0 = w; bx.classList.add('drag'); });
      h.addEventListener('pointermove', function (e) { if (!h.hasPointerCapture(e.pointerId)) return; paint(Math.max(360 * k, Math.min(W, w0 + (e.clientX - x0) * 2))); });
      var up = function () { bx.classList.remove('drag'); }; h.addEventListener('pointerup', up); h.addEventListener('pointercancel', up);
      h.addEventListener('keydown', function (e) { var d = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0; if (!d) return; e.preventDefault(); paint(Math.max(360 * k, Math.min(W, w + d * 60 * k))); });
    }
    /* la web incrustada no atrapa el scroll: se usa solo después de pulsar, y siempre hay una salida */
    var go = $('.live-go', bx), xb = $('.live-x', bx); $('.live-bar', bx).appendChild(xb);
    var off = function () { if (!bx.classList.contains('on')) return; bx.classList.remove('on'); document.removeEventListener('pointerdown', outside, true); document.removeEventListener('keydown', esc_); };
    var outside = function (e) { if (!fr.contains(e.target)) off(); };
    var esc_ = function (e) { if (e.key === 'Escape') { off(); go.focus(); } };
    go.addEventListener('click', function () { bx.classList.add('on'); document.addEventListener('pointerdown', outside, true); document.addEventListener('keydown', esc_); });
    xb.addEventListener('click', function () { off(); go.focus(); });
    /* si alguien intenta hacer scroll encima sin entrar, la invitación da un toque */
    var nt; go.addEventListener('wheel', function () { go.classList.remove('nudge'); void go.offsetWidth; go.classList.add('nudge'); clearTimeout(nt); nt = setTimeout(function () { go.classList.remove('nudge'); }, 700); }, { passive: true });
    var lio = new IntersectionObserver(function (es) { if (!es[0].isIntersecting) off(); }, { threshold: .25 }); lio.observe(fr);
    liveCleanup = function () { off(); lio.disconnect(); removeEventListener('resize', fit); ifr.removeAttribute('src'); };
    return bx;
  };
  var heroOf = function (p, el) {
    el.className = 'case-hero'; el.removeAttribute('style');
    if (p.cover) { el.classList.add('logo'); el.style.setProperty('--pb', p.cover.pb); el.innerHTML = '<img src="' + p.cover.logo + '" alt="">'; return; }
    if (p.canvas) { el.classList.add('canvas'); el.innerHTML = vtag(p.canvas); return; }
    if (p.lay === 'amigos') { el.classList.add('logo'); el.style.setProperty('--pb', p.tint); el.innerHTML = '<div class="phones" style="--pb:transparent;margin:0;padding:0;height:100%">' + phone(p.media[0]) + phone(p.media[1]) + '</div>'; return; }
    var small = matchMedia('(max-width:760px)').matches;
    var mob = small && p.media && p.media.filter(function (x) { return /-m(\.mp4)?(\?.*)?$/.test(x) || /-m$/.test(x); })[0];
    if (!mob && small && p.phones) mob = p.phones[0];
    if (mob) { el.classList.add('mob'); el.innerHTML = vtag(mob); return; }
    el.innerHTML = vtag(p.media[0]);
  };
  var thumb = function (p) {
    if (p.cover) return '<span class="case-next-m logo" style="--pb:' + p.cover.pb + '"><img src="' + p.cover.logo + '" alt=""></span>';
    var v = p.canvas || p.media[0]; return '<span class="case-next-m"><img src="' + (poster(v) || p.shot) + '" alt=""></span>';
  };
  /* ---------- al abrir un caso: su código se escribe y la página se construye ---------- */
  /* en UX/UI no se escribe código: el caso se abre como un lienzo de Figma que se va dibujando */
  var buildCanvas = function (p, done) {
    var el = $('#fgb'), cv = $('#fgbCv'), ly = $('#fgbLy'), over = false, tm = [];
    var phone = !!p.tall, imgs = phone ? p.tall.slice(0, 3).map(function (x) { return 'img/figma/' + x + '.webp'; }) : [p.gal[0]];
    $('#fgbFile').textContent = T(p.name);
    cv.className = 'fgb-cv' + (phone ? '' : ' wide'); cv.innerHTML = ''; ly.innerHTML = '';
    imgs.forEach(function (src, k) {
      var nm = (phone ? 'iPhone - ' : 'Desktop - ') + (k + 1);
      var f = document.createElement('div'); f.className = 'fgb-f'; f.style.setProperty('--d', k);
      f.innerHTML = '<span class="fgb-n">' + nm + '</span><div class="fgb-b"><img src="' + src + '" alt=""></div><span class="fgb-s">' + (phone ? '390 × 844' : '1440 × 1024') + '</span>';
      cv.appendChild(f);
      var li = document.createElement('li'); li.style.setProperty('--d', k); li.textContent = nm; ly.appendChild(li);
    });
    el.classList.remove('done', 'out'); el.classList.add('on');
    var finish = function () {
      if (over) return; over = true; tm.forEach(clearTimeout); el.removeEventListener('click', finish);
      el.classList.add('done');
      setTimeout(function () { done(); el.classList.add('out'); setTimeout(function () { el.classList.remove('on', 'done', 'out'); }, 700); }, 380);
    };
    el.addEventListener('click', finish);
    tm.push(setTimeout(finish, phone ? 2300 : 1800));
  };
  var buildCase = function (p, done) {
    if (p.sec === 'figma') return buildCanvas(p, done);
    var bl = $('#bld'), code = $('#bldCode'), cz = CASE[p.id] || {}, tm = [], over = false;
    var cut = function (t, n) { t = T(t || ''); return t.length > n ? t.slice(0, n - 1) + '…' : t; };
    var file = p.canvas || (p.media && p.media[0]) || p.id;
    var L = ['<article class="caso" id="' + p.id + '">', '  <h1>' + T(p.name) + '</h1>'];
    if (cz.reto) L.push('  <p class="problema">' + cut(cz.reto, 34) + '</p>', '  <p class="solucion">' + cut(cz.sol, 34) + '</p>');
    L.push(p.cover ? '  <img src="' + p.id + '-logo.svg">' : '  <video src="' + String(file).replace(/^video\//, '').replace(/\?.*$/, '') + (/\.mp4$/.test(file) ? '' : '.mp4') + '" autoplay>', '</article>');
    $('#bldTab').textContent = T(p.name) + ' · paulaurbanog.com';
    code.innerHTML = ''; var rows = L.map(function () { var r = document.createElement('span'); r.className = 'hx-ln'; code.appendChild(r); return r; });
    bl.classList.remove('done', 'out'); bl.classList.add('on');
    var finish = function () {
      if (over) return; over = true; tm.forEach(clearTimeout); bl.removeEventListener('click', finish);
      bl.classList.add('done');
      setTimeout(function () { done(); bl.classList.add('out'); setTimeout(function () { bl.classList.remove('on', 'done', 'out'); }, 700); }, 380);
    };
    bl.addEventListener('click', finish);
    var li = 0, ci = 0;
    (function step() {
      if (over) return;
      if (li >= L.length) { tm.push(setTimeout(finish, 260)); return; }
      var Ln = L[li], r = rows[li]; r.classList.add('typing');
      ci += 4 + (Math.random() * 4 | 0);
      if (ci >= Ln.length) { r.innerHTML = hl(Ln) || ' '; r.classList.remove('typing'); li++; ci = 0; tm.push(setTimeout(step, 30)); }
      else { r.textContent = Ln.slice(0, ci); tm.push(setTimeout(step, 11)); }
    })();
    tm.push(setTimeout(finish, 2200));
  };
  var openSheet = function (i) {
    var p = P[i], first = sheet.hidden; curCase = i;
    if (first && !reduce && !openSheet._go) { openSheet._go = true; buildCase(p, function () { openSheet(i); openSheet._go = false; }); return; }
    if (first) lastFocus = document.activeElement;
    if (liveCleanup) { liveCleanup(); liveCleanup = null; }
    $('#shN').textContent = ('0' + (i + 1)).slice(-2) + ' / ' + P.length;
    $('#shK').textContent = T(p.kind);
    $('#shT').innerHTML = '<span>' + esc(T(p.name)) + '</span>';
    heroOf(p, $('#shHero'));
    var cz = CASE[p.id] || {};
    $('#shSum').innerHTML = cz.reto ? '<div class="sum-c"><span>' + esc(T('El problema')) + '</span><p>' + esc(T(cz.reto)) + '</p></div><div class="sum-c"><span>' + esc(T('La solución')) + '</span><p>' + esc(T(cz.sol)) + '</p></div>' : '';
    var meta = [];
    if (p.client) meta.push([T(p.sec === 'webs' ? 'Cliente' : 'Para'), T(p.client)]);
    meta.push([T('Qué hice'), T(p.role)]);
    if (p.year) meta.push([T('Año'), p.year]);
    if (p.tools) meta.push([T('Herramientas'), p.tools]);
    $('#shMeta').innerHTML = meta.map(function (m) { return '<div><dt>' + esc(m[0]) + '</dt><dd>' + esc(m[1]) + '</dd></div>'; }).join('');
    $('#shAct').innerHTML = p.url ? '<a class="btnw" href="' + p.url + '" target="_blank" rel="noopener">' + esc(T('Visitar la web')) + ' ↗</a>' : p.figma ? '<a class="btnw" href="' + p.figma + '" target="_blank" rel="noopener">' + esc(T('Abrir en Figma')) + ' ↗</a>' : '';
    /* el cuerpo: vídeos de lo importante, del diseño a la web, móviles, resultado, la web en vivo, imágenes */
    var h = '', more = '';
    (p.clips || []).forEach(function (c, k) { h += '<figure class="clip' + (k % 2 ? ' r' : '') + (k === 2 ? ' full' : '') + '"><div class="clip-f">' + vtag(c[0]) + '</div><figcaption>' + esc(T(c[1])) + '</figcaption></figure>'; });
    if (cz.dec) h += '<section class="dec"><h3 class="case-h3">' + esc(T('Decisiones')) + '</h3><ol>' + cz.dec.map(function (d) { return '<li>' + esc(T(d)) + '</li>'; }).join('') + '</ol></section>';
    if (p.lh || p.quote) {
      h += '<div class="res">' + (p.lh ? '<div class="res-n">' + [T('Accesibilidad'), T('Buenas prácticas'), 'SEO'].map(function (l, k) { return '<div><b>' + p.lh[k] + '</b><span>' + esc(l) + '</span></div>'; }).join('') + '</div><p class="res-x">' + esc(T('Notas de Lighthouse en móvil.')) + '</p>' : '') +
        (p.quote ? '<blockquote class="res-q">\"' + esc(T(p.quote[0])) + '\"<cite>' + esc(T(p.quote[1])) + '</cite></blockquote>' : '') + '</div>';
    }
    if (WF[p.id]) more += '<section class="wf"><h3 class="case-h3">' + esc(T('Wireframes')) + '</h3><p class="wf-x">' + esc(T(p.id === 'amigos' ? 'La estructura en el móvil, con las decisiones numeradas.' : 'La estructura en escritorio y en móvil, con las decisiones numeradas.')) + '</p><h4 class="wf-nh">' + esc(T('Las decisiones')) + '</h4><ol class="wf-n">' + WF[p.id].map(function (t) { return '<li>' + esc(T(t)) + '</li>'; }).join('') + '</ol><a class="wf-f" href="img/wf/' + p.id + '.webp" target="_blank" rel="noopener" aria-label="' + esc(T('Abrir los wireframes a tamaño completo')) + '"><picture><source media="(max-width: 700px)" srcset="img/wf/' + p.id + '-m.webp?v=2"><img src="img/wf/' + p.id + '.webp" alt="' + esc(T('Wireframes de') + ' ' + T(p.name)) + '" loading="lazy"></picture></a></section>';
    if (p.steps) {
      var d0 = p.steps, hxd = HXD[d0.hx];
      more += '<section class="cs"><h3 class="case-h3">' + esc(T('Del diseño a la web')) + '</h3><div class="cs-g">' +
        '<div class="cs-s"><p>1 ' + esc(T('Lo diseño')) + '</p><div class="cs-c cs-tile" style="--tb:' + d0.tb + ';--tc:' + d0.tc + ";--fd:'" + d0.fd + "',serif;--fs:'" + d0.fs + "',sans-serif;--bt:" + d0.pal[0] + ';--btc:' + d0.tb + '"><div class="cs-sw">' + d0.pal.map(function (c) { return '<i style="--c:' + c + '"></i>'; }).join('') + '</div><div class="cs-ty"><b>Aa</b><span>' + esc(T('Títulos')) + ': ' + d0.fn[0] + '<br>' + esc(T('Texto')) + ': ' + d0.fn[1] + '</span></div>' + (d0.btn ? '<span class="cs-btn">' + esc(T(d0.btn)) + '</span>' : '<span></span>') + '</div></div>' +
        '<div class="cs-s"><p>2 ' + esc(T('Lo programo')) + '</p><pre class="cs-c cs-code" data-hx="' + d0.hx + '">' + hxd.code.map(function (l) { return '<span class="hx-ln">' + (hl(l) || ' ') + '</span>'; }).join('') + '</pre></div>' +
        '<div class="cs-s"><p>3 ' + esc(T('Funciona')) + '</p><div class="cs-c cs-web"><div class="cs-wb"></div><img src="' + p.shot + '" alt="" loading="lazy"></div></div></div></section>';
    }
    if (p.phones) more += '<div class="phones" style="--pb:' + p.pb + '">' + p.phones.map(phone).join('') + '</div>';
    var tall = p.tall ? '<div class="tall" style="--n:' + (p.tall.length >= 8 ? 4 : Math.min(3, p.tall.length)) + '">' + p.tall.map(function (x) { return '<img src="img/figma/' + x + '.webp" alt="" loading="lazy">'; }).join('') + '</div>' : '';
    var gal = p.gal ? (function () { var cl = ['g-a', 'g-b', 'g-c', 'g-d', 'g-e']; return '<div class="gal">' + p.gal.map(function (x, k) { var c = cl[k % 5]; if (k === p.gal.length - 1 && (c === 'g-b' || c === 'g-d')) c = 'g-a'; return '<figure class="' + c + '"><img src="' + x + '" alt="" loading="lazy"></figure>'; }).join('') + '</div>'; })() : '';
    /* en marcas y en Figma, las imágenes son el trabajo: se ven siempre; en las webs van dentro del proceso */
    if (p.sec === 'webs') more += tall + gal; else h += tall + gal;
    body.innerHTML = h;
    if (p.live) body.appendChild(live(p));
    else if (p.liveVid) { var lv = document.createElement('div'); lv.className = 'live'; lv.innerHTML = '<p class="live-h"><b>' + esc(T('La tienda en línea')) + '</b><span>' + esc(T('Shopify no deja verla dentro de otra web: aquí la recorro y puedes abrirla tú.')) + '</span></p><div class="live-st"><a class="live-fr" href="' + p.url + '" target="_blank" rel="noopener"><div class="live-bar"><i></i><i></i><i></i><span>zkzt1f-s1.myshopify.com ↗</span></div><div class="live-vp lv-v">' + vtag(p.liveVid, true) + '</div></a></div>'; body.appendChild(lv); }
    if (more) { var dt = document.createElement('details'); dt.className = 'proc'; dt.innerHTML = '<summary><span>' + esc(T('Ver proceso completo')) + '</span><i aria-hidden="true">+</i></summary><div class="proc-in">' + more + '</div>'; body.appendChild(dt); }
    /* el código de \"Lo programo\" se escribe solo cuando llega a la vista */
    if (!reduce) $$('.cs-code[data-hx]', body).forEach(function (pre) { $$('.hx-ln', pre).forEach(function (r) { r.innerHTML = ''; }); cio.observe(pre); });
    var nx = P[(i + 1) % P.length]; $('#shNextT').textContent = T(nx.name); $('#shNextM').outerHTML = thumb(nx).replace('<span class="case-next-m', '<span id="shNextM" class="case-next-m');
    watch(sheet); logos(sheet);
    var pane = $('.case-p', sheet);
    if (first) { sheet.hidden = false; if (lenis) lenis.stop(); root.style.overflow = 'hidden'; pane.scrollTop = 0; requestAnimationFrame(function () { requestAnimationFrame(function () { sheet.classList.add('in'); }); }); setTimeout(function () { $('.case-x', sheet).focus({ preventScroll: true }); }, 80); }
    else { sheet.classList.remove('in'); pane.scrollTop = 0; void sheet.offsetWidth; requestAnimationFrame(function () { sheet.classList.add('in'); }); }
    try { history.replaceState(null, '', '#' + p.id); } catch (e) {}
  };
  /* siguiente proyecto: su imagen crece hasta llenar la pantalla y se convierte en el caso */
  $('#shNext').addEventListener('click', function () {
    var nx = (curCase + 1) % P.length, m = $('#shNextM');
    if (reduce || !m) { openSheet(nx); return; }
    var r = m.getBoundingClientRect(), c = m.cloneNode(true); c.removeAttribute('id'); c.classList.add('fly');
    c.style.cssText += ';position:fixed;left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;height:' + r.height + 'px;margin:0;z-index:130;aspect-ratio:auto';
    document.body.appendChild(c);
    requestAnimationFrame(function () { requestAnimationFrame(function () {
      c.style.transition = 'left .8s cubic-bezier(.76,0,.24,1),top .8s cubic-bezier(.76,0,.24,1),width .8s cubic-bezier(.76,0,.24,1),height .8s cubic-bezier(.76,0,.24,1),border-radius .8s';
      c.style.left = '0px'; c.style.top = '0px'; c.style.width = innerWidth + 'px'; c.style.height = innerHeight + 'px'; c.style.borderRadius = '0px';
    }); });
    setTimeout(function () { openSheet(nx); c.style.transition = 'opacity .5s ease'; c.style.opacity = '0'; setTimeout(function () { c.remove(); }, 560); }, 820);
  });
  var closeSheet = function () {
    if (sheet.hidden) return; sheet.classList.remove('in');
    $$('video', sheet).forEach(function (v) { v.pause(); vio.unobserve(v); });
    setTimeout(function () { sheet.hidden = true; if (liveCleanup) { liveCleanup(); liveCleanup = null; } body.innerHTML = ''; $('#shHero').innerHTML = ''; }, reduce ? 0 : 800);
    root.style.overflow = ''; if (lenis) lenis.start();
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  };
  $$('[data-close]', sheet).forEach(function (b) { b.addEventListener('click', closeSheet); });
  addEventListener('keydown', function (e) {
    if ($('#bld').classList.contains('on') && (e.key === 'Escape' || e.key === 'Enter')) { $('#bld').click(); return; }
    if (sheet.hidden) return;
    if (e.key === 'Escape') closeSheet();
    if (e.key === 'Tab') { var f = $$('button,a[href],iframe', $('.case-p', sheet)).filter(function (x) { return x.offsetParent; }); if (!f.length) return; var a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
  });
  document.addEventListener('click', function (e) {
    if (e.target.closest('a.ext')) return;
    var o = e.target.closest('[data-open]'); if (!o || o.closest('#sheet')) return;
    var i = idx(o.dataset.open); if (i >= 0) openSheet(i);
  });
  var fromHash = idx(location.hash.slice(1));
  if (fromHash >= 0) setTimeout(function () { root.classList.remove('ld-on'); openSheet(fromHash); }, 300);

  /* ---------- contador fijo mientras recorres las webs ---------- */
  (function () {
    var pjc = $('#pjc'), pjs = $$('#pjWebs .pj'); if (!pjc || !pjs.length) return;
    $('#pjcA').textContent = ('0' + pjs.length).slice(-2);
    var curP = -1, nT = $('#pjcN'), tT = $('#pjcT');
    var setP = function (k) {
      if (k === curP) return; curP = k; nT.textContent = ('0' + (k + 1)).slice(-2);
      tT.classList.add('sw'); setTimeout(function () { tT.textContent = $('h3', pjs[k]).textContent; tT.classList.remove('sw'); }, 180);
    };
    var pio = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) setP(pjs.indexOf(e.target)); }); }, { rootMargin: '-45% 0px -45% 0px' });
    pjs.forEach(function (p) { pio.observe(p); });
    new IntersectionObserver(function (es) { pjc.classList.toggle('on', es[0].isIntersecting); }, { rootMargin: '-30% 0px -30% 0px' }).observe($('#pjWebs'));
  })();

  /* ---------- sobre mí: la frase se enfoca palabra a palabra ---------- */
  var say = $('#say');
  if (say) {
    var full = say.textContent, ws = full.split(/\s+/); say.textContent = '';
    var spans = ws.map(function (w, i) { var s = document.createElement('span'); s.className = 'w'; s.setAttribute('aria-hidden', 'true'); s.textContent = w; say.appendChild(s); if (i < ws.length - 1) say.appendChild(document.createTextNode(' ')); return s; });
    var sayRun = function () { var r = say.getBoundingClientRect(), p = (innerHeight * .85 - r.top) / (r.height + innerHeight * .35); var k = Math.round(Math.max(0, Math.min(1, p)) * spans.length); spans.forEach(function (s, i) { s.classList.toggle('on', i < k); }); };
    var srs = document.createElement('span'); srs.className = 'sr'; srs.textContent = full; say.appendChild(srs);
    if (reduce) spans.forEach(function (s) { s.classList.add('on'); }); else { addEventListener('scroll', sayRun, { passive: true }); sayRun(); }
  }
  $$('.odo').forEach(function (o) {
    var n = o.dataset.n; o.textContent = ''; var sro = document.createElement('span'); sro.className = 'sr'; sro.textContent = n; o.appendChild(sro);
    var ds = n.split('').map(function (ch, i) { var d = document.createElement('span'); d.className = 'dg'; d.setAttribute('aria-hidden', 'true'); for (var k = 0; k < 10; k++) { var x = document.createElement('i'); x.textContent = k; d.appendChild(x); } d.style.transitionDelay = (i * 120) + 'ms'; o.appendChild(d); return [d, +ch]; });
    new IntersectionObserver(function (es, ob) { if (!es[0].isIntersecting) return; ob.disconnect(); ds.forEach(function (x) { x[0].style.transform = 'translateY(-' + x[1] + 'em)'; }); }, { threshold: .4 }).observe(o);
  });
  $$('.sec-h h2').forEach(function (h2) { var m = document.createElement('span'); m.className = 'mi'; while (h2.firstChild) m.appendChild(h2.firstChild); h2.appendChild(m); });
  var rvs = $$('.sec-h, .about-ph, .about-txt, .stats, .talk-q, .mail, .talk-links, .card h3, .card p, .card .lnk');
  rvs.forEach(function (e) { e.classList.add('rv'); });
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .15 });
  rvs.forEach(function (e) { io.observe(e); });

  /* ---------- hablemos: el correo se copia ---------- */
  var toast = $('#toast'), tT = null;
  var note = function (m) { toast.textContent = m; toast.classList.add('on'); clearTimeout(tT); tT = setTimeout(function () { toast.classList.remove('on'); }, 2200); };
  $('#mail').addEventListener('click', function () {
    var m = 'mariaurbanoeu@gmail.com', ok = function () { note(T('¡Copiado! Ya lo tienes en el portapapeles')); $('#mailH').textContent = T('¡Copiado!'); setTimeout(function () { $('#mailH').textContent = T('Pulsa para copiarlo'); }, 2200); };
    if (navigator.clipboard) navigator.clipboard.writeText(m).then(ok, function () { location.href = 'mailto:' + m; }); else location.href = 'mailto:' + m;
  });

  /* ---------- idioma ---------- */
  $('#lang').textContent = en ? 'ES' : 'EN';
  $('#lang').addEventListener('click', function () { var q = new URLSearchParams(location.search); q.set('lang', en ? 'es' : 'en'); q.set('directo', ''); location.search = q.toString(); });
})();
