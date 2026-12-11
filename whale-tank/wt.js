/* Whale Tank 2026 · navegación, sonar, tabla, fichas, curva y calculadora */
(function(){
  var W=window.WT||[];
  var $=function(s,r){return (r||document).querySelector(s);}, $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s));};
  var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
  var slug=function(d){return d.replace(/\W+/g,'-');};
  var col=function(a){return a>=75?'var(--ok)':(a>=60?'var(--amber)':'var(--coral)');};
  var cnt=function(k,v){return W.filter(function(x){return x.f[k]===v;}).length;};
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* números calculados de los datos */
  var nums={pixel:cnt('px','y'),noan:cnt('an','n'),noidx:cnt('idx','n'),nosch:cnt('sch','n')};
  $$('[data-n]').forEach(function(el){var k=el.getAttribute('data-n');if(nums[k]!=null)el.textContent=nums[k];});

  /* ===== Navegación ===== */
  var secs=$$('.sec'), links=$$('.rail li a'), rail=$('#rail'), scrim=$('#scrim');
  var chs=links.map(function(a){return a.getAttribute('href').slice(1);});
  function cur(){var y=innerHeight*.4,i=0;secs.forEach(function(s,k){if(s.getBoundingClientRect().top<=y)i=k;});return i;}
  function paint(){var i=cur(),ch=secs[i].getAttribute('data-ch'),ci=chs.indexOf(ch);
    links.forEach(function(a,k){a.classList.toggle('now',k===ci);a.classList.toggle('past',k<ci);if(k===ci)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');});
    var d=secs.length>1?i/(secs.length-1):0;rail.style.setProperty('--depth',d);
    var mn=$('#mnow');if(mn&&ci>-1)mn.textContent=links[ci].textContent;var mp=$('#mprog');if(mp)mp.style.width=(d*100)+'%';}
  addEventListener('scroll',paint,{passive:true});paint();
  function go(n){var i=Math.max(0,Math.min(secs.length-1,cur()+n));secs[i].scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});}
  document.addEventListener('keydown',function(e){var t=e.target.tagName;if(t==='INPUT'||t==='TEXTAREA'||t==='SELECT'||e.metaKey||e.ctrlKey||e.altKey)return;
    if(['ArrowDown','PageDown',' ','ArrowRight'].indexOf(e.key)>-1&&!(t==='BUTTON'&&e.key===' ')){e.preventDefault();go(1);}
    else if(['ArrowUp','PageUp','ArrowLeft'].indexOf(e.key)>-1){e.preventDefault();go(-1);}
    else if(e.key==='f'||e.key==='F')fs();else if(e.key==='n'||e.key==='N')notes();});
  function fs(){if(!document.fullscreenElement){var r=document.documentElement;(r.requestFullscreen||r.webkitRequestFullscreen||function(){}).call(r);}else document.exitFullscreen();}
  function notes(){var on=document.body.classList.toggle('notes');var b=$('[data-notes]');if(b)b.setAttribute('aria-pressed',on);}
  var b;if(b=$('[data-fs]'))b.addEventListener('click',fs);if(b=$('[data-notes]'))b.addEventListener('click',notes);
  if(location.search.indexOf('notas')>-1)notes();
  function drawer(o){rail.classList.toggle('open',o);scrim.classList.toggle('on',o);}
  if(b=$('#mopen'))b.addEventListener('click',function(){drawer(true);});
  scrim.addEventListener('click',function(){drawer(false);});
  links.forEach(function(a){a.addEventListener('click',function(){drawer(false);});});

  /* ===== Sonar ===== */
  var so=$('#sonar');
  if(so){var R=50,rings=[25,50,75,100],svg='<svg viewBox="-55 -55 110 110" aria-hidden="true">';
    rings.forEach(function(p){svg+='<circle r="'+(R*p/100)+'" fill="none" stroke="rgba(234,228,214,'+(p===100?.22:.12)+')" stroke-width=".3"/>';});
    svg+='<line x1="-50" x2="50" y1="0" y2="0" stroke="rgba(234,228,214,.08)" stroke-width=".25"/><line y1="-50" y2="50" x1="0" x2="0" stroke="rgba(234,228,214,.08)" stroke-width=".25"/>';
    svg+='<circle r="2.2" fill="#D14414"/>';
    [['40%',100],['55%',75],['70%',50],['85%',25]].forEach(function(l){svg+='<text x="1.4" y="'+(-(R*l[1]/100)-1.2)+'" font-size="2.6" fill="rgba(234,228,214,.5)" font-family="Sora,sans-serif">'+l[0]+'</text>';});
    so.insertAdjacentHTML('beforeend',svg+'</svg>');
    var n=W.length;
    W.forEach(function(x,i){var ang=(i/n)*Math.PI*2+0.35+(i%2?0.12:0),r=Math.min(R*.97,Math.max(R*.12,R*(100-x.aeo)/60));
      var px=50+Math.sin(ang)*r,py=50-Math.cos(ang)*r,hasAn=x.f.an==='y';
      var bt=document.createElement('button');bt.type='button';bt.className='blip'+(hasAn?'':' hollow');
      bt.style.left=px+'%';bt.style.top=py+'%';bt.style.setProperty('--c',hasAn?'var(--ok)':'var(--coral)');
      bt.setAttribute('aria-label',x.n+': '+x.aeo+'% de visibilidad'+(hasAn?'':', sin analítica'));
      bt.innerHTML='<span class="tip">'+esc(x.n)+' · '+x.aeo+'%</span>';
      bt.addEventListener('click',function(){pick(x.d,true);});
      bt.dataset.delay=((ang%(Math.PI*2))/(Math.PI*2));so.appendChild(bt);});
    var start=function(){if(reduce){$$('.blip',so).forEach(function(e){e.classList.add('on');});return;}
      so.classList.add('run');$$('.blip',so).forEach(function(e){setTimeout(function(){e.classList.add('on');},300+parseFloat(e.dataset.delay)*2700);});};
    if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){start();io.disconnect();}},{threshold:.3});io.observe(so);}else start();}

  /* ===== Tabla ===== */
  var COLS=[['idx','Se puede indexar'],['an','Analítica'],['gtm','Tag Manager'],['px','Pixel de anuncios'],['crm','CRM o email'],['sch','Datos estructurados'],['llm','llms.txt'],['smp','Sitemap']];
  var word={y:'activo',m:'parcial',n:'por activar'};
  var mt=$('#matrix'),order='aeo';
  function table(){if(!mt)return;var rows=W.slice().sort(order==='aeo'?function(a,b){return b.aeo-a.aeo;}:function(a,b){return a.n.localeCompare(b.n,'es');});
    var h='<thead><tr><th>Startup</th><th>Visibilidad</th>'+COLS.map(function(c){return '<th>'+c[1]+'</th>';}).join('')+'</tr></thead><tbody>';
    rows.forEach(function(x){h+='<tr tabindex="0" data-d="'+esc(x.d)+'"><td><b>'+esc(x.n)+'</b><small>'+esc(x.d)+'</small></td><td class="aeo"><span class="bar2"><b>'+x.aeo+'%</b><i><em style="width:'+x.aeo+'%;--c:'+col(x.aeo)+'"></em></i></span></td>'+
      COLS.map(function(c){var v=x.f[c[0]];return '<td><span class="s '+v+'" role="img" aria-label="'+c[1]+': '+word[v]+'"></span></td>';}).join('')+'</tr>';});
    h+='<tr class="nosite"><td><b>Infinity Food Systems</b><small>todavía sin sitio</small></td><td class="aeo">—</td>'+COLS.map(function(){return '<td><span class="s n"></span></td>';}).join('')+'</tr>';
    mt.innerHTML=h+'</tbody>';
    $$('tr[data-d]',mt).forEach(function(tr){var f=function(){pick(tr.getAttribute('data-d'),true);};tr.addEventListener('click',f);tr.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();f();}});});}
  $$('[data-sort]').forEach(function(bt){bt.addEventListener('click',function(){order=bt.getAttribute('data-sort');$$('[data-sort]').forEach(function(o){o.setAttribute('aria-pressed',o===bt);});table();});});
  table();

  /* ===== Listas por condición ===== */
  $$('[data-who]').forEach(function(el){var p=el.getAttribute('data-who').split(':');
    var l=W.filter(function(x){return x.f[p[0]]===p[1];});
    el.innerHTML=l.length?l.map(function(x){return '<a href="#ficha" data-d="'+esc(x.d)+'">'+esc(x.n)+'</a>';}).join(''):'<span class="small">Ninguna todavía.</span>';
    $$('a',el).forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();pick(a.getAttribute('data-d'),true);});});});

  /* ===== Fichas ===== */
  function actions(x){var f=x.f,a=[];
    if(f.idx==='n')a.push('Quitar el bloqueo de indexación (noindex o robots.txt). Hoy Google y las IA no muestran el sitio.');
    if(f.idx==='m')a.push('Revisar la indexabilidad: canonical, robots.txt y meta robots.');
    if(f.ssr==='n')a.push('Servir el contenido renderizado en servidor. Los bots reciben la página casi vacía.');
    if(f.an==='n')a.push('Instalar GA4 o PostHog con los eventos que valen: registro, lead y compra.');
    if(f.an==='m')a.push('Pasar de analítica de tráfico a GA4 con eventos de conversión.');
    if(f.gtm==='n')a.push('Centralizar la medición en Google Tag Manager.');
    if(f.px==='n')a.push(x.kind==='b2b'?'Activar el Insight Tag de LinkedIn y el pixel de Meta con API de conversiones antes de pautar.':'Activar el pixel de Meta con API de conversiones y el de TikTok antes de pautar.');
    if(f.crm==='n')a.push(x.kind==='b2b'?'Conectar el formulario a un CRM para medir de lead a cliente y el ciclo de venta.':'Capturar email o WhatsApp desde el primer contacto para medir recompra y LTV.');
    if(f.sch!=='y')a.push('Agregar datos estructurados JSON-LD: Organization, Product o Service y FAQ.');
    if(f.llm==='n')a.push('Publicar /llms.txt con el resumen de la empresa para los asistentes de IA.');
    if(f.smp!=='y')a.push('Publicar sitemap.xml y referenciarlo en robots.txt.');
    if(f.og==='n')a.push('Completar Open Graph para que el link se vea bien al compartirlo.');
    if(a.length<3)a.push('Agregar fechas de publicación y autoría al contenido para ganar citas en IA.');
    return a.slice(0,3);}
  var LBL=[['idx','Indexable'],['an','Analítica'],['gtm','Tag Manager'],['px','Pixel'],['crm','CRM o email'],['sch','Datos estructurados'],['llm','llms.txt'],['smp','Sitemap']];
  var pl=$('#plist'),dt=$('#detail'),sel=null;
  function gauge(a){var r=42,c=2*Math.PI*r,o=c*(1-a/100);
    return '<div class="gauge"><svg viewBox="0 0 104 104" aria-hidden="true"><circle cx="52" cy="52" r="'+r+'" fill="none" stroke="rgba(234,228,214,.12)" stroke-width="9"/><circle cx="52" cy="52" r="'+r+'" fill="none" stroke="'+col(a)+'" stroke-width="9" stroke-linecap="round" stroke-dasharray="'+c.toFixed(1)+'" stroke-dashoffset="'+o.toFixed(1)+'" transform="rotate(-90 52 52)"/><text x="52" y="60" text-anchor="middle" font-family="Bodoni Moda,serif" font-weight="500" font-size="26" fill="#F2F1EA">'+a+'</text></svg><small>visibilidad en IA</small></div>';}
  function show(d){var x=W.filter(function(z){return z.d===d;})[0];if(!x||!dt)return;sel=d;
    $$('button',pl).forEach(function(bt){var on=bt.getAttribute('data-d')===d;bt.setAttribute('aria-selected',on);bt.tabIndex=on?0:-1;});
    var mk={y:'●',m:'◐',n:'○'};
    dt.innerHTML='<div class="top"><div>'+(x.tif?'<img class="slogo" src="/whale-tank/tif/logos/'+x.tif+'-blanco.webp" alt="">':'')+'<h3'+(x.tif?' class="sr"':'')+'>'+esc(x.n)+'</h3><a class="url" href="https://'+esc(x.d)+'" target="_blank" rel="noopener">'+esc(x.d)+'</a>'+(x.tif?'<a class="tiflink" href="https://tuluminnovationfest.com/whale-tank/'+x.tif+'/" target="_blank" rel="noopener">Su página en Whale Tank</a>':'')+'<p class="what">'+esc(x.what)+'</p>'+(x.raise_&&x.raise_!=='—'?'<span class="raise">'+esc(x.raise_)+'</span>':'')+'</div>'+gauge(x.aeo)+'</div>'+
      '<div class="checks">'+LBL.map(function(l){var v=x.f[l[0]];return '<span class="'+v+'"><i class="s '+v+'" aria-hidden="true"></i>'+l[1]+'<span class="sr" style="position:absolute;left:-9999px">: '+word[v]+'</span></span>';}).join('')+'</div>'+
      '<div class="todo"><p>Por activar, en este orden</p><ol>'+actions(x).map(function(s){return '<li>'+esc(s)+'</li>';}).join('')+'</ol></div>';
    try{history.replaceState(null,'','#s-'+slug(d));}catch(e){}}
  function pick(d,scroll){show(d);if(scroll){var f=$('#ficha');if(f)f.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});}}
  if(pl){pl.innerHTML=W.map(function(x){return '<button type="button" role="tab" data-d="'+esc(x.d)+'" style="--c:'+col(x.aeo)+'"><span>'+esc(x.n)+'</span><b>'+x.aeo+'</b></button>';}).join('');
    $$('button',pl).forEach(function(bt,i,all){bt.addEventListener('click',function(){show(bt.getAttribute('data-d'));});
      bt.addEventListener('keydown',function(e){var k=e.key,j=null;if(k==='ArrowDown'||k==='ArrowRight')j=Math.min(all.length-1,i+1);if(k==='ArrowUp'||k==='ArrowLeft')j=Math.max(0,i-1);
        if(j!=null){e.preventDefault();e.stopPropagation();all[j].focus();show(all[j].getAttribute('data-d'));}});});
    var h=location.hash.match(/^#s-(.+)$/),first=W[0]&&W[0].d;
    if(h){var m=W.filter(function(x){return slug(x.d)===h[1];})[0];if(m){show(m.d);setTimeout(function(){pick(m.d,true);},50);}else show(first);}else show(first);}

  /* ===== Curva de Bitso ===== */
  var cv=$('#curve');
  if(cv){var L=40,Rr=980,T=24,B=280,X=function(y){return L+(Rr-L)*(y-2014)/(2021.6-2014);},Y=function(m){return B-(B-T)*m/2.2;};
    var pts=[[2014,0],[2016,.08],[2018,.3],[2019,.55],[2020,.8],[2020.55,1],[2020.9,1.25],[2021.15,1.6],[2021.35,2]];
    var d='M'+X(pts[0][0])+' '+Y(pts[0][1]);for(var i=1;i<pts.length;i++){var a=pts[i-1],q=pts[i],mx=(X(a[0])+X(q[0]))/2;d+=' C'+mx+' '+Y(a[1])+' '+mx+' '+Y(q[1])+' '+X(q[0])+' '+Y(q[1]);}
    var o='<defs><linearGradient id="cg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#D14414" stop-opacity=".32"/><stop offset="1" stop-color="#D14414" stop-opacity="0"/></linearGradient></defs>';
    o+='<rect x="'+X(2016)+'" y="'+T+'" width="'+(Rr-X(2016))+'" height="'+(B-T)+'" fill="rgba(209,68,20,.07)" rx="12"/>';
    o+='<text x="'+(X(2016)+16)+'" y="'+(T+28)+'" font-size="14" fill="#E97A43" font-family="Sora,sans-serif" font-weight="600">Con Minimalist en el equipo</text>';
    o+='<line x1="'+L+'" x2="'+Rr+'" y1="'+B+'" y2="'+B+'" stroke="rgba(234,228,214,.2)"/>';
    [2014,2016,2018,2019,2020,2021].forEach(function(y){o+='<text x="'+X(y)+'" y="'+(B+26)+'" text-anchor="middle" font-size="14" fill="#A7B1AA" font-family="Sora,sans-serif">'+y+'</text>';});
    o+='<path d="'+d+' L'+X(2021.35)+' '+B+' L'+X(2014)+' '+B+' Z" fill="url(#cg)"/><path d="'+d+'" fill="none" stroke="#E97A43" stroke-width="4" stroke-linecap="round"/>';
    o+='<circle cx="'+X(2020.55)+'" cy="'+Y(1)+'" r="7" fill="#F2F1EA"/><text x="'+(X(2020.55)-16)+'" y="'+(Y(1)+5)+'" text-anchor="end" font-size="15" fill="#F2F1EA" font-family="Sora,sans-serif" font-weight="600">1 millón de clientes, a los 6 años</text>';
    o+='<circle cx="'+X(2021.35)+'" cy="'+Y(2)+'" r="9" fill="#E97A43"/><text x="'+(X(2021.35)-18)+'" y="'+(Y(2)+5)+'" text-anchor="end" font-size="15" fill="#E97A43" font-family="Sora,sans-serif" font-weight="600">2 millones, menos de 10 meses después</text>';
    cv.innerHTML='<svg viewBox="0 0 1000 320" role="img" aria-label="Clientes de Bitso: seis años al primer millón y menos de diez meses al segundo">'+o+'</svg><p class="small" style="margin-top:10px">Hitos públicos de Bitso, mayo de 2021. La forma de la curva entre hitos es ilustrativa.</p>';}

  /* ===== Calculadora ===== */
  var cl=$('#calc');
  if(cl){var nf=new Intl.NumberFormat('es-MX',{maximumFractionDigits:0}),n1=new Intl.NumberFormat('es-MX',{maximumFractionDigits:1});
    var g=function(n){return parseFloat(cl.querySelector('[name='+n+']').value)||0;},s=function(k,v){var e=cl.querySelector('[data-o='+k+']');if(e)e.innerHTML=v;},sv=function(k,v){var e=cl.querySelector('[data-v='+k+']');if(e)e.textContent=v;};
    var run=function(){var inv=g('inv'),cli=g('cli'),arpu=g('arpu'),mg=g('mg')/100,churn=g('churn')/100;
      sv('inv','$'+nf.format(inv));sv('cli',nf.format(cli));sv('arpu','$'+nf.format(arpu));sv('mg',g('mg')+'%');sv('churn',g('churn')+'%');
      var cac=cli>0?inv/cli:0,gm=arpu*mg,life=churn>0?1/churn:0,ltv=gm*life,ratio=cac>0?ltv/cac:0,pb=gm>0?cac/gm:0;
      s('cac','$'+nf.format(cac));s('ltv','$'+nf.format(ltv));s('life',churn>0?'vida promedio de '+n1.format(life)+(life===1?' mes':' meses'):'—');
      s('ratio','<span class="'+(ratio>=3?'good':(ratio>=1?'meh':'bad'))+'">'+n1.format(ratio)+' a 1</span>');
      s('pb','<span class="'+(pb<=12?'good':(pb<=24?'meh':'bad'))+'">'+n1.format(pb)+' meses</span>');
      s('v',ratio>=3&&pb<=12?'Cada peso en adquisición regresa en menos de un año y deja margen para escalar.':(ratio>=1?'Recuperan lo invertido, pero el margen es corto. Antes de escalar la pauta, suban retención o margen, o bajen el CAC.':'Hoy cada cliente cuesta más de lo que deja. Escalar la pauta así acelera la quema de caja.'));};
    $$('input',cl).forEach(function(i){i.addEventListener('input',run);});run();}
})();
