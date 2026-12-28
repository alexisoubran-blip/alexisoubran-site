Source: https://alexisoubran.com/blog/quality-score-script-landing-google-ads/

[Ir al contenido](https://alexisoubran.com/blog/quality-score-script-landing-google-ads/#main)

Google Ads · Medición

# Quality Score: el script que te dice qué landing te está costando

Casi todos revisan el Quality Score palabra por palabra. Si lo juntas por página, ves cuál landing arreglar primero.

27 de diciembre de 20266 minCon script gratis

Alexis SoubranCEO de Minimalist, agencia Google Premier Partner

Algunas marcas con las que he trabajado

-  SharkNinja

-  Nintendo

-  AMD

-  Bitso

-  Edenred

-  GBM

-  Zeekr

-  Geely

Tienes 200 palabras clave y un Quality Score distinto en cada una. Ordenas de menor a mayor, arreglas la que tiene 2 y resulta que gastaba $40 al mes. Mientras, una sola página recibe la mitad de tu presupuesto y nadie la ha tocado en un año.

Respuesta cortaNo ordenes por Quality Score. Agrupa tus palabras por página de destino y ordena por el dinero que gastan las que tienen la experiencia de la página «inferior al promedio». La primera de la lista es la landing que arreglas esta semana. El script de abajo lo hace por ti.

## El número no te dice qué arreglar

El Quality Score, o nivel de calidad, va del 1 al 10 y sale de [tres componentes](https://support.google.com/google-ads/answer/6167118?hl=es-419). Cada uno se arregla en un lugar distinto:

Si sale inferior al promedioSe arregla en

CTR esperadoEl anuncio: títulos, oferta y recursos

Relevancia del anuncioEl grupo: palabras más parecidas entre sí y un anuncio que las use

Experiencia en la página de destinoLa landing

Los dos primeros los mueves tú desde la cuenta. El tercero casi siempre depende de alguien más: el cliente, un programador o la agencia que hizo el sitio. Por eso se queda pendiente.

Un detalle importante: el número es un diagnóstico, y Google aclara que no entra a la subasta. No persigas el 10. Úsalo para encontrar dónde está el problema.

## El script

Hace tres cosas: busca qué página recibe cada grupo de anuncios, junta los tres componentes de cada palabra y suma cuánto gastas en palabras cuya página sale inferior al promedio. Solo lee tu cuenta y escribe en una hoja de Google. No cambia nada.

Google Ads ScriptCopiar script/** * Qué landings te bajan el Quality Score, y cuánto gastas en ellas. * Por Alexis Soubran · alexisoubran.com * Solo lee tu cuenta y escribe en una hoja de Google. No cambia pujas, anuncios ni palabras. */ const DIAS = 'LAST_30_DAYS'; // También sirve LAST_7_DAYS o LAST_14_DAYS const HOJA = ''; // Déjalo vacío para crear una hoja nueva, o pega el link de la tuya const TEXTO = { BELOW_AVERAGE: 'Inferior al promedio', AVERAGE: 'Promedio', ABOVE_AVERAGE: 'Superior al promedio' }; function main() { const filtro = " AND campaign.advertising_channel_type = 'SEARCH'" + " AND campaign.status = 'ENABLED' AND ad_group.status = 'ENABLED'" + ' AND metrics.impressions > 0 AND segments.date DURING ' + DIAS; // 1. La página que más se mostró en cada grupo de anuncios const paginaDe = {}, vistas = {}; const anuncios = AdsApp.search( 'SELECT ad_group.id, ad_group_ad.ad.id, ad_group_ad.ad.final_urls, metrics.impressions' + " FROM ad_group_ad WHERE ad_group_ad.status = 'ENABLED'" + filtro); while (anuncios.hasNext()) { const f = anuncios.next(), url = (f.adGroupAd.ad.finalUrls || [])[0]; if (!url) continue; const g = f.adGroup.id, k = g + '|' + limpia(url); vistas[k] = (vistas[k] || 0) + Number(f.metrics.impressions); if (!paginaDe[g] || vistas[k] > vistas[g + '|' + paginaDe[g]]) paginaDe[g] = limpia(url); } // 2. Los tres componentes de cada palabra clave const palabras = [], paginas = {}; const claves = AdsApp.search( 'SELECT campaign.name, ad_group.id, ad_group.name,' + ' ad_group_criterion.criterion_id, ad_group_criterion.keyword.text,' + ' ad_group_criterion.keyword.match_type, ad_group_criterion.final_urls,' + ' ad_group_criterion.quality_info.quality_score,' + ' ad_group_criterion.quality_info.search_predicted_ctr,' + ' ad_group_criterion.quality_info.creative_quality_score,' + ' ad_group_criterion.quality_info.post_click_quality_score,' + ' metrics.cost_micros, metrics.clicks, metrics.conversions, metrics.impressions' + " FROM keyword_view WHERE ad_group_criterion.status = 'ENABLED'" + filtro); while (claves.hasNext()) { const f = claves.next(), c = f.adGroupCriterion, q = c.qualityInfo || {}; if (!q.qualityScore) continue; // Google todavía no tiene datos de esta palabra const url = limpia((c.finalUrls || [])[0] || paginaDe[f.adGroup.id] || 'Sin página'); const gasto = Number(f.metrics.costMicros || 0) / 1e6; const mala = q.postClickQualityScore === 'BELOW_AVERAGE'; palabras.push([c.keyword.text, Number(q.qualityScore), nivel(q.searchPredictedCtr), nivel(q.creativeQualityScore), nivel(q.postClickQualityScore), gasto, Number(f.metrics.clicks || 0), Number(f.metrics.conversions || 0), url, f.campaign.name, f.adGroup.name]); const p = paginas[url] || (paginas[url] = { gasto: 0, malo: 0, total: 0, malas: [], suma: 0, n: 0 }); p.gasto += gasto; p.total++; p.suma += Number(q.qualityScore) * gasto; p.n += Number(q.qualityScore); if (mala) { p.malo += gasto; p.malas.push([gasto, c.keyword.text]); } } // 3. Primero la página donde más dinero cae en una mala experiencia const orden = Object.keys(paginas).sort((a, b) => paginas[b].malo - paginas[a].malo); const filas = orden.map(u => { const p = paginas[u]; return [u, p.malo, p.gasto, p.gasto ? p.malo / p.gasto : 0, Math.round((p.gasto ? p.suma / p.gasto : p.n / p.total) * 10) / 10, p.malas.length + ' de ' + p.total, p.malas.sort((a, b) => b[0] - a[0]).slice(0, 5).map(x => x[1]).join(', ')]; }); palabras.sort((a, b) => b[5] - a[5]); const libro = HOJA ? SpreadsheetApp.openByUrl(HOJA) : SpreadsheetApp.create('Landings y Quality Score'); const moneda = AdsApp.currentAccount().getCurrencyCode(); escribe(libro, 'Páginas', ['Página', 'Gasto con landing inferior (' + moneda + ')', 'Gasto total (' + moneda + ')', '% del gasto', 'Quality Score ponderado', 'Palabras afectadas', 'Las que más gastan'], filas); escribe(libro, 'Palabras', ['Palabra clave', 'Quality Score', 'CTR esperado', 'Relevancia del anuncio', 'Página de destino', 'Gasto (' + moneda + ')', 'Clics', 'Conversiones', 'Página', 'Campaña', 'Grupo'], palabras); Logger.log('Listo. Abre tu hoja: ' + libro.getUrl()); } function nivel(x) { return TEXTO[x] || 'Sin datos'; } function limpia(url) { return String(url).split(/[?#]/)[0].replace(/\/$/, ''); } function escribe(libro, nombre, titulos, filas) { const h = libro.getSheetByName(nombre) || libro.insertSheet(nombre); h.clearContents(); h.getRange(1, 1, 1, titulos.length).setValues([titulos]).setFontWeight('bold'); if (filas.length) h.getRange(2, 1, filas.length, titulos.length).setValues(filas); h.setFrozenRows(1); if (nombre === 'Páginas' && filas.length) h.getRange(2, 4, filas.length, 1).setNumberFormat('0%'); }

## Cómo instalarlo

- En Google Ads, entra a Herramientas → Acciones masivas → Secuencias de comandos. En inglés aparece como Scripts.

- Crea una nueva, borra lo que trae y pega el script.

- Autoriza el acceso. Lo pide para leer la cuenta y crear la hoja.

- Dale primero a Vista previa. Al terminar, abre los registros: ahí está el link de tu hoja.

- Para verlo cada semana, pega ese link en HOJA y programa el script los lunes. Si lo dejas vacío, crea una hoja nueva cada vez.

Córrelo dentro de una cuenta, no desde el administrador (MCC). Solo revisa campañas de Búsqueda activas.

## Cómo leer la hoja

La pestaña Páginas ya viene en orden de urgencia. Este es un ejemplo con datos inventados:

PáginaGasto con landing inferior% del gastoQuality Score

/implantes$4,000100%4.3

/ (inicio)$5009%6.6

/promo$00%6

Aquí la respuesta es clara: la página de implantes. No importa que haya una palabra con 3 en el inicio, porque ahí solo hay $500.

Ese dinero no está perdido. Quiere decir que esa parte de tu inversión llega a una página que Google ve peor que la de otros anunciantes. Compáralo con las conversiones de la pestaña Palabras: si gasta mucho y convierte poco, empieza por ahí hoy.

Si el Quality Score es bajo y la página sale en promedio o mejor, no toques la landing. El problema está en el anuncio o en cómo agrupaste las palabras.

## Cómo arreglar la página con IA

Toma la primera página de la lista y pásale esto a Claude o ChatGPT:

Instrucciones para la IACopiar instruccionesEres especialista en landings para Google Ads. Te paso una página y las palabras clave que le mandan tráfico. Página: [pega el link o el texto] Palabras que más gastan: [pega la columna "Las que más gastan"] Dime: 1. Si alguien busca cada palabra, ¿encuentra la respuesta en la primera pantalla? Contesta sí o no, y por qué. 2. Escribe un título y un subtítulo nuevos que usen las palabras de quien busca. 3. ¿Conviene una página o separarlas? Agrupa las palabras por intención. 4. Los tres cambios que harías primero, del más importante al menos importante. No inventes datos, precios ni testimonios. Si te falta información, pregúntame.

Antes de publicar los cambios, revisa cuatro cosas:

- El título usa las palabras de quien busca. «Implantes dentales en Querétaro», no «Bienvenidos a nuestra clínica».

- Una página por intención. Quien busca precio y quien busca urgencias no necesitan lo mismo.

- Carga rápido en el celular, con datos. Mídelo en [PageSpeed Insights](https://pagespeed.web.dev/).

- Un botón, y el precio o un «desde». Esto no necesariamente sube el Quality Score, pero ayuda a que te contacten.

Cambia una página, espera unas semanas y vuelve a correr el script. Si cambias cinco cosas a la vez, no vas a saber cuál funcionó.

## Preguntas frecuentes

¿El script cambia algo en mi cuenta?

No. Solo lee tus campañas de Búsqueda y escribe el resultado en una hoja de Google. No toca pujas, anuncios, palabras ni presupuestos.

¿El Quality Score influye en la subasta?

El número del 1 al 10, no. Google lo describe como una herramienta de diagnóstico. Lo que sí cuenta en cada subasta es la calidad de tu anuncio y de tu página en ese momento.

¿Por qué algunas palabras no aparecen?

Porque Google todavía no tiene datos suficientes para darles un nivel de calidad. Pasa con palabras nuevas o con muy pocas búsquedas.

¿Cuánto tarda en cambiar el Quality Score?

Google no da un plazo fijo. Compara contra otros anunciantes en los últimos 90 días, así que no esperes verlo de un día para otro. Mide también la conversión, que suele moverse antes.

Alexis Soubran con micrófono en el escenario de Merca2.0

## ¿Quién escribe esto?

Soy Alexis Soubran. Dirijo Minimalist y llevo más de 10 años haciendo crecer marcas en México y Latinoamérica. Doy clases en la Escuela de Mercadotecnia y en Colectivo 23, y escribí Oops, I Bought It. [Más sobre mí](https://alexisoubran.com/es/acerca/).

Partner de Google, Meta y TikTok con Minimalist, la agencia que dirijo

-  Google Partner Premier 2026

-  Meta Business Partner

-  TikTok Agency Partner

Medios, escuelas y eventos donde he participado

- [ Marketing4eCommerce ](https://marketing4ecommerce.mx/alexis-soubran-marketing-sistema-ingresos/)

- [ Merca2.0 ](https://www.merca20.com/cnmd-2024-performance-produccion-e-influencers-integrado/)

- [Emprendedor](https://emprendedor.com/elevator-pitch-5-pasos-para-vender-tu-idea-en-menos-de-60-segundos-un-minuto/)

- [ ASEM, Emprendedores de México ](https://asem.mx/entrevistas_asem/alexis-soubran/)

- [ Tulum Innovation Fest ](https://www.tuluminnovationfest.com/alexis-soubran-tif-cmo)

- [ Escuela de Mercadotecnia ](https://escuelademercadotecnia.org/profesoresedem/)

- [ YouScan ](https://youscan.io/es/blog/mundial-2026-en-mexico/)

- [ Cultura Colectiva ](https://culturacolectiva.com/noticias/tecnologia/diplomado-de-edem-para-crear-videos-cortos/)

- [ Influencer Magazine UK ](https://influencermagazine.uk/2026/05/meet-alexis-soubran-the-mexico-city-marketing-strategist-global-brands-are-calling-first-when-they-enter-latin-america/)

Alexis Soubran dando un taller en vivo

## Haz tu propia landing en una hora

Taller en vivo con Claude, GitHub y Vercel, sin programar. Martes 29 de diciembre o 5 de enero, 7:00 pm. $280 MXN hasta el 29 y $380 desde el 30.

[Ver el taller](https://alexisoubran.com/taller-pagina-web/)

¿Nadie te cambia la landing?Hazla tú en una hora. Martes 29, 7 pm, $280.

[Ver el taller](https://alexisoubran.com/taller-pagina-web/)×    [WhatsApp](https://wa.me/525539013827)
