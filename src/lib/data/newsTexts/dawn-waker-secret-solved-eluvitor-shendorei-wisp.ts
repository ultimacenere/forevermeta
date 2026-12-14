import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Il segreto The Dawn Waker risolto (10/12/2026). Fonti, lette l'11/12: Wowhead 384178 e la sua guida (aggiornata il
 * 10/12), lette nei riassunti di ricerca perché le pagine rifiutano la lettura automatica; per i passaggi fino ad
 * Altairus il video di Bellocke Gaming (2/12), concorde con le altre guide. Aggiornata il 14/12: lo scontro finale con
 * Altairus e l'effetto di Eluvi'tor vengono dall'articolo di Icy Veins del 13/12, letto per intero e attribuito; noi non
 * l'abbiamo provato.
 */
const WH = "https://www.wowhead.com/forever/news/the-dawn-waker-secret-has-been-solved-in-wow-forever-for-now-384178";
const WH_GUIDE = "https://www.wowhead.com/forever/guide/dawn-waker-secret-walkthrough";
const ICY =
  "https://www.icy-veins.com/wow-forever/news/wow-forevers-biggest-secret-has-finally-been-solved-revealing-a-40-player-encounter/";
const BELLOCKE = "https://www.youtube.com/watch?v=iFGFRFW7kuQ";

const item: NewsItem = {
  slug: "dawn-waker-secret-solved-eluvitor-shendorei-wisp",
  date: "2026-12-11",
  updated: "2026-12-14",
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
    "The Dawn Waker, the first big secret of WoW Forever, has an ending. According to Wowhead, the WoW Secret Finding community finished it after the raids opened in December 2026: the rewards are Eluvi'tor, a second blade, and a Shen'dorei Wisp pet. The chain starts with a torch in Duskwood and a ring on Zephras and, according to Icy Veins, ends with a 40-player fight against Altairus.",
    "The Dawn Waker, il primo grande segreto di WoW Forever, ha un finale. Secondo Wowhead la comunità WoW Secret Finding l'ha completato dopo l'apertura delle incursioni di dicembre 2026: le ricompense sono Eluvi'tor, una seconda lama, e il famiglio Shen'dorei Wisp. La catena parte da una torcia a Duskwood e da un anello a Zephras e, secondo Icy Veins, finisce con uno scontro da 40 giocatori contro Altairus.",
    "The Dawn Waker, el primer gran secreto de WoW Forever, ya tiene final. Según Wowhead, la comunidad WoW Secret Finding lo completó tras la apertura de las bandas en diciembre de 2026: las recompensas son Eluvi'tor, una segunda hoja, y la mascota Shen'dorei Wisp. La cadena empieza con una antorcha en Duskwood y un anillo en Zephras y, según Icy Veins, termina con un combate de 40 jugadores contra Altairus.",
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
      { label: "Last step", text: "Altairus on Zephras, a 40-player fight with three items", anchor: "ending" },
    ],
    it: [
      { label: "Ricompense", text: "Eluvi'tor e il famiglio Shen'dorei Wisp", anchor: "ricompense" },
      { label: "Da non vendere", text: "l'anello Ancient Heirloom: serve fino alla fine", anchor: "inizio" },
      { label: "In compagnia", text: "per la Star of Elune servono quattro o cinque giocatori", anchor: "purificare" },
      { label: "Ultimo passaggio", text: "Altairus a Zephras, scontro da 40 giocatori con tre oggetti", anchor: "finale" },
    ],
    es: [
      { label: "Recompensas", text: "Eluvi'tor y la mascota Shen'dorei Wisp", anchor: "recompensas" },
      { label: "No lo vendas", text: "el anillo Ancient Heirloom: hace falta hasta el final", anchor: "inicio" },
      { label: "En compañía", text: "la Star of Elune pide cuatro o cinco jugadores", anchor: "purificar" },
      { label: "Último paso", text: "Altairus en Zephras, combate de 40 jugadores con tres objetos", anchor: "final" },
    ],
  },
  body: n(
    `**The Dawn Waker** is a hidden chain of clues that takes players across half of Azeroth. [Wowhead reports](${WH}) that the WoW Secret Finding Discord has finished it, "for now". Until early December the trail stopped at a character named Altairus.

## What you get {#rewards}

- **Eluvi'ana**, a blade rebuilt along the way;
- **Eluvi'tor**, the second blade, at the end: a main-hand sword that, once every 3 minutes, gives 25 Spirit and keeps all your health regeneration active in combat for 20 seconds;
- the **Shen'dorei Wisp** pet, also at the end.

The last two are reported by Wowhead and [Icy Veins](${ICY}), which also describes the effect of the sword. Blizzard has not said anything about the secret, and some players think there may be more.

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
10. Use the Arcanum of Binding on the **Ancient Hilt**, then go back to **Zephras** for **Altairus**.

According to [Icy Veins](${ICY}), in an article of 13 December, Altairus is a **40-player fight** and killing him is not enough. The group needs three items: the bound **Ancient Hilt**, **Eluvi'ana** and **Quel'Serrar**. It works like this:

- the Ancient Hilt is placed in front of Altairus, so that his **fire breath** hits it;
- when the breath hits the hilt, **two players** channel Eluvi'ana and Quel'Serrar onto it;
- with that done, Eluvi'tor and the Shen'dorei Wisp are yours.

We have not tried the fight ourselves. For every detail there is also [Wowhead's walkthrough](${WH_GUIDE}).

*Updated on 14 December 2026 with the final fight and the effect of Eluvi'tor.*`,
    `**The Dawn Waker** è una catena di indizi nascosti che porta in giro per mezza Azeroth. [Wowhead riporta](${WH}) che il Discord WoW Secret Finding l'ha completata, «per ora». Fino a inizio dicembre la pista si fermava a un personaggio di nome Altairus. I nomi restano in inglese, come nel gioco.

## Cosa si ottiene {#ricompense}

- **Eluvi'ana**, una lama che si ricompone lungo la strada;
- **Eluvi'tor**, la seconda lama, alla fine: una spada da mano principale che, una volta ogni 3 minuti, dà 25 Spirit e per 20 secondi tiene attiva in combattimento tutta la rigenerazione della vita;
- il famiglio **Shen'dorei Wisp**, anche lui alla fine.

Le ultime due ricompense le riportano Wowhead e [Icy Veins](${ICY}), che descrive anche l'effetto della spada. Blizzard non ha detto nulla sul segreto, e alcuni giocatori pensano che possa esserci altro.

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
10. Si usa l'Arcanum of Binding sull'**Ancient Hilt**, poi si torna a **Zephras** da **Altairus**.

Secondo [Icy Veins](${ICY}), in un articolo del 13 dicembre, Altairus è uno **scontro da 40 giocatori** e ucciderlo non basta. Al gruppo servono tre oggetti: l'**Ancient Hilt** legato, **Eluvi'ana** e **Quel'Serrar**. Funziona così:

- l'Ancient Hilt si mette davanti ad Altairus, in modo che il suo **soffio di fuoco** lo colpisca;
- quando il soffio colpisce l'elsa, **due giocatori** canalizzano su di essa Eluvi'ana e Quel'Serrar;
- a quel punto arrivano Eluvi'tor e lo Shen'dorei Wisp.

Noi lo scontro non l'abbiamo provato. Per tutti i dettagli c'è anche la [guida di Wowhead](${WH_GUIDE}).

*Aggiornata il 14 dicembre 2026 con lo scontro finale e l'effetto di Eluvi'tor.*`,
    `**The Dawn Waker** es una cadena de pistas ocultas que recorre medio Azeroth. [Wowhead cuenta](${WH}) que el Discord WoW Secret Finding la ha completado, «por ahora». Hasta principios de diciembre la pista se paraba en un personaje llamado Altairus. Los nombres van en inglés.

## Qué se consigue {#recompensas}

- **Eluvi'ana**, una hoja que se recompone por el camino;
- **Eluvi'tor**, la segunda hoja, al final: una espada de mano principal que, una vez cada 3 minutos, da 25 de Spirit y mantiene activa en combate toda la regeneración de salud durante 20 segundos;
- la mascota **Shen'dorei Wisp**, también al final.

Las dos últimas las cuentan Wowhead e [Icy Veins](${ICY}), que describe también el efecto de la espada. Blizzard no ha dicho nada del secreto, y algunos jugadores creen que puede haber más.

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
10. Se usa el Arcanum of Binding en el **Ancient Hilt** y se vuelve a **Zephras** a por **Altairus**.

Según [Icy Veins](${ICY}), en un artículo del 13 de diciembre, Altairus es un **combate de 40 jugadores** y matarlo no basta. El grupo necesita tres objetos: el **Ancient Hilt** vinculado, **Eluvi'ana** y **Quel'Serrar**. Funciona así:

- el Ancient Hilt se coloca delante de Altairus, para que su **aliento de fuego** lo alcance;
- cuando el aliento alcanza la empuñadura, **dos jugadores** canalizan sobre ella Eluvi'ana y Quel'Serrar;
- con eso llegan Eluvi'tor y el Shen'dorei Wisp.

Nosotros no hemos probado el combate. Para todos los detalles está también la [guía de Wowhead](${WH_GUIDE}).

*Actualizada el 14 de diciembre de 2026 con el combate final y el efecto de Eluvi'tor.*`,
  ),
  faq: {
    en: [
      { q: "Has the Dawn Waker secret been solved?", a: "Yes, according to Wowhead: the WoW Secret Finding community finished it after the raids opened on 9 December 2026. There may still be more to find." },
      { q: "What is the reward for the Dawn Waker secret?", a: "The blade Eluvi'tor and a Shen'dorei Wisp pet, according to Wowhead and Icy Veins, after Eluvi'ana, the blade you rebuild along the way." },
      { q: "Can I do the Dawn Waker secret alone?", a: "No. Most steps are solo, but the Star of Elune in the Ruins of Isildien needs four or five players and the last fight, Altairus, is for 40 according to Icy Veins." },
      { q: "How do you get Eluvi'tor in WoW Forever?", a: "According to Icy Veins, let Altairus's fire breath hit the bound Ancient Hilt while two players channel Eluvi'ana and Quel'Serrar onto it, in a 40-player fight on Zephras." },
    ],
    it: [
      { q: "Il segreto The Dawn Waker è stato risolto?", a: "Sì, secondo Wowhead: la comunità WoW Secret Finding l'ha completato dopo l'apertura delle incursioni del 9 dicembre 2026. Forse c'è ancora qualcosa da scoprire." },
      { q: "Qual è la ricompensa di The Dawn Waker?", a: "La lama Eluvi'tor e il famiglio Shen'dorei Wisp, secondo Wowhead e Icy Veins, dopo Eluvi'ana, la lama che si ricompone lungo la strada." },
      { q: "Si può fare The Dawn Waker da soli?", a: "No. Quasi tutti i passaggi si fanno da soli, ma per la Star of Elune nelle Ruins of Isildien servono quattro o cinque giocatori e lo scontro finale con Altairus, secondo Icy Veins, è da 40." },
      { q: "Come si ottiene Eluvi'tor in WoW Forever?", a: "Secondo Icy Veins il soffio di fuoco di Altairus deve colpire l'Ancient Hilt legato mentre due giocatori vi canalizzano Eluvi'ana e Quel'Serrar, in uno scontro da 40 giocatori a Zephras." },
    ],
    es: [
      { q: "¿Se ha resuelto el secreto The Dawn Waker?", a: "Sí, según Wowhead: la comunidad WoW Secret Finding lo completó tras la apertura de las bandas el 9 de diciembre de 2026. Quizá quede algo por descubrir." },
      { q: "¿Cuál es la recompensa de The Dawn Waker?", a: "La hoja Eluvi'tor y la mascota Shen'dorei Wisp, según Wowhead e Icy Veins, además de Eluvi'ana, la hoja que se recompone por el camino." },
      { q: "¿Se puede hacer The Dawn Waker en solitario?", a: "No. Casi todos los pasos se hacen en solitario, pero la Star of Elune en las Ruins of Isildien pide cuatro o cinco jugadores y el combate final contra Altairus, según Icy Veins, es de 40." },
      { q: "¿Cómo se consigue Eluvi'tor en WoW Forever?", a: "Según Icy Veins, el aliento de fuego de Altairus debe alcanzar el Ancient Hilt vinculado mientras dos jugadores canalizan sobre él Eluvi'ana y Quel'Serrar, en un combate de 40 jugadores en Zephras." },
    ],
  },
};

export default item;
