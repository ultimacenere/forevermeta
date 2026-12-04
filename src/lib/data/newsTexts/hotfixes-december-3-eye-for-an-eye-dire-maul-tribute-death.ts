import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Hotfix del 3/12/2026. Fonte, letta il 4/12: la voce "December 3, 2026" del thread degli hotfix (topic 2403040,
 * post 18 di Kaivax, 4/12 00:06 UTC, letta dal JSON del forum US). Tutte le modifiche elencate sono di Blizzard.
 * La lettura del banditore di Stormwind (un evento in città legato alla morte di Onyxia) è nostra e scritta come tale.
 */
const HOTFIX = "https://us.forums.blizzard.com/en/wow/t/wow-forever-hotfixes-december-3-2026/2403040";

const item: NewsItem = {
  slug: "hotfixes-december-3-eye-for-an-eye-dire-maul-tribute-death",
  date: "2026-12-03",
  source: "blizzard",
  topic: "news",
  url: `${HOTFIX}/18`,
  image: media.newsHotfixesDec3.src,
  imageAlt: media.newsHotfixesDec3.alt,
  guides: ["wow-forever-races-classes", "wow-forever-zones-dungeons-raids"],
  title: n(
    "WoW Forever hotfixes of 3 December: Dire Maul Tribute buffs end at death, Eye for an Eye fixed",
    "Hotfix di WoW Forever del 3 dicembre: i buff del Tribute di Dire Maul finiscono alla morte, Paladino corretto",
    "Correcciones de WoW Forever del 3 de diciembre: los bufos del Tribute de Dire Maul acaban al morir",
  ),
  metaTitle: n(
    "WoW Forever hotfixes 3 December: Dire Maul, Paladin",
    "Hotfix WoW Forever 3 dicembre: Dire Maul e Paladino",
    "Correcciones WoW Forever 3 dic.: Dire Maul, Paladín",
  ),
  summary: n(
    "Blizzard's WoW Forever hotfixes of 3 December 2026, posted by Kaivax at 00:06 UTC on 4 December, stop the Dire Maul Tribute buffs from surviving death. Retribution Paladins lose three bugs that made Eye for an Eye and Sanctified Judgements stronger than intended, Assassination Rogues no longer get Relentless Strikes as if it were always at 5/5, and Baron Rivendare now opens the outer gate of Stratholme when he dies or resets.",
    "Gli hotfix di WoW Forever del 3 dicembre 2026, pubblicati da Kaivax alle 00:06 UTC del 4 dicembre, fanno sparire alla morte i buff del Tribute di Dire Maul. Il Paladino Retribution perde tre bug che rendevano Eye for an Eye e Sanctified Judgements più forti del previsto, il Ladro Assassination non ha più Relentless Strikes come se fosse sempre a 5/5 e a Stratholme il Baron Rivendare apre il cancello esterno quando muore o si resetta.",
    "Las correcciones de WoW Forever del 3 de diciembre de 2026, publicadas por Kaivax a las 00:06 UTC del 4 de diciembre, hacen que los bufos del Tribute de Dire Maul desaparezcan al morir. El Paladín Retribution pierde tres errores que hacían Eye for an Eye y Sanctified Judgements más fuertes de lo previsto, el Pícaro Assassination ya no tiene Relentless Strikes como si estuviera siempre a 5/5 y en Stratholme el Baron Rivendare abre la verja exterior al morir o reiniciarse.",
  ),
  description: n(
    "WoW Forever hotfixes of 3 December 2026: Dire Maul Tribute buffs no longer persist through death, Retribution Paladin and Rogue fixes, Stratholme gate.",
    "Hotfix di WoW Forever del 3 dicembre 2026: i buff del Tribute di Dire Maul spariscono alla morte, correzioni a Paladino e Ladro, cancello di Stratholme.",
    "Correcciones de WoW Forever del 3 de diciembre de 2026: los bufos del Tribute de Dire Maul ya no sobreviven a la muerte, Paladín, Pícaro y Stratholme.",
  ),
  highlights: {
    en: [
      { label: "Dire Maul", text: "Tribute buffs no longer persist through death", anchor: "dire-maul-tribute" },
      { label: "Paladin", text: "three Retribution bugs fixed, Eye for an Eye and Sanctified Judgements", anchor: "classes" },
      { label: "Rogue", text: "Relentless Strikes no longer always works as 5/5; Shank reset by Preparation", anchor: "classes" },
      { label: "Stratholme", text: "Baron Rivendare opens the outer portcullis on death or reset", anchor: "dungeons-items" },
      { label: "Onyxia", text: "a Stormwind Crier hints at news about a black dragon", anchor: "world" },
    ],
    it: [
      { label: "Dire Maul", text: "i buff del Tribute non restano più dopo la morte", anchor: "tribute-dire-maul" },
      { label: "Paladino", text: "tre bug di Retribution corretti, Eye for an Eye e Sanctified Judgements", anchor: "classi" },
      { label: "Ladro", text: "Relentless Strikes non vale più sempre come 5/5; Preparation azzera Shank", anchor: "classi" },
      { label: "Stratholme", text: "il Baron Rivendare apre il cancello esterno se muore o si resetta", anchor: "dungeon-oggetti" },
      { label: "Onyxia", text: "un banditore di Stormwind anticipa notizie su un drago nero", anchor: "mondo" },
    ],
    es: [
      { label: "Dire Maul", text: "los bufos del Tribute ya no sobreviven a la muerte", anchor: "tribute-dire-maul" },
      { label: "Paladín", text: "tres errores de Retribution corregidos, Eye for an Eye y Sanctified Judgements", anchor: "clases" },
      { label: "Pícaro", text: "Relentless Strikes ya no cuenta siempre como 5/5; Preparation reinicia Shank", anchor: "clases" },
      { label: "Stratholme", text: "el Baron Rivendare abre la verja exterior al morir o reiniciarse", anchor: "mazmorras-objetos" },
      { label: "Onyxia", text: "un pregonero de Stormwind anuncia noticias sobre un dragón negro", anchor: "mundo" },
    ],
  },
  body: n(
    `On the evening of Thursday 3 December 2026 (00:06 UTC on 4 December) Kaivax added the [hotfixes of 3 December](${HOTFIX}/18) to the WoW Forever hotfix thread. It is a short list two days after the [big changes of 1 December](/en/news/hotfixes-december-1-stamina-health-buff-enemy-damage-food-potions): no new numbers for health or enemy damage, but fixes that matter for Dire Maul farming, Retribution Paladins and Rogues. Spell and item names stay in English, as in the game.

## Dire Maul Tribute buffs now end at death {#dire-maul-tribute}

The buffs you get from a Dire Maul **Tribute** run were **persisting through death**. That is now fixed: die and they are gone. For anyone who farmed the Tribute to keep its buffs while levelling or doing other content, this is the change of the day. On the loot side of the Tribute chest there is our article on [rewards and boss resets](/en/news/dire-maul-tribute-chest-loot-reduced-boss-resets-kromcrush).

## Classes {#classes}

**Paladin, Retribution**

- **Eye for an Eye** was hitting the Paladin's current target instead of the enemy that struck them: now it hits the attacker.
- Eye for an Eye was also dealing damage when the Paladin received a **critical heal from a heal over time**: fixed.
- **Sanctified Judgements** was restoring more mana than intended together with **Benediction**: fixed.

**Rogue**

- Assassination: **Relentless Strikes** was working as if it always had 5 points out of 5. Rogues with fewer points spent will notice the difference.
- Subtlety: **Preparation** now correctly resets the cooldown of **Shank**.

**Warlock, Demonology**

- **Demonic Aegis** no longer makes Demon Skin and Demon Armor fall off when entering or leaving an instance (the same talent had a fix on [20 November](/en/news/hotfixes-november-20-dungeon-resets-5-per-hour-stormshroud)).

## Dungeons, items and events {#dungeons-items}

- **Stratholme**: Baron Rivendare now opens the outer portcullis when he dies or resets.
- **Discombobulator Ray**: it now dismounts its targets, as it should.
- **Stranglethorn Fishing Extravaganza**: Tastyfish schools keep spawning until the end of the event, even after the winners are declared.
- **Blackrock Depths**: "A Crumpled-Up Note" no longer drops for Horde players. It belongs to the Alliance questline for the Drakefire Amulet, the key to Onyxia's Lair: details in our article on the [raids of 9 December](/en/news/raids-go-live-december-9-time-weekly-reset-drakefire-amulet).

## Stormwind talks about a black dragon {#world}

A **Stormwind Crier** now announces that heroes of the Alliance have killed Rend Blackhand, and Major Mattingly is getting ready to deliver news about the death of a certain black dragon. Our reading, not Blizzard's: it looks like the city event for whoever brings down Onyxia, ready a few days before the raids open on 9 December. Blizzard does not say what the announcement brings.`,
    `La sera di giovedì 3 dicembre 2026 (00:06 UTC del 4 dicembre) Kaivax ha aggiunto gli [hotfix del 3 dicembre](${HOTFIX}/18) al thread degli hotfix di WoW Forever. È una lista breve a due giorni dalle [grandi modifiche del 1° dicembre](/it/news/hotfixes-december-1-stamina-health-buff-enemy-damage-food-potions): nessun numero nuovo su vita o danni dei nemici, ma correzioni che contano per chi fa Dire Maul, per il Paladino Retribution e per il Ladro. I nomi di abilità e oggetti restano in inglese, come nel gioco.

## I buff del Tribute di Dire Maul finiscono alla morte {#tribute-dire-maul}

I buff che si ricevono dopo un giro **Tribute** di Dire Maul **restavano anche dopo la morte**. Ora non più: se morite, li perdete. Per chi faceva il Tribute per tenersi i buff mentre livellava o faceva altro, è la modifica del giorno. Sul bottino della cassa del Tribute c'è il nostro articolo su [ricompense e reset dei boss](/it/news/dire-maul-tribute-chest-loot-reduced-boss-resets-kromcrush).

## Classi {#classi}

**Paladino, Retribution**

- **Eye for an Eye** colpiva il bersaglio attuale del Paladino invece del nemico che l'aveva colpito: ora colpisce l'attaccante.
- Eye for an Eye faceva danni anche quando il Paladino riceveva una **cura critica da una cura nel tempo**: corretto.
- **Sanctified Judgements** restituiva più mana del previsto insieme a **Benediction**: corretto.

**Ladro**

- Assassination: **Relentless Strikes** funzionava come se avesse sempre 5 punti su 5. Chi ne ha spesi meno se ne accorgerà.
- Subtlety: **Preparation** ora azzera come deve la ricarica di **Shank**.

**Stregone, Demonology**

- **Demonic Aegis** non fa più cadere Demon Skin e Demon Armor quando si entra o si esce da un'istanza (lo stesso talento aveva avuto una correzione il [20 novembre](/it/news/hotfixes-november-20-dungeon-resets-5-per-hour-stormshroud)).

## Dungeon, oggetti ed eventi {#dungeon-oggetti}

- **Stratholme**: il Baron Rivendare ora apre il cancello esterno quando muore o si resetta.
- **Discombobulator Ray**: ora disarciona i bersagli, come dovrebbe.
- **Stranglethorn Fishing Extravaganza**: i banchi di Tastyfish continuano a comparire fino alla fine dell'evento, anche dopo la proclamazione dei vincitori.
- **Blackrock Depths**: "A Crumpled-Up Note" non cade più ai giocatori dell'Orda. Fa parte della catena dell'Alleanza per la Drakefire Amulet, la chiave di Onyxia's Lair: i dettagli sono nel nostro articolo sulle [incursioni del 9 dicembre](/it/news/raids-go-live-december-9-time-weekly-reset-drakefire-amulet).

## Stormwind parla di un drago nero {#mondo}

Un **banditore di Stormwind** ora annuncia che gli eroi dell'Alleanza hanno ucciso Rend Blackhand, e il Major Mattingly si prepara a dare notizie sulla morte di un certo drago nero. La lettura è nostra, non di Blizzard: sembra l'evento in città per chi abbatte Onyxia, pronto a pochi giorni dall'apertura delle incursioni del 9 dicembre. Blizzard non dice cosa porti l'annuncio.`,
    `La noche del jueves 3 de diciembre de 2026 (00:06 UTC del 4 de diciembre) Kaivax añadió las [correcciones del 3 de diciembre](${HOTFIX}/18) al hilo de correcciones de WoW Forever. Es una lista corta dos días después de los [grandes cambios del 1 de diciembre](/es/news/hotfixes-december-1-stamina-health-buff-enemy-damage-food-potions): ninguna cifra nueva de salud ni de daño de los enemigos, pero sí arreglos que importan para quien hace Dire Maul, para el Paladín Retribution y para el Pícaro. Los nombres de habilidades y objetos se quedan en inglés, como en el juego.

## Los bufos del Tribute de Dire Maul acaban al morir {#tribute-dire-maul}

Los bufos que se reciben tras una partida **Tribute** de Dire Maul **seguían activos después de morir**. Ya no: si mueres, los pierdes. Para quien hacía el Tribute para conservar los bufos mientras subía de nivel o hacía otra cosa, es el cambio del día. Sobre el botín del cofre del Tribute está nuestro artículo de [recompensas y reinicios de jefes](/es/news/dire-maul-tribute-chest-loot-reduced-boss-resets-kromcrush).

## Clases {#clases}

**Paladín, Retribution**

- **Eye for an Eye** golpeaba al objetivo actual del Paladín en lugar del enemigo que le había golpeado: ahora golpea al atacante.
- Eye for an Eye también hacía daño cuando el Paladín recibía una **sanación crítica de una sanación en el tiempo**: corregido.
- **Sanctified Judgements** devolvía más maná de lo previsto junto con **Benediction**: corregido.

**Pícaro**

- Assassination: **Relentless Strikes** funcionaba como si tuviera siempre 5 puntos de 5. Quien haya gastado menos lo notará.
- Subtlety: **Preparation** ahora reinicia como debe el tiempo de reutilización de **Shank**.

**Brujo, Demonology**

- **Demonic Aegis** ya no hace caer Demon Skin y Demon Armor al entrar o salir de una instancia (el mismo talento tuvo un arreglo el [20 de noviembre](/es/news/hotfixes-november-20-dungeon-resets-5-per-hour-stormshroud)).

## Mazmorras, objetos y eventos {#mazmorras-objetos}

- **Stratholme**: el Baron Rivendare ahora abre la verja exterior al morir o reiniciarse.
- **Discombobulator Ray**: ahora desmonta a sus objetivos, como debería.
- **Stranglethorn Fishing Extravaganza**: los bancos de Tastyfish siguen apareciendo hasta el final del evento, aunque ya se hayan anunciado los ganadores.
- **Blackrock Depths**: "A Crumpled-Up Note" ya no cae a los jugadores de la Horda. Forma parte de la cadena de la Alianza para el Drakefire Amulet, la llave de Onyxia's Lair: los detalles están en nuestro artículo sobre las [bandas del 9 de diciembre](/es/news/raids-go-live-december-9-time-weekly-reset-drakefire-amulet).

## Stormwind habla de un dragón negro {#mundo}

Un **pregonero de Stormwind** anuncia ahora que los héroes de la Alianza han matado a Rend Blackhand, y el Major Mattingly se prepara para dar noticias sobre la muerte de cierto dragón negro. La lectura es nuestra, no de Blizzard: parece el evento en la ciudad para quien derrote a Onyxia, listo a pocos días de que abran las bandas el 9 de diciembre. Blizzard no dice qué trae el anuncio.`,
  ),
  faq: {
    en: [
      {
        q: "Do Dire Maul Tribute buffs persist through death in WoW Forever?",
        a: "Not any more. A hotfix of 3 December 2026 fixed the bug that kept the Dire Maul Tribute buffs active after death: now they are lost when the character dies.",
      },
      {
        q: "What changed for Retribution Paladins on 3 December?",
        a: "Three bug fixes: Eye for an Eye now damages the enemy that struck the Paladin instead of the current target, it no longer triggers on critical heals from heal over time effects, and Sanctified Judgements no longer restores extra mana with Benediction.",
      },
      {
        q: "Was Relentless Strikes nerfed in WoW Forever?",
        a: "It was fixed. Until 3 December 2026 the Assassination talent Relentless Strikes worked as if it always had 5 out of 5 points; now it follows the points actually spent.",
      },
    ],
    it: [
      {
        q: "I buff del Tribute di Dire Maul restano dopo la morte in WoW Forever?",
        a: "Non più. Un hotfix del 3 dicembre 2026 ha corretto il bug che teneva attivi i buff del Tribute di Dire Maul dopo la morte: ora si perdono quando il personaggio muore.",
      },
      {
        q: "Cosa cambia per il Paladino Retribution dal 3 dicembre?",
        a: "Tre bug corretti: Eye for an Eye ora colpisce il nemico che ha colpito il Paladino e non il bersaglio attuale, non si attiva più con le cure critiche delle cure nel tempo, e Sanctified Judgements non restituisce più mana in eccesso con Benediction.",
      },
      {
        q: "Relentless Strikes è stato indebolito in WoW Forever?",
        a: "È stato corretto. Fino al 3 dicembre 2026 il talento Assassination Relentless Strikes funzionava come se avesse sempre 5 punti su 5; ora segue i punti spesi davvero.",
      },
    ],
    es: [
      {
        q: "¿Los bufos del Tribute de Dire Maul sobreviven a la muerte en WoW Forever?",
        a: "Ya no. Una corrección del 3 de diciembre de 2026 arregló el error que mantenía activos los bufos del Tribute de Dire Maul tras morir: ahora se pierden cuando el personaje muere.",
      },
      {
        q: "¿Qué cambia para el Paladín Retribution desde el 3 de diciembre?",
        a: "Tres errores corregidos: Eye for an Eye ahora daña al enemigo que golpeó al Paladín y no al objetivo actual, ya no se activa con sanaciones críticas de sanaciones en el tiempo, y Sanctified Judgements ya no devuelve maná de más con Benediction.",
      },
      {
        q: "¿Han debilitado Relentless Strikes en WoW Forever?",
        a: "Lo han corregido. Hasta el 3 de diciembre de 2026 el talento de Assassination Relentless Strikes funcionaba como si tuviera siempre 5 puntos de 5; ahora sigue los puntos gastados de verdad.",
      },
    ],
  },
};

export default item;
