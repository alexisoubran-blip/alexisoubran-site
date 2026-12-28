/* Clase gratis: registro, origen del anuncio y eventos para Tag Manager. */
(() => {
  const dl = o => { (window.dataLayer = window.dataLayer || []).push(o); };
  const get = k => { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, put = (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) { /* sin almacenamiento */ } };
  const q = new URLSearchParams(location.search), utm = ['utm_source', 'utm_campaign', 'utm_content'].map(k => q.get(k)).filter(Boolean).join(' / ').slice(0, 200);
  if (utm) put('origen', utm);
  const PROPIO = q.has('prueba');
  const f = document.getElementById('registro');
  if (f) {
    f.elements.origen.value = get('origen') || 'directo';
    let begun = false; f.addEventListener('input', () => { if (!begun) { begun = true; dl({ event: 'clase_gratis_inicio' }); } });
    f.addEventListener('submit', async e => {
      e.preventDefault(); const b = f.querySelector('button'), err = f.querySelector('.err'), t = b.textContent; b.disabled = true; b.textContent = 'Guardando tu lugar…'; err.hidden = true;
      try {
        /* Registro propio; si no responde, sale por FormSubmit como respaldo */
        if (PROPIO) {
          const n = await fetch('/api/registro', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(f))) }).then(x => x.json()).catch(() => ({}));
          if (n.success === true) { put('registro', '1'); location.href = '/clase-gratis/gracias/'; return; }
        }
        const r = await fetch(f.action.replace('.co/', '.co/ajax/'), { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(f) }), j = await r.json();
        if (!r.ok || String(j.success) !== 'true') throw 0;
        put('registro', '1'); location.href = '/clase-gratis/gracias/';
      } catch (x) {
        /* Si falla, sus datos se van listos en el mensaje de WhatsApp */
        const v = n => (f.elements[n] ? f.elements[n].value.trim() : ''), w = err.querySelector('a[href*="wa.me"]');
        if (w) w.href = 'https://wa.me/525539013827?text=' + encodeURIComponent(`Hola Alexis, quiero entrar a la clase gratis del 7 de enero.\nNombre: ${v('nombre')}\nCorreo: ${v('correo') || v('email')}\nA qué me dedico: ${v('negocio')}${v('pagina') ? '\nMi página: ' + v('pagina') : ''}`);
        err.hidden = false; b.disabled = false; b.textContent = t; dl({ event: 'clase_gratis_error' }); }
    });
  }
  /* El registro cuenta una sola vez y solo si de verdad se envió */
  if (location.pathname.includes('/gracias') && get('registro') === '1') { put('registro', '2'); dl({ event: 'clase_gratis_registro', origen: get('origen') || 'directo' }); }
  document.querySelectorAll('[data-cal]').forEach(a => a.addEventListener('click', () => dl({ event: 'clase_gratis_calendario', calendario: a.dataset.cal })));
})();
