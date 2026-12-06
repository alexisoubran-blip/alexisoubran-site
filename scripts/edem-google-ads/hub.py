def build(head, bar, cover, foot, code, write):
    h = head('Programa Directivo · Dominio estratégico en Google Ads & Analytics | EDEM × Minimalist',
             'Material de clase del Programa Directivo de EDEM Dominio estratégico en Google Ads & Analytics: 3 sesiones, 12 horas. Imparte Minimalist, Google Premier Partner.')
    h = h.replace('</head>', '<style>html{scroll-snap-type:none}.slide{min-height:auto}</style>\n</head>')
    h += bar('Programa Directivo · Google Ads &amp; Analytics', deck=False)
    h += '<main>\n' + HERO + SESSIONS + TOOLS + '</main>\n'
    h += FOOT + '\n<script src="/edem/google-ads/gads-charts.js" defer></script>\n<script src="/edem/google-ads/gads-fx.js" defer></script>\n</body>\n</html>\n'
    write('index.html', h)

HERO = r'''
<section class="slide light" style="padding-top:140px">
  <div class="cover-grid">
    <div>
      <div class="logos"><img class="edem" src="/edem/img/edem-logo-dark.png" alt="EDEM Escuela de Mercadotecnia"><span class="sep"></span><img class="mini" src="/edem/img/minimalist-logo-white.webp" alt="Minimalist"></div>
      <div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap"><span class="pill">Programa Directivo · 3 semanas · 12 horas · online</span><img src="/edem/img/google-premier-partner-2026.png" alt="Google Partner Premier 2026" style="height:64px;width:auto"></div>
      <h1 style="margin-top:24px">Dominio estratégico en <em>Google Ads &amp; Analytics</em></h1>
      <p class="lead">Estructura, oferta, audiencias, datos, conversión, automatización e integraciones, enseñado por Alexis Soubran y Marlon Vazquez, de Minimalist, Google Premier Partner.</p>
      <div class="row" style="margin-top:26px"><a class="btn primary" href="/edem/google-ads/sesion-1/">Empezar en la sesión 1</a></div>
    </div>
    <div style="display:grid;gap:14px">
      <div class="prof" style="display:grid;grid-template-columns:120px 1fr;gap:18px;align-items:center;text-align:left;padding:20px">
        <div class="ph" style="width:120px;margin:0"><img src="/assets/photos/portrait-studio-640.webp" alt="Alexis Soubran"></div>
        <div><strong style="font-size:22px">Alexis Soubran</strong><span>CEO &amp; Partner · Minimalist</span><small>Fractional CMO · autor de <i>Oops, I Bought It</i></small><small style="color:#1a73e8;font-weight:500">Sesiones 1 y 3</small></div>
      </div>
      <div class="prof" style="display:grid;grid-template-columns:120px 1fr;gap:18px;align-items:center;text-align:left;padding:20px">
        <div class="ph" style="width:120px;margin:0"><img src="/edem/img/marlon-vazquez.jpg" alt="Marlon Vazquez"></div>
        <div><strong style="font-size:22px">Marlon Vazquez</strong><span>Director de Performance Marketing · Minimalist</span><small>9 años en campañas de alto rendimiento · Merca2.0</small><small style="color:#1a73e8;font-weight:500">Sesión 2</small></div>
      </div>
    </div>
  </div>
  <div class="stats">
    <div><strong>3</strong><span>Sesiones en vivo</span></div>
    <div><strong>12 h</strong><span>De clase</span></div>
    <div><strong>11</strong><span>Temas</span></div>
    <div><strong>6</strong><span>Talleres y calculadoras</span></div>
  </div>
</section>
'''

SESSIONS = r'''
<section class="slide gray">
  <p class="eyebrow">Las sesiones · viernes de 9:00 a 13:00</p>
  <h2>De la estructura a la <em>automatización</em></h2>
  <div class="chart" data-chart="programa"></div>
  <div class="sessions">
    <a class="session" href="/edem/google-ads/sesion-1/">
      <span class="n">01</span><span class="date">Viernes 4 dic · Alexis</span>
      <h3>Medición: la base</h3>
      <ul><li>Sitio con IA (GitHub + Vercel)</li><li>Tag Manager y GA4</li><li>Formulario que califica leads</li><li>Conversión lead_calificado y atribución</li></ul>
      <span class="go">Abrir sesión</span>
    </a>
    <a class="session" href="/edem/google-ads/sesion-2/">
      <span class="n">02</span><span class="date">Viernes 11 dic · Marlon</span>
      <h3>Google Ads a fondo</h3>
      <ul><li>Estructura de campañas, palabras clave y AI Max</li><li>Estrategias de oferta y presupuesto</li><li>Segmentación de audiencia</li><li>Anuncios dinámicos y recursos</li></ul>
      <span class="go">Abrir sesión</span>
    </a>
    <a class="session" href="/edem/google-ads/sesion-3/">
      <span class="n">03</span><span class="date">Viernes 18 dic · Alexis</span>
      <h3>Datos, remarketing, automatización e IA</h3>
      <ul><li>GA4, embudos y optimización de conversiones</li><li>Retargeting y post-click</li><li>Scripts, reglas e integraciones</li><li>GEO y proyecto final</li></ul>
      <span class="go">Abrir sesión</span>
    </a>
  </div>
</section>
'''

FOOT = '<footer class="foot"><img src="/edem/img/edem-logo-dark.png" alt="EDEM Escuela de Mercadotecnia"><span>Programa Directivo · Imparte Minimalist, Google Premier Partner · <a href="/">alexisoubran.com</a></span><img class="mini" src="/edem/img/minimalist-logo-white.webp" alt="Minimalist" style="height:20px"></footer>'

TOOLS = r'''
<section class="slide light">
  <p class="eyebrow">Con qué vamos a trabajar</p>
  <h2>Las herramientas <em>del programa</em></h2>
  <div class="toolstrip">
    <figure><img src="/edem/img/logos/google-ads.png" alt=""><figcaption>Google Ads</figcaption></figure>
    <figure><img src="/edem/img/logos/ga4.png" alt=""><figcaption>Google Analytics 4</figcaption></figure>
    <figure><img src="/edem/img/logos/gtm.png" alt=""><figcaption>Tag Manager</figcaption></figure>
    <figure><img src="/edem/img/logos/github.png" alt=""><figcaption>GitHub</figcaption></figure>
    <figure><img class="wide" src="/edem/img/logos/vercel.png" alt=""><figcaption>Vercel</figcaption></figure>
    <figure><img class="wide" src="/edem/img/logos/meta.png" alt=""><figcaption>Meta</figcaption></figure>
    <figure><img src="/edem/img/logos/linkedin.png" alt=""><figcaption>LinkedIn</figcaption></figure>
  </div>
</section>
'''
