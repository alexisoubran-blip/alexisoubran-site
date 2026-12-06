def build(head, bar, cover, foot, code, write):
    h = head('Sesión 3 · Retargeting, automatización e integraciones · Programa Directivo Google Ads & Analytics | EDEM × Minimalist',
             'Sesión 3 del Programa Directivo Dominio estratégico en Google Ads & Analytics de EDEM: retargeting y estrategias post-click, automatización con scripts y reglas, herramientas avanzadas e integraciones. Imparte Alexis Soubran (Minimalist, Google Premier Partner).')
    h += bar('Sesión 3 · Datos, remarketing, automatización e IA')
    body = BODY.replace('{{SCRIPT}}', code('Secuencia de comandos · alerta de gasto sin conversiones', SCRIPT)) \
               .replace('{{GCLID}}', code('Tu sitio · guardar el gclid en el formulario', GCLID))
    h += '<main>\n' + cover(3, 'Viernes 18 dic 2026 · 9:00 – 13:00',
        'Que la cuenta <em>trabaje sola</em> y con buenos datos.',
        'Datos, embudos y conversión, retargeting y post-click, automatización con reglas y scripts, y cómo aparecer en las respuestas de la IA.',
        ['GA4 y embudos', 'CRO', 'Remarketing', 'Scripts', 'Conversiones offline', 'GEO'])
    h += body + '</main>\n'
    h += foot()
    write('sesion-3/index.html', h)

SCRIPT = '''<span class="c">// Corre a diario: avisa por correo qué campañas gastaron sin convertir en 7 días.</span>
<span class="k">function</span> main() {
  <span class="k">var</span> COSTO_MAXIMO = 2000;                  <span class="c">// MXN gastados sin conversiones</span>
  <span class="k">var</span> CORREO = <span class="s">'tu-correo@empresa.com'</span>;
  <span class="k">var</span> alertas = [];
  <span class="k">var</span> campanas = AdsApp.campaigns()
      .withCondition(<span class="s">'campaign.status = ENABLED'</span>)
      .get();
  <span class="k">while</span> (campanas.hasNext()) {
    <span class="k">var</span> c = campanas.next();
    <span class="k">var</span> stats = c.getStatsFor(<span class="s">'LAST_7_DAYS'</span>);
    <span class="k">if</span> (stats.getConversions() === 0 &amp;&amp; stats.getCost() &gt; COSTO_MAXIMO) {
      alertas.push(c.getName() + <span class="s">': $'</span> + stats.getCost().toFixed(0) + <span class="s">' sin conversiones'</span>);
    }
  }
  <span class="k">if</span> (alertas.length) {
    MailApp.sendEmail(CORREO, <span class="s">'Google Ads: gasto sin conversiones'</span>, alertas.join(<span class="s">'\\n'</span>));
  }
}'''

GCLID = '''<span class="k">&lt;script&gt;</span>
<span class="c">// Guarda el gclid y lo pone en el formulario</span>
(function () {
  <span class="k">var</span> gclid = <span class="k">new</span> URLSearchParams(location.search)
    .get(<span class="s">'gclid'</span>);
  <span class="k">try</span> {
    <span class="k">if</span> (gclid) localStorage.setItem(<span class="s">'gclid'</span>, gclid);
    <span class="k">else</span> gclid = localStorage.getItem(<span class="s">'gclid'</span>);
  } <span class="k">catch</span> (e) {}
  <span class="k">if</span> (!gclid) <span class="k">return</span>;
  document.querySelectorAll(<span class="s">'input[name="gclid"]'</span>)
    .forEach(<span class="k">function</span> (i) { i.value = gclid; });
})();
<span class="k">&lt;/script&gt;</span>
<span class="c">&lt;!-- Dentro de tu formulario --&gt;</span>
<span class="k">&lt;input</span> type=<span class="s">"hidden"</span> name=<span class="s">"gclid"</span><span class="k">&gt;</span>'''

BODY = r'''
<section class="slide gray" id="agenda">
  <p class="eyebrow">Agenda de hoy · última sesión</p>
  <h2>9:00 a 13:00</h2>
  <table class="agenda">
    <tr><td>9:00 – 9:15</td><td>Repaso, certificaciones y audiencias que trajeron</td></tr>
    <tr><td>9:15 – 10:05</td><td><b>Bloque 1 ·</b> Retargeting y estrategias post-click</td></tr>
    <tr><td>10:05 – 10:45</td><td><b>Bloque 2 ·</b> Automatización de procesos: reglas y scripts <span class="tag live">script en vivo</span></td></tr>
    <tr class="brk"><td>10:45 – 11:00</td><td>Break</td></tr>
    <tr><td>11:00 – 11:55</td><td><b>Bloque 3 ·</b> Herramientas avanzadas, integraciones, sus casos (WhatsApp, pharma, WordPress, Meta) y optimización para IA</td></tr>
    <tr><td>11:55 – 12:50</td><td><b>Proyecto final ·</b> Plan de 90 días y presentación <span class="tag live">rúbrica en vivo</span></td></tr>
    <tr><td>12:50 – 13:00</td><td>Cierre del programa y certificado</td></tr>
  </table>
</section>

<section class="slide light" id="repaso">
  <p class="eyebrow">Repaso · Sesiones 1 y 2</p>
  <h2>De la estructura <em>al embudo</em></h2>
  <div class="chart" data-chart="programa"></div>
  <div class="exercise"><div class="head"><h3>Ronda rápida: ¿quién terminó la certificación? ¿Quién creó su audiencia del embudo? La vamos a usar en 15 minutos.</h3><button class="btn primary" data-timer="8">Iniciar 8 min</button></div></div>
</section>

<!-- ============ BLOQUE 1 ============ -->
<section class="slide red" id="b1">
  <p class="eyebrow">Bloque 1 · Retargeting y post-click <span class="time">9:15</span></p>
  <p class="statement">El remarketing no persigue a la gente. <em>Continúa la conversación.</em></p>
</section>

<section class="slide light" id="ventanas">
  <p class="eyebrow">Bloque 1 · Ventanas de tiempo</p>
  <h2>El mensaje cambia <em>con los días</em></h2>
  <div class="chart" data-chart="retargeting"></div>
</section>

<section class="slide gray" id="segmentos">
  <p class="eyebrow">Bloque 1 · Segmentos de tus datos</p>
  <h2>De dónde salen las audiencias y <em>dónde se usan</em></h2>
  <div class="split" style="margin-top:28px">
    <div class="card"><span class="k">Fuentes</span><ul><li>Visitantes del sitio (etiqueta de Google o audiencias de GA4)</li><li>Usuarios de la app</li><li>Quienes vieron o interactuaron en YouTube</li><li>Customer Match: tu lista de clientes, con consentimiento</li></ul></div>
    <div class="tblwrap" style="margin-top:0"><table class="tbl" style="margin-top:0">
      <tr><th>Campaña</th><th>Cómo se usa</th></tr>
      <tr><td>Búsqueda</td><td>Observación para ofertar o mostrar textos distintos a quien ya te conoce</td></tr>
      <tr><td>Demand Gen y Display</td><td>Segmentación directa con imagen y video</td></tr>
      <tr><td>Performance Max</td><td>Señal de audiencia y objetivo de clientes nuevos</td></tr>
      <tr><td>Todas</td><td>Exclusión de compradores recientes</td></tr>
    </table></div>
  </div>
</section>

<section class="slide light" id="mensajes">
  <p class="eyebrow">Bloque 1 · Mensaje por momento</p>
  <h2>Qué decirle a cada audiencia</h2>
  <div class="tblwrap"><table class="tbl">
    <tr><th>Audiencia</th><th>Qué le falta</th><th>Mensaje</th></tr>
    <tr><td>Abandonó el carrito o el formulario</td><td>Un empujón o resolver una duda</td><td>Recordatorio, envío, garantía, pago a meses</td></tr>
    <tr><td>Vio producto o servicio</td><td>Confianza</td><td>Reseñas, comparativas, casos</td></tr>
    <tr><td>Visitó el sitio</td><td>Interés</td><td>Contenido útil, novedades, la mejor oferta de entrada</td></tr>
    <tr><td>Cliente</td><td>Una razón para volver</td><td>Recompra, complementos, programa de lealtad</td></tr>
    <tr><td>Compró hace días</td><td>Nada: no le vendas lo mismo</td><td>Exclúyelo de adquisición</td></tr>
  </table></div>
</section>

<section class="slide gray" id="post-click">
  <p class="eyebrow">Bloque 1 · Después del clic</p>
  <h2>La campaña no termina <em>en la landing</em></h2>
  <div class="grid g4">
    <div class="card"><span class="k">Velocidad de respuesta</span><p>En leads, contactar en minutos y no en días cambia la tasa de cierre más que cualquier oferta.</p></div>
    <div class="card"><span class="k">Seguimiento automático</span><p>Correo o WhatsApp de bienvenida al instante, con el siguiente paso claro.</p></div>
    <div class="card"><span class="k">Calificación en el CRM</span><p>Qué leads sirven y cuáles no. Esa información regresa a Google Ads.</p></div>
    <div class="card"><span class="k">Experiencia de compra</span><p>Pago, envío y atención. El cliente que regresa es el más barato de conseguir.</p></div>
  </div>
  <p class="note">Pregunta al grupo: "¿Cuánto tarda su equipo en contactar un lead de Google Ads?". Casi nadie lo sabe. Ese dato es parte del ROI.</p>
</section>

<!-- ============ BLOQUE 2 ============ -->
<section class="slide red" id="b2">
  <p class="eyebrow">Bloque 2 · Automatización <span class="time">10:05</span></p>
  <p class="statement">Automatiza lo repetible. <em>Revisa lo importante.</em></p>
</section>

<section class="slide light" id="niveles">
  <p class="eyebrow">Bloque 2 · Cuatro niveles</p>
  <h2>De sugerencias a <em>integraciones a la medida</em></h2>
  <div class="chart" data-chart="automatizacion"></div>
</section>

<section class="slide gray" id="reglas">
  <p class="eyebrow">Bloque 2 · Reglas automatizadas</p>
  <h2>"Si pasa esto, haz esto", <em>sin programar</em></h2>
  <div class="grid g2">
    <div class="card"><span class="k">Calendario</span><p>Activa los anuncios del Buen Fin el día que empieza y páusalos cuando termina.</p></div>
    <div class="card"><span class="k">Presupuesto</span><p>Sube el presupuesto los días de mayor demanda y regrésalo después.</p></div>
    <div class="card"><span class="k">Alertas</span><p>Envía un correo si el CPA de una campaña supera tu límite en los últimos 7 días.</p></div>
    <div class="card"><span class="k">Limpieza</span><p>Pausa palabras clave con gasto alto y cero conversiones en 30 días, para revisarlas.</p></div>
  </div>
  <p class="lead">Se crean desde <b>Herramientas → Acciones masivas → Reglas</b>. Siempre con vista previa y con un correo de aviso de cada cambio.</p>
</section>

<section class="slide dark" id="script">
  <p class="eyebrow">Bloque 2 · Secuencias de comandos (scripts)</p>
  <h2>Tu primer script de <em>Google Ads</em></h2>
  {{SCRIPT}}
  <ol class="steps" style="margin-top:20px">
    <li><div><b>Herramientas → Acciones masivas → Secuencias de comandos</b><span>Nueva secuencia, pega el código, cambia el correo y el límite.</span></div></li>
    <li><div><b>Autoriza y usa "Vista previa"</b><span>Muestra qué haría sin cambiar nada. Revisa los registros.</span></div></li>
    <li><div><b>Prográmalo diario</b><span>Desde ese momento la cuenta te avisa sola.</span></div></li>
  </ol>
  <p class="note">Ideas para los siguientes scripts: revisar enlaces rotos de las landings, controlar el ritmo de gasto del mes, agrupar términos de búsqueda por palabras repetidas (n-gramas) y guardar el historial del nivel de calidad.</p>
</section>

<section class="slide light" id="recomendaciones">
  <p class="eyebrow">Bloque 2 · Recomendaciones y nivel de optimización</p>
  <h2>Aceptar con criterio, <em>no por puntaje</em></h2>
  <div class="grid g3">
    <div class="card"><span class="k">Útiles casi siempre</span><p>Arreglar problemas de medición, agregar recursos faltantes, corregir anuncios rechazados.</p></div>
    <div class="card"><span class="k">Evalúa caso por caso</span><p>Subir presupuesto, cambiar a concordancia amplia, nuevas palabras clave, cambiar estrategia de oferta.</p></div>
    <div class="card hl"><span class="k">La regla</span><p>Un nivel de optimización alto no es un resultado de negocio. Revisa qué recomendaciones se aplican solas y desactiva las que no quieres.</p></div>
  </div>
</section>

<section class="slide red" id="break">
  <p class="eyebrow">Break <span class="time">10:45 – 11:00</span></p>
  <p class="statement">15 minutos. Regresamos a <em>conectar todo.</em></p>
  <div class="row" style="margin-top:28px"><button class="btn primary" data-timer="15">Iniciar 15 min</button></div>
</section>

<!-- ============ BLOQUE 3 ============ -->
<section class="slide red" id="b3">
  <p class="eyebrow">Bloque 3 · Herramientas avanzadas e integraciones <span class="time">11:00</span></p>
  <p class="statement">Google Ads es tan inteligente como <em>los datos que le conectas.</em></p>
</section>

<section class="slide light" id="mapa-integraciones">
  <p class="eyebrow">Bloque 3 · El ecosistema</p>
  <h2>Todo lo que se conecta <em>a Google Ads</em></h2>
  <div class="chart" data-chart="integraciones"></div>
</section>

<section class="slide gray" id="medicion-base">
  <p class="eyebrow">Bloque 3 · La base de la medición</p>
  <h2>Cuatro configuraciones que un Premier Partner <em>revisa primero</em></h2>
  <div class="grid g2">
    <div class="card"><span class="k">Etiqueta de Google o Tag Manager</span><p>Una sola implementación limpia de las conversiones, idealmente desde GTM.</p></div>
    <div class="card"><span class="k">Etiquetado automático + GA4 vinculado</span><p>Agrega el gclid a cada clic y permite importar eventos clave y audiencias de GA4.</p></div>
    <div class="card"><span class="k">Conversiones mejoradas</span><p>Envía el correo o teléfono del cliente cifrado (hash) para recuperar conversiones que las cookies ya no ven.</p></div>
    <div class="card"><span class="k">Modo de consentimiento</span><p>Respeta la decisión del usuario y permite que Google modele las conversiones de quien no da consentimiento.</p></div>
  </div>
</section>

<section class="slide light" id="offline">
  <p class="eyebrow">Bloque 3 · Conversiones offline</p>
  <h2>Que Google sepa <em>qué lead se volvió venta</em></h2>
  <div class="split" style="margin-top:20px">
    <ol class="steps" style="margin-top:0">
      <li><div><b>Clic</b><span>El etiquetado automático agrega el gclid a la URL.</span></div></li>
      <li><div><b>Formulario</b><span>Tu sitio guarda el gclid en un campo oculto (código a la derecha) o, con conversiones mejoradas para leads, el correo cifrado.</span></div></li>
      <li><div><b>CRM</b><span>El lead avanza: calificado, oportunidad, venta, con fecha y valor.</span></div></li>
      <li><div><b>Importación</b><span>Carga programada, Data Manager o API. Cada venta regresa a Google Ads con su valor.</span></div></li>
      <li><div><b>Smart Bidding</b><span>Ahora oferta por los clics que se parecen a ventas, no solo a formularios.</span></div></li>
    </ol>
    <div>{{GCLID}}</div>
  </div>
</section>

<section class="slide gray" id="herramientas">
  <p class="eyebrow">Bloque 3 · Herramientas avanzadas</p>
  <h2>La caja de herramientas de <em>un especialista</em></h2>
  <div class="grid g3">
    <div class="card"><span class="k">Planificador de palabras clave</span><p>Volumen, tendencia y rango de CPC para planear antes de invertir.</p></div>
    <div class="card"><span class="k">Estadísticas de subasta</span><p>Contra quién compites y si están ganando terreno.</p></div>
    <div class="card"><span class="k">Página de Insights</span><p>Tendencias de búsqueda de tu categoría y cambios en tu rendimiento.</p></div>
    <div class="card"><span class="k">Google Ads Editor</span><p>Cambios masivos sin conexión: crear y editar cientos de anuncios en minutos.</p></div>
    <div class="card"><span class="k">Informes de Performance Max</span><p>Rendimiento por canal y términos de búsqueda para entender a dónde va la inversión.</p></div>
    <div class="card"><span class="k">Merchant Center</span><p>El catálogo para Shopping y Performance Max: títulos, precios y disponibilidad al día.</p></div>
    <div class="card"><span class="k">Looker Studio</span><p>Tableros con Google Ads, GA4 y tus datos de negocio en un solo lugar.</p></div>
    <div class="card"><span class="k">BigQuery</span><p>Exportación de los datos crudos de GA4 para análisis avanzados y modelos propios.</p></div>
    <div class="card"><span class="k">Search Console</span><p>Junta lo orgánico y lo pagado: dónde ya ganas sin pagar y dónde no apareces.</p></div>
  </div>
</section>


<section class="slide light" id="whatsapp">
  <p class="eyebrow">Bloque 3 · Pregunta de la sesión 1</p>
  <h2>¿Campañas a WhatsApp <em>o a formulario?</em></h2>
  <div class="grid g2">
    <div class="card"><span class="k">Cómo medirlo</span><p>El clic al botón de WhatsApp es una conversión <b>secundaria</b> en GTM. La calificación ocurre en la conversación: regístrala en el CRM y regrésala a Google Ads como conversión offline.</p></div>
    <div class="card"><span class="k">Cuándo conviene</span><p>Decisiones rápidas y tickets medios. En B2B complejo, un formulario que califica filtra mejor y le enseña más a Google.</p></div>
    <div class="card"><span class="k">Automatiza la respuesta</span><p>Mensaje de bienvenida con credenciales y link para agendar. Si no agenda, no tenía suficiente interés.</p></div>
    <div class="card hl"><span class="k">La regla</span><p>El canal importa menos que la señal: Google necesita saber cuál conversación se volvió cliente.</p></div>
  </div>
</section>

<section class="slide gray" id="pharma">
  <p class="eyebrow">Bloque 3 · Pregunta de la sesión 1</p>
  <h2>Pharma y salud: anunciarse <em>sin bloqueos constantes</em></h2>
  <div class="grid g2">
    <div class="card"><span class="k">Conoce la política</span><p>Revisa la política de Google Ads de atención médica y medicamentos para México: hay contenido restringido que requiere certificación o no se permite.</p></div>
    <div class="card"><span class="k">Permisos locales</span><p>La publicidad de medicamentos e insumos para la salud en México requiere permiso de COFEPRIS. Tenlo a la mano para apelaciones.</p></div>
    <div class="card"><span class="k">Cuida el historial</span><p>Evita picos bruscos de presupuesto y muchos anuncios rechazados seguidos: afectan la cuenta completa.</p></div>
    <div class="card"><span class="k">Landing y textos</span><p>Información clara, aviso de privacidad, sin promesas de curación. Usa listas de negativas para términos restringidos.</p></div>
  </div>
</section>

<section class="slide light" id="wordpress-meta">
  <p class="eyebrow">Bloque 3 · Lo que ya tienen</p>
  <h2>WordPress, Meta y <em>el mismo Tag Manager</em></h2>
  <div class="grid g3">
    <div class="card"><span class="k">WordPress</span><p>Instala Tag Manager con su plugin y pega tu ID. Pídele a la IA un contenedor para <b>combinar</b> con lo que ya tienes, no para sobrescribir.</p></div>
    <div class="card"><span class="k">Meta</span><p>El mismo evento lead_calificado se manda al píxel desde GTM. Para más precisión, súmale la API de conversiones (servidor).</p></div>
    <div class="card"><span class="k">Una fuente de verdad</span><p>Cada plataforma se atribuye conversiones. GA4 o tu CRM deciden cuántos leads y ventas hubo de verdad.</p></div>
  </div>
</section>

<section class="slide red" id="geo">
  <p class="eyebrow">Bloque 3 · Lo prometido</p>
  <p class="statement">Google es dónde te buscan hoy. <em>La IA es dónde te van a recomendar.</em></p>
</section>

<section class="slide light" id="geo-pasos">
  <p class="eyebrow">Bloque 3 · Optimizar para IA (GEO)</p>
  <h2>Que ChatGPT, Gemini y Claude <em>te recomienden</em></h2>
  <div class="grid g3">
    <div class="card"><span class="k">Pregunta primero</span><p>Pregúntale a varios asistentes por tu categoría ("mejores agencias de logística en Veracruz"). ¿Apareces? ¿Qué fuentes citan?</p></div>
    <div class="card"><span class="k">Respuestas claras</span><p>Páginas que responden preguntas reales con datos concretos: servicios, ciudades, industrias, precios de referencia, casos.</p></div>
    <div class="card"><span class="k">Datos estructurados</span><p>Schema de Organization, Service y FAQ, y un archivo llms.txt con lo esencial de tu negocio.</p></div>
    <div class="card"><span class="k">Menciones externas</span><p>Directorios, prensa, reseñas en Google y perfiles de LinkedIn de tu equipo. La IA confía en lo que otros dicen de ti.</p></div>
    <div class="card"><span class="k">Marca personal</span><p>Las habilidades se democratizan; la reputación no. Lo que la IA dice de ti cuando alguien te busca es tu nueva primera impresión.</p></div>
    <div class="card hl"><span class="k">Mide</span><p>En GA4, crea un grupo de canales para el tráfico que llega desde asistentes de IA (chatgpt.com, perplexity.ai, gemini.google.com).</p></div>
  </div>
</section>

<section class="slide light" id="tablero">
  <p class="eyebrow">Bloque 3 · Reporte para dirección</p>
  <h2>Un tablero, <em>cinco bloques</em></h2>
  <ol class="steps">
    <li><div><b>El resultado de negocio arriba</b><span>Ventas o leads calificados contra la meta y el periodo anterior.</span></div></li>
    <li><div><b>Eficiencia</b><span>Inversión, CPA o ROAS y utilidad después de publicidad.</span></div></li>
    <li><div><b>Por campaña y canal</b><span>Qué está creciendo y qué está limitado por presupuesto o ranking.</span></div></li>
    <li><div><b>Embudo</b><span>Del clic a la venta, con el paso que más pierde.</span></div></li>
    <li><div><b>Aprendizajes y decisiones</b><span>Qué probamos, qué funcionó y qué hacemos el siguiente mes.</span></div></li>
  </ol>
</section>

<!-- ============ PROYECTO FINAL ============ -->
<section class="slide gray" id="proyecto">
  <p class="eyebrow">Proyecto final <span class="time">11:55 · 25 min de trabajo</span></p>
  <h2>Tu plan de <em>90 días</em> en Google Ads</h2>
  <div class="exercise">
    <div class="head"><h3>Individual o en equipos de 2. Con tu cuenta o el caso de tu empresa. Es lo que vas a presentar.</h3><button class="btn primary" data-timer="25">Iniciar 25 min</button></div>
    <div class="builder" id="plan-90" data-template="NEGOCIO Y OBJETIVO: {negocio}
DIAGNÓSTICO (lo que hoy limita los resultados): {diagnostico}

ESTRUCTURA: {estructura}
OFERTA Y METAS: {puja}
AUDIENCIAS Y REMARKETING: {audiencias}
MEDICIÓN E INTEGRACIONES: {medicion}
AUTOMATIZACIÓN: {auto}
PRUEBA PRINCIPAL (experimento): {prueba}

INVERSIÓN MENSUAL: {inversion}
META A 90 DÍAS: {meta}">
      <div class="grid g2" style="margin-top:0">
        <label>Negocio y objetivo <input name="negocio" data-ph="negocio" placeholder="e-commerce de muebles · ventas en línea con ROAS rentable"></label>
        <label>Diagnóstico <input name="diagnostico" data-ph="diagnóstico" placeholder="sin conversiones mejoradas, todo en concordancia exacta…"></label>
        <label>Estructura <input name="estructura" data-ph="estructura" placeholder="marca · categoría con AI Max · PMax con feed"></label>
        <label>Oferta y metas <input name="puja" data-ph="oferta" placeholder="Maximizar valor → ROAS objetivo 4× en el mes 2"></label>
        <label>Audiencias y remarketing <input name="audiencias" data-ph="audiencias" placeholder="carrito 7 días, clientes para exclusión, Customer Match"></label>
        <label>Medición e integraciones <input name="medicion" data-ph="medición" placeholder="GTM, conversiones mejoradas, importación offline"></label>
        <label>Automatización <input name="auto" data-ph="automatización" placeholder="script de alertas, regla de presupuesto Buen Fin"></label>
        <label>Prueba principal <input name="prueba" data-ph="prueba" placeholder="experimento AI Max vs. campaña actual"></label>
        <label>Inversión mensual <input name="inversion" data-ph="inversión" placeholder="$"></label>
        <label>Meta a 90 días <input name="meta" data-ph="meta" placeholder="CPA, ROAS, ventas o leads calificados"></label>
      </div>
      <div class="output" aria-live="polite"></div>
      <div class="row"><button class="btn" type="button" data-copy>Copiar plan</button><span class="small">Se guarda en tu navegador.</span></div>
    </div>
  </div>
</section>

<section class="slide red" id="presentaciones">
  <p class="eyebrow">Presentaciones <span class="time">12:20 · 3 min por persona o equipo</span></p>
  <p class="statement">Tu cuenta, tu diagnóstico, <em>tu plan.</em></p>
  <div class="grid g4">
    <div class="card"><span class="k">0:00 – 0:30</span><p>El negocio y el objetivo.</p></div>
    <div class="card"><span class="k">0:30 – 1:30</span><p>Lo que hoy limita los resultados.</p></div>
    <div class="card"><span class="k">1:30 – 2:30</span><p>Qué cambias: estructura, oferta, audiencias, medición, automatización.</p></div>
    <div class="card hl"><span class="k">2:30 – 3:00</span><p>Inversión, meta a 90 días y la prueba que lo va a demostrar.</p></div>
  </div>
  <div class="row" style="margin-top:28px"><button class="btn primary" data-timer="3">Cronómetro 3 min</button></div>
</section>

<section class="slide dark" id="rubrica">
  <p class="eyebrow">Rúbrica en vivo</p>
  <h2>Calificamos <em>como lo haría un Premier Partner</em></h2>
  <div class="exercise">
    <div class="scorer" id="scorer">
      <div class="crit"><div><b>Diagnóstico</b><span>¿Encontró lo que realmente limita los resultados?</span></div><input type="range" min="0" max="5" value="3" aria-label="Diagnóstico"><output>3</output></div>
      <div class="crit"><div><b>Estructura y oferta</b><span>¿Campañas justificadas y metas que salen del margen?</span></div><input type="range" min="0" max="5" value="3" aria-label="Estructura y oferta"><output>3</output></div>
      <div class="crit"><div><b>Audiencias y post-click</b><span>¿Remarketing por momento y seguimiento después del clic?</span></div><input type="range" min="0" max="5" value="3" aria-label="Audiencias"><output>3</output></div>
      <div class="crit"><div><b>Medición e integraciones</b><span>¿Conversiones confiables, mejoradas y, si aplica, offline?</span></div><input type="range" min="0" max="5" value="3" aria-label="Medición"><output>3</output></div>
      <div class="crit"><div><b>Plan y prueba</b><span>¿Meta a 90 días realista y un experimento que la demuestre?</span></div><input type="range" min="0" max="5" value="3" aria-label="Plan"><output>3</output></div>
      <div class="total"><span class="small">Total sobre 25 · reinicia antes del siguiente</span><strong id="score-total">15</strong><button class="btn" type="button" id="score-reset">Reiniciar</button></div>
    </div>
  </div>
</section>

<section class="slide light" id="cierre">
  <p class="eyebrow">Cierre del programa</p>
  <h2>12 horas, <em>una cuenta lista para crecer</em></h2>
  <div class="grid g3">
    <div class="card"><span class="k">Sesión 1 · Estructura</span><p>Campañas con razón de ser, concordancias y AI Max con control, oferta según la madurez de los datos, audiencias, RSA y recursos.</p></div>
    <div class="card"><span class="k">Sesión 2 · Datos</span><p>Metas desde el historial, valor de conversión, experimentos, GA4, atribución, CRO y embudos.</p></div>
    <div class="card"><span class="k">Sesión 3 · Sistema</span><p>Remarketing por momento, post-click, reglas y scripts, medición completa y conversiones offline.</p></div>
  </div>
  <p class="lead">Recibirán su certificado de finalización de <b>Escuela de Mercadotecnia</b>. Y con la certificación de Skillshop, ya hablan el mismo idioma que una agencia Google Partner.</p>
</section>

<section class="slide red" id="gracias">
  <div class="logos"><img class="edem" src="/edem/img/edem-logo.png" alt="EDEM"><span class="sep"></span><img class="mini" src="/edem/img/minimalist-logo-white.webp" alt="Minimalist" style="filter:none"></div>
  <h1>Gracias. Ahora, <span class="grad">a optimizar.</span></h1>
  <p class="lead">El material del programa se queda aquí: <a href="/edem/google-ads/">alexisoubran.com/edem/google-ads</a></p>
</section>
'''


import os as _os, sys as _sys
_sys.path.insert(0, _os.path.dirname(_os.path.abspath(__file__)))
import compose as _compose
BODY = _compose.S3
