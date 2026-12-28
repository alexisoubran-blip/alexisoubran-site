/* Correos y contactos (Resend). La clave vive en Vercel como RESEND_API_KEY. */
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
export const PIE_ALUMNO = `Te llega por tu compra en alexisoubran.com. ${PRIV}`;
export const PIE_LISTA = `Te llega porque te registraste o compraste en alexisoubran.com. <a href="{{{RESEND_UNSUBSCRIBE_URL}}}" style="color:#5f5f66">Darme de baja</a>. ${PRIV}`;

/* Taller de página web */
export const DIAS = { taller29: 'martes 29 de diciembre', taller5: 'martes 5 de enero' };
const A = (u, t) => `<a href="${u}" style="color:#c4083f">${t}</a>`;
const TERM = 'https://alexisoubran.com/terminos/#taller', ENTRAR = 'https://alexisoubran.com/taller-pagina-web/entrar/';
const REDES = `Si quieres seguirme, estoy en ${A('https://www.linkedin.com/in/alexis-soubran/', 'LinkedIn')} y en ${A('https://www.instagram.com/alexissoubran/', 'Instagram')}. No publico mucho, pero ahí ando.`;
export const taller = (n, d) => ({ asunto: `Tu lugar para el ${DIAS[d]}`, html: carta([
  `Hola ${esc(n)}, recibí tu pago. Ya tienes lugar en el taller.`,
  `<b>Cuándo:</b> ${DIAS[d]}, de 7:00 a 8:00 pm, hora de CDMX. Es en vivo y dura una hora.`,
  'Ese día entras desde aquí:', { boton: 'Entrar al taller', url: ENTRAR },
  '<b>Antes del taller,</b> crea estas tres cuentas gratis:',
  { ol: [A('https://claude.ai/', 'Claude') + ', para armar la página.', A('https://github.com/signup', 'GitHub') + ', para guardarla.', A('https://vercel.com/signup', 'Vercel') + ', para ponerla en internet. Entra con tu cuenta de GitHub.'] },
  'Ten a la mano una foto tuya o de tu negocio, tres líneas sobre lo que haces y las ligas que quieras mostrar.',
  '<b>Incluye:</b> los pasos para armar y publicar una página sencilla, las instrucciones para Claude y la grabación.',
  '<b>No incluye:</b> dominio propio, planes de paga, tienda en línea ni asesoría uno a uno.',
  `<b>El taller no tiene reembolso.</b> ${d === 'taller29' ? 'Si no puedes entrar, avísame antes de que empiece y te cambio al 5 de enero, si hay lugar.' : 'Si no puedes entrar, te queda la grabación.'} Aquí están los ${A(TERM, 'términos completos')}.`,
  '¿Tienes dudas o necesitas factura? Responde este correo. Para la factura, mándame tu constancia de situación fiscal y el uso de CFDI.', REDES, 'Alexis'], PIE_ALUMNO) });
/* Se programan al comprar: la mañana del taller y el día siguiente (hora de CDMX) */
const FECHA = { taller29: ['2026-12-29T10:00:00-06:00', '2026-12-30T11:00:00-06:00'], taller5: ['2027-01-05T10:00:00-06:00', '2027-01-06T11:00:00-06:00'] };
/* Oferta del curso de medición, solo para quien compró el taller sin cursos */
const OFERTA = d => ['<b>Ya tienes página. Lo que sigue es saber qué te trae clientes.</b>',
  `El 7 de enero empieza el curso de medición, 3 clases en vivo. Cuesta ${d === 'taller29' ? '$1,990 MXN hasta el 5 de enero, después $2,990' : '$2,990 MXN'}, con IVA. Si ya lo apartaste, no hagas nada.`,
  { boton: 'Apartar mi lugar en el curso', url: 'https://alexisoubran.com/curso-medicion/?utm_source=correo&amp;utm_medium=email&amp;utm_campaign=despues-del-taller' }];
export const seguimiento = (n, d, ofrecer = false, ahora = Date.now()) => [
  { clave: 'recordatorio', cuando: FECHA[d][0], asunto: 'Hoy hacemos tu página, 7:00 pm', html: carta([
    `Hola ${esc(n)}, hoy es el taller: de 7:00 a 8:00 pm, hora de CDMX.`, { boton: 'Entrar al taller', url: ENTRAR },
    'Entra unos minutos antes, desde una computadora y con tus cuentas de Claude, GitHub y Vercel abiertas. Así usamos la hora completa en tu página.',
    'Si algo no te deja entrar, responde este correo.', 'Alexis'], PIE_ALUMNO) },
  { clave: 'despues', cuando: FECHA[d][1], asunto: '¿Cómo quedó tu página?', html: carta([
    `Hola ${esc(n)}, gracias por tomar el taller.`, 'Respóndeme con la liga de tu página, me da gusto ver cómo quedó. Si te atoraste, dime en qué paso y qué te aparece en la pantalla.',
    `En cuanto esté lista, la grabación queda en ${A(ENTRAR, 'la misma página por donde entraste')}.`, ...(ofrecer ? OFERTA(d) : []), REDES, 'Alexis'], ofrecer ? `${PIE_ALUMNO}. Si no quieres que te ofrezca cursos, responde este correo.` : PIE_ALUMNO) },
].filter(x => new Date(x.cuando) - ahora > 3e5);

const PAG = ['Respóndeme con la liga de tu página. Si no tienes, te mando la grabación del taller para hacerla.', 'Si alguien más administra tu página, pídele acceso desde hoy.'];
export const CURSOS = {
  medicion: { que: 'Medición con IA', clases: 'jueves 7, martes 12 y jueves 14 de enero', ics: 'curso-medicion', n: 3, ol: PAG, limite: 'martes 12 de enero' },
  geo: { que: 'Que ChatGPT te recomiende', clases: 'martes 19, jueves 21 y martes 26 de enero', ics: 'curso-geo', n: 3, ol: ['Respóndeme con la liga de tu página, qué servicio vendes y en qué ciudad.', 'Pregúntale a ChatGPT a quién recomienda para lo que vendes, y guarda la respuesta.'], limite: 'jueves 21 de enero' },
  pack: { que: 'los dos cursos', clases: 'medición, el 7, 12 y 14 de enero; ChatGPT, el 19, 21 y 26 de enero', ics: 'cursos', n: 6, ol: PAG, limite: 'martes 12 de enero' },
};
export const alumno = (n, c) => { const k = CURSOS[c]; return { asunto: 'Ya estás dentro. Empieza por aquí', html: carta([
  `Hola ${esc(n)}, recibí tu pago. Tu lugar está apartado: ${k.que}.`,
  `Clases: ${k.clases}, de 7:00 a 9:00 pm, hora de CDMX. La liga para entrar te llega por correo antes de la primera.`,
  { boton: `Guardar las ${k.n} clases`, url: `https://alexisoubran.com/${k.ics}/curso.ics` }, 'Antes de empezar necesito dos cosas:', { ol: k.ol },
  '¿Necesitas factura? Mándame tu constancia de situación fiscal y el uso de CFDI.',
  `Si tomas la primera clase y no es para ti, escríbeme antes del ${k.limite} a las 7:00 pm y te devuelvo lo que pagaste por ${c === 'pack' ? 'los cursos' : 'el curso'}.`, 'Alexis'], PIE_ALUMNO) }; };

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
