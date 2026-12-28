/* Taller: la fecha elegida decide la liga de pago; la que ya pasó se quita. */
(() => {
  const b = document.getElementById('lugar');
  if (b) {
    const R = [...b.querySelectorAll('input[name=dia]')], A = b.querySelectorAll('[data-d]');
    const pon = () => { const v = (R.find(r => r.checked) || {}).value; A.forEach(a => { a.hidden = a.dataset.d !== v; }); };
    b.querySelectorAll('[data-pasa]').forEach(l => { if (Date.now() > new Date(l.dataset.pasa)) { l.hidden = true; l.querySelector('input').disabled = true; R[1].checked = true; } });
    R.forEach(r => r.addEventListener('change', pon)); pon();
  }
  const d = new URLSearchParams(location.search).get('dia');
  if (d === '5' || d === '29') document.querySelectorAll('[data-dia]').forEach(e => { e.hidden = e.dataset.dia !== d; });
  document.querySelectorAll('[data-cal]').forEach(a => a.addEventListener('click', () => (window.dataLayer = window.dataLayer || []).push({ event: 'clase_gratis_calendario', calendario: a.dataset.cal })));
})();
