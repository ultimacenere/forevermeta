import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Video ufficiale "Dungeon Dynamics | World of Warcraft: Forever" (canale YouTube World of Warcraft), caricato l'8/12/2026
 * alle 11:10 PST (19:10 UTC, 20:10 in Italia), durata 5:59. Letto il 9/12 dalla trascrizione e dai capitoli della
 * descrizione (Intro, Dungeon Party Makeup, Dungeon Rewards, Group Finder Tool, Getting to Dungeons, Dungeon Quests,
 * Trash & Survival Tips, Bosses, Loot). Segnalato da Wowhead 384145 (Squishei, 8/12), che riporta anche le richieste
 * dei giocatori sul Need che renda l'oggetto Soulbound: opinione della community, non una promessa di Blizzard.
 * Il video non annuncia regole nuove: spiega il funzionamento e dà la definizione di Need e Greed di Blizzard.
 */
const VIDEO = "https://www.youtube.com/watch?v=pgyvNJhMLNw";
const WOWHEAD =
  "https://www.wowhead.com/forever/news/blizzard-posts-dungeon-dynamics-video-making-a-party-survival-tips-and-loot-384145";
const BOSS_LOOT_SLUG = "hotfixes-december-7-class-tuning-live-boss-loot-hidden-talents";

const item: NewsItem = {
  slug: "dungeon-dynamics-video-group-finder-need-greed-honor-system",
  date: "2026-12-08",
  source: "blizzard",
  topic: "news",
  url: VIDEO,
  image: media.newsDungeonDynamics.src,
  imageAlt: media.newsDungeonDynamics.alt,
  guides: ["wow-forever-zones-dungeons-raids", "wow-forever-level-60-endgame"],
  title: n(
    "WoW Forever Dungeon Dynamics video: Group Finder, survival tips and when to roll Need or Greed",
    "WoW Forever, il video Dungeon Dynamics: Group Finder, consigli per sopravvivere e quando tirare Need o Greed",
    "WoW Forever, el vídeo Dungeon Dynamics: Group Finder, consejos para sobrevivir y cuándo tirar Need o Greed",
  ),
  metaTitle: n(
    "WoW Forever dungeons: Need or Greed, Blizzard video",
    "Dungeon di WoW Forever: Need o Greed, il video",
    "Mazmorras de WoW Forever: Need o Greed, el vídeo",
  ),
  summary: n(
    "On 8 December 2026 Blizzard published Dungeon Dynamics, a 6-minute WoW Forever video on how five-player dungeons work: tank, healer and three DPS, the Group Finder Tool with its four play styles, dungeon quests, trash, bosses and loot. Blizzard's rule for rolls is an honour system: roll Need only on an item you would use or equip as an upgrade, Greed on everything else, because Need always beats Greed.",
    "L'8 dicembre 2026 Blizzard ha pubblicato Dungeon Dynamics, un video di 6 minuti su come funzionano i dungeon da cinque giocatori in WoW Forever: tank, guaritore e tre DPS, il Group Finder Tool con i suoi quattro stili di gioco, le missioni dei dungeon, i gruppi di nemici, i boss e il bottino. La regola di Blizzard per i tiri è un codice d'onore: Need solo su un oggetto che usereste o indossereste come miglioramento, Greed su tutto il resto, perché Need batte sempre Greed.",
    "El 8 de diciembre de 2026 Blizzard publicó Dungeon Dynamics, un vídeo de 6 minutos sobre cómo funcionan las mazmorras de cinco jugadores en WoW Forever: tanque, sanador y tres DPS, el Group Finder Tool con sus cuatro estilos de juego, las misiones de mazmorra, los grupos de enemigos, los jefes y el botín. La regla de Blizzard para las tiradas es un código de honor: Need solo en un objeto que usarías o equiparías como mejora, Greed en todo lo demás, porque Need siempre gana a Greed.",
  ),
  description: n(
    "Blizzard's Dungeon Dynamics video for WoW Forever: Group Finder play styles, dungeon quests, survival tips and its Need or Greed honour system.",
    "Il video Dungeon Dynamics di Blizzard per WoW Forever: stili del Group Finder, missioni, consigli per sopravvivere e il codice d'onore di Need e Greed.",
    "El vídeo Dungeon Dynamics de Blizzard para WoW Forever: estilos del Group Finder, misiones, consejos y el código de honor de Need y Greed.",
  ),
  highlights: {
    en: [
      { label: "Need or Greed", text: "Need only for a real upgrade, Greed for everything else", anchor: "need-greed" },
      { label: "Group Finder", text: "role, content and four play styles, including Carry offered", anchor: "group-finder" },
      { label: "Getting there", text: "walk to the entrance, Warlock summons, Mage portals", anchor: "getting-there" },
      { label: "Survival", text: "let the tank pull, protect the healer, ask about mechanics", anchor: "survival" },
      { label: "After the boss", text: "help with quests, hearth out or leave the group", anchor: "after-boss" },
    ],
    it: [
      { label: "Need o Greed", text: "Need solo per un vero miglioramento, Greed per il resto", anchor: "need-greed" },
      { label: "Group Finder", text: "ruolo, contenuto e quattro stili di gioco, fra cui Carry offered", anchor: "group-finder" },
      { label: "Come arrivare", text: "a piedi all'ingresso, evocazione dello Stregone, portali del Mago", anchor: "come-arrivare" },
      { label: "Sopravvivere", text: "lasciate tirare il tank, proteggete il guaritore, chiedete", anchor: "sopravvivere" },
      { label: "Dopo il boss", text: "aiutare con le missioni, Hearthstone o uscire dal gruppo", anchor: "dopo-il-boss" },
    ],
    es: [
      { label: "Need o Greed", text: "Need solo para una mejora real, Greed para lo demás", anchor: "need-greed" },
      { label: "Group Finder", text: "rol, contenido y cuatro estilos de juego, incluido Carry offered", anchor: "group-finder" },
      { label: "Cómo llegar", text: "a pie hasta la entrada, invocación del Brujo, portales del Mago", anchor: "como-llegar" },
      { label: "Sobrevivir", text: "deja que el tanque atraiga, protege al sanador, pregunta", anchor: "sobrevivir" },
      { label: "Tras el jefe", text: "ayudar con misiones, Hearthstone o salir del grupo", anchor: "tras-el-jefe" },
    ],
  },
  body: n(
    `On Tuesday 8 December 2026 at 11:10 PST (20:10 in Italy) the World of Warcraft YouTube channel published [Dungeon Dynamics](${VIDEO}), a video of just under six minutes that explains dungeons in WoW Forever from start to finish. It announces no new rules: it explains how things work and, above all, gives Blizzard's own definition of Need and Greed, a hot topic among players right before the [raids open](/en/news/raids-go-live-december-9-time-weekly-reset-drakefire-amulet). Wowhead [reported it](${WOWHEAD}) the same day.

## Need or Greed: Blizzard's honour system {#need-greed}

The most valuable loot is shared according to the group leader's loot setting, usually **Need or Greed**. Each roll is a number from 1 to 100 and the highest wins, but **Need always beats Greed**. That is why Blizzard asks for an **honour system**:

- **Need** when you would **use or equip the item as an upgrade**, for your gear or your profession;
- **Greed** on anything that is not a direct gear or profession upgrade;
- be respectful, help the group and accept that sometimes the item goes to someone else.

The point matters for valuable Bind on Equip items, which many players want to sell. Wowhead notes that on megaservers it is easier to get away with bad behaviour, and that some players are asking for Need to make an item Soulbound. That is a community request: Blizzard does not mention it in the video. A separate rule already applies to dungeon bosses: since 7 December their Bind-on-Pickup items [go only to players present at the kill](/en/news/${BOSS_LOOT_SLUG}).

## The party and the Group Finder {#group-finder}

A dungeon party is **five players**: a **tank** who takes the damage, a **healer** who keeps everyone alive and **three DPS**. Blizzard repeats that dungeons are not mandatory, since you can reach 60 by questing, but they hold some of the best gear and quests with large XP rewards, especially on the first runs.

The **Group Finder Tool**, new in Forever compared with the 2004 game, lets you list yourself or create a listing and build your own party. You choose:

- the **content**: quests and other things in the open world, dungeons or raids;
- your **role**: tank, healer or damage dealer;
- the **play style**: **learning**, **relaxed**, **competitive** or **carry offered**, which means you have the gear and the knowledge to bring a lower level group through the whole run;
- any other detail you want people to know.

Then watch for whispers and invites, and stay close to the entrance while you wait so nobody waits for you.

## Getting there and dungeon quests {#getting-there}

There is no automatic teleport: you **walk to the entrance**, unless a **Warlock** summons you; a **Mage** can take you part of the way with portals. Blizzard suggests picking up every quest for the dungeon **before going in**: some come from quest givers or party members, others need a previous chain, others start inside. They give powerful one-time items and a lot of XP.

## Surviving trash and bosses {#survival}

Dungeons are full of packs of elite enemies, the "trash". A wrong pull can chain into more packs and a wipe, and there are **no respawn points inside**: you release at the nearest graveyard outside and run back as a ghost. Blizzard's advice:

- always **let the tank pull**, so they build and keep threat;
- keep track of your **position** relative to other packs;
- **protect the healer**;
- watch threat and **crowd control** stray enemies;
- if you do not know a mechanic, **ask**.

Bosses have more health and abilities: that is the moment for your best cooldowns.

## After the last boss {#after-boss}

Before saying goodbye, check whether someone still needs help with a quest. To leave, the **Hearthstone** is usually fastest, or walk out if you still have things to do in the zone. If you leave the group, you are moved to the nearest graveyard after **60 seconds**.

Every dungeon and raid of the game is in our [zones, dungeons and raids guide](/en/guides/wow-forever-zones-dungeons-raids); for the endgame, see the [level 60 guide](/en/guides/wow-forever-level-60-endgame).`,
    `Martedì 8 dicembre 2026 alle 11:10 PST (le 20:10 in Italia) il canale YouTube di World of Warcraft ha pubblicato [Dungeon Dynamics](${VIDEO}), un video di poco meno di sei minuti che spiega i dungeon di WoW Forever dall'inizio alla fine. Non annuncia regole nuove: spiega come funzionano le cose e soprattutto dà la definizione di Need e Greed secondo Blizzard, un tema caldo fra i giocatori proprio prima dell'[apertura delle incursioni](/it/news/raids-go-live-december-9-time-weekly-reset-drakefire-amulet). Wowhead [l'ha segnalato](${WOWHEAD}) lo stesso giorno.

## Need o Greed: il codice d'onore di Blizzard {#need-greed}

Il bottino più prezioso si divide secondo l'impostazione scelta dal capogruppo, di solito **Need or Greed**. Ogni tiro è un numero da 1 a 100 e vince il più alto, ma **Need batte sempre Greed**. Per questo Blizzard chiede un **codice d'onore**:

- **Need** quando **usereste o indossereste l'oggetto come miglioramento**, per l'equipaggiamento o per la professione;
- **Greed** su tutto quello che non è un miglioramento diretto di equipaggiamento o professione;
- rispetto per gli altri, aiuto al gruppo e accettare che a volte l'oggetto va a qualcun altro.

Il punto conta per gli oggetti Bind on Equip di valore, che molti vogliono vendere. Wowhead fa notare che sui megaserver è più facile farla franca, e che alcuni giocatori chiedono che il Need renda l'oggetto Soulbound. È una richiesta della community: Blizzard nel video non ne parla. Per i boss dei dungeon vale già un'altra regola: dal 7 dicembre i loro oggetti Bind-on-Pickup [vanno solo a chi era presente all'uccisione](/it/news/${BOSS_LOOT_SLUG}).

## Il gruppo e il Group Finder {#group-finder}

Un gruppo da dungeon è di **cinque giocatori**: un **tank** che incassa i colpi, un **guaritore** che tiene tutti in vita e **tre DPS**. Blizzard ripete che i dungeon non sono obbligatori, perché al 60 si arriva anche con le missioni, ma lì ci sono alcuni dei pezzi migliori e missioni che danno molta esperienza, soprattutto le prime volte.

Il **Group Finder Tool**, nuovo in Forever rispetto al gioco del 2004, permette di mettersi in lista o di creare un annuncio e formare il proprio gruppo. Si sceglie:

- il **contenuto**: missioni e altre attività nel mondo, dungeon o incursioni;
- il **ruolo**: tank, guaritore o DPS;
- lo **stile di gioco**: **learning**, **relaxed**, **competitive** o **carry offered**, cioè avete l'equipaggiamento e l'esperienza per portare un gruppo di livello più basso fino alla fine;
- qualsiasi altro dettaglio che volete far sapere.

Poi si aspettano sussurri e inviti, restando vicini all'ingresso per non far aspettare gli altri.

## Come arrivare e missioni dei dungeon {#come-arrivare}

Non c'è un teletrasporto automatico: all'**ingresso si va a piedi**, a meno che uno **Stregone** non vi evochi; un **Mago** può accorciare la strada con i portali. Blizzard consiglia di prendere tutte le missioni del dungeon **prima di entrare**: alcune si ricevono da chi le assegna o dai compagni, altre richiedono una catena precedente, altre iniziano dentro. Danno oggetti potenti da ottenere una volta sola e molta esperienza.

## Sopravvivere ai nemici e ai boss {#sopravvivere}

I dungeon sono pieni di gruppi di nemici élite, il "trash". Un'aggressione sbagliata può tirarsi dietro altri gruppi e finire con tutti a terra, e **dentro non ci sono punti di rinascita**: si riappare al cimitero più vicino fuori e si torna dentro da fantasmi. I consigli di Blizzard:

- **lasciate sempre tirare il tank**, così prende e tiene la minaccia;
- tenete d'occhio la **posizione** rispetto agli altri gruppi di nemici;
- **proteggete il guaritore**;
- guardate la minaccia e usate il **controllo** sui nemici che scappano;
- se non conoscete una meccanica, **chiedete**.

I boss hanno più vita e più abilità: è il momento delle abilità più forti.

## Dopo l'ultimo boss {#dopo-il-boss}

Prima di salutare, controllate se qualcuno ha ancora bisogno di aiuto con una missione. Per uscire la **Hearthstone** è di solito la via più rapida, oppure a piedi se avete altro da fare nella zona. Se uscite dal gruppo, dopo **60 secondi** venite portati al cimitero più vicino.

Tutti i dungeon e le incursioni del gioco sono nella nostra [guida a zone, dungeon e incursioni](/it/guides/wow-forever-zones-dungeons-raids); per il gioco al massimo livello c'è la [guida al livello 60](/it/guides/wow-forever-level-60-endgame).`,
    `El martes 8 de diciembre de 2026 a las 11:10 PST (las 20:10 en España peninsular) el canal de YouTube de World of Warcraft publicó [Dungeon Dynamics](${VIDEO}), un vídeo de casi seis minutos que explica las mazmorras de WoW Forever de principio a fin. No anuncia reglas nuevas: explica cómo funcionan y, sobre todo, da la definición de Need y Greed de Blizzard, un tema candente entre los jugadores justo antes de la [apertura de las bandas](/es/news/raids-go-live-december-9-time-weekly-reset-drakefire-amulet). Wowhead [lo contó](${WOWHEAD}) el mismo día.

## Need o Greed: el código de honor de Blizzard {#need-greed}

El botín más valioso se reparte según el ajuste del líder del grupo, normalmente **Need or Greed**. Cada tirada es un número del 1 al 100 y gana el más alto, pero **Need siempre gana a Greed**. Por eso Blizzard pide un **código de honor**:

- **Need** cuando **usarías o equiparías el objeto como mejora**, para el equipo o la profesión;
- **Greed** en todo lo que no sea una mejora directa de equipo o profesión;
- respeto, ayuda al grupo y aceptar que a veces el objeto se lo lleva otro.

Esto importa con los objetos Bind on Equip valiosos, que muchos quieren vender. Wowhead señala que en los megaservidores es más fácil salir impune, y que algunos jugadores piden que el Need convierta el objeto en Soulbound. Es una petición de la comunidad: Blizzard no la menciona en el vídeo. Para los jefes de mazmorra ya hay otra regla: desde el 7 de diciembre sus objetos Bind-on-Pickup [van solo a los presentes en la muerte del jefe](/es/news/${BOSS_LOOT_SLUG}).

## El grupo y el Group Finder {#group-finder}

Un grupo de mazmorra es de **cinco jugadores**: un **tanque** que recibe los golpes, un **sanador** que mantiene a todos con vida y **tres DPS**. Blizzard repite que las mazmorras no son obligatorias, porque al 60 también se llega con misiones, pero ahí está parte del mejor equipo y misiones con mucha experiencia, sobre todo las primeras veces.

El **Group Finder Tool**, nuevo en Forever respecto al juego de 2004, permite apuntarse o crear un anuncio y formar tu propio grupo. Se elige:

- el **contenido**: misiones y otras actividades en el mundo, mazmorras o bandas;
- el **rol**: tanque, sanador o DPS;
- el **estilo de juego**: **learning**, **relaxed**, **competitive** o **carry offered**, es decir, que tienes el equipo y la experiencia para llevar a un grupo de nivel más bajo hasta el final;
- cualquier otro detalle que quieras contar.

Después hay que estar atento a susurros e invitaciones, y esperar cerca de la entrada para no hacer esperar a nadie.

## Cómo llegar y misiones de mazmorra {#como-llegar}

No hay teletransporte automático: a la **entrada se va a pie**, salvo que un **Brujo** te invoque; un **Mago** puede acortar el camino con portales. Blizzard aconseja recoger todas las misiones de la mazmorra **antes de entrar**: unas las dan los NPC o los compañeros, otras piden una cadena previa y otras empiezan dentro. Dan objetos potentes de una sola vez y mucha experiencia.

## Sobrevivir a los enemigos y a los jefes {#sobrevivir}

Las mazmorras están llenas de grupos de enemigos élite, el "trash". Un pull equivocado puede arrastrar más grupos y acabar con todo el grupo en el suelo, y **dentro no hay puntos de reaparición**: se reaparece en el cementerio más cercano fuera y se vuelve como fantasma. Los consejos de Blizzard:

- **deja siempre que atraiga el tanque**, para que gane y mantenga la amenaza;
- vigila tu **posición** respecto a otros grupos de enemigos;
- **protege al sanador**;
- controla la amenaza y usa el **control de masas** con los enemigos sueltos;
- si no conoces una mecánica, **pregunta**.

Los jefes tienen más salud y más habilidades: es el momento de las mejores habilidades.

## Después del último jefe {#tras-el-jefe}

Antes de despedirte, mira si alguien necesita ayuda con una misión. Para salir, la **Hearthstone** suele ser lo más rápido, o a pie si tienes más cosas que hacer en la zona. Si dejas el grupo, a los **60 segundos** apareces en el cementerio más cercano.

Todas las mazmorras y bandas del juego están en nuestra [guía de zonas, mazmorras y bandas](/es/guides/wow-forever-zones-dungeons-raids); para el nivel máximo, la [guía del nivel 60](/es/guides/wow-forever-level-60-endgame).`,
  ),
  faq: {
    en: [
      {
        q: "When should you roll Need in WoW Forever?",
        a: "According to Blizzard's Dungeon Dynamics video of 8 December 2026, only when you would use or equip the item as an upgrade, for your gear or your profession. On everything else you roll Greed, because Need always beats Greed.",
      },
      {
        q: "What play styles can you choose in the WoW Forever Group Finder?",
        a: "Four: learning, relaxed, competitive and carry offered. Carry offered means you have the gear and the knowledge to bring a lower level group through the whole dungeon.",
      },
      {
        q: "Can you teleport to dungeons in WoW Forever?",
        a: "Not automatically. You walk to the entrance, unless a Warlock summons you; a Mage can shorten the trip with portals.",
      },
    ],
    it: [
      {
        q: "Quando si tira Need in WoW Forever?",
        a: "Secondo il video Dungeon Dynamics di Blizzard dell'8 dicembre 2026, solo quando usereste o indossereste l'oggetto come miglioramento, per l'equipaggiamento o per la professione. Su tutto il resto si tira Greed, perché Need batte sempre Greed.",
      },
      {
        q: "Quali stili di gioco si scelgono nel Group Finder di WoW Forever?",
        a: "Quattro: learning, relaxed, competitive e carry offered. Carry offered vuol dire che avete l'equipaggiamento e l'esperienza per portare un gruppo di livello più basso fino alla fine del dungeon.",
      },
      {
        q: "In WoW Forever ci si teletrasporta ai dungeon?",
        a: "Non automaticamente. All'ingresso si va a piedi, a meno che uno Stregone non vi evochi; un Mago può accorciare la strada con i portali.",
      },
    ],
    es: [
      {
        q: "¿Cuándo se tira Need en WoW Forever?",
        a: "Según el vídeo Dungeon Dynamics de Blizzard del 8 de diciembre de 2026, solo cuando usarías o equiparías el objeto como mejora, para el equipo o la profesión. En todo lo demás se tira Greed, porque Need siempre gana a Greed.",
      },
      {
        q: "¿Qué estilos de juego se eligen en el Group Finder de WoW Forever?",
        a: "Cuatro: learning, relaxed, competitive y carry offered. Carry offered significa que tienes el equipo y la experiencia para llevar a un grupo de nivel más bajo hasta el final de la mazmorra.",
      },
      {
        q: "¿Se puede teletransportar a las mazmorras en WoW Forever?",
        a: "No automáticamente. A la entrada se va a pie, salvo que un Brujo te invoque; un Mago puede acortar el camino con portales.",
      },
    ],
  },
};
export default item;
