# Actualiza el PDF de la uni sin rehacerlo entero (el original de noviembre no tiene fuente guardada).
# 1) python3 _pdf/uni_update.py      → mock/u-*.png y uni-new.html (CV, índice, Nails, Cebritart, Cita previa)
# 2) node <playwright> renderiza uni-new.html y uni_splice() mete esas páginas en el PDF original.
# Uso completo: PW=<ruta a playwright-core> python3 _pdf/uni_update.py ORIGINAL.pdf SALIDA.pdf
import os, re, sys, subprocess
os.chdir(os.path.dirname(os.path.abspath(__file__)))

# --- helpers del generador de la uni (page, flat, chev, A, G) ---
u = open('uni.py').read()
exec(u[:u.index('# 1 · portada')])
up = open('uni_projects.py').read()
exec(up[:up.index('w = lambda')])

# --- mockups nuevos con los mismos marcos que mockups.py ---
CSS = re.search(r"CSS = '''(.*?)'''", open('mockups.py').read(), re.S).group(1)
V = '../video/v6/'
lap = lambda i: '<div class="lap"><div class="lid"><div class="scr"><img src="../%s"></div></div><div class="base"></div></div>' % i
tab = lambda i: '<div class="tab"><div class="s"><img src="../%s"></div><div class="cam"></div></div>' % i
ph = lambda i: '<div class="ph"><i class="a"></i><i class="b"></i><i class="c"></i><div class="s"><img src="../%s"></div><div class="di"></div></div>' % i
F = '../img/figma/'
S = {
    'u-nails-1': ('trio', lap(V + 'nails-portada-d.webp') + tab(V + 'nails-portada-t.webp') + ph(V + 'nails-portada-m.webp')),
    'u-nails-2': ('duo', lap(V + 'nails-disena-d.webp') + ph(V + 'nails-disena-m.webp')),
    'u-nails-3': ('one', lap(V + 'nails-fichas-d.webp')),
    'u-nails-4': ('one', lap(V + 'nails-gift-d.webp')),
    'u-nails-5': ('row', ph(V + 'nails-portada-m.webp') + ph(V + 'nails-disena-m.webp')),
    'u-cebri-1': ('trio', lap(V + 'cebritart-portada-d.webp') + tab(V + 'cebritart-portada-t.webp') + ph(V + 'cebritart-portada-m.webp')),
    'u-cebri-2': ('one', lap('shots/cebritart-nit.png')),
    'u-cebri-3': ('one', lap(V + 'cebritart-capella-d.webp')),
    'u-cebri-4': ('one', lap('../img/v6/cebritart-inicio.webp')),
    'u-cebri-5': ('tabrow', tab(V + 'cebritart-portada-t.webp') + ph(V + 'cebritart-portada-m.webp')),
    'u-cita-1': ('row', ph(F + 'cita-bienvenida.webp') + ph(F + 'cita-inicio.webp') + ph(F + 'cita-cita.webp')),
    'u-cita-2': ('row', ph(F + 'cita-quien.webp') + ph(F + 'cita-cuando.webp') + ph(F + 'cita-hora.webp')),
    'u-cita-3': ('row', ph(F + 'cita-revisa.webp') + ph(F + 'cita-cita.webp') + ph(F + 'cita-mis-citas.webp')),
    'u-cita-4': ('row', ph(F + 'cita-recordar.webp') + ph(F + 'cita-tarjeta.webp')),
}
open('mock/u-scenes.html', 'w').write('<!doctype html><html><head><meta charset="utf-8"><style>%s</style></head><body>%s</body></html>' % (
    CSS, ''.join('<div class="sc %s" id="%s">%s</div>' % (c, k, b) for k, (c, b) in S.items())))
js = '''const {chromium}=require(process.env.PW);(async()=>{const b=await chromium.launch({channel:'chrome'});const p=await b.newPage({viewport:{width:1300,height:900},deviceScaleFactor:2});
await p.goto('file://'+process.cwd()+'/mock/u-scenes.html',{waitUntil:'networkidle'});await p.waitForTimeout(500);
for(const id of await p.evaluate(()=>[...document.querySelectorAll('.sc')].map(e=>e.id))){const miss=await p.evaluate(i=>[...document.querySelectorAll('#'+i+' img')].filter(m=>!m.naturalWidth).map(m=>m.getAttribute('src')),id);if(miss.length)console.log('FALTA',id,miss);
await (await p.$('#'+id)).screenshot({path:'mock/'+id+'.png',omitBackground:true});}await b.close()})();'''
open('mock/u-r.js', 'w').write(js)
js2 = '''const {chromium}=require(process.env.PW);(async()=>{const b=await chromium.launch({channel:'chrome'});const p=await b.newPage();
await p.goto('file://'+process.cwd()+'/uni-new.html',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
await p.pdf({path:'uni-new.pdf',preferCSSPageSize:true,printBackground:true});await b.close()})();'''
open('mock/u-pdf.js', 'w').write(js2)
if len(sys.argv) == 3: subprocess.run(['node', 'mock/u-r.js'], check=True)
import glob
for f in glob.glob('uni/flat/u-*'): os.remove(f)  # flat() guarda caché: fuera la de los mockups nuevos

# --- páginas nuevas ---
pages = []
def page(html, cls='', bg=None, ink=None):
    st = ''
    if bg:
        st += '--bg:%s;' % bg
        sw = 'uni/flat/bg-%s.png' % bg.strip('#').lower()
        if not os.path.exists(sw): Image.new('RGB', (8, 8), bg).save(sw)
        st += 'background-image:url(%s);background-size:100%% 100%%;' % sw
    if ink: st += '--ink:%s;' % ink
    pages.append('<section class="pg %s" style="%s">%s</section>' % (cls, st, html))
m = lambda k: 'mock/%s.png' % k

# 2 · sobre mí + CV
page('''<div class="ab">
  <div class="ab-l">
    <h2>Sobre mí</h2>
    <p>Vengo del diseño gráfico. Aprendí a programar porque quería que mis diseños salieran de Figma y funcionaran de verdad.</p>
    <p>Diseño cada web y la programo yo, para que lo que se aprueba en el diseño sea lo que sale publicado. Desde 2025 hago webs para clientes reales, pensadas para que puedan gestionarlas solos.</p>
    <figure class="ph-me"><img src="uni/foto.jpg" alt=""></figure>
    %s
  </div>
  <div class="ab-r">
    <h3>CV</h3>
    <div class="cvg">
      <dl><dt>Contacto</dt><dd>%s<br>%s<br>Valencia, España</dd></dl>
      <dl><dt>Hago</dt><dd>Diseño UX/UI<br>Desarrollo web</dd></dl>
      <dl><dt>Estudios</dt><dd>Multimedia y Artes Digitales<br>UCV · último año</dd></dl>
      <dl><dt>Disponibilidad</dt><dd>Inmediata</dd></dl>
      <dl class="xp"><dt>Experiencia</dt><dd><span><b>Diseño y desarrollo web</b>Webs para clientes reales<em>2025 – hoy</em></span><span><b>Contenido y copy · Nails by MelyG</b>Estrategia, guiones y copy para redes<em>sept. 2026 – hoy</em></span><span><b>Copy y guiones · Alfredo's Pasta</b>Reels y carruseles para Instagram y TikTok<em>nov. 2024 – ene. 2025</em></span></dd></dl>
      <dl><dt>Idiomas</dt><dd>Español<br>Inglés</dd></dl>
      <dl><dt>Busco</dt><dd>Trabajo en un equipo de<br>diseño o desarrollo web</dd></dl>
      <dl><dt>Diseño</dt><dd>Figma · Illustrator · Photoshop<br>InDesign · Affinity · Canva</dd></dl>
      <dl><dt>Web</dt><dd>HTML y CSS · JavaScript · GSAP<br>Shopify · WordPress · PHP<br>Firebase · Git</dd></dl>
    </div>
  </div>
</div>''' % (chev(), MAIL, WEB), 'about')

# 3 · índice
IX = [('01', 'Web', ['Nails by MelyG', 'Kronox', 'Cebritart', 'Nácar Estilismo', 'Flowchem', 'Entre Amigos']),
      ('02', 'Portfolios', ['Jairo Azogue', 'Catalina Silva', 'ZogueKidd']),
      ('03', 'UX/UI y universidad', ['Cita previa sin ayuda', 'Figma', 'Chía', 'App de comidas', 'Storyboard']),
      ('04', 'Identidad visual', ['Vora', 'Café del Sur', 'Nidoo'])]
tiles = ''.join('<div class="tile"><b class="tn">%s</b><p class="tc">%s</p><ul>%s</ul></div>' % (n, c, ''.join('<li>/ %s</li>' % x for x in xs)) for n, c, xs in IX)
page('<div class="ix">%s</div><p class="sig">Paula Urbano<b>Portfolio</b></p>' % tiles, 'index', '#221616', '#FAF6F0')

# Nails (rediseño)
A('Nails by MelyG', 'Diseño web / UX/UI / Desarrollo · Katy, Texas',
  'Estudio de manicura rusa. Las clientas se prueban colores y formas, reservan y regalan gift cards desde la web.',
  ['Diseño en Figma, UX/UI y código de toda la web.',
   'Diseña tu manicura: color, forma y acabado antes de reservar.',
   'Fichas del look: cada trabajo real, con todos sus detalles.',
   'Gift cards con nombre, mensaje y color, pagadas con Square.',
   'En español y en inglés.'],
  [('Su marca', 'Logo, tipografía, colores y fotos'), ('Técnicas', 'Figma · HTML · CSS · JavaScript · GSAP · Square'),
   ('Lighthouse en móvil', 'Accesibilidad 100 · Buenas prácticas 100 · SEO 100')],
  m('u-nails-1'), 'https://nailsbymelyg.com/')
G([(m('u-nails-2'), 'Diseña tu manicura: color, forma y acabado.'),
   (m('u-nails-3'), 'Fichas del look: cada trabajo real, abierto.'),
   (m('u-nails-4'), 'Gift cards con nombre, mensaje y color.'),
   (m('u-nails-5'), 'Pensada primero para el celular.')])

# Cebritart
A('Cebritart', 'Diseño web / Desarrollo · València',
  'Miguel Ruiz dibuja València a tinta y quiere ser artista fallero. Su web es su taller.',
  ['Diseño y desarrollo de toda la web.',
   'La pared con sus láminas y el corcho con lo que se hizo viral.',
   'La capilla, con sus ilustraciones religiosas.',
   'Una mesa para pintar sus dibujos.',
   'Se hace de noche en València y empiezan los fuegos.'],
  [('Técnicas', 'HTML · CSS · JavaScript')],
  m('u-cebri-1'), 'https://cebritart.com/')
G([(m('u-cebri-2'), 'De noche en València empiezan los fuegos.'),
   (m('u-cebri-3'), 'La capilla, con sus ilustraciones religiosas.'),
   (m('u-cebri-4'), 'El taller: la pared con sus láminas.'),
   (m('u-cebri-5'), 'En tablet y en celular.')])

# Cita previa sin ayuda
A('Cita previa sin ayuda', 'App / UX/UI / Figma · Concepto personal, no oficial',
  'Rediseño conceptual de la cita previa de GVA +Salut para que la gente mayor pida cita con el médico sola.',
  ['Investigación, flujos, wireframes, diseño y prototipo.',
   'Cuatro pasos: con quién, cuándo, a qué hora y revisar.',
   'Botones grandes y «Llamar al centro» siempre a mano.',
   'En valenciano y en castellano.'],
  [('Técnicas', 'Figma · componentes · prototipo')],
  m('u-cita-1'))
G([(m('u-cita-2'), 'Paso a paso: con quién, cuándo y a qué hora.'),
   (m('u-cita-3'), 'Revisa la cita, confírmala y la tienes en Mis citas.'),
   ('../img/figma/cita-flujo.webp', 'El flujo completo, de la bienvenida a la cita.'),
   ('../img/figma/cita-idiomas.webp', 'En valenciano y en castellano.')])

html = open('uni-template.html').read().replace('<!--PAGES-->', '\n'.join(pages))
open('uni-new.html', 'w').write(html)
print(len(pages), 'páginas nuevas')

if len(sys.argv) == 3:
    subprocess.run(['node', 'mock/u-pdf.js'], check=True)
    import fitz
    old, new = fitz.open(sys.argv[1]), fitz.open('uni-new.pdf')
    assert old.page_count == 37 and new.page_count == 8, (old.page_count, new.page_count)
    out = fitz.open()
    # original: 0 portada, 1 CV, 2 índice, 3-4 Nails, 5-6 Kronox, 7-18 Nácar…ZogueKidd, 19-36 Figma…contraportada
    # nuevo: 0 CV, 1 índice, 2-3 Nails, 4-5 Cebritart, 6-7 Cita previa
    R = old[0].rect  # Chrome deja la página de 1920 px en el rincón 1440×810 pt: se recorta y se escala (siguen siendo vectoriales)
    for src, a, b in [(old, 0, 0), (new, 0, 3), (old, 5, 6), (new, 4, 5), (old, 7, 18), (new, 6, 7), (old, 19, 36)]:
        if src is old: out.insert_pdf(src, from_page=a, to_page=b); continue
        for i in range(a, b + 1):
            out.new_page(width=R.width, height=R.height).show_pdf_page(R, src, i, clip=fitz.Rect(0, 0, 1440, 810))
    out.set_metadata(old.metadata)
    out.save(sys.argv[2], garbage=4, deflate=True)
    print(out.page_count, 'páginas →', sys.argv[2])
