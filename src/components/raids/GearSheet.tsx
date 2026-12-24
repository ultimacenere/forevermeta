"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { averageLevel, lacksEnchant } from "@/lib/community/gearScore";
import type { GearItem } from "@/lib/community/raidCode";
import type { ClassLook } from "@/lib/community/raidLook";
import type { Character } from "@/lib/community/raids";
import { fillText, type RaidLabels } from "@/lib/raidLabels";

const QUALITY = ["#9d9d9d", "#ffffff", "#1eff00", "#4a9bff", "#c77dff", "#ff8000"];
/** Gli stessi posti della scheda del personaggio nel gioco. */
const LEFT = [1, 2, 3, 15, 5, 9];
const RIGHT = [10, 6, 7, 8, 11, 12, 13, 14];
const BOTTOM = [16, 17, 18];

/**
 * La descrizione al passaggio del mouse (tocco sul telefono) la mostra lo script che Wowhead offre ai siti fan
 * (wowhead.com/tooltips): legge i link agli oggetti e la prende dal suo sito. Si carica una volta sola e solo quando si
 * apre una scheda; nomi, colori e icone restano i nostri. Se non si carica, i link funzionano lo stesso.
 */
function useItemTooltips() {
  useEffect(() => {
    if (document.getElementById("wowhead-tooltips")) return;
    Object.assign(window, { whTooltips: { colorLinks: false, iconizeLinks: false, renameLinks: false } });
    const s = document.createElement("script");
    s.id = "wowhead-tooltips";
    s.src = "https://wow.zamimg.com/js/tooltips.js";
    s.async = true;
    document.head.append(s);
  }, []);
}

function Icon({ item }: { item: GearItem }) {
  const [broken, setBroken] = useState(false);
  if (!item.icon || broken) return <span aria-hidden="true">?</span>;
  // eslint-disable-next-line @next/next/no-img-element -- icona di 56 px già in cache, senza ottimizzazione
  return <img src={`/wow-icon/${item.icon}.jpg`} alt="" width={44} height={44} loading="lazy" onError={() => setBroken(true)} />;
}

/** L'equipaggiamento come nel gioco: icone ai lati della classe, armi in basso, con nome, livello ed enchant. */
export function GearSheet({ locale, character: c, look, labels: R }: { locale: string; character: Character; look: ClassLook; labels: RaidLabels["roster"] }) {
  useItemTooltips();
  const bySlot = new Map(c.items.map((i) => [i.slot, i]));
  const missing = c.items.filter(lacksEnchant).length;
  const slot = (n: number) => {
    const i = bySlot.get(n);
    if (!i)
      return (
        <li key={n} className="rd-slot is-empty">
          <span className="rd-slot-icon" />
          <span className="rd-slot-text">
            <small>{R.slots[n]}</small>
            <small>{R.slotEmpty}</small>
          </span>
        </li>
      );
    return (
      <li key={n}>
        <a
          className="rd-slot"
          style={{ "--rd-q": QUALITY[i.quality] } as CSSProperties}
          href={`https://www.wowhead.com/forever/${locale === "es" ? "es/" : ""}item=${i.id}`}
          data-wowhead={i.enchant ? `ench=${i.enchant}` : undefined}
          target="_blank"
          rel="noopener noreferrer nofollow"
        >
          <span className="rd-slot-icon">
            <Icon key={i.icon} item={i} />
            <b>{i.ilvl}</b>
          </span>
          <span className="rd-slot-text">
            <small>{R.slots[n]}</small>
            <strong>{i.name ?? fillText(R.item, { id: i.id })}</strong>
            {i.enchant ? <small className="is-good">{R.enchanted}</small> : lacksEnchant(i) ? <small className="is-bad">{R.noEnchant}</small> : null}
          </span>
        </a>
      </li>
    );
  };
  return (
    <div className="rd-doll">
      <div className="rd-doll-center">
        {/* eslint-disable-next-line @next/next/no-img-element -- icona piccola già nel sito */}
        <img src={look.icon} alt="" width={72} height={72} style={{ borderColor: look.ink }} />
        <strong style={{ color: look.ink }}>{c.name}</strong>
        <span>{[look.name, `${R.level} ${c.level}`, look.trees[c.spec - 1]].filter(Boolean).join(" · ")}</span>
        <span className="rd-doll-score">{c.score}</span>
        <span>{R.score}</span>
        <span>{fillText(R.average, { n: averageLevel(c.items).toFixed(1) })}</span>
        <span className={missing ? "is-bad" : "is-good"}>{missing ? fillText(R.missing, { n: missing }) : R.noMissing}</span>
      </div>
      <ul className="rd-doll-left">{LEFT.map(slot)}</ul>
      <ul className="rd-doll-right">{RIGHT.map(slot)}</ul>
      <ul className="rd-doll-bottom">{BOTTOM.map(slot)}</ul>
    </div>
  );
}
