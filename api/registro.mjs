import { createHash } from 'node:crypto';
import { SEG, diaClase, pase, registro, enviar, avisar, contacto, agregar, enSegmento } from './_correo.mjs';

const r = (c, o) => Response.json(o, { status: c, headers: { 'Cache-Control': 'no-store' } });
const ok = /^[^\s@<>"',;:()\\]+@[^\s@<>"',;:()\\]+\.[a-z]{2,}$/i;

export async function POST(req) {
  if (!process.env.RESEND_API_KEY) return r(503, { success: false });
  const o = req.headers.get('origin');
  if (o && !/^https:\/\/(www\.)?alexisoubran\.com$/.test(o)) return r(403, { success: false });
  let d; try { d = await req.json(); } catch { return r(400, { success: false }); }
  const t = (k, n) => String(d?.[k] ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, n);
  if (t('_honey', 10)) return r(200, { success: true });
  const email = t('email', 120).toLowerCase(), nombre = t('nombre', 80), negocio = t('negocio', 120), pagina = t('pagina', 160), origen = t('origen', 200), dia = diaClase(t('dia', 20));
  if (!ok.test(email) || !nombre) return r(400, { success: false });
  /* En el correo va solo el primer nombre: nadie puede usar el formulario para mandar mensajes a otros */
  const corto = /^[\p{L}'’.-]{1,30}$/u.test(nombre.split(/\s+/)[0]) ? nombre.split(/\s+/)[0] : 'qué tal', id = createHash('sha256').update(email).digest('hex').slice(0, 32);
  try {
    const nuevo = await contacto(email, corto, { negocio, pagina, origen, dia });
    if (!nuevo && ((await enSegmento(email, SEG.registrados)) || (await enSegmento(email, SEG.alumnos)))) return r(200, { success: true });
    await enviar(email, registro(corto, dia), `registro-web-${dia.slice(0, 2).trim()}/${id}`);
    await agregar(email, SEG.registrados);
    await avisar(`Registro: ${nombre}`, [['Clase', dia], ['Nombre', nombre], ['Correo', email], ['Negocio', negocio], ['Página', pagina], ['Origen', origen]], email, `aviso-registro-web/${id}`);
    return r(200, { success: true, pase: pase(email) });
  } catch (e) { console.error('registro', e.message); return r(502, { success: false }); }
}
