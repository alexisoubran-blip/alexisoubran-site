/* Interactivos del Programa Directivo Google Ads & Analytics */
(function(){
  var mx=new Intl.NumberFormat('es-MX',{style:'currency',currency:'MXN',maximumFractionDigits:0});
  var nf=new Intl.NumberFormat('es-MX',{maximumFractionDigits:0});
  function num(box,n){var el=box.querySelector('[name='+n+']');var x=parseFloat(el&&el.value);return isNaN(x)?0:x;}
  function set(box,k,v){var el=box.querySelector('[data-out='+k+']');if(el)el.innerHTML=v;}
  function store(box){var key='gads:'+box.id;var f=box.querySelectorAll('input,textarea,select');
    try{var s=JSON.parse(localStorage.getItem(key)||'{}');f.forEach(function(i){if(s[i.name]!=null&&s[i.name]!=='')i.value=s[i.name];});}catch(e){}
    return function(){var d={};f.forEach(function(i){d[i.name]=i.value;});try{localStorage.setItem(key,JSON.stringify(d));}catch(e){}};}

  /* copiar código */
  document.querySelectorAll('[data-copy-code]').forEach(function(b){b.addEventListener('click',function(){var t=b.closest('.codebox').querySelector('pre').innerText;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){b.textContent='Copiado ✓';setTimeout(function(){b.textContent='Copiar';},1600);}).catch(function(){});});});

  /* Calculadora de presupuesto (S1) */
  var bc=document.getElementById('calc-presupuesto');
  if(bc){var save=store(bc);var run=function(){
    var ticket=num(bc,'ticket'),margen=num(bc,'margen')/100,cr=num(bc,'cr')/100,cpc=num(bc,'cpc'),meta=num(bc,'meta');
    var cpaMax=ticket*margen,roasEq=margen>0?1/margen:0,clics=cr>0?meta/cr:0,mensual=clics*cpc,diario=mensual/30.4,cpa=cr>0?cpc/cr:0;
    set(bc,'cpamax',mx.format(cpaMax));set(bc,'roaseq',roasEq?roasEq.toFixed(2)+'×':'—');
    set(bc,'cpa',cr>0?mx.format(cpa):'—');set(bc,'clics',nf.format(clics));
    set(bc,'mensual',mx.format(mensual));set(bc,'diario',mx.format(diario));
    var ok=cpa>0&&cpaMax>0, gap=cpaMax-cpa;
    set(bc,'veredicto',!ok?'Completa los datos':(gap>=0?'El CPA esperado cabe en tu margen: hay '+mx.format(gap)+' de holgura por venta':'El CPA esperado supera tu margen por '+mx.format(-gap)+': sube la tasa de conversión o baja el CPC antes de escalar'));
    save();};bc.querySelectorAll('input').forEach(function(i){i.addEventListener('input',run);});run();}

  /* Constructor de RSA con vista previa (S1) */
  var rsa=document.getElementById('rsa');
  if(rsa){var saveR=store(rsa),k=0;
    var lim=function(i){return +i.getAttribute('maxlength')||+i.getAttribute('data-max')||30;};
    var heads=function(){return [].slice.call(rsa.querySelectorAll('[data-h]')).map(function(i){return i.value.trim();}).filter(Boolean);};
    var descs=function(){return [].slice.call(rsa.querySelectorAll('[data-d]')).map(function(i){return i.value.trim();}).filter(Boolean);};
    var esc=function(s){return s.replace(/[&<>]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c];});};
    var paint=function(){
      rsa.querySelectorAll('[data-h],[data-d],[data-p]').forEach(function(i){var c=i.parentNode.querySelector('.counter');if(c){var n=i.value.length,m=+i.getAttribute('data-max');c.textContent=n+'/'+m;c.classList.toggle('over',n>m);}});
      var h=heads(),d=descs(),dom=(rsa.querySelector('[name=dominio]').value||'tusitio.com').replace(/^https?:\/\//,'').replace(/\/$/,'');
      var p1=rsa.querySelector('[name=p1]').value,p2=rsa.querySelector('[name=p2]').value;
      var pick=function(arr,n){var out=[];for(var j=0;j<Math.min(n,arr.length);j++)out.push(arr[(k+j)%arr.length]);return out;};
      var pv=rsa.querySelector('.adprev');
      pv.querySelector('.url').textContent=dom+(p1?' › '+p1:'')+(p2?' › '+p2:'');
      pv.querySelector('.h').innerHTML=h.length?pick(h,3).map(esc).join(' | '):'<span style="color:#9aa0a6">Tus titulares aparecen aquí</span>';
      pv.querySelector('.d').innerHTML=d.length?pick(d,2).map(esc).join(' '):'<span style="color:#9aa0a6">Tus descripciones aparecen aquí</span>';
      saveR();};
    rsa.querySelectorAll('input').forEach(function(i){i.addEventListener('input',paint);});
    var nx=rsa.querySelector('[data-next]');if(nx)nx.addEventListener('click',function(){k++;paint();});
    paint();}

  /* Calculadora de ROAS y CRO (S2) */
  var rc=document.getElementById('calc-roas');
  if(rc){var saveC=store(rc);var runC=function(){
    var inv=num(rc,'inversion'),cpc=num(rc,'cpc'),cr=num(rc,'cr')/100,cr2=num(rc,'cr2')/100,ticket=num(rc,'ticket'),margen=num(rc,'margen')/100;
    var clics=cpc>0?inv/cpc:0;var f=function(c){var conv=clics*c,ventas=conv*ticket;return {conv:conv,ventas:ventas,roas:inv>0?ventas/inv:0,cpa:conv>0?inv/conv:0,util:ventas*margen-inv};};
    var a=f(cr),b=f(cr2);var eq=margen>0?1/margen:0;
    set(rc,'clics',nf.format(clics));set(rc,'eq',eq?eq.toFixed(2)+'×':'—');
    ['a','b'].forEach(function(s){var r=s==='a'?a:b;set(rc,s+'conv',nf.format(r.conv));set(rc,s+'roas',r.roas.toFixed(2)+'×');set(rc,s+'cpa',r.conv?mx.format(r.cpa):'—');
      set(rc,s+'util','<b style="color:'+(s==='b'?'#fff':(r.util>=0?'#188038':'#d93025'))+'">'+mx.format(r.util)+'</b>');});
    saveC();};rc.querySelectorAll('input').forEach(function(i){i.addEventListener('input',runC);});runC();}

  /* Rúbrica del proyecto final (S3) */
  var sc=document.getElementById('scorer');
  if(sc){var r=sc.querySelectorAll('input[type=range]');var u=function(){var t=0;r.forEach(function(i){i.nextElementSibling.textContent=i.value;t+=+i.value;});document.getElementById('score-total').textContent=t;};
    r.forEach(function(i){i.addEventListener('input',u);});var rs=document.getElementById('score-reset');if(rs)rs.addEventListener('click',function(){r.forEach(function(i){i.value=3;});u();});u();}
})();
