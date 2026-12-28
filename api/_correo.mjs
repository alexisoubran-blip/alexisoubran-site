/* Correos y contactos (Resend). La clave vive en Vercel como RESEND_API_KEY. */
import { createHmac, timingSafeEqual } from 'node:crypto';
/* Pase firmado: solo quien acaba de registrarse puede completar sus datos */
export const pase = email => createHmac('sha256', process.env.RESEND_API_KEY).update(`gasto:${email}`).digest('hex');
export const paseOk = (email, p) => /^[0-9a-f]{64}$/.test(p || '') && timingSafeEqual(Buffer.from(pase(email), 'hex'), Buffer.from(p, 'hex'));
export const DE = 'Alexis Soubran <hola@alexisoubran.com>', RESPONDE = 'alexisoubran@gmail.com';
export const SEG = { registrados: 'aa552d33-e87a-4fa5-b523-df37ad61f760', alumnos: '0497fa8e-4988-4282-a5fa-efc77f8636c0' };
const API = 'https://api.resend.com';

export async function api(metodo, ruta, cuerpo, idem) {
  const h = { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json', 'User-Agent': 'alexisoubran.com/1.0' };
  if (idem) h['Idempotency-Key'] = idem;
  const r = await fetch(API + ruta, { method: metodo, headers: h, body: cuerpo ? JSON.stringify(cuerpo) : undefined, signal: AbortSignal.timeout(8000) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error(`Resend ${r.status} ${metodo} ${ruta.split('/')[1]}: ${j.name || ''}`); e.status = r.status; throw e; }
  return j;
}
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* Bloques: texto normal, {li:[...]}, {ol:[...]} o {boton, url}. El texto puede traer <b> y <a>. */
export function carta(bloques, pie) {
  const p = 'margin:0 0 18px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.6;color:#1b1b1f';
  const h = bloques.map(b => {
    if (typeof b === 'string') return `<p style="${p}">${b}</p>`;
    if (b.boton) return `<table cellpadding="0" cellspacing="0" border="0" style="margin:4px 0 22px"><tr><td bgcolor="#e60f4c" style="background-color:#e60f4c;border-radius:99px"><a href="${b.url}" style="display:inline-block;padding:14px 26px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:20px;font-weight:bold;color:#ffffff;text-decoration:none">${b.boton}</a></td></tr></table>`;
    const t = b.ol ? 'ol' : 'ul';
    return `<${t} style="margin:0 0 18px;padding:0 0 0 22px">${(b.ol || b.li).map(x => `<li style="${p.replace('0 0 18px', '0 0 8px')}">${x}</li>`).join('')}</${t}>`;
  }).join('');
  return `<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Alexis Soubran</title></head><body style="margin:0;padding:0;background-color:#ffffff"><table width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td align="center" style="padding:28px 20px"><table width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px"><tr><td style="padding:0 0 26px"><img src="https://alexisoubran.com/assets/brand/icon-192.png" width="44" height="44" border="0" alt="Alexis Soubran" style="display:block;border-radius:10px"></td></tr><tr><td align="left">${h}</td></tr><tr><td style="padding:18px 0 0;border-top:1px solid #dddddf"><p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.55;color:#5f5f66">${pie}</p></td></tr></table></td></tr></table></body></html>`;
}
export const plano = h => h.replace(/<title>.*?<\/title>/s, '').replace(/<a [^>]*href="([^"]*)"[^>]*>(.*?)<\/a>/gs, (_, u, t) => (t === u ? u : `${t}: ${u}`)).replace(/<li[^>]*>/g, '- ').replace(/<\/(p|li|ul|ol|table)>/g, '\n\n').replace(/<[^>]+>/g, '').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\n{3,}/g, '\n\n').trim();

const PRIV = '<a href="https://alexisoubran.com/privacidad/" style="color:#5f5f66">Aviso de privacidad</a>';
export const PIE_REGISTRO = `Te llega porque te registraste en alexisoubran.com. Si ya no quieres correos, responde "baja". ${PRIV}`;
export const PIE_ALUMNO = `Te llega porque compraste el curso en alexisoubran.com. ${PRIV}`;
export const PIE_LISTA = `Te llega porque te registraste o compraste en alexisoubran.com. <a href="{{{RESEND_UNSUBSCRIBE_URL}}}" style="color:#5f5f66">Darme de baja</a>. ${PRIV}`;

export const registro = n => ({ asunto: 'Ya tienes lugar el jueves 7', html: carta([
  `Hola ${esc(n)}, ya quedaste para la clase del jueves 7 de enero, 7:00 pm, hora de CDMX.`,
  'Ese día entras desde esta página:', { boton: 'Entrar a la clase', url: 'https://alexisoubran.com/clase-gratis/entrar/' },
  'Antes de la clase haz una prueba de dos minutos: abre tu página en el celular y trata de dejar tus datos como si fueras cliente. Apunta dónde te dio flojera seguir. Eso es justo lo que vamos a ver.',
  'Si quieres que revise tu página en vivo, respóndeme con la liga.', 'Alexis'], PIE_REGISTRO) });

export const alumno = n => ({ asunto: 'Ya estás dentro. Empieza por aquí', html: carta([
  `Hola ${esc(n)}, recibí tu pago. Tu lugar está apartado.`,
  'Clases: martes 19, jueves 21 y martes 26 de enero, de 7:00 a 9:00 pm, hora de CDMX.',
  { boton: 'Guardar las 3 clases', url: 'https://alexisoubran.com/curso-medicion/curso.ics' }, 'Antes del 19 necesito dos cosas:',
  { ol: ['Respóndeme con la liga de tu página. Si no tienes, te mando el video para hacer una gratis.', 'Si alguien más administra tu página, pídele acceso desde hoy.'] },
  '¿Necesitas factura? Mándame tu constancia de situación fiscal y el uso de CFDI.',
  'Si para el 15 de enero no somos al menos 5, te devuelvo todo tu dinero.', 'Alexis'], PIE_ALUMNO) });

export const enviar = (a, { asunto, html }, idem, extra = {}) => api('POST', '/emails', { from: DE, to: [a], reply_to: RESPONDE, subject: asunto, html, text: plano(html), ...extra }, idem);
/* Aviso para Alexis; si falla, no detiene nada */
export const avisar = (asunto, filas, responder, idem) => enviar(RESPONDE, { asunto, html: carta([{ li: filas.filter(f => f[1]).map(f => `<b>${f[0]}:</b> ${esc(f[1])}`) }], 'Aviso automático de tu sitio.') }, idem, responder ? { reply_to: responder } : {}).catch(e => console.error('aviso', e.message));

/* Crea el contacto o lo actualiza sin volver a suscribir a quien se dio de baja */
export async function contacto(email, nombre, propiedades) {
  const u = `/contacts/${encodeURIComponent(email)}`, props = Object.fromEntries(Object.entries(propiedades).filter(([, v]) => v));
  const c = await api('GET', u).catch(e => { if (e.status === 404) return null; throw e; });
  if (c) await api('PATCH', u, { first_name: nombre, properties: props });
  else await api('POST', '/contacts', { email, first_name: nombre, unsubscribed: false, properties: props });
  return !c;
}
export const agregar = (email, s) => api('POST', `/contacts/${encodeURIComponent(email)}/segments/${s}`);
export const quitar = (email, s) => api('DELETE', `/contacts/${encodeURIComponent(email)}/segments/${s}`).catch(e => { if (e.status !== 404) throw e; });
export const enSegmento = async (email, s) => { const r = await api('GET', `/contacts/${encodeURIComponent(email)}/segments`).catch(e => { if (e.status === 404) return { data: [] }; throw e; }); return (r.data || []).some(x => x.id === s); };
