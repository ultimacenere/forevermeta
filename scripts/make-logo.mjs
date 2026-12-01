// Disegna il logo di ForeverMeta e lo scrive in src/brand/logo.svg, src/brand/mark.svg e src/app/icon.svg.
//
// Dall'1/12/2026 il logo è a graffiti come quello di OriginsMeta, con i colori di questo sito (Pierluigi: "rifare i
// loghi di forevermeta, guildrun meta e d5meta come abbiamo rifatto il logo di omnimeta shop, stesso stile di origins
// ma con i loro colori"): "FOREVER" oro, "META" blu scuro, contorno
// crema da adesivo (fra le due colorazioni proposte Pierluigi ha scelto questa: "forever meta voglio la variante").
// Resta il mezzo infinito dorato del logo del 23/10/2026, attorno alla F (Pierluigi: "vorrei lasciare su forevermeta
// quel mezzo simbolo di infinito, molto bello"). Prima le lettere erano in Cinzel Bold.
// Le lettere non vengono da un carattere. O, I, N, G, R, M, E, T, A sono quelle del logo di OriginsMeta, ricalcate dal
// file del suo kit (640 x 197) e ripulite a lati dritti; F e L sono ricavate dalla E; V, U e D sono disegnate nello
// stesso tratto. Niente loghi né grafica Blizzard (regola del progetto).
// Tre file: la scritta intera (testata, piè di pagina, tendina dei siti), la versione corta (l'infinito con la F) e l'icona
// della scheda. Lo stesso script, con altri colori e altre lettere, sta negli altri siti della serie.
//
// Uso, dopo ogni modifica (i tre SVG si tengono nel repo; poi `node scripts/make-favicon.mjs` rifà favicon.ico):
//   node scripts/make-logo.mjs
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const A = 7.5; // contorno scuro attorno alle lettere colorate (su lettere alte circa 100)
const B = 7; // contorno chiaro attorno a tutto

// Colori del sito: l'oro e il blu notte. `ink` è lo scuro dei contorni, `dark` quello di "META", `paper` il contorno
// esterno e i particolari della A; `bg` e `line` sono fondo e bordo del quadrato dell'icona.
const SITE = {
  ink: "#04202f", dark: "#05263a", paper: "#fdf6e7", bg: "#031a2b", line: "#5e4532",
  // oro sfumato dall'alto in basso nelle lettere; nell'icona, piccola, l'oro è pieno
  fill: "url(#oro)", iconFill: "#d7ba96",
  defs: `<linearGradient id="oro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1dcb6"/><stop offset=".55" stop-color="#d7ba96"/><stop offset="1" stop-color="#b08a50"/></linearGradient>`,
  // la F grande da iniziale, la O rimpicciolita (nel disegno di partenza è un'iniziale), poi le altre
  word: [["F", { s: 1.3, dy: 14 }], ["O", { s: 0.72, dy: -12 }], ["R"], ["E"], ["V"], ["E"], ["R"]],
  short: [["F", { s: 1.3, dy: 14 }]],
  // l'infinito: 0,74 volte la misura che ha nel logo di prima rispetto alla F, e 6 più a destra
  infinity: { scale: 0.74, dx: 6 },
};

/* ───────────── geometria ───────────── */

const signedArea = (p) => p.reduce((a, [x1, y1], i) => { const [x2, y2] = p[(i + 1) % p.length]; return a + x1 * y2 - x2 * y1; }, 0) / 2;
/** Verso unico per tutti i poligoni (area positiva). */
const orient = (p) => (signedArea(p) < 0 ? [...p].reverse() : p);
/** Scala s attorno a (ax, ay), inclinazione sk, poi spostamento (tx, ty). */
const move = (p, { s = 1, ax = 0, ay = 0, tx = 0, ty = 0, sk = 0 } = {}) => p.map(([x, y]) => [(x - ax) * s + sk * (y - ay) * s + tx, (y - ay) * s + ty]);
const shift = (polys, dx) => polys.map((p) => p.map(([x, y]) => [x + dx, y]));
const bbox = (polys) => { const pts = polys.flat(); return [Math.min(...pts.map((q) => q[0])), Math.min(...pts.map((q) => q[1])), Math.max(...pts.map((q) => q[0])), Math.max(...pts.map((q) => q[1]))]; };

/**
 * Contorno largo d attorno a un poligono, a pezzi convessi: un rettangolo per lato e una punta a ogni spigolo
 * sporgente. La punta è quella piena (i due lati paralleli che si incontrano) finché non supera k volte d; oltre si
 * accorcia ma resta a punta, come in un contorno disegnato a mano.
 */
function outlinePieces(poly, d, k = 3.6) {
  const p = orient(poly), n = p.length, pieces = [p];
  const nor = p.map(([x1, y1], i) => { const [x2, y2] = p[(i + 1) % n]; const L = Math.hypot(x2 - x1, y2 - y1) || 1; return [(y2 - y1) / L, -(x2 - x1) / L]; });
  p.forEach((a, i) => { const b = p[(i + 1) % n], [nx, ny] = nor[i]; pieces.push(orient([a, b, [b[0] + nx * d, b[1] + ny * d], [a[0] + nx * d, a[1] + ny * d]])); });
  p.forEach((v, i) => {
    const n1 = nor[(i - 1 + n) % n], n2 = nor[i];
    if (n1[0] * n2[1] - n1[1] * n2[0] <= 1e-9) return; // spigolo rientrante: i rettangoli si coprono già
    let bx = n1[0] + n2[0], by = n1[1] + n2[1]; const bl = Math.hypot(bx, by); if (bl < 1e-9) return;
    bx /= bl; by /= bl;
    const L = Math.min(d / Math.max(bx * n1[0] + by * n1[1], 1e-6), k * d);
    pieces.push(orient([v, [v[0] + n1[0] * d, v[1] + n1[1] * d], [v[0] + bx * L, v[1] + by * L], [v[0] + n2[0] * d, v[1] + n2[1] * d]]));
  });
  return pieces;
}

const inPoly = (pt, poly) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, yi] = poly[i], [xj, yj] = poly[j]; if (yi > pt[1] !== yj > pt[1] && pt[0] < ((xj - xi) * (pt[1] - yi)) / (yj - yi) + xi) c = !c; } return c; };
const key = (pt) => pt[0].toFixed(4) + "," + pt[1].toFixed(4);

/** Toglie i vertici doppi e quelli allineati. */
function simplify(loop) {
  const p = loop.filter((q, i) => { const r = loop[(i + 1) % loop.length]; return Math.hypot(q[0] - r[0], q[1] - r[1]) > 1e-5; });
  for (let i = 0; i < p.length && p.length > 3; i++) {
    const a = p[(i - 1 + p.length) % p.length], b = p[i], c = p[(i + 1) % p.length];
    const d = Math.abs((c[0] - a[0]) * (b[1] - a[1]) - (c[1] - a[1]) * (b[0] - a[0])) / (Math.hypot(c[0] - a[0], c[1] - a[1]) || 1);
    if (d < 1e-3 && (b[0] - a[0]) * (c[0] - b[0]) + (b[1] - a[1]) * (c[1] - b[1]) > 0) { p.splice(i, 1); i = -1; }
  }
  return p;
}

/**
 * Unione di poligoni semplici, anche sovrapposti o accostati lato contro lato: spezza ogni lato dove incontra gli
 * altri, tiene i tratti che hanno il pieno da una parte sola e li ricuce. Ritorna gli anelli del bordo.
 */
function union(polys) {
  const P = polys.map(orient);
  const inside = (pt) => P.some((p) => inPoly(pt, p));
  const edges = P.flatMap((p) => p.map((a, i) => ({ a, b: p[(i + 1) % p.length] }))).filter(({ a, b }) => Math.hypot(b[0] - a[0], b[1] - a[1]) > 1e-9);
  const EPS = 1e-7, segs = new Map();
  for (const e of edges) {
    const dx = e.b[0] - e.a[0], dy = e.b[1] - e.a[1], L2 = dx * dx + dy * dy, L = Math.sqrt(L2), ts = [0, 1];
    for (const f of edges) {
      if (f === e) continue;
      for (const q of [f.a, f.b]) { // estremi dell'altro lato che cadono su questo
        const t = ((q[0] - e.a[0]) * dx + (q[1] - e.a[1]) * dy) / L2;
        if (t > EPS && t < 1 - EPS && Math.abs((q[0] - e.a[0]) * dy - (q[1] - e.a[1]) * dx) / L < 1e-6) ts.push(t);
      }
      const ex = f.b[0] - f.a[0], ey = f.b[1] - f.a[1], den = dx * ey - dy * ex; if (Math.abs(den) < 1e-12) continue;
      const t = ((f.a[0] - e.a[0]) * ey - (f.a[1] - e.a[1]) * ex) / den, u = ((f.a[0] - e.a[0]) * dy - (f.a[1] - e.a[1]) * dx) / den;
      if (t > EPS && t < 1 - EPS && u > -EPS && u < 1 + EPS) ts.push(t); // incrocio vero
    }
    ts.sort((x, y) => x - y);
    for (let i = 0; i < ts.length - 1; i++) {
      const a = [e.a[0] + dx * ts[i], e.a[1] + dy * ts[i]], b = [e.a[0] + dx * ts[i + 1], e.a[1] + dy * ts[i + 1]];
      if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 1e-6) continue;
      const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], h = 2e-4, nx = dy / L, ny = -dx / L;
      const left = inside([m[0] - nx * h, m[1] - ny * h]), right = inside([m[0] + nx * h, m[1] + ny * h]);
      if (left === right) continue; // tutto pieno o tutto vuoto: non è bordo
      const [s, t] = left ? [a, b] : [b, a]; // il pieno sempre dalla stessa parte
      segs.set(key(s) + ">" + key(t), [s, t]);
    }
  }
  const from = new Map();
  for (const sg of segs.values()) { const k = key(sg[0]); if (!from.has(k)) from.set(k, []); from.get(k).push(sg); }
  const loops = [];
  for (const list of from.values()) while (list.length) {
    let prev = list.pop(); const loop = [prev[0]], start = key(prev[0]);
    for (let guard = 0; guard < 1e5 && key(prev[1]) !== start; guard++) {
      const cand = from.get(key(prev[1])); if (!cand?.length) { loop.length = 0; break; }
      let pick = 0;
      if (cand.length > 1) { // nodo con più uscite: quella che gira di più verso il pieno
        const dx = prev[1][0] - prev[0][0], dy = prev[1][1] - prev[0][1]; let best = -Infinity;
        cand.forEach((c, i) => { const ex = c[1][0] - c[0][0], ey = c[1][1] - c[0][1], ang = Math.atan2(dx * ey - dy * ex, dx * ex + dy * ey); if (ang > best) { best = ang; pick = i; } });
      }
      prev = cand.splice(pick, 1)[0]; loop.push(prev[0]);
    }
    if (loop.length >= 3) loops.push(simplify(loop));
  }
  return loops.filter((l) => l.length >= 3 && Math.abs(signedArea(l)) > 0.05);
}

/* ───────────── lettere ───────────── */

// Coordinate del disegno di partenza (640 x 197, lettere inclinate di circa 14 gradi): così spessori e inclinazione
// sono gli stessi in tutti i loghi della serie. `outer` è il contorno, `holes` gli occhielli.
const GLYPHS = {
  O: { outer: [[107.7, 28.6], [122.0, 52.7], [96.5, 127.5], [68.5, 147.9], [36.5, 175.3], [16.4, 147.2], [45.8, 90.3], [37.3, 79.0]], holes: [[[94.7, 62.1], [77.5, 108.0], [48.7, 133.1], [69.3, 84.2]]] },
  I: { outer: [[266.2, 52.9], [273.6, 68.8], [256.8, 141.8], [233.4, 155.5], [256.9, 61.2]] },
  N: { outer: [[277.5, 61.1], [292.6, 52.0], [309.0, 96.8], [318.1, 57.4], [346.3, 29.5], [319.5, 136.6], [310.6, 144.0], [290.6, 105.0], [282.9, 141.5], [257.6, 168.2], [264.0, 135.5], [278.3, 73.4]] },
  G: { outer: [[247.8, 49.8], [236.7, 74.6], [211.9, 90.1], [201.8, 128.9], [219.6, 119.8], [222.6, 111.0], [207.6, 117.3], [219.1, 96.7], [234.8, 88.2], [247.6, 83.0], [234.1, 135.6], [217.2, 144.2], [194.2, 157.5], [178.9, 141.5], [196.6, 78.2], [223.5, 60.6], [238.4, 53.1]] },
  R: {
    outer: [[124.8, 61.2], [136.4, 56.3], [148.8, 52.9], [159.6, 51.9], [167.0, 53.3], [172.7, 59.3], [176.2, 66.6], [164.1, 84.0], [146.3, 101.7], [166.7, 137.4], [172.6, 153.6], [174.6, 161.5], [146.9, 141.7], [132.9, 120.3], [127.9, 114.5], [124.6, 121.6], [118.6, 146.8], [90.5, 162.8], [110.9, 104.3], [117.0, 85.1]],
    holes: [[[150.8, 72.4], [132.2, 93.0], [136.5, 76.5]]],
  },
  E: { outer: [[474.7, 64.2], [497.4, 54.1], [513.2, 49.1], [530.0, 45.6], [519.9, 66.4], [488.7, 82.2], [486.4, 91.8], [505.5, 84.6], [498.1, 103.0], [481.3, 112.1], [479.0, 122.9], [492.8, 116.2], [518.4, 104.5], [510.1, 129.3], [452.3, 160.6], [457.3, 135.5]] },
  F: { outer: [[474.7, 64.2], [497.4, 54.1], [513.2, 49.1], [530.0, 45.6], [519.9, 66.4], [488.7, 82.2], [486.4, 91.8], [505.5, 84.6], [498.1, 103.0], [481.3, 112.1], [474.5, 141.0], [451.8, 158.0]] },
  L: { outer: [[474.7, 64.2], [482.5, 56.5], [491.5, 71.5], [479.0, 122.9], [492.8, 116.2], [518.4, 104.5], [510.1, 129.3], [452.3, 160.6], [457.3, 135.5]] },
  // "META": la M, e poi E, T, A in un pezzo solo; `marks` sono il fulmine e il triangolino della A
  M: { outer: [[424.4, 41.4], [427.8, 81.2], [438.4, 64.3], [452.1, 43.9], [476.0, 32.4], [495.9, 24.2], [471.5, 59.3], [443.8, 167.1], [428.0, 143.8], [442.7, 92.6], [429.4, 116.8], [415.1, 132.0], [411.3, 99.0], [397.8, 144.5], [361.8, 173.8], [375.7, 135.1], [391.2, 88.7], [404.0, 56.6]] },
  ETA: {
    outer: [
      [588.8, 23.0], [573.2, 53.0], [550.9, 63.6], [536.2, 131.4], [545.8, 124.5], [580.2, 51.0], [594.9, 35.7], [609.0, 83.9], [622.5, 78.3], [617.8, 84.9], [633.7, 78.8], [613.2, 99.7], [633.1, 162.0], [592.6, 135.8],
      [590.2, 116.4], [566.4, 129.7], [559.7, 146.6], [520.3, 179.7], [543.2, 130.7], [535.2, 134.2], [533.6, 140.4], [507.3, 164.9], [529.6, 74.3], [512.8, 81.8], [519.9, 66.4], [488.7, 82.2], [486.4, 91.8], [505.5, 84.6],
      [498.1, 103.0], [481.3, 112.1], [479.0, 122.9], [492.8, 116.2], [518.4, 104.5], [510.1, 129.3], [452.3, 160.6], [457.3, 135.5], [474.7, 64.2], [497.4, 54.1], [513.2, 49.1], [532.7, 45.0], [563.4, 32.6],
    ],
    marks: [[[613.0, 91.4], [576.6, 117.8], [580.1, 110.0], [553.5, 120.8], [592.3, 94.4], [588.8, 101.5], [607.4, 93.3]], [[586.0, 81.0], [588.0, 93.1], [579.0, 98.3]]],
  },
};
// Lettere disegnate dritte (fusto largo 20, alte 104, testa a punta e coda come la I) e poi inclinate come le altre.
const up = (pts) => move(pts, { sk: -0.25, ay: 100, ty: 154 });
GLYPHS.V = { outer: up([[0, 8], [8, 0], [24, 14], [38, 56], [50, 10], [58, 0], [72, 12], [41, 104]]) };
GLYPHS.U = { outer: up([[0, 8], [7, 0], [19, 16], [20, 78], [40, 72], [40, 9], [47, 0], [59, 16], [60, 78], [46, 93], [1, 104]]) };
GLYPHS.D = { outer: up([[0, 6], [44, -4], [64, 14], [66, 66], [46, 90], [0, 104]]), holes: [up([[20, 22], [40, 17], [46, 26], [46, 60], [38, 72], [20, 78]])] };
// V da numero romano: una V larga con la barra sopra e la barra sotto, tre pezzi uniti in un contorno solo.
{
  const loops = union([up([[-4, 8], [18, 8], [42, 70], [64, 0], [86, 0], [50, 98], [34, 98]]), up([[-12, 2], [98, -8], [92, 6], [-18, 16]]), up([[16, 90], [74, 85], [68, 99], [10, 104]])]);
  loops.sort((a, b) => Math.abs(signedArea(b)) - Math.abs(signedArea(a)));
  GLYPHS.V_ROMANO = { outer: loops[0], holes: loops.slice(1) };
}

/* ───────────── accostamento ───────────── */

function segDist(p1, p2, p3, p4) {
  const d = (a, b, c) => { const vx = c[0] - b[0], vy = c[1] - b[1], L = vx * vx + vy * vy; let u = L ? ((a[0] - b[0]) * vx + (a[1] - b[1]) * vy) / L : 0; u = Math.max(0, Math.min(1, u)); return Math.hypot(a[0] - b[0] - u * vx, a[1] - b[1] - u * vy); };
  const o = (a, b, c) => Math.sign((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]));
  if (o(p1, p2, p3) !== o(p1, p2, p4) && o(p3, p4, p1) !== o(p3, p4, p2)) return 0;
  return Math.min(d(p1, p3, p4), d(p2, p3, p4), d(p3, p1, p2), d(p4, p1, p2));
}
/** Distanza minima tra due gruppi di poligoni (0 se si toccano). */
function polyDist(As, Bs) {
  let m = Infinity;
  for (const a of As) for (const b of Bs) for (let i = 0; i < a.length; i++) for (let j = 0; j < b.length; j++) m = Math.min(m, segDist(a[i], a[(i + 1) % a.length], b[j], b[(j + 1) % b.length]));
  return m;
}
/** Di quanto spostare `next` perché stia a destra di `prev` con spazio minimo `gap`: parte da lontano e stringe. */
function kern(prev, next, gap) {
  const pb = bbox(prev), nb = bbox(next);
  let hi = pb[2] - nb[0] + gap + 1, lo = pb[0] - nb[0];
  for (let i = 0; i < 40; i++) { const mid = (lo + hi) / 2; if (polyDist(prev, shift(next, mid)) >= gap) hi = mid; else lo = mid; }
  return hi;
}
/**
 * Mette in fila le lettere. Ogni voce: [nome, { s, dy, fill, gap, group }]: scala (attorno al piede in basso a
 * sinistra), spostamento in altezza, colore suo, spazio dalla lettera prima; `group` la tiene ferma rispetto alla
 * lettera prima (ETA con la M: nel disegno di partenza sono già al posto giusto).
 */
function compose(items, fill, gap = 6.5) {
  const out = []; let placed = [], last = null;
  for (const [name, o = {}] of items) {
    const g = GLYPHS[name], b = bbox([g.outer]);
    const t = { s: o.s ?? 1, ax: b[0], ay: b[3], tx: b[0], ty: b[3] + (o.dy ?? 0) };
    let outer = move(g.outer, t), holes = (g.holes ?? []).map((h) => move(h, t)), marks = (g.marks ?? []).map((h) => move(h, t));
    const dx = o.group && last ? last.dx : placed.length ? kern(placed.slice(-2), [outer], o.gap ?? gap) : -bbox([outer])[0];
    [outer] = shift([outer], dx); holes = shift(holes, dx); marks = shift(marks, dx);
    last = { fill: "fill" in o ? o.fill : fill, outer, holes, marks, dx };
    out.push(last); placed.push(outer);
  }
  return out;
}
/** "META" scuro dopo la parola colorata: 11 di spazio, così tra le due resta un filo di contorno chiaro. */
const META = [["M", { fill: null, gap: 11 }], ["ETA", { fill: null, group: true }]];

/* ───────────── SVG ───────────── */

const num = (v) => { const s = v.toFixed(1); return s.endsWith(".0") ? s.slice(0, -2) : s; };
const d = (loops) => loops.map((l) => "M" + l.map((q) => num(q[0]) + " " + num(q[1])).join("L") + "Z").join("");

/**
 * Adesivo: il chiaro sotto tutto, poi lo scuro, poi ogni lettera colorata sopra il contorno di quella prima.
 * `extra`: disegni liberi sotto le lettere ({ d, s, tx, ty, fill, a, bbox }), con lo stesso contorno.
 */
function sticker(items, extra = []) {
  const withBody = items.map((it) => ({ ...it, body: it.fill ? union(outlinePieces(it.outer, A)) : [it.outer] }));
  const all = withBody.flatMap((i) => i.body);
  let bb = bbox(all);
  for (const e of extra) bb = [Math.min(bb[0], e.bbox[0]), Math.min(bb[1], e.bbox[1]), Math.max(bb[2], e.bbox[2]), Math.max(bb[3], e.bbox[3])];
  const pad = B + 2.5, x0 = bb[0] - pad, y0 = bb[1] - pad, W = bb[2] - bb[0] + 2 * pad, H = bb[3] - bb[1] + 2 * pad;
  const at = (loops) => d(loops.map((l) => l.map(([x, y]) => [x - x0, y - y0])));
  const ex = (e, fill, sw) => `<path d="${e.d}" transform="translate(${num(e.tx - x0)} ${num(e.ty - y0)}) scale(${e.s})" fill="${fill}"${sw ? ` stroke="${fill}" stroke-width="${num(sw / e.s)}" stroke-linejoin="round"` : ""}/>`;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${num(W)} ${num(H)}">`;
  if (SITE.defs) s += `<defs>${SITE.defs}</defs>`;
  for (const e of extra) s += ex(e, SITE.paper, 2 * (e.a + B));
  s += `<path d="${at(all)}" fill="${SITE.paper}" stroke="${SITE.paper}" stroke-width="${num(2 * B)}" stroke-linejoin="round"/>`;
  for (const e of extra) s += ex(e, SITE.ink, 2 * e.a) + ex(e, e.fill, 0);
  const dark = withBody.filter((i) => !i.fill);
  if (dark.length) s += `<path d="${at(dark.flatMap((i) => i.body))}" fill="${SITE.dark}"/>`;
  for (const it of withBody) {
    if (it.fill) s += `<path d="${at(it.body)}" fill="${SITE.ink}"/><path d="${at([it.outer, ...it.holes])}" fill="${it.fill}" fill-rule="evenodd"/>`;
    if (it.marks.length) s += `<path d="${at(it.marks)}" fill="${SITE.mark ?? SITE.paper}"/>`;
  }
  return { svg: s + "</svg>\n", W, H };
}

/** Icona del sito: le forme della versione corta senza contorni (a 16 px si impasterebbero), sul quadrato del sito. */
function icon(items, extra = []) {
  let bb = bbox(items.map((i) => i.outer));
  for (const e of extra) bb = [Math.min(bb[0], e.bbox[0]), Math.min(bb[1], e.bbox[1]), Math.max(bb[2], e.bbox[2]), Math.max(bb[3], e.bbox[3])];
  const k = Math.min(50 / (bb[2] - bb[0]), 44 / (bb[3] - bb[1])), ox = 32 - (k * (bb[0] + bb[2])) / 2, oy = 32 - (k * (bb[1] + bb[3])) / 2;
  const at = (loops) => d(loops.map((l) => l.map(([x, y]) => [x * k + ox, y * k + oy])));
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect x=".75" y=".75" width="62.5" height="62.5" rx="13" fill="${SITE.bg}" stroke="${SITE.line}" stroke-width="1.5"/>`;
  for (const e of extra) s += `<path d="${e.d}" transform="translate(${num(e.tx * k + ox)} ${num(e.ty * k + oy)}) scale(${(e.s * k).toFixed(4)})" fill="${e.fill}"/>`;
  for (const it of items) s += `<path d="${at([it.outer, ...it.holes])}" fill="${SITE.iconFill ?? it.fill}" fill-rule="evenodd"/>`;
  return s + "</svg>\n";
}

/* ───────────── l'infinito ───────────── */

// Il tracciato e il suo oro si leggono da src/components/wordmarkPaths.ts, scritto da scripts/logo/make-logo.py per il
// logo del 23/10/2026: di quel file il sito oggi usa solo questo. Lì la F ha il centro in (268, 162): l'infinito si
// mette attorno alla F nuova tenendo quel punto al centro. Attenzione: make-logo.py riscrive anche src/app/icon.svg
// con l'icona di prima; dopo averlo lanciato va rilanciato questo script.
const paths = readFileSync(path.join(root, "src/components/wordmarkPaths.ts"), "utf8");
const pick = (k) => new RegExp(k + ':\\s*"([^"]+)"').exec(paths)[1];
const INFINITY = pick("infinity"), GOLD = pick("gold");
const coords = INFINITY.match(/-?\d+(?:\.\d+)?/g).map(Number);
const xs = coords.filter((_, i) => i % 2 === 0), ys = coords.filter((_, i) => i % 2 === 1);
function extraFor(items) {
  const b = bbox([items[0].outer]), s = SITE.infinity.scale;
  const tx = (b[0] + b[2]) / 2 - s * 268 + SITE.infinity.dx, ty = (b[1] + b[3]) / 2 - s * 162;
  return [{ d: INFINITY, s, tx, ty, fill: GOLD, a: 5.5, bbox: [tx + s * Math.min(...xs), ty + s * Math.min(...ys), tx + s * Math.max(...xs), ty + s * Math.max(...ys)] }];
}

const word = compose([...SITE.word, ...META], SITE.fill);
const short = compose(SITE.short, SITE.fill);
const logo = sticker(word, extraFor(word));
const mark = sticker(short, extraFor(short));
mkdirSync(path.join(root, "src/brand"), { recursive: true });
writeFileSync(path.join(root, "src/brand/logo.svg"), logo.svg);
writeFileSync(path.join(root, "src/brand/mark.svg"), mark.svg);
writeFileSync(path.join(root, "src/app/icon.svg"), icon(short, extraFor(short)));
console.log(`logo ${num(logo.W)} x ${num(logo.H)} (${(logo.W / logo.H).toFixed(3)}:1), ${logo.svg.length} byte`);
console.log(`corto ${num(mark.W)} x ${num(mark.H)} (${(mark.W / mark.H).toFixed(3)}:1), ${mark.svg.length} byte`);
