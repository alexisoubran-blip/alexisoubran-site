/* Taller: fecha, cursos agregados y precio deciden la liga de pago. */
(() => {
  const FIN = new Date('2026-12-30T00:00:00-06:00'), $ = i => document.getElementById(i), b = $('lugar');
  const usd = n => `(aprox. $${5 * Math.round(n * 0.0524 / 5)} USD)`; // tipo de cambio que muestra Stripe, dic 2026
  const mx = n => '$' + n.toLocaleString('en-US') + ' MXN';
  if (b) {
    const p = $('t-p'), L = JSON.parse(p.dataset.ligas), R = [...b.querySelectorAll('input[name=dia]')], C = [...b.querySelectorAll('.cx-add input')]; let total = 280, item = '';
    const pon = () => {
      const subio = Date.now() >= FIN, d = R.find(r => r.checked).value; item = C.filter(c => c.checked).map(c => c.value).join('');
      total = (subio ? 380 : 280) + ({ '': 0, m: 1990, g: 1990, mg: 2990 })[item];
      p.href = 'https://buy.stripe.com/' + L[subio ? '5b' : d][item]; p.textContent = `Pagar ${mx(total)} con tarjeta`; $('t-u').textContent = `Total: ${mx(total)} ${usd(total)}`;
      $('t-a').textContent = item === 'mg' ? 'Llevas los dos cursos por $2,990 MXN (aprox. $155 USD), más el taller. Ahorras $990 MXN (aprox. $50 USD).' : '';
    };
    const reloj = () => {
      const n = Date.now(), subio = n >= FIN;
      document.querySelectorAll('[data-antes]').forEach(e => { e.hidden = subio; }); document.querySelectorAll('[data-desp]').forEach(e => { e.hidden = !subio; });
      b.querySelectorAll('[data-pasa]').forEach(l => { if (n > new Date(l.dataset.pasa)) { l.hidden = true; l.querySelector('input').disabled = true; R[1].checked = true; } });
      const m = Math.max(0, Math.floor((FIN - n) / 60000)), dd = Math.floor(m / 1440), h = Math.floor(m % 1440 / 60), u = (x, t) => `${x} ${t}${x === 1 ? '' : 's'}`;
      if ($('t-c')) $('t-c').textContent = `El precio de $280 termina en ${dd ? u(dd, 'día') + (h ? ` y ${u(h, 'hora')}` : '') : `${u(h, 'hora')} y ${m % 60} min`}.`; pon();
    };
    [...R, ...C].forEach(i => i.addEventListener('change', pon)); 
    const mide = (event, value) => (window.dataLayer = window.dataLayer || []).push({ event, currency: 'MXN', value });
    R.forEach(i => i.addEventListener('change', () => mide('taller_fecha_' + i.value, total)));
    C.forEach(i => i.addEventListener('change', () => mide(`taller_${i.checked ? 'agrega' : 'quita'}_${i.value === 'm' ? 'medicion' : 'geo'}`, total)));
    reloj(); setInterval(reloj, 30000);
    p.addEventListener('click', () => (window.dataLayer = window.dataLayer || []).push({ event: 'begin_checkout', currency: 'MXN', value: total, curso: 'taller' + ({ m: '+medicion', g: '+geo', mg: '+paquete' }[item] || '') }));
  }
  const q = new URLSearchParams(location.search), d = q.get('dia'), c = q.get('c') || '';
  if (d === '5' || d === '29') document.querySelectorAll('[data-dia]').forEach(e => { e.hidden = e.dataset.dia !== d; });
  document.querySelectorAll('[data-c]').forEach(e => { e.hidden = !(e.dataset.c === '' ? !c : c.includes(e.dataset.c)); });
  document.querySelectorAll('[data-cal]').forEach(a => a.addEventListener('click', () => (window.dataLayer = window.dataLayer || []).push({ event: 'taller_calendario', calendario: a.dataset.cal })));
})();
