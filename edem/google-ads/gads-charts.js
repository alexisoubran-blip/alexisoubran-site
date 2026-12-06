/* Gráficas conceptuales del Programa Directivo Google Ads & Analytics. <div class="chart" data-chart="nombre"></div> */
(function(){
  var B='#4285f4',R='#ea4335',Y='#fbbc04',G='#34a853',COL=[B,R,Y,G];
  function svg(w,h,inner,label){return '<svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+label+'">'+inner+'</svg>';}
  function t(x,y,s,cls,anchor,size,fill){return '<text x="'+x+'" y="'+y+'" class="'+(cls||'')+'" text-anchor="'+(anchor||'start')+'" font-size="'+(size||14)+'"'+(fill?' style="fill:'+fill+'"':'')+'>'+s+'</text>';}
  function box(x,y,w,h,col,label,sub,delay,dark){var o='<g class="pop" style="transition-delay:'+(delay||0)+'s"><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="12" fill="'+(dark?col:'var(--card)')+'" stroke="'+col+'" stroke-width="2"/>';
    o+=t(x+w/2,y+(sub?h/2-2:h/2+6),label,'t-strong','middle',15,dark?'#fff':null);if(sub)o+=t(x+w/2,y+h/2+18,sub,'','middle',12,dark?'rgba(255,255,255,.85)':null);return o+'</g>';}
  function line(x1,y1,x2,y2,col){return '<path class="draw" style="stroke:'+(col||'var(--line)')+';fill:none" stroke-width="2" d="M'+x1+' '+y1+' C'+x1+' '+((y1+y2)/2)+' '+x2+' '+((y1+y2)/2)+' '+x2+' '+y2+'"/>';}
  function smooth(pts){var d='M'+pts[0][0]+' '+pts[0][1];for(var i=1;i<pts.length;i++){var p0=pts[i-1],p1=pts[i],mx=(p0[0]+p1[0])/2;d+=' C'+mx+' '+p0[1]+' '+mx+' '+p1[1]+' '+p1[0]+' '+p1[1];}return d;}

  var C={
    /* S1 · Estructura de cuenta */
    estructura:function(){
      var o='';
      o+=box(360,10,280,58,B,'Cuenta','facturación · conversiones · audiencias',0,true);
      var camps=[[90,'Búsqueda · Marca','presupuesto propio'],[400,'Búsqueda · Categoría','AI Max + Smart Bidding'],[740,'Performance Max','feed / recursos']];
      camps.forEach(function(c,i){o+=line(500,68,c[0]+100,110,COL[i+1]);o+=box(c[0],110,200,60,COL[i+1],c[1],c[2],.15+i*.08);});
      var ags=[[20,'Marca exacta',150],[185,'Marca + producto',180],[390,'Servicio A',150],[555,'Servicio B',150],[740,'Grupo de recursos',200]];
      var par=[190,190,500,500,840];
      ags.forEach(function(a,i){var w=a[2];o+=line(par[i],170,a[0]+w/2,226);o+=box(a[0],226,w,48,'var(--line)',a[1],'',.35+i*.06);});
      o+=t(500,312,'Dentro de cada grupo: palabras clave del mismo tema + 1 anuncio RSA fuerte + recursos','','middle',14);
      return svg(1000,330,o,'Estructura de una cuenta de Google Ads')+'<p class="cap">Regla: cada campaña existe porque necesita un presupuesto, una estrategia de oferta o una segmentación distinta. Si no, va como grupo de anuncios.</p>';
    },
    /* S1 · Concordancias */
    match:function(){
      var o='',cx=330,cy=200,r=[[190,'AI Max','búsqueda por intención + landing',G],[145,'Amplia','significado relacionado',Y],[98,'Frase','incluye el significado',R],[52,'Exacta','mismo significado',B]];
      r.forEach(function(c,i){o+='<circle class="pop" style="transition-delay:'+(i*.12)+'s" cx="'+cx+'" cy="'+cy+'" r="'+c[0]+'" fill="'+c[3]+'" fill-opacity="'+(0.12+i*0.1)+'" stroke="'+c[3]+'" stroke-width="2"/>';
        o+='<line class="axis" x1="'+(cx+c[0]*0.72)+'" y1="'+(cy-c[0]*0.69)+'" x2="620" y2="'+(40+i*95)+'"/>'+t(632,46+i*95,c[1],'t-strong','start',20)+t(632,70+i*95,c[2],'','start',14);});
      return svg(1000,400,o,'Tipos de concordancia de palabras clave')+'<p class="cap">Más alcance hacia afuera, más control hacia adentro. La amplia y AI Max funcionan mejor con Smart Bidding y buenas conversiones.</p>';
    },
    /* S1 · Ad Rank */
    adrank:function(){
      var o='',parts=[['Oferta máxima','lo que estás dispuesto a pagar',B],['Calidad del anuncio','CTR esperado · relevancia · landing',G],['Umbrales','calidad mínima para aparecer',Y],['Contexto','búsqueda, dispositivo, hora, ubicación',R],['Recursos','impacto esperado de extensiones y formatos','#9aa0a6']];
      parts.forEach(function(p,i){var y=20+i*64;o+='<rect class="grow" style="transition-delay:'+(i*.1)+'s" x="40" y="'+y+'" width="12" height="48" rx="4" fill="'+p[2]+'"/>'+t(70,y+22,p[0],'t-strong','start',18)+t(70,y+42,p[1],'','start',14);});
      o+='<path class="draw" style="stroke:var(--fg);fill:none" stroke-width="2" d="M540 50 C600 50 600 180 660 180 M540 310 C600 310 600 180 660 180"/>';
      o+='<g class="pop" style="transition-delay:.6s"><circle cx="790" cy="180" r="120" fill="#1a73e8"/>'+t(790,170,'AD RANK','t-strong','middle',24,'#fff')+t(790,198,'posición y si apareces','','middle',14,'rgba(255,255,255,.9)')+'</g>';
      return svg(1000,350,o,'Componentes del Ad Rank')+'<p class="cap">Con mejor calidad puedes ganar posiciones más altas pagando menos por clic que un competidor con más oferta.</p>';
    },
    /* S1 · Escalera de oferta */
    pujas:function(){
      var L=70,R2=960,T=30,Bt=330,o='',X=function(v){return L+(R2-L)*v;},Yv=function(v){return Bt-(Bt-T)*v;};
      o+='<line class="axis" x1="'+L+'" x2="'+R2+'" y1="'+Bt+'" y2="'+Bt+'"/><line class="axis" x1="'+L+'" x2="'+L+'" y1="'+T+'" y2="'+Bt+'"/>';
      var s=[['CPC manual / Max. clics','tráfico, sin datos',.02,.08,'#9aa0a6'],['Maximizar conversiones','empieza a convertir',.22,.3,B],['CPA objetivo','volumen estable',.42,.5,G],['Maximizar valor','ventas con valor',.62,.7,Y],['ROAS objetivo (+ Exploration)','valor estable y rentable',.8,.9,R]];
      s.forEach(function(p,i){var x=X(p[2]),w=X(p[2]+.18)-x,y=Yv(p[3]);o+='<rect class="growy" style="transition-delay:'+(i*.12)+'s" x="'+x+'" y="'+y+'" width="'+w+'" height="'+(Bt-y)+'" rx="8" fill="'+p[4]+'" fill-opacity=".85"/>'+t(x+w/2,y-26,p[0],'t-strong','middle',13)+t(x+w/2,y-9,p[1],'','middle',12);});
      o+=t((L+R2)/2,Bt+30,'Más conversiones y datos de valor confiables →','t-strong','middle',14);
      o+='<text x="28" y="'+((T+Bt)/2)+'" transform="rotate(-90 28 '+((T+Bt)/2)+')" text-anchor="middle" font-size="14" class="t-strong">Qué tanto decide la IA →</text>';
      return svg(1000,370,o,'Escalera de estrategias de oferta según madurez de datos')+'<p class="cap">Ilustrativo: subes de escalón cuando la medición es confiable y hay volumen de conversiones constante.</p>';
    },
    /* S1 · Presupuesto diario promedio */
    presupuesto:function(){
      var L=60,R2=960,T=20,Bt=300,o='',days=30,avg=1000,max=2000,Yv=function(v){return Bt-(Bt-T)*v/2200;},bw=(R2-L)/days;
      var sp=[600,900,1400,800,1100,1900,700,1000,1200,950,1300,500,1500,1000,1100,800,1700,900,1000,1200,1400,600,1000,1100,900,1500,800,1050,950,1050];
      o+='<line class="grid-l" x1="'+L+'" x2="'+R2+'" y1="'+Yv(avg)+'" y2="'+Yv(avg)+'"/><line style="stroke:'+R+'" stroke-dasharray="6 6" stroke-width="2" x1="'+L+'" x2="'+R2+'" y1="'+Yv(max)+'" y2="'+Yv(max)+'"/>';
      sp.forEach(function(v,i){o+='<rect class="growy" style="transition-delay:'+(i*.02)+'s" x="'+(L+i*bw+3)+'" y="'+Yv(v)+'" width="'+(bw-6)+'" height="'+(Bt-Yv(v))+'" rx="3" fill="'+(v>avg?B:'#8ab4f8')+'"/>';});
      o+='<line class="axis" x1="'+L+'" x2="'+R2+'" y1="'+Bt+'" y2="'+Bt+'"/>';
      o+=t(R2,Yv(avg)-8,'Presupuesto diario promedio','t-strong','end',13)+t(R2,Yv(max)-8,'Tope en un solo día: 2×','t-strong','end',13,R);
      o+=t(L,Bt+24,'Día 1','','start',12)+t(R2,Bt+24,'Día 30','','end',12);
      return svg(1000,330,o,'Gasto diario contra presupuesto promedio')+'<p class="cap">Ilustrativo: algunos días gasta más y otros menos, pero en el mes no cobra más de 30.4 × el presupuesto diario promedio.</p>';
    },
    /* S1 · Audiencias por intención */
    audiencias:function(){
      var rows=[['Tus datos','visitantes, clientes, Customer Match',96,B],['Segmentos personalizados','palabras, URLs y apps de tu cliente',78,R],['En el mercado','investigando para comprar ahora',62,Y],['Eventos de vida','mudanza, boda, graduación',48,G],['Afinidad','intereses y hábitos de largo plazo',34,'#9aa0a6']],o='';
      rows.forEach(function(r,i){var w=640*r[2]/100,y=10+i*58;o+='<rect class="grow" style="transition-delay:'+(i*.1)+'s" x="300" y="'+y+'" width="'+w+'" height="44" rx="8" fill="'+r[3]+'"/>'+t(284,y+20,r[0],'t-strong','end',15)+t(284,y+38,r[1],'','end',12);});
      o+=t(300,318,'Menos intención ←','','start',13)+t(940,318,'→ Más intención y valor','t-strong','end',13);
      return svg(1000,330,o,'Tipos de audiencia ordenados por intención')+'<p class="cap">Escala ilustrativa. En Búsqueda, úsalas primero en "observación" para aprender sin limitar el alcance.</p>';
    },
    /* S2 · Embudo GA4 */
    embudo:function(){
      var rows=[['session_start','Sesiones',100],['view_item','Vio producto',58],['add_to_cart','Agregó al carrito',21],['begin_checkout','Inició pago',11],['purchase','Compró',4.2]],o='';
      rows.forEach(function(r,i){var w=620*r[2]/100,x=330+(620-w)/2,y=10+i*62;o+='<rect class="grow" style="transition-delay:'+(i*.12)+'s;transform-origin:center" x="'+x+'" y="'+y+'" width="'+w+'" height="48" rx="8" fill="'+COL[i%4]+'"/>'+t(300,y+22,r[1],'t-strong','end',16)+t(300,y+40,r[0],'','end',12)+(w>90?t(640,y+31,r[2]+'%','t-strong','middle',15,'#fff'):t(x+w+12,y+31,r[2]+'%','t-strong','start',15));
        if(i){var drop=Math.round((1-r[2]/rows[i-1][2])*100);o+=t(960,y+30,'−'+drop+'%','','end',13);}});
      return svg(1000,330,o,'Embudo de compra con eventos de GA4')+'<p class="cap">Cifras ilustrativas. El paso con la caída más grande es la primera hipótesis de optimización.</p>';
    },
    /* S2 · Atribución */
    atribucion:function(){
      var tp=[['YouTube','Demand Gen'],['Búsqueda','genérica'],['Display','remarketing'],['Búsqueda','marca']],o='',X=function(i){return 200+i*190;};
      tp.forEach(function(p,i){var x=X(i);o+=box(x,20,160,60,COL[i],p[0],p[1],i*.1);o+='<path class="draw" style="stroke:var(--fg);fill:none" stroke-width="2" d="M'+(x+162)+' 50 L'+(x+188)+' 50"/>';});
      o+=t(X(4),56,'Venta','t-strong','start',17);
      var models=[['Último clic',[0,0,0,100]],['Basado en datos',[20,35,15,30]]];
      models.forEach(function(m,j){var y=120+j*120;o+=t(180,y+50,m[0],'t-strong','end',15);
        m[1].forEach(function(v,i){var x=X(i),h=80*v/100;o+='<rect class="growy" style="transition-delay:'+(.3+i*.08)+'s" x="'+(x+40)+'" y="'+(y+80-h)+'" width="80" height="'+Math.max(h,2)+'" rx="4" fill="'+COL[i]+'"/>'+t(x+80,y+100,v+'%','t-strong','middle',14);});});
      return svg(1000,360,o,'Crédito de conversión según modelo de atribución')+'<p class="cap">Repartos ilustrativos. El modelo basado en datos es el predeterminado en Google Ads y GA4.</p>';
    },
    /* S2 · Impacto de CRO */
    cro:function(){
      var o='',L=120,Bt=300,sc=function(v){return 240*v;};
      var bars=[['Tasa de conversión 1.5%','300 conversiones','CPA $500',.5,'#9aa0a6'],['Tasa de conversión 3%','600 conversiones','CPA $250',1,B]];
      bars.forEach(function(b,i){var x=L+i*400,h=sc(b[3]);o+='<rect class="growy" style="transition-delay:'+(i*.2)+'s" x="'+x+'" y="'+(Bt-h)+'" width="220" height="'+h+'" rx="10" fill="'+b[4]+'"/>'+t(x+110,Bt-h-34,b[1],'t-strong','middle',20)+t(x+110,Bt-h-12,b[2],'','middle',15)+t(x+110,Bt+26,b[0],'t-strong','middle',14);});
      o+='<line class="axis" x1="80" x2="920" y1="'+Bt+'" y2="'+Bt+'"/>';
      o+=t(960,120,'Mismo tráfico','t-strong','end',16)+t(960,142,'20,000 clics · $150,000','','end',14)+t(960,174,'2× conversiones','t-strong','end',16,G)+t(960,196,'½ CPA','t-strong','end',16,G);
      return svg(1000,340,o,'Impacto de duplicar la tasa de conversión')+'<p class="cap">Ejemplo con números redondos: mejorar la landing puede mover más el CPA que cualquier ajuste de oferta.</p>';
    },
    /* S3 · Ventanas de remarketing */
    retargeting:function(){
      var L=60,R2=960,o='',X=function(d){return L+(R2-L)*Math.log(d+1)/Math.log(541);};
      var seg=[[0,7,'1–7 días','Abandonó carrito: oferta o recordatorio',B],[7,30,'8–30 días','Vio producto: prueba social, comparativas',R],[30,90,'31–90 días','Visitó: contenido y novedades',Y],[90,540,'91–540 días','Clientes: recompra, upsell, exclusión',G]];
      seg.forEach(function(s,i){var x=X(s[0]),w=X(s[1])-x;o+='<rect class="grow" style="transition-delay:'+(i*.12)+'s" x="'+x+'" y="40" width="'+w+'" height="46" rx="8" fill="'+s[4]+'"/>'+t(x+w/2,69,s[2],'t-strong','middle',14,'#fff')+t(x+4,118+i*30,'● '+s[3],'','start',14,null).replace('● ','<tspan style="fill:'+s[4]+'">●</tspan> ');});
      [0,7,30,90,540].forEach(function(d){o+=t(X(d),30,d+'d','','middle',12);});
      return svg(1000,250,o,'Ventanas de remarketing por días desde la última visita')+'<p class="cap">Escala logarítmica. La membresía máxima de un segmento de datos en Google Ads es de 540 días.</p>';
    },
    /* S3 · Niveles de automatización */
    automatizacion:function(){
      var lv=[['Recomendaciones','sugerencias de Google: tú decides',B],['Reglas automatizadas','si pasa X, haz Y, sin programar',R],['Scripts','JavaScript dentro de Google Ads',Y],['API + IA','integraciones y agentes a la medida',G]],o='';
      lv.forEach(function(l,i){var x=40+i*240,y=230-i*60,h=70+i*60;o+='<rect class="growy" style="transition-delay:'+(i*.12)+'s" x="'+x+'" y="'+y+'" width="220" height="'+h+'" rx="12" fill="'+l[2]+'"/>'+t(x+110,y+32,l[0],'t-strong','middle',16,'#fff')+t(x+110,y+54,l[1],'','middle',12,'rgba(255,255,255,.92)');});
      o+='<line class="axis" x1="30" x2="990" y1="300" y2="300"/>'+t(40,326,'Fácil y rígido','','start',13)+t(980,326,'Potente y flexible → requiere más criterio y gobierno','t-strong','end',13);
      return svg(1000,340,o,'Niveles de automatización en Google Ads');
    },
    /* S3 · Integraciones */
    integraciones:function(){
      var cx=500,cy=200,o='',it=[['GA4','eventos clave y audiencias',B],['Tag Manager','etiquetas y conversiones',R],['Merchant Center','catálogo · Shopping y PMax',Y],['CRM','conversiones offline',G],['Looker Studio','tableros',B],['BigQuery','datos crudos de GA4',R],['Search Console','orgánico + pagado',Y],['YouTube','audiencias y video',G]];
      it.forEach(function(s,i){var a=-Math.PI/2+i*2*Math.PI/it.length,x=cx+Math.cos(a)*350,y=cy+Math.sin(a)*155;o+='<line class="draw" style="stroke:'+s[2]+'" stroke-width="2" x1="'+cx+'" y1="'+cy+'" x2="'+x+'" y2="'+y+'"/>';o+=box(x-95,y-27,190,54,s[2],s[0],s[1],.2+i*.06);});
      o+='<g class="pop"><circle cx="'+cx+'" cy="'+cy+'" r="70" fill="#1a73e8"/>'+t(cx,cy-2,'Google','t-strong','middle',18,'#fff')+t(cx,cy+20,'Ads','t-strong','middle',18,'#fff')+'</g>';
      return svg(1000,410,o,'Integraciones de Google Ads');
    },
    /* Curva de madurez (marco de Google para Partners) */
    madurez:function(){
      var st=[['1','Objetivos',B],['2','Medición y fundamentos',R],['3','Rendimiento con IA',Y],['4','Evaluar y crecer',G]],o='';
      var pts=[[110,230],[380,180],[650,110],[900,40]];
      o+='<path class="draw" style="stroke:var(--line);fill:none" stroke-width="3" d="M40 250 C320 230 560 160 960 20"/>';
      st.forEach(function(s,i){var p=pts[i];o+='<g class="pop" style="transition-delay:'+(i*.15)+'s"><circle cx="'+p[0]+'" cy="'+p[1]+'" r="24" fill="'+s[2]+'"/>'+t(p[0],p[1]+8,s[0],'t-strong','middle',20,'#fff')+'</g>'+t(p[0],p[1]+56,s[1],'t-strong','middle',16);});
      return svg(1000,300,o,'Curva de madurez digital de Google en cuatro etapas');
    },
    /* Binet & Field: activación vs construcción de marca */
    binet:function(){
      var L=70,R2=960,T=30,Bt=300,o='',X=function(v){return L+(R2-L)*v;},Yv=function(v){return Bt-(Bt-T)*v;};
      o+='<line class="axis" x1="'+L+'" x2="'+R2+'" y1="'+Bt+'" y2="'+Bt+'"/><line class="axis" x1="'+L+'" x2="'+L+'" y1="'+T+'" y2="'+Bt+'"/>';
      var act=[[0,0],[.05,.55],[.12,.6],[.2,.35],[.3,.42],[.36,.62],[.45,.38],[.55,.5],[.62,.66],[.72,.42],[.82,.56],[.9,.64],[1,.46]];
      var brand=[[0,0],[.25,.18],[.5,.38],[.75,.6],[1,.86]];
      o+='<path class="draw" style="stroke:#9aa0a6;fill:none" stroke-width="3" d="'+act.map(function(p,i){return (i?'L':'M')+X(p[0])+' '+Yv(p[1]);}).join(' ')+'"/>';
      o+='<path class="draw" style="stroke:'+B+';fill:none" stroke-width="5" d="M'+X(0)+' '+Yv(0)+' C'+X(.4)+' '+Yv(.2)+' '+X(.7)+' '+Yv(.5)+' '+X(1)+' '+Yv(.86)+'"/>';
      o+=t(X(1),Yv(.86)-14,'Construcción de marca: crecimiento a largo plazo','t-strong','end',15,B)+t(X(.62),Yv(.66)-14,'Activación: picos de corto plazo','t-strong','middle',14);
      o+=t((L+R2)/2,Bt+28,'Tiempo →','','middle',13)+'<text x="28" y="'+((T+Bt)/2)+'" transform="rotate(-90 28 '+((T+Bt)/2)+')" text-anchor="middle" font-size="13">ventas sobre la base</text>';
      return svg(1000,340,o,'Efecto de la activación de ventas contra la construcción de marca en el tiempo')+'<p class="cap">Basado en la investigación de Les Binet y Peter Field (Media in Focus). Curvas ilustrativas.</p>';
    },
    /* Mapa del programa */
    programa:function(){
      var o='',s=[['S1','Medición: la base','4 dic'],['S2','Google Ads a fondo','11 dic'],['S3','Datos, remarketing, automatización e IA','18 dic']];
      s.forEach(function(x,i){var cx=170+i*330;if(i<2)o+='<line class="draw" style="stroke:var(--line)" stroke-width="3" x1="'+(cx+66)+'" y1="80" x2="'+(cx+264)+'" y2="80"/>';
        o+='<g class="pop" style="transition-delay:'+(i*.15)+'s"><circle cx="'+cx+'" cy="80" r="64" fill="'+[B,R,G][i]+'"/>'+t(cx,94,x[0],'t-strong','middle',36,'#fff')+'</g>'+t(cx,180,x[1],'t-strong','middle',17)+t(cx,204,x[2],'','middle',14);});
      return svg(1000,220,o,'Las tres sesiones del programa');
    }
  };
  var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.2}):null;
  document.querySelectorAll('[data-chart]').forEach(function(el){
    var f=C[el.getAttribute('data-chart')]; if(!f) return;
    el.innerHTML=f();
    el.querySelectorAll('.draw').forEach(function(p){try{p.style.setProperty('--len',Math.ceil(p.getTotalLength()+2));}catch(e){}});
    if(io) io.observe(el); else el.classList.add('in');
  });
})();
