/**
 * /wow-icon/<numero>.jpg: icona di un oggetto dal CDN ufficiale di Blizzard (lo stesso delle icone dei talenti), chiesta
 * con il numero che dà il client del gioco (24/12/2026, Spazio Gilda). Passa dal nostro dominio, così il browser di chi
 * guarda non contatta altri server, e resta in cache un mese. Solo numeri: non è un proxy per altri indirizzi.
 */
const DAY = 86_400;

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }): Promise<Response> {
  const id = /^([1-9]\d{0,8})\.jpg$/.exec((await params).id)?.[1];
  if (!id) return new Response("Not Found", { status: 404 });
  const missing = (seconds: number) => new Response("Not Found", { status: 404, headers: { "Cache-Control": `public, max-age=${seconds}, s-maxage=${seconds}` } });
  try {
    const r = await fetch(`https://render.worldofwarcraft.com/eu/icons/56/${id}.jpg`, { signal: AbortSignal.timeout(8000) });
    // il CDN risponde 403 per le icone che non ha
    if (!r.ok || !r.headers.get("content-type")?.startsWith("image/")) return missing(r.status < 500 ? DAY : 60);
    return new Response(await r.arrayBuffer(), { headers: { "Content-Type": "image/jpeg", "Cache-Control": `public, max-age=${30 * DAY}, s-maxage=${30 * DAY}` } });
  } catch {
    return missing(60);
  }
}
