/* Paula Urbano · v7 */
(function () {
'use strict';
var $ = function (s, c) { return (c || document).querySelector(s); };
var $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
var root = document.documentElement, EN = root.lang === 'en', LG = EN ? 'en' : 'es';
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
var PAGE = document.body.dataset.page || ''; /* en las páginas de caso, el id del proyecto */
var L = function (x) { return x && typeof x === 'object' && !Array.isArray(x) ? (x[LG] != null ? x[LG] : x.es) : x; };
var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

/* ---------- textos fijos ---------- */
var D = {
  skip: 'Skip to content', nWeb: 'Web development', nPerfil: 'Profile', nContacto: 'Contact', nMarcas: 'Brands',
  h1a: 'UX/UI design', h1b: 'and front-end', heroSub: 'Apps designed in Figma, with their research, and websites coded for real clients.',
  bProj: 'See projects', onScreen: 'On screen', seeCase: 'See the case ↓',
  sColor: 'Colour', sType: 'Type', sComp: 'Components', sScreen: 'Screen',
  uxSub: 'From the problem to the screen: research, flows, wireframes and prototype in Figma.',
  webSub: 'Designed in Figma and coded in HTML, CSS and JavaScript.',
  nEst: 'For creatives', estSub: 'Made-to-measure portfolios: each one looks like the person who signs it.',
  mSub: 'Visual identity, from a background in graphic design.',
  st1: 'live websites for clients', st2: 'languages: Spanish and English', st3: 'first websites for clients',
  pfLead: 'Interface design with a background in graphic design, and the code to take it to the web.',
  pfTxt: 'Final year of Multimedia and Digital Arts at the Universidad Católica de Valencia, expected to finish in June 2027. Since 2025, websites for real clients, 7 of them already live: design in Figma, front-end, and Shopify and WordPress themes.',
  tUx: 'Research, flows, wireframes, prototypes, accessibility (WCAG) and Figma', tCode: 'Code', tPlat: 'Platforms', tGraf: 'Graphic design', tLang: 'Languages', tIA: 'AI', tLangV: 'Spanish (native), English (B2)',
  allP: '← All projects',
  copy: 'Click to copy it', write: 'Write an email', dlCv: 'Download CV', close: 'Close'
};
var S = {
  role: { es: 'Rol', en: 'Role' }, tools: { es: 'Herramientas', en: 'Tools' }, year: { es: 'Año', en: 'Year' }, client: { es: 'Cliente', en: 'Client' },
  prob: { es: 'El problema', en: 'The problem' }, ins: { es: 'Lo que se descubrió', en: 'What the research found' }, sol: { es: 'La solución', en: 'The solution' },
  dec: { es: 'Decisiones de diseño', en: 'Design decisions' }, proc: { es: 'Proceso en Figma', en: 'Process in Figma' },
  figma: { es: 'Abrir en Figma ↗', en: 'Open in Figma ↗' }, site: { es: 'Ver la web ↗', en: 'Visit the site ↗' }, demo: { es: 'Probar la demo ↗', en: 'Try the demo ↗' },
  copied: { es: 'Correo copiado', en: 'Email copied' }, screens: { es: 'Pantallas', en: 'Screens' },
  see: { es: 'Ver caso', en: 'See the case' }, figBtn: { es: 'Ver en Figma ↗', en: 'View in Figma ↗' },
  p1: { es: 'Problema', en: 'Problem' }, s1: { es: 'Solución', en: 'Solution' }, client: { es: 'Cliente', en: 'Client' },
  rows: { es: 'Cada problema, su solución', en: 'Each problem, its solution' }, more: { es: 'Además', en: 'Also' },
  prev: { es: 'Caso anterior', en: 'Previous case' }, next: { es: 'Siguiente caso', en: 'Next case' }, all: { es: 'Todos los proyectos', en: 'All projects' }
};
if (EN) {
  $$('[data-t]').forEach(function (e) { if (D[e.dataset.t]) e.textContent = D[e.dataset.t]; });
  $$('[data-cv]').forEach(function (a) { a.href = 'Paula-Urbano-CV-EN.pdf'; });
  document.title = 'Paula Urbano · UX/UI design and front-end';
  $('#lang').textContent = 'ES'; $('#lang').setAttribute('aria-label', 'Español');
  $('#mail').setAttribute('aria-label', 'Copy the email mariaurbanoeu@gmail.com');
}
$('#lang').addEventListener('click', function () {
  var n = EN ? 'es' : 'en'; try { localStorage.setItem('lang', n); } catch (e) {}
  location.href = location.pathname + '?lang=' + n + location.hash;
});

/* ---------- casos UX/UI ---------- */
var FIG = 'img/figma/', PR = 'img/proc/', V = 'video/v6/';
var CASES = [
  { id: 'justo', name: 'Justo', pb: '#F4EEF8',
    kind: { es: 'App para no tirar comida · diseñada en Figma', en: 'An app to stop wasting food · designed in Figma' },
    meta: [['role', { es: 'Investigación, UX/UI y prototipo', en: 'Research, UX/UI and prototype' }], ['tools', 'Figma']],
    prob: { es: 'Fabi, 21 años, estudiante extranjera: "Siempre acabo tirando el queso y las verduras. No quiero planificar la semana, solo saber qué comprar hoy."',
            en: 'Fabi, 21, an international student: "I always end up throwing away the cheese and the vegetables. I do not want to plan the week, I just want to know what to buy today."' },
    ins: { es: 'No necesita cambiar su rutina para ahorrar. Necesita una planificación flexible.',
           en: 'She does not need to change her routine to save money. She needs flexible planning.' },
    sol: { es: 'Al abrir, la app propone qué cocinar en la próxima comida con lo que ya hay en casa, dentro del presupuesto, y guía la receta paso a paso.',
           en: 'On opening, the app suggests what to cook for the next meal with what is already at home, within budget, and guides the recipe step by step.' },
    dec: [{ es: 'La opción recomendada usa lo que caduca antes.', en: 'The recommended option uses what expires first.' },
          { es: 'Los platos que no caben en el presupuesto no aparecen.', en: 'Dishes that do not fit the budget do not appear.' },
          { es: 'La lista de la compra dice en qué súper sale más barato.', en: 'The shopping list says which supermarket is cheaper.' },
          { es: 'Siempre hay una opción sencilla o ya preparada.', en: 'There is always a simple or ready-made option.' }],
    vid: 'justo-flujo-pantalla',
    proc: [['justo-investigacion', { es: 'Investigación', en: 'Research' }, { es: 'Persona y escenario de uso, con un cuestionario a 5 personas.', en: 'Persona and use scenario, with a questionnaire answered by 5 people.' }],
           ['justo-flujo', { es: 'Flujo general', en: 'Overall flow' }, { es: 'Las secciones de la app y sus pantallas.', en: 'The app\'s sections and their screens.' }],
           ['justo-wireframes', { es: 'Wireframes', en: 'Wireframes' }, { es: 'Hoy, Poco tiempo y Sorpréndeme, con sus notas.', en: 'Today, Short on time and Surprise me, with their notes.' }]],
    scr: ['justo-bienvenida', 'justo-hoy', 'justo-plato', 'justo-cocinar', 'justo-lista', 'justo-logros'],
    figma: 'https://www.figma.com/design/9rGtyGbIO9ybLslENWOWLu/proyecto-1?node-id=75-1054' },
  { id: 'cita', short: { es: 'Cita previa', en: 'Appointments' }, name: { es: 'Cita previa sin ayuda', en: 'Doctor\'s appointments, unaided' }, pb: '#EDF2F9',
    kind: { es: 'Rediseño conceptual de GVA +Salut · concepto no oficial', en: 'Concept redesign of GVA +Salut · not official' },
    meta: [['year', '2026'], ['role', { es: 'Investigación, flujos, wireframes, diseño y prototipo', en: 'Research, flows, wireframes, design and prototype' }], ['tools', 'Figma']],
    prob: { es: 'Pedir cita con el médico es lo más básico. Pero solo 3 de cada 10 personas de más de 65 años saben hacerlo por internet, y en la app actual hay 9 pasos antes de ver un solo hueco libre.',
            en: 'Booking a doctor\'s appointment is the most basic thing. Yet only 3 in 10 people over 65 can do it online, and the current app has 9 steps before showing a single free slot.' },
    ins: { es: 'Los datos que pide no los sabe casi nadie, como la fecha de emisión de la tarjeta, y el SMS obliga a salir de la app. Las demás personas acaban pidiéndole la cita a un hijo o a una nieta.',
           en: 'It asks for data almost nobody knows, such as the card\'s issue date, and the SMS forces you out of the app. Everyone else ends up asking a son or a granddaughter to book it.' },
    sol: { es: 'Un rediseño de la cita previa: la primera vez se pasa de 12 pasos a 8, y las siguientes a 6.', en: 'A redesign of the booking flow: the first time goes from 12 steps to 8, and every time after that to 6.' },
    dec: [{ es: 'Se entra escaneando la tarjeta sanitaria, sin SMS ni la fecha de emisión que casi nadie sabe.', en: 'You sign in by scanning your health card, with no SMS and no issue date that almost nobody knows.' },
          { es: 'Una pregunta por pantalla y, antes de confirmar, un resumen con "Cambiar" en cada dato.', en: 'One question per screen and, before confirming, a summary with "Change" next to each detail.' },
          { es: 'Letra de 16 px como mínimo, botones grandes, colores que pasan WCAG y "Llamar al centro" en todas las pantallas.', en: 'Text at 16 px minimum, large buttons, colours that pass WCAG and "Call the health centre" on every screen.' },
          { es: 'En valenciano y en castellano, con el logo oficial sin tocar y el aviso de que es un concepto.', en: 'In Valencian and Spanish, with the official logo untouched and a note saying it is a concept.' }],
    vid: 'cita-flujo-pantalla', steps: 1,
    proc: [['cita-investigacion', { es: 'Investigación', en: 'Research' }, { es: 'De escritorio, sin entrevistas: guía oficial, reseñas, informe de la ONCE y quejas al Síndic.', en: 'Desk research, no interviews: official guide, reviews, an ONCE report and complaints to the Ombudsman.' }],
           ['cita-flujos', { es: 'Flujos', en: 'Flows' }, { es: 'De 12 pasos a 8 la primera vez, y a 6 las siguientes.', en: 'From 12 steps to 8 the first time, and to 6 after that.' }],
           ['cita-accesibilidad', { es: 'Accesibilidad', en: 'Accessibility' }, { es: 'Contraste WCAG 2.1 de cada pareja de colores y tamaños mínimos.', en: 'WCAG 2.1 contrast for every colour pair, and minimum sizes.' }]],
    scr: ['cita-bienvenida', 'cita-tarjeta', 'cita-inicio', 'cita-quien', 'cita-cuando', 'cita-hora', 'cita-revisa', 'cita-cita', 'cita-mis-citas'],
    figma: 'https://www.figma.com/design/Aox8IAWurH3wWZhzninJ3l' }
];
var LB = {}; /* grupos para el visor */
var TOOLK = { 'Figma': 'figma', 'Figma Plugin API': 'figma', 'HTML': 'html', 'CSS': 'css', 'JavaScript': 'js', 'Firebase': 'firebase', 'GSAP': 'gsap', 'Square': 'square', 'TypeScript': 'ts' };
var tools = function (v) { return L(v).split(/,\s*/).map(function (t) { var k = TOOLK[t]; return '<span class="tl-i">' + (k ? '<img src="img/tools/' + k + '.svg" alt="" width="16" height="16">' : '') + esc(t) + '</span>'; }).join(''); };
var meta = function (m) { return '<dl class="meta">' + m.map(function (r) { return '<dt>' + L(S[r[0]]) + '</dt><dd>' + (r[0] === 'tools' ? tools(r[1]) : esc(L(r[1]))) + '</dd>'; }).join('') + '</dl>'; };
var phone = function (v) {
  return '<div class="phone"><div class="ph"><div class="scr"><video muted playsinline loop preload="none" poster="' + V + v + '.webp" data-src="' + V + v + '.mp4"></video></div></div></div>';
};
function steps() {
  var row = function (n, lbl, k) { var d = ''; for (var i = 0; i < 12; i++) d += '<i class="' + (i < n ? 'on' : 'off') + '" style="--d:' + i + '"></i>'; return '<div class="st-r" style="--k:' + k + '"><b>' + n + '</b><span class="st-d">' + d + '</span><span class="st-l">' + lbl + '</span></div>'; };
  return '<div class="st" id="citaSt"><p class="dec-h">' + (EN ? 'Steps to book an appointment' : 'Pasos para pedir una cita') + '</p>' +
    row(12, EN ? 'Today, the first time' : 'Hoy, la primera vez', 0) + row(8, EN ? 'Redesign, the first time' : 'Rediseño, la primera vez', 1) + row(6, EN ? 'Redesign, every time after' : 'Rediseño, las siguientes', 2) + '</div>';
}
var CH = {}, HT = PAGE ? 'h1' : 'h3';
var html = CASES.map(function (c) { return CH[c.id] = (function () {
  LB[c.id + '-p'] = c.proc.map(function (p) { return { src: PR + p[0] + '.webp?v=4', t: L(p[1]) }; });
  LB[c.id + '-s'] = c.scr.map(function (s) { return { src: FIG + s + '.webp?v=4', t: L(c.name), tall: 1 }; });
  return '<article class="case rv" id="' + c.id + '" style="--pb:' + c.pb + '">' +
    '<div class="case-hd"><div><' + HT + ' class="big-t">' + esc(L(c.short || c.name)) + '</' + HT + '><p class="k">' + esc(L(c.kind)) + '</p></div>' + meta(c.meta) + '</div>' +
    (PAGE ? '<p class="tz-b"><a class="btn p" href="' + c.figma + '" target="_blank" rel="noopener">' + L(S.figBtn) + '</a></p>' : '') +
    '<div class="pr"><div class="big"><h4>' + L(S.prob) + '</h4><p>' + esc(L(c.prob)) + '</p></div><div><h4>' + L(S.ins) + '</h4><p>' + esc(L(c.ins)) + '</p></div><div><h4>' + L(S.sol) + '</h4><p>' + esc(L(c.sol)) + '</p></div></div>' +
    (c.steps ? steps() : '') + '<div class="mid">' + phone(c.vid) + '<div><p class="dec-h">' + L(S.dec) + '</p><ul class="dec">' + c.dec.map(function (d) { return '<li>' + esc(L(d)) + '</li>'; }).join('') + '</ul></div></div>' +
    '<div class="proc"><p class="proc-h">' + L(S.proc) + '</p><div class="proc-g">' + c.proc.map(function (p, i) {
      return '<button type="button" class="pcard" data-lb="' + c.id + '-p" data-i="' + i + '"><span class="im"><img src="' + PR + p[0] + '-t.webp" alt="" loading="lazy"></span><b>' + esc(L(p[1])) + '</b><span>' + esc(L(p[2])) + '</span></button>';
    }).join('') + '</div></div>' +
    '<div class="gal" aria-label="' + L(S.screens) + '"><div class="gal-s"><p class="gal-h"><b>' + L(S.screens) + '</b><span>' + c.scr.length + (EN ? ' screens · click to enlarge' : ' pantallas · pulsa para ampliar') + '</span></p><div class="trk">' + c.scr.map(function (s, i) {
      return '<button type="button" data-lb="' + c.id + '-s" data-i="' + i + '"><img src="' + FIG + s + '.webp" alt="" loading="lazy" width="390" height="844"></button>';
    }).join('') + '</div><div class="gal-bar"><i></i></div></div></div>' +
    '<p class="case-ft"><a href="' + c.figma + '" target="_blank" rel="noopener">' + L(S.figma) + '</a></p></article>';
})(); }).join('');

/* Claroscuro, con su prueba en vivo */
LB['cc'] = [{ src: FIG + 'claroscuro-portada.jpg', t: 'Claroscuro' }, { src: FIG + 'claroscuro-antes.jpg', t: EN ? 'Before' : 'Antes' }, { src: FIG + 'claroscuro-despues.jpg', t: EN ? 'After' : 'Después' }];
/* compacto: la prueba en vivo hace de imagen; antes y después, en el visor */
html += '<article class="tz rv" id="claroscuro">' +
  '<div class="tz-m cc-m"><img class="cc-pic" src="img/cc-demo-m.webp" alt="" loading="lazy"><div class="cc-demo" id="cc"><h4>' + (EN ? 'Try the idea: pick two colours' : 'Prueba la idea: elige dos colores') + '</h4>' +
  '<div class="cc-prev" id="ccPrev"><b>' + (EN ? 'Book an appointment' : 'Pedir cita') + '</b><span>' + (EN ? 'With your GP or your nurse' : 'Con tu médico o tu enfermera') + '</span></div>' +
  '<div class="cc-ctl"><label><input type="color" id="ccF" value="#8a8f98"> ' + (EN ? 'Text' : 'Texto') + ' <code id="ccFv"></code></label><label><input type="color" id="ccB" value="#ffffff"> ' + (EN ? 'Background' : 'Fondo') + ' <code id="ccBv"></code></label></div>' +
  '<div class="cc-res"><span class="cc-ratio" id="ccR"></span><span class="cc-bd" id="ccAA">AA</span><span class="cc-bd" id="ccAAA">AAA</span><button type="button" class="cc-fix" id="ccFix">' + (EN ? 'Suggest a colour' : 'Proponer color') + '</button></div>' +
  '<p class="cc-note">' + (EN ? 'Same approach as the plugin: keep the hue and change only the lightness, as little as possible, until it reaches 4.5:1.' : 'Misma idea que el plugin: mantener el tono y cambiar solo la luminosidad, lo mínimo, hasta llegar a 4,5:1.') + '</p></div></div>' +
  '<div class="tz-t"><h3 class="tz-n">Claroscuro</h3><p class="k">' + (EN ? 'Figma plugin · design and code' : 'Plugin de Figma · diseño y código') + '</p>' +
  '<dl class="ps"><dt>' + L(S.p1) + '</dt><dd>' + (EN ? 'Contrast checkers tell you what fails, but not how to fix it.' : 'Los revisores de contraste te dicen qué falla, pero no cómo arreglarlo.') + '</dd>' +
  '<dt>' + L(S.s1) + '</dt><dd>' + (EN ? 'A plugin that checks every text, suggests the closest colour that passes WCAG and applies it in one click.' : 'Un plugin que revisa todos los textos, propone el color más parecido que pasa WCAG y lo cambia con un clic.') + '</dd>' +
  '<dt>' + (EN ? 'Used in' : 'Usado en') + '</dt><dd>' + (EN ? 'Doctor\'s appointments: on the home screen 3 of 14 texts failed, and now they all pass.' : 'Cita previa: en la pantalla de inicio fallaban 3 de 14 textos y ahora pasan todos.') + '</dd></dl>' +
  meta([['year', '2026'], ['role', { es: 'Idea, diseño y código del plugin', en: 'Idea, design and code of the plugin' }], ['tools', 'Figma Plugin API, TypeScript']]) +
  '<p class="tz-b"><button type="button" class="btn p" data-lb="cc" data-i="1">' + (EN ? 'See before and after' : 'Ver antes y después') + '</button></p></div></article>';
/* DTR: tienda online en Figma */
var DG = ['dtr-home', 'dtr-coleccion', 'dtr-producto', 'dtr-editorial', 'dtr-menu', 'dtr-hoodies', 'dtr-jersey', 'dtr-jeans', 'dtr-cesta', 'dtr-favoritos', 'dtr-checkout', 'dtr-buscar', 'dtr-login', 'dtr-perfil'];
LB['dtr'] = DG.map(function (g) { return { src: FIG + g + '.webp?v=4', t: 'DTR' }; });
/* compacto: un avance como los demás, con las pantallas en el visor */
html += '<article class="tz tz-w rv" id="dtr">' +
  '<button type="button" class="tz-m" data-lb="dtr" data-i="0" aria-label="' + (EN ? 'See the ' + DG.length + ' screens' : 'Ver las ' + DG.length + ' pantallas') + '"><div class="br"><div class="br-bar"><i></i><i></i><i></i><span>DTR · ' + (EN ? 'Figma prototype' : 'prototipo en Figma') + '</span></div><video muted playsinline loop preload="none" poster="' + V + 'dtr-inicio.webp" data-src="' + V + 'dtr-inicio.mp4"></video></div></button>' +
  '<div class="tz-t"><h3 class="tz-n">DTR</h3><p class="k">' + (EN ? 'Online shop for a clothing brand · designed in Figma' : 'Tienda online de una marca de ropa · diseñada en Figma') + '</p>' +
  '<dl class="ps"><dt>' + (EN ? 'The brief' : 'El reto') + '</dt><dd>' + (EN ? 'Design a complete online shop for an invented clothing brand.' : 'Diseñar una tienda online completa para una marca de ropa inventada.') + '</dd>' +
  '<dt>' + L(S.s1) + '</dt><dd>' + (EN ? 'Home, collections, product, basket, favourites, checkout and login, all prototyped in Figma.' : 'Home, colecciones, producto, cesta, favoritos, checkout y login, todo prototipado en Figma.') + '</dd></dl>' +
  meta([['role', { es: 'UX/UI y prototipo en Figma', en: 'UX/UI and prototype in Figma' }], ['tools', 'Figma']]) +
  '<p class="tz-b"><button type="button" class="btn p" data-lb="dtr" data-i="0">' + (EN ? 'See the ' + DG.length + ' screens' : 'Ver las ' + DG.length + ' pantallas') + '</button><a class="btn" href="https://www.figma.com/proto/O1BYlgEZKLjiQEM1RxontS/Web-Detroit?node-id=13-2&starting-point-node-id=534%3A1999" target="_blank" rel="noopener">' + (EN ? 'Open the prototype ↗' : 'Abrir el prototipo ↗') + '</a></p></div></article>';
var XTRA = html.slice(CASES.map(function (c) { return CH[c.id]; }).join('').length); /* Claroscuro y DTR: se quedan como bloque en el inicio */
var put = function (sel, h) { var e = $(sel); if (e) e.innerHTML = h; };

/* ---------- desarrollo web ---------- */
var WEBS = [
  { id: 'nails', name: 'Nails by MelyG', vid: 'nails-scroll-d', host: 'nailsbymelyg.com', url: 'https://nailsbymelyg.com/', link: 'site',
    kind: { es: 'Web con reservas, probador de manicura y gift cards', en: 'Website with bookings, a manicure try-on and gift cards' },
    meta: [['client', 'Mely G., Katy (Texas)'], ['year', '2026'], ['role', { es: 'Diseño UX/UI y código', en: 'UX/UI design and code' }], ['tools', 'Figma, HTML, CSS, JavaScript, GSAP, Square']],
    d: { es: 'Estudio de manicura rusa en Katy, Texas. Las clientas se prueban colores y formas, reservan y regalan gift cards desde la web, en español y en inglés.', en: 'A Russian manicure studio in Katy, Texas. Clients try on colours and shapes, book, and give gift cards from the website, in Spanish and English.' },
    dec: [{ es: 'Probador antes de reservar: la clienta llega sabiendo color, forma y acabado.', en: 'Try-on before booking: clients arrive knowing the colour, shape and finish.' },
          { es: 'Fichas del look con trabajos reales: convencen más que cualquier texto.', en: 'Look cards with real work: more convincing than any text.' },
          { es: 'Gift cards con nombre, mensaje y color, que se pagan con Square.', en: 'Gift cards with name, message and colour, paid with Square.' }],
    q: [{ es: 'Superó todas mis expectativas. Sin duda, un trabajo de 10/10.', en: 'It went beyond all my expectations. A 10/10 job, no doubt.' }, 'Mely G., Nails by MelyG'],
    lh: [[99, { es: 'Rendimiento', en: 'Performance' }], [100, { es: 'Accesibilidad', en: 'Accessibility' }], [100, { es: 'Buenas prácticas', en: 'Best practices' }], [100, 'SEO']] },
  { id: 'kronox', name: 'Kronox', vid: 'kronox-portada-d', host: 'kronoxprod.netlify.app', url: 'https://kronoxprod.netlify.app/', link: 'site', alt: 1,
    kind: { es: 'Web y panel propio para que el cliente la actualice', en: 'Website and its own panel so the client can update it' },
    meta: [['client', 'Kronox, Sevilla'], ['year', '2026'], ['role', { es: 'UX/UI y código', en: 'UX/UI and code' }], ['tools', 'HTML, CSS, JavaScript, Firebase']],
    d: { es: 'Director de videoclips en Sevilla: sus vídeos, reseñas y condiciones en un sitio, y un panel para actualizarlo sin depender de nadie.', en: 'A music video director in Seville: his videos, reviews and terms in one place, and a panel to update it without depending on anyone.' },
    dec: [{ es: 'Pega el enlace de YouTube y el título se coge solo.', en: 'He pastes the YouTube link and the title fills in by itself.' },
          { es: 'Estética oscura de cine, para que manden sus vídeos.', en: 'A dark, cinematic look so the videos lead.' },
          { es: 'Panel con pestañas sencillas que también se usa desde el móvil.', en: 'A panel with simple tabs that also works on a phone.' }],
    lh: [[100, { es: 'Accesibilidad', en: 'Accessibility' }], [96, { es: 'Buenas prácticas', en: 'Best practices' }], [100, 'SEO']] },
  { id: 'cebritart', name: 'Cebritart', vid: 'cebritart-portada-d', host: 'cebritart.com', url: 'https://cebritart.com/', link: 'site',
    kind: { es: 'Portfolio de un ilustrador fallero', en: 'Portfolio for a Fallas illustrator' },
    meta: [['client', 'Miguel Ruiz (@cebritart), València'], ['year', '2026'], ['role', { es: 'Diseño y desarrollo', en: 'Design and development' }], ['tools', 'HTML, CSS, JavaScript']],
    d: { es: 'Miguel Ruiz dibuja València a tinta y quiere ser artista fallero. Su web es su taller: la pared con sus láminas, el corcho con lo que se hizo viral, la capilla y una mesa para pintar sus dibujos.', en: 'Miguel Ruiz draws València in ink and wants to become a Fallas artist. His website is his studio: the wall with his prints, the corkboard with what went viral, the chapel and a table to paint his drawings.' },
    dec: [{ es: 'En la mesa de dibujo puedes colorear sus ilustraciones.', en: 'At the drawing table you can colour his illustrations.' },
          { es: 'En la capilla puedes dejarle una vela a la Virgen.', en: 'In the chapel you can light a candle to the Virgin.' },
          { es: 'Al bajar se hace de noche en València y llegan los fuegos.', en: 'As you scroll, night falls on València and the fireworks arrive.' }],
    lh: [[96, { es: 'Accesibilidad', en: 'Accessibility' }], [96, { es: 'Buenas prácticas', en: 'Best practices' }], [100, 'SEO']] },
  { id: 'jairo', name: 'Jairo Azogue', vid: 'jairo-portada-d', host: 'jairoazogue.com', url: 'https://jairoazogue.com/', link: 'site', alt: 1,
    kind: { es: 'Portfolio de un editor de vídeo', en: 'Portfolio for a video editor' },
    meta: [['client', 'Jairo Azogue'], ['year', '2025'], ['role', { es: 'Diseño y desarrollo', en: 'Design and development' }]],
    d: { es: 'Director y editor de vídeo. Su trabajo ordenado por tipo de pieza y sus herramientas como si fueran su escritorio. Ya está en su propio dominio.', en: 'A video director and editor. His work sorted by type of piece, and his tools shown as if they were his desk. Now live on his own domain.' },
    dec: [{ es: 'El trabajo ordenado por tipo: videoclips, motion, 3D e identidad.', en: 'Work sorted by type: music videos, motion, 3D and identity.' },
          { es: 'Sus herramientas presentadas como su escritorio.', en: 'His tools presented as his desk.' }],
    lh: [[93, { es: 'Rendimiento', en: 'Performance' }], [92, { es: 'Accesibilidad', en: 'Accessibility' }], [96, { es: 'Buenas prácticas', en: 'Best practices' }], [100, 'SEO']] },
  { id: 'amigos', name: 'Entre Amigos', vid: 'amigos-portada-m', mob: 1, url: 'demos/entre-amigos.html', link: 'demo', pb: '#0F1E3D',
    kind: { es: 'App web para coordinar ayuda, hecha en una semana', en: 'Web app to coordinate aid, built in one week' },
    meta: [['year', '2026'], ['role', { es: 'Diseño y código', en: 'Design and code' }], ['tools', 'HTML, CSS, JavaScript']],
    d: { es: 'Respuesta de emergencia tras los terremotos en Venezuela: una app web ligera para publicar necesidades y coordinar acopio, locales, donantes y voluntarios. No llegó a publicarse porque otra iniciativa salió antes.', en: 'An emergency response after the earthquakes in Venezuela: a light web app to post needs and coordinate collection, venues, donors and volunteers. It was never published because another initiative launched first.' },
    dec: [{ es: 'Una pestaña por tarea: necesidades, venta, acopio y locales y donantes.', en: 'One tab per task: needs, sales, collection, and venues and donors.' },
          { es: 'Cada necesidad se marca como comprada y recibida, con mapa y WhatsApp.', en: 'Each need is marked as bought and received, with a map and WhatsApp.' },
          { es: 'Ligera para que cargue aunque la conexión sea mala.', en: 'Light, so it loads even on a bad connection.' }] }
];
/* Cebritart y Jairo van aparte: la sección enseña que cada web se parece a quien la firma */
var STY = WEBS.filter(function (w) { return w.id === 'cebritart' || w.id === 'jairo'; });
WEBS = WEBS.filter(function (w) { return STY.indexOf(w) < 0; });
var SC = { cebritart: ['#F3EEE4', '#2E2721'], jairo: ['#141414', '#E9E8E4'] };
function lhList(w) { return w.lh ? '<ul class="lh" aria-label="Lighthouse">' + w.lh.map(function (x) { return '<li><span class="ring" style="--p:' + x[0] / 100 + '"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17"/><circle class="arc" cx="20" cy="20" r="17"/></svg><b>' + x[0] + '</b></span>' + L(x[1]) + '</li>'; }).join('') + '<li>Lighthouse, ' + (EN ? 'mobile' : 'móvil') + '</li></ul>' : ''; }
put('#duo', STY.map(function (w) {
  return '<article class="du rv" id="' + w.id + '" style="--cb:' + SC[w.id][0] + ';--ci:' + SC[w.id][1] + '">' +
    '<div class="br"><div class="br-bar"><i></i><i></i><i></i><span>' + w.host + '</span></div><video muted playsinline loop preload="none" poster="' + V + w.vid + '.webp" data-src="' + V + w.vid + '.mp4"></video></div>' +
    '<h3>' + w.name + '</h3><p class="k">' + esc(L(w.kind)) + '</p><p class="d">' + esc(L(w.d)) + '</p>' + meta(w.meta) +
    '<ul class="dec">' + w.dec.map(function (d) { return '<li>' + esc(L(d)) + '</li>'; }).join('') + '</ul>' + lhList(w) +
    '<p class="case-ft"><a href="' + w.url + '" target="_blank" rel="noopener">' + L(S[w.link]) + '</a></p></article>';
}).join(''));
var WFULL = function (w) {
  var m = w.mob ? '<div class="wp-m mob" style="--pb:' + w.pb + '">' + phone(w.vid).replace('class="phone"', 'class="phone" style="aspect-ratio:9/19.5"') + '</div>'
    : '<div class="wp-m"><div class="br"><div class="br-bar"><i></i><i></i><i></i><span>' + w.host + '</span></div><video muted playsinline loop preload="none" poster="' + V + w.vid + '.webp" data-src="' + V + w.vid + '.mp4"></video></div></div>';
  return '<article class="wp rv' + (w.alt ? ' alt' : '') + '" id="' + w.id + '">' + m + '<div><h3>' + w.name + '</h3><p class="k">' + esc(L(w.kind)) + '</p><p class="d">' + esc(L(w.d)) + '</p>' + meta(w.meta) +
    '<ul class="dec">' + w.dec.map(function (d) { return '<li>' + esc(L(d)) + '</li>'; }).join('') + '</ul>' +
    (w.q ? '<blockquote class="q">"' + esc(L(w.q[0])) + '"<cite>' + w.q[1] + '</cite></blockquote>' : '') +
    lhList(w) +
    '<p class="case-ft"><a href="' + w.url + '" target="_blank" rel="noopener">' + L(S[w.link]) + '</a></p></div></article>';
};

/* ---------- inicio corto: cada proyecto, un avance con su problema y su solución; el caso completo va en su propia página ---------- */
var SLUG = { justo: 'justo', cita: 'cita-previa', nails: 'nails', kronox: 'kronox' }, ORDER = ['justo', 'cita', 'nails', 'kronox'];
var TZ = {
  justo: { p: { es: 'Fabi tira el queso y las verduras, y no quiere planificar la semana.', en: 'Fabi throws away cheese and vegetables, and does not want to plan the week.' },
           s: { es: 'Al abrir, la app propone qué cocinar con lo que ya hay en casa, dentro del presupuesto.', en: 'On opening, the app suggests what to cook with what is already at home, within budget.' } },
  cita: { p: { es: 'Solo 3 de cada 10 mayores de 65 piden cita por internet: hay 9 pasos antes de ver un hueco.', en: 'Only 3 in 10 people over 65 book online: there are 9 steps before you see a free slot.' },
          s: { es: 'Se entra escaneando la tarjeta sanitaria: de 12 pasos a 8 la primera vez, y a 6 después.', en: 'You sign in by scanning your health card: from 12 steps to 8 the first time, and 6 after that.' } },
  nails: { p: { es: 'Mely trabaja sola: le pedían cita por DM o WhatsApp y, mientras hacía uñas, podía perder citas.', en: 'Mely works alone: clients asked for appointments by DM or WhatsApp and, while doing nails, she could lose bookings.' },
           s: { es: 'Las clientas eligen su diseño y reservan ellas mismas desde la web, con Square.', en: 'Clients choose their design and book by themselves on the website, with Square.' } },
  kronox: { p: { es: 'Trabaja por su cuenta y negociaba el precio con cada cliente por WhatsApp.', en: 'He works on his own and negotiated the price with every client over WhatsApp.' },
            s: { es: 'La web dice el precio y las condiciones de pago: solo le escriben quienes ya los aceptan.', en: 'The website states the price and payment terms: only people who accept them can message him.' } }
};
/* páginas de las webs: el problema, la solución y cada problema con el vídeo que lo resuelve */
var CP = {
  nails: {
    prob: { es: 'Mely trabaja sola y es quien hace las uñas. Las clientas le escribían por DM o WhatsApp para que les agendara la cita en Square y, sin tiempo para contestar, podía perder citas.',
            en: 'Mely works alone and does the nails herself. Clients messaged her by DM or WhatsApp to book them in Square and, with no time to answer, she could lose appointments.' },
    sol: { es: 'Una web donde la clienta se prueba colores y formas, elige su diseño y reserva ella misma, sin escribirle.', en: 'A website where clients try colours and shapes, choose their design and book by themselves, without messaging her.' },
    rows: [{ p: { es: 'Le pedían cita por DM o WhatsApp mientras ella estaba haciendo uñas.', en: 'Clients asked for appointments by DM or WhatsApp while she was doing nails.' },
             s: { es: 'La clienta se prueba el diseño y reserva desde la web, con Square: llega sabiendo color, forma y acabado.', en: 'Clients try the design and book on the website, with Square: they arrive knowing the colour, shape and finish.' },
             m: [{ v: V + 'nails-disena-d', host: 'nailsbymelyg.com' }] }],
    more: [{ s: { es: 'Fichas del look con trabajos reales: convencen más que cualquier texto.', en: 'Look cards with real work: more convincing than any text.' }, m: [{ v: V + 'nails-fichas-d', host: 'nailsbymelyg.com' }] },
           { s: { es: 'Gift cards con nombre, mensaje y color, que se pagan con Square.', en: 'Gift cards with name, message and colour, paid with Square.' }, m: [{ v: V + 'nails-gift-d', host: 'nailsbymelyg.com' }] }]
  },
  kronox: {
    prob: { es: 'Kronox trabaja por su cuenta y tenía que negociar el precio y las condiciones con cada cliente por WhatsApp.', en: 'Kronox works on his own and had to negotiate the price and terms with every client over WhatsApp.' },
    sol: { es: 'Una web que dice el precio y las condiciones de pago, a la que solo escribe quien ya los acepta, y un panel propio para actualizarla él mismo.', en: 'A website that states the price and payment terms, where only people who accept them can message him, and his own panel to update it himself.' },
    rows: [{ p: { es: 'Negociaba el precio con cada cliente, uno a uno, por WhatsApp.', en: 'He negotiated the price with each client, one by one, over WhatsApp.' },
             s: { es: 'Las tarifas están a la vista: precio cerrado, qué incluye cada videoclip y los extras.', en: 'The rates are in plain sight: a fixed price, what each music video includes and the extras.' },
             m: [{ v: V + 'kronox-tarifas-d', host: 'kronoxprod.netlify.app' }] },
           { p: { es: 'Le escribían antes de saber si podían pagarlo.', en: 'People messaged him before knowing whether they could afford it.' },
             s: { es: 'Para escribirle hay que aceptar antes las condiciones: duración del rodaje, entrega, pago y cancelación.', en: 'To message him you first accept the terms: shoot length, delivery, payment and cancellation.' },
             m: [{ v: V + 'kronox-condiciones-d', host: 'kronoxprod.netlify.app' }] },
           { p: { es: 'Quería decidir él mismo qué subir, cambiar o actualizar en su web, sin depender de un tercero.', en: 'He wanted to decide himself what to upload, change or update on his website, without depending on anyone else.' },
             s: { es: 'Un panel propio: pega el enlace de YouTube y el título se coge solo. También funciona desde el móvil.', en: 'His own panel: he pastes the YouTube link and the title fills in by itself. It also works on a phone.' },
             m: [{ v: 'video/kpanel-d', host: 'Kronox · panel' }, { v: 'video/kpanel-m', mob: 1 }] }]
  }
};
var vtag = function (v) { return '<video muted playsinline loop preload="none" poster="' + v + '.webp" data-src="' + v + '.mp4"></video>'; };
var mediaHtml = function (m) { return m.map(function (x) { return x.mob ? '<div class="phone">' + '<div class="ph"><div class="scr">' + vtag(x.v) + '</div></div></div>' : '<div class="br"><div class="br-bar"><i></i><i></i><i></i><span>' + x.host + '</span></div>' + vtag(x.v) + '</div>'; }).join(''); };
var nameOf = function (id) { var o = CASES.concat(WEBS).filter(function (x) { return x.id === id; })[0]; return L(o.short || o.name); };
function teaser(o, web) {
  var href = SLUG[o.id] + '/', z = TZ[o.id];
  var med = web ? '<div class="br"><div class="br-bar"><i></i><i></i><i></i><span>' + o.host + '</span></div>' + vtag(V + o.vid) + '</div>' : phone(o.vid);
  var ext = web ? '<a class="btn" href="' + o.url + '" target="_blank" rel="noopener">' + L(S[o.link]) + '</a>' : '<a class="btn" href="' + o.figma + '" target="_blank" rel="noopener">' + L(S.figBtn) + '</a>';
  return '<article class="tz rv' + (web ? ' tz-w' : '') + '" id="' + o.id + '" style="--pb:' + (o.pb || 'transparent') + '">' +
    '<a class="tz-m" href="' + href + '" tabindex="-1" aria-hidden="true">' + med + '</a>' +
    '<div class="tz-t"><h3 class="tz-n"><a href="' + href + '">' + esc(L(o.short || o.name)) + '</a></h3><p class="k">' + esc(L(o.kind)) + '</p>' +
    '<dl class="ps"><dt>' + L(S.p1) + '</dt><dd>' + esc(L(z.p)) + '</dd><dt>' + L(S.s1) + '</dt><dd>' + esc(L(z.s)) + '</dd></dl>' +
    meta(o.meta) + lhList(o) +
    '<p class="tz-b"><a class="btn p" href="' + href + '">' + L(S.see) + '</a>' + ext + '</p></div></article>';
}
function webCase(w) {
  var c = CP[w.id];
  var row = function (r, two) { return '<div class="pz-r' + (two ? ' two' : '') + '">' + (two ? '' : '<div><h4>' + L(S.p1) + '</h4><p>' + esc(L(r.p)) + '</p></div>') + '<div><h4>' + (two ? '' : L(S.s1)) + '</h4><p>' + esc(L(r.s)) + '</p></div><div class="pz-m">' + mediaHtml(r.m) + '</div></div>'; };
  return '<article class="case wcase" id="' + w.id + '">' +
    '<div class="case-hd"><div><h1 class="big-t">' + esc(w.name) + '</h1><p class="k">' + esc(L(w.kind)) + '</p></div>' + meta(w.meta) + '</div>' +
    '<div class="cp-act">' + lhList(w) + '<p class="tz-b"><a class="btn p" href="' + w.url + '" target="_blank" rel="noopener">' + L(S[w.link]) + '</a></p></div>' +
    '<div class="cp-v"><div class="br"><div class="br-bar"><i></i><i></i><i></i><span>' + w.host + '</span></div>' + vtag(V + w.vid) + '</div></div>' +
    '<div class="pr"><div class="big"><h4>' + L(S.prob) + '</h4><p>' + esc(L(c.prob)) + '</p></div><div><h4>' + L(S.client) + '</h4><p>' + esc(L(w.d)) + '</p></div><div><h4>' + L(S.sol) + '</h4><p>' + esc(L(c.sol)) + '</p></div></div>' +
    '<div class="pz"><p class="dec-h">' + L(S.rows) + '</p>' + c.rows.map(function (r) { return row(r); }).join('') + '</div>' +
    (c.more ? '<div class="pz"><p class="dec-h">' + L(S.more) + '</p>' + c.more.map(function (r) { return row(r, 1); }).join('') + '</div>' : '') +
    (w.q ? '<blockquote class="q">"' + esc(L(w.q[0])) + '"<cite>' + w.q[1] + '</cite></blockquote>' : '') +
    '<p class="case-ft"><a href="' + w.url + '" target="_blank" rel="noopener">' + L(S[w.link]) + '</a></p></article>';
}
put('#cases', CASES.map(function (c) { return teaser(c, 0); }).join('') + XTRA);
put('#webs', WEBS.map(function (w) { return TZ[w.id] ? teaser(w, 1) : WFULL(w); }).join(''));
/* ---------- páginas de caso v8 (como el Figma «Caso · … »): un solo papel, filas con etiqueta a la izquierda ---------- */
function case8(c, w, nx) {
  var o = c || w, id = o.id, T = function (es, en) { return EN ? en : es; };
  var LBL = { client: T('Cliente', 'Client'), year: T('Año', 'Year'), role: T('Rol', 'Role'), tools: T('Herramientas', 'Tools') };
  var andY = function (v) { var a = L(v).split(/,\s*/); return a.length > 1 ? a.slice(0, -1).join(', ') + (EN ? ' and ' : ' y ') + a[a.length - 1] : a[0]; };
  var spec = '<dl class="c8-f">' + o.meta.map(function (r) { return '<div><dt>' + LBL[r[0]] + '</dt><dd>' + esc(r[0] === 'tools' ? andY(r[1]) : L(r[1])) + '</dd></div>'; }).join('') + '</dl>';
  var vid = function (v, cls) { return '<video class="' + (cls || '') + '" muted playsinline loop preload="none" poster="' + v + '.webp" data-src="' + v + '.mp4"></video>'; };
  var row = function (lbl, body, cls, o2) { return '<section class="c8-r ' + (cls || '') + '" style="--o:' + (o2 || 0) + '"><h2 class="c8-l">' + lbl + '</h2>' + body + '</section>'; };
  var rail = function (items, n, lbl) { return '<div class="c8-c c8-m"><div class="rail" data-n="' + n + '" tabindex="0" role="group" aria-label="' + esc(lbl) + '">' + items + '</div><p class="rail-c" aria-hidden="true"><span>' + T('Desliza', 'Swipe') + '</span><b><i>1</i> / ' + n + '</b></p></div>'; };
  var KIND = { justo: { es: 'App para no tirar comida, diseñada en Figma', en: 'An app to stop wasting food, designed in Figma' } };
  var NF = { justo: 1, kronox: 1, cita: 2, nails: 3 }[id] || 1;
  var h = '<article class="c8 nf' + NF + '" id="' + id + '">';
  if (c) {
    h += '<header class="c8-hero"><div class="c8-hl"><h1 class="c8-n">' + esc(L(c.short || c.name)) + '</h1><p class="c8-k">' + esc(L(KIND[id] || c.kind)) + '</p>' + spec +
      '<p class="c8-cta"><a class="c8-btn" href="' + c.figma + '" target="_blank" rel="noopener">' + T('Ver el prototipo en Figma ↗', 'See the prototype in Figma ↗') + '</a></p></div>' +
      '<div class="c8-hm">' + phone(c.vid) + '</div></header>';
    var P = {
      justo: { q: { es: '“Siempre acabo tirando el queso y las verduras. No quiero planificar la semana, solo saber qué comprar hoy.”', en: '“I always end up throwing away the cheese and the vegetables. I do not want to plan the week, I just want to know what to buy today.”' },
               by: { es: 'Fabi, 21 años, estudiante extranjera', en: 'Fabi, 21, an international student' } },
      cita: { q: { es: 'Solo 3 de cada 10 personas de más de 65 años saben pedir cita por internet. En la app actual hay 9 pasos antes de ver un solo hueco libre.', en: 'Only 3 in 10 people over 65 can book an appointment online. The current app has 9 steps before showing a single free slot.' } }
    }[id];
    var INS = { cita: { es: 'Los datos que pide no los sabe casi nadie, como la fecha de emisión de la tarjeta, y el SMS obliga a salir de la app.', en: 'It asks for data almost nobody knows, such as the card\'s issue date, and the SMS forces you out of the app.' } }[id] || c.ins;
    h += row(T('El problema', 'The problem'), '<div class="c8-c"><p class="c8-q">' + esc(L(P.q)) + '</p>' + (P.by ? '<p class="c8-by">' + esc(L(P.by)) + '</p>' : '') + '</div>', '', 1);
    h += row(T('Lo que se descubrió', 'What I found'), '<div class="c8-c"><p class="c8-t">' + esc(L(INS)) + '</p></div>', '', 2);
    if (c.steps) {
      var ST = [['bienvenida', 'Bienvenida', 'Welcome'], ['tarjeta', 'Tarjeta', 'Card'], ['inicio', 'Inicio', 'Home'], ['quien', 'Con quién', 'Who with'], ['cuando', 'Cuándo', 'When'], ['hora', 'Hora', 'Time'], ['revisa', 'Revisa', 'Review'], ['cita', 'Cita', 'Booked']];
      var nums = '<div class="nums" role="group" aria-label="' + T('Pasos para pedir cita: 12 hoy, 8 la primera vez, 6 después', 'Steps to book: 12 today, 8 the first time, 6 after that') + '">' +
        '<span class="num was" style="--k:0" aria-hidden="true"><b>12</b><small>' + T('pasos en la app actual', 'steps in today\'s app') + '</small></span>' +
        '<button type="button" class="num" style="--k:1" data-f="8" aria-pressed="true"><b>8</b><small>' + T('la primera vez', 'the first time') + '</small></button>' +
        '<button type="button" class="num" style="--k:2" data-f="6" aria-pressed="false"><b>6</b><small>' + T('las siguientes', 'every time after') + '</small></button>' +
        '<p class="nums-h">' + T('Pulsa 8 o 6: la tira enseña ese recorrido', 'Press 8 or 6: the strip shows that flow') + '</p></div>';
      var items = ST.map(function (x, k) { return '<button type="button" class="r-i c8-st' + (k < 2 ? ' st1' : '') + '" data-lb="cita-s" data-i="' + k + '"><span class="c8-sl">' + T(x[1], x[2]) + '</span><img src="' + FIG + 'cita-' + x[0] + '.webp" alt="' + esc(T(x[1], x[2])) + '" loading="lazy" width="390" height="844"></button>'; }).join('');
      h += row(T('La solución, paso a paso', 'The solution, step by step'), '<div class="c8-c">' + nums + '</div>' + rail(items, 8, T('Pasos de la cita', 'Booking steps')) +
        '<p class="c8-c c8-note">' + T('Las siguientes veces ya te conoce: empiezas en Inicio y son 6 pasos.', 'After the first time it knows you: you start at Home and it takes 6 steps.') + '</p>', 'w c8-steps', 3);
    } else h += row(T('La solución', 'The solution'), '<div class="c8-c"><p class="c8-t">' + esc(L(c.sol)) + '</p></div>', '', 3);
    h += row(T('Decisiones de diseño', 'Design decisions'), '<ul class="c8-c c8-dec">' + c.dec.map(function (d) { return '<li>' + esc(L(d)) + '</li>'; }).join('') + '</ul>', '', 5);
    h += row(T('Proceso en Figma', 'Process in Figma'), rail(c.proc.map(function (p, i) {
      return '<button type="button" class="r-i c8-pc" data-lb="' + id + '-p" data-i="' + i + '"><img src="' + PR + p[0] + '-t.webp" alt="" loading="lazy"><b>' + esc(L(p[1])) + '</b><span>' + esc(L(p[2])) + '</span></button>'; }).join(''), c.proc.length, T('Proceso en Figma', 'Process in Figma')), 'w', 6);
    if (!c.steps) h += row(T('Pantallas', 'Screens'), '<p class="c8-c c8-hint">' + T('Pulsa una para verla en grande', 'Click one to see it larger') + '</p>' + rail(c.scr.map(function (sc, i) {
      return '<button type="button" class="r-i c8-sc" data-lb="' + id + '-s" data-i="' + i + '"><img src="' + FIG + sc + '.webp" alt="" loading="lazy" width="390" height="844"></button>'; }).join(''), c.scr.length, T('Pantallas', 'Screens')), 'w', 4);
  } else {
    var X = CP[id];
    h += '<header class="c8-hero web"><div class="c8-hl"><h1 class="c8-n">' + esc(w.name) + '</h1><p class="c8-k">' + esc(L(w.kind)) + '</p>' + spec +
      '<p class="c8-cta"><a class="c8-btn" href="' + w.url + '" target="_blank" rel="noopener">' + T('Ver la web ↗', 'Visit the website ↗') + '</a></p></div>' +
      '<div class="c8-lh n' + w.lh.length + '"><p>' + T('Lighthouse, en móvil', 'Lighthouse, on mobile') + '</p><ul>' + w.lh.map(function (x) { return '<li><b>' + x[0] + '</b><span>' + esc(L(x[1])) + '</span></li>'; }).join('') + '</ul></div></header>' +
      '<div class="c8-cap" style="--o:1">' + vid(V + w.vid) + '</div>';
    h += row(T('El problema', 'The problem'), '<div class="c8-c"><p class="c8-q s">' + esc(L(X.prob)) + '</p></div>', '', 2);
    h += row(T('Cliente', 'Client'), '<div class="c8-c"><p class="c8-t r">' + esc(L(w.d)) + '</p></div>', '', 3);
    h += row(T('La solución', 'The solution'), '<div class="c8-c"><p class="c8-t">' + esc(L(X.sol)) + '</p></div>', '', 4);
    X.rows.forEach(function (r, k) {
      h += '<section class="c8-r c8-pr" style="--o:' + (5 + k) + '"><div class="c8-pt"><h2 class="c8-l">' + T('Problema', 'Problem') + '</h2><p class="c8-p1">' + esc(L(r.p)) + '</p>' +
        '<h3 class="c8-l">' + T('Solución', 'Solution') + '</h3><p class="c8-p2">' + esc(L(r.s)) + '</p></div><div class="c8-pm' + (r.m.length > 1 ? ' two' : '') + '">' +
        r.m.map(function (m) { return vid(m.v, m.mob ? 'mob' : ''); }).join('') + '</div></section>';
    });
    if (X.more) h += row(T('Además', 'Also'), '<div class="c8-c c8-more">' + X.more.map(function (m) { return '<figure>' + vid(m.m[0].v) + '<figcaption>' + esc(L(m.s)) + '</figcaption></figure>'; }).join('') + '</div>', 'w', 9);
    if (w.q) h += '<section class="c8-r c8-quote" style="--o:10"><blockquote><p>“' + esc(L(w.q[0])) + '”</p><cite>' + esc(w.q[1]) + '</cite></blockquote></section>';
  }
  h += '<nav class="c8-r c8-nx" style="--o:20" aria-label="' + T('Siguiente caso', 'Next case') + '"><p class="c8-l">' + T('Siguiente caso', 'Next case') + '</p><a href="' + SLUG[nx] + '/">' + esc(nameOf(nx)) + ' <span aria-hidden="true">→</span></a></nav>';
  return h + '</article>';
}
if (PAGE) {
  var pc = CASES.filter(function (c) { return c.id === PAGE; })[0], pw = WEBS.filter(function (w) { return w.id === PAGE; })[0];
  var pk = ORDER.indexOf(PAGE), pv = ORDER[(pk + ORDER.length - 1) % ORDER.length], nx = ORDER[(pk + 1) % ORDER.length];
  root.classList.add('v8');
  put('#cp', case8(pc, pw, nx));
  document.title = nameOf(PAGE) + ' · Paula Urbano';
}


/* ---------- marcas ---------- */
var BR = [
  { id: 'vora', name: 'Vora', pb: '#AB4729', logo: 'img/logos/vora.svg', k: { es: 'Beach club en El Saler · nombre, logo, carta, señalética y merch', en: 'Beach club in El Saler · name, logo, menu, signage and merch' },
    g: ['img/v6/vora-entrada.webp', 'img/v6/vora-carta.webp', 'img/v6/vora-luz.webp', 'img/v6/vora-carta-abierta.webp', 'img/v6/vora-llevar.webp', 'img/v6/vora-bolsa.webp', 'img/v6/vora-mantel.webp'] },
  { id: 'cafe', name: 'Café del Sur', pb: '#FBE9D6', logo: 'img/logos/cafe.svg', k: { es: 'Rediseño de marca y packaging de un café', en: 'Brand redesign and packaging for a coffee' },
    g: ['img/cafe-2.webp?v=2', 'img/cafe-1.webp?v=2', 'img/cafe-3.webp?v=2'] },
  { id: 'nidoo', name: 'Nidoo', pb: '#2D1B7F', logo: 'img/logos/nidoo.svg', k: { es: 'Estudio de diseño digital · marca, personajes y papelería', en: 'Digital design studio · brand, characters and stationery' },
    g: ['img/nidoo-2.webp?v=3', 'img/nidoo-1.webp?v=3', 'img/nidoo-3.webp?v=3', { vid: 'video/v6/nidoo-logo.mp4' }] }
];
put('#brands', BR.map(function (b) {
  LB[b.id] = b.g.map(function (s) { return typeof s === 'string' ? { src: s, t: b.name, fit: 1 } : { vid: s.vid, t: b.name, fit: 1 }; });
  return '<button type="button" class="bt rv" data-lb="' + b.id + '" data-i="0"><span class="tl" style="--pb:' + b.pb + '"><img src="' + b.logo + '" alt="' + b.name + '"></span><b>' + b.name + ' · 2024</b><span>' + esc(L(b.k)) + '</span></button>';
}).join(''));

/* ---------- inicio v8: un proyecto = el problema + sus pantallas reales.
   En escritorio, rejilla de 12 columnas; en móvil, cada proyecto cabe en una pantalla y sus pantallas se deslizan ---------- */
if (!PAGE && $('#cases')) (function () {
  var I = 'img/figma/';
  /* r: [tipo, ruta, ancho, alto, dónde] · dónde: 'd' solo escritorio, 'm' solo móvil, nada = ambos */
  var item = function (r) {
    var cls = 'r-i' + (r[4] ? ' r-' + r[4] : '') + (r[2] > r[3] ? ' ls' : '') + (r[6] ? ' ' + r[6] : ''), st = ' style="aspect-ratio:' + r[2] + '/' + r[3] + '"';
    if (r[0] === 'h') return '<figure class="' + cls + '"' + st + '>' + r[1] + '</figure>';
    var m = r[0] === 'v' ? '<video muted playsinline loop preload="none" poster="' + r[1] + '.webp" data-src="' + r[1] + '.mp4" width="' + r[2] + '" height="' + r[3] + '"' + st + '></video>'
      : '<img src="' + r[1] + '" alt="" loading="lazy" decoding="async" width="' + r[2] + '" height="' + r[3] + '"' + st + '>';
    return '<figure class="' + cls + '">' + m + (r[5] ? '<figcaption>' + esc(L(r[5])) + '</figcaption>' : '') + '</figure>';
  };
  var rail = function (o) {
    var n = o.r.filter(function (r) { return r[4] !== 'd'; }).length;
    return '<div class="p8-m">' + (o.pre || '') + '<div class="rail" data-n="' + n + '" tabindex="0" role="group" aria-label="' + esc((EN ? 'Screens of ' : 'Pantallas de ') + L(o.n)) + '">' + o.r.map(item).join('') + '</div>' +
      (n > 1 ? '<p class="rail-c" aria-hidden="true"><span>' + (EN ? 'Swipe' : 'Desliza') + '</span><b><i>1</i> / ' + n + '</b></p>' : '') + '</div>';
  };
  var spec = function (rows) { return '<dl class="p8-f">' + rows.map(function (r) { return '<div><dt>' + esc(L(r[0])) + '</dt><dd>' + esc(L(r[1])) + '</dd></div>'; }).join('') + '</dl>'; };
  var lk = function (a, ext) { return '<a class="lk' + (ext ? ' lk2' : '') + '" href="' + a[0] + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + esc(L(a[1])) + '</a>'; };
  var proj = function (o) {
    return '<article class="p8 ' + (o.c || '') + '" id="' + o.id + '">' +
      '<header class="p8-h"><h3>' + (o.home ? '<a href="' + o.home + '">' + esc(L(o.n)) + '</a>' : esc(L(o.n))) + '</h3><p>' + esc(L(o.k)) + '</p></header>' +
      (o.by ? '<blockquote class="p8-s"><p>' + esc(L(o.s)) + '</p><cite>' + esc(L(o.by)) + '</cite></blockquote>' : '<p class="p8-s">' + esc(L(o.s)) + '</p>') +
      rail(o) +
      '<div class="p8-b">' + (o.d ? '<p class="p8-d">' + esc(L(o.d)) + '</p>' : '') + (o.f ? spec(o.f) : '') + '</div>' +
      '<p class="p8-l">' + o.l.map(function (a, i) { return lk(a, i > 0 || a[2]); }).join('') + '</p></article>';
  };
  var Y = { es: 'Año', en: 'Year' }, RO = { es: 'Rol', en: 'Role' }, TO = { es: 'Herramienta', en: 'Tool' }, HC = { es: 'Hecha con', en: 'Built with' };
  var steps = '<div class="nums" role="group" aria-label="' + (EN ? 'Steps to book: 12 today, 8 the first time, 6 after that' : 'Pasos para pedir cita: 12 hoy, 8 la primera vez, 6 después') + '">' +
    [['12', { es: 'pasos en la app actual', en: 'steps in today\'s app' }, 'x'], ['8', { es: 'la primera vez', en: 'the first time' }], ['6', { es: 'las siguientes', en: 'every time after' }]]
      .map(function (n, i) { return n[2] ? '<span class="num was" style="--k:' + i + '" aria-hidden="true"><b>' + n[0] + '</b><small>' + esc(L(n[1])) + '</small></span>'
        : '<button type="button" class="num" style="--k:' + i + '" data-f="' + n[0] + '" aria-pressed="' + (i === 1) + '"><b>' + n[0] + '</b><small>' + esc(L(n[1])) + '</small></button>'; }).join('') +
    '<p class="nums-h">' + (EN ? 'Press 8 or 6 to see that flow' : 'Pulsa 8 o 6 para ver ese recorrido') + '</p></div>';
  var UX = [
    { id: 'justo', n: 'Justo', home: 'justo/', k: { es: 'App para no tirar comida, diseñada en Figma', en: 'An app to stop wasting food, designed in Figma' },
      s: { es: '“Siempre acabo tirando el queso y las verduras.”', en: '“I always end up throwing away the cheese and the vegetables.”' }, by: { es: 'Fabi, 21 años, estudiante extranjera', en: 'Fabi, 21, an international student' },
      d: TZ.justo.s, f: [[RO, { es: 'Investigación, UX/UI y prototipo', en: 'Research, UX/UI and prototype' }], [TO, 'Figma']],
      r: [['i', I + 'justo-plato.webp', 390, 844], ['i', I + 'justo-cocinar.webp', 390, 844], ['i', I + 'justo-lista.webp', 390, 844, 'm'], ['i', I + 'justo-logros.webp', 390, 844, 'm']],
      l: [['justo/', { es: 'Ver el caso de Justo', en: 'See the Justo case' }], [CASES[0].figma, { es: 'Prototipo en Figma', en: 'Prototype in Figma' }]] },
    { id: 'cita', n: { es: 'Cita previa', en: 'Appointments' }, home: 'cita-previa/', c: 'rev', k: { es: 'Rediseño conceptual de GVA +Salut, diseñado en Figma', en: 'Concept redesign of GVA +Salut, designed in Figma' },
      s: { es: 'Solo 3 de cada 10 mayores de 65 piden cita por internet.', en: 'Only 3 in 10 people over 65 book their appointments online.' },
      d: { es: 'Se entra escaneando la tarjeta sanitaria, sin datos que nadie recuerda y sin SMS.', en: 'You sign in by scanning your health card, with no details nobody remembers and no SMS.' },
      f: [[Y, '2026'], [RO, { es: 'Investigación, flujos, wireframes, diseño y prototipo', en: 'Research, flows, wireframes, design and prototype' }], [TO, 'Figma']], pre: steps,
      r: [['bienvenida', 'Bienvenida', 'Welcome', 1], ['tarjeta', 'Tarjeta sanitaria', 'Health card', 1], ['inicio', 'Inicio', 'Home'], ['quien', 'Para quién', 'Who for'],
        ['cuando', 'Cuándo', 'When'], ['hora', 'Hora', 'Time'], ['revisa', 'Revisa', 'Review'], ['cita', 'Cita pedida', 'Booked']]
        .map(function (x) { return ['i', I + 'cita-' + x[0] + '.webp', 390, 844, '', { es: x[1], en: x[2] }, x[3] ? 'st1' : '']; }),
      l: [['cita-previa/', { es: 'Ver el caso de Cita previa', en: 'See the Appointments case' }], [CASES[1].figma, { es: 'Prototipo en Figma', en: 'Prototype in Figma' }]] }
  ];
  var PAIR = [
    { id: 'claroscuro', n: 'Claroscuro', c: 'sm', k: { es: 'Plugin de Figma, diseño y código', en: 'Figma plugin, design and code' },
      s: { es: 'Cambia los textos que no pasan WCAG por el color más parecido que sí pasa.', en: 'It swaps every text that fails WCAG for the closest colour that passes.' },
      r: [['h', '<div class="ccl" id="ccl"></div>', 1600, 1000, 'd'], ['i', I + 'claroscuro-portada.jpg', 1600, 1000, 'm']],
      l: [['#', { es: 'Ver antes y después', en: 'See before and after' }]] },
    { id: 'dtr', n: 'DTR', c: 'sm', k: { es: 'Tienda de ropa prototipada en Figma', en: 'A clothing shop prototyped in Figma' },
      s: { es: 'De la home al checkout, en 14 pantallas.', en: 'From the home page to checkout, in 14 screens.' },
      r: [['i', I + 'dtr-home.webp', 700, 1015], ['i', I + 'dtr-producto.webp', 700, 1015, 'm'], ['i', I + 'dtr-cesta.webp', 700, 1015, 'm'], ['i', I + 'dtr-checkout.webp', 700, 1015, 'm']],
      l: [['#', { es: 'Ver las 14 pantallas', en: 'See the 14 screens' }], ['https://www.figma.com/proto/O1BYlgEZKLjiQEM1RxontS/Web-Detroit?node-id=13-2&starting-point-node-id=534%3A1999', { es: 'Prototipo en Figma', en: 'Prototype in Figma' }]] }
  ];
  var LH = 'Lighthouse';
  var WB = [
    { id: 'nails', n: 'Nails by MelyG', home: 'nails/', c: 'web', k: { es: 'Web con reservas para un estudio de uñas', en: 'A website with bookings for a nail studio' },
      s: { es: 'Mely trabaja sola: le pedían cita por WhatsApp mientras hacía uñas, y podía perder citas.', en: 'Mely works alone: clients asked for appointments on WhatsApp while she was doing nails, and she could lose bookings.' },
      d: { es: 'Las clientas se prueban el diseño y reservan ellas mismas desde la web, con Square.', en: 'Clients try on the design and book by themselves on the website, with Square.' },
      f: [[LH, { es: '99 rendimiento, 100 accesibilidad, en móvil', en: '99 performance, 100 accessibility, on mobile' }], [Y, '2026']],
      r: [['v', V + 'nails-scroll-d', 1280, 800, 'd'], ['v', V + 'nails-portada-m', 586, 1268, 'm'], ['v', V + 'nails-disena-m', 586, 1268, 'm']],
      l: [['nails/', { es: 'Ver el caso', en: 'See the case' }], ['https://nailsbymelyg.com/', 'nailsbymelyg.com']] },
    { id: 'kronox', n: 'Kronox', home: 'kronox/', c: 'web two', k: { es: 'Web y panel para un director de videoclips', en: 'Website and panel for a music video director' },
      s: { es: 'Negociaba el precio con cada cliente por WhatsApp.', en: 'He negotiated the price with every client over WhatsApp.' },
      d: TZ.kronox.s,
      f: [[LH, { es: '100 accesibilidad, 100 SEO, en móvil', en: '100 accessibility, 100 SEO, on mobile' }], [HC, { es: 'HTML, CSS, JavaScript y Firebase', en: 'HTML, CSS, JavaScript and Firebase' }], [Y, '2026']],
      r: [['v', V + 'kronox-portada-d', 1280, 800, 'd', { es: 'La web', en: 'The website' }], ['v', V + 'kronox-portada-m', 665, 1440, 'm'], ['i', 'img/kpanel-m.webp', 390, 844, '', { es: 'Su panel, desde el móvil', en: 'His panel, on his phone' }]],
      l: [['kronox/', { es: 'Ver el caso', en: 'See the case' }], ['https://kronoxprod.netlify.app/', 'kronoxprod.netlify.app']] },
    { id: 'amigos', n: 'Entre Amigos', c: 'web flow', k: { es: 'App web para coordinar ayuda, hecha en una semana', en: 'A web app to coordinate aid, built in one week' },
      s: { es: 'Una semana para coordinar la ayuda tras los terremotos en Venezuela.', en: 'One week to coordinate aid after the earthquakes in Venezuela.' },
      d: { es: 'Una app web ligera para publicar necesidades y coordinar acopio, locales, donantes y voluntarios. No llegó a publicarse porque otra iniciativa salió antes.', en: 'A light web app to post needs and coordinate collection, venues, donors and volunteers. It was never published because another initiative launched first.' },
      f: [[Y, '2026'], [HC, 'HTML, CSS y JavaScript']],
      r: [['v', V + 'amigos-portada-m', 665, 1440], ['i', 'img/ea/s1.webp', 390, 844], ['i', 'img/ea/s4.webp', 390, 844], ['i', 'img/ea/s5.webp', 390, 844]],
      l: [['demos/entre-amigos.html', { es: 'Ver la demo', en: 'See the demo' }, 1]] }
  ];
  var CR = [
    { id: 'cebritart', n: 'Cebritart', c: 'cr', k: { es: 'Portfolio de un ilustrador fallero', en: 'Portfolio for a Fallas illustrator' },
      s: { es: 'Miguel Ruiz dibuja València a tinta y quiere ser artista fallero.', en: 'Miguel Ruiz draws València in ink and wants to become a Fallas artist.' },
      d: { es: 'Su web es su taller: la pared con sus láminas, el corcho con lo que se hizo viral y una mesa para colorear sus dibujos.', en: 'His website is his studio: the wall with his prints, the corkboard with what went viral and a table to colour his drawings.' },
      r: [['v', V + 'cebritart-portada-d', 1280, 800], ['v', V + 'cebritart-capella-d', 1280, 800, 'm'], ['v', V + 'cebritart-nit-d', 1280, 800, 'm']],
      l: [['https://cebritart.com/', { es: 'Ver la web', en: 'Visit the site' }, 1]] },
    { id: 'jairo', n: 'Jairo Azogue', c: 'cr', k: { es: 'Portfolio de un editor de vídeo', en: 'Portfolio for a video editor' },
      s: { es: 'Jairo dirige y edita vídeo: videoclips, motion, 3D e identidad.', en: 'Jairo directs and edits video: music videos, motion, 3D and identity.' },
      d: { es: 'Su trabajo ordenado por tipo de pieza, y sus herramientas como si fueran su escritorio.', en: 'His work sorted by type of piece, and his tools shown as if they were his desk.' },
      r: [['v', V + 'jairo-portada-d', 1280, 800]],
      l: [['https://jairoazogue.com/', { es: 'Ver la web', en: 'Visit the site' }, 1]] }
  ];
  put('#cases', UX.map(proj).join('') + '<div class="pair">' + PAIR.map(proj).join('') + '</div>');
  put('#webs', WB.map(proj).join(''));
  put('#duo', CR.map(proj).join(''));
  /* Claroscuro y DTR abren el visor, como antes */
  [['claroscuro', 'cc', 1], ['dtr', 'dtr', 0]].forEach(function (x) { $$('#' + x[0] + ' .p8-l .lk:not(.lk2)').forEach(function (a) { a.setAttribute('role', 'button'); a.dataset.lb = x[1]; a.dataset.i = x[2]; }); });
  root.classList.add('v8');
})();

/* logos: se cargan en línea para animar sus piezas (la entrada de la web anterior) y se igualan por superficie, no por ancho */
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  var bx = function (el) { try { return el.getBBox(); } catch (e) { return { x: 0, y: 0, width: 0, height: 0 }; } };
  var wrap = function (el, role, d) { var g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'u r-' + role); g.style.setProperty('--d', Math.round(d)); el.parentNode.insertBefore(g, el); g.appendChild(el); return g; };
  var group = function (parent, role, d) { var g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'u r-' + role); g.style.setProperty('--d', d); while (parent.firstChild) g.appendChild(parent.firstChild); parent.appendChild(g); return g; };
  var setup = {
    vora: function (svg) {
      var sol = svg.querySelector('#sol'), vb = svg.viewBox.baseVal;
      if (sol) {
        var b = sol.getBBox(), cx = b.x + b.width / 2, cy = b.y + b.height, R = Math.hypot(b.width / 2, b.height) * 1.05;
        var cp = document.createElementNS(NS, 'clipPath'); cp.id = 'vsun' + Math.random().toString(36).slice(2, 7);
        var c = document.createElementNS(NS, 'circle'); c.setAttribute('cx', cx); c.setAttribute('cy', cy); c.setAttribute('class', 'sun-c'); c.style.setProperty('--R', R + 'px');
        cp.appendChild(c); svg.insertBefore(cp, svg.firstChild); sol.setAttribute('clip-path', 'url(#' + cp.id + ')'); sol.classList.add('sun');
      }
      [].slice.call(svg.querySelectorAll('#nombre > path')).map(function (p) { return { p: p, x: bx(p).x }; }).sort(function (a, b) { return a.x - b.x; })
        .forEach(function (o, i) { wrap(o.p, 'rise', 420 + i * 70); });
      var lm = svg.querySelector('#lema'); if (lm) group(lm, 'rise', 900);
    },
    nidoo: function (svg) {
      var e = svg.querySelector('#s-ese > path'), c = svg.querySelector('#s-color');
      if (c) wrap(c, 'pop', 0); if (e) wrap(e, 'pop', 140);
      var lt = svg.querySelector('#letras'); if (lt) group(lt, 'rise', 420);
    },
    cafe: function (svg) {
      var els = [].slice.call(svg.querySelectorAll('path, use')).filter(function (el) { return !el.closest('defs, clipPath'); });
      var boxes = els.map(function (el) { var r = bx(el), m = el.getCTM && el.getCTM(); var cy = r.y + r.height / 2, y = m ? m.f + cy * m.d + (r.x + r.width / 2) * m.b : cy; return { el: el, y: y }; });
      var top = Math.min.apply(null, boxes.map(function (b) { return b.y; })), bot = Math.max.apply(null, boxes.map(function (b) { return b.y; }));
      boxes.forEach(function (b) { var leaf = (b.y - top) / Math.max(1, bot - top) < .18; wrap(b.el, leaf ? 'leaf' : 'rise', leaf ? 0 : 320); });
    }
  };
  /* misma superficie para los tres: ancho = raíz(área · proporción), con topes */
  var AREA = .085, TW = 1, TH = .75;
  /* se anima cada vez que la baldosa entra en pantalla y otra vez al pasar el ratón */
  var hide = function (tl) { tl.classList.add('off'); tl.classList.remove('on'); void tl.offsetWidth; tl.classList.remove('off'); };
  var replay = function (tl) { hide(tl); requestAnimationFrame(function () { requestAnimationFrame(function () { tl.classList.add('on'); }); }); };
  var tio2 = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.intersectionRatio >= .45) { if (!e.target.classList.contains('on')) replay(e.target); } else if (!e.isIntersecting) hide(e.target); }); }, { threshold: [0, .45] });
  $$('#brands .tl').forEach(function (tl) {
    var img = tl.querySelector('img'), u = img.getAttribute('src'), brand = (u.match(/([\w-]+)\.svg$/) || [])[1];
    fetch(u).then(function (r) { return r.text(); }).then(function (t) {
      var w = document.createElement('div'); w.innerHTML = t; var svg = w.querySelector('svg'); if (!svg) return;
      var vb = svg.viewBox.baseVal, r = vb && vb.width ? vb.width / vb.height : 1;
      var lw = Math.min(.62, Math.sqrt(AREA * r)); if (lw / r > TH * .56) lw = TH * .56 * r;
      svg.removeAttribute('width'); svg.removeAttribute('height'); svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('role', 'img');
      svg.setAttribute('class', 'lgo lg-' + brand); svg.style.width = (lw / TW * 100).toFixed(1) + '%';
      tl.replaceChild(svg, img); tl.setAttribute('aria-label', img.alt);
      try { if (setup[brand]) setup[brand](svg); } catch (e) {}
      tio2.observe(tl);
      if (!reduce) { var bt = tl.closest('.bt'), hv = 0; bt.addEventListener('mouseenter', function () { var n = Date.now(); if (n - hv > 1600) { hv = n; replay(tl); } }); }
    }).catch(function () { tl.classList.add('on'); });
  });
})();

if (location.hash && location.hash.length > 1) { var tg = document.getElementById(location.hash.slice(1)); if (tg) requestAnimationFrame(function () { tg.scrollIntoView(); }); }

/* ---------- vídeos: se cargan y se reproducen solo en pantalla ---------- */
var vio = new IntersectionObserver(function (es) {
  es.forEach(function (e) {
    var v = e.target;
    if (e.isIntersecting) { if (!v.src && v.dataset.src) v.src = v.dataset.src; if (!reduce) { var p = v.play(); if (p) p.catch(function () {}); } }
    else if (!v.paused) v.pause();
  });
}, { rootMargin: '120px' });
$$('#cases video, #webs video, #duo video, #cp video').forEach(function (v) { vio.observe(v); });

/* ---------- aparición ---------- */
var rio = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
$$('.rv').forEach(function (e) { rio.observe(e); });

/* ---------- visor ---------- */
var lb = $('#lb'), lbG = null, lbI = 0, lastF = null;
function lbShow() {
  var it = LB[lbG][lbI];
  var cl = it.tall ? 'tall' : it.fit ? 'fit' : '';
  $('#lbIn').className = 'lb-in' + (it.fit ? ' fit' : '');
  $('#lbIn').innerHTML = it.vid ? '<video class="fit" src="' + it.vid + '" muted playsinline loop autoplay aria-label="' + esc(it.t) + '"></video>'
    : '<img src="' + it.src + '" alt="' + esc(it.t) + '"' + (cl ? ' class="' + cl + '"' : '') + '>';
  $('#lbT').textContent = it.t; $('#lbN').textContent = LB[lbG].length > 1 ? (lbI + 1) + ' / ' + LB[lbG].length : '';
  $('#lbP').hidden = $('#lbNx').hidden = LB[lbG].length < 2; $('#lbIn').scrollTop = 0;
}
document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-lb]'); if (!b) return;
  if (b.tagName === 'A') e.preventDefault();
  lbG = b.dataset.lb; lbI = +b.dataset.i || 0; lastF = b; lbShow(); lb.showModal();
});
var mv = function (d) { lbI = (lbI + d + LB[lbG].length) % LB[lbG].length; lbShow(); };
$('#lbX').onclick = function () { lb.close(); };
$('#lbP').onclick = function () { mv(-1); }; $('#lbNx').onclick = function () { mv(1); };
lb.addEventListener('click', function (e) { if (e.target === lb || e.target.id === 'lbIn') lb.close(); });
lb.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') mv(1); if (e.key === 'ArrowLeft') mv(-1); });
lb.addEventListener('close', function () { if (lastF) lastF.focus(); });

/* ---------- texto que rueda al pasar el ratón ---------- */
var roll = function (el) {
  if (el._rl) return; el._rl = 1;
  var t = el.textContent, mk = function () { var sp = document.createElement('span'); t.split('').forEach(function (c, i) { var x = document.createElement('i'); x.textContent = c; x.style.setProperty('--i', i); sp.appendChild(x); }); return sp; };
  var w = document.createElement('span'); w.className = 'rl'; w.setAttribute('aria-hidden', 'true'); w.appendChild(mk()); w.appendChild(mk());
  if (!el.getAttribute('aria-label') && /^(A|BUTTON)$/.test(el.tagName)) el.setAttribute('aria-label', t.trim());
  el.textContent = ''; el.appendChild(w);
};
if (!reduce) { $$('[data-roll]').forEach(roll); }
var clk = $('#clock'); var tick = function () { try { clk.textContent = new Intl.DateTimeFormat('es-ES', { timeZone: 'Europe/Madrid', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date()); } catch (e) {} };
tick(); setInterval(tick, 20000);

/* ---------- correo ---------- */
var toast = function (t) { var el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(el._t); el._t = setTimeout(function () { el.classList.remove('on'); }, 2200); };
$('#mail').addEventListener('click', function () {
  var m = 'mariaurbanoeu@gmail.com';
  var h = $('#mailH'), ok = function () { toast(L(S.copied)); h.textContent = EN ? 'Copied!' : '¡Copiado!'; setTimeout(function () { h.textContent = EN ? 'Click to copy it' : 'Pulsa para copiarlo'; }, 2200); };
  if (navigator.clipboard) navigator.clipboard.writeText(m).then(ok, function () { location.href = 'mailto:' + m; });
  else location.href = 'mailto:' + m;
});

/* ---------- movimiento ligado al scroll ---------- */
/* títulos de sección: suben desde su línea, como en la portada */
$$('.sec-h h2, .ft h2').forEach(function (h) { h.innerHTML = '<span class="ln"><span>' + h.innerHTML + '</span></span>'; h.classList.add('mk'); });
var mio = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); mio.unobserve(e.target); } }); }, { rootMargin: '0px 0px -12% 0px' });
$$('.mk, .lh, .st, .br, .dec, .proc-g, .mail').forEach(function (e) { mio.observe(e); });
/* títulos enormes: letra a letra */
$$('.big-t').forEach(function (h) {
  var i = 0; h.setAttribute('aria-label', h.textContent);
  h.innerHTML = h.textContent.split(' ').map(function (w) { return '<span class="w" aria-hidden="true">' + w.split('').map(function (ch) { return '<span class="c"><span style="--i:' + (i++) + '">' + esc(ch) + '</span></span>'; }).join('') + '</span>'; }).join(' ');
  mio.observe(h);
});
/* galería de pantallas: se queda fija y avanza en horizontal mientras bajas */
var gals = $$('.gal');
function sizeGal() { gals.forEach(function (g) { var t = $('.trk', g), max = Math.max(0, t.scrollWidth - innerWidth); g._max = max; g.style.height = (innerHeight + max) + 'px'; }); }
function onScr() {
  gals.forEach(function (g) {
    var r = g.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
    var k = g._max ? Math.min(1, Math.max(0, -r.top / g._max)) : 0;
    $('.trk', g).style.transform = 'translate3d(' + (-g._max * k).toFixed(1) + 'px,0,0)';
    $('.gal-bar i', g).style.transform = 'scaleX(' + k.toFixed(3) + ')';
  });
}
if (!reduce) { sizeGal(); addEventListener('scroll', onScr, { passive: true }); addEventListener('resize', function () { sizeGal(); onScr(); }); addEventListener('load', function () { sizeGal(); onScr(); }); onScr(); }
else gals.forEach(function (g) { g.classList.add('free'); });

/* decisiones: se enciende la que pasa por el centro de la pantalla */
var dio = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle('on', e.isIntersecting); }); }, { rootMargin: '-45% 0px -45% 0px' });
$$('.mid .dec li').forEach(function (l) { dio.observe(l); });

/* color: cada proyecto tiñe la página al llegar a él */
var tio = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) document.body.dataset.th = e.target.dataset.th || ''; }); }, { rootMargin: '-50% 0px -50% 0px' });
$$('#top, .sec-h, #estilo, #marcas, #perfil, #contacto').forEach(function (e) { e.dataset.th = ''; tio.observe(e); });
(PAGE ? ['justo', 'cita', 'claroscuro', 'dtr', 'nails', 'kronox', 'amigos'] : []).forEach(function (id) { var e = document.getElementById(id); if (e) { e.dataset.th = id; tio.observe(e); } });
if (PAGE) document.body.dataset.th = PAGE;

/* scroll con inercia */
if (!reduce && window.Lenis) {
  var lenis = new window.Lenis({ duration: 1.1, easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); }, smoothWheel: true });
  (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(0);
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-lb]')) { lenis.stop(); return; }
    var a = e.target.closest('a[href^="#"]'); if (!a) return; var id = a.getAttribute('href'); if (id.length < 2) return; var t = $(id); if (!t) return; e.preventDefault(); lenis.scrollTo(t, { offset: -10 });
  });
  $('#lb').addEventListener('close', function () { lenis.start(); });
}

/* ---------- cabecera ---------- */
var hd = $('#hd');
addEventListener('scroll', function () { hd.classList.toggle('sc', scrollY > innerHeight * .7); }, { passive: true });

/* ---------- Claroscuro: contraste en vivo ---------- */
(function () {
  var F = $('#ccF'), B = $('#ccB'); if (!F) return;
  var hex2 = function (h) { h = h.replace('#', ''); return [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16); }); };
  var lin = function (c) { c /= 255; return c <= .03928 ? c / 12.92 : Math.pow((c + .055) / 1.055, 2.4); };
  var lum = function (r) { return .2126 * lin(r[0]) + .7152 * lin(r[1]) + .0722 * lin(r[2]); };
  var ratio = function (a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  var toHsl = function (r) { var R = r[0] / 255, G = r[1] / 255, Bb = r[2] / 255, mx = Math.max(R, G, Bb), mn = Math.min(R, G, Bb), h = 0, s = 0, l = (mx + mn) / 2, d = mx - mn;
    if (d) { s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === R ? (G - Bb) / d + (G < Bb ? 6 : 0) : mx === G ? (Bb - R) / d + 2 : (R - G) / d + 4; h /= 6; } return [h, s, l]; };
  var toRgb = function (h, s, l) { if (!s) return [l, l, l].map(function (v) { return Math.round(v * 255); });
    var q = l < .5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q, f = function (t) { t = (t + 1) % 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < .5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; };
    return [f(h + 1 / 3), f(h), f(h - 1 / 3)].map(function (v) { return Math.round(v * 255); }); };
  var toHex = function (r) { return '#' + r.map(function (v) { return ('0' + v.toString(16)).slice(-2); }).join(''); };
  var fmt = function (n) { return (Math.floor(n * 100) / 100).toFixed(2).replace('.', EN ? '.' : ','); };
  function up() {
    var f = hex2(F.value), b = hex2(B.value), r = ratio(f, b);
    $('#ccPrev').style.cssText = 'background:' + B.value + ';color:' + F.value;
    $('#ccFv').textContent = F.value.toUpperCase(); $('#ccBv').textContent = B.value.toUpperCase();
    $('#ccR').textContent = fmt(r) + ':1';
    $('#ccAA').classList.toggle('ok', r >= 4.5); $('#ccAAA').classList.toggle('ok', r >= 7);
    $('#ccFix').disabled = r >= 4.5;
  }
  $('#ccFix').addEventListener('click', function () {
    var f = hex2(F.value), b = hex2(B.value), h = toHsl(f), best = null;
    for (var k = 1; k <= 100; k++) {
      [-1, 1].forEach(function (s) { if (best) return; var l = h[2] + s * k / 100; if (l < 0 || l > 1) return; var c = toRgb(h[0], h[1], l); if (ratio(c, b) >= 4.5) best = c; });
      if (best) break;
    }
    if (!best) return;
    if (reduce) { F.value = toHex(best); up(); return; }
    var from = f, t0 = performance.now(), D = 1100;
    (function fr(now) { var k = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - k, 3);
      F.value = toHex(from.map(function (v, i) { return Math.round(v + (best[i] - v) * e); })); up();
      if (k < 1) requestAnimationFrame(fr); })(t0);
  });
  var seen = false; new IntersectionObserver(function (es) { if (es[0].isIntersecting && !seen) { seen = true; setTimeout(function () { $('#ccFix').click(); }, 900); } }, { threshold: .6 }).observe($('#cc'));
  F.addEventListener('input', up); B.addEventListener('input', up); up();
})();

/* ---------- portada: el montaje ---------- */
var NM = { 'Barra de estado': 'Status bar', 'Título': 'Title', 'Tarjeta de sugerencia': 'Suggestion card', 'Selector de comida': 'Meal picker', 'Filtros': 'Filters', 'Tarjeta de receta': 'Recipe card', 'Barra de pestañas': 'Tab bar',
  'Logotipo': 'Logo', 'Saludo': 'Greeting', 'Botón principal': 'Main button', 'Título de sección': 'Section title', 'Tarjeta de cita': 'Appointment card', 'Fila de lista': 'List row', 'Enlace de llamada': 'Call link', 'Nota legal': 'Legal note',
  'Ciruela': 'Plum', 'Naranja': 'Orange', 'Lila': 'Lilac', 'Fondo': 'Background', 'Azul': 'Blue', 'Verde': 'Green', 'Tarjeta': 'Card', 'Hoy': 'Today', 'Inicio': 'Home' };
var tr = function (s) { return EN && NM[s] ? NM[s] : s; };
var P = [
  { id: 'justo', name: 'Justo', kind: { es: 'App diseñada en Figma', en: 'App designed in Figma' }, img: 'justo-hoy', vid: 'justo-flujo-pantalla', screen: 'Hoy', tint: '#F4EEF8',
    font: ['Inter', 'Inter, system-ui, sans-serif'], sw: [['#4C2A5F', 'Ciruela'], ['#F7BA8D', 'Naranja'], ['#EBD4FF', 'Lila'], ['#F5F1F9', 'Fondo']],
    pc: [[0,35,0,1,'Barra de estado'],[35,75,0,1,'Título'],[75,145,0,1,'Tarjeta de sugerencia'],[148,186,.05,.95,'Selector de comida'],[190,226,.04,.86,'Filtros'],[232,320,.05,.95,'Tarjeta de receta'],[324,402,.05,.95,'Tarjeta de receta'],[404,478,.05,.95,'Tarjeta de receta'],[505,556,.05,.95,'Barra de pestañas']] },
  { id: 'cita', short: { es: 'Cita previa', en: 'Appointments' }, name: { es: 'Cita previa', en: 'Appointments' }, kind: { es: 'App diseñada en Figma', en: 'App designed in Figma' }, img: 'cita-inicio', vid: 'cita-flujo-pantalla', screen: 'Inicio', tint: '#EDF2F9',
    font: ['Roboto', 'Roboto, system-ui, sans-serif'], sw: [['#0D4A9C', 'Azul'], ['#136135', 'Verde'], ['#F4F6FA', 'Fondo'], ['#FFFFFF', 'Tarjeta']],
    pc: [[35,70,.05,.36,'Logotipo'],[84,132,.05,.9,'Saludo'],[145,231,.05,.95,'Botón principal'],[249,269,.05,.5,'Título de sección'],[274,360,.05,.95,'Tarjeta de cita'],[369,412,.05,.95,'Fila de lista'],[412,456,.05,.95,'Fila de lista'],[489,522,.25,.75,'Enlace de llamada'],[524,542,.05,.9,'Nota legal']] }
];
var hero = $('#top');
/* portada v8: del Figma a la web. A la izquierda del divisor, el lienzo real de Figma de Justo con sus capas reales;
   a la derecha, la misma pantalla en la web. Al pasar por la pantalla (o tocarla) se marca su capa con su tamaño del archivo. */
if (hero && root.classList.contains('v8')) (function () {
  var stg = $('#stg'), W = 402, H = 874;
  /* nombres, posiciones y tamaños reales del marco «10 hoy» del archivo de Justo */
  var LY = [['10 hoy', 0, 0, 0, 402, 874], ['contenido', 1, 20, 62, 362, 794], ['título', 2, 20, 62, 362, 44], ['muñeco y mensaje', 2, 20, 122, 362, 96],
    ['selector de comida', 2, 20, 234, 362, 52], ['atajos', 2, 20, 302, 362, 44], ['opciones', 2, 20, 362, 362, 378], ['plato elegido', 2, 0, 0, 0, 0, 1],
    ['barra de estado', 1, 0, 0, 402, 54], ['pestañas', 1, 20, 790, 362, 64]];
  var LEAF = LY.filter(function (l) { return l[1] === 2 && !l[6] || l[0] === 'barra de estado' || l[0] === 'pestañas'; });
  stg.removeAttribute('aria-hidden'); stg.className = 'stg fwm';
  stg.innerHTML = '<div class="fw" id="fw">' +
    '<div class="fw-web"><div class="fw-ph"><div class="ph"><div class="scr"><img src="' + FIG + 'justo-hoy.webp?v=4" alt="' + (EN ? 'Justo, Today screen, coded' : 'Justo, pantalla Hoy, ya en la web') + '"></div></div></div></div>' +
    '<div class="fw-fig"><img class="fw-cap" src="' + V + 'justo-figma.webp" alt="' + (EN ? 'Justo in Figma, Today frame selected' : 'Justo en Figma, con el marco Hoy seleccionado') + '">' +
    '<div class="fw-lp" role="group" aria-label="' + (EN ? 'Layers' : 'Capas') + '"><p>' + (EN ? 'Layers' : 'Capas') + '</p>' + LY.map(function (l, k) {
      return '<button type="button" data-k="' + k + '" data-l="' + l[1] + '"' + (l[6] ? ' class="off" disabled' : '') + '><i>' + (l[1] === 2 ? '▢' : '#') + '</i>' + l[0] + '</button>';
    }).join('') + '<small>' + (EN ? 'Hover the screen to see its layers' : 'Pasa por la pantalla para ver sus capas') + '</small></div></div>' +
    '<div class="fw-ins" aria-live="polite"><b></b></div>' +
    '<div class="fw-dv" role="slider" tabindex="0" aria-label="' + (EN ? 'Move the divider between Figma and the web' : 'Mover el divisor entre Figma y la web') + '" aria-valuemin="0" aria-valuemax="100">' +
    '<i><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4 2 9l5 5M11 4l5 5-5 5"/></svg></i>' +
    '<span class="a">' + (EN ? 'In Figma' : 'En Figma') + '</span><span class="b">' + (EN ? 'On the web' : 'En la web') + '</span></div></div>';
  var fw = $('#fw'), fig = $('.fw-fig', fw), cap = $('.fw-cap', fw), ph = $('.fw-ph', fw), lp = $('.fw-lp', fw), ins = $('.fw-ins', fw), dv = $('.fw-dv', fw), G = {}, f = null, pin = -1;
  function geom() {
    var w = fw.clientWidth, h = fw.clientHeight, narrow = w < 640;
    var SH = Math.min(h * (narrow ? .8 : .76), 640), SW = SH * W / H, b = Math.max(6, SW * .035);
    var SX = Math.round((narrow ? w * .5 : (196 + w) / 2) - SW / 2), SY = Math.round((h - SH) / 2 - (narrow ? 14 : 18));
    G = { w: w, h: h, SW: SW, SH: SH, SX: SX, SY: SY, k: SW / W, narrow: narrow };
    ph.style.cssText = 'left:' + (SX - b) + 'px;top:' + (SY - b) + 'px;width:' + (SW + 2 * b) + 'px;height:' + (SH + 2 * b) + 'px;--b:' + b + 'px;--R:' + (SW * .14 + b) + 'px';
    /* en la captura, el marco «Hoy» ocupa 294 × 640 px desde (604, 150) */
    var s = SW / 294; cap.style.cssText = 'width:' + 1440 * s + 'px;left:' + (SX - 604 * s) + 'px;top:' + (SY - 150 * s) + 'px';
    dv.querySelector('i').style.top = (SY + SH / 2 - 22) + 'px';
    $$('span', dv).forEach(function (e) { e.style.top = (SY + SH + 26) + 'px'; });
    if (f === null) f = (SX + SW * .46) / w;
    set(f);
    if (pin >= 0) show(pin);
  }
  function set(v) {
    f = Math.max(0, Math.min(1, v)); var x = f * G.w;
    fw.style.setProperty('--x', x + 'px');
    dv.setAttribute('aria-valuenow', Math.round(f * 100));
    dv.setAttribute('aria-valuetext', f > .98 ? (EN ? 'All Figma' : 'Todo Figma') : f < .02 ? (EN ? 'All web' : 'Todo web') : Math.round(f * 100) + '% Figma');
  }
  function show(k) {
    $$('button', lp).forEach(function (e) { e.classList.toggle('on', +e.dataset.k === k); });
    if (k < 0) { ins.classList.remove('on'); return; }
    var l = LY[k], K = G.k;
    ins.style.cssText = 'left:' + (G.SX + l[2] * K) + 'px;top:' + (G.SY + l[3] * K) + 'px;width:' + l[4] * K + 'px;height:' + l[5] * K + 'px';
    $('b', ins).textContent = l[0] + ' · ' + l[4] + ' × ' + l[5];
    ins.classList.add('on');
  }
  function at(e) {
    var r = fw.getBoundingClientRect(), x = (e.clientX - r.left - G.SX) / G.k, y = (e.clientY - r.top - G.SY) / G.k;
    if (x < 0 || y < 0 || x > W || y > H) return -1;
    for (var i = 0; i < LEAF.length; i++) { var l = LEAF[i]; if (x >= l[2] && x <= l[2] + l[4] && y >= l[3] && y <= l[3] + l[5]) return LY.indexOf(l); }
    return 0;
  }
  fw.addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse' || drag || lp.contains(e.target) || pin >= 0) return; show(at(e)); });
  fw.addEventListener('pointerleave', function () { if (pin < 0) show(-1); });
  fw.addEventListener('click', function (e) { if (dv.contains(e.target) || lp.contains(e.target)) return; var k = at(e); pin = k === pin ? -1 : k; show(pin); });
  $$('button', lp).forEach(function (bt) {
    var k = +bt.dataset.k;
    bt.addEventListener('pointerenter', function () { show(k); });
    bt.addEventListener('focus', function () { show(k); });
    bt.addEventListener('blur', function () { if (pin < 0) show(-1); });
    bt.addEventListener('click', function () { pin = k === pin ? -1 : k; show(pin); });
  });
  var drag = false;
  dv.addEventListener('pointerdown', function (e) { drag = true; fw.classList.remove('go'); dv.setPointerCapture(e.pointerId); show(pin); e.preventDefault(); });
  dv.addEventListener('pointermove', function (e) { if (!drag) return; var r = fw.getBoundingClientRect(); set((e.clientX - r.left) / r.width); });
  dv.addEventListener('pointerup', function () { drag = false; });
  dv.addEventListener('pointercancel', function () { drag = false; });
  dv.addEventListener('keydown', function (e) {
    var d = { ArrowLeft: -.05, ArrowRight: .05, ArrowDown: -.05, ArrowUp: .05 }[e.key];
    if (d) { fw.classList.add('go'); set(f + d); e.preventDefault(); }
    if (e.key === 'Home' || e.key === 'End') { fw.classList.add('go'); set(e.key === 'Home' ? 0 : 1); e.preventDefault(); }
  });
  geom();
  /* el divisor barre de «todo Figma» a su sitio */
  var to = f, sweep = function (ms) { set(1); setTimeout(function () { fw.classList.add('go'); set(to); }, ms); };
  /* intro (una vez por sesión): el lienzo real ocupa la pantalla y se encoge hasta su sitio en la portada.
     Solo espera a las dos imágenes reales; si tardan más de 300 ms se ve una línea de carga. Se salta con clic, tecla o scroll. */
  var IX = root.classList.contains('ix-on');
  var endIx = function () { root.classList.remove('ix-on', 'ix-hold', 'ix-ready'); try { sessionStorage.setItem('ix', '1'); } catch (e) {} };
  if (IX && !reduce && scrollY < 40 && !location.hash) intro(); else { if (IX) endIx(); if (!reduce) sweep(700); }
  function intro() {
    var L = typeof lenis !== 'undefined' && lenis, raf = 0, tms = [], over = false;
    if (L) L.stop();
    var fin = fw.getBoundingClientRect(), R0 = parseFloat(getComputedStyle(fw).borderTopLeftRadius) || 0;
    var A = { x: 0, y: 0, w: innerWidth, h: innerHeight, r: 0 }, Z = { x: fin.left, y: fin.top, w: fin.width, h: fin.height, r: R0 };
    var box = function (b) { fw.style.left = b.x + 'px'; fw.style.top = b.y + 'px'; fw.style.width = b.w + 'px'; fw.style.height = b.h + 'px'; fw.style.borderRadius = b.r + 'px'; geom(); };
    var sk = document.createElement('button'); sk.type = 'button'; sk.className = 'fw-sk'; sk.textContent = EN ? 'Skip' : 'Saltar';
    var ld = document.createElement('i'); ld.className = 'fw-ld'; ld.setAttribute('aria-hidden', 'true');
    fw.appendChild(sk); fw.appendChild(ld);
    f = 1; fw.classList.add('ix'); box(A); root.classList.add('ix-ready');
    var stop = function (e) { if (over) return; over = true; tms.forEach(clearTimeout); cancelAnimationFrame(raf);
      if (e && e.type === 'keydown' && e.key !== 'Tab') e.preventDefault(); /* la tecla que salta la intro no mueve la página */
      ['keydown', 'wheel', 'touchmove'].forEach(function (ev) { removeEventListener(ev, stop); });
      fw.classList.remove('ix', 'ld', 'sh'); fw.style.cssText = ''; sk.remove(); ld.remove(); f = to; geom(); endIx(); if (L) L.start(); };
    sk.addEventListener('click', stop);
    addEventListener('keydown', stop); ['wheel', 'touchmove'].forEach(function (ev) { addEventListener(ev, stop, { passive: true }); });
    var ease = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
    var shrink = function () {
      if (over) return; fw.classList.remove('ld'); fw.classList.add('sh');
      var t0 = performance.now(), D = 1150, held = true;
      (function step(now) {
        if (over) return;
        var k = Math.min(1, (now - t0) / D), e = ease(k);
        if (held && k > .3) { held = false; root.classList.remove('ix-hold'); }
        box({ x: A.x + (Z.x - A.x) * e, y: A.y + (Z.y - A.y) * e, w: A.w + (Z.w - A.w) * e, h: A.h + (Z.h - A.h) * e, r: A.r + (Z.r - A.r) * e });
        if (k < 1) { raf = requestAnimationFrame(step); return; }
        over = true; ['keydown', 'wheel', 'touchmove'].forEach(function (ev) { removeEventListener(ev, stop); });
        fw.classList.remove('ix', 'sh'); fw.style.cssText = ''; sk.remove(); ld.remove(); geom(); endIx(); if (L) L.start(); sweep(250);
      })(t0);
    };
    var imgs = [cap, $('.fw-web img', fw)], ok = function (i) { return i.complete && i.naturalWidth > 0; };
    tms.push(setTimeout(function () { if (!imgs.every(ok)) fw.classList.add('ld'); }, 300));
    tms.push(setTimeout(stop, 4500)); /* red muy lenta: se entra directo */
    var wait = function () { if (over) return; if (imgs.every(ok)) tms.push(setTimeout(shrink, 650)); else tms.push(setTimeout(wait, 60)); };
    wait();
  }
  var rz; if (window.ResizeObserver) new ResizeObserver(function () { clearTimeout(rz); rz = setTimeout(geom, 120); }).observe(fw);
})();
if (hero && !root.classList.contains('v8')) (function () {
var cur = 0, stg = $('#stg'), dev = $('#dev'), lay = $('#lay'), items = [], tm = [], auto, G = {}, phase = 0, hover = false, live = true;
var th = $('#th');
P.forEach(function (p, j) {
  var b = document.createElement('button'); b.type = 'button';
  b.innerHTML = '<img src="' + FIG + p.img + '.webp?v=4" alt=""><span><b>' + esc(L(p.name)) + '</b><span>' + esc(L(p.kind)) + '</span></span>';
  b.onclick = function () { if (j !== cur) go(j); }; th.appendChild(b);
});
function later(f, ms) { tm.push(setTimeout(f, reduce ? 0 : ms)); }
function geom() {
  var w = stg.clientWidth, h = stg.clientHeight, narrow = w < 640;
  var PH = Math.min(h * (narrow ? .74 : .82), 700), PW = PH * 0.4885, b = Math.max(7, PW * .035), R = PW * .16;
  var SW = PW - 2 * b, SH = PH - 2 * b;
  G = { w: w, h: h, PW: PW, PH: PH, b: b, R: R, SW: SW, SH: SH, narrow: narrow, SX: w / 2 - PW / 2 + b, SY: h * .46 - PH / 2 + b };
  dev.style.cssText = 'width:' + PW + 'px;height:' + PH + 'px;margin-left:' + (-PW / 2) + 'px;margin-top:' + (-PH / 2) + 'px;--R:' + R + 'px;--b:' + b + 'px;--ri:' + (R - b) + 'px';
  lay.style.setProperty('--ri', (R - b) + 'px');
  $('#shd').style.top = (PH - 10) + 'px';
}
function cls(c, on) { dev.classList.toggle(c, !!on); lay.classList.toggle(c, !!on); }
function sheet(p) {
  var SX = G.SX, SY = G.SY, SW = G.SW, SH = G.SH, gap = 48, LBL = 20, SP = 18;
  var Lr = SX - G.b - gap, Rl = SX + SW + G.b + gap;
  var colW = Math.min(Lr - 16, G.w - Rl - 16);
  var s = Math.min(.6, colW / SW), cs, chipH, tyH, out, col;
  for (var it = 0; it < 6; it++) {
    cs = Math.min(.8, colW / (4 * 64)); chipH = 92 * cs + SP; tyH = 104 * .78 + SP;
    col = [chipH + tyH, 0]; out = [];
    p.pc.forEach(function (r) { var h = (r[1] - r[0]) / 562 * SH * s, k = col[0] <= col[1] ? 0 : 1; out.push({ c: k, y: col[k] + LBL }); col[k] += LBL + h + SP; });
    var tall = Math.max(col[0], col[1]), room = SH + 40;
    if (tall <= room) break;
    s *= room / tall * .98;
  }
  var off = [SY + (SH - col[0]) / 2, SY + (SH - col[1]) / 2];
  return { s: s, cs: cs, Lr: Lr, Rl: Rl, pos: out, off: off, chipY: off[0], tyY: off[0] + chipH };
}
function step(n) {
  $$('#stp>span').forEach(function (e, k) { e.classList.toggle('on', k < n); });
  $$('#stp i').forEach(function (e, k) { e.classList.toggle('on', k < n - 1); });
}
function build() {
  tm.forEach(clearTimeout); tm = []; phase = 0;
  var p = P[cur], url = 'url(' + FIG + p.img + '.webp?v=4)';
  if (!root.classList.contains('v8')) { hero.style.setProperty('--tint', p.tint); hd.style.setProperty('--tint', p.tint); }
  [].forEach.call(th.children, function (b, j) { b.classList.toggle('on', j === cur); });
  $('#cs').href = '#' + p.id;
  $('#pe').textContent = '';
  dev.className = 'dev'; lay.className = 'lay';
  $('#base').style.backgroundImage = url; $('#full').style.backgroundImage = url;
  var vd = $('#vd'); vd.pause(); var vs = V + p.vid + '.mp4?v=4'; if (!vd.src.endsWith(vs)) vd.src = vs;
  lay.innerHTML = ''; items = [];
  geom();
  var SX = G.SX, SY = G.SY, SW = G.SW, SH = G.SH, Lo = G.narrow ? null : sheet(p), extra = [];
  if (Lo) {
    p.sw.forEach(function (c, k) {
      var el = document.createElement('div'); el.className = 'chip';
      el.innerHTML = '<i style="background:' + c[0] + '"></i>' + tr(c[1]) + '<br>' + c[0];
      el.style.left = (Lo.Lr - (4 - k) * 64 * Lo.cs) + 'px'; el.style.top = Lo.chipY + 'px';
      el.style.transform = 'scale(' + Lo.cs + ') translateY(14px)';
      lay.appendChild(el); extra.push(el);
    });
    var ty = document.createElement('div'); ty.className = 'tyc';
    ty.innerHTML = '<b style="font-family:' + p.font[1] + '">Aa</b><span>' + p.font[0] + '</span>';
    lay.appendChild(ty);
    ty.style.top = Lo.tyY + 'px'; ty.style.left = (Lo.Lr - ty.offsetWidth * .78) + 'px';
    ty.style.transform = 'scale(.78) translateY(14px)'; extra.push(ty);
  }
  p.pc.forEach(function (r, k) {
    var y0 = r[0] / 562 * SH, y1 = r[1] / 562 * SH, x0 = r[2] * SW, x1 = r[3] * SW, w = x1 - x0, h = y1 - y0;
    var el = document.createElement('div'); el.className = 'pc' + (r[0] === 0 ? ' top' : ''); el.dataset.n = tr(r[4]);
    el.style.cssText = 'left:' + (SX + x0) + 'px;top:' + (SY + y0) + 'px;width:' + w + 'px;height:' + h + 'px;background-image:' + url + ';background-size:' + SW + 'px ' + SH + 'px;background-position:' + (-x0) + 'px ' + (-y0) + 'px';
    var t;
    if (Lo) { var q = Lo.pos[k], sx = q.c === 0 ? Lo.Lr - w * Lo.s : Lo.Rl, sy = Lo.off[q.c] + q.y; t = 'translate(' + (sx - SX - x0) + 'px,' + (sy - SY - y0) + 'px) scale(' + Lo.s + ')'; el.style.setProperty('--lbl', 1 / Lo.s); }
    else t = 'translateY(' + (30 + k * 6) + 'px)';
    el.dataset.sheet = t; el.style.transform = t;
    drag(el); lay.appendChild(el); items.push(el);
  });
  items.forEach(function (el, k) { later(function () { el.style.opacity = Lo ? 1 : 0; }, 120 + k * 45); });
  extra.forEach(function (el, k) { later(function () { el.style.opacity = 1; el.style.transform = el.style.transform.replace('translateY(14px)', 'translateY(0)'); }, 200 + k * 60); });
  later(function () { step(1); cls('b', 1); }, 900);
  later(function () { step(2); }, 1700);
  later(function () { step(3); }, 2900);
  items.forEach(function (el, k) { later(function () { el.classList.add('in'); el.style.opacity = 1; el.style.transform = 'none'; }, 3000 + k * 130); });
  var end = 3000 + items.length * 130 + 900;
  later(function () { step(4); cls('f', 1); phase = 1; $('#pe').textContent = '· ' + tr(p.screen) + ', 390 × 844'; extra.forEach(function (el) { el.style.opacity = 0; }); }, end);
  later(playVid, end + 1500);
  clearTimeout(auto); if (!reduce) auto = setTimeout(function () { go((cur + 1) % P.length); }, end + 16500);
}
function playVid() { var vd = $('#vd'); if (hover || !live || reduce) return; vd.currentTime = 0; vd.play().then(function () { cls('vid', 1); $('#pe').textContent = EN ? '· prototype running' : '· prototipo en marcha'; }).catch(function () {}); }
function stopVid() { var vd = $('#vd'); if (lay.classList.contains('vid')) $('#pe').textContent = '· ' + tr(P[cur].screen) + ', 390 × 844'; cls('vid', 0); vd.pause(); }
function go(j) {
  stopVid(); tm.forEach(clearTimeout); tm = []; clearTimeout(auto); step(0); cls('f', 0); phase = 0;
  items.forEach(function (el, k) { setTimeout(function () { el.classList.remove('in'); el.style.transform = el.dataset.sheet; el.style.opacity = 0; }, k * 35); });
  $$('.chip,.tyc', lay).forEach(function (e) { e.style.opacity = 0; });
  setTimeout(function () { cur = j; build(); }, reduce ? 0 : 700);
}
function drag(el) {
  var sx, sy;
  el.addEventListener('pointerdown', function (e) { if (!el.classList.contains('in')) return; sx = e.clientX; sy = e.clientY; el.setPointerCapture(e.pointerId); el.classList.add('dr'); cls('f', 0); clearTimeout(auto); });
  el.addEventListener('pointermove', function (e) { if (!el.classList.contains('dr')) return; el.style.transform = 'translate(' + (e.clientX - sx) + 'px,' + (e.clientY - sy) + 'px)'; });
  el.addEventListener('pointerup', function () {
    if (!el.classList.contains('dr')) return;
    el.classList.remove('dr'); el.style.transform = 'none';
    setTimeout(function () { if (!lay.querySelector('.dr')) cls('f', 1); }, 900);
    auto = setTimeout(function () { go((cur + 1) % P.length); }, 9000);
  });
}
stg.addEventListener('pointerleave', function () { hover = false; if (phase) later(playVid, 600); });
stg.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'mouse') return; hover = true; stopVid(); });
/* fuera de pantalla, el montaje se para */
new IntersectionObserver(function (es) {
  var v = es[0].isIntersecting; if (v === live) return; live = v;
  if (!v) { stopVid(); tm.forEach(clearTimeout); clearTimeout(auto); } else build();
}, { threshold: .15 }).observe(hero);
addEventListener('keydown', function (e) {
  if (!live || lb.open || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
  if (e.key === 'ArrowRight') go((cur + 1) % P.length); if (e.key === 'ArrowLeft') go((cur + P.length - 1) % P.length);
});
/* si el escenario cambia de tamaño (barra del móvil, fuentes, giro), las piezas se recolocan */
var rz, fit = function () { if (Math.abs(stg.clientWidth - G.w) < 2 && Math.abs(stg.clientHeight - G.h) < 2) return; clearTimeout(rz); rz = setTimeout(build, 250); };
if (window.ResizeObserver) new ResizeObserver(fit).observe(stg); else addEventListener('resize', fit);
if (document.readyState === 'complete') build(); else addEventListener('load', build);
})();
/* textos por líneas: cada párrafo entra línea a línea con una máscara, como los títulos */
(function () {
  if (reduce) return;
  var SEL = '.sec-h p, .case-hd .k, .wp .k, .wp .d, .tz .k, .pz-r p, .du .k, .du .d, .pf-txt, .cc p, .cc-note, .dec-h, .gal-h, .proc-h, .hero-sub';
  var els = $$(SEL).filter(function (e) { return !e.children.length && e.textContent.trim().length > 0; });
  var lio = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); lio.unobserve(e.target); } }); }, { threshold: .2, rootMargin: '0px 0px -8% 0px' });
  var split = function (el) {
    var txt = el.dataset.txt || el.textContent; el.dataset.txt = txt;
    el.innerHTML = txt.trim().split(/\s+/).map(function (w) { return '<span class="lw">' + esc(w) + '</span>'; }).join(' ');
    var lines = [], top = null;
    $$('.lw', el).forEach(function (w) { var t = w.offsetTop; if (top === null || Math.abs(t - top) > 3) { lines.push([]); top = t; } lines[lines.length - 1].push(w.textContent); });
    el.innerHTML = lines.map(function (l, i) { return '<span class="sl"><span style="--l:' + i + '">' + esc(l.join(' ')) + '</span></span>'; }).join(' ');
    el.setAttribute('aria-label', txt);
  };
  els.forEach(function (el) { el.classList.add('ls'); if (el.classList.contains('hero-sub')) el.classList.add('in'); split(el); if (!el.classList.contains('in')) lio.observe(el); });
  var lw2 = innerWidth, rt;
  addEventListener('resize', function () { if (innerWidth === lw2) return; lw2 = innerWidth; clearTimeout(rt); rt = setTimeout(function () { els.forEach(split); }, 200); });
})();

/* detalles al pasar el ratón (solo con ratón): botones que se acercan al cursor, subrayado que se dibuja, flechas que se mueven y tarjetas que siguen al cursor */
(function () {
  if (reduce || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  $$('.case-ft a, .case-ft .lnk, a.cs').forEach(function (a) {
    a.classList.add('ul');
    var t = a.lastChild;
    if (t && t.nodeType === 3) { var m = t.nodeValue.match(/^(.*?)\s*([↗↓→])\s*$/); if (m) { t.nodeValue = m[1] + ' '; var ar = document.createElement('span'); ar.className = 'ar ar-' + (m[2] === '↓' ? 'd' : m[2] === '→' ? 'r' : 'u'); ar.textContent = m[2]; a.appendChild(ar); } }
  });
  $$('.btn, .hd-cv, .hd-lang, .ft-links a, .lb-x').forEach(function (b) {
    b.classList.add('mag');
    b.addEventListener('pointermove', function (e) { var r = b.getBoundingClientRect(), dx = (e.clientX - r.left - r.width / 2) / r.width, dy = (e.clientY - r.top - r.height / 2) / r.height; b.style.setProperty('--mx', (dx * 10).toFixed(1) + 'px'); b.style.setProperty('--my', (dy * 8).toFixed(1) + 'px'); b.classList.add('mv'); });
    b.addEventListener('pointerleave', function () { b.classList.remove('mv'); b.style.setProperty('--mx', '0px'); b.style.setProperty('--my', '0px'); });
  });
  var cardSel = '.pcard, .bt, .scr-g button, .dtr-g .pcard';
  document.addEventListener('pointermove', function (e) {
    var c = e.target.closest && e.target.closest(cardSel); if (!c) return;
    var r = c.getBoundingClientRect(); c.style.setProperty('--px', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(2)); c.style.setProperty('--py', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(2));
  }, { passive: true });
  document.addEventListener('pointerout', function (e) { var c = e.target.closest && e.target.closest(cardSel); if (c && !c.contains(e.relatedTarget)) { c.style.setProperty('--px', 0); c.style.setProperty('--py', 0); } });
})();

/* perfil (como en la web anterior): las palabras se enfocan con el scroll, la foto se acerca y los números ruedan */
(function () {
  var say = document.getElementById('say');
  if (say) {
    var full = say.textContent, ws = full.split(/\s+/); say.textContent = '';
    var spans = ws.map(function (w, i) { var s = document.createElement('span'); s.className = 'w'; s.setAttribute('aria-hidden', 'true'); s.textContent = w; say.appendChild(s); if (i < ws.length - 1) say.appendChild(document.createTextNode(' ')); return s; });
    var sr = document.createElement('span'); sr.className = 'sr'; sr.textContent = full; say.appendChild(sr);
    var run = function () { var r = say.getBoundingClientRect(), p = (innerHeight * .85 - r.top) / (r.height + innerHeight * .35); var k = Math.round(Math.max(0, Math.min(1, p)) * spans.length); spans.forEach(function (s, i) { s.classList.toggle('on', i < k); }); };
    if (reduce) spans.forEach(function (s) { s.classList.add('on'); }); else { addEventListener('scroll', run, { passive: true }); run(); }
  }
  var ph = document.querySelector('.pf-ph');
  if (ph) new IntersectionObserver(function (es, ob) { if (es[0].isIntersecting) { ph.classList.add('in'); ob.disconnect(); } }, { threshold: .25 }).observe(ph);
  $$('.odo').forEach(function (o) {
    var n = o.dataset.n; o.textContent = ''; var sro = document.createElement('span'); sro.className = 'sr'; sro.textContent = n; o.appendChild(sro);
    var ds = n.split('').map(function (ch, i) { var d = document.createElement('span'); d.className = 'dg'; d.setAttribute('aria-hidden', 'true'); for (var k = 0; k < 10; k++) { var x = document.createElement('i'); x.textContent = k; d.appendChild(x); } d.style.transitionDelay = (i * 120) + 'ms'; o.appendChild(d); return [d, +ch]; });
    var go = function () { ds.forEach(function (x) { x[0].style.transform = 'translateY(-' + x[1] + 'em)'; }); };
    if (reduce) go(); else new IntersectionObserver(function (es, ob) { if (!es[0].isIntersecting) return; ob.disconnect(); go(); }, { threshold: .4 }).observe(o);
  });
})();


/* al abrir un caso (como en la web anterior): en las webs se escribe su código; en UX/UI se dibuja un lienzo de Figma */
(function () {
  var unhide = function () { document.documentElement.classList.remove('intro-on'); };
  if (!PAGE || reduce || root.classList.contains('v8')) return unhide();
  var pc = CASES.filter(function (c) { return c.id === PAGE; })[0], pw = WEBS.filter(function (w) { return w.id === PAGE; })[0];
  var o = pc || pw; if (!o) return unhide();
  var el = document.createElement('div'), tm = [], over = false, h1 = $('#cp .big-t');
  if (h1) h1.classList.add('wait');
  var finish = function () {
    if (over) return; over = true; tm.forEach(clearTimeout); el.classList.add('done');
    setTimeout(function () { unhide(); el.classList.add('out'); if (h1) { h1.classList.remove('wait', 'in'); requestAnimationFrame(function () { requestAnimationFrame(function () { h1.classList.add('in'); }); }); } setTimeout(function () { el.remove(); }, 700); }, 380);
  };
  el.addEventListener('click', finish);
  if (pc) {
    el.className = 'fgb on'; el.setAttribute('aria-hidden', 'true');
    var imgs = pc.scr.slice(0, 3);
    el.innerHTML = '<div class="fgb-top"><span class="fgb-lg"><i></i><i></i><i></i></span><span class="fgb-file">' + esc(L(pc.short || pc.name)) + '</span><span class="fgb-sh">' + (EN ? 'Share' : 'Compartir') + '</span></div>' +
      '<div class="fgb-in"><aside class="fgb-side"><p>' + (EN ? 'Layers' : 'Capas') + '</p><ul>' + imgs.map(function (x, k) { return '<li style="--d:' + k + '">iPhone - ' + (k + 1) + '</li>'; }).join('') + '</ul></aside>' +
      '<div class="fgb-cv">' + imgs.map(function (x, k) { return '<div class="fgb-f" style="--d:' + k + '"><span class="fgb-n">iPhone - ' + (k + 1) + '</span><div class="fgb-b"><img src="' + FIG + x + '.webp?v=4" alt=""></div><span class="fgb-s">390 × 844</span></div>'; }).join('') + '</div></div>';
    document.body.appendChild(el);
    tm.push(setTimeout(finish, 2300));
    return;
  }
  var hesc = function (c) { return c === '<' ? '&lt;' : c === '>' ? '&gt;' : '&amp;'; };
  var hl = function (line) {
    return line.replace(/("[^"]*")|(<\/?[\w-]+|\/?>)|([<>&])/g, function (m, st, tg, ch) {
      if (st) return '<span class="c-st">' + st.replace(/[<>&]/g, hesc) + '</span>';
      if (tg) return '<span class="c-tg">' + tg.replace(/[<>&]/g, hesc) + '</span>';
      return hesc(ch);
    });
  };
  var cut = function (t, n) { t = L(t); return t.length > n ? t.slice(0, n - 1) + '…' : t; };
  var z = TZ[pw.id] || {};
  var Ls = ['<article class="caso" id="' + pw.id + '">', '  <h1>' + pw.name + '</h1>', '  <p class="problema">' + cut(z.p, 34) + '</p>', '  <p class="solucion">' + cut(z.s, 34) + '</p>', '  <video src="' + pw.vid + '.mp4" autoplay>', '</article>'];
  el.className = 'bld on'; el.setAttribute('aria-hidden', 'true');
  el.innerHTML = '<div class="bld-tab"><i></i><i></i><i></i><span>' + esc(pw.name) + ' · paulaurbanog.com</span></div><pre class="bld-code"><code></code></pre>';
  document.body.appendChild(el);
  var code = $('code', el), rows = Ls.map(function () { var r = document.createElement('span'); r.className = 'hx-ln'; code.appendChild(r); return r; });
  var li = 0, ci = 0;
  (function step() {
    if (over) return;
    if (li >= Ls.length) { tm.push(setTimeout(finish, 260)); return; }
    var ln = Ls[li], r = rows[li]; r.classList.add('typing');
    ci += 4 + (Math.random() * 4 | 0);
    if (ci >= ln.length) { r.innerHTML = hl(ln) || ' '; r.classList.remove('typing'); li++; ci = 0; tm.push(setTimeout(step, 30)); }
    else { r.textContent = ln.slice(0, ci); tm.push(setTimeout(step, 11)); }
  })();
  tm.push(setTimeout(finish, 2400));
})();

/* intro de la portada: un marco de Figma se dibuja con la portada dentro y crece hasta ser la web */
(function () {
  var R = document.documentElement;
  if (!R.classList.contains('ix-on') || R.classList.contains('v8')) return;
  var body = document.body, done = false, tm = [], raf = 0;
  var end = function () { R.classList.remove('ix-on', 'ix-hold'); try { sessionStorage.setItem('ix', '1'); } catch (e) {} };
  if (PAGE || reduce || !hero || scrollY > 40) return end();
  if (lenis) lenis.stop();
  var vw = innerWidth, vh = innerHeight, wide = vw > 820;
  var TOP = 46, SIDE = wide ? 232 : 0;
  var aw = vw - SIDE, ah = vh - TOP;
  var s = Math.min(aw * (wide ? .74 : .84) / vw, ah * .7 / vh);
  var fw = vw * s, fh = vh * s, fx = SIDE + (aw - fw) / 2, fy = TOP + (ah - fh) / 2 + 6;
  var bh = Math.max(body.scrollHeight, vh), cut = bh - vh;
  var ui = document.createElement('div'); ui.className = 'ix'; ui.setAttribute('aria-hidden', 'true');
  var lays = EN ? ['Home', 'Header', 'Title', 'Screen'] : ['Portada', 'Cabecera', 'Título', 'Pantalla'];
  ui.innerHTML =
    '<div class="ix-top"><span class="ix-lg"><i></i><i></i><i></i></span><span class="ix-file">Portfolio <em>/</em> Paula Urbano</span><span class="ix-sh">' + (EN ? 'Share' : 'Compartir') + '</span></div>' +
    (wide ? '<aside class="ix-side"><p>' + (EN ? 'Layers' : 'Capas') + '</p><ul>' + lays.map(function (t, k) { return '<li class="l' + k + '">' + t + '</li>'; }).join('') + '</ul></aside>' : '') +
    '<div class="ix-fr" style="left:' + fx + 'px;top:' + fy + 'px"><span class="ix-n">' + lays[0] + '</span><span class="ix-wh"><b>0</b> × <b>0</b></span></div>' +
    '<div class="ix-sel"></div>' +
    '<svg class="ix-cur" viewBox="0 0 16 22" width="16" height="22"><path d="M1 1v17l4.6-4.4 3 7 3-1.3-3-6.9H15z" fill="#fff" stroke="#000" stroke-width="1.2" stroke-linejoin="round"/></svg>' +
    '<button type="button" class="ix-skip">' + (EN ? 'Skip' : 'Saltar') + '</button>';
  R.appendChild(ui);
  var fr = $('.ix-fr', ui), wh = $$('.ix-wh b', ui), cur = $('.ix-cur', ui), sel = $('.ix-sel', ui);
  body.style.transformOrigin = '0 0';
  body.style.transform = 'translate(' + fx + 'px,' + fy + 'px) scale(' + s + ')';
  body.style.clipPath = 'inset(0 ' + vw + 'px ' + bh + 'px 0)';
  R.classList.add('ix-ready');
  var ease = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  var later = function (f, ms) { tm.push(setTimeout(f, ms)); };
  /* 1. el cursor arrastra y el marco se dibuja, con su medida contando */
  var t0 = performance.now() + 120, D = 640;
  (function draw(now) {
    if (done) return;
    var k = Math.max(0, Math.min(1, (now - t0) / D)), e = ease(k);
    var w = fw * e, h = fh * e;
    fr.style.width = w + 'px'; fr.style.height = h + 'px';
    body.style.clipPath = 'inset(0 ' + (vw - vw * e) + 'px ' + (bh - vh * e) + 'px 0)';
    wh[0].textContent = Math.round(vw * e); wh[1].textContent = Math.round(vh * e);
    cur.style.transform = 'translate(' + (fx + w - 2) + 'px,' + (fy + h - 2) + 'px)';
    if (k < 1) raf = requestAnimationFrame(draw);
  })(performance.now());
  later(function () { ui.classList.add('s1'); }, 60);
  later(function () { ui.classList.add('s2'); R.classList.remove('ix-hold'); }, 900);
  /* 2. el título se selecciona como una capa */
  later(function () {
    var h = $('#heroT'); if (!h) return; var r = h.getBoundingClientRect();
    sel.style.cssText = 'left:' + (r.left - 4) + 'px;top:' + (r.top - 4) + 'px;width:' + (r.width + 8) + 'px;height:' + (r.height + 8) + 'px';
    ui.classList.add('s3');
  }, 1150);
  /* 3. el marco crece hasta llenar la pantalla y ya es la web */
  var grow = function () {
    if (done) return; done = true; tm.forEach(clearTimeout); cancelAnimationFrame(raf);
    R.classList.remove('ix-hold'); ui.classList.add('out');
    var a = body.animate([
      { transform: getComputedStyle(body).transform, clipPath: getComputedStyle(body).clipPath },
      { transform: 'translate(0px,0px) scale(1)', clipPath: 'inset(0px 0px ' + cut + 'px 0px)' }
    ], { duration: 700, easing: 'cubic-bezier(.76,0,.24,1)', fill: 'forwards' });
    fr.animate([{ left: fr.style.left, top: fr.style.top, width: fr.offsetWidth + 'px', height: fr.offsetHeight + 'px', opacity: 1 }, { left: '0px', top: '0px', width: vw + 'px', height: vh + 'px', opacity: 0 }], { duration: 700, easing: 'cubic-bezier(.76,0,.24,1)', fill: 'forwards' });
    a.onfinish = function () {
      body.style.transform = body.style.clipPath = body.style.transformOrigin = ''; a.cancel();
      ui.remove(); end(); if (lenis) lenis.start();
    };
  };
  later(grow, 1600);
  $('.ix-skip', ui).addEventListener('click', grow);
  ui.addEventListener('click', grow);
  addEventListener('keydown', function k(e) { if (e.key === 'Escape' || e.key === 'Enter') { removeEventListener('keydown', k); grow(); } });
})();

/* ---------- móvil: movimiento (avances, parallax, carrusel, cabecera, marcas) ---------- */
(function () {
  var mq = matchMedia('(max-width:760px)');
  if (reduce || PAGE) return;
  var R = document.documentElement;
  /* nombres de los avances: letra a letra, sin romper palabras */
  $$('.tz-n a, .wp h3, .du h3').forEach(function (a) {
    if (a.dataset.sp) return; a.dataset.sp = 1; var k = 0;
    a.innerHTML = a.textContent.split(' ').map(function (w) {
      return '<span class="mw">' + w.split('').map(function (c) { return '<span class="mc" style="--i:' + (k++) + '">' + esc(c) + '</span>'; }).join('') + '</span>';
    }).join(' ');
  });
  var on = function () { R.classList.toggle('mv', mq.matches); };
  on(); if (mq.addEventListener) mq.addEventListener('change', on);
  /* carrusel de "Para creativos": puntos e inclinación según la posición */
  var duo = $('#duo');
  if (duo && !R.classList.contains('v8')) {
    var dots = document.createElement('div'); dots.className = 'duo-dots'; dots.setAttribute('aria-hidden', 'true');
    dots.innerHTML = $$('.du', duo).map(function () { return '<i></i>'; }).join('');
    duo.parentNode.insertBefore(dots, duo.nextSibling);
    var cards = $$('.du', duo), di = $$('i', dots);
    var tilt = function () {
      if (!mq.matches) { cards.forEach(function (c) { c.style.scale = c.style.rotate = ''; }); return; }
      var mid = innerWidth / 2, best = 0, bd = 1e9;
      cards.forEach(function (c, k) {
        var r = c.getBoundingClientRect(), d = (r.left + r.width / 2 - mid) / r.width;
        var a = Math.min(1, Math.abs(d));
        c.style.scale = (1 - .08 * a).toFixed(3); c.style.rotate = (d * -2.5).toFixed(2) + 'deg';
        if (Math.abs(d) < bd) { bd = Math.abs(d); best = k; }
      });
      di.forEach(function (x, k) { x.classList.toggle('on', k === best); });
    };
    duo.addEventListener('scroll', function () { requestAnimationFrame(tilt); }, { passive: true });
    addEventListener('resize', tilt); tilt();
  }
  /* parallax suave de las imágenes y cabecera que se encoge al bajar */
  var media = $$('.tz-m > *, .wp-m > *, .du .br'), lastY = scrollY, tick = false;
  var frame = function () {
    tick = false; if (!mq.matches) return;
    var vh = innerHeight;
    media.forEach(function (m) {
      var r = m.getBoundingClientRect(); if (r.bottom < -100 || r.top > vh + 100) return;
      var d = (r.top + r.height / 2 - vh / 2) / vh;
      m.style.translate = '0 ' + (d * -18).toFixed(1) + 'px';
    });
    var y = scrollY; hd.classList.toggle('sm', y > 120 && y > lastY); lastY = y;
  };
  addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(frame); } }, { passive: true });
  frame();
})();

/* ---------- v8: movimiento con intención ----------
   1. Cita previa: el 12 se tacha y aparecen el 8 y el 6 (el rediseño quita pasos).
   2. Tiras de pantallas (móvil): contador al deslizar y un amago de desliz la primera vez, para enseñar el gesto.
   3. Escritorio: la segunda pantalla de cada par se asienta con el scroll. */
(function () {
  if (!root.classList.contains('v8')) return;
  var mq = matchMedia('(max-width:760px)');
  /* 1 */
  var nums = $('.nums');
  if (nums) { if (reduce) nums.classList.add('in'); else new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { nums.classList.add('in'); o.disconnect(); } }, { threshold: .5 }).observe(nums); }
  /* 2 */
  $$('.rail').forEach(function (r) {
    var c = r.parentNode.querySelector('.rail-c'), num = c && c.querySelector('i'), touched = false;
    var its = function () { return $$('.r-i', r).filter(function (x) { return x.offsetParent !== null; }); };
    var upd = function () {
      if (!num) return; var x = r.scrollLeft, best = 0, bd = 1e9;
      its().forEach(function (it, k) { var d = Math.abs(it.offsetLeft - r.firstElementChild.offsetLeft - x); if (d < bd) { bd = d; best = k; } });
      if (r.scrollLeft + r.clientWidth >= r.scrollWidth - 4) best = its().length - 1;
      if (num.textContent !== String(best + 1)) { num.textContent = best + 1; c.classList.remove('tk'); void c.offsetWidth; c.classList.add('tk'); }
      c.classList.toggle('moved', x > 8);
    };
    r.addEventListener('scroll', function () { requestAnimationFrame(upd); }, { passive: true });
    ['pointerdown', 'touchstart', 'wheel', 'keydown'].forEach(function (ev) { r.addEventListener(ev, function () { touched = true; }, { passive: true }); });
    r.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return; e.preventDefault();
      var w = (its()[0] || r).getBoundingClientRect().width + 12; r.scrollBy({ left: e.key === 'ArrowRight' ? w : -w, behavior: reduce ? 'auto' : 'smooth' });
    });
    if (!reduce && r.dataset.n > 1) new IntersectionObserver(function (es, o) {
      if (!es[0].isIntersecting || !mq.matches) return; o.disconnect();
      setTimeout(function () { if (touched || r.scrollLeft > 4) return; r.classList.add('hint'); setTimeout(function () { r.classList.remove('hint'); }, 1300); }, 500);
    }, { threshold: .8 }).observe(r);
  });
})();

/* ---------- v8: Cita previa, el 8 y el 6 filtran la tira de pasos ----------
   8 = primera vez (con bienvenida y tarjeta); 6 = las siguientes (empieza en Inicio). Las pantallas se recolocan con FLIP. */
(function () {
  if (!root.classList.contains('v8')) return;
  var box = $('#cita'), nums = box && $('.nums', box); if (!nums) return;
  var rail = $('.rail', box), c = $('.rail-c', box);
  function pick(n) {
    var bs = $$('button.num', nums); if (bs.every(function (b) { return b.getAttribute('aria-pressed') === String(b.dataset.f === n); })) return;
    bs.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.f === n); });
    var its = $$('.r-i', rail), first = its.map(function (e) { return e.getBoundingClientRect(); });
    rail.classList.toggle('six', n === '6'); rail.dataset.n = n;
    if (c) { c.querySelector('b').innerHTML = '<i>1</i> / ' + n; }
    rail.scrollLeft = 0;
    if (reduce) return;
    its.forEach(function (e, k) {
      if (e.offsetParent === null) return;
      var r = e.getBoundingClientRect(), a = first[k], fresh = !a.width;
      if (fresh) { e.animate([{ opacity: 0, transform: 'scale(.9)' }, { opacity: 1, transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.16,1,.3,1)', delay: 60 * k }); return; }
      var dx = a.left - r.left, dy = a.top - r.top, s = a.width / r.width;
      e.animate([{ transformOrigin: '0 0', transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + s + ')' }, { transformOrigin: '0 0', transform: 'none' }], { duration: 650, easing: 'cubic-bezier(.16,1,.3,1)' });
    });
  }
  nums.addEventListener('click', function (e) { var b = e.target.closest('button.num'); if (b) pick(b.dataset.f); });
})();

/* ---------- v8: Claroscuro en vivo ----------
   Contraste con la fórmula de WCAG 2.x. «Proponer color» mantiene el tono y la saturación del texto
   y mueve solo la luminosidad, lo mínimo para llegar a 4,5:1. */
(function () {
  var el = $('#ccl'); if (!el) return;
  var T = EN ? { k: 'Try it: pick two colours', h: 'Choose the day and time', c: 'Sample text from the Appointments app', fg: 'Text', bg: 'Background', fail: 'Fails AA', ok: 'Passes AA', need: 'Needs 4.5:1', go: 'Suggest a colour', back: 'Try again', hint: 'Keeps the hue and changes the lightness as little as possible.', pass: 'It already passes: try another text colour.', no: 'No colour with this hue reaches 4.5:1 on this background.', dk: 'Same hue, just darker', lt: 'Same hue, just lighter' }
    : { k: 'Pruébalo: elige dos colores', h: 'Elige el día y la hora', c: 'Texto de ejemplo de la app de Cita previa', fg: 'Texto', bg: 'Fondo', fail: 'No pasa AA', ok: 'Pasa AA', need: 'Hace falta 4,5:1', go: 'Proponer color', back: 'Volver a probar', hint: 'Mantiene el tono y cambia la luminosidad lo mínimo.', pass: 'Ya pasa: prueba con otro color de texto.', no: 'Con este tono no hay color que llegue a 4,5:1 sobre este fondo.', dk: 'Mismo tono, solo más oscuro', lt: 'Mismo tono, solo más claro' };
  var st = { fg: '#9AA3AE', bg: '#FFFFFF' }, orig = null;
  var row = function (id, lab) { return '<label class="ccl-r"><input type="color" data-c="' + id + '" aria-label="' + lab + '"><span>' + lab + '</span><input type="text" data-h="' + id + '" spellcheck="false" maxlength="7" aria-label="' + lab + ', hex"></label>'; };
  el.innerHTML = '<p class="ccl-k">' + T.k + '</p><div class="ccl-s"><b>' + T.h + '</b><span>' + T.c + '</span></div>' +
    '<div class="ccl-g"><div class="ccl-in">' + row('fg', T.fg) + row('bg', T.bg) + '</div>' +
    '<div class="ccl-o" aria-live="polite"><b class="ccl-n"></b><p><span class="ccl-t"></span><small>' + T.need + '</small></p></div></div>' +
    '<p class="ccl-a"><button type="button" class="ccl-btn"></button><span class="ccl-m"></span></p>';
  var hx = function (h) { h = h.trim().replace(/^#?/, '#').toUpperCase(); return /^#[0-9A-F]{6}$/.test(h) ? h : null; };
  var rgb = function (h) { return [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16) / 255; }); };
  var lum = function (h) { var c = rgb(h).map(function (v) { return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
  var ratio = function (a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  var toHsl = function (h) { var c = rgb(h), mx = Math.max.apply(0, c), mn = Math.min.apply(0, c), l = (mx + mn) / 2, d = mx - mn, s = 0, H = 0;
    if (d) { s = d / (1 - Math.abs(2 * l - 1)); H = mx === c[0] ? ((c[1] - c[2]) / d) % 6 : mx === c[1] ? (c[2] - c[0]) / d + 2 : (c[0] - c[1]) / d + 4; H *= 60; if (H < 0) H += 360; }
    return [H, s, l]; };
  var toHex = function (H, s, l) { var C = (1 - Math.abs(2 * l - 1)) * s, X = C * (1 - Math.abs((H / 60) % 2 - 1)), m = l - C / 2, k = Math.floor(H / 60) % 6;
    var p = [[C, X, 0], [X, C, 0], [0, C, X], [0, X, C], [X, 0, C], [C, 0, X]][k];
    return '#' + p.map(function (v) { return ('0' + Math.round((v + m) * 255).toString(16)).slice(-2); }).join('').toUpperCase(); };
  /* busca, hacia oscuro y hacia claro, el primer paso de luminosidad que pasa, y se queda con el más cercano */
  var fix = function (fg, bg) { var q = toHsl(fg), best = null;
    [-1, 1].forEach(function (dir) { for (var i = 1; i <= 1000; i++) { var l = q[2] + dir * i / 1000; if (l < 0 || l > 1) break; var h = toHex(q[0], q[1], l);
      if (ratio(h, bg) >= 4.5) { if (!best || i < best.i) best = { h: h, i: i, dir: dir }; break; } } });
    return best; };
  var fmt = function (r) { var v = (Math.floor(r * 10) / 10).toFixed(1); return (EN ? v : v.replace('.', ',')) + ':1'; };
  var btn = $('.ccl-btn', el), msg = $('.ccl-m', el);
  function paint() {
    el.style.setProperty('--fg', st.fg); el.style.setProperty('--bgc', st.bg);
    ['fg', 'bg'].forEach(function (k) { var c = $('[data-c="' + k + '"]', el), t = $('[data-h="' + k + '"]', el); c.value = st[k].toLowerCase(); if (document.activeElement !== t) t.value = st[k]; });
    var r = ratio(st.fg, st.bg), pass = r >= 4.5;
    $('.ccl-n', el).textContent = fmt(r);
    var t = $('.ccl-t', el); t.textContent = pass ? T.ok : T.fail; t.className = 'ccl-t ' + (pass ? 'ok' : 'ko');
    btn.classList.toggle('alt', !!orig);
    if (orig) { btn.textContent = T.back; btn.disabled = false; return; }
    btn.textContent = T.go; btn.disabled = pass; msg.textContent = pass ? T.pass : T.hint;
  }
  function set(k, v) { orig = null; st[k] = v; paint(); }
  $$('input[type=color]', el).forEach(function (i) { i.addEventListener('input', function () { set(i.dataset.c, i.value.toUpperCase()); }); });
  $$('input[type=text]', el).forEach(function (i) {
    i.addEventListener('input', function () { var v = hx(i.value); i.classList.toggle('bad', !v && i.value.length >= 6); if (v) set(i.dataset.h, v); });
    i.addEventListener('blur', function () { i.classList.remove('bad'); i.value = st[i.dataset.h]; });
  });
  btn.addEventListener('click', function () {
    if (orig) { st.fg = orig; orig = null; paint(); return; }
    var f = fix(st.fg, st.bg); if (!f) { msg.textContent = T.no; return; }
    orig = st.fg; st.fg = f.h; paint();
    msg.textContent = (f.dir < 0 ? T.dk : T.lt) + ': ' + orig + ' → ' + f.h;
  });
  paint();
})();
})();
