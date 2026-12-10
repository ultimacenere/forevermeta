import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Hotfix del 9/12/2026. Fonti, lette il 10/12 mattina:
 * - voce "December 9, 2026" dell'articolo Blizzard News 24315281 (lo stesso degli hotfix precedenti, ora intitolato
 *   "WoW: Forever Hotfixes - December 9, 2026"), con la nota degli sviluppatori sui world buff;
 * - Wowhead (Squishei, 9/12) 384157: scuoiare i mostri sopra il livello 60 (The Beast di Upper Blackrock Spire) con un
 *   hotfix "di ieri"; non è nella nota: attribuito a Wowhead. 384158: Darkmoon Deck disponibili prima delle incursioni.
 * Il forum ha risposto "too many times" al JSON del thread 2403040: letto l'articolo di Blizzard News.
 */
const ARTICLE = "https://news.blizzard.com/en-us/article/24315281/wow-forever-hotfixes-december-9-2026";
const WH_SKIN = "https://www.wowhead.com/forever/news/players-can-now-skin-mobs-above-level-60-in-wow-forever-384157";
const NOV23_SLUG = "hotfixes-november-23-world-buffs-mortal-strike-uldaman";
const RAIDS_LIVE_SLUG = "raids-live-hyjal-summit-world-first-vexillum-watchers-reputation";
const DEC8_SLUG = "hotfixes-december-8-pet-health-craftsman-writs-crafting-costs";

const item: NewsItem = {
  slug: "hotfixes-december-9-world-buffs-all-capital-cities-darkmoon-decks",
  date: "2026-12-09",
  source: "blizzard",
  topic: "news",
  url: ARTICLE,
  image: media.newsHotfixesDec9.src,
  imageAlt: media.newsHotfixesDec9.alt,
  guides: ["wow-forever-level-60-endgame", "wow-forever-camping-professions"],
  title: n(
    "WoW Forever hotfixes of 9 December: world buffs in all six capitals, not in starting zones, Darkmoon Decks",
    "Hotfix di WoW Forever del 9 dicembre: world buff in tutte e sei le capitali, niente più nelle zone iniziali",
    "Correcciones de WoW Forever del 9 de diciembre: world buffs en las seis capitales y Darkmoon Decks",
  ),
  metaTitle: n(
    "WoW Forever hotfixes 9 December: world buffs in capitals",
    "Hotfix WoW Forever 9 dicembre: world buff e capitali",
    "Correcciones WoW Forever 9 dic.: world buffs",
  ),
  summary: n(
    "With the WoW Forever hotfixes of 9 December 2026, the world buffs Warchief's Blessing, Might of Stormwind and Rallying Cry of the Dragonslayer reach players in all six capital cities, not only Orgrimmar and Stormwind, while the first two no longer reach Durotar, The Barrens, Elwynn Forest, Westfall and Redridge Mountains. Blizzard says low-level characters were permanently powered up there. Darkmoon Faire Decks now work, two Enchanting recipes give their full +5 Defense, and Stratholme and several quests get fixes.",
    "Con gli hotfix di WoW Forever del 9 dicembre 2026 i world buff Warchief's Blessing, Might of Stormwind e Rallying Cry of the Dragonslayer arrivano ai giocatori in tutte e sei le capitali, non solo a Orgrimmar e Stormwind, mentre i primi due non arrivano più a Durotar, The Barrens, Elwynn Forest, Westfall e Redridge Mountains. Blizzard spiega che lì i personaggi di basso livello restavano sempre potenziati. Le Darkmoon Faire Deck ora funzionano, due incantamenti danno davvero +5 Defense e ci sono correzioni a Stratholme e ad alcune missioni.",
    "Con las correcciones de WoW Forever del 9 de diciembre de 2026, los world buffs Warchief's Blessing, Might of Stormwind y Rallying Cry of the Dragonslayer llegan a los jugadores de las seis capitales, no solo de Orgrimmar y Stormwind, y los dos primeros dejan de llegar a Durotar, The Barrens, Elwynn Forest, Westfall y Redridge Mountains. Blizzard explica que allí los personajes de nivel bajo iban siempre potenciados. Las Darkmoon Faire Deck ya funcionan, dos encantamientos dan sus +5 de Defensa y hay arreglos en Stratholme y en varias misiones.",
  ),
  description: n(
    "WoW Forever hotfixes of 9 December 2026: world buffs in all six capitals, not in starting zones; Darkmoon Decks work; Stratholme and quest fixes.",
    "Hotfix di WoW Forever del 9/12/2026: world buff in tutte e sei le capitali e non più nelle zone iniziali, Darkmoon Deck attive, Stratholme e missioni.",
    "Correcciones de WoW Forever del 9/12/2026: world buffs en las seis capitales y no en zonas iniciales, Darkmoon Decks activas, Stratholme y misiones.",
  ),
  highlights: {
    en: [
      { label: "World buffs", text: "all six capitals, no more starting zones, and why", anchor: "world-buffs" },
      { label: "Darkmoon Decks", text: "now operational, in time for the raids", anchor: "darkmoon" },
      { label: "Enchanting", text: "two Defense enchants give +5, not +2", anchor: "enchanting" },
      { label: "Dungeons and quests", text: "Stratholme, Alcaz Prison, Paladin quest, Searing Gorge", anchor: "dungeons-quests" },
      { label: "Not in the notes", text: "skinning above level 60 now works", anchor: "not-in-notes" },
    ],
    it: [
      { label: "World buff", text: "tutte e sei le capitali, non più le zone iniziali, e perché", anchor: "world-buff" },
      { label: "Darkmoon Deck", text: "ora funzionano, in tempo per le incursioni", anchor: "darkmoon" },
      { label: "Incantamento", text: "due incantamenti di Defense danno +5, non +2", anchor: "incantamento" },
      { label: "Dungeon e missioni", text: "Stratholme, Alcaz Prison, missione del Paladino, Searing Gorge", anchor: "dungeon-missioni" },
      { label: "Fuori dalla nota", text: "ora si scuoiano i mostri sopra il livello 60", anchor: "fuori-dalla-nota" },
    ],
    es: [
      { label: "World buffs", text: "las seis capitales, ya no las zonas iniciales, y por qué", anchor: "world-buffs" },
      { label: "Darkmoon Decks", text: "ya funcionan, a tiempo para las bandas", anchor: "darkmoon" },
      { label: "Encantamiento", text: "dos encantamientos de Defensa dan +5, no +2", anchor: "encantamiento" },
      { label: "Mazmorras y misiones", text: "Stratholme, Alcaz Prison, misión de Paladín, Searing Gorge", anchor: "mazmorras-misiones" },
      { label: "Fuera de la nota", text: "ya se pueden desollar criaturas de más de nivel 60", anchor: "fuera-de-la-nota" },
    ],
  },
  body: n(
    `Blizzard added the entry for **9 December 2026** to its [hotfix list](${ARTICLE}) on the day the [first raids opened](/en/news/${RAIDS_LIVE_SLUG}). The previous ones are in [our article on the hotfixes of 8 December](/en/news/${DEC8_SLUG}). Spell, item and quest names stay in English, as in the game.

## World buffs: all six capitals, no starting zones {#world-buffs}

The biggest change is for three **world buffs**:

- **Warchief's Blessing**, **Might of Stormwind** and **Rallying Cry of the Dragonslayer** now reach players in **all capital cities**: Orgrimmar, Undercity, Thunder Bluff, Stormwind, Ironforge and Darnassus;
- **Warchief's Blessing** and **Might of Stormwind** **no longer** reach **Durotar, The Barrens, Elwynn Forest, Westfall** and **Redridge Mountains**.

Blizzard explains why in a developer note: it wants the buffs to be a shared moment in the capitals, where players gather before leaving, and it wants every city to be worth a visit, not only Stormwind and Orgrimmar. In a world without separate realms, the buffs that also reached the human and orc starting zones kept low-level characters **always powered up**: that made early levelling too easy and pushed people to level only in those zones. A new character can still go to the nearest capital to get the buff. World buffs had already been [touched on 23 November](/en/news/${NOV23_SLUG}).

## Darkmoon Faire Decks work {#darkmoon}

**Darkmoon Faire Decks** are now **operational**, just before the raids opened.

## Enchanting: +5 Defense as stated {#enchanting}

**Enchant Bracer - Lesser Deflection** and **Enchant Necklace - Deflection** now give the **+5 Defense** written on them: they were wrongly giving +2.

## Dungeons and quests {#dungeons-quests}

- **Stratholme**: Premium Grimm Tobacco now always makes **Ezra Grimm** appear, and **Grand Crusader Dathrohan** always transforms at 40% health.
- **"The Man in the Iron Chains"** can be handed in to Mason Connery at the entrance of Alcaz Prison once he is freed from his cell near the last boss.
- **Paladins** who lost or never looted **"The Bloody Missive"** after "Elrick, Paladin of the Silver Hand" can buy it from Bartender Lillian at the Theramore Inn.
- **Searing Gorge**: in "Release Them" you can loot the Twilight Artifact much sooner.
- Shorter respawn for **Magregan Deepshadow** ("Amulet of Secrets"), and the Carved Figurine of "Wet Job" is easier to use with a gamepad.

## Not in Blizzard's notes {#not-in-notes}

[Wowhead reports](${WH_SKIN}) that since a hotfix on 8 December you can **skin creatures above level 60**, such as The Beast in Upper Blackrock Spire, if you have enough skill: you need 5 skill points per level (305 for level 61, 310 for level 62), so with the cap at 300 you need an item or enchant that adds Skinning. It is not in the hotfix list, so treat it as unconfirmed by Blizzard.

For what to do at the cap, see our [level 60 guide](/en/guides/wow-forever-level-60-endgame); for professions, the [camping and professions guide](/en/guides/wow-forever-camping-professions).`,
    `Blizzard ha aggiunto la voce del **9 dicembre 2026** alla sua [lista degli hotfix](${ARTICLE}) nel giorno in cui hanno [aperto le prime incursioni](/it/news/${RAIDS_LIVE_SLUG}). I precedenti sono nella [nostra news sugli hotfix dell'8 dicembre](/it/news/${DEC8_SLUG}). I nomi di abilità, oggetti e missioni restano in inglese, come nel gioco.

## World buff: tutte e sei le capitali, niente zone iniziali {#world-buff}

Il cambio più grosso riguarda tre **world buff**:

- **Warchief's Blessing**, **Might of Stormwind** e **Rallying Cry of the Dragonslayer** ora arrivano ai giocatori in **tutte le capitali**: Orgrimmar, Undercity, Thunder Bluff, Stormwind, Ironforge e Darnassus;
- **Warchief's Blessing** e **Might of Stormwind** **non arrivano più** a **Durotar, The Barrens, Elwynn Forest, Westfall** e **Redridge Mountains**.

Blizzard spiega il perché in una nota degli sviluppatori: vuole che i buff siano un momento condiviso nelle capitali, dove i giocatori si ritrovano prima di partire, e che valga la pena passare da ogni città, non solo da Stormwind e Orgrimmar. In un mondo senza reami separati, i buff che arrivavano anche alle zone iniziali di umani e orchi tenevano i personaggi di basso livello **sempre potenziati**: il primo livellamento diventava troppo facile e spingeva a livellare solo in quelle zone. Un personaggio nuovo può comunque andare nella capitale più vicina a prendersi il buff. Sui world buff Blizzard era già [intervenuta il 23 novembre](/it/news/${NOV23_SLUG}).

## Le Darkmoon Faire Deck funzionano {#darkmoon}

Le **Darkmoon Faire Deck** ora sono **attive**, poco prima dell'apertura delle incursioni.

## Incantamento: +5 Defense come scritto {#incantamento}

**Enchant Bracer - Lesser Deflection** ed **Enchant Necklace - Deflection** ora danno i **+5 Defense** che dichiarano: per errore davano +2.

## Dungeon e missioni {#dungeon-missioni}

- **Stratholme**: il Premium Grimm Tobacco fa sempre comparire **Ezra Grimm**, e il **Grand Crusader Dathrohan** si trasforma sempre al 40% di vita.
- **"The Man in the Iron Chains"** si consegna a Mason Connery all'ingresso di Alcaz Prison, dopo averlo liberato dalla cella vicino all'ultimo boss.
- I **Paladini** che hanno perso o non hanno mai raccolto **"The Bloody Missive"** dopo "Elrick, Paladin of the Silver Hand" possono comprarla da Bartender Lillian, alla locanda di Theramore.
- **Searing Gorge**: in "Release Them" il Twilight Artifact si può raccogliere molto prima.
- **Magregan Deepshadow** ("Amulet of Secrets") ricompare prima, e la Carved Figurine di "Wet Job" si usa meglio con il gamepad.

## Fuori dalla nota di Blizzard {#fuori-dalla-nota}

[Wowhead riporta](${WH_SKIN}) che da un hotfix dell'8 dicembre si possono **scuoiare le creature sopra il livello 60**, come The Beast a Upper Blackrock Spire, con abbastanza abilità: servono 5 punti per livello (305 per il livello 61, 310 per il 62), quindi con il tetto a 300 ci vuole un oggetto o un incantamento che aggiunga Skinning. Non è nella lista degli hotfix: non è confermato da Blizzard.

Per cosa fare al livello massimo c'è la nostra [guida al livello 60](/it/guides/wow-forever-level-60-endgame); per le professioni, la [guida a campeggio e professioni](/it/guides/wow-forever-camping-professions).`,
    `Blizzard añadió la entrada del **9 de diciembre de 2026** a su [lista de correcciones](${ARTICLE}) el día en que [abrieron las primeras bandas](/es/news/${RAIDS_LIVE_SLUG}). Las anteriores están en [nuestra noticia sobre las correcciones del 8 de diciembre](/es/news/${DEC8_SLUG}). Los nombres de hechizos, objetos y misiones se quedan en inglés, como en el juego.

## World buffs: las seis capitales, sin zonas iniciales {#world-buffs}

El cambio más grande es para tres **world buffs**:

- **Warchief's Blessing**, **Might of Stormwind** y **Rallying Cry of the Dragonslayer** llegan ahora a los jugadores de **todas las capitales**: Orgrimmar, Undercity, Thunder Bluff, Stormwind, Ironforge y Darnassus;
- **Warchief's Blessing** y **Might of Stormwind** **ya no llegan** a **Durotar, The Barrens, Elwynn Forest, Westfall** ni **Redridge Mountains**.

Blizzard lo explica en una nota de los desarrolladores: quiere que los buffs sean un momento compartido en las capitales, donde los jugadores se reúnen antes de partir, y que merezca la pena pasar por todas las ciudades, no solo por Stormwind y Orgrimmar. En un mundo sin reinos separados, los buffs que llegaban también a las zonas iniciales de humanos y orcos dejaban a los personajes de nivel bajo **siempre potenciados**: subir los primeros niveles era demasiado fácil y empujaba a subir solo en esas zonas. Un personaje nuevo puede ir a la capital más cercana a por el buff. Blizzard ya había [tocado los world buffs el 23 de noviembre](/es/news/${NOV23_SLUG}).

## Las Darkmoon Faire Deck funcionan {#darkmoon}

Las **Darkmoon Faire Deck** ya están **operativas**, justo antes de la apertura de las bandas.

## Encantamiento: +5 de Defensa como dice {#encantamiento}

**Enchant Bracer - Lesser Deflection** y **Enchant Necklace - Deflection** dan ahora los **+5 de Defensa** que indican: por error daban +2.

## Mazmorras y misiones {#mazmorras-misiones}

- **Stratholme**: el Premium Grimm Tobacco hace aparecer siempre a **Ezra Grimm**, y el **Grand Crusader Dathrohan** se transforma siempre al 40% de salud.
- **"The Man in the Iron Chains"** se entrega a Mason Connery en la entrada de Alcaz Prison, tras liberarlo de su celda junto al último jefe.
- Los **Paladines** que perdieron o no recogieron **"The Bloody Missive"** después de "Elrick, Paladin of the Silver Hand" pueden comprarla a Bartender Lillian, en la posada de Theramore.
- **Searing Gorge**: en "Release Them" el Twilight Artifact se puede recoger mucho antes.
- **Magregan Deepshadow** ("Amulet of Secrets") reaparece antes, y la Carved Figurine de "Wet Job" se usa mejor con mando.

## Fuera de la nota de Blizzard {#fuera-de-la-nota}

[Wowhead informa](${WH_SKIN}) de que desde una corrección del 8 de diciembre se pueden **desollar criaturas de más de nivel 60**, como The Beast en Upper Blackrock Spire, con habilidad suficiente: hacen falta 5 puntos por nivel (305 para el nivel 61, 310 para el 62), así que con el tope en 300 se necesita un objeto o encantamiento que sume Skinning. No está en la lista de correcciones: no lo confirma Blizzard.

Para qué hacer en el nivel máximo tienes nuestra [guía del nivel 60](/es/guides/wow-forever-level-60-endgame); para las profesiones, la [guía de acampada y profesiones](/es/guides/wow-forever-camping-professions).`,
  ),
  faq: {
    en: [
      {
        q: "Where do you get world buffs in WoW Forever?",
        a: "Since the hotfixes of 9 December 2026, Warchief's Blessing, Might of Stormwind and Rallying Cry of the Dragonslayer reach players in all six capitals: Orgrimmar, Undercity, Thunder Bluff, Stormwind, Ironforge and Darnassus.",
      },
      {
        q: "Why did Blizzard remove world buffs from Durotar and Elwynn Forest?",
        a: "Because in a world without separate realms, low-level characters there were always powered up: early levelling became too easy and players felt pushed to level only in those zones. A new character can still get the buff in the nearest capital.",
      },
      {
        q: "Do Darkmoon Faire Decks work in WoW Forever?",
        a: "Yes. Blizzard made Darkmoon Faire Decks operational with the hotfixes of 9 December 2026, just before the first raids opened.",
      },
    ],
    it: [
      {
        q: "Dove si prendono i world buff in WoW Forever?",
        a: "Dagli hotfix del 9 dicembre 2026 Warchief's Blessing, Might of Stormwind e Rallying Cry of the Dragonslayer arrivano ai giocatori in tutte e sei le capitali: Orgrimmar, Undercity, Thunder Bluff, Stormwind, Ironforge e Darnassus.",
      },
      {
        q: "Perché Blizzard ha tolto i world buff da Durotar ed Elwynn Forest?",
        a: "Perché in un mondo senza reami separati lì i personaggi di basso livello erano sempre potenziati: il primo livellamento diventava troppo facile e spingeva a livellare solo in quelle zone. Un personaggio nuovo può comunque prendere il buff nella capitale più vicina.",
      },
      {
        q: "Le Darkmoon Faire Deck funzionano in WoW Forever?",
        a: "Sì. Blizzard le ha rese attive con gli hotfix del 9 dicembre 2026, poco prima dell'apertura delle prime incursioni.",
      },
    ],
    es: [
      {
        q: "¿Dónde se consiguen los world buffs en WoW Forever?",
        a: "Desde las correcciones del 9 de diciembre de 2026, Warchief's Blessing, Might of Stormwind y Rallying Cry of the Dragonslayer llegan a los jugadores de las seis capitales: Orgrimmar, Undercity, Thunder Bluff, Stormwind, Ironforge y Darnassus.",
      },
      {
        q: "¿Por qué Blizzard quitó los world buffs de Durotar y Elwynn Forest?",
        a: "Porque en un mundo sin reinos separados los personajes de nivel bajo iban allí siempre potenciados: subir los primeros niveles era demasiado fácil y empujaba a subir solo en esas zonas. Un personaje nuevo puede conseguir el buff en la capital más cercana.",
      },
      {
        q: "¿Funcionan las Darkmoon Faire Deck en WoW Forever?",
        a: "Sí. Blizzard las activó con las correcciones del 9 de diciembre de 2026, justo antes de que abrieran las primeras bandas.",
      },
    ],
  },
};
export default item;
