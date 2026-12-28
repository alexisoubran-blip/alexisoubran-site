import { createHmac, timingSafeEqual } from 'node:crypto';
import { SEG, CURSOS, DIAS, alumno, taller, seguimiento, enviar, avisar, contacto, agregar, quitar } from './_correo.mjs';

const LIGAS = { plink_1UrTU1JTZeWmhjLL2CdsK0uJ: 'medicion', plink_1UrTU2JTZeWmhjLLHMpQio19: 'medicion', plink_1UrTU3JTZeWmhjLLKhdHYQAf: 'geo', plink_1UrTU3JTZeWmhjLLwFUcswnp: 'geo', plink_1UrTU4JTZeWmhjLL17yJLR5v: 'pack' };
/* Taller de página web, solo o con cursos: [fecha, curso] */
const T = { plink_1UrTjDJTZeWmhjLLhjGbb6VJ: ['taller29'], plink_1UrTqlJTZeWmhjLLCRsdzJLW: ['taller29', 'medicion'], plink_1UrTqmJTZeWmhjLLVrdXthxC: ['taller29', 'geo'], plink_1UrTqmJTZeWmhjLLjknv2bl6: ['taller29', 'pack'],
  plink_1UrTjEJTZeWmhjLLhYD8xcyb: ['taller5'], plink_1UrTqnJTZeWmhjLL543hY25H: ['taller5', 'medicion'], plink_1UrTqoJTZeWmhjLLYArzGCV9: ['taller5', 'geo'], plink_1UrTqpJTZeWmhjLLVDZD9mlr: ['taller5', 'pack'],
  plink_1UrTqqJTZeWmhjLL3irBtqX7: ['taller5'], plink_1UrTqqJTZeWmhjLLUe2Sb9X4: ['taller5', 'medicion'], plink_1UrTqrJTZeWmhjLL5Tr8I3mj: ['taller5', 'geo'], plink_1UrTqsJTZeWmhjLLEmb6tbLu: ['taller5', 'pack'],
  /* Desde el 27 de diciembre: $280, y $380 desde el 30 */
  plink_1UrUDbJTZeWmhjLLaN96oXIb: ['taller29'], plink_1UrUDcJTZeWmhjLL9O2JKMKm: ['taller29', 'medicion'], plink_1UrUDdJTZeWmhjLLHdEwxf6Z: ['taller29', 'geo'], plink_1UrUDeJTZeWmhjLLhRXYr3UX: ['taller29', 'pack'], plink_1UrUDeJTZeWmhjLLu2p4yhtc: ['taller5'], plink_1UrUDfJTZeWmhjLLKEevjWha: ['taller5', 'medicion'], plink_1UrUDgJTZeWmhjLLiWJdhMHO: ['taller5', 'geo'], plink_1UrUDhJTZeWmhjLLZsXH53w1: ['taller5', 'pack'], plink_1UrUDhJTZeWmhjLLG7lZGap0: ['taller5'], plink_1UrUDiJTZeWmhjLLmJAyPXB8: ['taller5', 'medicion'], plink_1UrUDjJTZeWmhjLLg3PeQdRO: ['taller5', 'geo'], plink_1UrUDkJTZeWmhjLLqFKoEn3x: ['taller5', 'pack'],
  plink_1UrUUtJTZeWmhjLLMraB1J9b: ['taller29'] /* prueba interna de $10 */ };

export function firma(cuerpo, cabecera, secreto, ahora = Date.now() / 1000) {
  const p = (cabecera || '').split(',').map(x => x.split('=')), t = p.find(x => x[0] === 't')?.[1];
  if (!t || !(Math.abs(ahora - Number(t)) < 300)) return false;
  const h = createHmac('sha256', secreto).update(`${t}.${cuerpo}`).digest();
  return p.some(([k, v]) => { if (k !== 'v1' || !/^[0-9a-f]{64}$/.test(v || '')) return false; return timingSafeEqual(h, Buffer.from(v, 'hex')); });
}

export async function POST(req) {
  const s = process.env.STRIPE_WEBHOOK_SECRET;
  if (!s || !process.env.RESEND_API_KEY) return new Response('Sin configurar', { status: 503 });
  const cuerpo = await req.text();
  if (!firma(cuerpo, req.headers.get('stripe-signature'), s)) return new Response('Firma inválida', { status: 400 });
  const ev = JSON.parse(cuerpo), x = ev.data?.object;
  if (ev.type !== 'checkout.session.completed' || x.payment_status !== 'paid' || !(Object.hasOwn(LIGAS, x.payment_link || '') || Object.hasOwn(T, x.payment_link || ''))) return new Response('Sin acción');
  const email = (x.customer_details?.email || '').toLowerCase(), nombre = x.customer_details?.name || '', corto = nombre.split(/\s+/)[0] || 'qué tal';
  const campo = k => { const c = (x.custom_fields || []).find(f => f.key === k); return c?.text?.value || c?.dropdown?.value || ''; };
  if (!email) return new Response('Sin correo');
  try {
    const [t, k] = Object.hasOwn(T, x.payment_link) ? T[x.payment_link] : [null, LIGAS[x.payment_link]];
    await contacto(email, corto, { pagina: campo('pagina'), dia: t ? DIAS[t] : '' });
    /* Quien compra el taller recibe después la oferta de los cursos; quien ya es alumno, no */
    if (!k) await agregar(email, SEG.registrados);
    else { await agregar(email, SEG.alumnos); await quitar(email, SEG.registrados); }
    if (t) await enviar(email, taller(corto, t), `taller/${x.id}`);
    if (k) await enviar(email, alumno(corto, k), `alumno/${x.id}`);
    await avisar(`Venta: ${nombre || email}, $${(x.amount_total / 100).toLocaleString('es-MX')}`, [['Compra', [t && `taller del ${DIAS[t]}`, k && CURSOS[k].que].filter(Boolean).join(' + ')], ['Nombre', nombre], ['Correo', email], ['Teléfono', x.customer_details?.phone], ['Página', campo('pagina')], ['Factura', campo('factura')], ['Pago', `$${x.amount_total / 100} ${String(x.currency).toUpperCase()}`]], email, `aviso-venta/${x.id}`);
    if (t) for (const m of seguimiento(corto, t, !k)) await enviar(email, m, `${m.clave}/${x.id}`, { scheduled_at: new Date(m.cuando).toISOString() });
    return new Response('ok');
  } catch (e) { console.error('stripe', e.message); return new Response('Reintentar', { status: 500 }); }
}
