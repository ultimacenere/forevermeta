import type { GuideEntry } from "../guides";

/**
 * Guida a Onyxia's Lair (11/12/2026). Fonti lette il 10 e l'11/12:
 * - ufficiale: articolo Blizzard 24320506 (40 giocatori, Drakefire Amulet, catene di missioni);
 * - strategie: i video di ZugWW (combattimento intero, ascoltato), Bulwark (9/12, scheda dettagliata: soglie, Lair
 *   Guards, bottino e Head of Onyxia) e GuideMMO.
 * Disaccordo dichiarato nel testo: per ZugWW Onyxia si può provocare con Taunt (si vede nel video), per Bulwark no.
 * Le strategie non sono state provate da noi: il testo lo dice.
 */
const RAIDS = "https://news.blizzard.com/en-us/article/24320506/world-of-warcraft-forever-raids-now-live";
const ZUG = "https://www.youtube.com/watch?v=DRpWsRW4FSQ";
const BULWARK = "https://www.youtube.com/watch?v=tAi0hMryitc";
const GMMO = "https://www.youtube.com/watch?v=nquOub2gMiM";
const OPEN_SLUG = "raids-go-live-december-9-time-weekly-reset-drakefire-amulet";
const DEC9_SLUG = "hotfixes-december-9-world-buffs-all-capital-cities-darkmoon-decks";

export const guide: GuideEntry = {
  slug: "wow-forever-onyxia-lair-guide",
  category: "world",
  published: "2026-12-11",
  updated: "2026-12-11",
  cover: { word: "Onyxia", tone: "gold" },
  sources: [
    { label: "World of Warcraft: Forever Raids Now Live! (Blizzard News, 9 December 2026)", url: RAIDS },
    { label: "Onyxia's Lair, full fight (ZugWW, YouTube)", url: ZUG },
    { label: "Onyxia guide: every phase and Lair Guards (Bulwark, YouTube)", url: BULWARK },
    { label: "Onyxia's Lair strategy (GuideMMO, YouTube)", url: GMMO },
  ],
  text: {
    en: {
      title: "Onyxia guide for WoW Forever: attunement, the three phases, the new Lair Guards and loot",
      metaTitle: "Onyxia Guide for WoW Forever: Phases and Loot",
      excerpt:
        "How to kill Onyxia in WoW Forever: the Drakefire Amulet, tactics for the three phases, the new Lair Guards and the loot of the 40-player raid.",
      imageAlt: "World of Warcraft: Forever screenshot of Onyxia's Lair: the black dragon asleep in a cave crossed by lava",
      highlights: [
        { label: "To enter", text: "40 players, each with the Drakefire Amulet in the bags", anchor: "enter" },
        { label: "What is new", text: "two Lair Guards in the air phase, harder hits, more health", anchor: "new" },
        { label: "Air phase", text: "fireballs, Deep Breath, whelps and Lair Guards", anchor: "phase-2" },
        { label: "Loot", text: "tier helm tokens, the bag and the Head of Onyxia", anchor: "loot" },
      ],
      body: `**Onyxia's Lair** is the 40-player raid of World of Warcraft: Forever, in Dustwallow Marsh, open since 9 December 2026. Every player needs the **Drakefire Amulet** in the bags. The fight keeps the three classic phases (ground, air, ground), but Onyxia **hits harder, has more health** and in the air phase calls **two Onyxian Lair Guards**, which are new.

How to read this guide: access and attunement come from [Blizzard](${RAIDS}); tactics, percentages and loot from the videos by [ZugWW](${ZUG}), [Bulwark](${BULWARK}) and [GuideMMO](${GMMO}). We have not tested them.

## How to get in {#enter}

The entrance is in the Wyrmbog, in the south of **Dustwallow Marsh**. The amulet does not have to be worn, but **everyone** must have it. It comes from a long quest chain that ends with General Drakkisath in Upper Blackrock Spire:

- **Alliance**: starts with "Dragonkin Menace", from Helendis Riverhorn in the Burning Steppes.
- **Horde**: starts with "Blood and Thunder", from Warlord Goretooth in the Badlands.

All the steps are in our [article on the Drakefire Amulet](/en/news/${OPEN_SLUG}). Bring **Greater Fire Protection Potions** and put Onyxia on your focus frame, so you can see who her fireballs are aimed at.

## What is new compared with the original {#new}

| Change | What it means |
|---|---|
| Two Onyxian Lair Guards in the air phase | Two extra tanks ready near the entrance |
| Flame Breath hits much harder | About 7,000 on a tank, according to ZugWW |
| Much more health | The first phase lasts longer: save mana |
| Cracks in the floor in the last phase | Do not stand on them |

Before her there are four elite Onyxian Warders: pull one at a time, melee waits for the first Fire Nova.

## Phase 1: on the ground (100% to 65%) {#phase-1}

- The **tank** goes in through the middle and takes her to the back wall, facing it. The raid comes in along **one side**, and **nobody hits her first**: if she turns on the way, she kills half a group.
- Stay **at her sides**: Flame Breath and Cleave in front, tail behind. The tail can throw you into the eggs.
- Give the tank a few seconds before full damage. ZugWW shows that she can be taunted, Bulwark writes that she cannot: do not count on it.

## Phase 2: in the air (65% to 40%) {#phase-2}

- **Fireball** also hits those nearby: spread about 8 yards, and walk away if she is looking at you.
- **Deep Breath** hits the whole line she is facing: never stay in front of her or under her tail when the warning appears.
- **Lair Guards**: two come from the entrance. One tank each, turned away from the raid and **apart from each other**. Their **Blast Nova** takes about 5 seconds: everyone walks out.
- **Whelps**: gather them and use area damage, ranged players keep hitting Onyxia.
- Bulwark advises slowing down at about 42%, to clear guards and whelps before she lands.

## Phase 3: on the ground again (40% to 0) {#phase-3}

- Same position as phase 1, as fast as possible.
- **Bellowing Roar** frightens everyone: if the tank runs, she turns and breathes on the raid. Use **Fear Ward** and **Berserker Rage** in turn, with a second warrior tank ready. Tremor Totem alone is not reliable.
- After each roar the cracks in the floor erupt. Keep killing the whelps.

## Loot and the Head of Onyxia {#loot}

Blizzard has not published a loot list. In Bulwark's kill she dropped **four tier helm tokens**, the new tank cloak **Regent's Veil**, Shard of the Scale and the 18-slot **Onyxia Hide Backpack**. Each token serves three classes:

| Token | Classes |
|---|---|
| Corrupted Helm of the Warden | Druid, Hunter, Mage |
| Corrupted Helm of the Sentinel | Paladin, Rogue, Priest |
| Corrupted Helm of the Harbinger | Warrior, Shaman, Warlock |

The **Head of Onyxia** starts a quest with a ring, a necklace or a trinket as a reward, and gives the capital the Rallying Cry of the Dragonslayer: since 9 December it reaches [all six capital cities](/en/news/${DEC9_SLUG}).

The other raids: [Barrow Deeps guide](/en/guides/wow-forever-barrow-deeps-raid-guide) and [Hyjal Summit guide](/en/guides/wow-forever-hyjal-summit-raid-guide).`,
      faq: [
        { q: "How many players do you need for Onyxia in WoW Forever?", a: "It is a 40-player raid, and everyone needs the Drakefire Amulet in the bags. A well-known streamer's group that tried on the first night with 20 players wiped." },
        { q: "What is different about Onyxia in WoW Forever?", a: "She has more health and hits harder, and in the air phase two Onyxian Lair Guards come from the entrance: they need two tanks and cast a Blast Nova you can walk out of." },
        { q: "Does the Drakefire Amulet have to be equipped?", a: "No. Blizzard says it is enough to have it in the bags, but every member of the raid needs one." },
        { q: "Where is Onyxia's Lair?", a: "In the Wyrmbog, in the south of Dustwallow Marsh, in Kalimdor. It resets every week: Wednesday at 05:00 CET in Europe, Tuesday at 07:00 PST in North America." },
      ],
    },
    it: {
      title: "Guida a Onyxia in WoW Forever: come entrare, le tre fasi, le nuove Lair Guard e il bottino",
      metaTitle: "Guida Onyxia WoW Forever: fasi, chiave e bottino",
      excerpt:
        "Come uccidere Onyxia in WoW Forever: la Drakefire Amulet per entrare, le tattiche delle tre fasi, le nuove Lair Guard e il bottino dell'incursione da 40.",
      imageAlt: "Screenshot di World of Warcraft: Forever di Onyxia's Lair: il drago nero addormentato in una caverna attraversata dalla lava",
      highlights: [
        { label: "Per entrare", text: "40 giocatori, ognuno con la Drakefire Amulet nelle borse", anchor: "entrare" },
        { label: "Cosa cambia", text: "due Lair Guard nella fase in volo, colpi più forti, più vita", anchor: "novita" },
        { label: "Fase in volo", text: "palle di fuoco, Deep Breath, draghetti e Lair Guard", anchor: "fase-2" },
        { label: "Bottino", text: "gettoni per l'elmo del set, la borsa e la Head of Onyxia", anchor: "bottino" },
      ],
      body: `**Onyxia's Lair** è l'incursione da 40 giocatori di World of Warcraft: Forever, a Dustwallow Marsh, aperta dal 9 dicembre 2026. Ogni giocatore deve avere la **Drakefire Amulet** nelle borse. Lo scontro ha le tre fasi classiche (a terra, in volo, a terra), ma Onyxia **colpisce più forte, ha più vita** e nella fase in volo chiama **due Onyxian Lair Guard**, che sono una novità.

Come leggere la guida: accesso e missioni vengono da [Blizzard](${RAIDS}); tattiche, percentuali e bottino dai video di [ZugWW](${ZUG}), [Bulwark](${BULWARK}) e [GuideMMO](${GMMO}). Noi non le abbiamo provate. I nomi restano in inglese, come nel gioco.

## Come si entra {#entrare}

L'ingresso è nel Wyrmbog, nel sud di **Dustwallow Marsh**. L'amuleto non va indossato, ma devono averlo **tutti**. Si ottiene con una lunga catena di missioni che finisce con General Drakkisath a Upper Blackrock Spire:

- **Alleanza**: si parte da "Dragonkin Menace", di Helendis Riverhorn nelle Burning Steppes.
- **Orda**: si parte da "Blood and Thunder", di Warlord Goretooth nelle Badlands.

Tutti i passaggi sono nella [news sulla Drakefire Amulet](/it/news/${OPEN_SLUG}). Portate **Greater Fire Protection Potion** e mettete Onyxia come focus, per vedere chi è il bersaglio delle palle di fuoco.

## Cosa cambia rispetto all'originale {#novita}

| Novità | Cosa comporta |
|---|---|
| Due Onyxian Lair Guard nella fase in volo | Altri due tank pronti vicino all'ingresso |
| Flame Breath colpisce molto più forte | Circa 7.000 danni su un tank, secondo ZugWW |
| Molta più vita | La prima fase dura di più: risparmiate mana |
| Crepe nel pavimento nell'ultima fase | Non stateci sopra |

Prima di lei ci sono quattro Onyxian Warder d'élite: uno alla volta, e chi è in mischia aspetta la prima Fire Nova.

## Fase 1: a terra (dal 100% al 65%) {#fase-1}

- Il **tank** entra dal centro e la porta contro la parete in fondo, girata verso il muro. Gli altri entrano lungo **un lato** e **nessuno la colpisce per primo**: se si gira durante il tragitto uccide mezzo gruppo.
- State **ai suoi fianchi**: davanti ci sono Flame Breath e Cleave, dietro la coda, che può lanciarvi tra le uova.
- Lasciate qualche secondo al tank prima di fare danni pieni. ZugWW mostra che Taunt funziona, Bulwark scrive di no: non fateci affidamento.

## Fase 2: in volo (dal 65% al 40%) {#fase-2}

- **Fireball** colpisce anche chi è vicino: state a circa 8 metri l'uno dall'altro e allontanatevi se guarda voi.
- **Deep Breath** colpisce tutta la linea verso cui è girata: mai davanti a lei o sotto la coda quando compare l'avviso.
- **Lair Guard**: ne arrivano due dall'ingresso. Un tank ciascuna, girate dall'altra parte e **lontane fra loro**. La loro **Blast Nova** ci mette circa 5 secondi: tutti fuori.
- **Draghetti**: raccoglieteli e usate i danni ad area, mentre chi attacca da lontano continua su Onyxia.
- Bulwark consiglia di rallentare verso il 42%, per ripulire guardie e draghetti prima che atterri.

## Fase 3: di nuovo a terra (dal 40% a zero) {#fase-3}

- Stessa posizione della fase 1, il prima possibile.
- **Bellowing Roar** spaventa tutti: se il tank scappa, lei si gira e soffia sul gruppo. Alternate **Fear Ward** e **Berserker Rage**, con un secondo Guerriero tank pronto. Il Tremor Totem da solo non basta.
- Dopo ogni ruggito le crepe nel pavimento esplodono. Continuate a uccidere i draghetti.

## Bottino e Head of Onyxia {#bottino}

Blizzard non ha pubblicato una lista del bottino. Nell'uccisione di Bulwark sono usciti **quattro gettoni per l'elmo del set**, il nuovo mantello da tank **Regent's Veil**, Shard of the Scale e la **Onyxia Hide Backpack** da 18 spazi. Ogni gettone vale per tre classi:

| Gettone | Classi |
|---|---|
| Corrupted Helm of the Warden | Druido, Cacciatore, Mago |
| Corrupted Helm of the Sentinel | Paladino, Ladro, Sacerdote |
| Corrupted Helm of the Harbinger | Guerriero, Sciamano, Stregone |

La **Head of Onyxia** avvia una missione che dà un anello, una collana o un monile, e regala alla capitale il Rallying Cry of the Dragonslayer: dal 9 dicembre arriva in [tutte e sei le capitali](/it/news/${DEC9_SLUG}).

Le altre incursioni: [guida a Barrow Deeps](/it/guides/wow-forever-barrow-deeps-raid-guide) e [guida a Hyjal Summit](/it/guides/wow-forever-hyjal-summit-raid-guide).`,
      faq: [
        { q: "In quanti si fa Onyxia in WoW Forever?", a: "È un'incursione da 40 giocatori e tutti devono avere la Drakefire Amulet nelle borse. Il gruppo di uno streamer noto che la prima sera ha provato in 20 non ce l'ha fatta." },
        { q: "Cosa cambia in Onyxia su WoW Forever?", a: "Ha più vita e colpisce più forte, e nella fase in volo arrivano dall'ingresso due Onyxian Lair Guard: servono due tank e la loro Blast Nova si evita allontanandosi." },
        { q: "La Drakefire Amulet va indossata?", a: "No. Blizzard dice che basta averla nelle borse, ma serve a ogni membro dell'incursione." },
        { q: "Dove si trova Onyxia's Lair?", a: "Nel Wyrmbog, nel sud di Dustwallow Marsh, a Kalimdor. Si azzera ogni settimana: mercoledì alle 05:00 in Europa, martedì alle 07:00 PST in Nord America." },
      ],
    },
    es: {
      title: "Guía de Onyxia en WoW Forever: cómo entrar, las tres fases, las nuevas Lair Guards y el botín",
      metaTitle: "Guía de Onyxia en WoW Forever: fases y botín",
      excerpt:
        "Cómo matar a Onyxia en WoW Forever: el amuleto Pirodraco para entrar, tácticas de las tres fases, las nuevas Lair Guards y el botín de la banda de 40.",
      imageAlt: "Captura de World of Warcraft: Forever de la Guarida de Onyxia: la dragona negra dormida en una caverna cruzada por la lava",
      highlights: [
        { label: "Para entrar", text: "40 jugadores, cada uno con el amuleto Pirodraco en las bolsas", anchor: "entrar" },
        { label: "Qué cambia", text: "dos Lair Guards en la fase aérea, golpes más fuertes, más salud", anchor: "novedades" },
        { label: "Fase aérea", text: "bolas de fuego, Deep Breath, crías y Lair Guards", anchor: "fase-2" },
        { label: "Botín", text: "fichas para el yelmo del conjunto, la bolsa y la Head of Onyxia", anchor: "botin" },
      ],
      body: `La **Guarida de Onyxia** (Onyxia's Lair) es la banda de 40 jugadores de World of Warcraft: Forever, en el Marjal Revolcafango, abierta desde el 9 de diciembre de 2026. Cada jugador debe llevar el **amuleto Pirodraco** (Drakefire Amulet) en las bolsas. El combate conserva las tres fases clásicas (suelo, aire, suelo), pero Onyxia **pega más fuerte, tiene más salud** y en la fase aérea llama a **dos Onyxian Lair Guards**, que son nuevas.

Cómo leer la guía: el acceso y las misiones vienen de [Blizzard](${RAIDS}); tácticas, porcentajes y botín, de los vídeos de [ZugWW](${ZUG}), [Bulwark](${BULWARK}) y [GuideMMO](${GMMO}). Nosotros no las hemos probado. Los nombres de hechizos y misiones van en inglés.

## Cómo se entra {#entrar}

La entrada está en el Wyrmbog, al sur del **Marjal Revolcafango**. No hay que llevar puesto el amuleto, pero deben tenerlo **todos**. Se consigue con una larga cadena de misiones que acaba con General Drakkisath en Upper Blackrock Spire:

- **Alianza**: empieza con "Dragonkin Menace", de Helendis Riverhorn en las Burning Steppes.
- **Horda**: empieza con "Blood and Thunder", de Warlord Goretooth en las Badlands.

Todos los pasos están en la [noticia sobre el amuleto Pirodraco](/es/news/${OPEN_SLUG}). Llevad **Greater Fire Protection Potions** y poned a Onyxia como foco, para ver a quién apuntan sus bolas de fuego.

## Qué cambia respecto al original {#novedades}

| Novedad | Qué implica |
|---|---|
| Dos Onyxian Lair Guards en la fase aérea | Dos tanques más listos cerca de la entrada |
| Flame Breath pega mucho más fuerte | Unos 7.000 de daño a un tanque, según ZugWW |
| Mucha más salud | La primera fase dura más: ahorrad maná |
| Grietas en el suelo en la última fase | No os quedéis encima |

Antes de ella hay cuatro Onyxian Warders de élite: de uno en uno, y los cuerpo a cuerpo esperan a la primera Fire Nova.

## Fase 1: en el suelo (del 100% al 65%) {#fase-1}

- El **tanque** entra por el centro y la lleva a la pared del fondo, mirando al muro. Los demás entran por **un lado** y **nadie le pega antes**: si se gira por el camino, mata a medio grupo.
- Quedaos **a sus costados**: delante están Flame Breath y Cleave; detrás, la cola, que puede lanzaros a los huevos.
- Dad unos segundos al tanque antes de hacer todo el daño. ZugWW muestra que Taunt funciona, Bulwark escribe que no: no contéis con ello.

## Fase 2: en el aire (del 65% al 40%) {#fase-2}

- **Fireball** golpea también a los cercanos: a unos 8 metros unos de otros, y alejaos si os mira.
- **Deep Breath** golpea toda la línea hacia la que mira: nunca delante de ella ni bajo la cola cuando salga el aviso.
- **Lair Guards**: llegan dos desde la entrada. Un tanque cada una, de espaldas a la banda y **separadas entre sí**. Su **Blast Nova** tarda unos 5 segundos: todos fuera.
- **Crías**: juntadlas y usad daño de área, mientras los de distancia siguen con Onyxia.
- Bulwark aconseja frenar hacia el 42%, para limpiar guardias y crías antes de que aterrice.

## Fase 3: otra vez en el suelo (del 40% a cero) {#fase-3}

- La misma posición que en la fase 1, cuanto antes.
- **Bellowing Roar** asusta a todos: si el tanque huye, ella se gira y sopla sobre la banda. Alternad **Fear Ward** y **Berserker Rage**, con un segundo Guerrero tanque preparado. El Tremor Totem solo no basta.
- Tras cada rugido estallan las grietas del suelo. Seguid matando crías.

## Botín y Head of Onyxia {#botin}

Blizzard no ha publicado una lista del botín. En la muerte que enseña Bulwark salieron **cuatro fichas para el yelmo del conjunto**, la nueva capa de tanque **Regent's Veil**, Shard of the Scale y la **Onyxia Hide Backpack** de 18 huecos. Cada ficha sirve a tres clases:

| Ficha | Clases |
|---|---|
| Corrupted Helm of the Warden | Druida, Cazador, Mago |
| Corrupted Helm of the Sentinel | Paladín, Pícaro, Sacerdote |
| Corrupted Helm of the Harbinger | Guerrero, Chamán, Brujo |

La **Head of Onyxia** inicia una misión que da un anillo, un collar o un abalorio, y da a la capital el Rallying Cry of the Dragonslayer: desde el 9 de diciembre llega a [las seis capitales](/es/news/${DEC9_SLUG}).

Las otras bandas: [guía de las Cavernas del Túmulo](/es/guides/wow-forever-barrow-deeps-raid-guide) y [guía de la Cima Hyjal](/es/guides/wow-forever-hyjal-summit-raid-guide).`,
      faq: [
        { q: "¿Cuántos jugadores hacen falta para Onyxia en WoW Forever?", a: "Es una banda de 40 jugadores y todos deben llevar el amuleto Pirodraco en las bolsas. El grupo de un streamer conocido que lo intentó la primera noche con 20 no lo consiguió." },
        { q: "¿Qué cambia de Onyxia en WoW Forever?", a: "Tiene más salud y pega más fuerte, y en la fase aérea llegan desde la entrada dos Onyxian Lair Guards: hacen falta dos tanques y su Blast Nova se evita alejándose." },
        { q: "¿Hay que llevar puesto el amuleto Pirodraco?", a: "No. Blizzard dice que basta con tenerlo en las bolsas, pero lo necesita cada miembro de la banda." },
        { q: "¿Dónde está la Guarida de Onyxia?", a: "En el Wyrmbog, al sur del Marjal Revolcafango, en Kalimdor. Se reinicia cada semana: miércoles a las 05:00 CET en Europa, martes a las 07:00 PST en Norteamérica." },
      ],
    },
  },
};
