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
      <span class="pill">Programa Directivo · 3 semanas · 12 horas · online</span>
      <h1 style="margin-top:24px">Dominio estratégico en <em>Google Ads &amp; Analytics</em></h1>
      <p class="lead">Estructura, puja, audiencias, datos, conversión, automatización e integraciones, enseñado por el equipo de performance de un Google Premier Partner.</p>
      <div class="row" style="margin-top:26px"><a class="btn primary" href="/edem/google-ads/sesion-1/">Empezar en la sesión 1</a></div>
    </div>
    <div class="prof">
      <div class="ph"><span class="mono">MV</span></div>
      <strong>Marlon Vazquez</strong>
      <span>Director de Performance Marketing · Minimalist</span>
      <small>Google Ads · Meta · TikTok · LinkedIn · GA4 · GTM · Looker Studio</small>
      <div class="gpbadge"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.7-2.4 3.6v3h3.9c2.2-2.1 3.5-5.1 3.5-8.8z"/><path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1C3.3 21.3 7.3 24 12 24z"/><path fill="#FBBC05" d="M5.3 14.3c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3V6.6H1.3C.5 8.2 0 10 0 12s.5 3.8 1.3 5.4l4-3.1z"/><path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4C17.9 1.2 15.2 0 12 0 7.3 0 3.3 2.7 1.3 6.6l4 3.1c.9-2.9 3.6-4.9 6.7-4.9z"/></svg>Minimalist · Google Premier Partner</div>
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
      <h3>Puja, datos y conversión</h3>
      <ul><li>Estrategias de puja avanzadas y ajustes de rendimiento</li><li>Interpretación de datos en GA4</li><li>Optimización de conversiones</li><li>Diseño y análisis de embudos</li></ul>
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
