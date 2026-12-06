# Arma el cuerpo de cada sesión a partir de los bloques en src/*.html.
# Reorganización del 5 dic 2026: la sesión 1 se dedicó al setup de medición
# (sitio, Tag Manager, GA4, conversión de lead calificado), así que el contenido
# de Google Ads de la sesión 1 pasa a la sesión 2 (Marlon) y datos/CRO/embudos a la 3.
import os, re
HERE = os.path.dirname(os.path.abspath(__file__))

def _pool():
    pool = {}
    for n in ('s1', 's2', 's3', 'x'):
        body = open(os.path.join(HERE, 'src', n + '.html')).read()
        for m in re.finditer(r'<section class="slide[^"]*" id="([^"]+)">.*?</section>', body, re.S):
            pool[(n, m.group(1))] = m.group(0)
    return pool
POOL = _pool()

def sec(src, id, new_id=None, eyebrow=None, cls=None):
    h = POOL[(src, id)]
    if new_id: h = h.replace(f'id="{id}"', f'id="{new_id}"', 1)
    if eyebrow is not None: h = re.sub(r'<p class="eyebrow">.*?</p>', f'<p class="eyebrow">{eyebrow}</p>', h, count=1, flags=re.S)
    if cls: h = re.sub(r'<section class="slide [a-z]+"', f'<section class="slide {cls}"', h, count=1)
    return h

def retag(src, id, block, new_id=None):
    """Cambia 'Bloque N' del eyebrow y quita la hora."""
    h = sec(src, id, new_id)
    def fix(m):
        e = re.sub(r'Bloque \d', f'Bloque {block}', m.group(0))
        return re.sub(r'\s*<span class="time">.*?</span>', '', e)
    return re.sub(r'<p class="eyebrow">.*?</p>', fix, h, count=1, flags=re.S)

def stmt(id, eyebrow, text, time=''):
    t = f' <span class="time">{time}</span>' if time else ''
    return f'<section class="slide red" id="{id}">\n  <p class="eyebrow">{eyebrow}{t}</p>\n  <p class="statement">{text}</p>\n</section>'

def brk(time, nxt):
    return f'''<section class="slide red" id="break">
  <p class="eyebrow">Break <span class="time">{time}</span></p>
  <p class="statement">15 minutos. Regresamos a <em>{nxt}</em></p>
  <div class="row" style="margin-top:28px"><button class="btn primary" data-timer="15">Iniciar 15 min</button></div>
</section>'''

def agenda(cls, title, rows, note=''):
    tr = ''.join(f'<tr{" class=\"brk\"" if b else ""}><td>{t}</td><td>{d}</td></tr>' for t, d, b in rows)
    n = f'\n  <p class="note">{note}</p>' if note else ''
    return f'<section class="slide {cls}" id="agenda">\n  <p class="eyebrow">Agenda de hoy</p>\n  <h2>{title}</h2>\n  <table class="agenda">{tr}</table>{n}\n</section>'

def tarea(cls, when, items):
    cards = ''.join(f'<div class="card num-card"><span class="k">0{i+1}</span><h3>{h}</h3><p>{p}</p></div>' for i, (h, p) in enumerate(items))
    return f'<section class="slide {cls}" id="tarea">\n  <p class="eyebrow">{when}</p>\n  <h2>Tarea</h2>\n  <div class="grid g3">{cards}</div>\n</section>'

def cierre(cls, title, items):
    li = ''.join(f'<li><div><b>{b}</b><span>{s}</span></div></li>' for b, s in items)
    return f'<section class="slide {cls}" id="cierre">\n  <p class="eyebrow">Cierre</p>\n  <h2>{title}</h2>\n  <ol class="steps">{li}</ol>\n</section>'

# ------------------------------------------------------------------ S1 (lo que sí se vio)
S1 = '\n\n'.join([
    sec('s1', 'programa'),
    '''<section class="slide light" id="agenda">
  <p class="eyebrow">Lo que vimos el 4 de diciembre</p>
  <h2>Primero, <em>la base de todo</em></h2>
  <p class="lead">El grupo pidió ir un paso atrás: antes de crear campañas, dejamos lista la medición. Sin esto, cualquier inversión en Google Ads se pierde. La estructura de campañas, las ofertas, las audiencias y los anuncios pasan a la <b>sesión 2</b>.</p>
  <div class="grid g3">
    <div class="card"><span class="k">Hicimos</span><h3>Un sitio en vivo</h3><p>GitHub + Vercel + IA, con formulario que califica leads.</p></div>
    <div class="card"><span class="k">Conectamos</span><h3>Tag Manager y GA4</h3><p>Variables, activadores, etiquetas y un contenedor hecho con IA.</p></div>
    <div class="card"><span class="k">Configuramos</span><h3>La conversión</h3><p>lead_calificado en Google Ads: valor, ventanas, primaria y atribución.</p></div>
  </div>
</section>''',
    sec('s1', 'partners'), sec('s1', 'como'),
] + [sec('x' if i.startswith('escena') else 's1', i) for i in ['sop', 'sop-mapa', 'sop-sitio', 'escena-deploy', 'sop-gtm', 'escena-tags', 'sop-form', 'sop-ga4', 'escena-ga4rt', 'escena-utm', 'sop-conversion', 'escena-consent', 'sop-paleta']] + [
    cierre('gray', 'Tres ideas para llevarse', [
        ('La historia que le cuentas a Google tiene que ser completa.', 'Si solo ve formularios, optimiza para formularios. Si ve leads calificados y ventas, busca clientes.'),
        ('Tag Manager avisa, las plataformas guardan.', 'Sin medición correcta no hay campaña que funcione: es gastar a ciegas.'),
        ('La IA ya hace el trabajo técnico.', 'Sitios, contenedores y formularios en minutos. Tu trabajo es el criterio: qué medir y qué es un buen cliente.'),
    ]),
    tarea('light', 'Para el viernes 11 de diciembre', [
        ('Tu setup completo', 'Cuentas de GitHub y Vercel, tu sitio (personal o de la empresa), Tag Manager y GA4 instalados y un formulario que califique. Comparte el link en el grupo.'),
        ('Tu cuenta de Google Ads', 'Creada y con la conversión lead_calificado (o compra) importada. En la sesión 2 creamos la primera campaña sobre ella.'),
        ('Tus números', 'Ticket promedio, margen, tasa de cierre y cuánto tarda tu cliente en decidir.'),
    ]),
    sec('s1', 'gracias'),
])

# ------------------------------------------------------------------ S2 (Marlon: Google Ads a fondo)
S2 = '\n\n'.join([
    agenda('gray', '9:00 a 13:00 · Google Ads a fondo', [
        ('9:00 – 9:20', 'Repaso del setup de la sesión 1 y revisión de su Tag Assistant', 0),
        ('9:20 – 10:10', '<b>Bloque 1 ·</b> Estructura de campañas: anuncios, grupos y palabras clave', 0),
        ('10:10 – 10:40', '<b>Taller ·</b> Diseña la estructura y crea tu primera campaña en vivo <span class="tag live">taller</span>', 0),
        ('10:40 – 10:55', 'Break', 1),
        ('10:55 – 11:45', '<b>Bloque 2 ·</b> Estrategias de oferta, presupuesto y ajustes de rendimiento <span class="tag live">calculadora</span>', 0),
        ('11:45 – 12:10', '<b>Bloque 3 ·</b> Segmentación de audiencia', 0),
        ('12:10 – 12:50', '<b>Bloque 4 ·</b> Anuncios, recursos y AI Max <span class="tag live">taller RSA</span>', 0),
        ('12:50 – 13:00', 'Checklist de lanzamiento y tarea', 0),
    ], note='Contexto para Marlon: en la sesión 1 Alexis dedicó la clase al setup de medición (sitio con GitHub + Vercel, Tag Manager, GA4, formulario que califica y la conversión lead_calificado en Google Ads) porque varios empiezan desde cero. Casi no se vio Google Ads: estructura, ofertas, audiencias y anuncios quedan para hoy. Datos, CRO y embudos pasan a la sesión 3. Lo más valioso: crear en vivo una campaña de Búsqueda que optimice hacia lead_calificado. El grupo (5): un especialista de campañas con experiencia y su socia de una consultoría que empezó en pharma y ahora tiene clientes de consumo; una social media manager de agencia con 6 meses en Google Ads (se le hizo rápida la parte de conexiones); y dos personas de una empresa de logística automotriz B2B que empiezan desde cero.'),
    sec('s2', 'repaso-setup'),
    sec('x', 'madurez'),
    retag('s1', 'b1', 1).replace('<span class="time">9:20</span>', ''),
] + [sec('x', 'objetivos'), sec('x', 'escena-busqueda')] + [retag('s1', 'tipos', 1), sec('x', 'escena-shopping'), sec('x', 'pmax'), sec('x', 'escena-pmax'), sec('x', 'binet')] + [retag('s1', i, 1) for i in ['estructura', 'reglas-estructura']] + [sec('x', 'escena-kw'), retag('s1', 'concordancias', 1), sec('x', 'escena-match'), retag('s1', 'negativas', 1), sec('x', 'escena-terminos'), retag('s1', 'ai-max', 1)] + [sec('x', 'search-ahora')] + [
    sec('s1', 'taller-1', eyebrow='Taller <span class="time">10:10 · 30 min</span>').replace(
        'Al final, 3 personas la presentan en 2 minutos.',
        'Después, una persona la crea en vivo en Google Ads: campaña de Búsqueda optimizando hacia lead_calificado.'),
    brk('10:40 – 10:55', 'hablar de dinero.'),
    stmt('b2', 'Bloque 2 · Oferta y presupuesto', 'No compras clics. Compras la <em>probabilidad de una venta.</em>', '10:55'),
] + [retag('s1', 'adrank', 2), sec('x', 'escena-subasta')] + [retag('s1', i, 2) for i in ['calidad', 'estrategias', 'escalera']] + [retag('s2', 'senales', 2), sec('x', 'escena-senales')] + [retag('s2', i, 2) for i in ['metas', 'valor']] + [sec('x', 'senal-negocio'), sec('x', 'algoritmo'), sec('x', 'hipotesis')] + [retag('s2', i, 2) for i in ['casos', 'ajustes', 'experimentos']] + [sec('x', 'escena-experimento')] + [
    retag('s1', 'presupuesto', 2), retag('s1', 'calculadora', 2),
    stmt('b3', 'Bloque 3 · Audiencias', 'La palabra clave dice <em>qué</em> quieren. La audiencia dice <em>quiénes</em> son.', '11:45'),
    retag('s1', 'tipos-audiencia', 3), retag('s1', 'observacion', 3),
    stmt('b4', 'Bloque 4 · Anuncios y recursos', 'Tu anuncio es un set de piezas. <em>Google lo arma</em> para cada búsqueda.', '12:10'),
] + [retag('s1', 'rsa-reglas', 4), sec('x', 'escena-anuncio')] + [retag('s1', i, 4) for i in ['recursos', 'dinamicos']] + [sec('x', 'abcd'), sec('x', 'escena-youtube')] + [
    sec('s1', 'taller-rsa', eyebrow='Taller <span class="time">12:30 · 15 min</span>'),
    sec('s1', 'checklist'),
    cierre('gray', 'Tres ideas para llevarse', [
        ('La estructura es estrategia.', 'Cada campaña existe por un presupuesto, una estrategia de oferta o una segmentación distinta.'),
        ('Smart Bidding optimiza lo que mides.', 'lead_calificado con valor como conversión primaria, metas desde el historial y cambios graduales.'),
        ('El presupuesto sale del margen.', 'CPA máximo = ticket × margen. Si el CPA esperado no cabe, se arregla la conversión antes de escalar.'),
    ]),
    tarea('light', 'Para el viernes 18 de diciembre', [
        ('Tu campaña lista', 'Una campaña de Búsqueda creada (puede estar en pausa) con estructura, palabras clave, negativas, RSA y recursos.'),
        ('Certificación en Skillshop', 'Avanza la certificación de Google Ads de Búsqueda. Es la misma que exige Google a las agencias Partner.'),
        ('Tu embudo', 'Ten a la mano tu GA4: en la sesión 3 analizamos datos, embudos y conversión.'),
    ]),
    sec('s2', 'gracias'),
])

# ------------------------------------------------------------------ S3 (Alexis: datos, remarketing, automatización, IA)
S3 = '\n\n'.join([
    agenda('gray', '9:00 a 13:00 · Última sesión', [
        ('9:00 – 9:15', 'Repaso y campañas que crearon', 0),
        ('9:15 – 10:05', '<b>Bloque 1 ·</b> Datos, embudos y optimización de conversiones <span class="tag live">calculadora</span>', 0),
        ('10:05 – 10:45', '<b>Bloque 2 ·</b> Retargeting y estrategias post-click', 0),
        ('10:45 – 11:00', 'Break', 1),
        ('11:00 – 11:45', '<b>Bloque 3 ·</b> Automatización e integraciones, y sus casos (WhatsApp, pharma, WordPress, Meta) <span class="tag live">script en vivo</span>', 0),
        ('11:45 – 12:10', '<b>Bloque 4 ·</b> Optimizar para IA (GEO)', 0),
        ('12:10 – 12:55', '<b>Proyecto final ·</b> Plan de 90 días y presentación <span class="tag live">rúbrica en vivo</span>', 0),
        ('12:55 – 13:00', 'Cierre del programa', 0),
    ]),
    sec('s3', 'repaso').replace('De la estructura <em>al embudo</em>', 'De la medición <em>a la campaña</em>').replace('¿quién terminó la certificación? ¿Quién creó su audiencia del embudo? La vamos a usar en 15 minutos.', '¿quién creó su campaña? ¿Quién avanzó la certificación? Veamos 2 cuentas en pantalla.'),
    stmt('b1', 'Bloque 1 · Datos y conversión', 'Una métrica sin decisión <em>es decoración.</em>', '9:15'),
] + [retag('s2', i, 1) for i in ['jerarquia']] + [sec('x', 'demanda')] + [retag('s2', i, 1) for i in ['cpa-formula', 'ga4', 'ads-vs-ga4']] + [sec('x', 'escena-atribucion'), sec('x', 'incrementalidad')] + [retag('s2', i, 1) for i in ['embudo', 'embudo-leads', 'cro', 'landing']] + [sec('x', 'escena-velocidad'), retag('s2', 'herramientas-cro', 1)] + [
    sec('s2', 'taller-roas', eyebrow='Bloque 1 · Calculadora'),
    sec('s2', 'taller-embudo', eyebrow='Bloque 1 · Taller GA4 <span class="time">15 min</span>').replace('data-timer="20">Iniciar 20 min', 'data-timer="15">Iniciar 15 min').replace('La usamos para remarketing en la sesión 3.', 'La usamos para remarketing en el siguiente bloque.'),
    stmt('b2', 'Bloque 2 · Retargeting y post-click', 'El remarketing no persigue a la gente. <em>Continúa la conversación.</em>', '10:05'),
] + [retag('s3', i, 2) for i in ['ventanas', 'segmentos']] + [sec('x', 'escena-recorrido')] + [retag('s3', i, 2) for i in ['mensajes', 'post-click', 'whatsapp']] + [sec('x', 'escena-whatsapp')] + [
    brk('10:45 – 11:00', 'automatizar.'),
    stmt('b3', 'Bloque 3 · Automatización e integraciones', 'Automatiza lo repetible. <em>Revisa lo importante.</em>', '11:00'),
] + [retag('s3', i, 3) for i in ['niveles', 'reglas']] + [sec('x', 'escena-regla')] + [retag('s3', i, 3) for i in ['script', 'recomendaciones', 'offline']] + [sec('x', 'escena-offline'), sec('x', 'escena-mejoradas'), sec('x', 'ec4l')] + [retag('s3', i, 3) for i in ['pharma', 'wordpress-meta', 'herramientas']] + [
    retag('s3', 'geo', 4).replace('<p class="eyebrow">Bloque 4 · Lo prometido</p>', '<p class="eyebrow">Bloque 4 · Lo prometido <span class="time">11:45</span></p>'),
    sec('x', 'escena-geo'),
    retag('s3', 'geo-pasos', 4),
    sec('s3', 'proyecto', eyebrow='Proyecto final <span class="time">12:10 · 20 min de trabajo</span>').replace('data-timer="25">Iniciar 25 min', 'data-timer="20">Iniciar 20 min'),
    sec('s3', 'presentaciones', eyebrow='Presentaciones <span class="time">12:30 · 3 min por persona o equipo</span>'),
    sec('s3', 'rubrica'),
    sec('s3', 'cierre').replace('Remarketing por momento, post-click, reglas y scripts, medición completa y conversiones offline.', 'Datos y embudos, CRO, remarketing por momento, reglas y scripts, conversiones offline y GEO.')
        .replace('Sesión 1 · Estructura</span><p>Campañas con razón de ser, concordancias y AI Max con control, oferta según la madurez de los datos, audiencias, RSA y recursos.',
                 'Sesión 1 · Medición</span><p>Sitio con IA, Tag Manager, GA4, formulario que califica y la conversión lead_calificado.')
        .replace('Sesión 2 · Datos</span><p>Metas desde el historial, valor de conversión, experimentos, GA4, atribución, CRO y embudos.',
                 'Sesión 2 · Google Ads</span><p>Estructura, concordancias y AI Max, ofertas y presupuesto, audiencias, RSA y recursos.'),
    sec('s3', 'gracias'),
])
