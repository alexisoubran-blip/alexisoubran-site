def build(head, bar, cover, foot, code, write):
    h = head('Sesión 1 · Estructura, oferta, audiencias y anuncios · Programa Directivo Google Ads & Analytics | EDEM × Minimalist',
             'Sesión 1 del Programa Directivo Dominio estratégico en Google Ads & Analytics de EDEM: estructura de campañas, estrategias de oferta y presupuesto, segmentación de audiencias, anuncios dinámicos y recursos. Imparte Alexis Soubran (Minimalist, Google Premier Partner).')
    h += bar('Sesión 1 · Medición: la base')
    h += '<main>\n' + cover(1, 'Viernes 4 dic 2026 · 9:00 – 13:00',
        'Una cuenta que la <em>IA de Google</em> puede hacer crecer.',
        'Antes de la primera campaña: un sitio que convierte, Tag Manager, GA4 y la conversión de lead calificado. La base sobre la que se construye todo lo demás.',
        ['Sitio con IA', 'GitHub + Vercel', 'Tag Manager', 'GA4', 'Lead calificado', 'Atribución'])
    h += BODY + '</main>\n'
    h += foot()
    write('sesion-1/index.html', h)

BODY = r'''
<section class="slide gray" id="programa">
  <p class="eyebrow">El programa · 3 sesiones · 12 horas</p>
  <h2>Dominio estratégico en <em>Google Ads &amp; Analytics</em></h2>
  <div class="chart" data-chart="programa"></div>
  <div class="grid g4">
    <div class="card"><span class="k">Objetivo 1</span><p>Dominar las herramientas y funciones clave de Google Ads y Analytics.</p></div>
    <div class="card"><span class="k">Objetivo 2</span><p>Desarrollar estrategias publicitarias efectivas y optimizar campañas.</p></div>
    <div class="card"><span class="k">Objetivo 3</span><p>Interpretar y usar datos analíticos para tomar decisiones informadas.</p></div>
    <div class="card"><span class="k">Objetivo 4</span><p>Impulsar el crecimiento y la visibilidad de las marcas en el entorno digital.</p></div>
  </div>
</section>

<section class="slide light" id="agenda">
  <p class="eyebrow">Agenda de hoy</p>
  <h2>9:00 a 13:00</h2>
  <table class="agenda">
    <tr><td>9:00 – 9:20</td><td>Bienvenida, el programa y cómo trabaja un Google Premier Partner</td></tr>
    <tr><td>9:20 – 10:15</td><td><b>Bloque 1 ·</b> Estructura de campañas: anuncios, grupos y palabras clave</td></tr>
    <tr><td>10:15 – 10:45</td><td><b>Taller 1 ·</b> Diseña la estructura de tu cuenta <span class="tag live">taller</span></td></tr>
    <tr class="brk"><td>10:45 – 11:00</td><td>Break</td></tr>
    <tr><td>11:00 – 11:45</td><td><b>Bloque 2 ·</b> Estrategias de oferta y presupuesto <span class="tag live">calculadora</span></td></tr>
    <tr><td>11:45 – 12:15</td><td><b>Bloque 3 ·</b> Segmentación de audiencia</td></tr>
    <tr><td>12:15 – 12:50</td><td><b>Bloque 4 ·</b> Anuncios dinámicos y recursos <span class="tag live">taller RSA</span></td></tr>
    <tr><td>12:50 – 13:00</td><td>Cierre y tarea</td></tr>
  </table>
</section>

<section class="slide gray" id="partners">
  <p class="eyebrow">Por qué importa quién te enseña</p>
  <h2>Aprendes con un <em>Google Premier Partner</em></h2>
  <div class="grid g3">
    <div class="card"><span class="k">Google Partner</span><h3>Agencias certificadas</h3><p>Google reconoce a las agencias que cumplen requisitos de desempeño de sus clientes, inversión administrada y certificación de su equipo.</p></div>
    <div class="card hl"><img src="/edem/img/google-premier-partner-2026.png" alt="Google Partner Premier 2026" style="width:110px;border-radius:8px"><span class="k">Premier Partner</span><h3>El nivel más alto</h3><p>Según Google, se otorga cada año al 3% superior de las empresas participantes del programa en cada país. Minimalist tiene esta insignia.</p></div>
    <div class="card"><span class="k">Lo que significa para ti</span><h3>Práctica, no teoría</h3><p>Todo lo que verán aquí lo aplicamos todos los días en cuentas reales de marcas en México y LATAM.</p></div>
  </div>
  <p class="note">Preséntate y presenta a Minimalist en 2 minutos (Marlon da la sesión 2): Premier Partner de Google, Meta Business Partner y TikTok Marketing Partner. Pide a cada participante su rol y si hoy administra una cuenta de Google Ads.</p>
</section>

<section class="slide light" id="como">
  <p class="eyebrow">Cómo vamos a trabajar</p>
  <h2>Tres reglas para las 12 horas</h2>
  <div class="grid g3">
    <div class="card num-card"><span class="k">01</span><h3>Con una cuenta real</h3><p>La de tu empresa o la cuenta de demostración de Google Ads. Si no tienes acceso, trabajas en el taller con un caso.</p></div>
    <div class="card num-card"><span class="k">02</span><h3>Con datos, no con opiniones</h3><p>Cada decisión se defiende con una métrica, un dato de GA4 o una prueba.</p></div>
    <div class="card num-card"><span class="k">03</span><h3>Con criterio sobre la IA</h3><p>Google automatiza cada vez más. Nuestro trabajo es darle buenas señales y saber cuándo no aceptar una recomendación.</p></div>
  </div>
</section>

<!-- ============ BLOQUE 1 ============ -->
<section class="slide red" id="b1">
  <p class="eyebrow">Bloque 1 · Estructura de campañas <span class="time">9:20</span></p>
  <p class="statement">Una cuenta bien estructurada es una cuenta de la que <em>la IA puede aprender.</em></p>
  <p class="note">Pregunta de arranque: "¿Cuántas campañas tiene su cuenta? ¿Por qué existe cada una?". Si nadie puede justificar la mitad, ese es el punto de la sesión.</p>
</section>

<section class="slide light" id="tipos">
  <p class="eyebrow">Bloque 1 · Tipos de campaña</p>
  <h2>Cada tipo de campaña tiene un <em>trabajo distinto</em></h2>
  <div class="tblwrap"><table class="tbl">
    <tr><th>Tipo</th><th>Dónde aparece</th><th>Úsala para</th></tr>
    <tr><td>Búsqueda</td><td>Resultados de Google y socios de búsqueda</td><td>Capturar demanda que ya existe: alguien está buscando lo que vendes</td></tr>
    <tr><td>Performance Max</td><td>Todo el inventario de Google desde una campaña</td><td>Escalar conversiones con objetivos claros, buenos recursos y, en e-commerce, un buen feed</td></tr>
    <tr><td>Demand Gen</td><td>YouTube, Discover, Gmail</td><td>Crear demanda con video e imagen y llevarla a conversión</td></tr>
    <tr><td>Shopping</td><td>Pestaña y resultados de Shopping</td><td>E-commerce con catálogo en Merchant Center</td></tr>
    <tr><td>Video</td><td>YouTube</td><td>Alcance, frecuencia y consideración de marca</td></tr>
    <tr><td>Display</td><td>Sitios y apps de la Red de Display</td><td>Alcance amplio y remarketing de bajo costo</td></tr>
    <tr><td>App</td><td>Búsqueda, Play, YouTube, Display</td><td>Instalaciones y acciones dentro de una app</td></tr>
  </table></div>
</section>

<section class="slide gray" id="estructura">
  <p class="eyebrow">Bloque 1 · Anatomía de una cuenta</p>
  <h2>Cuenta → campañas → grupos → <em>palabras clave y anuncios</em></h2>
  <div class="chart" data-chart="estructura"></div>
</section>

<section class="slide light" id="reglas-estructura">
  <p class="eyebrow">Bloque 1 · Reglas de estructura</p>
  <h2>Menos campañas, <em>más datos por campaña</em></h2>
  <div class="grid g3">
    <div class="card"><span class="k">Consolida</span><p>Smart Bidding aprende con volumen. Diez campañas con 5 conversiones cada una aprenden peor que dos con 25.</p></div>
    <div class="card"><span class="k">Separa la marca</span><p>Las búsquedas de tu marca convierten distinto y cuestan distinto. Van en su propia campaña y presupuesto.</p></div>
    <div class="card"><span class="k">Agrupa por intención</span><p>Un grupo de anuncios = un tema de búsqueda = una landing. Si la landing cambia, cambia el grupo.</p></div>
    <div class="card"><span class="k">Divide solo con razón</span><p>Nueva campaña únicamente si necesita otro presupuesto, otra estrategia de oferta, otro país u otro idioma.</p></div>
    <div class="card"><span class="k">Nombra con sistema</span><p><b>PAÍS_TIPO_OBJETIVO_TEMA</b>, por ejemplo MX_SEARCH_LEADS_Seguros-auto. Se filtra y reporta en segundos.</p></div>
    <div class="card hl"><span class="k">La prueba</span><p>Si no puedes explicar en una frase por qué existe una campaña, probablemente debería ser un grupo de anuncios.</p></div>
  </div>
</section>

<section class="slide gray" id="concordancias">
  <p class="eyebrow">Bloque 1 · Palabras clave</p>
  <h2>Concordancias: <em>control contra alcance</em></h2>
  <div class="chart" data-chart="match"></div>
  <div class="tblwrap"><table class="tbl">
    <tr><th>Tipo</th><th>Cómo se escribe</th><th>Ejemplo: seguro de auto</th></tr>
    <tr><td>Exacta</td><td>[seguro de auto]</td><td>"seguro auto", "seguros para auto": mismo significado</td></tr>
    <tr><td>Frase</td><td>"seguro de auto"</td><td>"cotizar seguro de auto barato": incluye el significado</td></tr>
    <tr><td>Amplia</td><td>seguro de auto</td><td>"cuánto cuesta asegurar mi coche": búsquedas relacionadas</td></tr>
  </table></div>
</section>

<section class="slide light" id="negativas">
  <p class="eyebrow">Bloque 1 · Lo que no quieres pagar</p>
  <h2>Términos de búsqueda y <em>palabras clave negativas</em></h2>
  <div class="split" style="margin-top:28px">
    <ol class="steps" style="margin-top:0">
      <li><div><b>Revisa el informe de términos de búsqueda</b><span>Cada semana al inicio, cada mes cuando la cuenta madura. Es lo que la gente realmente escribió.</span></div></li>
      <li><div><b>Agrega negativas</b><span>"gratis", "empleo", "curso", "pdf", competidores que no quieres… según el negocio.</span></div></li>
      <li><div><b>Usa listas compartidas</b><span>Una lista de negativas de marca y otra de exclusiones generales, aplicadas a varias campañas.</span></div></li>
      <li><div><b>Convierte ganadores en palabras clave</b><span>Los términos que convierten bien se agregan como exacta o frase en su grupo correcto.</span></div></li>
    </ol>
    <div class="card hl"><span class="k">Ojo</span><h3>Las negativas no funcionan como las positivas</h3><p>Una negativa no incluye sinónimos ni variantes cercanas: si excluyes "gratis", agrega también "gratuito" y "sin costo".</p></div>
  </div>
</section>

<section class="slide gray" id="ai-max">
  <p class="eyebrow">Bloque 1 · Lo nuevo en Búsqueda</p>
  <h2><em>AI Max</em> para campañas de Búsqueda</h2>
  <p class="lead">No es un tipo de campaña nuevo: es una capa de optimización dentro de tu campaña de Búsqueda. En campañas nuevas viene <b>activada de forma predeterminada</b>.</p>
  <div class="grid g3">
    <div class="card"><span class="k">Coincidencia de términos</span><p>Encuentra búsquedas relevantes más allá de tus palabras clave, usando tus landings y tus recursos como señal.</p></div>
    <div class="card"><span class="k">Personalización de texto</span><p>Genera titulares y descripciones a partir de tu sitio y tus anuncios para cada búsqueda.</p></div>
    <div class="card"><span class="k">Expansión de URL final</span><p>Manda a la persona a la página de tu sitio que mejor responde a su búsqueda.</p></div>
  </div>
  <div class="grid g2">
    <div class="card"><span class="k">Tus controles</span><p>Inclusión y exclusión de marcas, exclusión de URLs, lineamientos de texto, ubicaciones a nivel grupo y el informe de términos de búsqueda con las landings que eligió.</p></div>
    <div class="card"><span class="k">Cómo probarlo</span><p>Con un experimento de AI Max contra tu campaña actual, Smart Bidding y conversiones bien medidas. Sin eso, es alcance sin rumbo.</p></div>
  </div>
  <p class="note">Contexto: Google anunció que las campañas de anuncios dinámicos de búsqueda (DSA) se actualizan automáticamente a AI Max a partir de febrero de 2027. Lo retomamos en el bloque 4.</p>
</section>

<section class="slide light" id="taller-1">
  <p class="eyebrow">Taller 1 <span class="time">10:15 · 30 min</span></p>
  <h2>Diseña la estructura de <em>tu cuenta</em></h2>
  <div class="exercise">
    <div class="head"><h3>Con tu negocio (o uno de ejemplo). Al final, 3 personas la presentan en 2 minutos.</h3><button class="btn primary" data-timer="30">Iniciar 30 min</button></div>
    <div class="builder" id="estructura-builder" data-template="NEGOCIO: {negocio}
OBJETIVO Y CONVERSIÓN PRINCIPAL: {objetivo}

CAMPAÑA 1: {c1}
CAMPAÑA 2: {c2}
CAMPAÑA 3: {c3}

GRUPOS DE ANUNCIOS (campaña 2): {grupos}
PALABRAS CLAVE DE UN GRUPO: {kw}
NEGATIVAS INICIALES: {neg}
LANDING DE ESE GRUPO: {landing}
CONVENCIÓN DE NOMBRES: {naming}">
      <div class="grid g2" style="margin-top:0">
        <label>Negocio <input name="negocio" data-ph="negocio" placeholder="aseguradora de autos, e-commerce de muebles…"></label>
        <label>Objetivo y conversión principal <input name="objetivo" data-ph="objetivo" placeholder="leads: formulario de cotización enviado"></label>
        <label>Campaña 1 <input name="c1" data-ph="campaña 1" placeholder="MX_SEARCH_LEADS_Marca"></label>
        <label>Campaña 2 <input name="c2" data-ph="campaña 2" placeholder="MX_SEARCH_LEADS_Categoría (AI Max)"></label>
        <label>Campaña 3 <input name="c3" data-ph="campaña 3" placeholder="MX_PMAX_LEADS o Demand Gen"></label>
        <label>Grupos de anuncios de la campaña 2 <input name="grupos" data-ph="grupos" placeholder="seguro auto · seguro moto · seguro flotilla"></label>
        <label>Palabras clave de un grupo <textarea name="kw" data-ph="palabras clave" placeholder="[seguro de auto], &quot;cotizar seguro de auto&quot;…"></textarea></label>
        <label>Negativas iniciales <textarea name="neg" data-ph="negativas" placeholder="gratis, empleo, curso, pdf…"></textarea></label>
        <label>Landing de ese grupo <input name="landing" data-ph="landing" placeholder="https://…/seguro-auto"></label>
        <label>Convención de nombres <input name="naming" data-ph="convención" placeholder="PAÍS_TIPO_OBJETIVO_TEMA"></label>
      </div>
      <div class="output" aria-live="polite"></div>
      <div class="row"><button class="btn" type="button" data-copy>Copiar</button><span class="small">Se guarda en tu navegador.</span></div>
    </div>
  </div>
</section>

<section class="slide red" id="break">
  <p class="eyebrow">Break <span class="time">10:45 – 11:00</span></p>
  <p class="statement">15 minutos. Regresamos a hablar de <em>dinero.</em></p>
  <div class="row" style="margin-top:28px"><button class="btn primary" data-timer="15">Iniciar 15 min</button></div>
</section>

<!-- ============ BLOQUE 2 ============ -->
<section class="slide red" id="b2">
  <p class="eyebrow">Bloque 2 · Oferta y presupuesto <span class="time">11:00</span></p>
  <p class="statement">No compras clics. Compras la <em>probabilidad de una venta.</em></p>
</section>

<section class="slide light" id="adrank">
  <p class="eyebrow">Bloque 2 · La subasta</p>
  <h2>Cada búsqueda es una <em>subasta</em></h2>
  <div class="chart" data-chart="adrank"></div>
</section>

<section class="slide gray" id="calidad">
  <p class="eyebrow">Bloque 2 · Nivel de calidad</p>
  <h2>El diagnóstico del 1 al 10 y <em>qué hacer con él</em></h2>
  <div class="grid g3">
    <div class="card"><span class="k">CTR esperado</span><p>Qué tan probable es que hagan clic. Se mejora con titulares que repiten la búsqueda y una oferta clara.</p></div>
    <div class="card"><span class="k">Relevancia del anuncio</span><p>Qué tanto coincide el anuncio con la intención. Se mejora con grupos más temáticos.</p></div>
    <div class="card"><span class="k">Experiencia en la landing</span><p>Qué tan útil y rápida es la página. Se mejora con contenido que responde y velocidad en móvil.</p></div>
  </div>
  <p class="lead">El nivel de calidad es <b>una herramienta de diagnóstico a nivel palabra clave</b>, no algo que entra directo a la subasta. Úsalo para encontrar cuál de los tres componentes está "por debajo del promedio".</p>
</section>

<section class="slide light" id="estrategias">
  <p class="eyebrow">Bloque 2 · Estrategias de oferta</p>
  <h2>Qué le pides a Google que <em>optimice</em></h2>
  <div class="tblwrap"><table class="tbl">
    <tr><th>Estrategia</th><th>Optimiza</th><th>Cuándo</th></tr>
    <tr><td>Maximizar clics / CPC manual</td><td>Tráfico</td><td>Sin medición de conversiones o en pruebas muy controladas</td></tr>
    <tr><td>Porcentaje de impresiones objetivo</td><td>Visibilidad</td><td>Marca y posiciones defensivas</td></tr>
    <tr><td>Maximizar conversiones</td><td>Número de conversiones con tu presupuesto</td><td>Ya mides conversiones y quieres volumen</td></tr>
    <tr><td>+ CPA objetivo</td><td>Conversiones a un costo promedio</td><td>Volumen estable y un CPA que el negocio aguanta</td></tr>
    <tr><td>Maximizar valor de conversión</td><td>Valor (ventas, valor de lead)</td><td>Ya envías valores reales de conversión</td></tr>
    <tr><td>+ ROAS objetivo</td><td>Valor por cada peso invertido</td><td>E-commerce o leads con valor, con historial estable</td></tr>
  </table></div>
  <p class="small" style="margin-top:14px">Smart Bidding Exploration permite metas de ROAS flexibles para capturar búsquedas nuevas que convierten.</p>
</section>

<section class="slide gray" id="escalera">
  <p class="eyebrow">Bloque 2 · Madurez de datos</p>
  <h2>La oferta correcta depende de <em>qué tan buenos son tus datos</em></h2>
  <div class="chart" data-chart="pujas"></div>
  <p class="note">Recalca: cambiar de estrategia reinicia el aprendizaje. Cambios de meta graduales (10–20%) y con días de por medio.</p>
</section>

<section class="slide light" id="presupuesto">
  <p class="eyebrow">Bloque 2 · Presupuesto</p>
  <h2>Cómo gasta Google <em>tu presupuesto diario</em></h2>
  <div class="chart" data-chart="presupuesto"></div>
  <div class="grid g3">
    <div class="card"><span class="k">Promedio diario</span><p>Es un promedio: en días con más oportunidad puede gastar hasta 2 veces; en el mes no pasa de 30.4 veces.</p></div>
    <div class="card"><span class="k">Presupuesto total</span><p>Para un periodo definido (una promoción, un lanzamiento) puedes fijar un presupuesto total de campaña.</p></div>
    <div class="card"><span class="k">Limitada por presupuesto</span><p>Si Smart Bidding está limitada, súbele presupuesto o relaja la meta; no hagas las dos cosas a la vez.</p></div>
  </div>
</section>

<section class="slide dark" id="calculadora">
  <p class="eyebrow">Bloque 2 · Calculadora <span class="time">en vivo</span></p>
  <h2>¿Cuánto presupuesto necesito <em>y me conviene?</em></h2>
  <div class="calc2" id="calc-presupuesto">
    <div class="exercise builder" style="margin-top:0">
      <div class="grid g2" style="margin-top:0">
        <label>Ticket promedio (MXN) <input type="number" name="ticket" value="3500" min="0" step="any"></label>
        <label>Margen bruto % <input type="number" name="margen" value="40" min="0" max="100" step="any"></label>
        <label>Tasa de conversión de la landing % <input type="number" name="cr" value="3" min="0" step="any"></label>
        <label>CPC estimado (MXN) <input type="number" name="cpc" value="18" min="0" step="any"></label>
        <label>Meta de conversiones al mes <input type="number" name="meta" value="120" min="0" step="any"></label>
      </div>
      <p class="small" style="margin-top:12px">Cifras de ejemplo. Saca el CPC del Planificador de palabras clave y la tasa de conversión de GA4.</p>
    </div>
    <div class="kpis">
      <div class="kpi main"><span>Presupuesto diario promedio</span><strong data-out="diario">—</strong></div>
      <div class="kpi"><span>Presupuesto mensual · clics necesarios</span><strong><span data-out="mensual">—</span></strong><small><span data-out="clics">—</span> clics</small></div>
      <div class="kpi"><span>CPA esperado (CPC ÷ tasa de conversión)</span><strong data-out="cpa">—</strong></div>
      <div class="kpi"><span>CPA máximo rentable (ticket × margen) · ROAS de equilibrio</span><strong data-out="cpamax">—</strong><small>ROAS de equilibrio: <span data-out="roaseq">—</span></small></div>
      <div class="kpi"><span>Veredicto</span><small style="font-size:15px;color:#202124" data-out="veredicto">—</small></div>
    </div>
  </div>
  <p class="note">Haz la demo bajando la tasa de conversión de 3% a 1.5%: el CPA esperado se duplica. Es el puente a la sesión 2 (optimización de conversiones).</p>
</section>

<!-- ============ BLOQUE 3 ============ -->
<section class="slide red" id="b3">
  <p class="eyebrow">Bloque 3 · Audiencias <span class="time">11:45</span></p>
  <p class="statement">La palabra clave dice <em>qué</em> quieren. La audiencia dice <em>quiénes</em> son.</p>
</section>

<section class="slide light" id="tipos-audiencia">
  <p class="eyebrow">Bloque 3 · Segmentos de audiencia</p>
  <h2>De la intención más fría a <em>tus propios datos</em></h2>
  <div class="chart" data-chart="audiencias"></div>
</section>

<section class="slide gray" id="observacion">
  <p class="eyebrow">Bloque 3 · Cómo usarlas</p>
  <h2>Segmentar, observar o <em>dar una señal</em></h2>
  <div class="grid g2">
    <div class="card"><span class="k">Observación</span><p>En Búsqueda: no limita el alcance, solo te deja ver cómo rinde cada audiencia. El punto de partida recomendado.</p></div>
    <div class="card"><span class="k">Segmentación</span><p>Solo muestra anuncios a esa audiencia. Útil para remarketing en Display o campañas de clientes.</p></div>
    <div class="card"><span class="k">Señales de audiencia</span><p>En Performance Max y Demand Gen: le dices a la IA por dónde empezar a buscar. Tus datos y Customer Match son las mejores señales.</p></div>
    <div class="card"><span class="k">Exclusiones</span><p>Clientes actuales en campañas de adquisición, empleados, o quien ya convirtió en los últimos días.</p></div>
  </div>
  <div class="grid g3">
    <div class="card"><span class="k">Customer Match</span><p>Sube correos y teléfonos de tus clientes (con consentimiento) para encontrarlos o excluirlos.</p></div>
    <div class="card"><span class="k">Ubicación</span><p>Revisa la opción "Presencia" contra "Presencia o interés". Para negocios locales, normalmente quieres solo presencia.</p></div>
    <div class="card"><span class="k">Demografía</span><p>Edad, género, ingresos del hogar (donde aplique): primero observa, luego ajusta.</p></div>
  </div>
</section>

<!-- ============ BLOQUE 4 ============ -->
<section class="slide red" id="b4">
  <p class="eyebrow">Bloque 4 · Anuncios dinámicos y recursos <span class="time">12:15</span></p>
  <p class="statement">Tu anuncio es un set de piezas. <em>Google lo arma</em> para cada búsqueda.</p>
</section>

<section class="slide light" id="rsa-reglas">
  <p class="eyebrow">Bloque 4 · Anuncios de búsqueda responsivos (RSA)</p>
  <h2>Hasta 15 titulares y 4 descripciones: <em>que sean distintos</em></h2>
  <div class="grid g4">
    <div class="card"><span class="k">Titulares · 30</span><p>Palabra clave, beneficio, prueba, oferta, llamado a la acción, marca. Cada uno debe funcionar solo.</p></div>
    <div class="card"><span class="k">Descripciones · 90</span><p>Explican y desactivan objeciones: precio, tiempo, garantía, envío.</p></div>
    <div class="card"><span class="k">Fijar con cuidado</span><p>Fijar (pin) titulares reduce combinaciones. Solo para avisos legales o la marca.</p></div>
    <div class="card"><span class="k">Calidad del anuncio</span><p>"Excelente" no garantiza ventas, pero "Deficiente" casi siempre cuesta impresiones.</p></div>
  </div>
</section>

<section class="slide gray" id="recursos">
  <p class="eyebrow">Bloque 4 · Recursos (antes "extensiones")</p>
  <h2>Más espacio, más información, <em>más clics</em></h2>
  <div class="tblwrap"><table class="tbl">
    <tr><th>Recurso</th><th>Qué agrega</th><th>Mínimo recomendable</th></tr>
    <tr><td>Vínculos a sitios</td><td>Accesos a páginas clave</td><td>4 o más, con descripción</td></tr>
    <tr><td>Textos destacados</td><td>Beneficios cortos: "Envío gratis", "Sin anticipo"</td><td>4 o más</td></tr>
    <tr><td>Fragmentos estructurados</td><td>Listas: servicios, modelos, destinos</td><td>1 encabezado con 3+ valores</td></tr>
    <tr><td>Imagen y logotipo + nombre de la empresa</td><td>Presencia visual en móvil</td><td>Imágenes cuadradas y horizontales</td></tr>
    <tr><td>Llamada y ubicación</td><td>Teléfono y dirección / Perfil de Negocio</td><td>Si atiendes por teléfono o en tienda</td></tr>
    <tr><td>Precio, promoción, formulario de clientes potenciales</td><td>Oferta concreta o lead sin salir de Google</td><td>Según el objetivo</td></tr>
  </table></div>
</section>

<section class="slide light" id="dinamicos">
  <p class="eyebrow">Bloque 4 · Anuncios dinámicos de búsqueda</p>
  <h2>De DSA a <em>AI Max</em></h2>
  <div class="split" style="margin-top:28px">
    <div class="card"><span class="k">DSA · cómo funcionaban</span><p>Google leía tu sitio, elegía la búsqueda y generaba el titular y la landing. Ideal para catálogos grandes o para descubrir términos.</p></div>
    <div class="card hl"><span class="k">AI Max · lo que sigue</span><p>Combina la información de tus landings con tus recursos y la intención de la búsqueda. Google anunció que las campañas DSA se actualizarán automáticamente a AI Max a partir de febrero de 2027.</p></div>
  </div>
  <ol class="steps">
    <li><div><b>Hoy</b><span>Identifica qué campañas DSA tienes y cuánto valor generan.</span></div></li>
    <li><div><b>Prueba</b><span>Actualiza una por tu cuenta, con experimento, antes de la migración automática.</span></div></li>
    <li><div><b>Controla</b><span>Exclusiones de URL, de marca y lineamientos de texto desde el día uno.</span></div></li>
  </ol>
</section>

<section class="slide gray" id="taller-rsa">
  <p class="eyebrow">Taller 2 <span class="time">12:30 · 15 min</span></p>
  <h2>Escribe tu <em>anuncio responsivo</em></h2>
  <div class="exercise" id="rsa">
    <div class="head"><h3>Cinco titulares distintos, dos descripciones. Mira cómo se combinan.</h3><button class="btn primary" data-timer="15">Iniciar 15 min</button></div>
    <div class="split" style="margin-top:0">
      <div class="builder" style="margin-top:0">
        <label>Titular 1 · palabra clave <input data-h data-max="30" name="h1" placeholder="Seguro de Auto en Minutos"><span class="counter">0/30</span></label>
        <label>Titular 2 · beneficio <input data-h data-max="30" name="h2" placeholder="Cotiza Gratis y Sin Llamadas"><span class="counter">0/30</span></label>
        <label>Titular 3 · prueba <input data-h data-max="30" name="h3" placeholder="+20 Aseguradoras Comparadas"><span class="counter">0/30</span></label>
        <label>Titular 4 · oferta <input data-h data-max="30" name="h4" placeholder="Hasta 12 Meses Sin Intereses"><span class="counter">0/30</span></label>
        <label>Titular 5 · llamado a la acción <input data-h data-max="30" name="h5" placeholder="Compara y Contrata Hoy"><span class="counter">0/30</span></label>
        <label>Descripción 1 <input data-d data-max="90" name="d1" placeholder="Compara precios de más de 20 aseguradoras y contrata en línea en menos de 10 minutos."><span class="counter">0/90</span></label>
        <label>Descripción 2 <input data-d data-max="90" name="d2" placeholder="Asesoría sin costo, póliza digital al instante y atención 24/7 en caso de siniestro."><span class="counter">0/90</span></label>
        <div class="grid g3" style="margin-top:0">
          <label>Dominio <input name="dominio" placeholder="tusitio.com"></label>
          <label>Ruta 1 <input data-p data-max="15" name="p1" placeholder="seguros"><span class="counter">0/15</span></label>
          <label>Ruta 2 <input data-p data-max="15" name="p2" placeholder="auto"><span class="counter">0/15</span></label>
        </div>
      </div>
      <div>
        <p class="small" style="margin:0 0 6px">Vista previa ilustrativa</p>
        <div class="adprev"><div class="sp">Patrocinado</div><div class="url"></div><div class="h"></div><div class="d"></div></div>
        <div class="row"><button class="btn" type="button" data-next>Otra combinación</button></div>
        <p class="small" style="margin-top:14px">Si una combinación no tiene sentido leída en voz alta, uno de tus titulares depende de otro: reescríbelo para que funcione solo.</p>
      </div>
    </div>
  </div>
</section>

<section class="slide light" id="checklist">
  <p class="eyebrow">Antes de lanzar</p>
  <h2>Checklist de lanzamiento de un <em>Premier Partner</em></h2>
  <div class="grid g2">
    <div class="card"><span class="k">Medición</span><ul><li>Conversión principal definida y probada</li><li>Etiquetado automático activado</li><li>GA4 vinculado a Google Ads</li><li>Conversiones mejoradas activas</li></ul></div>
    <div class="card"><span class="k">Segmentación</span><ul><li>Ubicación con la opción correcta (presencia)</li><li>Idioma y horario revisados</li><li>Listas de negativas aplicadas</li><li>Audiencias en observación</li></ul></div>
    <div class="card"><span class="k">Anuncios</span><ul><li>Un RSA con calidad "Buena" o mejor por grupo</li><li>4+ vínculos, 4+ textos destacados, imágenes</li><li>Landings rápidas en móvil</li></ul></div>
    <div class="card"><span class="k">Oferta y presupuesto</span><ul><li>Estrategia acorde a la madurez de datos</li><li>Presupuesto que permita varios clics al día por grupo</li><li>Marca separada de genéricos</li></ul></div>
  </div>
</section>


<!-- ============ SOP · LO QUE HICIMOS EN CLASE ============ -->
<section class="slide red" id="sop">
  <p class="eyebrow">Paso a paso de la sesión del 4 de diciembre</p>
  <p class="statement">Antes de la primera campaña, <em>el setup.</em> Si esto no está, la inversión se pierde.</p>
  <p class="note">Esta sección es el SOP de lo que hicimos en vivo con el sitio de un participante. Repásenla con la grabación.</p>
</section>

<section class="slide light" id="sop-mapa">
  <p class="eyebrow">SOP · El orden correcto</p>
  <h2>Cinco piezas que se conectan <em>en este orden</em></h2>
  <div class="flow" style="--n:5">
    <div><span class="k">01</span><h3>Cuenta de Google Ads</h3><p>ads.google.com → Comenzar ahora → datos de la empresa y facturación.</p></div>
    <div><span class="k">02</span><h3>Sitio web</h3><p>GitHub guarda los archivos, Vercel los publica. La IA lo construye.</p></div>
    <div><span class="k">03</span><h3>Tag Manager</h3><p>El "chismoso": avisa cada clic, scroll y formulario a las plataformas.</p></div>
    <div><span class="k">04</span><h3>Google Analytics 4</h3><p>Guarda y te muestra lo que pasa en el sitio.</p></div>
    <div><span class="k">05</span><h3>Conversión en Google Ads</h3><p>El lead calificado como objetivo de las campañas.</p></div>
  </div>
  <p class="lead">Tag Manager <b>no guarda nada</b>: solo envía. Quien almacena es GA4, Google Ads, Meta, TikTok…</p>
</section>

<section class="slide gray" id="sop-sitio">
  <p class="eyebrow">SOP · Paso 2 · Un sitio en una hora</p>
  <h2>GitHub + Vercel + IA <em>(gratis)</em></h2>
  <div class="split" style="margin-top:20px">
    <ol class="steps" style="margin-top:0">
      <li><div><b>GitHub: nuevo repositorio</b><span>Ponlo en <b>privado</b>. Es tu folder en internet.</span></div></li>
      <li><div><b>Conecta GitHub y Vercel a tu IA</b><span>En Claude: conectores oficiales (verificados) de GitHub y Vercel.</span></div></li>
      <li><div><b>Dale contexto, no un prompt eterno</b><span>Tu LinkedIn en captura completa (extensión GoFullPage), tu foto y una referencia visual de Pinterest.</span></div></li>
      <li><div><b>Vercel: importar el repositorio</b><span>Framework "Other" y Deploy. Activa la verificación en dos pasos en todo.</span></div></li>
      <li><div><b>Itera hablando</b><span>"Agrega un formulario", "optimiza para conversión con CTAs".</span></div></li>
    </ol>
    <div class="grid" style="margin-top:0">
      <div class="card"><span class="k">Esfuerzo de la IA</span><p>Alto la primera vez, para que planee bien. Bajo para cambios pequeños: misma calidad, más rápido y más barato.</p></div>
      <div class="card"><span class="k">¿Y Lovable?</span><p>Para apps con usuarios y base de datos (Supabase). Para sitios: GitHub + Vercel.</p></div>
      <div class="card"><span class="k">¿Y WordPress?</span><p>Tag Manager se instala con un plugin. Para B2B conviene migrar a algo más ligero (Framer o GitHub + Vercel).</p></div>
    </div>
  </div>
</section>

<section class="slide light" id="sop-gtm">
  <p class="eyebrow">SOP · Paso 3 · Tag Manager</p>
  <h2>Variables, activadores y etiquetas</h2>
  <div class="grid g3">
    <div class="card"><span class="k">Variables</span><h3>Lo que describe cada acción</h3><p>Como tu estatura o tu idioma te describen a ti. Habilita al menos las de <b>clics, formularios y desplazamiento</b> (Variables → Configurar).</p></div>
    <div class="card"><span class="k">Activadores</span><h3>Cuándo pasa algo</h3><p>"Clic en todos los elementos", "envío de formulario", "lead_calificado".</p></div>
    <div class="card"><span class="k">Etiquetas</span><h3>A quién se lo cuenta</h3><p>GA4, Google Ads, Meta… Cada etiqueta se dispara con un activador.</p></div>
  </div>
  <ol class="steps">
    <li><div><b>Crear cuenta y contenedor Web</b><span>tagmanager.google.com · nombre, país, URL.</span></div></li>
    <li><div><b>Instalar el código</b><span>Con CMS: plugin. Sin CMS: pídele a la IA que pegue los dos fragmentos (head y body) del ID GTM-XXXX.</span></div></li>
    <li><div><b>Vista previa (Tag Assistant)</b><span>Navega tu sitio y mira qué se dispara antes de publicar.</span></div></li>
    <li><div><b>Enviar y publicar</b><span>Sin publicar, nada de esto existe para las plataformas.</span></div></li>
  </ol>
</section>

<section class="slide gray" id="sop-form">
  <p class="eyebrow">SOP · El formulario que califica</p>
  <h2>Un formulario es una herramienta de <em>perfilamiento</em></h2>
  <div class="grid g2">
    <div class="card"><span class="k">Paso a paso (priming)</span><p>Primero lo fácil (qué necesitas), luego lo que califica (tamaño, urgencia, volumen) y al final el contacto. Íconos, progreso y selección visual.</p></div>
    <div class="card"><span class="k">Campos que califican</span><p>En logística: industria, contenedores al año, aduanas, recurrencia. Define qué es un buen cliente para tu negocio.</p></div>
    <div class="card"><span class="k">Dos eventos</span><p><b>lead_calificado</b> y <b>lead_no_calificado</b>. Google debe aprender la diferencia.</p></div>
    <div class="card hl"><span class="k">Caso real</span><p>Un cliente B2B de servicios financieros agregó RFC al formulario: bajó el volumen, subió la calidad y ventas recibía leads ya perfilados.</p></div>
  </div>
  <p class="small" style="margin-top:14px">Más campos = menos respuestas. Se prueba con dos versiones y gana la que trae más clientes, no más formularios.</p>
</section>

<section class="slide light" id="sop-ga4">
  <p class="eyebrow">SOP · Pasos 4 y contenedor con IA</p>
  <h2>GA4 y el contenedor que antes <em>tomaba semanas</em></h2>
  <div class="split" style="margin-top:20px">
    <ol class="steps" style="margin-top:0">
      <li><div><b>GA4: Admin → Crear cuenta</b><span>Propiedad con país México y moneda MXN. Flujo de datos Web con la URL.</span></div></li>
      <li><div><b>Etiqueta de Google en GTM</b><span>Con el ID de medición G-XXXX. Revisa en Informes → Tiempo real.</span></div></li>
    </ol>
    <ol class="steps" style="margin-top:0">
      <li><div><b>Pide a la IA el contenedor</b><span>Con captura del sitio: "todas las etiquetas y activadores, con el scoring del formulario, en un contenedor para importar".</span></div></li>
      <li><div><b>Admin → Importar contenedor</b><span>Sitio nuevo: <b>sobrescribir</b>. Sitio con etiquetas existentes: <b>combinar</b>.</span></div></li>
      <li><div><b>Vista previa y publicar</b><span>Verifica form_start, form_step, form_submit y lead_calificado.</span></div></li>
    </ol>
  </div>
</section>

<section class="slide gray" id="sop-conversion">
  <p class="eyebrow">SOP · Paso 5 · La conversión en Google Ads</p>
  <h2>Objetivos → Conversiones → <em>Nueva acción de conversión</em></h2>
  <div class="tblwrap"><table class="tbl">
    <tr><th>Configuración</th><th>Qué elegimos</th><th>Por qué</th></tr>
    <tr><td>Nombre</td><td>El mismo del evento: lead_calificado</td><td>Estandarizar para que cualquiera lo entienda</td></tr>
    <tr><td>Valor</td><td>Ticket × tasa de cierre (en clase: $3,000)</td><td>Le dice a Google cuánto vale cada lead</td></tr>
    <tr><td>Recuento</td><td>Una (leads) · Cada una (compras)</td><td>Un formulario repetido no son dos clientes</td></tr>
    <tr><td>Acción</td><td>Primaria: lead calificado o venta · Secundaria: lead no calificado, carrito</td><td>La IA optimiza solo hacia las primarias</td></tr>
    <tr><td>Ventana de clic</td><td>90 días en B2B con decisión larga</td><td>Ajusta al tiempo real de decisión de tu cliente</td></tr>
    <tr><td>Ventana de vista con interacción</td><td>1 a 3 días (máximo 7 en B2B pesado)</td><td>Ventanas largas = conversiones "fantasma" que cada plataforma se atribuye</td></tr>
    <tr><td>Atribución</td><td>Basada en datos</td><td>Una sola fuente de verdad para todas las plataformas</td></tr>
  </table></div>
  <p class="small" style="margin-top:12px">Después: en GTM, etiqueta de conversión de Google Ads con el ID y la etiqueta de conversión, disparada por el activador lead_calificado.</p>
</section>

<section class="slide light" id="sop-paleta">
  <p class="eyebrow">SOP · El ejercicio de la paleta</p>
  <h2>¿Qué anuncio <em>vendió la paleta?</em></h2>
  <div class="grid g4">
    <div class="card"><span class="k">La tele en la mañana</span><p>Te enteraste de que existía.</p></div>
    <div class="card"><span class="k">El anuncio en la calle</span><p>Se te antojó más.</p></div>
    <div class="card"><span class="k">La tienda de la esquina</span><p>Estaba disponible.</p></div>
    <div class="card"><span class="k">La tele en la noche</span><p>Te recordó pedir los 10 pesos.</p></div>
  </div>
  <p class="lead">Todos contribuyeron. Si apagas uno, los demás venden menos. Eso es la <b>atribución</b>: si YouTube genera la búsqueda de marca y lo apagas, la búsqueda de marca se cae.</p>
</section>

<section class="slide gray" id="cierre">
  <p class="eyebrow">Cierre <span class="time">12:50</span></p>
  <h2>Tres ideas para llevarse</h2>
  <ol class="steps">
    <li><div><b>La estructura es estrategia.</b><span>Cada campaña existe por un presupuesto, una estrategia de oferta o una segmentación distinta. Lo demás se consolida.</span></div></li>
    <li><div><b>La IA de Google es tan buena como las señales que le das.</b><span>Conversiones medidas, valores reales, audiencias propias y recursos variados.</span></div></li>
    <li><div><b>El presupuesto sale del margen, no de la intuición.</b><span>CPA máximo = ticket × margen. Si el CPA esperado no cabe, se arregla la conversión antes de escalar.</span></div></li>
  </ol>
</section>

<section class="slide light" id="tarea">
  <p class="eyebrow">Para el viernes 11 de diciembre</p>
  <h2>Tarea</h2>
  <div class="grid g3">
    <div class="card num-card"><span class="k">01</span><h3>Certificación en Skillshop</h3><p>Empieza la certificación de Google Ads de Búsqueda en Skillshop. Es gratuita y es la misma que exige Google a las agencias Partner.</p></div>
    <div class="card num-card"><span class="k">02</span><h3>Tu setup completo</h3><p>Cuentas de GitHub y Vercel, tu sitio (personal o de la empresa), Tag Manager y GA4 instalados y un formulario que califique. Comparte el link en el grupo.</p></div>
    <div class="card num-card"><span class="k">03</span><h3>Tus números</h3><p>Ticket promedio, margen, tasa de cierre y cuánto tarda tu cliente en decidir. Los usamos en la sesión 2.</p></div>
  </div>
</section>

<section class="slide red" id="gracias">
  <div class="logos"><img class="edem" src="/edem/img/edem-logo.png" alt="EDEM"><span class="sep"></span><img class="mini" src="/edem/img/minimalist-logo-white.webp" alt="Minimalist" style="filter:none"></div>
  <h1>Nos vemos el <span class="grad">11 de diciembre.</span></h1>
  <p class="lead">Todo el material del programa vive aquí: <a href="/edem/google-ads/">alexisoubran.com/edem/google-ads</a></p>
</section>
'''


import os as _os, sys as _sys
_sys.path.insert(0, _os.path.dirname(_os.path.abspath(__file__)))
import compose as _compose
BODY = _compose.S1
