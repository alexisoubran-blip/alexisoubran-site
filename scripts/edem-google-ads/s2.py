def build(head, bar, cover, foot, code, write):
    h = head('Sesión 2 · Oferta avanzada, datos y conversión · Programa Directivo Google Ads & Analytics | EDEM × Minimalist',
             'Sesión 2 del Programa Directivo Dominio estratégico en Google Ads & Analytics de EDEM: estrategias de oferta avanzadas, interpretación de datos en GA4, optimización de conversiones y embudos. Imparte Minimalist, Google Premier Partner.')
    h += bar('Sesión 2 · Google Ads a fondo')
    h += '<main>\n' + cover(2, 'Viernes 11 dic 2026 · 9:00 – 13:00',
        'Google Ads a fondo: <em>de la estructura al anuncio</em>.',
        'Estructura de campañas, concordancias y AI Max, estrategias de oferta y presupuesto, audiencias, anuncios y recursos, sobre la medición que dejamos lista en la sesión 1.',
        ['Estructura', 'AI Max', 'Ad Rank', 'Smart Bidding', 'Presupuesto', 'Audiencias', 'RSA y recursos'], prof='marlon')
    h += BODY + '</main>\n'
    h += foot()
    write('sesion-2/index.html', h)

BODY = r'''
<section class="slide gray" id="agenda">
  <p class="eyebrow">Agenda de hoy</p>
  <h2>9:00 a 13:00</h2>
  <table class="agenda">
    <tr><td>9:00 – 9:15</td><td>Repaso de la sesión 1 y sus números</td></tr>
    <tr><td>9:15 – 10:15</td><td><b>Bloque 1 ·</b> Estrategias de oferta avanzadas y ajustes de rendimiento</td></tr>
    <tr><td>10:15 – 10:45</td><td><b>Taller ·</b> Calcula tu meta de ROAS y el efecto de convertir mejor <span class="tag live">calculadora</span></td></tr>
    <tr class="brk"><td>10:45 – 11:00</td><td>Break</td></tr>
    <tr><td>11:00 – 11:50</td><td><b>Bloque 2 ·</b> Interpretación de datos: métricas para decidir</td></tr>
    <tr><td>11:50 – 12:25</td><td><b>Bloque 3 ·</b> Optimización de conversiones</td></tr>
    <tr><td>12:25 – 12:55</td><td><b>Bloque 4 ·</b> Diseño y análisis de embudos <span class="tag live">taller GA4</span></td></tr>
    <tr><td>12:55 – 13:00</td><td>Cierre y tarea</td></tr>
  </table>
</section>

<section class="slide light" id="repaso">
  <p class="eyebrow">Repaso · Sesión 1</p>
  <h2>Lo que ya tenemos</h2>
  <div class="grid g3">
    <div class="card"><span class="k">Estructura</span><p>Cada campaña existe por un presupuesto, una estrategia de oferta o una segmentación distinta. Marca separada.</p></div>
    <div class="card"><span class="k">Oferta y presupuesto</span><p>La estrategia depende de la madurez de los datos. CPA máximo = ticket × margen.</p></div>
    <div class="card"><span class="k">Anuncios</span><p>RSA con titulares independientes, recursos completos y AI Max con controles.</p></div>
  </div>
  <div class="exercise"><div class="head"><h3>Ronda rápida: ¿quién trajo ticket, margen y tasa de conversión de su negocio? Los usamos en el taller.</h3><button class="btn primary" data-timer="5">Iniciar 5 min</button></div></div>
  <p class="note">El grupo (5 personas): un especialista de campañas con experiencia y su socia de una consultoría que empezó en pharma y ahora tiene clientes de consumo; una social media manager de agencia en Querétaro con 6 meses en Google Ads; y dos personas comerciales y de marketing de una empresa de logística automotriz en Veracruz que empiezan desde cero. En la sesión 1 se cubrió todo el setup (sitio, GTM, GA4, conversión de lead calificado). Feedback: a una persona se le hizo rápida la parte de conexiones; repasa el flujo de la siguiente slide con calma.</p>
</section>

<section class="slide gray" id="repaso-setup">
  <p class="eyebrow">Repaso con calma · El setup de la sesión 1</p>
  <h2>Cómo viaja un lead <em>hasta Google Ads</em></h2>
  <div class="flow" style="--n:5">
    <div><span class="k">Sitio</span><h3>Formulario</h3><p>La persona deja sus datos y responde lo que la califica.</p></div>
    <div><span class="k">Tag Manager</span><h3>Evento</h3><p>Detecta el envío y lo clasifica: lead_calificado o no.</p></div>
    <div><span class="k">GA4</span><h3>Evento clave</h3><p>Lo guarda y te deja analizarlo.</p></div>
    <div><span class="k">Google Ads</span><h3>Conversión primaria</h3><p>Lo cuenta con su valor y ventana.</p></div>
    <div><span class="k">Smart Bidding</span><h3>Aprende</h3><p>Busca más personas como las que sí califican.</p></div>
  </div>
  <div class="exercise"><div class="head"><h3>Cada quien abre su Tag Assistant: ¿se dispara su lead_calificado? Resolvemos en grupo los que no.</h3><button class="btn primary" data-timer="10">Iniciar 10 min</button></div></div>
</section>

<!-- ============ BLOQUE 1 ============ -->
<section class="slide red" id="b1">
  <p class="eyebrow">Bloque 1 · Oferta avanzada <span class="time">9:15</span></p>
  <p class="statement">Smart Bidding no adivina. <em>Aprende de lo que le enseñas.</em></p>
</section>

<section class="slide light" id="senales">
  <p class="eyebrow">Bloque 1 · Oferta en el momento de la subasta</p>
  <h2>Una oferta distinta <em>para cada búsqueda</em></h2>
  <p class="lead">Smart Bidding ajusta la oferta en cada subasta combinando señales que ningún humano puede pesar a mano.</p>
  <div class="grid g4">
    <div class="card"><span class="k">Quién</span><p>Listas de audiencia, datos demográficos, si ya es cliente.</p></div>
    <div class="card"><span class="k">Dónde</span><p>Ubicación física, intención de ubicación, idioma.</p></div>
    <div class="card"><span class="k">Cuándo y cómo</span><p>Hora, día, dispositivo, sistema operativo, navegador.</p></div>
    <div class="card"><span class="k">Qué busca</span><p>La búsqueda exacta, el anuncio y la landing que se mostrarían.</p></div>
  </div>
  <p class="note">Por eso los ajustes de oferta manuales por dispositivo, horario o ubicación se ignoran con CPA/ROAS objetivo y Maximizar conversiones; la excepción es excluir un dispositivo con −100%.</p>
</section>

<section class="slide gray" id="metas">
  <p class="eyebrow">Bloque 1 · Cómo fijar metas</p>
  <h2>CPA y ROAS objetivo <em>sin romper la campaña</em></h2>
  <ol class="steps">
    <li><div><b>Empieza con tu historial</b><span>Tu CPA o ROAS real de las últimas 4 semanas es la meta inicial, no el número que te gustaría.</span></div></li>
    <li><div><b>Mueve de 10% a 20% por vez</b><span>Cambios grandes reinician el aprendizaje y cortan volumen de golpe.</span></div></li>
    <li><div><b>Espera ciclos completos</b><span>Al menos un ciclo de conversión (el tiempo típico entre clic y venta) antes de juzgar.</span></div></li>
    <li><div><b>Calcula el límite del negocio</b><span>ROAS de equilibrio = 1 ÷ margen. Debajo de eso, cada venta pierde dinero.</span></div></li>
  </ol>
</section>

<section class="slide light" id="valor">
  <p class="eyebrow">Bloque 1 · Valor, no solo volumen</p>
  <h2>Enséñale a Google <em>cuánto vale cada conversión</em></h2>
  <div class="grid g2">
    <div class="card"><span class="k">Valores reales</span><p>En e-commerce, el valor de la compra. En leads, un valor por tipo de lead según su probabilidad de cierre.</p></div>
    <div class="card"><span class="k">Reglas de valor de conversión</span><p>Ajusta el valor según ubicación, dispositivo o audiencia cuando sabes que valen distinto.</p></div>
    <div class="card"><span class="k">Adquisición de clientes nuevos</span><p>Objetivo para ofertar más (o solo) por clientes nuevos, usando tus listas de clientes.</p></div>
    <div class="card hl"><span class="k">Conversiones offline</span><p>Importa desde tu CRM qué leads se volvieron ventas. Es la señal más valiosa en B2B y servicios; lo configuramos en la sesión 3.</p></div>
  </div>
</section>


<section class="slide light" id="casos">
  <p class="eyebrow">Bloque 1 · Aplicado a sus negocios</p>
  <h2>La misma estrategia de oferta, <em>tres negocios distintos</em></h2>
  <div class="grid g3">
    <div class="card"><span class="k">Logística B2B</span><h3>Venta larga, pocos leads</h3><ul><li>Primaria: lead_calificado con valor (ticket × tasa de cierre)</li><li>Ventana de clic de 90 días</li><li>Maximizar conversiones → CPA objetivo cuando haya volumen</li><li>Importar desde el CRM las cotizaciones y contratos ganados</li></ul></div>
    <div class="card"><span class="k">Consultoría · pharma y consumo</span><h3>Políticas y varias cuentas</h3><ul><li>Una cuenta por cliente, bajo un administrador (MCC)</li><li>Consumo: Maximizar valor con compras reales</li><li>Pharma: cambios graduales de presupuesto; los picos bruscos detonan revisiones</li></ul></div>
    <div class="card"><span class="k">Agencia</span><h3>Muchos clientes, mismo método</h3><ul><li>Plantilla de estructura y nombres para todas las cuentas</li><li>Mismo evento estándar (lead_calificado) en cada cliente</li><li>Estrategias de cartera cuando hay campañas chicas con la misma meta</li></ul></div>
  </div>
  <p class="note">Pregunta a cada perfil: ¿cuál es su conversión primaria hoy? ¿Tiene valor? Si la respuesta es "formulario enviado, sin valor", ese es su primer cambio.</p>
</section>

<section class="slide gray" id="ajustes">
  <p class="eyebrow">Bloque 1 · Ajustes de rendimiento</p>
  <h2>Herramientas para <em>momentos especiales</em></h2>
  <div class="tblwrap"><table class="tbl">
    <tr><th>Herramienta</th><th>Para qué</th><th>Ejemplo</th></tr>
    <tr><td>Ajustes de estacionalidad</td><td>Avisarle a Smart Bidding que viene un cambio fuerte y corto en la tasa de conversión</td><td>Buen Fin, Hot Sale, una venta flash de 3 días</td></tr>
    <tr><td>Exclusiones de datos</td><td>Que ignore días con datos erróneos</td><td>Se cayó la etiqueta de conversión o el sitio</td></tr>
    <tr><td>Estrategias de cartera</td><td>Una meta compartida entre varias campañas</td><td>Varias campañas pequeñas con el mismo CPA objetivo</td></tr>
    <tr><td>Presupuestos compartidos</td><td>Repartir un monto entre campañas</td><td>Campañas de marca en varios países</td></tr>
    <tr><td>Simuladores de oferta y presupuesto</td><td>Estimar qué pasa si subes o bajas meta o presupuesto</td><td>Antes de pedir más inversión</td></tr>
  </table></div>
</section>

<section class="slide light" id="experimentos">
  <p class="eyebrow">Bloque 1 · Experimentos</p>
  <h2>Prueba antes de <em>creer</em></h2>
  <div class="grid g3">
    <div class="card num-card"><span class="k">01</span><h3>Una sola variable</h3><p>Estrategia de oferta, AI Max, landing o recursos. Si cambias dos cosas, no sabes cuál funcionó.</p></div>
    <div class="card num-card"><span class="k">02</span><h3>División 50/50</h3><p>Los experimentos de Google Ads dividen el tráfico entre la campaña original y la de prueba.</p></div>
    <div class="card num-card"><span class="k">03</span><h3>Tiempo suficiente</h3><p>Varias semanas y conversiones suficientes en ambos brazos. Google te marca cuando un resultado es significativo.</p></div>
  </div>
</section>

<section class="slide dark" id="taller-roas">
  <p class="eyebrow">Taller <span class="time">10:15 · 30 min</span></p>
  <h2>Tu meta de ROAS y el poder de <em>convertir mejor</em></h2>
  <div class="calc2" id="calc-roas">
    <div class="exercise builder" style="margin-top:0">
      <div class="grid g2" style="margin-top:0">
        <label>Inversión mensual (MXN) <input type="number" name="inversion" value="100000" min="0" step="any"></label>
        <label>CPC promedio (MXN) <input type="number" name="cpc" value="15" min="0" step="any"></label>
        <label>Tasa de conversión actual % <input type="number" name="cr" value="1.5" min="0" step="any"></label>
        <label>Tasa de conversión después de optimizar % <input type="number" name="cr2" value="2.5" min="0" step="any"></label>
        <label>Ticket promedio (MXN) <input type="number" name="ticket" value="1800" min="0" step="any"></label>
        <label>Margen bruto % <input type="number" name="margen" value="45" min="0" max="100" step="any"></label>
      </div>
      <p class="small" style="margin-top:12px">Cifras de ejemplo: cámbialas por las de tu negocio. <span data-out="clics">—</span> clics al mes con esta inversión. ROAS de equilibrio: <b data-out="eq">—</b></p>
    </div>
    <div class="kpis">
      <div class="kpi"><span>Hoy · conversiones · ROAS · CPA</span><strong><span data-out="aconv">—</span> · <span data-out="aroas">—</span></strong><small>CPA <span data-out="acpa">—</span> · utilidad después de publicidad <span data-out="autil">—</span></small></div>
      <div class="kpi main"><span>Después de optimizar · conversiones · ROAS</span><strong><span data-out="bconv">—</span> · <span data-out="broas">—</span></strong><small style="color:rgba(255,255,255,.9)">CPA <span data-out="bcpa">—</span> · utilidad después de publicidad <span data-out="butil">—</span></small></div>
      <div class="kpi"><span>Cómo leerlo</span><small style="font-size:15px;color:#202124">Si el ROAS de hoy está debajo del de equilibrio, subir la meta de ROAS recorta volumen. Mejorar la conversión mueve ROAS y volumen a la vez.</small></div>
    </div>
  </div>
  <p class="note">Pide a 2 participantes que pongan sus números reales. La utilidad "después de publicidad" es ventas × margen − inversión: es el número que entiende finanzas.</p>
</section>

<section class="slide red" id="break">
  <p class="eyebrow">Break <span class="time">10:45 – 11:00</span></p>
  <p class="statement">15 minutos. Regresamos a <em>leer los datos.</em></p>
  <div class="row" style="margin-top:28px"><button class="btn primary" data-timer="15">Iniciar 15 min</button></div>
</section>

<!-- ============ BLOQUE 2 ============ -->
<section class="slide red" id="b2">
  <p class="eyebrow">Bloque 2 · Interpretación de datos <span class="time">11:00</span></p>
  <p class="statement">Una métrica sin decisión <em>es decoración.</em></p>
</section>

<section class="slide light" id="jerarquia">
  <p class="eyebrow">Bloque 2 · Métricas relevantes</p>
  <h2>Cuatro niveles de métricas y <em>qué decides con cada uno</em></h2>
  <div class="tblwrap"><table class="tbl">
    <tr><th>Nivel</th><th>Métricas</th><th>Decisión que habilita</th></tr>
    <tr><td>Negocio</td><td>Ventas, margen, costo de adquisición, valor de vida del cliente</td><td>Cuánto invertir en total</td></tr>
    <tr><td>Eficiencia</td><td>CPA, ROAS, costo por valor de conversión</td><td>Metas de oferta y dónde mover presupuesto</td></tr>
    <tr><td>Calidad del tráfico</td><td>CTR, tasa de conversión, tasa de interacción en GA4</td><td>Anuncios, palabras clave y landings</td></tr>
    <tr><td>Entrega</td><td>Impresiones, porcentaje de impresiones, CPC</td><td>Presupuesto, oferta y competencia</td></tr>
  </table></div>
  <p class="lead">A dirección se reporta el primer nivel. Los otros tres explican <b>por qué</b> se movió.</p>
</section>

<section class="slide gray" id="cpa-formula">
  <p class="eyebrow">Bloque 2 · Diagnóstico</p>
  <h2>CPA = CPC ÷ tasa de conversión. <em>¿Cuál de los dos se movió?</em></h2>
  <div class="grid g2">
    <div class="card"><span class="k">Subió el CPC</span><ul><li>Más competencia en la subasta (revisa Estadísticas de subasta)</li><li>Bajó la calidad del anuncio o de la landing</li><li>La IA está entrando a búsquedas más caras</li></ul></div>
    <div class="card"><span class="k">Bajó la tasa de conversión</span><ul><li>Cambió la landing, el precio o el stock</li><li>Entraron búsquedas menos relevantes (revisa términos)</li><li>Se rompió la medición (revisa la etiqueta antes que nada)</li></ul></div>
  </div>
  <div class="grid g2">
    <div class="card"><span class="k">Porcentaje de impresiones perdido por presupuesto</span><p>Hay demanda que no estás cubriendo: más presupuesto o meta menos estricta.</p></div>
    <div class="card"><span class="k">Porcentaje de impresiones perdido por ranking</span><p>Pierdes subastas por oferta o calidad: mejora anuncios y landing antes de ofertar más.</p></div>
  </div>
</section>

<section class="slide light" id="ga4">
  <p class="eyebrow">Bloque 2 · GA4 en cinco conceptos</p>
  <h2>Lo que necesitas dominar de <em>Google Analytics 4</em></h2>
  <div class="grid g3">
    <div class="card"><span class="k">Eventos</span><p>Todo en GA4 es un evento: page_view, scroll, view_item, generate_lead, purchase.</p></div>
    <div class="card"><span class="k">Eventos clave</span><p>Los eventos que importan al negocio (antes se llamaban "conversiones" en GA4). Se importan a Google Ads como conversiones.</p></div>
    <div class="card"><span class="k">Sesiones con interacción</span><p>Duran más de 10 segundos, tienen un evento clave o 2+ páginas vistas. La tasa de interacción reemplaza al rebote como métrica principal.</p></div>
    <div class="card"><span class="k">Atribución</span><p>Basada en datos de forma predeterminada: reparte el crédito entre los puntos de contacto.</p></div>
    <div class="card"><span class="k">Informes vs. exploraciones</span><p>Los informes responden lo común; las exploraciones (embudo, ruta, segmentos) responden tus preguntas.</p></div>
    <div class="card hl"><span class="k">La regla</span><p>Antes de analizar, verifica que el evento clave se dispare bien. Un dato roto lleva a una decisión rota.</p></div>
  </div>
</section>

<section class="slide gray" id="atribucion">
  <p class="eyebrow">Bloque 2 · Atribución</p>
  <h2>¿Quién se lleva el crédito <em>de la venta?</em></h2>
  <div class="chart" data-chart="atribucion"></div>
</section>

<section class="slide light" id="ads-vs-ga4">
  <p class="eyebrow">Bloque 2 · La pregunta de todos los lunes</p>
  <h2>¿Por qué Google Ads y GA4 <em>no dicen lo mismo?</em></h2>
  <div class="tblwrap"><table class="tbl">
    <tr><th>Diferencia</th><th>Google Ads</th><th>GA4</th></tr>
    <tr><td>Fecha de la conversión</td><td>Se asigna al día del clic</td><td>Se asigna al día en que ocurrió</td></tr>
    <tr><td>Crédito</td><td>Solo entre interacciones de Google Ads</td><td>Entre todos los canales</td></tr>
    <tr><td>Fuente de la conversión</td><td>Etiqueta de Google Ads o eventos clave importados</td><td>Eventos del sitio o app</td></tr>
    <tr><td>Consentimiento y bloqueos</td><td>Puede modelar conversiones faltantes</td><td>Puede modelar o dejar datos fuera según la configuración</td></tr>
  </table></div>
  <p class="lead">No buscan el mismo número. Elige <b>una fuente de verdad por decisión</b>: Google Ads para ofertar, GA4 para entender el recorrido completo.</p>
</section>

<!-- ============ BLOQUE 3 ============ -->
<section class="slide red" id="b3">
  <p class="eyebrow">Bloque 3 · Optimización de conversiones <span class="time">11:50</span></p>
  <p class="statement">El clic más caro es el que llega a una página <em>que no convence.</em></p>
</section>

<section class="slide light" id="cro">
  <p class="eyebrow">Bloque 3 · Por qué CRO antes que más presupuesto</p>
  <h2>Duplicar la conversión <em>es partir el CPA a la mitad</em></h2>
  <div class="chart" data-chart="cro"></div>
</section>

<section class="slide gray" id="landing">
  <p class="eyebrow">Bloque 3 · La landing que convierte</p>
  <h2>Seis revisiones antes de <em>tocar la oferta</em></h2>
  <div class="grid g3">
    <div class="card"><span class="k">Coincidencia de mensaje</span><p>El titular de la página repite la promesa del anuncio y la búsqueda.</p></div>
    <div class="card"><span class="k">Velocidad en móvil</span><p>Mídela con PageSpeed Insights. Cada segundo extra cuesta conversiones.</p></div>
    <div class="card"><span class="k">Una acción principal</span><p>Un botón, un objetivo. Quita menús y enlaces que distraen.</p></div>
    <div class="card"><span class="k">Formulario corto</span><p>Solo los campos que vas a usar para dar seguimiento.</p></div>
    <div class="card"><span class="k">Prueba y confianza</span><p>Reseñas, logos de clientes, garantías, precios claros.</p></div>
    <div class="card"><span class="k">Experiencia móvil</span><p>La mayoría de los clics llegan desde el celular. Revisa la página ahí, no en tu monitor.</p></div>
  </div>
</section>

<section class="slide light" id="herramientas-cro">
  <p class="eyebrow">Bloque 3 · Cómo encontrar el problema</p>
  <h2>Datos, comportamiento y <em>pruebas</em></h2>
  <div class="grid g3">
    <div class="card"><span class="k">GA4</span><p>Tasa de interacción y eventos clave por landing, dispositivo y fuente. Dónde se cae la gente.</p></div>
    <div class="card"><span class="k">Mapas de calor y grabaciones</span><p>Herramientas como Microsoft Clarity muestran dónde hacen clic y hasta dónde bajan.</p></div>
    <div class="card"><span class="k">Experimentos de Google Ads</span><p>Prueba una landing contra otra cambiando la URL final en un experimento de campaña.</p></div>
  </div>
</section>

<!-- ============ BLOQUE 4 ============ -->
<section class="slide red" id="b4">
  <p class="eyebrow">Bloque 4 · Embudos <span class="time">12:25</span></p>
  <p class="statement">El embudo te dice <em>dónde dejar de perder dinero.</em></p>
</section>

<section class="slide light" id="embudo">
  <p class="eyebrow">Bloque 4 · Embudo de e-commerce</p>
  <h2>Cada paso es <em>un evento de GA4</em></h2>
  <div class="chart" data-chart="embudo"></div>
</section>

<section class="slide gray" id="embudo-leads">
  <p class="eyebrow">Bloque 4 · Embudo de leads</p>
  <h2>En generación de leads, el embudo <em>sigue después del formulario</em></h2>
  <div class="tblwrap"><table class="tbl">
    <tr><th>Paso</th><th>Evento recomendado de GA4</th><th>Dónde ocurre</th></tr>
    <tr><td>Envía el formulario</td><td>generate_lead</td><td>Sitio</td></tr>
    <tr><td>Se califica</td><td>qualify_lead</td><td>CRM</td></tr>
    <tr><td>Se trabaja</td><td>working_lead</td><td>CRM</td></tr>
    <tr><td>Se convierte en cliente</td><td>close_convert_lead</td><td>CRM</td></tr>
  </table></div>
  <p class="lead">Si Google solo ve el formulario, optimiza para formularios, aunque no compren. <b>Mandarle los pasos del CRM cambia a quién le compra los clics.</b></p>
</section>

<section class="slide light" id="taller-embudo">
  <p class="eyebrow">Taller GA4 <span class="time">12:35 · 20 min</span></p>
  <h2>Arma una exploración de embudo <em>y encuentra tu fuga</em></h2>
  <div class="split" style="margin-top:12px">
    <ol class="steps" style="margin-top:0">
      <li><div><b>Explorar → Exploración de embudo</b><span>En tu propiedad o en la cuenta de demostración de Google Analytics.</span></div></li>
      <li><div><b>Define los pasos</b><span>Uno por evento: sesión, vista de producto, carrito, pago, compra (o tu embudo de leads).</span></div></li>
      <li><div><b>Desglosa</b><span>Por categoría de dispositivo y por grupo de canales. ¿Dónde se cae más?</span></div></li>
      <li><div><b>Crea una audiencia</b><span>Con quien se quedó en el paso con más caída. La usamos para remarketing en la sesión 3.</span></div></li>
    </ol>
    <div class="exercise" style="margin-top:0">
      <div class="head"><h3>Tu hallazgo</h3><button class="btn primary" data-timer="20">Iniciar 20 min</button></div>
      <div class="builder" id="hallazgo" data-template="PASO CON MÁS CAÍDA: {paso}
DÓNDE ES PEOR (dispositivo / canal): {donde}
HIPÓTESIS: {hipotesis}
PRUEBA QUE HARÍA: {prueba}
AUDIENCIA PARA REMARKETING: {audiencia}">
        <label>Paso con más caída <input name="paso" data-ph="paso" placeholder="add_to_cart → begin_checkout"></label>
        <label>Dónde es peor <input name="donde" data-ph="dónde" placeholder="móvil, tráfico de Performance Max"></label>
        <label>Hipótesis <input name="hipotesis" data-ph="hipótesis" placeholder="el costo de envío aparece hasta el final"></label>
        <label>Prueba que haría <input name="prueba" data-ph="prueba" placeholder="mostrar envío en la página de producto"></label>
        <label>Audiencia para remarketing <input name="audiencia" data-ph="audiencia" placeholder="agregó al carrito y no compró · 14 días"></label>
        <div class="output" aria-live="polite"></div>
        <div class="row"><button class="btn" type="button" data-copy>Copiar</button></div>
      </div>
    </div>
  </div>
</section>

<section class="slide gray" id="cierre">
  <p class="eyebrow">Cierre <span class="time">12:55</span></p>
  <h2>Tres ideas para llevarse</h2>
  <ol class="steps">
    <li><div><b>Smart Bidding optimiza lo que mides.</b><span>Valores reales, metas desde el historial y cambios graduales.</span></div></li>
    <li><div><b>CPA = CPC ÷ tasa de conversión.</b><span>Antes de tocar la oferta, averigua cuál de los dos se movió.</span></div></li>
    <li><div><b>Convertir mejor es la palanca más barata.</b><span>El embudo de GA4 te dice dónde; la landing y el experimento te dicen cómo.</span></div></li>
  </ol>
</section>

<section class="slide light" id="tarea">
  <p class="eyebrow">Para el viernes 18 de diciembre</p>
  <h2>Tarea</h2>
  <div class="grid g3">
    <div class="card num-card"><span class="k">01</span><h3>Termina tu certificación</h3><p>Certificación de Google Ads de Búsqueda en Skillshop. Trae la captura.</p></div>
    <div class="card num-card"><span class="k">02</span><h3>Acceso a Tag Manager</h3><p>A tu contenedor de GTM o crea uno de prueba. La sesión 3 es de integraciones.</p></div>
    <div class="card num-card"><span class="k">03</span><h3>Tu audiencia</h3><p>La audiencia del taller de embudo, creada en GA4 y compartida con Google Ads.</p></div>
  </div>
</section>

<section class="slide red" id="gracias">
  <div class="logos"><img class="edem" src="/edem/img/edem-logo.png" alt="EDEM"><span class="sep"></span><img class="mini" src="/edem/img/minimalist-logo-white.webp" alt="Minimalist" style="filter:none"></div>
  <h1>Nos vemos el <span class="grad">18 de diciembre.</span></h1>
  <p class="lead">Todo el material del programa vive aquí: <a href="/edem/google-ads/">alexisoubran.com/edem/google-ads</a></p>
</section>
'''


import os as _os, sys as _sys
_sys.path.insert(0, _os.path.dirname(_os.path.abspath(__file__)))
import compose as _compose
BODY = _compose.S2
