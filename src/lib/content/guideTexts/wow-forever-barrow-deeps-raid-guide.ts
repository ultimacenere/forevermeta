import type { GuideEntry } from "../guides";

/**
 * Guida all'incursione Barrow Deeps (11/12/2026). Fonti lette il 10 e l'11/12:
 * - ufficiali: articolo Blizzard 24320506 (dimensioni, ingressi, otto boss, Brooch of the Wardens) e post di Kaivax del
 *   10/12 sui ritocchi (topic US 2446356);
 * - strategie: i video di Skook (dopo i ritocchi), Kesslive, Wipe at 1% e Ctrl Alt Flex, ascoltati per intero.
 * Le strategie non sono state provate da noi: il testo lo dice. Degli ultimi tre boss all'11/12 nessuno ha ancora dato
 * notizie certe: si danno solo i nomi.
 */
const RAIDS = "https://news.blizzard.com/en-us/article/24320506/world-of-warcraft-forever-raids-now-live";
const NERFS = "https://us.forums.blizzard.com/en/wow/t/wow-forever-raid-adjustments-december-10/2446356";
const SKOOK = "https://www.youtube.com/watch?v=rjgiGq1GTy8";
const KESS = "https://www.youtube.com/watch?v=h7NFumzqjhs";
const WIPE = "https://www.youtube.com/watch?v=LdZ4rPidoT0";
const FLEX = "https://www.youtube.com/watch?v=Rxwn_khWclA";
const NERF_SLUG = "raid-nerfs-barrow-deeps-hyjal-summit-hotfixes-december-10";
const LIVE_SLUG = "raids-live-hyjal-summit-world-first-vexillum-watchers-reputation";

export const guide: GuideEntry = {
  slug: "wow-forever-barrow-deeps-raid-guide",
  category: "world",
  published: "2026-12-11",
  updated: "2026-12-11",
  cover: { word: "Barrow Deeps", tone: "sky" },
  sources: [
    { label: "World of Warcraft: Forever Raids Now Live! (Blizzard News, 9 December 2026)", url: RAIDS },
    { label: "WoW Forever Raid Adjustments, December 10 (Blizzard forums)", url: NERFS },
    { label: "Barrow Deeps guide after the changes (Skook, YouTube)", url: SKOOK },
    { label: "Barrow Deeps guide (Kesslive, YouTube)", url: KESS },
    { label: "Barrow Deeps guide (Wipe at 1%, YouTube)", url: WIPE },
    { label: "Barrow Deeps guide (Ctrl Alt Flex, YouTube)", url: FLEX },
  ],
  text: {
    en: {
      title: "Barrow Deeps raid guide for WoW Forever: entrances, boss order and tactics for the 10-player raid",
      metaTitle: "Barrow Deeps Raid Guide: WoW Forever Boss Tactics",
      excerpt:
        "Barrow Deeps guide for WoW Forever: where to enter, the best boss order, tactics for the five open bosses and how to unlock the last three.",
      imageAlt: "World of Warcraft: Forever screenshot of the Barrow Deeps raid: a dark blue cave with snow and a glowing pool",
      highlights: [
        { label: "Entrances", text: "three: Winterspring, Mount Hyjal and Blackmaw Hold", anchor: "entrances" },
        { label: "Boss order", text: "Chillhowl, Amethrax, Elder Tangleclaw, Khalith, Well of Sorrow", anchor: "order" },
        { label: "Hardest fight", text: "Well of Sorrow: four minutes, three puddles, one tank", anchor: "well-of-sorrow" },
        { label: "Locked door", text: "five shards plus Watchers reputation open the last three bosses", anchor: "locked-door" },
      ],
      body: `The **Barrow Deeps** is the 10-player raid of World of Warcraft: Forever: **eight bosses, level 60, no attunement**, open since 9 December 2026. Go in from **Winterspring**, kill **Chillhowl** first and keep the **Well of Sorrow** for last. Those five bosses are open to everyone; the last three are behind a door that needs a quest and reputation with the Watchers.

How to read this guide: sizes, entrances and health changes come from [Blizzard](${RAIDS}). The tactics come from players who killed the bosses, in the videos by [Skook](${SKOOK}) (recorded after the 10 December changes), [Kesslive](${KESS}), [Wipe at 1%](${WIPE}) and [Ctrl Alt Flex](${FLEX}). We have not tested them ourselves.

## Entrances and reset {#entrances}

| Entrance | Where it leads |
|---|---|
| **Winterspring**, south of Lake Kel'Theril | Close to Chillhowl: the one to use |
| **Mount Hyjal**, in the Tainted Foothills | Close to the Well of Sorrow, the hardest of the five |
| **Blackmaw Hold**, after its last boss | Inside the dungeon, handy if you are already there |

The raid resets every week: **Wednesday at 05:00 CET** in Europe, Tuesday at 07:00 PST in North America.

## Boss order and group {#order}

The five bosses can be killed in any order. This one goes from easy to hard:

| Boss | Tanks | What wipes the group |
|---|---|---|
| Chillhowl | 2 | Staying close during Furious Smash |
| Amethrax | 2 | Being in front of the boss, a full room |
| Elder Tangleclaw | 1 | Ignoring the totems |
| Khalith and Arrax | 1 | Letting Khalith reach her target |
| Well of Sorrow | 1 | Wasting puddles, the four-minute limit |

Bring two tanks (the second deals damage when only one is needed), slows, dispels for poison, and **frost and nature resistance potions**. Since 10 December everything in the raid hits 25% softer in melee: the numbers are in our [article on the raid changes](/en/news/${NERF_SLUG}).

## Chillhowl {#chillhowl}

- **Spread out** by 5 yards: Stalagmite Upheaval hits people who stand together.
- **Bitter Cold** stacks on the tank and never fades: swap with a taunt at about 10 stacks and save defensive cooldowns for after that.
- **Frigid Squall** pulls everyone in with a Blizzard: run out at once and be 20 yards away before **Furious Smash**.
- He leaves ice on the ground: move him a little after each Squall, and sidestep the snowball if it targets you.

## Amethrax {#amethrax}

- Tank **with the back against the wall**, everyone else behind the boss.
- **Crystal Breaker** hits three times in front and knocks the tank away: taunt after each.
- Walk away from the big crystal, always moving the boss the same way around the room.
- Keep healing ready for the two **Geode Pulses**, and kill it before crystals fill the room.

## Elder Tangleclaw {#elder-tangleclaw}

- Ranged spread 5 to 8 yards for **Chain Lightning**.
- Two totems at a time; area damage does not work on them. Kill **Fire, then Wind, then Water, then Earth**.
- The Water totem puts players in a bubble: free the healers first. Killing the totem does not break the bubble.
- **At 30% all four totems arrive together**: this is when to use every cooldown.

## Khalith the Dreadspinner and Broodweaver Arrax {#khalith}

- The tank holds **Arrax**. **Khalith** chases one player for about 20 seconds: **keep her slowed** at all times and run.
- **Ruinous Blight** is nature damage plus poison on the raid: dispel it, nature resistance potions help.
- **Dreadful Pierce** on the tank comes about every 15 seconds: one defensive for each.
- Bring both down together and free anyone caught in a cocoon.

## Well of Sorrow {#well-of-sorrow}

- **Four-minute limit**, one tank. Early kills took about 3:50; since 10 December it has 20% less health.
- Three players get **Power Overwhelming**: more speed and free spells, but the damage around them grows. Stand 8 yards from others.
- Three **Corrupted Tears** leave a green puddle that removes the stacks. **Do not overlap the puddles**: they are the resource of the fight.
- **Hydraulic Press** hits the tank, **Merciless Flood** the raid: frost resistance potions help. Always leave someone in melee.
- **Below 30%** stop clearing stacks and put everything into the boss.

## The locked door and the last three bosses {#locked-door}

Each of the five bosses drops a Corrupted Shard. Together they form the **Corrupted Gemstone**, which starts the quest "Secret of the Barrow Deeps". With enough **Watchers reputation** it leads to the **Brooch of the Wardens** and to **Vord'anaar Prison**, where three bosses wait: **Ravus and Darlissa**, **Del'lynar Songwood** and **Sonya Darkhallow**.

Blizzard has not said how much reputation is needed. Kesslive ends the first week about 400 points short even with careful play, and the developers expected it to take more than a week. So kill the normal enemies too: they give reputation, as we explain in [our article on the opening](/en/news/${LIVE_SLUG}). As of 11 December we have not found a reliable report of anyone past that door, so there are no tactics here yet.

Next: the [Hyjal Summit guide](/en/guides/wow-forever-hyjal-summit-raid-guide) and the [Onyxia's Lair guide](/en/guides/wow-forever-onyxia-lair-guide).`,
      faq: [
        { q: "How many players do you need for the Barrow Deeps?", a: "Ten. The Barrow Deeps is the 10-player raid of WoW Forever, for level 60 characters, with eight bosses and a weekly reset." },
        { q: "Where is the entrance to the Barrow Deeps?", a: "There are three: in Winterspring south of Lake Kel'Theril, in the Tainted Foothills of Mount Hyjal, and at the end of the Blackmaw Hold dungeon. Players recommend Winterspring because it is close to the easiest boss, Chillhowl." },
        { q: "Is there an attunement for the Barrow Deeps?", a: "No, not to enter. Only the last three bosses are locked: you need the Brooch of the Wardens, from a quest chain that asks for a shard from each of the first five bosses and reputation with the Watchers." },
        { q: "Which Barrow Deeps boss should you kill first?", a: "Chillhowl, close to the Winterspring entrance. A common order is Chillhowl, Amethrax, Elder Tangleclaw, Khalith the Dreadspinner and, last, the Well of Sorrow." },
      ],
    },
    it: {
      title: "Guida a Barrow Deeps in WoW Forever: ingressi, ordine dei boss e tattiche dell'incursione da 10",
      metaTitle: "Guida Barrow Deeps WoW Forever: boss e tattiche",
      excerpt:
        "Guida a Barrow Deeps di WoW Forever: da dove entrare, in che ordine uccidere i boss, le tattiche dei primi cinque e come sbloccare gli ultimi tre.",
      imageAlt: "Screenshot di World of Warcraft: Forever dell'incursione Barrow Deeps: una grotta blu scuro con neve e una pozza luminosa",
      highlights: [
        { label: "Ingressi", text: "tre: Winterspring, Mount Hyjal e Blackmaw Hold", anchor: "ingressi" },
        { label: "Ordine dei boss", text: "Chillhowl, Amethrax, Elder Tangleclaw, Khalith, Well of Sorrow", anchor: "ordine" },
        { label: "Lo scontro più duro", text: "Well of Sorrow: quattro minuti, tre pozze, un tank", anchor: "well-of-sorrow" },
        { label: "Porta chiusa", text: "cinque frammenti e la reputazione coi Watchers aprono gli ultimi tre boss", anchor: "porta-chiusa" },
      ],
      body: `**Barrow Deeps** è l'incursione da 10 giocatori di World of Warcraft: Forever: **otto boss, livello 60, nessuna chiave per entrare**, aperta dal 9 dicembre 2026. Conviene entrare da **Winterspring**, uccidere per primo **Chillhowl** e lasciare il **Well of Sorrow** per ultimo. Questi cinque boss sono aperti a tutti; gli ultimi tre stanno dietro una porta che chiede una missione e la reputazione con i Watchers.

Come leggere la guida: numeri, ingressi e modifiche alla vita vengono da [Blizzard](${RAIDS}). Le tattiche vengono da chi ha ucciso i boss, nei video di [Skook](${SKOOK}) (registrato dopo le modifiche del 10 dicembre), [Kesslive](${KESS}), [Wipe at 1%](${WIPE}) e [Ctrl Alt Flex](${FLEX}). Noi non le abbiamo provate. I nomi restano in inglese, come nel gioco.

## Ingressi e reset {#ingressi}

| Ingresso | Dove porta |
|---|---|
| **Winterspring**, a sud del Lake Kel'Theril | Vicino a Chillhowl: è quello da usare |
| **Mount Hyjal**, nelle Tainted Foothills | Vicino al Well of Sorrow, il più difficile dei cinque |
| **Blackmaw Hold**, dopo l'ultimo boss | Dentro il dungeon, comodo se ci sei già |

L'incursione si azzera ogni settimana: in Europa il **mercoledì alle 05:00** (ora italiana), in Nord America il martedì alle 07:00 PST.

## Ordine dei boss e gruppo {#ordine}

I cinque boss si possono uccidere nell'ordine che si vuole. Questo va dal facile al difficile:

| Boss | Tank | Cosa fa morire il gruppo |
|---|---|---|
| Chillhowl | 2 | Restare vicini durante Furious Smash |
| Amethrax | 2 | Stare davanti al boss, stanza piena di cristalli |
| Elder Tangleclaw | 1 | Ignorare i totem |
| Khalith e Arrax | 1 | Lasciare che Khalith raggiunga il bersaglio |
| Well of Sorrow | 1 | Sprecare le pozze, il limite di quattro minuti |

Servono due tank (il secondo fa danni quando ne basta uno), rallentamenti, chi toglie i veleni e **pozioni di resistenza al gelo e alla natura**. Dal 10 dicembre tutti i nemici fanno il 25% di danni in mischia in meno: le cifre sono nella [news sulle modifiche alle incursioni](/it/news/${NERF_SLUG}).

## Chillhowl {#chillhowl}

- **State larghi**, a 5 metri l'uno dall'altro: Stalagmite Upheaval punisce chi è vicino.
- **Bitter Cold** si accumula sul tank e non sparisce: cambio con Taunt verso i 10 accumuli, e le difese migliori si tengono per dopo.
- **Frigid Squall** tira tutti verso il boss con un Blizzard: scappate subito, a 20 metri prima di **Furious Smash**.
- Lascia ghiaccio a terra: spostatelo un po' dopo ogni Squall, e chi è bersaglio della palla di neve si sposti di lato.

## Amethrax {#amethrax}

- Il tank sta **con la schiena al muro**, tutti gli altri dietro al boss.
- **Crystal Breaker** colpisce tre volte davanti e respinge il tank: un cambio con Taunt dopo ognuna.
- Allontanatevi dal cristallo grande, spostando il boss sempre nello stesso verso.
- Cure pronte per i due **Geode Pulse**, e va ucciso prima che i cristalli riempiano la stanza.

## Elder Tangleclaw {#elder-tangleclaw}

- Chi attacca da lontano sta a 5-8 metri dagli altri per **Chain Lightning**.
- Due totem alla volta, che non subiscono danni ad area. Ordine: **Fire, poi Wind, poi Water, poi Earth**.
- Il totem dell'acqua chiude i giocatori in una bolla: liberate prima i curatori. Uccidere il totem non rompe la bolla.
- **Al 30% arrivano tutti e quattro i totem insieme**: è il momento di usare tutto.

## Khalith the Dreadspinner e Broodweaver Arrax {#khalith}

- Il tank tiene **Arrax**. **Khalith** insegue un giocatore per circa 20 secondi: **va sempre rallentata**, e chi è inseguito corre.
- **Ruinous Blight** fa danni da natura e avvelena tutti: si cura il veleno, le pozioni di resistenza alla natura aiutano.
- **Dreadful Pierce** arriva sul tank ogni 15 secondi circa: una difesa per ognuno.
- Portateli giù insieme e liberate chi finisce nel bozzolo.

## Well of Sorrow {#well-of-sorrow}

- **Quattro minuti di tempo**, un solo tank. Le prime uccisioni ne hanno richiesti circa 3:50; dal 10 dicembre ha il 20% di vita in meno.
- Tre giocatori ricevono **Power Overwhelming**: più velocità e abilità gratis, ma i danni intorno a loro crescono. Stiano a 8 metri dagli altri.
- Tre **Corrupted Tears** lasciano una pozza verde che toglie gli accumuli. **Non sovrapponete le pozze**: sono la risorsa dello scontro.
- **Hydraulic Press** colpisce il tank, **Merciless Flood** tutti: aiutano le pozioni di resistenza al gelo. Qualcuno deve sempre stare in mischia.
- **Sotto il 30%** smettete di pulire gli accumuli e colpite solo il boss.

## La porta chiusa e gli ultimi tre boss {#porta-chiusa}

Ognuno dei cinque boss lascia un Corrupted Shard. Insieme formano la **Corrupted Gemstone**, che avvia la missione "Secret of the Barrow Deeps". Con abbastanza **reputazione con i Watchers** si arriva alla **Brooch of the Wardens** e alla **Vord'anaar Prison**, dove aspettano tre boss: **Ravus e Darlissa**, **Del'lynar Songwood** e **Sonya Darkhallow**.

Blizzard non ha detto quanta reputazione serve. Kesslive chiude la prima settimana con circa 400 punti in meno del necessario anche giocando con attenzione, e gli sviluppatori si aspettavano più di una settimana. Quindi uccidete anche i nemici normali, che danno reputazione: lo spieghiamo nella [news sull'apertura](/it/news/${LIVE_SLUG}). All'11 dicembre non abbiamo trovato notizie sicure di qualcuno oltre quella porta, quindi qui non ci sono ancora tattiche.

Le altre incursioni: [guida a Hyjal Summit](/it/guides/wow-forever-hyjal-summit-raid-guide) e [guida a Onyxia's Lair](/it/guides/wow-forever-onyxia-lair-guide).`,
      faq: [
        { q: "In quanti si fa Barrow Deeps?", a: "In dieci. Barrow Deeps è l'incursione da 10 giocatori di WoW Forever, per personaggi di livello 60, con otto boss e reset settimanale." },
        { q: "Dov'è l'ingresso di Barrow Deeps?", a: "Ce ne sono tre: a Winterspring, a sud del Lake Kel'Theril; nelle Tainted Foothills di Mount Hyjal; alla fine del dungeon Blackmaw Hold. I giocatori consigliano Winterspring, perché è vicino al boss più facile, Chillhowl." },
        { q: "Serve una chiave per entrare a Barrow Deeps?", a: "No. Solo gli ultimi tre boss sono chiusi: serve la Brooch of the Wardens, da una catena di missioni che chiede un frammento da ognuno dei primi cinque boss e la reputazione con i Watchers." },
        { q: "Quale boss di Barrow Deeps uccidere per primo?", a: "Chillhowl, vicino all'ingresso di Winterspring. Un ordine comune è Chillhowl, Amethrax, Elder Tangleclaw, Khalith the Dreadspinner e per ultimo il Well of Sorrow." },
      ],
    },
    es: {
      title: "Guía de las Cavernas del Túmulo (Barrow Deeps) en WoW Forever: entradas, orden de los jefes y tácticas",
      metaTitle: "Cavernas del Túmulo en WoW Forever: guía de jefes",
      excerpt:
        "Guía de las Cavernas del Túmulo (Barrow Deeps) en WoW Forever: entradas, orden de los jefes, tácticas y cómo abrir los tres últimos.",
      imageAlt: "Captura de World of Warcraft: Forever de la banda Cavernas del Túmulo: una cueva azul oscura con nieve y un estanque luminoso",
      highlights: [
        { label: "Entradas", text: "tres: Cuna del Invierno, Monte Hyjal y Bastión Faucenegra", anchor: "entradas" },
        { label: "Orden de los jefes", text: "Chillhowl, Amethrax, Elder Tangleclaw, Khalith, Well of Sorrow", anchor: "orden" },
        { label: "El combate más duro", text: "Well of Sorrow: cuatro minutos, tres charcos, un tanque", anchor: "well-of-sorrow" },
        { label: "Puerta cerrada", text: "cinco fragmentos y reputación con los Watchers abren los tres últimos jefes", anchor: "puerta-cerrada" },
      ],
      body: `Las **Cavernas del Túmulo** (Barrow Deeps) son la banda de 10 jugadores de World of Warcraft: Forever: **ocho jefes, nivel 60, sin requisito de acceso**, abierta desde el 9 de diciembre de 2026. Lo mejor es entrar por **Cuna del Invierno**, matar primero a **Chillhowl** y dejar el **Well of Sorrow** para el final. Esos cinco jefes están abiertos a todos; los tres últimos están tras una puerta que pide una misión y reputación con los Watchers.

Cómo leer la guía: tamaños, entradas y cambios de salud vienen de [Blizzard](${RAIDS}). Las tácticas son de quienes han matado a los jefes, en los vídeos de [Skook](${SKOOK}) (grabado tras los cambios del 10 de diciembre), [Kesslive](${KESS}), [Wipe at 1%](${WIPE}) y [Ctrl Alt Flex](${FLEX}). Nosotros no las hemos probado. Los nombres de jefes y hechizos van en inglés.

## Entradas y reinicio {#entradas}

| Entrada | Adónde lleva |
|---|---|
| **Cuna del Invierno**, al sur del Lago Kel'Theril | Cerca de Chillhowl: la que conviene usar |
| **Monte Hyjal**, en las Tainted Foothills | Cerca del Well of Sorrow, el más difícil de los cinco |
| **Bastión Faucenegra**, tras su último jefe | Dentro de la mazmorra, útil si ya estás allí |

La banda se reinicia cada semana: en Europa el **miércoles a las 05:00 CET**, en Norteamérica el martes a las 07:00 PST.

## Orden de los jefes y grupo {#orden}

Los cinco jefes se pueden matar en cualquier orden. Este va de fácil a difícil:

| Jefe | Tanques | Qué mata al grupo |
|---|---|---|
| Chillhowl | 2 | Quedarse cerca durante Furious Smash |
| Amethrax | 2 | Estar delante del jefe, la sala llena de cristales |
| Elder Tangleclaw | 1 | Ignorar los tótems |
| Khalith y Arrax | 1 | Dejar que Khalith alcance a su objetivo |
| Well of Sorrow | 1 | Malgastar los charcos, el límite de cuatro minutos |

Lleva dos tanques (el segundo hace daño cuando basta con uno), ralentizaciones, alguien que quite venenos y **pociones de resistencia a la Escarcha y a la Naturaleza**. Desde el 10 de diciembre todos los enemigos hacen un 25% menos de daño cuerpo a cuerpo: las cifras están en la [noticia sobre los cambios](/es/news/${NERF_SLUG}).

## Chillhowl {#chillhowl}

- **Separaos** 5 metros: Stalagmite Upheaval castiga a quien está junto a otro.
- **Bitter Cold** se acumula en el tanque y no desaparece: cambiad con Taunt hacia las 10 acumulaciones y guardad las defensas para después.
- **Frigid Squall** atrae a todos con un Blizzard: salid enseguida y estad a 20 metros antes de **Furious Smash**.
- Deja hielo en el suelo: movedlo un poco tras cada Squall; si la bola de nieve va a por ti, apártate.

## Amethrax {#amethrax}

- El tanque, **de espaldas a la pared**; los demás, detrás del jefe.
- **Crystal Breaker** golpea tres veces al frente y empuja al tanque: cambio con Taunt tras cada una.
- Alejaos del cristal grande, moviendo al jefe siempre en el mismo sentido.
- Sanación lista para los dos **Geode Pulse**, y matadlo antes de que los cristales llenen la sala.

## Elder Tangleclaw {#elder-tangleclaw}

- Los atacantes a distancia, separados de 5 a 8 metros por **Chain Lightning**.
- Dos tótems a la vez, inmunes al daño de área. Orden: **Fire, luego Wind, luego Water, luego Earth**.
- El tótem de agua encierra a jugadores en una burbuja: liberad antes a los sanadores. Matar el tótem no rompe la burbuja.
- **Al 30% llegan los cuatro tótems a la vez**: es el momento de usarlo todo.

## Khalith the Dreadspinner y Broodweaver Arrax {#khalith}

- El tanque aguanta a **Arrax**. **Khalith** persigue a un jugador unos 20 segundos: **ralentizadla siempre** y que el perseguido corra.
- **Ruinous Blight** hace daño de Naturaleza y envenena a todos: quitad el veneno; ayudan las pociones de resistencia a la Naturaleza.
- **Dreadful Pierce** cae sobre el tanque cada 15 segundos más o menos: una defensa para cada uno.
- Bajadlos a la vez y liberad a quien acabe en un capullo.

## Well of Sorrow {#well-of-sorrow}

- **Cuatro minutos de límite**, un solo tanque. Las primeras muertes costaron unos 3:50; desde el 10 de diciembre tiene un 20% menos de salud.
- Tres jugadores reciben **Power Overwhelming**: más velocidad y hechizos gratis, pero el daño a su alrededor crece. Que estén a 8 metros del resto.
- Tres **Corrupted Tears** dejan un charco verde que quita las acumulaciones. **No juntéis los charcos**: son el recurso del combate.
- **Hydraulic Press** golpea al tanque, **Merciless Flood** a todos: ayudan las pociones de resistencia a la Escarcha. Siempre debe haber alguien cuerpo a cuerpo.
- **Por debajo del 30%** dejad de limpiar acumulaciones y pegad solo al jefe.

## La puerta cerrada y los tres últimos jefes {#puerta-cerrada}

Cada uno de los cinco jefes suelta un Corrupted Shard. Juntos forman la **Corrupted Gemstone**, que inicia la misión "Secret of the Barrow Deeps". Con suficiente **reputación con los Watchers** se llega al **Brooch of the Wardens** y a **Vord'anaar Prison**, donde esperan tres jefes: **Ravus y Darlissa**, **Del'lynar Songwood** y **Sonya Darkhallow**.

Blizzard no ha dicho cuánta reputación hace falta. Kesslive termina la primera semana a unos 400 puntos incluso jugando con cuidado, y los desarrolladores esperaban más de una semana. Así que matad también a los enemigos normales, que dan reputación: lo contamos en la [noticia de la apertura](/es/news/${LIVE_SLUG}). A 11 de diciembre no hemos encontrado noticias fiables de nadie al otro lado de esa puerta, así que aquí aún no hay tácticas.

Las otras bandas: [guía de la Cima Hyjal](/es/guides/wow-forever-hyjal-summit-raid-guide) y [guía de la Guarida de Onyxia](/es/guides/wow-forever-onyxia-lair-guide).`,
      faq: [
        { q: "¿Cuántos jugadores hacen falta para las Cavernas del Túmulo?", a: "Diez. Las Cavernas del Túmulo son la banda de 10 jugadores de WoW Forever, para personajes de nivel 60, con ocho jefes y reinicio semanal." },
        { q: "¿Dónde está la entrada de las Cavernas del Túmulo?", a: "Hay tres: en Cuna del Invierno, al sur del Lago Kel'Theril; en las Tainted Foothills del Monte Hyjal; y al final de la mazmorra Bastión Faucenegra. Los jugadores recomiendan Cuna del Invierno, cerca del jefe más fácil, Chillhowl." },
        { q: "¿Hace falta algún requisito para entrar en las Cavernas del Túmulo?", a: "No. Solo están cerrados los tres últimos jefes: hace falta el Brooch of the Wardens, de una cadena de misiones que pide un fragmento de cada uno de los cinco primeros jefes y reputación con los Watchers." },
        { q: "¿Qué jefe de las Cavernas del Túmulo conviene matar primero?", a: "Chillhowl, cerca de la entrada de Cuna del Invierno. Un orden habitual es Chillhowl, Amethrax, Elder Tangleclaw, Khalith the Dreadspinner y, al final, el Well of Sorrow." },
      ],
    },
  },
};
