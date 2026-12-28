/* Entrada al taller. Los links de Meet viven en Vercel (MEET_TALLER_29 y MEET_TALLER_5), nunca en este repositorio. */
export const TURNOS = [
  { env: 'MEET_TALLER_29', abre: '2026-12-29T18:45:00-06:00', cierra: '2026-12-29T20:15:00-06:00' },
  { env: 'MEET_TALLER_5', abre: '2027-01-05T18:45:00-06:00', cierra: '2027-01-05T20:15:00-06:00' },
];
export function destino(ahora = Date.now(), env = process.env) {
  const t = TURNOS.find(x => ahora >= Date.parse(x.abre) && ahora < Date.parse(x.cierra)), u = t && env[t.env];
  return /^https:\/\/meet\.google\.com\/[a-z]{3}-[a-z]{4}-[a-z]{3}$/.test(u || '') ? u : '/taller-pagina-web/entrar/';
}
export function GET() {
  return new Response(null, { status: 302, headers: { Location: destino(), 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' } });
}
