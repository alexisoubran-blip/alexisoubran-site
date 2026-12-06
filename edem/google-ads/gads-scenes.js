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

  /* ===================== Escenas adicionales ===================== */
  function pick(w){ var s=0,i; for(i=0;i<w.length;i++) s+=w[i]; var r=Math.random()*s; for(i=0;i<w.length;i++){ r-=w[i]; if(r<=0) return i; } return w.length-1; }
  function card(cls, title, badge){ return h('div','sc-card '+(cls||''),'<div class="sc-dh"><b>'+title+'</b>'+(badge?'<span class="sc-badge">'+badge+'</span>':'')+'</div>'); }
  function checks(parent, list){ return list.map(function(s){ var e=h('div','sc-ck','<i></i><span>'+s+'</span>'); parent.appendChild(e); return e; }); }
  function fmt(n){ return Math.round(n).toLocaleString('es-MX'); }
  async function countTo(el, from, to, ms, run, pre, suf, dec){ var n=Math.max(1,Math.round(ms/40)); for (var i=1;i<=n;i++){ var v=from+(to-from)*i/n; el.textContent=(pre||'')+(dec?v.toFixed(dec):fmt(v))+(suf||''); await wait(40,run); } }
  function split(root){ var w=h('div','sc-split'); root.appendChild(w); return w; }

  /* S1 · git push → Vercel */
  S.deploy = function(root){
    var wrap=split(root);
    var term=h('div','sc-term','<div class="sc-bar"><i></i><i></i><i></i><span>Terminal · mi-landing</span></div><div class="sc-tb"></div>'); wrap.appendChild(term); var tb=term.querySelector('.sc-tb');
    var cd=card('','▲ Vercel · mi-landing','Esperando cambios'); wrap.appendChild(cd);
    var badge=cd.querySelector('.sc-badge'), list=h('div','sc-checks'); cd.appendChild(list);
    var prog=h('i','sc-prog','<em></em>'); cd.appendChild(prog); var live=h('div','sc-live','🌐 mi-landing.vercel.app · en producción'); cd.appendChild(live);
    var cmds=[['git add .',[]],['git commit -m "Formulario que califica leads"',['[main 4f2a9c1] Formulario que califica leads',' 3 files changed, 48 insertions(+)']],['git push origin main',['Enumerating objects: 9, done.','Writing objects: 100% (5/5), 1.2 KiB','To github.com:alumno/mi-landing.git','   9be31d0..4f2a9c1  main → main']]];
    var steps=['Commit recibido desde GitHub','Instalando dependencias','Construyendo el sitio','Asignando el dominio'];
    return async function(run){
      for(;;){
        tb.innerHTML=''; list.innerHTML=''; prog.firstChild.style.width='0'; badge.textContent='Esperando cambios'; badge.className='sc-badge'; live.classList.remove('in');
        for (var c=0;c<cmds.length;c++){
          var ln=h('div','sc-ln','<span class="sc-pr">$</span> <span class="t"></span><span class="sc-caret"></span>'); tb.appendChild(ln);
          await type(ln.querySelector('.t'),cmds[c][0],run,42); await wait(250,run); ln.querySelector('.sc-caret').remove();
          for (var o=0;o<cmds[c][1].length;o++){ await wait(150,run); tb.appendChild(h('div','sc-out',cmds[c][1][o])); }
          await wait(300,run);
        }
        badge.textContent='Construyendo…'; badge.className='sc-badge o';
        for (var s=0;s<steps.length;s++){ var it=h('div','sc-ck run','<i></i><span>'+steps[s]+'</span>'); list.appendChild(it); prog.firstChild.style.width=((s+1)/steps.length*100)+'%'; await wait(700,run); it.classList.remove('run'); it.classList.add('ok'); }
        badge.textContent='Ready · 38 s'; badge.className='sc-badge w'; live.classList.add('in');
        await wait(3400,run);
      }
    };
  };

  /* S1 · Formulario → dataLayer → etiquetas */
  S.tags = function(root){
    var wrap=split(root);
    var fr=frame('mi-landing.vercel.app'); wrap.appendChild(fr.f);
    fr.b.innerHTML='<div class="sc-form"><b>Agenda tu diagnóstico</b><label>Nombre<span class="sc-in" data-f="n"></span></label><label>Correo<span class="sc-in" data-f="e"></span></label><label>Teléfono<span class="sc-in" data-f="t"></span></label><span class="sc-btn">Enviar</span><div class="sc-thanks">✓ ¡Gracias! Te contactamos hoy.</div></div>';
    var side=card('','Tag Assistant · Vista previa','GTM-XXXXXXX'); wrap.appendChild(side);
    side.insertAdjacentHTML('beforeend','<small class="sc-lab">Resumen de eventos</small><div class="sc-evs"></div><small class="sc-lab">Etiquetas</small><div class="sc-tagl"></div>');
    var evs=side.querySelector('.sc-evs'), tl=side.querySelector('.sc-tagl');
    var tags=['GA4 · Evento generate_lead','Google Ads · Conversión de lead','Meta · Lead','LinkedIn · Conversión'].map(function(t){ var e=h('div','sc-tag','<span>'+t+'</span><em>No activada</em>'); tl.appendChild(e); return e; });
    function F(k){ return fr.b.querySelector('[data-f="'+k+'"]'); }
    var btn=fr.b.querySelector('.sc-btn'), thanks=fr.b.querySelector('.sc-thanks');
    return async function(run){
      for(;;){
        evs.innerHTML=''; ['n','e','t'].forEach(function(k){ F(k).textContent=''; }); thanks.classList.remove('in');
        tags.forEach(function(t){ t.classList.remove('fire'); t.querySelector('em').textContent='No activada'; });
        var base=['Consent Initialization','Container Loaded','DOM Ready','Window Loaded'];
        for (var i=0;i<base.length;i++){ await wait(220,run); evs.appendChild(h('div','sc-ev','<b>'+(i+1)+'</b>'+base[i])); }
        await type(F('n'),'Ana López',run,50); await type(F('e'),'ana@correo-ejemplo.mx',run,32); await type(F('t'),'55 1234 5678',run,40);
        await wait(300,run); btn.classList.add('press'); await wait(180,run); btn.classList.remove('press'); thanks.classList.add('in');
        evs.appendChild(h('div','sc-ev hot','<b>5</b>generate_lead · dataLayer.push'));
        for (var j=0;j<tags.length;j++){ await wait(420,run); tags[j].classList.add('fire'); tags[j].querySelector('em').textContent='Activada ✓'; }
        await wait(3400,run);
      }
    };
  };

  /* S1 · GA4 tiempo real */
  S.ga4rt = function(root){
    var fr=frame('Google Analytics 4 · Informe en tiempo real'); root.appendChild(fr.f);
    fr.b.innerHTML='<div class="sc-rt"><div><small class="sc-lab">Usuarios activos en los últimos 30 minutos</small><strong class="sc-big">0</strong><div class="sc-spark"></div><small class="sc-lab">Usuarios por fuente / medio</small><div class="sc-src"></div></div><div><small class="sc-lab">Recuento de eventos por nombre</small><div class="sc-evt"></div></div></div>';
    var big=fr.b.querySelector('.sc-big'), spark=fr.b.querySelector('.sc-spark');
    var names=['page_view','session_start','scroll','click_whatsapp','form_start','generate_lead'], nw=[10,3,6,1.6,1.2,.7];
    var srcs=['google / cpc','meta / paid_social','google / organic','(direct) / (none)'], sw=[5,3,2,1.5];
    function rows(p, labels){ return labels.map(function(l){ var r=h('div','sc-r'+(l==='generate_lead'?' sc-lead':''),'<span>'+l+'</span><b>0</b><i><em></em></i>'); p.appendChild(r); return r; }); }
    var er=rows(fr.b.querySelector('.sc-evt'),names), sr=rows(fr.b.querySelector('.sc-src'),srcs);
    function upd(rs, vals, k){ var m=Math.max.apply(null,vals)||1; rs.forEach(function(r,i){ r.querySelector('b').textContent=vals[i]; r.querySelector('em').style.width=(vals[i]/m*100)+'%'; }); rs[k].classList.add('hot'); setTimeout(function(){ rs[k].classList.remove('hot'); },250); }
    return async function(run){
      for(;;){
        var ec=names.map(function(){return 0;}), sc=srcs.map(function(){return 0;}), users=0; spark.innerHTML=''; big.textContent='0';
        upd(er,ec,0); upd(sr,sc,0);
        for (var t=0;t<70;t++){
          var k=pick(nw); ec[k]++; upd(er,ec,k);
          if (k===1){ users++; big.textContent=users; var s=pick(sw); sc[s]++; upd(sr,sc,s); }
          if (t%3===0){ var b=h('i'); b.style.height=(15+Math.random()*85)+'%'; spark.appendChild(b); if (spark.children.length>32) spark.firstChild.remove(); }
          await wait(240,run);
        }
        await wait(1800,run);
      }
    };
  };

  /* S1 · UTM */
  S.utm = function(root){
    var fr=frame('Constructor de URL de campaña'); root.appendChild(fr.f);
    fr.b.innerHTML='<div class="sc-url2"><span class="sc-base">https://mi-landing.vercel.app/</span><span class="sc-params"></span><span class="sc-caret"></span></div><div class="sc-legend"><span class="s">utm_source = quién manda el tráfico</span><span class="m">utm_medium = tipo de canal</span><span class="c">utm_campaign = qué campaña</span><span class="n">utm_content = qué anuncio</span></div><div class="sc-ga"><small class="sc-lab">GA4 · Adquisición de tráfico · fuente / medio de la sesión · campaña</small><div class="sc-garows"></div></div>';
    var P=fr.b.querySelector('.sc-params'), rows=fr.b.querySelector('.sc-garows');
    var cyc=[['meta','paid_social','lanzamiento_dic','carrusel_a'],['linkedin','paid_social','webinar_b2b','video_15s'],['newsletter','email','promo_diciembre','boton_hero']];
    var keys=['s','m','c','n'], nm=['utm_source','utm_medium','utm_campaign','utm_content'];
    return async function(run){
      for(;;){
        rows.innerHTML='';
        for (var c=0;c<cyc.length;c++){
          P.innerHTML='';
          for (var i=0;i<4;i++){ P.appendChild(h('span','sc-sep',(i?'&amp;':'?')+nm[i]+'=')); var v=h('span','sc-v '+keys[i]); P.appendChild(v); await type(v,cyc[c][i],run,50); await wait(120,run); }
          await wait(500,run);
          var r=h('div','sc-r','<span>'+cyc[c][0]+' / '+cyc[c][1]+'</span><b>'+cyc[c][2]+'</b><i><em style="width:'+(95-c*28)+'%"></em></i>'); rows.appendChild(r); await wait(40,run); r.classList.add('in','hot');
          await wait(1800,run); r.classList.remove('hot');
        }
        await wait(1500,run);
      }
    };
  };

  /* S1 · Modo de consentimiento */
  S.consent = function(root){
    var wrap=split(root);
    var fr=frame('mi-landing.vercel.app'); wrap.appendChild(fr.f); fr.b.classList.add('sc-rel');
    fr.b.innerHTML='<div class="sc-page"><b></b><i></i><i></i><i></i><i></i></div><div class="sc-cookie"><p>Usamos cookies para medir y mejorar tu experiencia.</p><div><span class="sc-btn2 rej">Rechazar</span><span class="sc-btn2 acc">Aceptar</span></div></div><div class="sc-cursor"><svg viewBox="0 0 24 24" width="24" height="24"><path d="M4 2l16 10-7 1.5L9.5 21z" fill="#202124" stroke="#fff" stroke-width="1.5"/></svg></div>';
    var side=card('','Modo de consentimiento v2','Google'); wrap.appendChild(side);
    var rows=['ad_storage','analytics_storage','ad_user_data','ad_personalization'].map(function(k){ var r=h('div','sc-cs','<code>'+k+'</code><em>denied</em>'); side.appendChild(r); return r; });
    var note=h('div','sc-verdict'); side.appendChild(note);
    var ban=fr.b.querySelector('.sc-cookie'), cur=fr.b.querySelector('.sc-cursor');
    return async function(run){
      for (var c=0;;c++){
        var acc=c%2===0;
        rows.forEach(function(r){ r.className='sc-cs'; r.querySelector('em').textContent='denied'; }); note.className='sc-verdict'; note.textContent=''; ban.classList.remove('out');
        cur.style.transition='none'; cur.style.left='80%'; cur.style.top='18%'; cur.classList.add('on');
        await wait(900,run); cur.style.transition='left .8s ease, top .8s ease';
        var b=ban.querySelector(acc?'.acc':'.rej'), br=b.getBoundingClientRect(), pr=fr.b.getBoundingClientRect();
        cur.style.left=(br.left-pr.left+br.width/2-4)+'px'; cur.style.top=(br.top-pr.top+br.height/2-4)+'px';
        await wait(950,run); b.classList.add('press'); await wait(180,run); b.classList.remove('press'); ban.classList.add('out'); cur.classList.remove('on');
        for (var i=0;i<rows.length;i++){ await wait(300,run); if (acc){ rows[i].classList.add('ok'); rows[i].querySelector('em').textContent='granted'; } else rows[i].classList.add('no'); }
        await wait(300,run);
        note.textContent=acc?'Aceptó: las etiquetas usan cookies y la conversión se mide completa.':'Rechazó: sin cookies. Se envían señales anónimas y Google modela las conversiones (modo avanzado).'; note.classList.add('in');
        await wait(3400,run);
      }
    };
  };

  /* S2 · Planificador de palabras clave */
  S.kw = function(root){
    var fr=frame('Planificador de palabras clave · Descubrir nuevas palabras clave'); root.appendChild(fr.f);
    var sb=searchbox(); fr.b.appendChild(sb); var q=sb.querySelector('.sc-q');
    var tbl=h('div','sc-tbl'); fr.b.appendChild(tbl); var cols='minmax(0,2fr) 1.5fr .8fr 1fr 120px';
    function tr(cells, cls){ var r=h('div','sc-tr '+(cls||'')); r.style.gridTemplateColumns=cols; cells.forEach(function(c){ r.appendChild(h('span','',c)); }); tbl.appendChild(r); return r; }
    var data=[['seguro de auto',74000,'Alta','$18 – $52',1],['cotizar seguro de auto',12100,'Alta','$22 – $61',1],['seguro de auto barato',9900,'Alta','$15 – $44',0],['seguro de auto en línea',5400,'Media','$20 – $55',1],['seguro amplio de auto',2900,'Media','$17 – $48',1],['seguro de auto por kilómetro',1300,'Baja','$9 – $28',1],['seguro de auto gratis',880,'Baja','$2 – $6',-1]];
    return async function(run){
      for(;;){
        tbl.innerHTML=''; tr(['Palabra clave','Búsquedas mensuales prom.','Competencia','Oferta parte superior','Acción'],'sc-th in');
        await type(q,'seguro de auto',run,60); await wait(400,run);
        var rs=[];
        for (var i=0;i<data.length;i++){ var d=data[i]; var r=tr([d[0],'<em class="sc-vb"><i style="width:'+(Math.sqrt(d[1]/74000)*100)+'%"></i></em>'+fmt(d[1]),d[2],d[3],'<b class="sc-act"></b>']); rs.push(r); await wait(150,run); r.classList.add('in'); }
        await wait(800,run);
        for (var j=0;j<data.length;j++){ if (!data[j][4]) continue; await wait(420,run); var a=rs[j].querySelector('.sc-act'), add=data[j][4]>0; a.textContent=add?'✓ Agregada':'Negativa'; a.className='sc-act '+(add?'add':'neg'); rs[j].classList.add(add?'pick':'drop'); }
        await wait(3400,run);
      }
    };
  };

  /* S2 · Términos de búsqueda */
  S.terms = function(root){
    var fr=frame('Informe de términos de búsqueda · últimos 30 días'); root.appendChild(fr.f);
    var tbl=h('div','sc-tbl'); fr.b.appendChild(tbl); var cols='minmax(0,2fr) .8fr .6fr .8fr .6fr 190px';
    var foot=h('div','sc-foot','Presupuesto liberado para reinvertir: <b>$0</b> al mes'); fr.b.appendChild(foot); var fb=foot.querySelector('b');
    function tr(cells, cls){ var r=h('div','sc-tr '+(cls||'')); r.style.gridTemplateColumns=cols; cells.forEach(function(c){ r.appendChild(h('span','',c)); }); tbl.appendChild(r); return r; }
    var data=[['cotizar seguro de auto en línea','Frase',212,3180,14,'kw'],['seguro de vida','Amplia',96,1440,0,'neg'],['aseguradora de autos cdmx','Amplia',88,1232,5,''],['seguro de auto gratis','Amplia',64,576,0,'neg'],['qué es un deducible','Amplia',51,408,0,'neg'],['seguro de auto para uber','Frase',33,594,3,'kw']];
    return async function(run){
      for(;;){
        tbl.innerHTML=''; fb.textContent='$0'; var saved=0;
        tr(['Término de búsqueda','Concordancia','Clics','Costo','Conv.','Acción'],'sc-th in');
        var rs=[];
        for (var i=0;i<data.length;i++){ var d=data[i]; var r=tr([d[0],d[1],d[2],mx(d[3]),d[4],'<b class="sc-act"></b>']); rs.push(r); await wait(160,run); r.classList.add('in'); }
        await wait(900,run);
        for (var j=0;j<data.length;j++){ var t=data[j][5]; if (!t) continue; await wait(650,run); var a=rs[j].querySelector('.sc-act');
          if (t==='kw'){ a.textContent='+ Agregar como palabra clave'; a.className='sc-act add'; rs[j].classList.add('pick'); }
          else { a.textContent='− Agregar como negativa'; a.className='sc-act neg'; rs[j].classList.add('drop'); var from=saved; saved+=data[j][3]; countTo(fb,from,saved,500,run,'$').catch(function(){}); } }
        await wait(3600,run);
      }
    };
  };

  /* S2 · Señales de Smart Bidding */
  S.signals = function(root){
    var wrap=split(root);
    var fr=frame('Cada subasta es distinta'); wrap.appendChild(fr.f);
    var sb=searchbox(); fr.b.appendChild(sb); var q=sb.querySelector('.sc-q');
    var chips=h('div','sc-sigs'); fr.b.appendChild(chips);
    var side=card('','Smart Bidding · CPA objetivo $800'); wrap.appendChild(side);
    side.insertAdjacentHTML('beforeend','<small class="sc-lab">Probabilidad estimada de conversión</small><div class="sc-meter2"><i><em></em></i><b>0%</b></div><div class="sc-formula"></div><small class="sc-lab">Oferta para esta subasta</small><div class="sc-bid2">$0</div>');
    var em=side.querySelector('.sc-meter2 em'), pb=side.querySelector('.sc-meter2 b'), fo=side.querySelector('.sc-formula'), bid=side.querySelector('.sc-bid2');
    var cases=[['cotizar seguro de auto hoy',['📱 Móvil','📍 CDMX','🕘 21:40','👥 Visitó el cotizador','🔁 Segunda búsqueda'],8.0],['seguro de auto qué es',['💻 Computadora','📍 Fuera de la zona de venta','🕒 03:10','👥 Usuario nuevo'],1.1],['seguro amplio versa 2022',['📱 Móvil','📍 Monterrey','🕐 13:05','👥 En el mercado: autos','🛒 Comparó 3 sitios'],4.5]];
    return async function(run){
      for (var c=0;;c=(c+1)%cases.length){
        var cs=cases[c]; chips.innerHTML=''; em.style.width='0'; pb.textContent='0%'; fo.textContent=''; bid.textContent='$0';
        await type(q,cs[0],run,50); await wait(300,run);
        for (var i=0;i<cs[1].length;i++){ await wait(280,run); chips.appendChild(h('span','sc-sig',cs[1][i])); }
        await wait(400,run); em.style.width=Math.min(100,cs[2]/10*100)+'%'; em.style.background=cs[2]>=5?'#188038':cs[2]>=3?'#1a73e8':'#f29900';
        await countTo(pb,0,cs[2],600,run,'','%',1);
        var b=cs[2]/100*800; fo.textContent=cs[2].toFixed(1)+'% × $800 = $'+b.toFixed(2);
        await countTo(bid,0,b,600,run,'$','',2);
        await wait(2600,run);
      }
    };
  };

  /* S2 · YouTube ABCD */
  S.youtube = function(root){
    var wrap=split(root);
    var pl=h('div','sc-yt','<div class="sc-vid"><div class="sc-yhook">¿Pagas de más por tu seguro de auto?</div><div class="sc-ylogo">asegura<b>·</b>ejemplo</div><div class="sc-yface"><span>🙋‍♀️</span>“Ahorré $3,200 en 5 minutos”</div><div class="sc-ycta">Cotiza hoy →</div><div class="sc-skip on">Puedes omitir en 5</div></div><div class="sc-ybar"><em></em></div><div class="sc-ymeta"><b>Anuncio</b> · <span>0:00</span> · asegura-ejemplo.mx</div>'); wrap.appendChild(pl);
    var side=h('div','sc-checks'); wrap.appendChild(side);
    var meter=h('div','sc-meter','<span>Lineamientos ABCD de YouTube</span><b>0 / 4</b><i><em></em></i>'); side.appendChild(meter);
    var it=checks(side,['<b>A</b>tención: gancho en los primeros 5 segundos','<b>B</b>randing: la marca aparece antes del segundo 5','<b>C</b>onexión: una persona real y una emoción','<b>D</b>irección: llamado a la acción claro']);
    var V=pl.querySelector('.sc-vid'), parts=['.sc-yhook','.sc-ylogo','.sc-yface','.sc-ycta'].map(function(s){ return V.querySelector(s); }), skip=V.querySelector('.sc-skip'), bar=pl.querySelector('.sc-ybar em'), tm=pl.querySelector('.sc-ymeta span');
    var at=[0,2,4,6];
    return async function(run){
      for(;;){
        parts.forEach(function(p){ p.classList.remove('on'); }); it.forEach(function(e){ e.classList.remove('ok'); }); bar.style.transition='none'; bar.style.width='0'; var n=0;
        meter.querySelector('b').textContent='0 / 4'; meter.querySelector('em').style.width='0';
        await wait(400,run); bar.style.transition='';
        for (var t=0;t<=15;t++){
          tm.textContent='0:'+(t<10?'0':'')+t; bar.style.width=(t/15*100)+'%';
          skip.textContent=t<5?'Puedes omitir en '+(5-t):'Omitir anuncio ▷';
          var k=at.indexOf(t); if (k>=0){ parts[k].classList.add('on'); it[k].classList.add('ok'); n++; meter.querySelector('b').textContent=n+' / 4'; var me=meter.querySelector('em'); me.style.width=(n/4*100)+'%'; me.style.background=n===4?'#188038':'#1a73e8'; }
          await wait(480,run);
        }
        await wait(2600,run);
      }
    };
  };

  /* S2 · Experimento */
  S.experiment = function(root){
    var box=h('div','sc-exp'); root.appendChild(box);
    box.innerHTML='<div class="sc-exph"><b>Experimento personalizado · división 50/50 del tráfico</b><span class="sc-day">Día 0 de 28</span></div><div class="sc-arms"></div><div class="sc-conf"><span>Confianza estadística</span><i><em></em></i><b>0%</b></div><div class="sc-verdict"></div>';
    var arms=[['Original','Concordancia de frase + CPC manual',.040],['Experimento','Concordancia amplia + Smart Bidding',.049]].map(function(a){
      var e=h('div','sc-arm','<small>'+a[0]+'</small><b>'+a[1]+'</b><div class="sc-kpis"><div><span>Clics</span><strong class="c">0</strong></div><div><span>Conversiones</span><strong class="v">0</strong></div><div><span>CPA</span><strong class="p">—</strong></div></div>'); box.querySelector('.sc-arms').appendChild(e); return {el:e,rate:a[2]}; });
    var day=box.querySelector('.sc-day'), cf=box.querySelector('.sc-conf em'), cb=box.querySelector('.sc-conf b'), note=box.querySelector('.sc-verdict');
    return async function(run){
      for(;;){
        arms.forEach(function(a){ a.cl=0; a.cv=0; a.el.classList.remove('win'); }); note.className='sc-verdict'; note.textContent='';
        for (var d=1;d<=28;d++){
          arms.forEach(function(a){ var k=110+Math.random()*20; a.cl+=k; a.cv+=k*a.rate*(.85+Math.random()*.3);
            a.el.querySelector('.c').textContent=fmt(a.cl); a.el.querySelector('.v').textContent=fmt(a.cv); a.el.querySelector('.p').textContent=a.cv>=1?mx(a.cl*15/a.cv):'—'; });
          var conf=Math.round(96*(1-Math.pow(1-d/28,1.6))); day.textContent='Día '+d+' de 28'; cf.style.width=conf+'%'; cf.style.background=conf>=95?'#188038':'#f29900'; cb.textContent=conf+'%';
          await wait(170,run);
        }
        var p0=arms[0].cl*15/arms[0].cv, p1=arms[1].cl*15/arms[1].cv; arms[1].el.classList.add('win');
        note.textContent='El experimento baja el CPA '+Math.round((1-p1/p0)*100)+'% con 96% de confianza → aplicarlo a la campaña original.'; note.classList.add('in');
        await wait(3600,run);
      }
    };
  };

  /* S3 · Recorrido de remarketing */
  S.journey = function(root){
    var wrap=split(root);
    var ph=h('div','sc-phone','<div class="sc-ph-top"></div><div class="sc-screen"></div>'); wrap.appendChild(ph);
    var side=h('div','sc-checks'); wrap.appendChild(side);
    var aud=h('div','sc-meter sc-aud','<span>Lista: carrito abandonado · 7 días</span><b>1,248 personas</b>'); side.appendChild(aud); var ab=aud.querySelector('b');
    var it=checks(side,['<b>Día 1</b> · Abandona el carrito y entra a la lista','<b>Día 2</b> · Ve un video de recordatorio en YouTube','<b>Día 3</b> · Le llega una promoción en Gmail','<b>Día 5</b> · Busca la marca y da clic en tu anuncio','<b>Día 5</b> · Compra y sale de la lista (exclusión)']);
    var top=ph.querySelector('.sc-ph-top'), scr=ph.querySelector('.sc-screen');
    var screens=[['tienda-ejemplo.mx','<b>Tu carrito</b><div class="sc-cart">👟 Tenis Ruta Pro<span>$1,899</span></div><div class="sc-pay">Pagar</div><em class="sc-leave">✕ Cierra la pestaña sin pagar</em>'],['YouTube','<div class="sc-thumb">▶</div><small>Anuncio · Tienda Ejemplo</small><b>¿Se te olvidó algo? Tus tenis siguen en el carrito</b>'],['Gmail · Promociones','<div class="sc-mail"><b>Tienda Ejemplo</b><span>10% en tu carrito, solo hoy 👟</span></div><div class="sc-mail dim"><b>Otro remitente</b><span>Boletín semanal</span></div><div class="sc-mail dim"><b>Otro remitente</b><span>Ofertas de fin de semana</span></div>'],['Búsqueda','<div class="sc-search"><span class="sc-mag">⌕</span><span>tienda ejemplo tenis ruta</span></div><div class="sc-ad in"><div class="sc-sp">Patrocinado</div><div class="sc-h">Tenis Ruta Pro | Tu Carrito te Espera</div><div class="sc-d">Envío gratis hoy. Cambios sin costo.</div></div>'],['tienda-ejemplo.mx','<div class="sc-done">✓</div><b>¡Compra confirmada!</b><span>Tenis Ruta Pro · $1,709</span>']];
    return async function(run){
      for(;;){
        it.forEach(function(e){ e.classList.remove('ok'); }); ab.textContent='1,248 personas'; aud.className='sc-meter sc-aud';
        for (var i=0;i<screens.length;i++){
          scr.classList.add('swap'); await wait(220,run); top.textContent=screens[i][0]; scr.innerHTML=screens[i][1]; scr.classList.remove('swap');
          await wait(500,run); it[i].classList.add('ok');
          if (i===0){ ab.textContent='1,249 personas'; aud.classList.add('up'); }
          if (i===4){ ab.textContent='1,248 personas'; aud.className='sc-meter sc-aud down'; }
          await wait(1500,run);
        }
        await wait(2400,run);
      }
    };
  };

  /* S3 · Atribución */
  S.attrib = function(root){
    var box=h('div','sc-attr'); root.appendChild(box);
    var tps=[['▶','YouTube','#ea4335'],['⌕','Búsqueda genérica','#4285f4'],['▭','Display · remarketing','#34a853'],['✉','Email','#f29900'],['⌕','Búsqueda de marca','#1a73e8']];
    var path=h('div','sc-path'); box.appendChild(path);
    var nodes=tps.map(function(t,i){ if(i) path.appendChild(h('span','sc-link')); var n=h('div','sc-tp','<i style="background:'+t[2]+'">'+t[0]+'</i><span>'+t[1]+'</span>'); path.appendChild(n); return n; });
    path.appendChild(h('span','sc-link')); var end=h('div','sc-tp end','<i>✓</i><span>Compra · $1,899</span>'); path.appendChild(end); nodes.push(end);
    var tabs=h('div','sc-tabs','<span>Último clic</span><span>Basado en datos</span>'); box.appendChild(tabs); var tb=tabs.querySelectorAll('span');
    var rows=tps.map(function(t){ var r=h('div','sc-r','<span>'+t[1]+'</span><b>0%</b><i><em style="background:'+t[2]+'"></em></i>'); box.appendChild(r); return r; });
    var note=h('div','sc-verdict'); box.appendChild(note);
    var M=[[0,0,0,0,100],[18,24,11,13,34]], T=['Último clic: parece que solo la búsqueda de marca vende y todo lo demás “no sirve”.','Basado en datos: YouTube y la búsqueda genérica también reciben crédito, porque sin ellos no habría búsqueda de marca.'];
    function setM(m){ tb.forEach(function(s,i){ s.classList.toggle('on',i===m); }); rows.forEach(function(r,i){ r.querySelector('b').textContent=M[m][i]+'%'; r.querySelector('em').style.width=M[m][i]+'%'; }); note.classList.remove('in'); setTimeout(function(){ note.textContent=T[m]; note.classList.add('in'); },300); }
    return async function(run){
      for(;;){
        nodes.forEach(function(n){ n.classList.remove('lit'); }); rows.forEach(function(r){ r.querySelector('em').style.width='0'; r.querySelector('b').textContent='0%'; }); tb.forEach(function(s){ s.classList.remove('on'); }); note.className='sc-verdict';
        for (var i=0;i<nodes.length;i++){ await wait(380,run); nodes[i].classList.add('lit'); }
        await wait(500,run); setM(0); await wait(3200,run); setM(1); await wait(4200,run);
      }
    };
  };

  /* S3 · Conversiones mejoradas */
  S.enhanced = function(root){
    var box=h('div','sc-chain'); root.appendChild(box);
    var st=['Lo que escribe la persona en el formulario','Normalizado: minúsculas y sin espacios','Cifrado SHA-256 en el navegador','Google lo compara con cuentas con sesión iniciada','Resultado en Google Ads'];
    var rows=st.map(function(s,i){ var r=h('div','sc-cr','<small>0'+(i+1)+'</small><span>'+s+'</span><code></code>'); box.appendChild(r); return r; });
    var raw='␣␣Ana.Lopez@Correo-Ejemplo.MX␣', norm='ana.lopez@correo-ejemplo.mx', hash='9f2c6a1e4b7d8c03a5e9f17b2d64c8e0f3a1b5c7d9e2f4a6b8c0d1e3f5a7b9c1';
    try { crypto.subtle.digest('SHA-256', new TextEncoder().encode(norm)).then(function(b){ hash=Array.prototype.map.call(new Uint8Array(b),function(x){ return ('0'+x.toString(16)).slice(-2); }).join(''); }).catch(function(){}); } catch(e){}
    return async function(run){
      for(;;){
        rows.forEach(function(r){ r.classList.remove('lit'); r.querySelector('code').innerHTML=''; });
        var C=function(i){ return rows[i].querySelector('code'); };
        rows[0].classList.add('lit'); await type(C(0),raw,run,45); await wait(400,run);
        rows[1].classList.add('lit'); await type(C(1),norm,run,30); await wait(400,run);
        rows[2].classList.add('lit'); await type(C(2),hash,run,12); await wait(500,run);
        rows[3].classList.add('lit'); C(3).innerHTML='<span class="hi">✓ Coincidencia encontrada</span> · el correo nunca viaja legible'; await wait(900,run);
        rows[4].classList.add('lit'); C(4).innerHTML='Conversiones medidas: <b>82</b> → <b class="hi">82</b>'; await countTo(C(4).querySelector('.hi'),82,94,800,run);
        await wait(3400,run);
      }
    };
  };

  /* S3 · Venta por WhatsApp */
  S.wa = function(root){
    var wrap=split(root);
    var ph=h('div','sc-phone sc-wa','<div class="sc-ph-top">Aseguradora Ejemplo<small>cuenta de empresa</small></div><div class="sc-chat"></div>'); wrap.appendChild(ph); var chat=ph.querySelector('.sc-chat');
    var side=h('div','sc-checks'); wrap.appendChild(side);
    var stage=h('div','sc-meter sc-aud','<span>Etapa del lead en el CRM</span><b><span class="sc-badge">Nuevo</span></b>'); side.appendChild(stage); var bd=stage.querySelector('.sc-badge');
    var it=checks(side,['Clic en el anuncio → abre WhatsApp con mensaje prellenado','La conversación queda registrada como lead','El asesor califica: auto, año y ciudad','Venta cerrada en el chat · $9,800','La venta regresa a la plataforma como conversión offline']);
    var msgs=[['me','Hola, vi su anuncio. ¿Cuánto cuesta la póliza amplia?'],['them','¡Hola! Con gusto te cotizo 🙌 ¿Qué auto y año tienes?'],['me','Versa 2022, en CDMX'],['them','Te queda en $9,800 al año con asistencia 24/7. ¿Te mando la liga de pago?'],['me','Sí, va 👍'],['them','✓ Pago recibido. ¡Bienvenida!']];
    return async function(run){
      for(;;){
        chat.innerHTML=''; it.forEach(function(e){ e.classList.remove('ok'); }); bd.textContent='Nuevo'; bd.className='sc-badge';
        await wait(500,run); it[0].classList.add('ok');
        for (var i=0;i<msgs.length;i++){
          if (msgs[i][0]==='them'){ var ty=h('div','sc-msg typing','escribiendo…'); chat.appendChild(ty); await wait(800,run); ty.remove(); } else await wait(700,run);
          chat.appendChild(h('div','sc-msg '+msgs[i][0],msgs[i][1])); while (chat.children.length>6) chat.firstChild.remove();
          if (i===0){ await wait(300,run); it[1].classList.add('ok'); }
          if (i===2){ await wait(300,run); it[2].classList.add('ok'); bd.textContent='Calificado'; bd.className='sc-badge q'; }
          if (i===5){ await wait(300,run); it[3].classList.add('ok'); bd.textContent='Cerrado · $9,800'; bd.className='sc-badge w'; await wait(700,run); it[4].classList.add('ok'); }
        }
        await wait(3400,run);
      }
    };
  };

  /* S3 · Regla automatizada */
  S.rule = function(root){
    var box=h('div','sc-rule'); root.appendChild(box);
    box.innerHTML='<div class="sc-rcard"><span class="k">SI</span> CPA de los últimos 3 días <b>&gt; $1,000</b> <span class="k">Y</span> clics <b>&gt; 50</b> <span class="k">ENTONCES</span> bajar presupuesto <b>20%</b> y enviarme un correo <span class="sc-badge w">Activa · diario 7:00</span></div><div class="sc-tbl"></div><div class="sc-toast"></div>';
    var tbl=box.querySelector('.sc-tbl'), toast=box.querySelector('.sc-toast'), cols='minmax(0,1.6fr) 1fr 1fr 1.2fr';
    var camps=[['Búsqueda · Marca',[320,310,345,330,300,315],1500],['Búsqueda · Genérico',[780,860,960,1080,940,870],3000],['PMax · Catálogo',[650,700,620,680,640,660],2000]];
    function tr(cells, cls){ var r=h('div','sc-tr in '+(cls||'')); r.style.gridTemplateColumns=cols; cells.forEach(function(c){ r.appendChild(h('span','',c)); }); tbl.appendChild(r); return r; }
    return async function(run){
      for(;;){
        tbl.innerHTML=''; toast.className='sc-toast'; var hd=tr(['Campaña','CPA (3 días)','Presupuesto diario','<span class="sc-day">Día 1</span>'],'sc-th');
        var rs=camps.map(function(c){ return tr([c[0],'<b class="sc-cpa">—</b>',mx(c[2]),'<span class="sc-st2">Sin cambios</span>']); });
        var fired=false;
        for (var d=0;d<6;d++){
          hd.querySelector('.sc-day').textContent='Día '+(d+1);
          rs.forEach(function(r,i){ var v=camps[i][1][d], el=r.querySelector('.sc-cpa'); el.textContent=mx(v); el.className='sc-cpa '+(v>1000?'x':v>800?'w':'g'); });
          if (!fired && camps[1][1][d]>1000){ fired=true; await wait(500,run); var r=rs[1]; r.classList.add('flag'); r.children[2].innerHTML='<s>$3,000</s> $2,400'; r.querySelector('.sc-st2').textContent='⚡ Regla ejecutada';
            toast.innerHTML='📧 Regla ejecutada en “Búsqueda · Genérico”: presupuesto $3,000 → $2,400'; toast.classList.add('in'); }
          await wait(1100,run);
        }
        await wait(2600,run);
      }
    };
  };

  /* S3 · GEO: la IA cita tu sitio */
  S.geo = function(root){
    var wrap=split(root);
    var fr=frame('Asistente de IA'); wrap.appendChild(fr.f);
    fr.b.innerHTML='<div class="sc-ai"><div class="sc-msg me"><span class="t"></span></div><div class="sc-ans"></div><div class="sc-srcs"></div></div>';
    var side=h('div','sc-checks'); wrap.appendChild(side);
    var meter=h('div','sc-meter','<span>Por qué la IA cita ese sitio</span><b>0 / 5</b><i><em></em></i>'); side.appendChild(meter);
    var it=checks(side,['Respuesta directa en el primer párrafo','Datos concretos y fecha de actualización','Preguntas frecuentes con datos estructurados','Autor con experiencia visible','Menciones en otros sitios confiables']);
    var Q=fr.b.querySelector('.sc-msg .t'), A=fr.b.querySelector('.sc-ans'), S2=fr.b.querySelector('.sc-srcs');
    var ans='Si manejas menos de 10,000 km al año, un seguro por kilómetro suele salir más barato que una póliza anual tradicional[1]. Pagas una cuota fija baja más un cargo por cada kilómetro recorrido[1]. Antes de contratar, compara deducibles y asistencia vial[2][3].'.split(' ');
    var srcs=[['asegura-ejemplo.mx · Guía del seguro por kilómetro (actualizada 2026)',1],['comparador-ejemplo.mx · Deducibles explicados',0],['foro-ejemplo.com · Experiencias de conductores',0]];
    return async function(run){
      for(;;){
        A.innerHTML=''; S2.innerHTML=''; it.forEach(function(e){ e.classList.remove('ok'); }); meter.querySelector('b').textContent='0 / 5'; meter.querySelector('em').style.width='0';
        await type(Q,'¿Qué seguro de auto me conviene si manejo poco?',run,40); await wait(600,run);
        for (var i=0;i<ans.length;i++){ A.insertAdjacentHTML('beforeend',(i?' ':'')+ans[i].replace(/\[(\d)\]/g,'<sup>$1</sup>')); await wait(55,run); }
        for (var s=0;s<srcs.length;s++){ await wait(300,run); S2.appendChild(h('div','sc-srcc'+(srcs[s][1]?' me':''),'<b>'+(s+1)+'</b>'+srcs[s][0]+(srcs[s][1]?'<em>Tu sitio</em>':''))); }
        for (var k=0;k<it.length;k++){ await wait(450,run); it[k].classList.add('ok'); meter.querySelector('b').textContent=(k+1)+' / 5'; var me=meter.querySelector('em'); me.style.width=((k+1)/5*100)+'%'; me.style.background=k===4?'#188038':'#1a73e8'; }
        await wait(3400,run);
      }
    };
  };

  /* S3 · Velocidad de la landing */
  S.speed = function(root){
    var wrap=split(root);
    var g=card('','PageSpeed Insights · Móvil','mi-landing.vercel.app'); wrap.appendChild(g);
    g.insertAdjacentHTML('beforeend','<div class="sc-gw"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" class="bg"/><circle cx="60" cy="60" r="52" class="fg"/></svg><strong>0</strong></div><small class="sc-lab" style="text-align:center">Rendimiento</small><div class="sc-mets"><div><span>LCP</span><b class="l">—</b></div><div><span>CLS</span><b class="c">—</b></div><div><span>INP</span><b class="i">—</b></div></div>');
    var side=h('div','sc-checks'); wrap.appendChild(side);
    var fx=[['Imágenes en WebP o AVIF y del tamaño correcto',18],['Quitar scripts que bloquean la carga',14],['Reservar espacio a imágenes y banners',10],['Fuentes con font-display: swap',6],['Carga diferida debajo del pliegue',10]];
    var it=fx.map(function(f){ var e=h('div','sc-ck','<i></i><span>'+f[0]+'</span><em class="pts">+'+f[1]+'</em>'); side.appendChild(e); return e; });
    var sc=[34,52,66,76,82,92], lcp=[6.8,4.9,3.6,3.6,3.1,2.2], cls=[.31,.31,.31,.04,.04,.04], inp=[420,420,280,280,280,160];
    var fg=g.querySelector('.fg'), num=g.querySelector('.sc-gw strong'), L=g.querySelector('.l'), Cc=g.querySelector('.c'), I=g.querySelector('.i');
    function col(v,a,b){ return v<=a?'#188038':v<=b?'#e37400':'#d93025'; }
    function set(k){ var s=sc[k], c=s>=90?'#188038':s>=50?'#e37400':'#d93025'; fg.style.strokeDashoffset=326.7*(1-s/100); fg.style.stroke=c; num.style.color=c;
      L.textContent=lcp[k].toFixed(1)+' s'; L.style.color=col(lcp[k],2.5,4); Cc.textContent=cls[k].toFixed(2); Cc.style.color=col(cls[k],.1,.25); I.textContent=inp[k]+' ms'; I.style.color=col(inp[k],200,500); }
    return async function(run){
      for(;;){
        it.forEach(function(e){ e.classList.remove('ok'); }); set(0); num.textContent='34'; await wait(1400,run);
        for (var k=0;k<fx.length;k++){ await wait(700,run); it[k].classList.add('ok'); set(k+1); await countTo(num,sc[k],sc[k+1],500,run); }
        await wait(3400,run);
      }
    };
  };

  /* S1 · El ejercicio de la paleta */
  S.paleta = function(root){
    var box=h('div','sc-pal'); root.appendChild(box);
    var st=[['☀️ 8:00 a.m.','📺','La tele en la mañana','Te enteraste de que existía.','#1a73e8'],['🕐 1:00 p.m.','🪧','El anuncio en la calle','Se te antojó más.','#ea4335'],['🌙 8:00 p.m.','📺','La tele en la noche','Te recordó pedir los 10 pesos.','#188038'],['☀️ Al día siguiente','🏪','La tienda de la esquina','Estaba disponible: ahí la compraste.','#e37400']];
    var track=h('div','sc-ptrack','<span class="sc-kid">🧒</span>'); box.appendChild(track); var kid=track.firstChild;
    var grid=h('div','sc-pcards'); box.appendChild(grid);
    var cards=st.map(function(s){ var c=h('div','sc-pcard','<span class="sc-offb">Apagado</span><small>'+s[0]+'</small><span class="ic">'+s[1]+'</span><span class="sc-k" style="color:'+s[4]+'">'+s[2]+'</span><p>'+s[3]+'</p><div class="sc-cred"><i><em style="background:'+s[4]+'"></em></i><b>0%</b></div>'); grid.appendChild(c); return c; });
    var foot=h('div','sc-pfoot','<div class="sc-sold"><svg viewBox="0 0 40 80" class="sc-pop"><rect x="6" y="2" width="28" height="52" rx="14" fill="#ea4335"/><rect x="6" y="18" width="28" height="7" fill="#fff" opacity=".35"/><rect x="6" y="32" width="28" height="7" fill="#fff" opacity=".35"/><rect x="17" y="52" width="6" height="25" rx="3" fill="#d7a86e"/></svg><div><strong>0</strong><span>paletas vendidas esta semana</span></div></div><div><div class="sc-phase"><span>1 · El recorrido</span><span>2 · ¿Y si apago uno?</span><span>3 · ¿Quién se lleva el crédito?</span></div><div class="sc-verdict"></div></div>'); box.appendChild(foot);
    var sold=foot.querySelector('.sc-sold'), num=sold.querySelector('strong'), pop=sold.querySelector('.sc-pop'), ph=foot.querySelectorAll('.sc-phase span'), note=foot.querySelector('.sc-verdict');
    function phase(i){ ph.forEach(function(s,k){ s.classList.toggle('on',k===i); }); }
    async function say(t,run){ note.classList.remove('in'); await wait(220,run); note.innerHTML=t; note.classList.add('in'); }
    function credit(v){ cards.forEach(function(c,i){ var cr=c.querySelector('.sc-cred'); cr.classList.add('in'); cr.querySelector('em').style.width=v[i]+'%'; cr.querySelector('b').textContent=v[i]+'%'; }); }
    return async function(run){
      for(;;){
        phase(0); num.textContent='0'; sold.classList.remove('down'); note.className='sc-verdict';
        cards.forEach(function(c){ c.className='sc-pcard'; var cr=c.querySelector('.sc-cred'); cr.classList.remove('in'); cr.querySelector('em').style.width='0'; });
        kid.style.transition='none'; kid.style.left='12.5%'; await wait(60,run); kid.style.transition='';
        await say('Un niño, un día normal y cuatro contactos con la marca.',run);
        for (var i=0;i<4;i++){ kid.style.left=((i+.5)/4*100)+'%'; kid.classList.add('walk'); await wait(i?950:350,run); kid.classList.remove('walk'); cards[i].classList.add('lit'); await wait(1000,run); }
        pop.classList.add('pop'); await countTo(num,0,100,700,run); await wait(300,run); pop.classList.remove('pop');
        await say('Cuatro contactos, <b>100 paletas</b> vendidas. ¿Cuál de los cuatro las vendió?',run); await wait(2800,run);
        phase(1);
        var sc=[[0,35,'Sin la tele de la mañana casi nadie sabe que existe: <b>35 paletas</b>.'],[1,70,'Sin el anuncio de la calle se antoja menos: <b>70 paletas</b>.'],[2,78,'Sin el recordatorio de la noche nadie pide los 10 pesos: <b>78 paletas</b>.']];
        for (var k=0;k<sc.length;k++){ var c=cards[sc[k][0]]; c.classList.remove('lit'); c.classList.add('off'); sold.classList.add('down'); await say(sc[k][2],run); await countTo(num,100,sc[k][1],600,run); await wait(2200,run);
          c.classList.remove('off'); c.classList.add('lit'); sold.classList.remove('down'); await countTo(num,sc[k][1],100,400,run); await wait(400,run); }
        await say('Si apagas uno, los demás venden menos. <b>Todos contribuyen.</b>',run); await wait(2600,run);
        phase(2);
        credit([0,0,0,100]); await say('<b>Último clic:</b> la tienda se lleva el 100% del crédito solo porque ahí se pagó.',run); await wait(3600,run);
        credit([30,22,20,28]); await say('<b>Basado en datos:</b> cada contacto recibe lo que aportó. En Google Ads, YouTube es la tele y la búsqueda de marca es la tienda.',run); await wait(5000,run);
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
