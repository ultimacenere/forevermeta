import type { GearItem } from "./raidCode";

/**
 * Gear score dello Spazio Gilda (pre-alpha, 23/12/2026): livello oggetto × qualità × peso dello slot, sommati. È una
 * formula nostra, provvisoria, non un valore del gioco: si cambia SOLO qui. Non si salva nel database, si calcola dagli
 * oggetti a ogni lettura, quindi una formula nuova vale subito per tutti senza reimportare.
 */
const QUALITY = [0.5, 0.6, 0.8, 1, 1.15, 1.3];

/** Peso dello slot: pieno per testa, petto, gambe e armi; meno per gli accessori; poco per l'arma a distanza. */
const SLOT: Record<number, number> = {
  1: 1, // testa
  2: 0.55, // collo
  3: 0.75, // spalle
  5: 1, // petto
  6: 0.75, // vita
  7: 1, // gambe
  8: 0.75, // piedi
  9: 0.55, // polsi
  10: 0.75, // mani
  11: 0.55, // anello
  12: 0.55, // anello
  13: 0.55, // monile
  14: 0.55, // monile
  15: 0.55, // schiena
  16: 1, // mano principale (2 se l'arma è a due mani)
  17: 1, // mano secondaria
  18: 0.3, // a distanza
};

export function gearScore(items: readonly GearItem[]): number {
  let sum = 0;
  for (const it of items) sum += it.ilvl * (QUALITY[it.quality] ?? 0.6) * (it.twoHand && it.slot === 16 ? 2 : (SLOT[it.slot] ?? 0));
  return Math.round(sum);
}

/** Slot che si possono sempre incantare (petto, piedi, polsi, mani, schiena, mano principale), come ENCHANTABLE nell'addon. */
const ENCHANTABLE = new Set([5, 8, 9, 10, 15, 16]);
export const lacksEnchant = (i: Pick<GearItem, "slot" | "enchant">) => !i.enchant && ENCHANTABLE.has(i.slot);

export const averageLevel = (items: readonly GearItem[]) => (items.length ? items.reduce((n, i) => n + i.ilvl, 0) / items.length : 0);
