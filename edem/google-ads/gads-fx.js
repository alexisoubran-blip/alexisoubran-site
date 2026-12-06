/* Efectos de entrada y conteo para el Programa Directivo */
(function(){
  if(!('IntersectionObserver' in window)) return;
  if(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.documentElement.classList.add('fx');
  function stagger(sec){
    var groups=sec.querySelectorAll('.grid,.steps,.flow,.tbl,.agenda,.toolstrip,.sessions,.stats');
    groups.forEach(function(g){
      var kids=g.tagName==='TABLE'?g.querySelectorAll('tr'):g.children;
      [].forEach.call(kids,function(k,i){k.style.transitionDelay=(0.15+i*0.07)+'s';});
    });
    [].forEach.call(sec.children,function(k,i){if(!k.style.transitionDelay)k.style.transitionDelay=(i*0.08)+'s';});
  }
  function count(sec){
    sec.querySelectorAll('.stats strong').forEach(function(el){
      var m=/^(\d+)(.*)$/.exec(el.textContent.trim()); if(!m||el.dataset.done) return; el.dataset.done=1;
      var end=+m[1],suf=m[2],t0=null;
      function step(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/900);el.textContent=Math.round(end*(1-Math.pow(1-p,3)))+suf;if(p<1)requestAnimationFrame(step);}
      requestAnimationFrame(step);
    });
  }
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');count(e.target);
    /* quitar retrasos después de entrar para que el hover sea instantáneo */
    setTimeout(function(){e.target.querySelectorAll('[style*="transition-delay"]').forEach(function(k){k.style.transitionDelay='';});},1800);
    io.unobserve(e.target);}});},{threshold:.18});
  document.querySelectorAll('.slide').forEach(function(s){stagger(s);io.observe(s);});
})();
