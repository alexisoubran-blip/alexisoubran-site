/* Whale Tank 2026 · idioma, navegación, sonar, preparación, tabla, fichas, curva y calculadora */
(function(){
  var W=window.WT||[], H=document.documentElement, HASH0=location.hash;
  var NOSITE=[{n:'Infinity Food Systems',tif:'infinity-food-systems'},{n:'HTP · Human Trust Protocol',tif:'htp-human-trust-protocol'}];
  var $=function(s,r){return (r||document).querySelector(s);}, $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s));};
  var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
  var slug=function(d){return d.replace(/\W+/g,'-');};
  var col=function(a){return a>=75?'var(--ok)':(a>=60?'var(--amber)':'var(--coral)');};
  var cnt=function(k,v){return W.filter(function(x){return x.f[k]===v;}).length;};
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var L=function(){return H.dataset.lang==='en'?'en':'es';};
  var T=function(es,en){return L()==='en'?en:es;};

  /* ===== Preparación para escalar ===== */
  function level(x){var f=x.f;if(f.idx==='y'&&f.an==='y'&&f.gtm==='y'&&f.px==='y')return 2;if(f.an==='y'||f.gtm==='y')return 1;return 0;}
  var LV=[['Por preparar','To prepare','n'],['Le falta poco','Almost there','m'],['Listo','Ready','y']];
  function lvName(n){return T(LV[n][0],LV[n][1]);}

  /* ===== Idioma ===== */
  function swapStatic(){var en=L()==='en';
    $$('[data-en]').forEach(function(el){if(el.dataset.es==null)el.dataset.es=el.innerHTML;el.innerHTML=en?el.dataset.en:el.dataset.es;});
    H.lang=en?'en':'es-MX';
    document.title=en?"What you don't measure, you can't raise | Whale Tank 2026 with Alexis Soubran":'Lo que no se mide no se levanta | Whale Tank 2026 con Alexis Soubran';}
  function setLang(l){H.dataset.lang=l;try{localStorage.setItem('wt-lang',l);}catch(e){}swapStatic();renderAll();paint();try{document.dispatchEvent(new Event('wt:lang'));}catch(e){}}
  $$('[data-lang-toggle]').forEach(function(b){b.addEventListener('click',function(){setLang(L()==='en'?'es':'en');});});

  /* ===== Navegación ===== */
  var secs=$$('.sec'), links=$$('.rail li a'), rail=$('#rail'), scrim=$('#scrim');
  var chs=links.map(function(a){return a.getAttribute('href').slice(1);});
  function cur(){var y=innerHeight*.4,i=0;secs.forEach(function(s,k){if(s.getBoundingClientRect().top<=y)i=k;});return i;}
  function paint(){var i=cur(),ch=secs[i].getAttribute('data-ch'),ci=chs.indexOf(ch);
    links.forEach(function(a,k){a.classList.toggle('now',k===ci);a.classList.toggle('past',k<ci);if(k===ci)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');});
    var d=secs.length>1?i/(secs.length-1):0;rail.style.setProperty('--depth',d);
    var mn=$('#mnow');if(mn&&ci>-1)mn.textContent=links[ci].textContent;var mp=$('#mprog');if(mp)mp.style.width=(d*100)+'%';}
  addEventListener('scroll',paint,{passive:true});
  function go(n){var c=secs[cur()];if(c&&c.__step&&c.__step(n))return;var i=Math.max(0,Math.min(secs.length-1,cur()+n));secs[i].scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});}
  document.addEventListener('keydown',function(e){var t=e.target.tagName;if(t==='INPUT'||t==='TEXTAREA'||t==='SELECT'||e.metaKey||e.ctrlKey||e.altKey)return;
    if(['ArrowDown','PageDown',' ','ArrowRight'].indexOf(e.key)>-1&&!(t==='BUTTON'&&e.key===' ')){e.preventDefault();go(1);}
    else if(['ArrowUp','PageUp','ArrowLeft'].indexOf(e.key)>-1){e.preventDefault();go(-1);}
    else if(e.key==='f'||e.key==='F')fs();else if(e.key==='n'||e.key==='N')notes();else if(e.key==='l'||e.key==='L')setLang(L()==='en'?'es':'en');});
  function fs(){if(!document.fullscreenElement){var r=document.documentElement;(r.requestFullscreen||r.webkitRequestFullscreen||function(){}).call(r);}else document.exitFullscreen();}
  function notes(){var on=document.body.classList.toggle('notes');var b=$('[data-notes]');if(b)b.setAttribute('aria-pressed',on);}
  var b;if(b=$('[data-fs]'))b.addEventListener('click',fs);if(b=$('[data-notes]'))b.addEventListener('click',notes);
  if(location.search.indexOf('notas')>-1)notes();
  function drawer(o){rail.classList.toggle('open',o);scrim.classList.toggle('on',o);}
  if(b=$('#mopen'))b.addEventListener('click',function(){drawer(true);});
  scrim.addEventListener('click',function(){drawer(false);});
  links.forEach(function(a){a.addEventListener('click',function(){drawer(false);});});

  /* números calculados */
  function nums(){var n={pixel:cnt('px','y'),noan:cnt('an','n'),noidx:cnt('idx','n'),nosch:cnt('sch','n')};
    $$('[data-n]').forEach(function(el){var k=el.getAttribute('data-n');if(n[k]!=null)el.textContent=n[k];});}

  /* ===== Sonar ===== */
  var so=$('#sonar'),sonarBuilt=false;
  function sonar(){if(!so)return;
    if(!sonarBuilt){var R=50,svg='<svg viewBox="-55 -55 110 110" aria-hidden="true">';
      [25,50,75,100].forEach(function(p){svg+='<circle r="'+(R*p/100)+'" fill="none" stroke="rgba(242,241,234,'+(p===100?.22:.12)+')" stroke-width=".3"/>';});
      svg+='<line x1="-50" x2="50" y1="0" y2="0" stroke="rgba(242,241,234,.08)" stroke-width=".25"/><line y1="-50" y2="50" x1="0" x2="0" stroke="rgba(242,241,234,.08)" stroke-width=".25"/><circle r="2.2" fill="#D14414"/>';
      [['40%',100],['55%',75],['70%',50],['85%',25]].forEach(function(l){svg+='<text x="1.4" y="'+(-(R*l[1]/100)-1.2)+'" font-size="2.6" fill="rgba(242,241,234,.5)" font-family="Sora,sans-serif">'+l[0]+'</text>';});
      so.insertAdjacentHTML('beforeend',svg+'</svg>');
      W.forEach(function(x,i){var ang=(i/W.length)*Math.PI*2+0.2+(i%2?0.12:0),r=Math.min(R*.97,Math.max(R*.12,R*(100-x.aeo)/60));
        var bt=document.createElement('button');bt.type='button';bt.className='blip'+(x.f.an==='y'?'':' hollow');bt.dataset.d=x.d;
        bt.style.left=(50+Math.sin(ang)*r)+'%';bt.style.top=(50-Math.cos(ang)*r)+'%';bt.style.setProperty('--c',x.f.an==='y'?'var(--ok)':'var(--coral)');
        bt.dataset.delay=((ang%(Math.PI*2))/(Math.PI*2));bt.addEventListener('click',function(){pick(x.d,true);});so.appendChild(bt);});
      var start=function(){if(reduce){$$('.blip',so).forEach(function(e){e.classList.add('on');});return;}
        so.classList.add('run');$$('.blip',so).forEach(function(e){setTimeout(function(){e.classList.add('on');},300+parseFloat(e.dataset.delay)*2700);});};
      if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){start();io.disconnect();}},{threshold:.3});io.observe(so);}else start();
      sonarBuilt=true;}
    so.setAttribute('aria-label',T('Sonar con las '+WT.length+' startups de Whale Tank ubicadas según su visibilidad','Sonar with the '+WT.length+' Whale Tank startups placed by visibility'));
    $$('.blip',so).forEach(function(bt){var x=W.filter(function(z){return z.d===bt.dataset.d;})[0];
      bt.setAttribute('aria-label',x.n+': '+x.aeo+'%'+(x.f.an==='y'?'':T(', sin analítica',', no analytics')));
      bt.innerHTML='<span class="tip">'+esc(x.n)+' · '+x.aeo+'%</span>';});}

  /* ===== Resumen de preparación ===== */
  function ready(){var el=$('#ready');if(!el)return;
    el.innerHTML=[2,1,0].map(function(n){var l=W.filter(function(x){return level(x)===n;}),ns=n===0?NOSITE:[];
      return '<div class="rd rd'+n+'"><strong>'+(l.length+ns.length)+'</strong><span>'+lvName(n)+'</span><p>'+l.map(function(x){return '<a href="#ficha" data-d="'+esc(x.d)+'">'+lg(x)+esc(x.n)+'</a>';}).join('')+ns.map(function(x){return '<span class="ns">'+lg(x)+esc(x.n)+'<em>'+T('sin sitio','no site')+'</em></span>';}).join('')+'</p></div>';}).join('');
    $$('a',el).forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();pick(a.getAttribute('data-d'),true);});});}

  /* ===== Tabla ===== */
  var COLS=[['idx','Se puede indexar','Indexable'],['an','Analítica','Analytics'],['gtm','Tag Manager','Tag Manager'],['px','Pixel de anuncios','Ad pixel'],['crm','CRM o email','CRM or email'],['sch','Datos estructurados','Structured data'],['llm','llms.txt','llms.txt'],['smp','Sitemap','Sitemap']];
  var WORD={y:['activo','active'],m:['parcial','partial'],n:['por activar','to activate']};
  var word=function(v){return T(WORD[v][0],WORD[v][1]);};
  var mt=$('#matrix'),order='ready';
  function table(){if(!mt)return;
    var sorters={ready:function(a,b){return level(b)-level(a)||b.aeo-a.aeo;},aeo:function(a,b){return b.aeo-a.aeo;},name:function(a,b){return a.n.localeCompare(b.n,'es');}};
    var rows=W.slice().sort(sorters[order]);
    var h='<thead><tr><th>Startup</th><th>'+T('Para escalar','To scale')+'</th><th>'+T('Visibilidad','Visibility')+'</th>'+COLS.map(function(c){return '<th>'+T(c[1],c[2])+'</th>';}).join('')+'</tr></thead><tbody>';
    rows.forEach(function(x){var lv=level(x);h+='<tr tabindex="0" data-d="'+esc(x.d)+'"><td><div class="nm">'+lg(x,'tlg')+'<span><b>'+esc(x.n)+'</b><small>'+esc(x.d)+'</small></span></div></td><td><span class="chip c'+lv+'">'+lvName(lv)+'</span></td><td class="aeo"><span class="bar2"><b>'+x.aeo+'%</b><i><em style="width:'+x.aeo+'%;--c:'+col(x.aeo)+'"></em></i></span></td>'+
      COLS.map(function(c){var v=x.f[c[0]];return '<td><span class="s '+v+'" role="img" aria-label="'+T(c[1],c[2])+': '+word(v)+'"></span></td>';}).join('')+'</tr>';});
    NOSITE.forEach(function(x){h+='<tr class="nosite"><td><div class="nm">'+lg(x,'tlg')+'<span><b>'+esc(x.n)+'</b><small>'+T('todavía sin sitio','no website yet')+'</small></span></div></td><td><span class="chip c0">'+lvName(0)+'</span></td><td class="aeo">—</td>'+COLS.map(function(){return '<td><span class="s n"></span></td>';}).join('')+'</tr>';});
    mt.innerHTML=h+'</tbody>';
    $$('tr[data-d]',mt).forEach(function(tr){var f=function(){pick(tr.getAttribute('data-d'),true);};tr.addEventListener('click',f);tr.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();f();}});});}
  $$('[data-sort]').forEach(function(bt){bt.addEventListener('click',function(){order=bt.getAttribute('data-sort');$$('[data-sort]').forEach(function(o){o.setAttribute('aria-pressed',o===bt);});table();});});

  /* ===== Listas por condición ===== */
  function lg(x,c){return x.tif?'<img class="'+(c||'slg')+'" src="/whale-tank/tif/logos/'+x.tif+'-blanco.webp" alt="" loading="lazy" onerror="this.remove()">':'';}
  function who(){$$('[data-who]').forEach(function(el){var p=el.getAttribute('data-who').split(':');
    var l=W.filter(function(x){return x.f[p[0]]===p[1];});
    el.innerHTML=l.length?l.map(function(x){return '<a href="#ficha" data-d="'+esc(x.d)+'">'+lg(x)+esc(x.n)+'</a>';}).join(''):'<span class="small">'+T('Ninguna todavía.','None yet.')+'</span>';
    $$('a',el).forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();pick(a.getAttribute('data-d'),true);});});});}

  /* ===== Fichas ===== */
  function actions(x){var f=x.f,a=[],b2b=x.kind==='b2b';
    if(f.idx==='n')a.push(T('Quitar el bloqueo de indexación (noindex o robots.txt). Hoy Google y las IA no muestran el sitio.','Remove the indexing block (noindex or robots.txt). Today Google and AI don\'t show the site.'));
    if(f.idx==='m')a.push(T('Revisar la indexabilidad: canonical, robots.txt y meta robots.','Review indexability: canonical, robots.txt and meta robots.'));
    if(f.ssr==='n')a.push(T('Servir el contenido renderizado en servidor. Los bots reciben la página casi vacía.','Serve server-rendered content. Bots currently get an almost empty page.'));
    if(f.an==='n')a.push(T('Instalar GA4 o PostHog con los eventos que valen: registro, lead y compra.','Install GA4 or PostHog with the events that matter: sign-up, lead and purchase.'));
    if(f.an==='m')a.push(T('Pasar de analítica de tráfico a GA4 con eventos de conversión.','Move from traffic analytics to GA4 with conversion events.'));
    if(f.gtm==='n')a.push(T('Centralizar la medición en Google Tag Manager.','Centralize measurement in Google Tag Manager.'));
    if(f.px==='n')a.push(b2b?T('Activar el Insight Tag de LinkedIn y el pixel de Meta con API de conversiones antes de pautar.','Activate the LinkedIn Insight Tag and the Meta pixel with the conversion API before running ads.'):T('Activar el pixel de Meta con API de conversiones y el de TikTok antes de pautar.','Activate the Meta pixel with the conversion API, plus the TikTok pixel, before running ads.'));
    if(f.crm==='n')a.push(b2b?T('Conectar el formulario a un CRM para medir de lead a cliente y el ciclo de venta.','Connect the form to a CRM to measure lead to customer and the sales cycle.'):T('Capturar email o WhatsApp desde el primer contacto para medir recompra y LTV.','Capture email or WhatsApp from the first contact to measure repeat purchase and LTV.'));
    if(f.sch!=='y')a.push(T('Agregar datos estructurados JSON-LD: Organization, Product o Service y FAQ.','Add JSON-LD structured data: Organization, Product or Service, and FAQ.'));
    if(f.llm==='n')a.push(T('Publicar /llms.txt con el resumen de la empresa para los asistentes de IA.','Publish /llms.txt with a company summary for AI assistants.'));
    if(f.smp!=='y')a.push(T('Publicar sitemap.xml y referenciarlo en robots.txt.','Publish sitemap.xml and reference it in robots.txt.'));
    if(f.og==='n')a.push(T('Completar Open Graph para que el link se vea bien al compartirlo.','Complete Open Graph so the link looks right when shared.'));
    if(a.length<3)a.push(T('Agregar fechas de publicación y autoría al contenido para ganar citas en IA.','Add publish dates and authorship to content to earn AI citations.'));
    return a.slice(0,3);}
  function plan(x){var P=(window.WTP||{})[x.d];if(!P)return '';var i=L()==='en'?1:0,g=function(a){return esc(a[i]);};
    var D=[T('Día 1–30','Days 1–30'),T('Día 31–60','Days 31–60'),T('Día 61–90','Days 61–90')];
    return '<div class="ana"><div class="ana-h"><p class="ana-k">'+T('Titular que proponemos','Headline we suggest')+'</p><p class="ana-q">'+g(P.h)+'</p></div>'+
      '<div class="ana-g"><div class="ana-b"><p class="ana-k">'+T('Lo que vemos en el sitio','What we see on the site')+'</p><ul>'+P.dx.map(function(a){return '<li>'+g(a)+'</li>';}).join('')+'</ul></div>'+
      '<div class="ana-b"><p class="ana-k">'+T('Canal para crecer','Channel to grow')+'</p><p>'+g(P.ch)+'</p><p class="ana-k ana-k2">'+T('Métrica que manda','North-star metric')+'</p><p class="ana-kpi">'+g(P.k)+'</p></div></div>'+
      '<div class="ana-p"><p class="ana-k">'+T('Plan de 90 días','90-day plan')+'</p><ol>'+P.p.map(function(a,n){return '<li><time>'+D[n]+'</time><span>'+g(a)+'</span></li>';}).join('')+'</ol></div></div>';}
  var LBL=[['idx','Indexable','Indexable'],['an','Analítica','Analytics'],['gtm','Tag Manager','Tag Manager'],['px','Pixel','Pixel'],['crm','CRM o email','CRM or email'],['sch','Datos estructurados','Structured data'],['llm','llms.txt','llms.txt'],['smp','Sitemap','Sitemap']];
  var pl=$('#plist'),dt=$('#detail'),sel=W[0]&&W[0].d;
  function gauge(a){var r=42,c=2*Math.PI*r,o=c*(1-a/100);
    return '<div class="gauge"><svg viewBox="0 0 104 104" aria-hidden="true"><circle cx="52" cy="52" r="'+r+'" fill="none" stroke="rgba(242,241,234,.12)" stroke-width="9"/><circle cx="52" cy="52" r="'+r+'" fill="none" stroke="'+col(a)+'" stroke-width="9" stroke-linecap="round" stroke-dasharray="'+c.toFixed(1)+'" stroke-dashoffset="'+o.toFixed(1)+'" transform="rotate(-90 52 52)"/><text x="52" y="61" text-anchor="middle" font-family="Sora,sans-serif" font-weight="600" font-size="26" fill="#F2F1EA">'+a+'</text></svg><small>'+T('visibilidad en IA','AI visibility')+'</small></div>';}
  function show(d){var x=W.filter(function(z){return z.d===d;})[0];if(!x||!dt)return;sel=d;var lv=level(x);
    $$('button',pl).forEach(function(bt){var on=bt.getAttribute('data-d')===d;bt.setAttribute('aria-selected',on);bt.tabIndex=on?0:-1;});
    var what=L()==='en'?x.what_en:x.what, rz=L()==='en'?x.raise_en:x.raise_;
    dt.innerHTML='<div class="top"><div>'+(x.tif?'<img class="slogo" src="/whale-tank/tif/logos/'+x.tif+'-blanco.webp" alt="">':'')+'<h3'+(x.tif?' class="sr"':'')+'>'+esc(x.n)+'</h3><a class="url" href="https://'+esc(x.d)+'" target="_blank" rel="noopener">'+esc(x.d)+'</a>'+(x.tif?'<a class="tiflink" href="https://tuluminnovationfest.com/whale-tank/'+x.tif+'/" target="_blank" rel="noopener">'+T('Su página en Whale Tank','Their Whale Tank page')+'</a>':'')+
      '<p class="what">'+esc(what)+'</p><div class="meta">'+(rz&&rz!=='—'?'<span class="raise">'+esc(rz)+'</span>':'')+'<span class="chip c'+lv+'">'+T('Para escalar: ','To scale: ')+lvName(lv)+'</span></div></div>'+gauge(x.aeo)+'</div>'+
      '<div class="checks">'+LBL.map(function(l){var v=x.f[l[0]];return '<span class="'+v+'"><i class="s '+v+'" aria-hidden="true"></i>'+T(l[1],l[2])+'<span class="sr">: '+word(v)+'</span></span>';}).join('')+'</div>'+
      '<div class="todo"><p>'+T('Sus quick wins, en este orden','Your quick wins, in this order')+'</p><ol>'+actions(x).map(function(s){return '<li>'+esc(s)+'</li>';}).join('')+'</ol></div>'+
      plan(x)+
      (function(){var q=encodeURIComponent(T('¿Qué es '+x.n+' ('+x.d+') y qué opinan de ellos?','What is '+x.n+' ('+x.d+') and what do people say about it?'));
        return '<a class="fcta-in" href="#trabajemos" data-d="'+esc(x.d)+'">'+T('Quiero ayuda con esto','I want help with this')+'</a><div class="askai"><p>'+T('¿Cómo los describe la IA hoy? Pregúntenle en vivo:','How does AI describe you today? Ask it live:')+'</p><div>'+
        '<a href="https://chatgpt.com/?q='+q+'" target="_blank" rel="noopener">ChatGPT</a>'+
        '<a href="https://www.google.com/search?udm=50&q='+q+'" target="_blank" rel="noopener">Google AI Mode</a>'+
        '<a href="https://www.perplexity.ai/search?q='+q+'" target="_blank" rel="noopener">Perplexity</a></div></div>';})();
    try{history.replaceState(null,'','#s-'+slug(d));}catch(e){}}
  function pick(d,scroll){show(d);if(scroll){var f=$('#ficha');if(f)f.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});}}
  function picker(){if(!pl)return;
    if(!pl.children.length){pl.innerHTML=W.map(function(x){return '<button type="button" role="tab" data-d="'+esc(x.d)+'" style="--c:'+col(x.aeo)+'"><span>'+esc(x.n)+'</span><b>'+x.aeo+'</b></button>';}).join('');
      $$('button',pl).forEach(function(bt,i,all){bt.addEventListener('click',function(){show(bt.getAttribute('data-d'));});
        bt.addEventListener('keydown',function(e){var k=e.key,j=null;if(k==='ArrowDown'||k==='ArrowRight')j=Math.min(all.length-1,i+1);if(k==='ArrowUp'||k==='ArrowLeft')j=Math.max(0,i-1);
          if(j!=null){e.preventDefault();e.stopPropagation();all[j].focus();show(all[j].getAttribute('data-d'));}});});}
    show(sel);}

  /* ===== Curva de Bitso ===== */
  function curve(){var cv=$('#curve');if(!cv)return;
    var Lx=40,Rr=980,Tp=24,B=280,X=function(y){return Lx+(Rr-Lx)*(y-2014)/(2021.6-2014);},Y=function(m){return B-(B-Tp)*m/2.2;};
    var pts=[[2014,0],[2016,.08],[2018,.3],[2019,.55],[2020,.8],[2020.55,1],[2020.9,1.25],[2021.15,1.6],[2021.35,2]];
    var d='M'+X(pts[0][0])+' '+Y(pts[0][1]);for(var i=1;i<pts.length;i++){var a=pts[i-1],q=pts[i],mx=(X(a[0])+X(q[0]))/2;d+=' C'+mx+' '+Y(a[1])+' '+mx+' '+Y(q[1])+' '+X(q[0])+' '+Y(q[1]);}
    var o='<defs><linearGradient id="cg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#D14414" stop-opacity=".32"/><stop offset="1" stop-color="#D14414" stop-opacity="0"/></linearGradient></defs>';
    o+='<rect x="'+X(2016)+'" y="'+Tp+'" width="'+(Rr-X(2016))+'" height="'+(B-Tp)+'" fill="rgba(209,68,20,.07)" rx="12"/>';
    o+='<text x="'+(X(2016)+16)+'" y="'+(Tp+28)+'" font-size="14" fill="#E97A43" font-family="Sora,sans-serif" font-weight="600">'+T('Con Minimalist en el equipo','With Minimalist on the team')+'</text>';
    o+='<line x1="'+Lx+'" x2="'+Rr+'" y1="'+B+'" y2="'+B+'" stroke="rgba(242,241,234,.2)"/>';
    [2014,2016,2018,2019,2020,2021].forEach(function(y){o+='<text x="'+X(y)+'" y="'+(B+26)+'" text-anchor="middle" font-size="14" fill="#A7B1AA" font-family="Sora,sans-serif">'+y+'</text>';});
    o+='<path class="ar" d="'+d+' L'+X(2021.35)+' '+B+' L'+X(2014)+' '+B+' Z" fill="url(#cg)"/><path class="ln" pathLength="1" d="'+d+'" fill="none" stroke="#E97A43" stroke-width="4" stroke-linecap="round"/>';
    o+='<circle cx="'+X(2020.55)+'" cy="'+Y(1)+'" r="7" fill="#F2F1EA"/><text x="'+(X(2020.55)-16)+'" y="'+(Y(1)+5)+'" text-anchor="end" font-size="15" fill="#F2F1EA" font-family="Sora,sans-serif" font-weight="600">'+T('1 millón de clientes, a los 6 años','1 million customers, after 6 years')+'</text>';
    o+='<circle cx="'+X(2021.35)+'" cy="'+Y(2)+'" r="9" fill="#E97A43"/><text x="'+(X(2021.35)-18)+'" y="'+(Y(2)+5)+'" text-anchor="end" font-size="15" fill="#E97A43" font-family="Sora,sans-serif" font-weight="600">'+T('2 millones, menos de 10 meses después','2 million, less than 10 months later')+'</text>';
    cv.innerHTML='<svg viewBox="0 0 1000 320" role="img" aria-label="'+T('Clientes de Bitso: seis años al primer millón y menos de diez meses al segundo','Bitso customers: six years to the first million and less than ten months to the second')+'">'+o+'</svg><p class="small" style="margin-top:10px">'+T('Hitos públicos de Bitso, mayo de 2021. La forma de la curva entre hitos es ilustrativa.','Public Bitso milestones, May 2021. The shape of the curve between milestones is illustrative.')+'</p>';}

  /* ===== Calculadora ===== */
  var cl=$('#calc');
  function calc(){if(!cl)return;var loc=L()==='en'?'en-US':'es-MX';
    var nf=new Intl.NumberFormat(loc,{maximumFractionDigits:0}),n1=new Intl.NumberFormat(loc,{maximumFractionDigits:1});
    var g=function(n){return parseFloat(cl.querySelector('[name='+n+']').value)||0;},s=function(k,v){var e=cl.querySelector('[data-o='+k+']');if(e)e.innerHTML=v;},sv=function(k,v){var e=cl.querySelector('[data-v='+k+']');if(e)e.textContent=v;};
    var inv=g('inv'),cli=g('cli'),arpu=g('arpu'),mg=g('mg')/100,churn=g('churn')/100;
    sv('inv','$'+nf.format(inv));sv('cli',nf.format(cli));sv('arpu','$'+nf.format(arpu));sv('mg',g('mg')+'%');sv('churn',g('churn')+'%');
    var cac=cli>0?inv/cli:0,gm=arpu*mg,life=churn>0?1/churn:0,ltv=gm*life,ratio=cac>0?ltv/cac:0,pb=gm>0?cac/gm:0;
    var st=document.querySelector('[data-o2=story]');
    if(st)st.textContent=cli>0&&gm>0?T('Invertimos $'+nf.format(inv)+' al mes y sumamos '+nf.format(cli)+' clientes nuevos, con un costo de $'+nf.format(cac)+' por cliente. Cada uno deja $'+nf.format(gm)+' de margen al mes: recuperamos lo invertido en '+n1.format(pb)+' meses y cada peso regresa '+n1.format(ratio)+' veces.','We invest $'+nf.format(inv)+' a month and add '+nf.format(cli)+' new customers at $'+nf.format(cac)+' each. Each one leaves $'+nf.format(gm)+' of margin a month: we earn it back in '+n1.format(pb)+' months and every dollar returns '+n1.format(ratio)+' times.'):'—';
    s('cac','$'+nf.format(cac));s('ltv','$'+nf.format(ltv));
    s('life',churn>0?T('vida promedio de ','average life of ')+n1.format(life)+(life===1?T(' mes',' month'):T(' meses',' months')):'—');
    s('ratio','<span class="'+(ratio>=3?'good':(ratio>=1?'meh':'bad'))+'">'+n1.format(ratio)+T(' a 1',' to 1')+'</span>');
    s('pb','<span class="'+(pb<=12?'good':(pb<=24?'meh':'bad'))+'">'+n1.format(pb)+T(' meses',' months')+'</span>');
    s('v',ratio>=3&&pb<=12?T('Cada peso en adquisición regresa en menos de un año y deja margen para escalar.','Every dollar in acquisition comes back in under a year and leaves room to scale.'):(ratio>=1?T('Recuperan lo invertido, pero el margen es corto. Antes de escalar la pauta, suban retención o margen, o bajen el CAC.','You recover the spend, but the margin is thin. Before scaling ads, raise retention or margin, or lower CAC.'):T('Hoy cada cliente cuesta más de lo que deja. Escalar la pauta así acelera la quema de caja.','Today each customer costs more than it brings in. Scaling ads like this speeds up cash burn.')));}
  if(cl)$$('input',cl).forEach(function(i){i.addEventListener('input',calc);});
  $$('[data-copy]').forEach(function(b){b.addEventListener('click',function(){var p=document.querySelector('[data-o2=story]');if(!p)return;
    var done=function(){var o=b.textContent;b.textContent=T('Copiada','Copied');setTimeout(function(){b.textContent=o;},1600);};
    try{navigator.clipboard.writeText(p.textContent).then(done,function(){});}catch(e){}});});

  function renderAll(){nums();sonar();ready();table();who();picker();curve();calc();}

  /* arranque */
  if(L()==='en')swapStatic();
  renderAll();paint();
  var h=HASH0.match(/^#s-(.+)$/);
  if(h){var m=W.filter(function(x){return slug(x.d)===h[1];})[0];if(m)setTimeout(function(){pick(m.d,true);},60);}  window.__wt={W:W,NOSITE:NOSITE,actions:actions,T:T};
})();

/* Checklist: se guarda en este navegador */
(function(){
  var box=document.getElementById('checklist');if(!box)return;
  var ins=[].slice.call(box.querySelectorAll('input[type=checkbox]')),K='wt-check',saved={};
  try{saved=JSON.parse(localStorage.getItem(K)||'{}')||{};}catch(e){saved={};}
  function upd(){var n=ins.filter(function(i){return i.checked;}).length;
    document.getElementById('ckn').textContent=n;document.getElementById('ckt').textContent=ins.length;
    document.getElementById('ckfill').style.width=(n/ins.length*100)+'%';}
  ins.forEach(function(i){i.checked=!!saved[i.value];i.addEventListener('change',function(){saved[i.value]=i.checked;
    try{localStorage.setItem(K,JSON.stringify(saved));}catch(e){}upd();});});
  upd();
})();


/* ===== Animaciones: entrada por sección, conteos y dibujos ===== */
(function(){
  var H=document.documentElement;if(!H.classList.contains('anim'))return;window.__wtAnim=1;
  var GRID='.cols > div,.chain > li,.tl > li,.leaks > li,.big4 > div,.ckgrid > .ck,.press > li,.strip > figure,.trio > div,.stages > *,.case-n > li,.fnums > span,.who,.ready > .rd,.cta > a,.jump > *,.facts > li,.qs > li,.steps3 > li,.flow > li,.evmap > div,.rules > li,.lanes > .lane,.geoflow > div,.cycle > li,.brow,.trio3 > li,.acq2 > .acq,.agenda > li,.fnl > li,.hslist > li,.gantt li,.route > li,.ofl > .col,.tecl > li,.rl > li,.fx3 > div,.tri > div,.sr,.recs > li';
  var SKIP={'hero-media':1,'hero-shade':1,'note':1};
  var secs=[].slice.call(document.querySelectorAll('.sec'));
  secs.forEach(function(s){
    if(s.id==='inicio'||s.hasAttribute('data-scrolly'))return;
    var items=[].slice.call(s.querySelectorAll(GRID)),parents=[];
    items.forEach(function(x){if(parents.indexOf(x.parentNode)<0)parents.push(x.parentNode);});
    var list=[];
    [].slice.call(s.children).forEach(function(c){
      if(SKIP[c.className]||c.classList.contains('note'))return;
      if(parents.indexOf(c)>=0){[].slice.call(c.children).forEach(function(k){if(items.indexOf(k)>=0)list.push(k);});return;}
      var inner=[].slice.call(c.querySelectorAll(GRID));
      if(inner.length&&c.classList.contains('hero')){[].slice.call(c.children).forEach(function(k){list.push(k);});return;}
      list.push(c);
    });
    list.forEach(function(el,i){el.classList.add('rv');el.style.setProperty('--i',Math.min(i,12));});
  });
  function fmt(v,dec,sep){var s=v.toFixed(dec);if(sep){var p=s.split('.');p[0]=p[0].replace(/\B(?=(\d{3})+(?!\d))/g,',');s=p.join('.');}return s;}
  function count(el,dur){
    if(el.querySelector('[data-n]'))return;
    var t=el.firstChild&&el.firstChild.nodeType===3?el.firstChild:null;if(!t)return;
    var m=t.nodeValue.match(/^(\D*?)([\d][\d,]*(?:\.\d+)?)(.*)$/);if(!m)return;
    var raw=m[2],sep=raw.indexOf(',')>=0,num=parseFloat(raw.replace(/,/g,'')),dec=(raw.split('.')[1]||'').length,orig=t.nodeValue,t0=null;
    function step(ts){if(!t0)t0=ts;var k=Math.min(1,(ts-t0)/dur),e=1-Math.pow(1-k,3);
      t.nodeValue=m[1]+fmt(num*e,dec,sep)+m[3];if(k<1)requestAnimationFrame(step);else t.nodeValue=orig;}
    requestAnimationFrame(step);
  }
  function money(v){return v>=1e6?(Math.round(v/1e5)/10).toString().replace(/\.0$/,'')+'M':Math.round(v/1e3)+'K';}
  function jump(s){var to=s.querySelector('.jump .to strong');if(!to)return;var orig=to.textContent,t0=null,a=6000,b=3000000;
    to.textContent='USD 6K';
    setTimeout(function(){requestAnimationFrame(function st(ts){if(!t0)t0=ts;var k=Math.min(1,(ts-t0)/1700),e=k*k*k;
      var v=a*Math.pow(b/a,e);to.textContent='USD '+money(v);if(k<1)requestAnimationFrame(st);else{to.textContent=orig;to.classList.add('land');}});},650);}
  var CNT='.big4 strong,.big4 [data-n],.case-n strong,.fnums strong,.rd strong,.res div > strong';
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var s=e.target;
      if(s.classList.contains('in'))return;s.classList.add('in');io.unobserve(s);
      [].slice.call(s.querySelectorAll(CNT)).forEach(function(el,i){setTimeout(function(){count(el,1300);},250+i*90);});
      if(s.id==='bitso')jump(s);
      if(s.id==='tabla')[].slice.call(s.querySelectorAll('.mx tbody tr')).forEach(function(r,i){r.style.setProperty('--r',i);});
    });},{threshold:.18});
  secs.forEach(function(s){io.observe(s);});
  // Al reordenar la tabla, las barras vuelven a crecer en cascada
  var mt=document.getElementById('matrix');
  if(mt&&window.MutationObserver)new MutationObserver(function(){[].slice.call(mt.querySelectorAll('tbody tr')).forEach(function(r,i){r.style.setProperty('--r',i);});}).observe(mt,{childList:true,subtree:true});
})();


/* ===== Secciones por pasos: una cosa por scroll ===== */
(function(){
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  [].slice.call(document.querySelectorAll('[data-scrolly]')).forEach(function(sec){
    var items=[].slice.call(sec.querySelectorAll('.st')),n=items.length,btns=[].slice.call(sec.querySelectorAll('.srail button')),cnt=sec.querySelector('.cnt b'),last=-1;
    if(!n)return;
    sec.classList.add('scrolly');sec.style.setProperty('--n',n);
    for(var k=1;k<n;k++){var a=document.createElement('span');a.className='snap';a.style.top='calc('+k+' * var(--step))';a.setAttribute('aria-hidden','true');sec.appendChild(a);}
    function stepH(){return innerHeight*.7;}
    function top(){return scrollY+sec.getBoundingClientRect().top;}
    function idx(){var p=(scrollY-top())/stepH();return Math.max(0,Math.min(n-1,Math.floor(p+.5)));}
    function paint(){var i=idx();if(i===last)return;last=i;
      items.forEach(function(it,k){it.classList.toggle('on',k===i);it.classList.toggle('past',k<i);it.setAttribute('aria-hidden',k===i?'false':'true');});
      btns.forEach(function(b,k){b.classList.toggle('on',k===i);b.classList.toggle('done',k<i);});
      if(cnt)cnt.textContent=('0'+(i+1)).slice(-2);
      if(sec.getBoundingClientRect().top<innerHeight*.6)sec.classList.add('in');}
    function goTo(i){scrollTo({top:top()+i*stepH()+1,behavior:reduce?'auto':'smooth'});}
    btns.forEach(function(b,k){b.addEventListener('click',function(){goTo(k);});});
    sec.__step=function(d){var r=sec.getBoundingClientRect();if(r.top>innerHeight*.4)return false;var i=idx()+d;if(i<0||i>n-1)return false;goTo(i);return true;};
    addEventListener('scroll',paint,{passive:true});addEventListener('resize',function(){last=-1;paint();});paint();
  });
})();

/* QR del cierre: se dibuja con qrcodejs desde cdnjs; si no carga, queda el link */
(function(){
  var box=document.getElementById('qr');if(!box)return;
  var sc=document.createElement('script');sc.src='https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js';sc.async=true;
  sc.onload=function(){try{new QRCode(box,{text:'https://alexisoubran.com/whale-tank/#ficha',width:260,height:260,colorDark:'#00080B',colorLight:'#F2F1EA',correctLevel:QRCode.CorrectLevel.M});}catch(e){}};
  sc.onerror=function(){box.style.display='none';};
  document.body.appendChild(sc);
})();


/* Trabajemos juntos: mensaje listo por WhatsApp o email, y eventos para medir los clics */
(function(){
  var api=window.__wt;if(!api)return;var T=api.T;
  var sel=document.getElementById('of-s'),plan=document.getElementById('of-p'),wa=document.getElementById('of-wa'),ml=document.getElementById('of-mail');
  if(!sel)return;
  function dl(o){try{(window.dataLayer=window.dataLayer||[]).push(o);}catch(e){}}
  function fill(){var v=sel.value;sel.innerHTML='';
    api.W.concat(api.NOSITE).forEach(function(x){var o=document.createElement('option');o.value=x.d||x.n;o.textContent=x.n;sel.appendChild(o);});
    var o=document.createElement('option');o.value='otra';o.textContent=T('Otra startup','Another startup');sel.appendChild(o);if(v)sel.value=v;}
  var PL={fee:['por fee','on a fee'],equity:['por equity','for equity'],mixto:['con un esquema mixto','on a hybrid deal'],nose:['y todavía no sé el esquema','and not sure about the deal yet']};
  function msg(){var x=api.W.filter(function(y){return y.d===sel.value;})[0]||api.NOSITE.filter(function(y){return y.n===sel.value;})[0];
    var n=x?x.n:T('nuestra startup','our startup'),p=PL[plan.value]||PL.nose;
    var m=T('Hola Alexis, soy de '+n+' (Whale Tank 2026). Nos interesa trabajar contigo '+p[0]+'.','Hi Alexis, I’m from '+n+' (Whale Tank 2026). We’d like to work with you '+p[1]+'.');
    var q=x&&x.d?api.actions(x):[];if(q.length)m+='\n\n'+T('Nuestros quick wins:','Our quick wins:')+'\n'+q.map(function(s,i){return (i+1)+'. '+s;}).join('\n');
    return m;}
  function upd(){var m=msg();wa.href='https://wa.me/525539013827?text='+encodeURIComponent(m);
    ml.href='mailto:alexis@minimalist.mx?subject='+encodeURIComponent('Whale Tank 2026 · '+sel.options[sel.selectedIndex].text)+'&body='+encodeURIComponent(m);}
  fill();upd();sel.addEventListener('change',upd);plan.addEventListener('change',upd);
  document.addEventListener('wt:lang',function(){fill();upd();});
  [wa,ml].forEach(function(a){a.addEventListener('click',function(){dl({event:'wt_lead',channel:a===wa?'whatsapp':'email',plan:plan.value,startup:sel.value});});});
  document.querySelectorAll('.octa').forEach(function(b){b.addEventListener('click',function(){var p=b.getAttribute('data-plan').split(' ')[0];plan.value=p;upd();
    dl({event:'wt_plan_click',plan:p});document.getElementById('oform').scrollIntoView({behavior:'smooth',block:'center'});});});
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('.fcta-in');if(!a)return;sel.value=a.getAttribute('data-d');upd();dl({event:'wt_cta',where:'ficha',startup:sel.value});});
  var f=document.querySelector('.fcta');
  if(f){f.addEventListener('click',function(){dl({event:'wt_cta',where:'flotante'});});
    var hide=['inicio','trabajemos','cierre'].map(function(id){return document.getElementById(id);}).filter(Boolean);
    function vis(){var on=hide.some(function(s){var r=s.getBoundingClientRect();return r.top<innerHeight*.8&&r.bottom>innerHeight*.2;});f.classList.toggle('on',!on);}
    addEventListener('scroll',vis,{passive:true});vis();}
})();
