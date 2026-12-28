/* Landings de los cursos: campo de partículas (WebGL), chat, prueba y animaciones.
   Todo parte de una página completa y legible; si algo falla, queda estática. */
(() => {
  const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches, root = document.documentElement;
  const track = event => { (window.dataLayer = window.dataLayer || []).push({ event }); };
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), smooth = t => t * t * (3 - 2 * t);

  /* ---------- La prueba ---------- */
  (() => {
    const g = $('#cl-giro'), c = $('#cl-ciudad'), a = $('#cl-abrir'), b = $('#cl-copiar'); if (!g) return;
    const val = i => i.value.trim() || i.placeholder;
    const q = () => `¿Qué ${val(g)} me recomiendas en ${val(c)}? Dame 3 opciones y dime por qué.`;
    const fit = !CSS.supports('field-sizing', 'content');
    const r = () => { a.href = 'https://chatgpt.com/?q=' + encodeURIComponent(q()); if (fit) [g, c].forEach(i => { i.style.width = Math.max(4, val(i).length * .56 + .6) + 'em'; }); };
    [g, c].forEach(i => i.addEventListener('input', r)); r();
    $$('.cx-chips button').forEach(x => x.addEventListener('click', () => { g.value = x.textContent; r(); g.focus({ preventScroll: true }); }));
    a.addEventListener('click', () => track('curso_geo_prueba'));
    b.addEventListener('click', () => {
      const say = t => { b.textContent = t; setTimeout(() => { b.textContent = 'Copiar la pregunta'; }, 2000); };
      navigator.clipboard ? navigator.clipboard.writeText(q()).then(() => say('Copiada'), () => say('No se pudo copiar')) : say('No se pudo copiar');
      track('curso_geo_prueba_copiar');
    });
  })();

  /* ---------- Chat del hero ---------- */
  (() => {
    const box = $('.cx-chat'); if (!box || box.hasAttribute('data-camps')) return;
    const q = $('.cx-q', box), txt = $('span', q), btn = $$('.cx-tog button', box), rows = $$('.cx-rows li:not(.me)', box), ans = $('.cx-a', box), say = ans.textContent;
    const set = s => { box.dataset.s = s; btn.forEach(b => b.setAttribute('aria-pressed', b.dataset.to === s)); };
    const asks = [txt.textContent, '¿Qué agencia de reclutamiento me recomiendas en Monterrey?', '¿Qué clínica dental me recomiendas en la Ciudad de México?'];
    let auto = !RM; const wait = ms => new Promise(r => setTimeout(r, ms));
    btn.forEach(b => b.addEventListener('click', () => { auto = false; set(b.dataset.to); }));
    const visible = async () => { while (document.hidden || box.getBoundingClientRect().bottom < 0) await wait(500); };
    (async () => {
      if (!auto) return;
      for (const ask of asks) {
        await visible(); if (!auto) return;
        set('hoy'); box.classList.add('load'); ans.textContent = 'Buscando opciones…'; q.classList.add('typing');
        for (let i = 1; i <= ask.length && auto; i++) { txt.textContent = ask.slice(0, i); await wait(24); }
        txt.textContent = ask; q.classList.remove('typing'); if (auto) await wait(750);
        rows.forEach(r => r.style.setProperty('--i', +r.dataset.i + .5)); box.offsetWidth; ans.textContent = say; box.classList.remove('load');
        for (const r of rows) { r.style.setProperty('--i', r.dataset.i); if (auto) await wait(180); }
        for (let t = 0; t < 30 && auto; t++) await wait(100);
        if (!auto) return; set('meta'); for (let t = 0; t < 38 && auto; t++) await wait(100);
      }
    })();
    if (!RM && matchMedia('(pointer: fine)').matches) $('.cx-hero').addEventListener('pointermove', e => {
      box.style.setProperty('--ry', (e.clientX / innerWidth - .5) * 9 + 'deg'); box.style.setProperty('--rx', (.5 - e.clientY / innerHeight) * 7 + 'deg');
    });
  })();

  /* ---------- Marcas ---------- */
  (() => {
    const t = $('.cx-mq-t'), p = $('.cx-pause'); if (!t || RM) return;
    const s = t.firstElementChild, n = Math.ceil(innerWidth * 1.2 / s.offsetWidth) + 1;
    for (let i = 1; i < n; i++) { const c = s.cloneNode(true); c.setAttribute('aria-hidden', 'true'); t.append(c); }
    t.style.setProperty('--n', n); t.classList.add('go');
    p.addEventListener('click', () => { const on = t.parentNode.classList.toggle('stop'); p.setAttribute('aria-pressed', on); });
  })();

  document.querySelectorAll('[data-fin]').forEach(e => { if (Date.now() > new Date(e.dataset.fin)) e.remove(); });
  /* ---------- Preventa: fecha límite real; al pasar, queda el precio regular ---------- */
  (() => {
    const m = $('main.cx'), els = $$('.cx-count'), pre = new Date(m.dataset.preventa), start = new Date(m.dataset.inicio);
    const u = (n, s) => `${n} ${s}${n === 1 ? '' : 's'}`;
    const left = t => { const s = Math.floor((t - Date.now()) / 1000), d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), i = Math.floor(s % 3600 / 60); return d ? `${u(d, 'día')}${h ? ` y ${u(h, 'hora')}` : ''}` : `${u(h, 'hora')} y ${i} min`; };
    const tick = () => { const n = Date.now(), on = n < pre; m.classList.toggle('regular', !on); els.forEach(e => { if (on) e.textContent = `La preventa termina en ${left(pre)}`; else if (n < start) e.textContent = `Empezamos en ${left(start)}`; }); };
    tick(); setInterval(tick, 30000);
  })();

  /* ---------- Curso de medición: campañas y calculadora ---------- */
  (() => {
    const box = $('.cx-chat[data-camps]'); if (!box) return;
    const btn = $$('.cx-tog button', box), set = s => { box.dataset.s = s; btn.forEach(b => b.setAttribute('aria-pressed', b.dataset.to === s)); };
    let n = 0; const t = RM ? 0 : setInterval(() => { if (document.hidden) return; set(box.dataset.s === 'hoy' ? 'meta' : 'hoy'); if (++n > 4) clearInterval(t); }, 4200);
    btn.forEach(b => b.addEventListener('click', () => { clearInterval(t); set(b.dataset.to); }));
    if (!RM && matchMedia('(pointer: fine)').matches) $('.cx-hero').addEventListener('pointermove', e => { box.style.setProperty('--ry', (e.clientX / innerWidth - .5) * 9 + 'deg'); box.style.setProperty('--rx', (.5 - e.clientY / innerHeight) * 7 + 'deg'); });
    if (!$('#c-gasto')) return;
    const ids = ['c-gasto', 'c-msj', 'c-ventas', 'c-vis'].map(i => document.getElementById(i)), out = $$('.cx-calc strong'), num = i => +(i.value || i.placeholder).replace(/\D/g, '') || 0, mx = v => '$' + Math.round(v).toLocaleString('es-MX');
    const fit = !CSS.supports('field-sizing', 'content'); let sent = false;
    const calc = () => { const [g, m, v, w] = ids.map(num); out[0].textContent = m ? mx(g / m) : '—'; out[1].textContent = v ? mx(g / v) : '—'; out[2].textContent = w && m <= w ? (Math.round(m / w * 1000) / 10).toLocaleString('es-MX') + '%' : '—'; if (fit) ids.forEach(i => { i.style.width = Math.max(3, (i.value || i.placeholder).length * .62 + .5) + 'em'; }); };
    ids.forEach(i => i.addEventListener('input', () => { const d = i.value.replace(/\D/g, '').slice(0, 9); i.value = d ? (+d).toLocaleString('es-MX') : ''; calc(); if (!sent) { sent = true; track('curso_medicion_calculadora'); } })); calc();
  })();

  /* ---------- Curso de leads: cuántos se caen ---------- */
  (() => {
    const ids = ['l-leads', 'l-hablo', 'l-ventas'].map(i => document.getElementById(i)); if (!ids[0]) return;
    const out = $$('.cx-calc strong'), num = i => +(i.value || i.placeholder).replace(/\D/g, '') || 0, f = v => v.toLocaleString('es-MX'); let sent = false;
    const fit = !CSS.supports('field-sizing', 'content');
    const calc = () => { const [l, h, v] = ids.map(num), ok = h > 0 && h <= l && v <= h; out[0].textContent = h <= l ? f(l - h) : '—'; out[1].textContent = ok ? f(Math.round((l - h) * v / h)) : '—'; out[2].textContent = ok ? Math.round(v / h * 100) + '%' : '—'; if (fit) ids.forEach(i => { i.style.width = Math.max(3, (i.value || i.placeholder).length * .62 + .5) + 'em'; }); };
    ids.forEach(i => i.addEventListener('input', () => { const d = i.value.replace(/\D/g, '').slice(0, 7); i.value = d ? (+d).toLocaleString('es-MX') : ''; calc(); if (!sent) { sent = true; track('curso_leads_calculadora'); } })); calc();
  })();

  /* ---------- Barra fija de escritorio ---------- */
  (() => {
    const d = $('.cx-dock'); if (!d || !('IntersectionObserver' in window)) return;
    const out = new Set(), io = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? out.add(e.target) : out.delete(e.target)); d.classList.toggle('on', !out.size); });
    [$('.cx-hero'), $('.cx-ticket'), $('.cx-end'), $('.site-footer')].forEach(e => e && io.observe(e));
  })();

  /* ---------- Campo de partículas: esfera, pregunta, fuentes, #1 ---------- */
  const field = async () => {
    const cv = $('.cx-view canvas'), stage = $('.cx-stage'); if (!cv) return;
    const gl = cv.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: 'low-power' }); if (!gl) return;
    try { await Promise.race([document.fonts.load('700 100px Archivo'), new Promise(r => setTimeout(r, 1200))]); } catch (e) { /* usa la fuente del sistema */ }
    const small = innerWidth < 901, N = small ? 4400 : 11000;
    let seed = 11; const R = () => (seed = seed * 16807 % 2147483647) / 2147483647, G = () => (R() + R() + R() - 1.5) / 1.5;
    const SRC = stage.dataset.fuentes.split(',').map((n, i) => { const a = Math.PI / 2 + i * Math.PI * 2 / 5; return { n, x: Math.cos(a) * .74, y: Math.sin(a) * .7 }; });
    const glyph = (t, size, isYou) => {
      const w = 700, h = 700, c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true });
      x.font = `700 ${size}px Archivo, Arial, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; const m = x.measureText(t); x.fillText(t, w / 2, h / 2 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2);
      const d = x.getImageData(0, 0, w, h).data, pts = []; for (let j = 0; j < h; j += 2) for (let i = 0; i < w; i += 2) if (d[(j * w + i) * 4 + 3] > 128) pts.push([i, j]);
      return () => { const p = pts[Math.floor(R() * pts.length)], X = (p[0] + R() * 2 - w / 2) / 350, Y = -(p[1] + R() * 2 - h / 2) / 350; return [X, Y, G() * .16, isYou(X, Y) ? 1 : 0]; };
    };
    const ask = glyph('?', 720, (x, y) => y < -.46), cut = +stage.dataset.corte, one = glyph(stage.dataset.final, +stage.dataset.tam, x => x > cut);
    const orb = i => { if (i % 40 === 0) { return [1.02 + G() * .035, .5 + G() * .035, .1 + G() * .035, 1]; } const y = 1 - 2 * (i + .5) / N, r = Math.sqrt(1 - y * y), a = i * 2.39996, k = R() < .72 ? .86 : .86 * Math.cbrt(R()); return [Math.cos(a) * r * k, y * k, Math.sin(a) * r * k, 0]; };
    const net = () => { const u = R(); if (u < .15) return [G() * .15, G() * .15, G() * .15, 1]; const s = SRC[Math.floor(R() * 5)]; if (u < .66) return [s.x + G() * .16, s.y + G() * .16, G() * .16, 0]; const k = R(); return [s.x * k + G() * .012, s.y * k + G() * .012, 0, k < .5 ? 1 : 0]; };
    const S = 18, D = new Float32Array(N * S);
    for (let i = 0; i < N; i++) {
      const dust = R() < .07, fs = dust ? (() => { const p = [G() * 3.4, G() * 1.9, G() * .8, 0]; return [p, p, p, p]; })() : [orb(i), ask(), net(), one()];
      for (let f = 0; f < 4; f++) { D.set(fs[f].slice(0, 3), i * S + f * 3); D[i * S + 12 + f] = fs[f][3]; } D[i * S + 16] = R(); D[i * S + 17] = dust ? 1 : 0;
    }
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }, P = gl.createProgram();
    gl.attachShader(P, sh(gl.VERTEX_SHADER, `attribute vec3 a0,a1,a2,a3;attribute vec4 w;attribute vec2 r;uniform float p,t,asp,dpr,sc;uniform vec2 off,ms;varying vec3 col;varying float al;
float k(float x){float d=r.x*.4;return smoothstep(d,d+.6,x);}
void main(){float k1=k(p),k2=k(p-1.),k3=k(p-2.);vec3 q=mix(mix(mix(a0,a1,k1),a2,k2),a3,k3);float y=mix(mix(mix(w.x,w.y,k1),w.z,k2),w.w,k3);
float b=k1*(1.-k1)+k2*(1.-k2)+k3*(1.-k3);float n=r.x*6.283*7.;q+=b*vec3(sin(n+t*.6),cos(n*1.7+t*.5),sin(n*2.3))*.85*(.4+r.x);
q+=vec3(sin(t*.7+n),cos(t*.6+n*1.3),0.)*.007;float s=t*.16*(1.-k1)*(1.-r.y)+ms.x*.34;float cs=cos(s),sn=sin(s);q=vec3(q.x*cs+q.z*sn,q.y,q.z*cs-q.x*sn);float u=ms.y*.24;q=vec3(q.x,q.y*cos(u)-q.z*sin(u),q.z*cos(u)+q.y*sin(u));
float z=1./(1.-q.z*.26);vec2 o=mix(off,vec2(0.),r.y);gl_Position=vec4(q.x*sc*z/asp+o.x,q.y*sc*z+o.y,0.,1.);gl_PointSize=dpr*(1.25+r.x*1.9+y*.9)*z;
vec3 blue=mix(vec3(.02,.62,.62),vec3(.55,1.,.98),r.x*r.x);col=mix(blue,vec3(1.,.17,.33),y);al=mix((.34+.6*r.x)*clamp(.45+q.z*.6+.4,.25,1.),.32,r.y)+y*.25;}`));
    gl.attachShader(P, sh(gl.FRAGMENT_SHADER, `precision mediump float;varying vec3 col;varying float al;uniform float dim;void main(){float d=length(gl_PointCoord-.5);float a=al*dim*smoothstep(.5,.18,d);gl_FragColor=vec4(col*a,a);}`));
    gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) return; gl.useProgram(P);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, D, gl.STATIC_DRAW);
    [['a0', 3, 0], ['a1', 3, 3], ['a2', 3, 6], ['a3', 3, 9], ['w', 4, 12], ['r', 2, 16]].forEach(([n, c, o]) => { const l = gl.getAttribLocation(P, n); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, c, gl.FLOAT, false, S * 4, o * 4); });
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
    const U = n => gl.getUniformLocation(P, n), u = { p: U('p'), t: U('t'), asp: U('asp'), dpr: U('dpr'), sc: U('sc'), off: U('off'), ms: U('ms'), dim: U('dim') };
    const marks = [$('.cx-hero'), ...$$('.cx-beat')], tags = $('.cx-tags'), els = SRC.map(s => { const e = document.createElement('span'); e.textContent = s.n; return e; }), me = document.createElement('span'); me.className = 'me'; me.textContent = stage.dataset.centro; tags.append(...els, me);
    let W, H, dpr, cen, p = 0, mx = 0, my = 0, tx = 0, ty = 0, live = true, run = false;
    const size = () => { W = cv.clientWidth; H = cv.clientHeight; dpr = Math.min(devicePixelRatio || 1, small ? 2 : 1.75); cv.width = W * dpr; cv.height = H * dpr; gl.viewport(0, 0, cv.width, cv.height); const top = stage.getBoundingClientRect().top + scrollY; cen = marks.map((m, i) => i ? top + m.offsetTop + m.offsetHeight / 2 : top); };
    const goal = () => { let g = 0; const s = [cen[0] + H * .15, cen[1], cen[2], cen[3]], v = scrollY; const at = i => i ? s[i] - H / 2 : s[0]; for (let i = 0; i < 3; i++) g += smooth(clamp((v - at(i) - (at(i + 1) - at(i)) * .22) / ((at(i + 1) - at(i)) * .6), 0, 1)); return g; };
    const draw = now => {
      const mob = W < 901, h = clamp(p, 0, 1), asp = W / H, sc = mob ? Math.min(.62, asp * .92) * (1 - .0 * h) : Math.min(.86, asp * .5), ox = mob ? 0 : .47, oy = mob ? .36 * h - .98 * (1 - h) : -.03;
      gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform1f(u.p, p); gl.uniform1f(u.t, now / 1000); gl.uniform1f(u.asp, asp); gl.uniform1f(u.dpr, dpr); gl.uniform1f(u.sc, sc * (mob ? 1 : 1 + .12 * (1 - h))); gl.uniform2f(u.off, ox, oy); gl.uniform2f(u.ms, mx, my); gl.uniform1f(u.dim, mob ? .55 + .45 * h : 1);
      gl.drawArrays(gl.POINTS, 0, N);
      const on = Math.abs(p - 2) < .12; tags.classList.toggle('on', on);
      if (on) [...SRC, { x: 0, y: 0 }].forEach((s, i) => { const e = els[i] || me, dy = i < 5 ? (s.y >= -.1 ? -.27 : .27) * (s.y >= -.1 ? 1 : 1) : .24; e.style.transform = `translate(${clamp((s.x * sc * Math.cos(mx * .34) / asp + ox + 1) / 2 * W, 58, W - 58)}px,${(1 - (s.y * sc + oy)) / 2 * H + dy * sc * H / 2}px) translate(-50%,-50%)`; });
    };
    const loop = now => { if (!live || document.hidden) { run = false; return; } p += (goal() - p) * .11; mx += (tx - mx) * .05; my += (ty - my) * .05; draw(now); requestAnimationFrame(loop); };
    const go = () => { if (!run && live && !document.hidden) { run = true; requestAnimationFrame(loop); } };
    gl.clearColor(0, 0, 0, 0); size(); addEventListener('resize', () => { size(); if (RM) draw(0); });
    if (RM) { draw(0); return; }
    if (matchMedia('(pointer: fine)').matches) addEventListener('pointermove', e => { tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5; }, { passive: true });
    new IntersectionObserver(es => { live = es[0].isIntersecting; if (live) { size(); go(); } }).observe(stage);
    document.addEventListener('visibilitychange', go); cv.addEventListener('webglcontextlost', () => { live = false; }); p = goal(); go();
  };
  field().catch(() => {});

  /* ---------- Movimiento al bajar ---------- */
  if (RM) return;
  const load = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = '/assets/vendor/' + src; s.onload = ok; s.onerror = no; document.head.append(s); });
  const fine = matchMedia('(pointer: fine)').matches;
  load('gsap.min.js').then(() => Promise.all([load('ScrollTrigger.min.js'), load('SplitText.min.js'), fine ? load('lenis.min.js') : 0])).then(() => document.fonts.ready).then(() => {
    const { gsap, ScrollTrigger, SplitText, Lenis } = window; gsap.registerPlugin(ScrollTrigger, SplitText); root.classList.add('motion');
    if (fine) { const l = new Lenis({ lerp: .11 });
      document.addEventListener('click', e => {
        const a = e.target.closest('a[href^="#"]'), t = a && a.hash.length > 1 && document.getElementById(a.hash.slice(1)); if (!t || e.metaKey || e.ctrlKey) return;
        e.preventDefault(); history.pushState(null, '', a.hash); l.scrollTo(Math.round(t.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(t).paddingTop) < 90 ? 90 : 20)), { duration: 1.2, onComplete: () => { t.tabIndex = -1; t.focus({ preventScroll: true }); } });
      }); l.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => l.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
    $$('.cx section h2, .cx-beat h2').forEach(el => SplitText.create(el, { type: 'lines', mask: 'lines', autoSplit: true, onSplit: s => { s.masks.forEach(m => { m.style.paddingBottom = '.14em'; m.style.marginBottom = '-.14em'; }); return gsap.from(s.lines, { yPercent: 120, duration: 1.05, ease: 'expo.out', stagger: .09, scrollTrigger: { trigger: el, start: 'top 88%', once: true } }); } }));
    const roll = (trigger, start) => ({ trigger, start, once: true });
    ['.cx section .lead', '.cx-bento figure', '.cx-voices figure', '.cx-fit>div', '.cx-faq details', '.cx-part div', '.cx-mad', '.cx-press li', '.cx-muro li', '.cx-mini li', '.cx-res article', '.cx-calc>div', '.cx-other'].forEach(sel => { const it = $$(sel); if (!it.length) return; gsap.set(it, { opacity: 0, y: 44 }); ScrollTrigger.batch(it, { start: 'top 91%', once: true, onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: .08, clearProps: 'transform' }) }); });
    if ($('.cx-rank')) gsap.fromTo('.cx-roll span', { yPercent: 0 }, { yPercent: -100, duration: 1.5, delay: .35, ease: 'expo.inOut', scrollTrigger: roll('.cx-rank', 'top 74%') });
    $$('.cx-bar').forEach(b => { const n = $('[data-to]', b), o = { v: +n.dataset.from }, tl = gsap.timeline({ scrollTrigger: roll(b, 'top 84%') }); tl.from($$('i', b), { scaleX: 0, duration: 1.4, ease: 'expo.out', stagger: .3 }).fromTo(o, { v: +n.dataset.from }, { v: +n.dataset.to, duration: 1.3, ease: 'power3.out', onUpdate: () => { n.textContent = Math.round(o.v) + '%'; } }, .3); });
    const k = $('.cx-93 strong'), kv = { v: 0 }; if (k) gsap.to(kv, { v: 93, duration: 1.9, ease: 'power3.out', onUpdate: () => { k.textContent = Math.round(kv.v) + '%'; }, scrollTrigger: roll(k, 'top 84%') });
    $$('[data-n]').forEach(e => { const fin = e.textContent, o = { v: 0 }; gsap.to(o, { v: +e.dataset.n, duration: 1.8, ease: 'power3.out', onUpdate: () => { e.textContent = fin.replace(/\d+/, Math.round(o.v)); }, scrollTrigger: roll(e, 'top 88%') }); });
    const mm = gsap.matchMedia();
    mm.add('(min-width: 901px) and (min-height: 701px)', () => { const ps = $$('.cx-panel'); ps.slice(0, -1).forEach((x, i) => gsap.to(x, { scale: .93, ease: 'none', scrollTrigger: { trigger: ps[i + 1], start: 'top bottom', end: 'top 96px', scrub: true } })); });
    $$('.cx-panel').forEach(x => gsap.from($$('.cx-vis li', x), { opacity: 0, x: 60, duration: .8, ease: 'expo.out', stagger: .12, scrollTrigger: roll($('.cx-vis', x), 'top 82%') }));
    gsap.fromTo('.cx-face img', { yPercent: 0 }, { yPercent: -10, ease: 'none', scrollTrigger: { trigger: '.cx-face', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.from('.cx-ticket .stub', { rotation: 7, x: 70, transformOrigin: '0 100%', duration: 1.3, ease: 'expo.out', scrollTrigger: roll('.cx-ticket', 'top 72%') });
    gsap.from('.cx-seats i', { scale: 0, duration: .6, ease: 'back.out(2)', stagger: .06, scrollTrigger: roll('.cx-seats', 'top 92%') });
    gsap.fromTo('.cx-case', { scale: .95 }, { scale: 1, ease: 'none', clearProps: 'transform', scrollTrigger: { trigger: '.cx-case', start: 'top bottom', end: 'top 30%', scrub: true } });
    addEventListener('load', () => ScrollTrigger.refresh()); ScrollTrigger.refresh();
  }).catch(() => root.classList.remove('motion'));
})();
