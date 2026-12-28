/* Clase gratis: registro, origen del anuncio y eventos para Tag Manager. */
(() => {
  const dl = o => { (window.dataLayer = window.dataLayer || []).push(o); };
  const get = k => { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, put = (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) { /* sin almacenamiento */ } };
  const q = new URLSearchParams(location.search), utm = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].map(k => q.get(k)).filter(Boolean).join(' / ').slice(0, 200);
  if (utm) put('origen', utm);
  const PROPIO = q.has('prueba');
  const f = document.getElementById('registro');
  if (f) {
    f.elements.origen.value = get('origen') || 'directo';
    /* La primera fecha se quita cuando ya pasó */
    f.querySelectorAll('[data-pasa]').forEach(l => { if (Date.now() > new Date(l.dataset.pasa)) { l.hidden = true; l.querySelector('input').disabled = true; f.querySelector('[data-pasa] ~ label input').checked = true; } });
    let begun = false; f.addEventListener('input', () => { if (!begun) { begun = true; dl({ event: 'clase_gratis_inicio' }); } });
    /* Errores junto a cada campo, en español */
    f.noValidate = true;
    const D = ['gmail.com', 'hotmail.com', 'outlook.com', 'yahoo.com', 'yahoo.com.mx', 'icloud.com', 'live.com.mx'], M = { 'gmial.com': 0, 'gmai.com': 0, 'gmal.com': 0, 'gmail.con': 0, 'gmail.co': 0, 'gnail.com': 0, 'gmail.com.mx': 0, 'hotmial.com': 1, 'hotmal.com': 1, 'hotmail.con': 1, 'hotmai.com': 1, 'outlok.com': 2, 'outlook.con': 2, 'yaho.com': 3, 'yahoo.con': 3, 'iclud.com': 5, 'icloud.con': 5 };
    const pon = (i, m) => { const p = document.getElementById(i.id + '-e'); p.textContent = m; m ? i.setAttribute('aria-invalid', 'true') : i.removeAttribute('aria-invalid'); return !m; };
    const N = f.elements.nombre, C = f.elements.email;
    const vN = () => pon(N, N.value.trim() ? '' : 'Escribe tu nombre.'), vC = () => { const v = C.value = C.value.trim(); return pon(C, !v ? 'Escribe tu correo.' : /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v) ? '' : v.includes('@') ? 'Revisa tu correo: falta algo después de la @.' : 'A tu correo le falta la @.'); };
    const sug = () => { const [u, d] = C.value.toLowerCase().split('@'), k = M[d]; if (k === undefined) return; const p = document.getElementById(C.id + '-e'), b = document.createElement('button'); b.type = 'button'; b.textContent = `¿Quisiste decir ${u}@${D[k]}?`; b.onclick = () => { C.value = `${u}@${D[k]}`; p.textContent = ''; C.focus(); }; p.replaceChildren(b); };
    N.addEventListener('blur', () => { if (N.value) vN(); }); C.addEventListener('blur', () => { if (C.value && vC()) sug(); });
    [N, C].forEach(i => i.addEventListener('input', () => { if (i.getAttribute('aria-invalid')) pon(i, ''); }));
    f.addEventListener('submit', async e => {
      e.preventDefault(); const a = vN(), c = vC(); if (!a || !c) { (a ? C : N).focus(); return; }
      const b = f.querySelector('button'), err = f.querySelector('.err'), t = b.textContent; b.disabled = true; b.textContent = 'Guardando tu lugar…'; err.hidden = true;
      try {
        /* Registro propio; si no responde, sale por FormSubmit como respaldo */
        if (PROPIO) {
          const n = await fetch('/api/registro', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(f))) }).then(x => x.json()).catch(() => ({}));
          if (n.success === true) { put('registro', '1'); put('dia', f.elements.dia.value); put('correo', C.value); put('pase', n.pase || ''); location.href = '/clase-gratis/gracias/'; return; }
        }
        const r = await fetch(f.action.replace('.co/', '.co/ajax/'), { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(f) }), j = await r.json();
        if (!r.ok || String(j.success) !== 'true') throw 0;
        put('registro', '1'); put('dia', f.elements.dia.value); location.href = '/clase-gratis/gracias/';
      } catch (x) {
        /* Si falla, sus datos se van listos en el mensaje de WhatsApp */
        const v = n => (f.elements[n] ? f.elements[n].value.trim() : ''), w = err.querySelector('a[href*="wa.me"]');
        if (w) w.href = 'https://wa.me/525539013827?text=' + encodeURIComponent(`Hola Alexis, quiero entrar a la clase gratis del ${v('dia')}.\nNombre: ${v('nombre')}\nCorreo: ${v('correo') || v('email')}${v('pagina') ? '\nMi página: ' + v('pagina') : ''}`);
        err.hidden = false; b.disabled = false; b.textContent = t; dl({ event: 'clase_gratis_error' }); }
    });
  }
  /* El registro cuenta una sola vez y solo si de verdad se envió */
  if (location.pathname.includes('/gracias') && get('registro') === '1') { put('registro', '2'); dl({ event: 'clase_gratis_registro', origen: get('origen') || 'directo' }); }
  /* Fecha que eligió */
  const dia = get('dia') || (Date.now() > new Date('2026-12-29T20:00:00-06:00') ? '5 de enero' : '');
  if (dia) document.querySelectorAll('[data-dia]').forEach(e => { e.hidden = e.dataset.dia !== dia; });
  /* Pregunta después del registro: no estorba para apartar el lugar */
  const g = document.getElementById('g-q'), pase = get('pase'), correo = get('correo');
  if (g && correo && pase) { const s = document.getElementById('g-c'); s.textContent = ` También te mandé la confirmación a ${correo}.`; s.hidden = false; }
  if (g && pase && correo) {
    g.hidden = false; const B = [...g.querySelectorAll('button')], res = document.getElementById('g-r');
    B.forEach(b => { b.onclick = async () => {
      B.forEach(x => { x.setAttribute('aria-pressed', x === b); x.disabled = true; });
      const ok = await fetch('/api/gasto', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: correo, pase, gasto: b.textContent }) }).then(x => x.ok).catch(() => false);
      res.textContent = ok ? 'Gracias, lo tomo en cuenta.' : 'No se guardó. Inténtalo otra vez.'; B.forEach(x => { x.disabled = ok; }); if (ok) { put('pase', ''); dl({ event: 'clase_gratis_gasto', gasto: b.textContent }); }
    }; });
  }
  document.querySelectorAll('[data-cal]').forEach(a => a.addEventListener('click', () => dl({ event: 'clase_gratis_calendario', calendario: a.dataset.cal })));
})();
