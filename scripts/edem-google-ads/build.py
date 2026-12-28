# Generador de las páginas del Programa Directivo Google Ads & Analytics (EDEM × Minimalist).
# Uso: python3 scripts/edem-google-ads/build.py  (escribe edem/google-ads/index.html y sesion-N/index.html)
import os, importlib.util
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', '..', 'edem', 'google-ads')

GTM_HEAD = """<!-- Google Tag Manager -->
<script>
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-5CF8K58');
</script>
<!-- End Google Tag Manager -->"""
GTM_BODY = """<!-- Google Tag Manager (noscript) -->
<noscript>
  <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-5CF8K58"
  height="0" width="0" style="display:none;visibility:hidden"></iframe>
</noscript>
<!-- End Google Tag Manager (noscript) -->"""

G_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.7-2.4 3.6v3h3.9c2.2-2.1 3.5-5.1 3.5-8.8z"/><path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1C3.3 21.3 7.3 24 12 24z"/><path fill="#FBBC05" d="M5.3 14.3c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3V6.6H1.3C.5 8.2 0 10 0 12s.5 3.8 1.3 5.4l4-3.1z"/><path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4C17.9 1.2 15.2 0 12 0 7.3 0 3.3 2.7 1.3 6.6l4 3.1c.9-2.9 3.6-4.9 6.7-4.9z"/></svg>'

def head(title, desc):
    return f"""<!doctype html>
<html lang="es-MX">
<head>
{GTM_HEAD}

<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="robots" content="noindex,follow">
<meta name="theme-color" content="#ffffff">
<link rel="icon" href="/assets/brand/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600&family=Roboto:wght@400;500;700&display=swap">
<link rel="stylesheet" href="/edem/edem.css">
<link rel="stylesheet" href="/edem/google-ads/gads.css">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:image" content="https://alexisoubran.com/alexis-soubran-escenario.jpg">
</head>
<body>
{GTM_BODY}
"""

def bar(crumb, deck=True):
    extra = ('<span class="count">1 / 1</span>\n  <button type="button" data-notes class="hide-sm" title="Notas (N)">Notas</button>\n'
             '  <button type="button" data-fs title="Pantalla completa (F)">Presentar</button>') if deck else ''
    prog = '<div class="progress"></div>\n' if deck else ''
    return f"""{prog}<nav class="bar" aria-label="Navegación">
  <a class="home" href="/edem/google-ads/"><img src="/edem/img/edem-logo-dark.png" alt="EDEM Escuela de Mercadotecnia" width="96" height="30"><span class="x">×</span><img class="mlogo" src="/edem/img/minimalist-logo-white.webp" alt="Minimalist" width="66" height="15"></a>
  <span class="crumb">{crumb}</span>
  <img class="gp-badge" src="/edem/img/google-premier-partner-2026.png" alt="Google Partner Premier 2026" width="54" height="50">
  {extra}
</nav>
"""

def cover(n, date, title, lead, chips, prof='alexis'):
    ch = ''.join(f'<span>{c}</span>' for c in chips)
    return f"""<section class="slide light" id="inicio">
  <div class="cover-grid">
    <div>
      <div class="logos"><img class="edem" src="/edem/img/edem-logo-dark.png" alt="EDEM Escuela de Mercadotecnia"><span class="sep"></span><img class="mini" src="/edem/img/minimalist-logo-white.webp" alt="Minimalist"></div>
      <span class="pill">Programa Directivo · Google Ads &amp; Analytics · Sesión {n}</span>
      <h1 style="margin-top:24px">{title}</h1>
      <p class="lead">{lead}</p>
      <div class="chips">{ch}</div>
    </div>
    {PROFS[prof].format(G_ICON=G_ICON, date=date)}
  </div>
</section>
"""

PROFS = {
 'alexis': '''<div class="prof">
      <div class="ph"><img src="/assets/photos/portrait-studio-640.webp" alt="Alexis Soubran" width="640" height="640"></div>
      <strong>Alexis Soubran</strong>
      <span>CEO &amp; Partner · Minimalist</span>
      <small>Fractional CMO · autor de <i>Oops, I Bought It</i> · profesor en EDEM y Colectivo 23</small>
      <img class="gp-card" src="/edem/img/google-premier-partner-2026.png" alt="Google Partner Premier 2026" width="120" height="112">
      <small style="margin-top:14px;color:#202124;font-weight:500">{date}</small>
    </div>''',
 'marlon': '''<div class="prof">
      <div class="ph"><img src="/edem/img/marlon-vazquez.jpg" alt="Marlon Vazquez" width="640" height="640"></div>
      <strong>Marlon Vazquez</strong>
      <span>Director de Performance Marketing · Minimalist</span>
      <small>9 años en campañas de alto rendimiento · conferencista en Merca2.0</small>
      <img class="gp-card" src="/edem/img/google-premier-partner-2026.png" alt="Google Partner Premier 2026" width="120" height="112">
      <small style="margin-top:14px;color:#202124;font-weight:500">{date}</small>
    </div>''',
}

def foot_scripts(extra=''):
    return f"""
<div class="timer" role="timer" aria-live="off"><strong>00:00</strong><button class="btn" type="button">Cerrar</button></div>
<script src="/edem/edem.js" defer></script>
<script src="/edem/google-ads/gads-charts.js" defer></script>
<script src="/edem/google-ads/gads.js" defer></script>
<script src="/edem/google-ads/gads-fx.js" defer></script>
<script src="/edem/google-ads/gads-scenes.js" defer></script>
{extra}
</body>
</html>
"""

def code(title, body):
    return f'<div class="codebox"><div class="cb-head"><span>{title}</span><button class="btn" type="button" data-copy-code>Copiar</button></div><pre>{body}</pre></div>'

def write(rel, html):
    p = os.path.join(OUT, rel); os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, 'w').write(html)

if __name__ == '__main__':
    import glob
    for f in sorted(glob.glob(os.path.join(HERE, 's[0-9].py'))) + [os.path.join(HERE, 'hub.py')]:
        if not os.path.exists(f): continue
        spec = importlib.util.spec_from_file_location(os.path.basename(f)[:-3], f)
        m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
        m.build(head, bar, cover, foot_scripts, code, write)
        print('ok', os.path.basename(f))
