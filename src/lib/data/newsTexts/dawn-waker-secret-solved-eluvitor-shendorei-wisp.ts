import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Il segreto The Dawn Waker risolto (10/12/2026). Fonti, lette l'11/12: Wowhead 384178 e la sua guida (aggiornata il
 * 10/12), lette nei riassunti di ricerca perché le pagine rifiutano la lettura automatica; per i passaggi fino ad
 * Altairus il video di Bellocke Gaming (2/12), concorde con le altre guide. Il finale viene dalla sola Wowhead ed è
 * attribuito; l'ultimo passaggio dopo Altairus non l'abbiamo letto: il testo lo dice e rimanda alla guida.
 */
const WH = "https://www.wowhead.com/forever/news/the-dawn-waker-secret-has-been-solved-in-wow-forever-for-now-384178";
const WH_GUIDE = "https://www.wowhead.com/forever/guide/dawn-waker-secret-walkthrough";
const BELLOCKE = "https://www.youtube.com/watch?v=iFGFRFW7kuQ";

const item: NewsItem = {
  slug: "dawn-waker-secret-solved-eluvitor-shendorei-wisp",
  date: "2026-12-11",
  source: "site",
  topic: "news",
  image: media.newsDawnWaker.src,
  imageAlt: media.newsDawnWaker.alt,
  guides: ["wow-forever-zones-dungeons-raids", "wow-forever-level-60-endgame"],
  title: n(
    "The Dawn Waker secret has been solved in WoW Forever: rewards and every step of the chain",
    "Il segreto The Dawn Waker di WoW Forever è risolto: le ricompense e tutti i passaggi",
    "El secreto The Dawn Waker de WoW Forever está resuelto: recompensas y todos los pasos",
  ),
  metaTitle: n(
    "Dawn Waker secret solved in WoW Forever: steps",
    "WoW Forever, segreto Dawn Waker risolto: passaggi",
    "WoW Forever, secreto Dawn Waker resuelto: pasos",
  ),
  summary: n(
    "The Dawn Waker, the first big secret of WoW Forever, has an ending. According to Wowhead, the WoW Secret Finding community finished it after the raids opened in December 2026: the rewards are Eluvi'tor, a second blade, and a Shen'dorei Wisp pet. The chain starts with a torch in Duskwood and a ring on Zephras, and there may be more to find.",
    "The Dawn Waker, il primo grande segreto di WoW Forever, ha un finale. Secondo Wowhead la comunità WoW Secret Finding l'ha completato dopo l'apertura delle incursioni di dicembre 2026: le ricompense sono Eluvi'tor, una seconda lama, e il famiglio Shen'dorei Wisp. La catena parte da una torcia a Duskwood e da un anello a Zephras, e forse non è finita.",
    "The Dawn Waker, el primer gran secreto de WoW Forever, ya tiene final. Según Wowhead, la comunidad WoW Secret Finding lo completó tras la apertura de las bandas en diciembre de 2026: las recompensas son Eluvi'tor, una segunda hoja, y la mascota Shen'dorei Wisp. La cadena empieza con una antorcha en Duskwood y un anillo en Zephras, y quizá haya más.",
  ),
  description: n(
    "How to complete the Dawn Waker secret in WoW Forever: the Night Watchman's Torch, the heirloom ring, Eluvi'ana, the globe and the final rewards.",
    "Come completare il segreto The Dawn Waker in WoW Forever: la torcia di Duskwood, l'anello di Zephras, Eluvi'ana, il globo e le ricompense.",
    "Cómo completar el secreto The Dawn Waker en WoW Forever: la antorcha de Duskwood, el anillo de Zephras, Eluvi'ana, el globo y las recompensas.",
  ),
  highlights: {
    en: [
      { label: "Rewards", text: "Eluvi'tor and the Shen'dorei Wisp pet", anchor: "rewards" },
      { label: "Do not sell", text: "the Ancient Heirloom ring: you need it to the end", anchor: "start" },
      { label: "With others", text: "the Star of Elune takes four or five players", anchor: "cleanse" },
      { label: "Last step", text: "after Altairus follow Wowhead's guide", anchor: "ending" },
    ],
    it: [
      { label: "Ricompense", text: "Eluvi'tor e il famiglio Shen'dorei Wisp", anchor: "ricompense" },
      { label: "Da non vendere", text: "l'anello Ancient Heirloom: serve fino alla fine", anchor: "inizio" },
      { label: "In compagnia", text: "per la Star of Elune servono quattro o cinque giocatori", anchor: "purificare" },
      { label: "Ultimo passaggio", text: "dopo Altairus c'è la guida di Wowhead", anchor: "finale" },
    ],
    es: [
      { label: "Recompensas", text: "Eluvi'tor y la mascota Shen'dorei Wisp", anchor: "recompensas" },
      { label: "No lo vendas", text: "el anillo Ancient Heirloom: hace falta hasta el final", anchor: "inicio" },
      { label: "En compañía", text: "la Star of Elune pide cuatro o cinco jugadores", anchor: "purificar" },
      { label: "Último paso", text: "tras Altairus está la guía de Wowhead", anchor: "final" },
    ],
  },
  body: n(
    `**The Dawn Waker** is a hidden chain of clues that takes players across half of Azeroth. [Wowhead reports](${WH}) that the WoW Secret Finding Discord has finished it, "for now". Until early December the trail stopped at a character named Altairus.

## What you get {#rewards}

- **Eluvi'ana**, a blade rebuilt along the way;
- **Eluvi'tor**, the second blade, at the end;
- the **Shen'dorei Wisp** pet, also at the end.

The last two come from Wowhead alone: Blizzard has not said anything about the secret, and the solvers think there may be more.

## The start: torch, ring and blade {#start}

The steps up to Altairus are the ones told in the [video by Bellocke Gaming](${BELLOCKE}), which agrees with the other guides. Level 40 or higher is a good idea.

1. In **Duskwood** get the **Night Watchman's Torch**, with the quest "An Unfortunate End".
2. On **Zephras**, in Thendal Village, get the **Ancient Heirloom** ring. Skyborne characters have it from the quest "Coming of Age", the others find it upstairs in a house. **Do not sell it.**
3. At the **Ruins of Ban'aethal** the light of the torch reveals the **Ancient Hilt**.
4. With the **Ancient Skyborne Blade**, found in several spots on the island, Ealaane Nimbuswalker puts together **Eluvi'ana**.

## The globe and what cleanses it {#cleanse}

5. Get the **Befouled Water Globe**. Alliance: 20 Mathystral Amulet Fragments and Baron Marinous in Darkshore. Horde: Baron Aquanis in Blackfathom Deeps.
6. Wearing the ring, talk to the **Highborne Spirit** on the Zoram Strand, then take the book of Athrikus Narassin in the Tower of Althalaxx.
7. **Mordent Evenshade** asks for three things: the **Star of Elune** in the Ruins of Isildien (four or five players), an **Abyssal Mote** in Azshara and **20 Tears of Anguish** at Lake Kel'Theril, in Winterspring.
8. At the **Shrine of Coalescence**, on Mount Hyjal, cleanse the globe.

## The ending {#ending}

9. Go to **Prince Tortheldrin** in Dire Maul West, then to Lorekeeper Lydros for the **Arcanum of Binding**.
10. Face **Altairus**. From here to the two rewards the path is the one found in recent days: we have not been able to check it, so we point you to [Wowhead's walkthrough](${WH_GUIDE}), updated on 10 December.`,
    `**The Dawn Waker** è una catena di indizi nascosti che porta in giro per mezza Azeroth. [Wowhead riporta](${WH}) che il Discord WoW Secret Finding l'ha completata, «per ora». Fino a inizio dicembre la pista si fermava a un personaggio di nome Altairus. I nomi restano in inglese, come nel gioco.

## Cosa si ottiene {#ricompense}

- **Eluvi'ana**, una lama che si ricompone lungo la strada;
- **Eluvi'tor**, la seconda lama, alla fine;
- il famiglio **Shen'dorei Wisp**, anche lui alla fine.

Le ultime due ricompense le riporta solo Wowhead: Blizzard non ha detto nulla sul segreto, e chi l'ha risolto pensa che possa esserci altro.

## L'inizio: torcia, anello e lama {#inizio}

I passaggi fino ad Altairus sono quelli del [video di Bellocke Gaming](${BELLOCKE}), che concorda con le altre guide. Meglio essere almeno di livello 40.

1. A **Duskwood** si prende la **Night Watchman's Torch**, con la missione "An Unfortunate End".
2. A **Zephras**, nel Thendal Village, si prende l'anello **Ancient Heirloom**. Gli Skyborne lo ricevono dalla missione "Coming of Age", gli altri lo trovano al piano di sopra di una casa. **Non vendetelo.**
3. Alle **Ruins of Ban'aethal** la luce della torcia mostra l'**Ancient Hilt**.
4. Con l'**Ancient Skyborne Blade**, che compare in più punti dell'isola, Ealaane Nimbuswalker ricompone **Eluvi'ana**.

## Il globo e come purificarlo {#purificare}

5. Si ottiene il **Befouled Water Globe**. Alleanza: 20 Mathystral Amulet Fragment e Baron Marinous a Darkshore. Orda: Baron Aquanis a Blackfathom Deeps.
6. Con l'anello al dito si parla con l'**Highborne Spirit** sulla Zoram Strand, poi si prende il libro di Athrikus Narassin nella Tower of Althalaxx.
7. **Mordent Evenshade** chiede tre cose: la **Star of Elune** nelle Ruins of Isildien (quattro o cinque giocatori), un **Abyssal Mote** ad Azshara e **20 Tears of Anguish** al Lake Kel'Theril, a Winterspring.
8. Allo **Shrine of Coalescence**, sul Mount Hyjal, si purifica il globo.

## Il finale {#finale}

9. Si va da **Prince Tortheldrin** a Dire Maul West, poi da Lorekeeper Lydros per l'**Arcanum of Binding**.
10. Si affronta **Altairus**. Da qui alle due ricompense la strada è quella scoperta in questi giorni: non abbiamo potuto controllarla, quindi rimandiamo alla [guida di Wowhead](${WH_GUIDE}), aggiornata il 10 dicembre.`,
    `**The Dawn Waker** es una cadena de pistas ocultas que recorre medio Azeroth. [Wowhead cuenta](${WH}) que el Discord WoW Secret Finding la ha completado, «por ahora». Hasta principios de diciembre la pista se paraba en un personaje llamado Altairus. Los nombres van en inglés.

## Qué se consigue {#recompensas}

- **Eluvi'ana**, una hoja que se recompone por el camino;
- **Eluvi'tor**, la segunda hoja, al final;
- la mascota **Shen'dorei Wisp**, también al final.

Las dos últimas las cuenta solo Wowhead: Blizzard no ha dicho nada del secreto, y quienes lo resolvieron creen que puede haber más.

## El inicio: antorcha, anillo y hoja {#inicio}

Los pasos hasta Altairus son los del [vídeo de Bellocke Gaming](${BELLOCKE}), que coincide con las demás guías. Mejor con nivel 40 o más.

1. En **Duskwood** se consigue la **Night Watchman's Torch**, con la misión "An Unfortunate End".
2. En **Zephras**, en Thendal Village, se consigue el anillo **Ancient Heirloom**. Los Skyborne lo reciben de la misión "Coming of Age"; los demás lo encuentran en el piso de arriba de una casa. **No lo vendáis.**
3. En las **Ruins of Ban'aethal** la luz de la antorcha muestra el **Ancient Hilt**.
4. Con la **Ancient Skyborne Blade**, que aparece en varios puntos de la isla, Ealaane Nimbuswalker recompone **Eluvi'ana**.

## El globo y cómo purificarlo {#purificar}

5. Se consigue el **Befouled Water Globe**. Alianza: 20 Mathystral Amulet Fragments y Baron Marinous en Darkshore. Horda: Baron Aquanis en Blackfathom Deeps.
6. Con el anillo puesto se habla con el **Highborne Spirit** en Zoram Strand y luego se coge el libro de Athrikus Narassin en la Tower of Althalaxx.
7. **Mordent Evenshade** pide tres cosas: la **Star of Elune** en las Ruins of Isildien (cuatro o cinco jugadores), un **Abyssal Mote** en Azshara y **20 Tears of Anguish** en Lake Kel'Theril, en Winterspring.
8. En el **Shrine of Coalescence**, en Mount Hyjal, se purifica el globo.

## El final {#final}

9. Se va a ver a **Prince Tortheldrin** en Dire Maul West y luego a Lorekeeper Lydros por el **Arcanum of Binding**.
10. Se afronta a **Altairus**. De aquí a las dos recompensas el camino es el descubierto estos días: no hemos podido comprobarlo, así que remitimos a la [guía de Wowhead](${WH_GUIDE}), actualizada el 10 de diciembre.`,
  ),
  faq: {
    en: [
      { q: "Has the Dawn Waker secret been solved?", a: "Yes, according to Wowhead: the WoW Secret Finding community finished it after the raids opened on 9 December 2026. There may still be more to find." },
      { q: "What is the reward for the Dawn Waker secret?", a: "The blade Eluvi'tor and a Shen'dorei Wisp pet, according to Wowhead, after Eluvi'ana, the blade you rebuild along the way." },
      { q: "Can I do the Dawn Waker secret alone?", a: "Almost all of it, but the Star of Elune in the Ruins of Isildien needs four or five players." },
    ],
    it: [
      { q: "Il segreto The Dawn Waker è stato risolto?", a: "Sì, secondo Wowhead: la comunità WoW Secret Finding l'ha completato dopo l'apertura delle incursioni del 9 dicembre 2026. Forse c'è ancora qualcosa da scoprire." },
      { q: "Qual è la ricompensa di The Dawn Waker?", a: "La lama Eluvi'tor e il famiglio Shen'dorei Wisp, secondo Wowhead, dopo Eluvi'ana, la lama che si ricompone lungo la strada." },
      { q: "Si può fare The Dawn Waker da soli?", a: "Quasi tutto, ma per la Star of Elune nelle Ruins of Isildien servono quattro o cinque giocatori." },
    ],
    es: [
      { q: "¿Se ha resuelto el secreto The Dawn Waker?", a: "Sí, según Wowhead: la comunidad WoW Secret Finding lo completó tras la apertura de las bandas el 9 de diciembre de 2026. Quizá quede algo por descubrir." },
      { q: "¿Cuál es la recompensa de The Dawn Waker?", a: "La hoja Eluvi'tor y la mascota Shen'dorei Wisp, según Wowhead, además de Eluvi'ana, la hoja que se recompone por el camino." },
      { q: "¿Se puede hacer The Dawn Waker en solitario?", a: "Casi todo, pero la Star of Elune en las Ruins of Isildien pide cuatro o cinco jugadores." },
    ],
  },
};

export default item;
