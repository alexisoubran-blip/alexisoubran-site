/* Escenas animadas del Programa Directivo: <div class="scene" data-scene="search|match|shopping|pmax|offline|adbest|auction"></div>
   Interfaces genéricas con marcas de ejemplo, solo con fines didácticos. Cada escena corre en bucle mientras está en pantalla. */
(function(){
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function h(tag, cls, html){ var e=document.createElement(tag); if(cls) e.className=cls; if(html!=null) e.innerHTML=html; return e; }
  function wait(ms, run){ return new Promise(function(res, rej){ setTimeout(function(){ run.alive ? res() : rej('stop'); }, reduce ? 0 : ms); }); }
  async function type(el, text, run, speed){ el.textContent=''; for (var i=0;i<text.length;i++){ el.textContent += text[i]; await wait(speed||55, run); } }
  function frame(title){ var f=h('div','sc-frame'); f.appendChild(h('div','sc-bar','<i></i><i></i><i></i><span>'+(title||'')+'</span>')); var b=h('div','sc-body'); f.appendChild(b); return {f:f,b:b}; }
  function searchbox(){ var s=h('div','sc-search','<span class="sc-mag">⌕</span><span class="sc-q"></span><span class="sc-caret"></span>'); return s; }
  var mx = function(n){ return '$' + Math.round(n).toLocaleString('es-MX'); };

  var S = {};

  /* 1 · Alguien busca: anuncio de búsqueda con recursos */
  S.search = function(root){
    var fr=frame('Resultados de búsqueda'); root.appendChild(fr.f);
    var sb=searchbox(); fr.b.appendChild(sb); var q=sb.querySelector('.sc-q');
    var res=h('div','sc-results'); fr.b.appendChild(res);
    var data=[
      {q:'seguro de auto cotizar', dom:'asegura-ejemplo.mx › seguros › auto', hs:['Seguro de Auto en Minutos','Cotiza Gratis y Sin Llamadas','+20 Aseguradoras Comparadas'], d:'Compara precios y contrata en línea en menos de 10 minutos. Póliza digital al instante.', sl:['Cotizar ahora','Seguro de moto','Asistencia 24/7','Preguntas frecuentes']},
      {q:'agencia de marketing digital cdmx', dom:'agencia-ejemplo.mx › performance', hs:['Agencia Google Premier Partner','Campañas que Venden','Diagnóstico Gratis de tu Cuenta'], d:'Performance, contenido y medición para marcas en México y LATAM. Agenda una llamada.', sl:['Casos de éxito','Servicios','Agenda una llamada','Equipo']},
      {q:'logística importación china a méxico', dom:'logistica-ejemplo.mx › importación', hs:['Importa desde China sin Sorpresas','Despacho Aduanal Incluido','Cotización en 24 Horas'], d:'Carga consolidada y contenedores completos por Manzanillo y Veracruz. Rastreo en tiempo real.', sl:['Cotizar flete','Aduanas','Contenedor completo','Contacto']}
    ];
    return async function(run){
      for (var k=0;;k=(k+1)%data.length){
        var d=data[k]; res.innerHTML=''; await type(q,d.q,run,60); await wait(350,run);
        sb.classList.add('go'); await wait(250,run); sb.classList.remove('go');
        var ad=h('div','sc-ad','<div class="sc-sp">Patrocinado</div><div class="sc-url">'+d.dom+'</div><div class="sc-h"></div><div class="sc-d">'+d.d+'</div><div class="sc-sl"></div>');
        res.appendChild(ad); await wait(60,run); ad.classList.add('in');
        var hh=ad.querySelector('.sc-h'), sl=ad.querySelector('.sc-sl');
        hh.textContent=d.hs.slice(0,2).join(' | ');
        for (var i=0;i<d.sl.length;i++){ await wait(220,run); var c=h('span','sc-chip',d.sl[i]); sl.appendChild(c); }
        for (var j=0;j<2;j++){ await wait(200,run); var o=h('div','sc-org','<b></b><i></i><i></i>'); res.appendChild(o); }
        for (var r=0;r<3;r++){ await wait(1500,run); hh.classList.add('swap'); await wait(250,run); hh.textContent=[d.hs[(r+1)%3],d.hs[(r+2)%3]].join(' | '); hh.classList.remove('swap'); }
        await wait(1400,run);
      }
    };
  };

  /* 2 · Qué búsquedas activan cada concordancia */
  S.match = function(root){
    var wrap=h('div','sc-split'); root.appendChild(wrap);
    var fr=frame('Lo que escribe la persona'); wrap.appendChild(fr.f); var sb=searchbox(); fr.b.appendChild(sb); var q=sb.querySelector('.sc-q');
    var verdict=h('div','sc-verdict'); fr.b.appendChild(verdict);
    var kw=h('div','sc-kws'); wrap.appendChild(kw);
    var kws=[['[seguro de auto]','Exacta'],['"seguro de auto"','Frase'],['seguro de auto','Amplia'],['-vida','Negativa']];
    var rows=kws.map(function(k){ var r=h('div','sc-kw','<code>'+k[0]+'</code><span>'+k[1]+'</span><b class="sc-st"></b>'); kw.appendChild(r); return r; });
    var cases=[['seguro de auto',[1,1,1,0],'Coincide con las tres concordancias'],['cotizar seguro de auto barato',[0,1,1,0],'Frase y amplia: incluye el significado'],['cuánto cuesta asegurar mi coche',[0,0,1,0],'Solo amplia: significado relacionado'],['seguro de vida para auto',[0,0,0,1],'Bloqueada por la negativa "vida"']];
    return async function(run){
      for (var c=0;;c=(c+1)%cases.length){
        var cs=cases[c]; rows.forEach(function(r){ r.className='sc-kw'; r.querySelector('.sc-st').textContent=''; }); verdict.textContent=''; verdict.className='sc-verdict';
        await type(q,cs[0],run,55); await wait(300,run);
        for (var i=0;i<rows.length;i++){ await wait(260,run); var on=cs[1][i]; var neg=i===3;
          rows[i].classList.add(on?(neg?'block':'hit'):'miss'); rows[i].querySelector('.sc-st').textContent= on?(neg?'⛔ bloquea':'✓ se muestra'):'—'; }
        await wait(300,run); verdict.textContent=cs[2]; verdict.classList.add('in'); await wait(2600,run);
      }
    };
  };

  /* 3 · Shopping */
  S.shopping = function(root){
    var fr=frame('Shopping'); root.appendChild(fr.f); var sb=searchbox(); fr.b.appendChild(sb); var q=sb.querySelector('.sc-q');
    var row=h('div','sc-products'); fr.b.appendChild(row); var toast=h('div','sc-toast'); fr.b.appendChild(toast);
    var items=[['Tenis Ruta Pro','$1,899','Tienda A','4.7',['#4285f4','#8ab4f8']],['Tenis Brisa','$1,499','Tienda B','4.5',['#ea4335','#f6aea9']],['Tenis Trail X','$2,299','Tienda C','4.8',['#34a853','#a8dab5']],['Tenis Ligero','$1,299','Tienda D','4.3',['#fbbc04','#fde293']],['Tenis Maratón','$2,599','Tienda E','4.9',['#202124','#9aa0a6']]];
    return async function(run){
      for(;;){
        row.innerHTML=''; toast.className='sc-toast';
        await type(q,'tenis para correr mujer',run,55); await wait(300,run);
        var cards=[];
        for (var i=0;i<items.length;i++){ var it=items[i];
          var c=h('div','sc-prod','<div class="sc-img" style="background:radial-gradient(circle at 35% 40%,'+it[4][1]+','+it[4][0]+')"><span>👟</span></div><div class="sc-pt">'+it[0]+'</div><div class="sc-pp">'+it[1]+'</div><div class="sc-ps">'+it[2]+' · ★ '+it[3]+'</div><div class="sc-spn">Patrocinado</div>');
          row.appendChild(c); cards.push(c); await wait(140,run); c.classList.add('in'); }
        await wait(900,run); cards[0].classList.add('pick'); await wait(700,run);
        toast.innerHTML='🛒 Compra registrada · valor <b>$1,899</b> → Google Ads aprende qué producto vende'; toast.classList.add('in');
        await wait(3000,run);
      }
    };
  };

  /* 4 · Performance Max reparte tus recursos en todo el inventario */
  S.pmax = function(root){
    var stage=h('div','sc-pmax'); root.appendChild(stage);
    var core=h('div','sc-core','<b>Performance Max</b><span>Titulares · Imágenes · Videos · Feed</span><em class="sc-cnt">0 conversiones</em>'); stage.appendChild(core);
    var ch=[['YouTube','▶','Anuncio de video','#ea4335'],['Display','▭','Banner responsivo','#34a853'],['Búsqueda','⌕','Anuncio de texto','#4285f4'],['Discover','✳','Tarjeta con imagen','#fbbc04'],['Gmail','✉','Promoción en bandeja','#ea4335'],['Maps','⌖','Pin y dirección','#34a853']];
    var tiles=ch.map(function(c,i){ var t=h('div','sc-tile sc-t'+i,'<i style="background:'+c[3]+'">'+c[1]+'</i><b>'+c[0]+'</b><span>'+c[2]+'</span>'); stage.appendChild(t); return t; });
    var dot=h('div','sc-dot'); stage.appendChild(dot); var cnt=core.querySelector('.sc-cnt'), n=0;
    return async function(run){
      for(;;){
        for (var i=0;i<tiles.length;i++){
          var tr=tiles[i].getBoundingClientRect(), sr=stage.getBoundingClientRect(), cr=core.getBoundingClientRect();
          dot.style.transition='none'; dot.style.left=(cr.left-sr.left+cr.width/2)+'px'; dot.style.top=(cr.top-sr.top+cr.height/2)+'px'; dot.style.background=ch[i][3]; dot.classList.add('on');
          await wait(30,run); dot.style.transition='left .55s cubic-bezier(.3,.7,.2,1), top .55s cubic-bezier(.3,.7,.2,1)';
          dot.style.left=(tr.left-sr.left+tr.width/2)+'px'; dot.style.top=(tr.top-sr.top+tr.height/2)+'px';
          await wait(560,run); dot.classList.remove('on'); tiles[i].classList.add('lit');
          if (i%2===1){ n++; cnt.textContent=n+(n===1?' conversión':' conversiones'); core.classList.add('ping'); await wait(250,run); core.classList.remove('ping'); }
          await wait(250,run);
        }
        await wait(1600,run); tiles.forEach(function(t){ t.classList.remove('lit'); }); await wait(400,run);
      }
    };
  };

  /* 5 · Conversiones offline: del clic a la venta cerrada */
  S.offline = function(root){
    var st=h('div','sc-off'); root.appendChild(st);
    var steps=[['Clic en el anuncio','gclid=Cj0KCQ…x7A'],['Formulario','gclid guardado en campo oculto'],['CRM','<span class="sc-badge">Nuevo</span>'],['Carga diaria','offline_conversions.csv'],['Google Ads','<span class="sc-num">0 ventas</span> · <span class="sc-val">$0</span>']];
    var els=steps.map(function(s,i){ var e=h('div','sc-step','<small>0'+(i+1)+'</small><b>'+s[0]+'</b><span>'+s[1]+'</span>'); st.appendChild(e); if(i<steps.length-1) st.appendChild(h('div','sc-arrow','<i></i>')); return e; });
    var note=h('div','sc-verdict'); root.appendChild(note);
    var badge=els[2].querySelector('.sc-badge'), num=els[4].querySelector('.sc-num'), val=els[4].querySelector('.sc-val'), sales=0, total=0;
    var arrows=st.querySelectorAll('.sc-arrow');
    return async function(run){
      for(;;){
        els.forEach(function(e){ e.classList.remove('lit'); }); arrows.forEach(function(a){ a.classList.remove('go'); }); note.className='sc-verdict'; note.textContent='';
        badge.textContent='Nuevo'; badge.className='sc-badge';
        for (var i=0;i<els.length;i++){
          els[i].classList.add('lit');
          if (i===2){ var stg=[['Nuevo',''],['Calificado','q'],['Oportunidad','o'],['Cerrado · $85,000','w']]; for (var k=0;k<stg.length;k++){ await wait(650,run); badge.textContent=stg[k][0]; badge.className='sc-badge '+stg[k][1]; } }
          if (i===4){ sales++; total+=85000; num.textContent=sales+(sales===1?' venta':' ventas'); val.textContent=mx(total); }
          await wait(500,run); if (i<arrows.length){ arrows[i].classList.add('go'); await wait(450,run); }
        }
        note.textContent='Smart Bidding ahora sabe qué clics se parecen a ventas cerradas, no solo a formularios.'; note.classList.add('in');
        await wait(3200,run);
      }
    };
  };

  /* 6 · Mejores prácticas en anuncios: de deficiente a excelente */
  S.adbest = function(root){
    var wrap=h('div','sc-split'); root.appendChild(wrap);
    var fr=frame('Vista previa del anuncio'); wrap.appendChild(fr.f);
    var ad=h('div','sc-ad in','<div class="sc-sp">Patrocinado</div><div class="sc-url">tienda-ejemplo.mx</div><div class="sc-h"></div><div class="sc-d"></div><div class="sc-co"></div><div class="sc-sl"></div><div class="sc-pic"></div>'); fr.b.appendChild(ad);
    var side=h('div','sc-checks'); wrap.appendChild(side);
    var meter=h('div','sc-meter','<span>Calidad del anuncio</span><b>Deficiente</b><i><em></em></i>'); side.appendChild(meter);
    var steps=['Palabra clave en el titular','Beneficio concreto y prueba','Llamado a la acción claro','4 vínculos a sitios','Textos destacados','Imagen y logotipo'];
    var items=steps.map(function(s){ var e=h('div','sc-ck','<i></i>'+s); side.appendChild(e); return e; });
    var H=ad.querySelector('.sc-h'), D=ad.querySelector('.sc-d'), CO=ad.querySelector('.sc-co'), SL=ad.querySelector('.sc-sl'), PIC=ad.querySelector('.sc-pic');
    var lv=[['Deficiente',12,'#d93025'],['Deficiente',25,'#d93025'],['Promedio',45,'#f29900'],['Promedio',58,'#f29900'],['Buena',74,'#1a73e8'],['Buena',86,'#1a73e8'],['Excelente',100,'#188038']];
    function setLv(i){ meter.querySelector('b').textContent=lv[i][0]; meter.querySelector('b').style.color=lv[i][2]; var em=meter.querySelector('em'); em.style.width=lv[i][1]+'%'; em.style.background=lv[i][2]; }
    return async function(run){
      for(;;){
        items.forEach(function(e){ e.classList.remove('ok'); }); H.textContent='Bienvenidos a Nuestra Tienda'; D.textContent='Tenemos muchos productos. Visítanos.'; CO.innerHTML=''; SL.innerHTML=''; PIC.className='sc-pic'; setLv(0);
        await wait(1400,run);
        var fx=[function(){ H.textContent='Tenis para Correr Mujer | Tienda Ejemplo'; },
                function(){ H.textContent='Tenis para Correr Mujer | Envío Gratis Hoy'; D.textContent='Más de 200 modelos con 4.8★ de 3,000 reseñas. Cambios sin costo en 30 días.'; },
                function(){ D.textContent='Más de 200 modelos con 4.8★ de 3,000 reseñas. Cambios sin costo en 30 días. Compra hoy y recibe mañana.'; },
                function(){ ['Novedades','Más vendidos','Guía de tallas','Ofertas'].forEach(function(s){ SL.appendChild(h('span','sc-chip',s)); }); },
                function(){ CO.textContent='Envío gratis · Meses sin intereses · Devoluciones fáciles'; },
                function(){ PIC.className='sc-pic on'; }];
        for (var i=0;i<items.length;i++){ await wait(900,run); items[i].classList.add('ok'); fx[i](); setLv(i+1); ad.classList.add('flash'); await wait(200,run); ad.classList.remove('flash'); }
        await wait(3400,run);
      }
    };
  };

  /* 7 · La subasta: oferta × calidad */
  S.auction = function(root){
    var box=h('div','sc-auction'); root.appendChild(box);
    var adv=[['Anunciante A','$30',3,'#9aa0a6'],['Anunciante B','$18',8,'#1a73e8'],['Anunciante C','$24',5,'#34a853']];
    var rows=adv.map(function(a){ var r=h('div','sc-arow','<b>'+a[0]+'</b><span class="sc-bid">Oferta '+a[1]+'</span><span class="sc-q2">Calidad '+a[2]+'/10</span><i><em style="background:'+a[3]+'"></em></i><strong class="sc-pos"></strong>'); box.appendChild(r); return r; });
    var note=h('div','sc-verdict'); root.appendChild(note);
    return async function(run){
      for(;;){
        note.className='sc-verdict'; rows.forEach(function(r,i){ r.style.order=i; r.querySelector('em').style.width='0'; r.querySelector('.sc-pos').textContent=''; r.classList.remove('win'); });
        await wait(700,run);
        var score=adv.map(function(a){ return parseInt(a[1].slice(1))*a[2]; }), max=Math.max.apply(null,score);
        for (var i=0;i<rows.length;i++){ rows[i].querySelector('em').style.width=(score[i]/max*100)+'%'; await wait(350,run); }
        await wait(700,run);
        var order=score.map(function(s,i){ return [s,i]; }).sort(function(a,b){ return b[0]-a[0]; });
        order.forEach(function(o,p){ rows[o[1]].style.order=p; rows[o[1]].querySelector('.sc-pos').textContent='Posición '+(p+1); if(p===0) rows[o[1]].classList.add('win'); });
        await wait(400,run); note.textContent='B gana con la oferta más baja porque su anuncio y su landing son mejores.'; note.classList.add('in');
        await wait(3600,run);
      }
    };
  };

  var io='IntersectionObserver' in window ? new IntersectionObserver(function(es){ es.forEach(function(e){ var sc=e.target._sc; if(!sc) return;
      if (e.isIntersecting && !sc.run){ sc.run={alive:true}; sc.loop(sc.run).catch(function(){}); }
      else if (!e.isIntersecting && sc.run){ sc.run.alive=false; sc.run=null; } }); }, {threshold:.3}) : null;
  document.querySelectorAll('[data-scene]').forEach(function(el){
    var f=S[el.getAttribute('data-scene')]; if(!f) return; el.classList.add('scene');
    el._sc={loop:f(el), run:null};
    if (io) io.observe(el); else { el._sc.run={alive:true}; el._sc.loop(el._sc.run).catch(function(){}); }
  });
})();
