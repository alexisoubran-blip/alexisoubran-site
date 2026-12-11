/* Whale Tank 2026 · gráficas, matriz, fichas y calculadora */
(function(){
  var W=window.WT||[], $=function(s,r){return (r||document).querySelector(s);}, $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s));};
  var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
  var cnt=function(k,v){return W.filter(function(x){return x.f[k]===v;}).length;};
  var avg=Math.round(W.reduce(function(a,x){return a+x.aeo;},0)/(W.length||1));

  /* números que se calculan de los datos */
  var nums={total:W.length,avg:avg+'%',pixel:cnt('px','y'),noan:cnt('an','n'),nogtm:cnt('gtm','n'),noidx:cnt('idx','n'),nosch:cnt('sch','n'),nollm:cnt('llm','n')};
  $$('[data-n]').forEach(function(el){var k=el.getAttribute('data-n');if(nums[k]!=null)el.textContent=nums[k];});

  /* ranking AEO */
  var rk=$('#rank');
  if(rk){rk.innerHTML=W.map(function(x){var c=x.aeo>=75?'hi':(x.aeo>=60?'mid':'lo');return '<div class="rk '+c+'"><span title="'+esc(x.d)+'">'+esc(x.n)+'</span><i><em style="--w:'+x.aeo+'%"></em></i><b>'+x.aeo+'%</b></div>';}).join('');}

  /* matriz */
  var COLS=[['idx','Se puede indexar'],['an','Analítica'],['gtm','Tag Manager'],['px','Pixel de anuncios'],['crm','CRM / email'],['sch','Datos estructurados'],['llm','llms.txt'],['smp','Sitemap']];
  var mk={y:'✓',m:'~',n:'✕'};
  var mt=$('#matrix');
  if(mt){var h='<table class="mx"><thead><tr><th>Startup</th><th>AEO</th>'+COLS.map(function(c){return '<th>'+c[1]+'</th>';}).join('')+'</tr></thead><tbody>';
    W.forEach(function(x){h+='<tr><td>'+esc(x.n)+'<small>'+esc(x.d)+'</small></td><td class="sc">'+x.aeo+'%</td>'+COLS.map(function(c){var v=x.f[c[0]];return '<td><span class="d '+v+'">'+mk[v]+'</span></td>';}).join('')+'</tr>';});
    h+='<tr><td>Infinity Food Systems<small>sin sitio todavía</small></td><td class="sc">—</td>'+COLS.map(function(){return '<td><span class="d n">✕</span></td>';}).join('')+'</tr>';
    mt.innerHTML=h+'</tbody></table>';}

  /* acciones por startup (en orden de prioridad) */
  function actions(x){var f=x.f,a=[];
    if(f.idx==='n')a.push('Quitar el bloqueo de indexación (noindex o robots.txt): hoy Google y las IA no muestran el sitio.');
    if(f.idx==='m')a.push('Revisar la indexabilidad (canonical, robots y meta robots).');
    if(f.ssr==='n')a.push('Servir el contenido renderizado en servidor: los bots reciben la página casi vacía.');
    if(f.an==='n')a.push('Instalar GA4 (o PostHog) con los eventos que valen: registro, lead, compra.');
    if(f.an==='m')a.push('Pasar de analítica de tráfico a GA4 con eventos de conversión.');
    if(f.gtm==='n')a.push('Centralizar la medición en Google Tag Manager.');
    if(f.px==='n')a.push(x.kind==='b2b'?'Activar Insight Tag de LinkedIn y pixel de Meta (con CAPI) antes de pautar.':'Activar pixel de Meta con CAPI y pixel de TikTok antes de pautar.');
    if(f.crm==='n'&&x.kind==='b2b')a.push('Conectar el formulario a un CRM para medir lead → cliente y el ciclo de venta.');
    if(f.crm==='n'&&x.kind==='b2c')a.push('Capturar email o WhatsApp desde el día uno para medir recompra y LTV.');
    if(f.sch!=='y')a.push('Agregar datos estructurados JSON-LD (Organization, Product o Service, FAQ).');
    if(f.llm==='n')a.push('Publicar /llms.txt con el resumen de la empresa para los asistentes de IA.');
    if(f.smp!=='y')a.push('Publicar sitemap.xml y referenciarlo en robots.txt.');
    if(f.og==='n')a.push('Completar Open Graph para que el link se vea bien al compartirlo.');
    if(!a.length)a.push('Agregar fechas de publicación y autoría (E-E-A-T) al contenido.');
    return a.slice(0,3);}

  var lbl={idx:'Indexable',an:'Analítica',gtm:'GTM',px:'Pixel',crm:'CRM',sch:'Schema',llm:'llms.txt',smp:'Sitemap'};
  var fx=$('#fichas');
  if(fx){fx.innerHTML=W.map(function(x){var col=x.aeo>=75?'var(--aq)':(x.aeo>=60?'var(--warn)':'var(--bad)');
      var tags=Object.keys(lbl).map(function(k){var v=x.f[k];return '<span class="'+(v==='y'?'y':(v==='n'?'n':''))+'">'+(v==='y'?'✓ ':(v==='n'?'✕ ':'~ '))+lbl[k]+'</span>';}).join('');
      var flags=[x.f.idx==='n'?'idx':'',x.f.an==='n'?'an':'',x.f.px==='n'?'px':'',x.f.sch!=='y'?'sch':''].join(' ');
      return '<article class="ficha" id="'+x.d.replace(/\W+/g,'-')+'" data-flags="'+flags+'"><header><div><h3>'+esc(x.n)+'</h3><a class="u" href="https://'+esc(x.d)+'" target="_blank" rel="noopener">'+esc(x.d)+'</a></div><div class="ring" style="--p:'+x.aeo+';--c:'+col+'"><b>'+x.aeo+'</b><small>AEO</small></div></header>'+
        '<p class="what">'+esc(x.what)+'</p>'+(x.raise_&&x.raise_!=='—'?'<p class="raise">'+esc(x.raise_)+'</p>':'')+
        '<div class="dots">'+tags+'</div><p class="tt">Por activar</p><ol>'+actions(x).map(function(s){return '<li>'+esc(s)+'</li>';}).join('')+'</ol></article>';}).join('');
    $$('.filter button').forEach(function(b){b.addEventListener('click',function(){$$('.filter button').forEach(function(o){o.classList.remove('on');});b.classList.add('on');var k=b.getAttribute('data-f');
      $$('.ficha',fx).forEach(function(c){c.style.display=(!k||c.getAttribute('data-flags').indexOf(k)>-1)?'':'none';});});});}

  /* curva Bitso (clientes): hitos públicos */
  var cv=$('#curve');
  if(cv){var L=60,R=960,T=30,B=300,X=function(y){return L+(R-L)*(y-2014)/(2021.6-2014);},Y=function(m){return B-(B-T)*m/2.2;};
    var pts=[[2014,0],[2016,.08],[2018,.3],[2019,.55],[2020,.8],[2020.55,1],[2020.9,1.25],[2021.15,1.6],[2021.35,2]];
    var d='M'+X(pts[0][0])+' '+Y(pts[0][1]);for(var i=1;i<pts.length;i++){var a=pts[i-1],b=pts[i],mx=(X(a[0])+X(b[0]))/2;d+=' C'+mx+' '+Y(a[1])+' '+mx+' '+Y(b[1])+' '+X(b[0])+' '+Y(b[1]);}
    var o='<defs><linearGradient id="g1" x1="0" x2="1"><stop offset="0" stop-color="#16b4ec"/><stop offset="1" stop-color="#2de2c4"/></linearGradient><linearGradient id="g2" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#16b4ec" stop-opacity=".28"/><stop offset="1" stop-color="#16b4ec" stop-opacity="0"/></linearGradient></defs>';
    o+='<line x1="'+L+'" x2="'+R+'" y1="'+B+'" y2="'+B+'" stroke="rgba(255,255,255,.15)"/>';
    [2014,2016,2018,2019,2020,2021].forEach(function(y){o+='<text x="'+X(y)+'" y="'+(B+24)+'" text-anchor="middle" font-size="13" fill="#a9b9c8">'+y+'</text>';});
    o+='<rect x="'+X(2018.9)+'" y="'+T+'" width="'+(R-X(2018.9))+'" height="'+(B-T)+'" fill="rgba(22,180,236,.06)" rx="10"/><text x="'+(X(2018.9)+12)+'" y="'+(B-14)+'" font-size="13" fill="#5fd3ff" font-weight="600">Minimalist en el equipo de growth →</text>';
    o+='<path d="'+d+' L'+X(2021.35)+' '+B+' L'+X(2014)+' '+B+' Z" fill="url(#g2)"/>';
    o+='<path class="cdraw" d="'+d+'" fill="none" stroke="url(#g1)" stroke-width="4" stroke-linecap="round"/>';
    o+='<circle cx="'+X(2020.55)+'" cy="'+Y(1)+'" r="7" fill="#16b4ec"/><text x="'+(X(2020.55)-14)+'" y="'+(Y(1)+4)+'" text-anchor="end" font-size="14" fill="#eef5fb" font-weight="600">1 millón de clientes · 6 años</text>';
    o+='<circle cx="'+X(2021.35)+'" cy="'+Y(2)+'" r="9" fill="#2de2c4"/><text x="'+(X(2021.35)-16)+'" y="'+(Y(2)+5)+'" text-anchor="end" font-size="14" fill="#eef5fb" font-weight="600">2 millones · menos de 10 meses después</text>';
    cv.innerHTML='<svg viewBox="0 0 1000 340" role="img" aria-label="Clientes de Bitso: seis años al primer millón y menos de diez meses al segundo">'+o+'</svg><p class="small" style="margin-top:8px">Hitos públicos de Bitso (mayo 2021). La forma de la curva entre hitos es ilustrativa.</p>';}

  /* calculadora LTV:CAC y payback */
  var cl=$('#calc');
  if(cl){var nf=new Intl.NumberFormat('es-MX',{maximumFractionDigits:0}),n1=new Intl.NumberFormat('es-MX',{maximumFractionDigits:1});
    var g=function(n){var x=parseFloat(cl.querySelector('[name='+n+']').value);return isNaN(x)?0:x;},s=function(k,v){var e=cl.querySelector('[data-o='+k+']');if(e)e.innerHTML=v;};
    var run=function(){var inv=g('inv'),cli=g('cli'),arpu=g('arpu'),mg=g('mg')/100,churn=g('churn')/100;
      var cac=cli>0?inv/cli:0,gm=arpu*mg,life=churn>0?1/churn:0,ltv=gm*life,ratio=cac>0?ltv/cac:0,pb=gm>0?cac/gm:0;
      s('cac','$'+nf.format(cac));s('ltv','$'+nf.format(ltv));s('life',churn>0?n1.format(life)+' meses de vida promedio':'—');
      s('ratio','<span class="'+(ratio>=3?'good':(ratio>=1?'meh':'bad'))+'">'+n1.format(ratio)+' : 1</span>');
      s('pb','<span class="'+(pb<=12?'good':(pb<=24?'meh':'bad'))+'">'+(pb?n1.format(pb)+' meses':'—')+'</span>');
      var v=!cac||!gm?'Completa los datos.':(ratio>=3&&pb<=12?'Cada peso en adquisición regresa en menos de un año y deja margen para escalar.':(ratio>=1?'El negocio recupera lo invertido, pero tarda: antes de escalar la pauta, sube retención o margen, o baja el CAC.':'Hoy cada cliente cuesta más de lo que deja. Escalar la pauta así acelera la quema de caja.'));
      s('v',v);};
    $$('input',cl).forEach(function(i){i.addEventListener('input',run);});run();}

  /* listas de startups por condición: data-who="campo:valor" */
  $$('[data-who]').forEach(function(el){var p=el.getAttribute('data-who').split(':');
    var l=W.filter(function(x){return x.f[p[0]]===p[1];});
    el.innerHTML=l.length?l.map(function(x){return '<span>'+esc(x.n)+'</span>';}).join(''):'<span>Ninguna</span>';});

  /* animaciones al entrar */
  if('IntersectionObserver' in window){document.documentElement.classList.add('fx');
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');var r=e.target.querySelector('.rank');if(r)r.classList.add('in');}});},{threshold:.18});
    $$('.slide').forEach(function(s){io.observe(s);});}
  else{$$('.rank').forEach(function(r){r.classList.add('in');});}
})();
