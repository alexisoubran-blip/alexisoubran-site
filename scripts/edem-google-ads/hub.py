def build(head, bar, cover, foot, code, write):
    h = head('Programa Directivo · Dominio estratégico en Google Ads & Analytics | EDEM × Minimalist',
             'Material de clase del Programa Directivo de EDEM Dominio estratégico en Google Ads & Analytics: 3 sesiones, 12 horas. Imparte Minimalist, Google Premier Partner.')
    h = h.replace('</head>', '<style>html{scroll-snap-type:none}.slide{min-height:auto}</style>\n</head>')
    h += bar('Programa Directivo · Google Ads &amp; Analytics', deck=False)
    h += '<main>\n' + HERO + SESSIONS + '</main>\n'
    h += FOOT + '\n<script src="/edem/google-ads/gads-charts.js" defer></script>\n</body>\n</html>\n'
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
      <span class="n">01</span><span class="date">Viernes 4 dic</span>
      <h3>Estructura y estrategia</h3>
      <ul><li>Estructura de campañas: anuncios, grupos y palabras clave</li><li>Estrategias de oferta y presupuesto</li><li>Segmentación de audiencia</li><li>Anuncios dinámicos y recursos</li></ul>
      <span class="go">Abrir sesión</span>
    </a>
    <a class="session" href="/edem/google-ads/sesion-2/">
      <span class="n">02</span><span class="date">Viernes 11 dic</span>
      <h3>Oferta, datos y conversión</h3>
      <ul><li>Estrategias de oferta avanzadas y ajustes de rendimiento</li><li>Interpretación de datos en GA4</li><li>Optimización de conversiones</li><li>Diseño y análisis de embudos</li></ul>
      <span class="go">Abrir sesión</span>
    </a>
    <a class="session" href="/edem/google-ads/sesion-3/">
      <span class="n">03</span><span class="date">Viernes 18 dic</span>
      <h3>Post-click, automatización e integraciones</h3>
      <ul><li>Retargeting y estrategias post-click</li><li>Automatización: scripts y reglas</li><li>Herramientas avanzadas e integraciones</li><li>Proyecto final</li></ul>
      <span class="go">Abrir sesión</span>
    </a>
  </div>
</section>
'''

FOOT = '<footer class="foot"><img src="/edem/img/edem-logo-dark.png" alt="EDEM Escuela de Mercadotecnia"><span>Programa Directivo · Imparte Minimalist, Google Premier Partner · <a href="/">alexisoubran.com</a></span><img class="mini" src="/edem/img/minimalist-logo-white.webp" alt="Minimalist" style="height:20px"></footer>'
