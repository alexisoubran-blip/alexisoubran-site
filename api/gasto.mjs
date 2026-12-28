import { api, avisar, paseOk } from './_correo.mjs';

const OPCIONES = ['Todavía nada', 'Menos de $10,000', 'De $10,000 a $50,000', 'Más de $50,000'];

export async function POST(req) {
  if (!process.env.RESEND_API_KEY) return new Response(null, { status: 503 });
  let d; try { d = await req.json(); } catch { return new Response(null, { status: 400 }); }
  const email = String(d?.email ?? '').trim().toLowerCase(), gasto = String(d?.gasto ?? '');
  if (!OPCIONES.includes(gasto) || !paseOk(email, d?.pase)) return new Response(null, { status: 403 });
  try {
    const c = await api('PATCH', `/contacts/${encodeURIComponent(email)}`, { properties: { gasto } });
    if (gasto === OPCIONES[3]) await avisar('Prospecto: invierte más de $50,000 al mes', [['Correo', email], ['Qué hacer', 'Escríbele hoy. Es candidato a diagnóstico o dirección.']], email, `aviso-gasto/${c.id || email}`);
    return new Response(null, { status: 204 });
  } catch (e) { console.error('gasto', e.message); return new Response(null, { status: 502 }); }
}
