import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Episodio 9 del WoW: Forever Podcast, "Get Ready for Raiding": video YouTube dHjbjHEVsCQ, topic del forum US 2437758
 * del 3/12/2026 alle 18:02 UTC; presentazione nell'articolo Blizzard WoW Weekly del 4/12 (24316574), che dà i nomi e i
 * ruoli: host Countdown To Classic, ospite il creator Joardee, Michael Nuthals (Lead Encounter Designer), Jay Hartman e
 * Rowan Ryder (Senior Game Designer).
 * Il contenuto viene dai sottotitoli automatici inglesi del video, letti il 5/12 (provider youtube-com di Firecrawl):
 * solo cose dette chiaramente dagli sviluppatori. Nomi di boss e del bastone leggendario storpiati dalla trascrizione
 * lasciati fuori (il nome del boss della Priestess è interno, lo dicono loro). Le frasi del conduttore (per esempio le
 * quattro incursioni entro l'estate) non sono usate come fonte.
 */
const VIDEO = "https://www.youtube.com/watch?v=dHjbjHEVsCQ";
const TOPIC = "https://us.forums.blizzard.com/en/wow/t/the-wow-forever-podcast-episode-9-get-ready-for-raiding-ft-joardee/2437758";
const WEEKLY = "https://worldofwarcraft.blizzard.com/en-us/news/24316574";

const item: NewsItem = {
  slug: "podcast-episode-9-raids-weekly-lockout-onyxia-40-legendary-healer-staff",
  date: "2026-12-03",
  source: "blizzard",
  topic: "news",
  url: VIDEO,
  image: media.newsPodcast9.src,
  imageAlt: media.newsPodcast9.alt,
  guides: ["wow-forever-zones-dungeons-raids", "wow-forever-level-60-endgame"],
  title: n(
    "WoW Forever podcast 9 on raids: weekly lockout for all three, Onyxia wants 40, a legendary staff for healers",
    "Podcast 9 di WoW Forever sulle incursioni: blocco settimanale per tutte, Onyxia in 40 e un bastone leggendario",
    "Pódcast 9 de WoW Forever sobre bandas: bloqueo semanal en las tres, Onyxia para 40 y un bastón legendario",
  ),
  metaTitle: n(
    "WoW Forever podcast 9: raid lockouts, Onyxia, legendary",
    "Podcast 9 WoW Forever: incursioni, Onyxia e leggendario",
    "Pódcast 9 WoW Forever: bandas, Onyxia y legendario",
  ),
  summary: n(
    "In episode 9 of the official WoW Forever podcast (3 December 2026) the encounter designers of the raids opening on 9 December confirmed that Barrow Deeps (10 players), Hyjal Summit (20) and Onyxia's Lair (40) all have a one-week lockout. Onyxia is tuned up and built for 40 players, raid bosses have no bleed or poison immunities at launch, the legendary staff is for healers and needs the whole guild, and the sealed door of Barrow Deeps will likely take more than a week to open.",
    "Nell'episodio 9 del podcast ufficiale di WoW Forever (3 dicembre 2026) i designer degli scontri delle incursioni che aprono il 9 dicembre hanno confermato che Barrow Deeps (10 giocatori), Hyjal Summit (20) e Onyxia's Lair (40) hanno tutte un blocco di una settimana. Onyxia è più forte e pensata per 40 giocatori, i boss non hanno immunità a sanguinamenti e veleni al lancio, il bastone leggendario è per i guaritori e serve tutta la gilda, e la porta sigillata di Barrow Deeps richiederà probabilmente più di una settimana.",
    "En el episodio 9 del pódcast oficial de WoW Forever (3 de diciembre de 2026) los diseñadores de encuentros de las bandas que abren el 9 de diciembre confirmaron que Barrow Deeps (10 jugadores), Hyjal Summit (20) y Onyxia's Lair (40) tienen todas un bloqueo de una semana. Onyxia es más dura y pensada para 40 jugadores, los jefes no tienen inmunidad a sangrados ni venenos en el lanzamiento, el bastón legendario es para sanadores y necesita a toda la hermandad, y la puerta sellada de Barrow Deeps probablemente tardará más de una semana.",
  ),
  description: n(
    "WoW Forever podcast 9: one-week lockout for all raids, Onyxia tuned for 40, no boss immunities, a legendary healer staff and the sealed Barrow Deeps door.",
    "Podcast 9 di WoW Forever: blocco settimanale per tutte le incursioni, Onyxia per 40, niente immunità dei boss, bastone leggendario e porta di Barrow Deeps.",
    "Pódcast 9 de WoW Forever: bloqueo semanal en todas las bandas, Onyxia para 40, sin inmunidades de jefes, bastón legendario y la puerta de Barrow Deeps.",
  ),
  highlights: {
    en: [
      { label: "Lockout", text: "one week for Barrow Deeps, Hyjal Summit and Onyxia's Lair", anchor: "lockouts" },
      { label: "Onyxia", text: "not one-to-one with 2004: tuned up, Deep Breath cleaned up, built for 40", anchor: "onyxia" },
      { label: "Bosses", text: "no bleed or poison immunities at launch; trash can have some", anchor: "immunities" },
      { label: "Sealed door", text: "more than a week to reach the last part of Barrow Deeps", anchor: "sealed-door" },
      { label: "Legendary", text: "a staff for healers, level 60, the whole guild has to help", anchor: "legendary" },
    ],
    it: [
      { label: "Blocco", text: "una settimana per Barrow Deeps, Hyjal Summit e Onyxia's Lair", anchor: "blocchi" },
      { label: "Onyxia", text: "non identica al 2004: più forte, Deep Breath ripulito, pensata per 40", anchor: "onyxia" },
      { label: "Boss", text: "niente immunità a sanguinamenti e veleni al lancio; i mob sì, in parte", anchor: "immunita" },
      { label: "Porta sigillata", text: "più di una settimana per l'ultima parte di Barrow Deeps", anchor: "porta-sigillata" },
      { label: "Leggendario", text: "un bastone per guaritori, livello 60, serve l'aiuto di tutta la gilda", anchor: "leggendario" },
    ],
    es: [
      { label: "Bloqueo", text: "una semana para Barrow Deeps, Hyjal Summit y Onyxia's Lair", anchor: "bloqueos" },
      { label: "Onyxia", text: "no idéntica a 2004: más dura, Deep Breath pulido, pensada para 40", anchor: "onyxia" },
      { label: "Jefes", text: "sin inmunidad a sangrados ni venenos en el lanzamiento; los bichos sí, en parte", anchor: "inmunidades" },
      { label: "Puerta sellada", text: "más de una semana para la última parte de Barrow Deeps", anchor: "puerta-sellada" },
      { label: "Legendario", text: "un bastón para sanadores, nivel 60, toda la hermandad tiene que ayudar", anchor: "legendario" },
    ],
  },
  body: n(
    `On Thursday 3 December 2026 Blizzard released [episode 9 of the WoW: Forever Podcast](${VIDEO}), "Get Ready for Raiding" ([forum topic](${TOPIC})). Host Countdown To Classic and content creator Joardee talk with Lead Encounter Designer Michael Nuthals and Senior Game Designers Jay Hartman and Rowan Ryder, as Blizzard's [WoW Weekly](${WEEKLY}) presents them, about the raids that open on **9 December**: Barrow Deeps for 10, Hyjal Summit for 20 and Onyxia's Lair for 40. Loot and itemization were left out on purpose: they are not the encounter team's job. This summary comes from the English automatic captions of the video and keeps only what the developers said clearly; for opening times and keys see our article on the [raids of 9 December](/en/news/raids-go-live-december-9-time-weekly-reset-drakefire-amulet).

## One-week lockout for all three raids {#lockouts}

Asked whether the 10-player raid resets every 3 or 4 days, as the small raids did in 2004, the designers answered no: **Barrow Deeps, Hyjal Summit and Onyxia's Lair all have a one-week lockout**.

## Onyxia: tougher, and built for 40 {#onyxia}

Onyxia's Lair is close to the original but **not one-to-one**. Onyxia has been **tuned up for Forever's player power**, some mechanics such as **Deep Breath** have been cleaned up, and there are small tweaks the team did not want to spoil. The designers were clear: **you will want 40 people**. They expect groups to bring fewer players only later, as they get stronger and know the fight, as happened in 2004.

## No bleed or poison immunities on raid bosses {#immunities}

Rogues and Feral Druids have met many bleed- and poison-immune enemies while levelling. At launch **raid bosses will not have these immunities**. Trash can have themed immunities, a fire elemental immune to fire for example, but the team calls it flavor: neither raid is built around one element, and nobody should have to change spec to get through the trash.

## Classes, roles and difficulty {#roles}

- **No boss requires a specific class**, but some familiar mechanics are much easier with the right one. In the 10-player raid you will need, for example, a **slow** for at least one boss, **decursing** and **poison removal**: tools that several classes share.
- **Tanks**: one or two for almost every fight. **Healers**: about four or five in the 20-player raid, two or three in the 10-player one. Some fights leave room for three tanks or just one; the team points to dual spec for these swaps.
- **Difficulty** rises along each raid: the first bosses are clearly easier than the last ones. The fights do not throw many mechanics at once, but **gear and preparation matter**, and bosses hit tanks hard: a tank in the wrong gear will be obvious. One encounter is tuned to be particularly hard for the groups that want it.
- There is **little avoidable damage** and no ground swirls, and the bosses do not have long role-play scenes. The team wants intentional movement, not constant dodging.

## The sealed door of Barrow Deeps {#sealed-door}

Blizzard's [video of 1 December](/en/news/first-raids-video-barrow-deeps-brooch-wardens-onyxia-unchanged) showed a door that needs the **Brooch of the Wardens** and reputation with the Watchers. The designers now say they expect it to take **more than a week** to open the last section, that players can speed it up with what they do (it is not a simple fixed date), and that **most of the raid** is open before then. They call the idea partly experimental: if it does not land, they may not do it again. Behind the door are likely the hardest fights of Barrow Deeps.

## The legendary staff is for healers {#legendary}

Blizzard confirmed that the legendary staff it has teased is **a healer item**. It needs **level 60** and a series of adventures, and the designers say it will take **the whole raid group and guild** to help the wielder build it. It is meant to be rare: not something everyone will carry.

## Three bosses previewed {#bosses}

- **Hyjal Summit**: a boss inspired by the Warcraft III Priestess of the Moon, with a darker, star-and-night take on her powers. It is a **big dispel check**: when and where you dispel matters. A visual effect that turned the rest of the raid to night was cut because it made mechanics hard to see; the mechanic itself stays. The final name was not given.
- **Barrow Deeps, a spider pair**: a big spider that hits the tank very hard and spits poison, and a small one that cannot be tanked, fixates on a player and, if it reaches them, wraps them in a cocoon lifted to the ceiling, where the raid has to break them out. Webs on the floor slow you down. One class ability, which the team did not name, makes you immune to the webbing.
- **Barrow Deeps, a furbolg shaman**: he has four kinds of totems (earth, fire, air and water) and drops two at random; the raid has to choose which to kill first. His Chain Lightning means you should not stack up.

## What they did not say {#not-said}

- **World bosses**: the team likes them and has plans, but **nothing to share and no date**.
- **More content** before the next big update: the roadmap shown at BlizzCon remains the plan, with the next raids and dungeons in a future update.
- **Tier sets and professions**: not covered.
- The episode ends with a short teaser of a **10-player raid** that has not been announced yet: see our article on the [pirate raid teaser](/en/news/pirate-raid-teaser-10-player-unannounced-podcast-9).`,
    `Giovedì 3 dicembre 2026 Blizzard ha pubblicato l'[episodio 9 del WoW: Forever Podcast](${VIDEO}), "Get Ready for Raiding" ([topic nel forum](${TOPIC})). Il conduttore Countdown To Classic e il creator Joardee parlano con il Lead Encounter Designer Michael Nuthals e i Senior Game Designer Jay Hartman e Rowan Ryder, come li presenta il [WoW Weekly](${WEEKLY}) di Blizzard, delle incursioni che aprono il **9 dicembre**: Barrow Deeps per 10, Hyjal Summit per 20 e Onyxia's Lair per 40. Bottino e statistiche degli oggetti sono rimasti fuori apposta: non sono compito della squadra degli scontri. Questo riassunto viene dai sottotitoli automatici inglesi del video e tiene solo le cose dette chiaramente dagli sviluppatori; per orari di apertura e chiavi c'è il nostro articolo sulle [incursioni del 9 dicembre](/it/news/raids-go-live-december-9-time-weekly-reset-drakefire-amulet).

## Blocco di una settimana per tutte e tre {#blocchi}

Alla domanda se l'incursione da 10 si resetti ogni 3 o 4 giorni, come le incursioni piccole del 2004, i designer hanno risposto di no: **Barrow Deeps, Hyjal Summit e Onyxia's Lair hanno tutte un blocco di una settimana**.

## Onyxia: più forte, e pensata per 40 {#onyxia}

Onyxia's Lair somiglia all'originale ma **non è identica**. Onyxia è stata **resa più forte per il livello di potere dei giocatori di Forever**, alcune meccaniche come **Deep Breath** sono state ripulite e ci sono piccoli ritocchi che la squadra non ha voluto anticipare. I designer sono stati chiari: **vorrete 40 persone**. Si aspettano che i gruppi portino meno giocatori solo più avanti, quando saranno più forti e conosceranno lo scontro, come nel 2004.

## Niente immunità a sanguinamenti e veleni sui boss {#immunita}

Ladri e Druidi Feral hanno incontrato molti nemici immuni a sanguinamenti e veleni durante il livellamento. Al lancio **i boss delle incursioni non avranno queste immunità**. I mob fra un boss e l'altro possono averne a tema, per esempio un elementale del fuoco immune al fuoco, ma per la squadra è solo colore: nessuna delle due incursioni è costruita attorno a un elemento, e nessuno dovrebbe cambiare specializzazione per passare.

## Classi, ruoli e difficoltà {#ruoli}

- **Nessun boss richiede una classe precisa**, ma alcune meccaniche note diventano molto più facili con quella giusta. Nell'incursione da 10 servirà per esempio un **rallentamento** per almeno un boss, chi **toglie le maledizioni** e chi **toglie i veleni**: strumenti che hanno più classi.
- **Tank**: uno o due per quasi tutti gli scontri. **Guaritori**: circa quattro o cinque nell'incursione da 20, due o tre in quella da 10. Alcuni scontri lasciano spazio a tre tank o a uno solo; per questi cambi la squadra indica la doppia specializzazione.
- La **difficoltà** sale lungo ogni incursione: i primi boss sono nettamente più facili degli ultimi. Gli scontri non lanciano molte meccaniche insieme, ma **equipaggiamento e preparazione contano**, e i boss picchiano forte sui tank: un tank con l'equipaggiamento sbagliato si nota subito. Uno scontro è pensato per essere particolarmente difficile, per i gruppi che lo cercano.
- C'è **poco danno da schivare** e niente cerchi a terra, e i boss non hanno lunghe scene recitate. La squadra vuole movimenti fatti per un motivo, non uno schivare continuo.

## La porta sigillata di Barrow Deeps {#porta-sigillata}

Il [video Blizzard del 1° dicembre](/it/news/first-raids-video-barrow-deeps-brooch-wardens-onyxia-unchanged) mostrava una porta per cui servono la **Brooch of the Wardens** e la reputazione con i Watchers. Ora i designer dicono di aspettarsi che servirà **più di una settimana** per aprire l'ultima sezione, che i giocatori possono accelerare con quello che fanno (non è una semplice data fissa) e che **la maggior parte dell'incursione** è aperta già prima. Definiscono l'idea in parte sperimentale: se non funziona, potrebbero non rifarla. Dietro la porta ci sono probabilmente gli scontri più difficili di Barrow Deeps.

## Il bastone leggendario è per i guaritori {#leggendario}

Blizzard ha confermato che il bastone leggendario che aveva anticipato è **un oggetto da guaritore**. Richiede il **livello 60** e una serie di avventure, e secondo i designer servirà **tutto il gruppo d'incursione e la gilda** per aiutare chi lo porterà a costruirlo. Deve restare raro: non sarà in mano a tutti.

## Tre boss in anteprima {#boss}

- **Hyjal Summit**: un boss ispirato alla Priestess of the Moon di Warcraft III, con una versione più oscura dei suoi poteri, fra stelle e notte. È una **grande prova di dissoluzione degli effetti**: conta quando e dove si dissolve. Un effetto visivo che portava la notte su tutto il resto dell'incursione è stato tolto perché rendeva le meccaniche difficili da vedere; la meccanica resta. Il nome definitivo non è stato detto.
- **Barrow Deeps, una coppia di ragni**: un ragno grosso che picchia fortissimo sul tank e sputa veleno, e uno piccolo che non si può tankare, si fissa su un giocatore e, se lo raggiunge, lo avvolge in un bozzolo sollevato fino al soffitto, da cui il gruppo deve liberarlo. Le ragnatele a terra rallentano. Un'abilità di classe, che la squadra non ha nominato, rende immuni alle ragnatele.
- **Barrow Deeps, uno sciamano furbolg**: ha quattro tipi di totem (terra, fuoco, aria e acqua) e ne pianta due a caso; il gruppo deve scegliere quale abbattere per primo. Con la sua Chain Lightning conviene non stare ammassati.

## Cosa non hanno detto {#non-detto}

- **World boss**: alla squadra piacciono e ci sono piani, ma **niente da annunciare e nessuna data**.
- **Altri contenuti** prima del prossimo grande aggiornamento: resta il piano mostrato alla BlizzCon, con le prossime incursioni e i prossimi dungeon in un aggiornamento futuro.
- **Set dei tier e professioni**: non trattati.
- L'episodio si chiude con un breve assaggio di un'**incursione da 10** non ancora annunciata: c'è il nostro articolo sul [teaser dell'incursione pirata](/it/news/pirate-raid-teaser-10-player-unannounced-podcast-9).`,
    `El jueves 3 de diciembre de 2026 Blizzard publicó el [episodio 9 del WoW: Forever Podcast](${VIDEO}), "Get Ready for Raiding" ([tema en el foro](${TOPIC})). El presentador Countdown To Classic y el creador Joardee hablan con el Lead Encounter Designer Michael Nuthals y los Senior Game Designer Jay Hartman y Rowan Ryder, como los presenta el [WoW Weekly](${WEEKLY}) de Blizzard, de las bandas que abren el **9 de diciembre**: Barrow Deeps para 10, Hyjal Summit para 20 y Onyxia's Lair para 40. El botín y las estadísticas de los objetos quedaron fuera a propósito: no son trabajo del equipo de encuentros. Este resumen sale de los subtítulos automáticos en inglés del vídeo y solo recoge lo que los desarrolladores dijeron con claridad; para horarios de apertura y llaves está nuestro artículo sobre las [bandas del 9 de diciembre](/es/news/raids-go-live-december-9-time-weekly-reset-drakefire-amulet).

## Bloqueo de una semana en las tres bandas {#bloqueos}

Ante la pregunta de si la banda de 10 se reinicia cada 3 o 4 días, como las bandas pequeñas de 2004, los diseñadores respondieron que no: **Barrow Deeps, Hyjal Summit y Onyxia's Lair tienen todas un bloqueo de una semana**.

## Onyxia: más dura, y pensada para 40 {#onyxia}

Onyxia's Lair se parece a la original pero **no es idéntica**. Onyxia se ha **reforzado para el nivel de poder de los jugadores de Forever**, algunas mecánicas como **Deep Breath** se han pulido y hay pequeños retoques que el equipo no quiso adelantar. Los diseñadores fueron claros: **querrás 40 personas**. Esperan que los grupos lleven menos jugadores solo más adelante, cuando sean más fuertes y conozcan el combate, como en 2004.

## Sin inmunidad a sangrados ni venenos en los jefes {#inmunidades}

Pícaros y Druidas Feral se han encontrado muchos enemigos inmunes a sangrados y venenos al subir de nivel. En el lanzamiento **los jefes de banda no tendrán esas inmunidades**. Los bichos entre jefes pueden tenerlas por temática, por ejemplo un elemental de fuego inmune al fuego, pero para el equipo es solo ambientación: ninguna de las dos bandas gira en torno a un elemento, y nadie debería cambiar de especialización para pasar.

## Clases, roles y dificultad {#roles}

- **Ningún jefe exige una clase concreta**, pero algunas mecánicas conocidas son mucho más fáciles con la adecuada. En la banda de 10 harán falta, por ejemplo, una **ralentización** para al menos un jefe, quien **quite maldiciones** y quien **quite venenos**: herramientas que comparten varias clases.
- **Tanques**: uno o dos en casi todos los combates. **Sanadores**: unos cuatro o cinco en la banda de 20, dos o tres en la de 10. Algunos combates dejan sitio para tres tanques o uno solo; para esos cambios el equipo señala la doble especialización.
- La **dificultad** sube a lo largo de cada banda: los primeros jefes son claramente más fáciles que los últimos. Los combates no lanzan muchas mecánicas a la vez, pero **el equipo y la preparación importan**, y los jefes pegan fuerte a los tanques: un tanque con el equipo equivocado se nota enseguida. Un encuentro está pensado para ser especialmente difícil, para los grupos que lo buscan.
- Hay **poco daño que esquivar** y nada de círculos en el suelo, y los jefes no tienen largas escenas de rol. El equipo quiere movimiento con sentido, no esquivar sin parar.

## La puerta sellada de Barrow Deeps {#puerta-sellada}

El [vídeo de Blizzard del 1 de diciembre](/es/news/first-raids-video-barrow-deeps-brooch-wardens-onyxia-unchanged) mostraba una puerta que exige el **Brooch of the Wardens** y reputación con los Watchers. Ahora los diseñadores dicen que esperan que haga falta **más de una semana** para abrir la última sección, que los jugadores pueden acelerarlo con lo que hacen (no es una simple fecha fija) y que **la mayor parte de la banda** está abierta antes. Llaman a la idea en parte experimental: si no funciona, puede que no la repitan. Tras la puerta están probablemente los combates más difíciles de Barrow Deeps.

## El bastón legendario es para sanadores {#legendario}

Blizzard confirmó que el bastón legendario que había adelantado es **un objeto de sanador**. Pide **nivel 60** y una serie de aventuras, y según los diseñadores hará falta **toda la banda y la hermandad** para ayudar a quien lo lleve a construirlo. Debe ser raro: no lo llevará todo el mundo.

## Tres jefes en avance {#jefes}

- **Hyjal Summit**: un jefe inspirado en la Priestess of the Moon de Warcraft III, con una versión más oscura de sus poderes, entre estrellas y noche. Es una **gran prueba de disipar**: importa cuándo y dónde se disipa. Un efecto visual que volvía de noche el resto de la banda se quitó porque hacía difícil ver las mecánicas; la mecánica se queda. El nombre definitivo no se dijo.
- **Barrow Deeps, una pareja de arañas**: una araña grande que pega muy fuerte al tanque y escupe veneno, y otra pequeña que no se puede tanquear, se fija en un jugador y, si lo alcanza, lo envuelve en un capullo que sube hasta el techo, de donde el grupo tiene que liberarlo. Las telarañas del suelo ralentizan. Una habilidad de clase, que el equipo no nombró, da inmunidad a las telarañas.
- **Barrow Deeps, un chamán furbolg**: tiene cuatro tipos de tótems (tierra, fuego, aire y agua) y coloca dos al azar; el grupo tiene que elegir cuál destruir primero. Con su Chain Lightning conviene no amontonarse.

## Lo que no dijeron {#no-dicho}

- **Jefes del mundo**: al equipo le gustan y hay planes, pero **nada que anunciar y ninguna fecha**.
- **Más contenido** antes de la próxima gran actualización: sigue el plan mostrado en la BlizzCon, con las próximas bandas y mazmorras en una actualización futura.
- **Conjuntos de tier y profesiones**: no se trataron.
- El episodio termina con un breve avance de una **banda de 10** que aún no se ha anunciado: está nuestro artículo sobre el [avance de la banda pirata](/es/news/pirate-raid-teaser-10-player-unannounced-podcast-9).`,
  ),
  faq: {
    en: [
      {
        q: "What is the raid lockout in WoW Forever?",
        a: "One week for all three raids that open on 9 December 2026: Barrow Deeps (10 players), Hyjal Summit (20) and Onyxia's Lair (40). The designers confirmed it in episode 9 of the official podcast.",
      },
      {
        q: "Is Onyxia the same as in 2004 in WoW Forever?",
        a: "Close but not identical. In the podcast of 3 December 2026 the designers said Onyxia is tuned up for Forever's player power, Deep Breath has been cleaned up, there are small changes, and you will want 40 players.",
      },
      {
        q: "Do WoW Forever raid bosses have bleed or poison immunities?",
        a: "Not at launch. The designers said raid bosses can be bled and poisoned; some trash may have themed immunities, but not enough to force anyone to change spec.",
      },
      {
        q: "Who is the WoW Forever legendary staff for?",
        a: "Healers. Blizzard confirmed in podcast 9 that the legendary staff is a healer item, needs level 60 and a long series of steps, and that the whole guild has to help to build it.",
      },
      {
        q: "How long does it take to open the sealed door in Barrow Deeps?",
        a: "The designers expect more than a week. The door needs the Brooch of the Wardens and reputation with the Watchers; players can speed it up, and most of the raid is open before it.",
      },
    ],
    it: [
      {
        q: "Quanto dura il blocco delle incursioni in WoW Forever?",
        a: "Una settimana per tutte e tre le incursioni che aprono il 9 dicembre 2026: Barrow Deeps (10 giocatori), Hyjal Summit (20) e Onyxia's Lair (40). L'hanno confermato i designer nell'episodio 9 del podcast ufficiale.",
      },
      {
        q: "Onyxia è uguale a quella del 2004 in WoW Forever?",
        a: "Simile ma non identica. Nel podcast del 3 dicembre 2026 i designer hanno detto che Onyxia è più forte per il livello di potere di Forever, Deep Breath è stato ripulito, ci sono piccoli ritocchi e serviranno 40 giocatori.",
      },
      {
        q: "I boss delle incursioni di WoW Forever sono immuni a sanguinamenti e veleni?",
        a: "Non al lancio. I designer hanno detto che i boss delle incursioni subiscono sanguinamenti e veleni; alcuni mob possono avere immunità a tema, ma non tanto da costringere a cambiare specializzazione.",
      },
      {
        q: "Per chi è il bastone leggendario di WoW Forever?",
        a: "Per i guaritori. Nel podcast 9 Blizzard ha confermato che il bastone leggendario è un oggetto da guaritore, richiede il livello 60 e una lunga serie di passi, e che serve l'aiuto di tutta la gilda per costruirlo.",
      },
      {
        q: "Quanto serve per aprire la porta sigillata di Barrow Deeps?",
        a: "I designer si aspettano più di una settimana. La porta richiede la Brooch of the Wardens e reputazione con i Watchers; i giocatori possono accelerare, e la maggior parte dell'incursione è aperta prima.",
      },
    ],
    es: [
      {
        q: "¿Cuánto dura el bloqueo de bandas en WoW Forever?",
        a: "Una semana en las tres bandas que abren el 9 de diciembre de 2026: Barrow Deeps (10 jugadores), Hyjal Summit (20) y Onyxia's Lair (40). Lo confirmaron los diseñadores en el episodio 9 del pódcast oficial.",
      },
      {
        q: "¿Onyxia es igual que en 2004 en WoW Forever?",
        a: "Parecida pero no idéntica. En el pódcast del 3 de diciembre de 2026 los diseñadores dijeron que Onyxia está reforzada para el poder de los jugadores de Forever, Deep Breath se ha pulido, hay pequeños cambios y harán falta 40 jugadores.",
      },
      {
        q: "¿Los jefes de banda de WoW Forever son inmunes a sangrados o venenos?",
        a: "No en el lanzamiento. Los diseñadores dijeron que los jefes de banda reciben sangrados y venenos; algunos bichos pueden tener inmunidades temáticas, pero no tanto como para obligar a cambiar de especialización.",
      },
      {
        q: "¿Para quién es el bastón legendario de WoW Forever?",
        a: "Para los sanadores. En el pódcast 9 Blizzard confirmó que el bastón legendario es un objeto de sanador, pide nivel 60 y una larga serie de pasos, y que toda la hermandad tiene que ayudar a construirlo.",
      },
      {
        q: "¿Cuánto se tarda en abrir la puerta sellada de Barrow Deeps?",
        a: "Los diseñadores esperan más de una semana. La puerta exige el Brooch of the Wardens y reputación con los Watchers; los jugadores pueden acelerarlo, y la mayor parte de la banda está abierta antes.",
      },
    ],
  },
};

export default item;
