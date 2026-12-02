import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Video ufficiale "Forever's First Raids | World of Warcraft: Forever" (canale YouTube World of Warcraft),
 * pubblicato il 1/12/2026 alle 10:00 PST (18:00 UTC, 19:00 CET), durata 2:50. Fonte letta il 2/12/2026: descrizione
 * e trascrizione del video. Wowhead l'ha ripreso il 1/12 parlando di boss «forse» bloccati dalla reputazione.
 * Il video dice: Barrow Deeps da 10 con otto boss, porta chiusa vicino all'inizio, primi cinque boss con un
 * frammento ciascuno, Brooch of the Wardens da riforgiare solo con abbastanza reputazione con i Watchers; Hyjal
 * Summit da 20 con il Wild King; Onyxia's Lair da 40 «fissi», in tre fasi, «as you remember».
 * Il video NON dice: quanta reputazione, come si ottiene, se basta un giocatore con la spilla. Il conto dei tre
 * boss dietro la porta (otto meno cinque) è nostro ed è scritto come tale.
 */
const VIDEO = "https://www.youtube.com/watch?v=SiSLScfbQmQ";

const item: NewsItem = {
  slug: "first-raids-video-barrow-deeps-brooch-wardens-onyxia-unchanged",
  date: "2026-12-01",
  source: "blizzard",
  topic: "news",
  url: VIDEO,
  image: media.newsFirstRaidsVideo.src,
  imageAlt: media.newsFirstRaidsVideo.alt,
  guides: ["wow-forever-zones-dungeons-raids"],
  title: n(
    "WoW Forever raids video: Barrow Deeps hides its last bosses behind a reputation door, Onyxia returns unchanged",
    "Incursioni di WoW Forever, il video: a Barrow Deeps una porta legata alla reputazione, Onyxia torna identica",
    "Bandas de WoW Forever, el vídeo: en Barrow Deeps una puerta ligada a la reputación, Onyxia vuelve igual",
  ),
  metaTitle: n(
    "WoW Forever raids, 9 December: Barrow Deeps, Onyxia",
    "Incursioni di WoW Forever: Barrow Deeps e Onyxia",
    "Bandas de WoW Forever: Barrow Deeps y Onyxia",
  ),
  summary: n(
    "On 1 December 2026 Blizzard published a video on the three WoW Forever raids that open on 9 December for level 60 players: Barrow Deeps for 10 players, Hyjal Summit for 20 and Onyxia's Lair for 40. In Barrow Deeps a door near the entrance stays shut until the raid has beaten the first five of the eight bosses, collected a fragment from each and reforged the Brooch of the Wardens, which requires reputation with the Watchers. Onyxia's Lair, Blizzard says, returns as players remember it.",
    "Il 1° dicembre 2026 Blizzard ha pubblicato un video sulle tre incursioni di WoW Forever che aprono il 9 dicembre per i personaggi di livello 60: Barrow Deeps da 10 giocatori, Hyjal Summit da 20 e Onyxia's Lair da 40. A Barrow Deeps una porta vicino all'ingresso resta chiusa finché il gruppo non ha battuto i primi cinque degli otto boss, raccolto un frammento da ciascuno e riforgiato la Brooch of the Wardens, per la quale serve reputazione con i Watchers. Onyxia's Lair, dice Blizzard, torna come la ricordano i giocatori.",
    "El 1 de diciembre de 2026 Blizzard publicó un vídeo sobre las tres bandas de WoW Forever que abren el 9 de diciembre para personajes de nivel 60: Barrow Deeps para 10 jugadores, Hyjal Summit para 20 y Onyxia's Lair para 40. En Barrow Deeps una puerta cerca de la entrada sigue cerrada hasta que el grupo vence a los cinco primeros de los ocho jefes, recoge un fragmento de cada uno y reforja el Brooch of the Wardens, que exige reputación con los Watchers. Onyxia's Lair, dice Blizzard, vuelve tal como la recuerdan los jugadores.",
  ),
  description: n(
    "Blizzard's video on WoW Forever's first raids, out 9 December: Barrow Deeps (10), Hyjal Summit (20), Onyxia's Lair (40) and the Brooch of the Wardens.",
    "Il video Blizzard sulle prime incursioni di WoW Forever, dal 9 dicembre: Barrow Deeps (10), Hyjal Summit (20), Onyxia's Lair (40) e la Brooch of the Wardens.",
    "El vídeo de Blizzard sobre las primeras bandas de WoW Forever, el 9 de diciembre: Barrow Deeps (10), Hyjal Summit (20), Onyxia's Lair (40) y el Brooch.",
  ),
  highlights: {
    en: [
      { label: "Date", text: "the three raids open on 9 December for level 60 characters", anchor: "three-raids" },
      { label: "Barrow Deeps", text: "10 players, eight bosses, a locked door near the start", anchor: "barrow-deeps" },
      { label: "Brooch of the Wardens", text: "five fragments from the first five bosses, plus reputation with the Watchers", anchor: "barrow-deeps" },
      { label: "Hyjal Summit", text: "20 players against the Wild King", anchor: "hyjal-summit" },
      { label: "Onyxia's Lair", text: "fixed 40 players, three phases, as you remember it", anchor: "onyxia" },
      { label: "Not said", text: "how much reputation, how to earn it, who needs the Brooch", anchor: "unknowns" },
    ],
    it: [
      { label: "Data", text: "le tre incursioni aprono il 9 dicembre per i personaggi di livello 60", anchor: "tre-incursioni" },
      { label: "Barrow Deeps", text: "10 giocatori, otto boss, una porta chiusa vicino all'inizio", anchor: "barrow-deeps" },
      { label: "Brooch of the Wardens", text: "cinque frammenti dai primi cinque boss, più la reputazione con i Watchers", anchor: "barrow-deeps" },
      { label: "Hyjal Summit", text: "20 giocatori contro il Wild King", anchor: "hyjal-summit" },
      { label: "Onyxia's Lair", text: "40 giocatori fissi, tre fasi, come la ricordate", anchor: "onyxia" },
      { label: "Cosa non dice", text: "quanta reputazione, come si ottiene, a chi serve la spilla", anchor: "cosa-non-dice" },
    ],
    es: [
      { label: "Fecha", text: "las tres bandas abren el 9 de diciembre para personajes de nivel 60", anchor: "tres-bandas" },
      { label: "Barrow Deeps", text: "10 jugadores, ocho jefes, una puerta cerrada cerca del inicio", anchor: "barrow-deeps" },
      { label: "Brooch of the Wardens", text: "cinco fragmentos de los cinco primeros jefes, más reputación con los Watchers", anchor: "barrow-deeps" },
      { label: "Hyjal Summit", text: "20 jugadores contra el Wild King", anchor: "hyjal-summit" },
      { label: "Onyxia's Lair", text: "40 jugadores fijos, tres fases, como la recuerdas", anchor: "onyxia" },
      { label: "Lo que no dice", text: "cuánta reputación, cómo se gana, quién necesita el broche", anchor: "lo-que-no-dice" },
    ],
  },
  body: n(
    `On Tuesday 1 December 2026 at 10:00 PST (18:00 UTC, 19:00 CET) Blizzard published [Forever's First Raids](${VIDEO}) on the World of Warcraft YouTube channel: a video of 2 minutes 50 seconds on the three raids that open on **9 December** for level 60 characters. It is a short presentation, not a guide: no boss names, no loot. Two things in it are new, and we set them out below with what the video leaves unsaid. Raid and item names stay in English, as in the game.

## Three raids, three sizes {#three-raids}

| Raid | Players | What the video says |
|---|---|---|
| **Barrow Deeps** | 10 | new; eight bosses in an ancient prison complex |
| **Hyjal Summit** | 20 | new; the raid faces the Wild King |
| **Onyxia's Lair** | 40, fixed | returning; one fight in three phases |

Blizzard presents them as two places players have never visited and one fight from the original game that many have mastered, built to suit different group sizes.

## Barrow Deeps: the door and the Brooch of the Wardens {#barrow-deeps}

Barrow Deeps is Forever's first 10-player raid. Blizzard says it is inspired by the Warcraft III mission "Brothers in Blood" and describes it as an eight-boss journey into an ancient prison complex.

The new detail is how the raid is laid out. Near the beginning there is a **massive door** that leads to the deepest part of the prison, and at first it cannot be opened. To get through, according to the video:

1. the raid has to face the **first five bosses**;
2. each of those five bosses drops a **fragment**;
3. the fragments are needed to rebuild the **Brooch of the Wardens**;
4. the Brooch can only be reforged once you have **enough reputation with the Watchers** faction.

What is on the other side, Blizzard says, is for players to discover. By our count, not Blizzard's, eight bosses minus the first five leaves three behind the door.

## Hyjal Summit: the Wild King {#hyjal-summit}

Hyjal Summit is the 20-player raid, at the top of the mountain. Here the raid faces the **Wild King**, who wants to restore his own immortality and the immortality the Night Elves once had; the video adds that this would come at a devastating cost. Nothing else is said: no number of bosses, no layout. The Wild King already appears in the levelling story, as we wrote in our article on [levelling past 30](/en/news/leveling-past-30-riverglades-hyjal).

## Onyxia's Lair: 40 players, no changes {#onyxia}

The third raid is the one veterans know. Blizzard calls it the **fixed 40-player raid** and describes it as a focused three-phase battle against the Broodmother of the Black Dragonflight, not a sprawling dungeon. For players of the original game and of Classic the line is clear: the raid returns as you remember it, with rewards to earn. The video does not say what those rewards are.

## What the video does not say {#unknowns}

- **How much reputation** with the Watchers the Brooch needs, and **how it is earned**.
- **Who needs the Brooch**: every raid member, or one player who opens the door for the rest. The wording, "an item that you can only reforge", does not settle it.
- Whether the fragments are kept from one week to the next.
- Boss names, loot and the opening time on 9 December.

Wowhead, which covered the video the same day, speaks of "possible" reputation-locked bosses for the same reason. Until Blizzard explains, treat the idea that the last bosses of Barrow Deeps need a reputation grind as likely, not confirmed.

## What we already knew {#context}

The date of 9 December and the three raids were announced at BlizzCon in September. In November three developer interviews added that there is one difficulty and that Tier 1 is split across the three raids: details in our article on the [raid interviews](/en/news/raids-december-9-developer-interviews). The video closes by pointing to another Blizzard video on how dungeons prepare characters for raids. For the full picture there is our [guide to zones, dungeons and raids](/en/guides/wow-forever-zones-dungeons-raids).`,
    `Martedì 1° dicembre 2026 alle 10:00 PST (18:00 UTC, le 19:00 in Italia) Blizzard ha pubblicato [Forever's First Raids](${VIDEO}) sul canale YouTube di World of Warcraft: un video di 2 minuti e 50 secondi sulle tre incursioni che aprono il **9 dicembre** per i personaggi di livello 60. È una presentazione breve, non una guida: niente nomi dei boss, niente bottino. Due cose sono nuove, e le mettiamo in fila qui sotto insieme a quello che il video non dice. I nomi di incursioni e oggetti restano in inglese, come nel gioco.

## Tre incursioni, tre taglie {#tre-incursioni}

| Incursione | Giocatori | Cosa dice il video |
|---|---|---|
| **Barrow Deeps** | 10 | nuova; otto boss in un antico complesso carcerario |
| **Hyjal Summit** | 20 | nuova; il gruppo affronta il Wild King |
| **Onyxia's Lair** | 40, fissi | di ritorno; un solo scontro in tre fasi |

Blizzard le presenta come due luoghi mai visitati e uno scontro del gioco originale che molti conoscono a memoria, pensati per gruppi di taglia diversa.

## Barrow Deeps: la porta e la Brooch of the Wardens {#barrow-deeps}

Barrow Deeps è la prima incursione da 10 giocatori di Forever. Blizzard dice che si ispira alla missione "Brothers in Blood" di Warcraft III e la descrive come un percorso di otto boss dentro un'antica prigione.

Il dettaglio nuovo è la struttura. Vicino all'inizio c'è una **porta enorme** che porta alla parte più profonda della prigione, e all'inizio non si può aprire. Per passare, secondo il video:

1. il gruppo deve affrontare i **primi cinque boss**;
2. ognuno di quei cinque boss lascia un **frammento**;
3. i frammenti servono a ricostruire la **Brooch of the Wardens** (la spilla dei Warden);
4. la spilla si può riforgiare solo dopo aver ottenuto **abbastanza reputazione con la fazione dei Watchers**.

Cosa ci sia dall'altra parte, dice Blizzard, lo scopriranno i giocatori. Il conto è nostro, non di Blizzard: otto boss meno i primi cinque, ne restano tre dietro la porta.

## Hyjal Summit: il Wild King {#hyjal-summit}

Hyjal Summit è l'incursione da 20 giocatori, in cima alla montagna. Qui il gruppo affronta il **Wild King**, che vuole riavere la propria immortalità e quella che un tempo avevano gli Elfi della Notte; il video aggiunge che il prezzo sarebbe devastante. Non dice altro: né il numero dei boss né la struttura. Il Wild King compare già nella storia del livellamento, come abbiamo scritto nell'articolo sul [livellamento dopo il 30](/it/news/leveling-past-30-riverglades-hyjal).

## Onyxia's Lair: 40 giocatori, nessuna modifica {#onyxia}

La terza incursione è quella che i veterani conoscono. Blizzard la chiama **l'incursione da 40 giocatori fissi** e la descrive come una battaglia concentrata in tre fasi contro la Broodmother del Black Dragonflight, non un dungeon esteso. Per chi ha giocato l'originale e Classic la frase è chiara: l'incursione torna come la ricordate, con ricompense da guadagnare. Quali siano, il video non lo dice.

## Cosa il video non dice {#cosa-non-dice}

- **Quanta reputazione** con i Watchers serve per la spilla, e **come si ottiene**.
- **A chi serve la spilla**: a tutti i membri del gruppo o a un solo giocatore che apre la porta per gli altri. La frase, «un oggetto che potete riforgiare solo», non lo chiarisce.
- Se i frammenti restano da una settimana all'altra.
- I nomi dei boss, il bottino e l'orario di apertura del 9 dicembre.

Wowhead, che ha ripreso il video lo stesso giorno, parla di boss «forse» bloccati dalla reputazione per lo stesso motivo. Finché Blizzard non spiega, l'idea che gli ultimi boss di Barrow Deeps chiedano di accumulare reputazione va presa come probabile, non come confermata.

## Cosa sapevamo già {#contesto}

La data del 9 dicembre e le tre incursioni erano state annunciate al BlizzCon di settembre. A novembre tre interviste agli sviluppatori avevano aggiunto che la difficoltà è una sola e che il Tier 1 è diviso fra le tre incursioni: i dettagli sono nel nostro articolo sulle [interviste sulle incursioni](/it/news/raids-december-9-developer-interviews). Il video si chiude rimandando a un altro video di Blizzard su come i dungeon preparano i personaggi alle incursioni. Per il quadro completo c'è la nostra [guida a zone, dungeon e incursioni](/it/guides/wow-forever-zones-dungeons-raids).`,
    `El martes 1 de diciembre de 2026 a las 10:00 PST (18:00 UTC, 19:00 en España) Blizzard publicó [Forever's First Raids](${VIDEO}) en el canal de YouTube de World of Warcraft: un vídeo de 2 minutos y 50 segundos sobre las tres bandas que abren el **9 de diciembre** para personajes de nivel 60. Es una presentación breve, no una guía: sin nombres de jefes ni botín. Dos cosas son nuevas, y las ordenamos aquí abajo junto con lo que el vídeo no cuenta. Los nombres de bandas y objetos se quedan en inglés, como en el juego.

## Tres bandas, tres tamaños {#tres-bandas}

| Banda | Jugadores | Qué dice el vídeo |
|---|---|---|
| **Barrow Deeps** | 10 | nueva; ocho jefes en un antiguo complejo carcelario |
| **Hyjal Summit** | 20 | nueva; el grupo se enfrenta al Wild King |
| **Onyxia's Lair** | 40, fijos | de vuelta; un solo combate en tres fases |

Blizzard las presenta como dos lugares nunca visitados y un combate del juego original que muchos dominan, pensados para grupos de distinto tamaño.

## Barrow Deeps: la puerta y el Brooch of the Wardens {#barrow-deeps}

Barrow Deeps es la primera banda de 10 jugadores de Forever. Blizzard dice que se inspira en la misión "Brothers in Blood" de Warcraft III y la describe como un recorrido de ocho jefes por una antigua prisión.

El detalle nuevo es la estructura. Cerca del inicio hay una **puerta enorme** que lleva a la parte más profunda de la prisión, y al principio no se puede abrir. Para pasar, según el vídeo:

1. el grupo tiene que enfrentarse a los **cinco primeros jefes**;
2. cada uno de esos cinco jefes suelta un **fragmento**;
3. los fragmentos sirven para reconstruir el **Brooch of the Wardens** (el broche de las Wardens);
4. el broche solo se puede reforjar cuando tienes **suficiente reputación con la facción de los Watchers**.

Lo que hay al otro lado, dice Blizzard, lo descubrirán los jugadores. La cuenta es nuestra, no de Blizzard: ocho jefes menos los cinco primeros, quedan tres detrás de la puerta.

## Hyjal Summit: el Wild King {#hyjal-summit}

Hyjal Summit es la banda de 20 jugadores, en la cima de la montaña. Aquí el grupo se enfrenta al **Wild King**, que quiere recuperar su propia inmortalidad y la que tuvieron los elfos de la noche; el vídeo añade que el precio sería devastador. No dice más: ni el número de jefes ni la estructura. El Wild King ya aparece en la historia de la subida de nivel, como contamos en el artículo sobre la [subida de nivel después del 30](/es/news/leveling-past-30-riverglades-hyjal).

## Onyxia's Lair: 40 jugadores, sin cambios {#onyxia}

La tercera banda es la que conocen los veteranos. Blizzard la llama **la banda de 40 jugadores fijos** y la describe como una batalla concentrada en tres fases contra la Broodmother del Black Dragonflight, no una mazmorra extensa. Para quien jugó al original y a Classic la frase es clara: la banda vuelve como la recuerdas, con recompensas que ganar. Cuáles son, el vídeo no lo dice.

## Lo que el vídeo no dice {#lo-que-no-dice}

- **Cuánta reputación** con los Watchers hace falta para el broche, y **cómo se gana**.
- **Quién necesita el broche**: todos los miembros del grupo o un solo jugador que abre la puerta a los demás. La frase, «un objeto que solo puedes reforjar», no lo aclara.
- Si los fragmentos se conservan de una semana a otra.
- Los nombres de los jefes, el botín y la hora de apertura del 9 de diciembre.

Wowhead, que recogió el vídeo el mismo día, habla de jefes «posiblemente» bloqueados por reputación por el mismo motivo. Hasta que Blizzard lo explique, la idea de que los últimos jefes de Barrow Deeps exijan acumular reputación es probable, no confirmada.

## Lo que ya sabíamos {#contexto}

La fecha del 9 de diciembre y las tres bandas se anunciaron en la BlizzCon de septiembre. En noviembre tres entrevistas con los desarrolladores añadieron que hay una sola dificultad y que el tier 1 se reparte entre las tres bandas: los detalles están en nuestro artículo sobre las [entrevistas de las bandas](/es/news/raids-december-9-developer-interviews). El vídeo termina remitiendo a otro vídeo de Blizzard sobre cómo las mazmorras preparan a los personajes para las bandas. Para el panorama completo está nuestra [guía de zonas, mazmorras y bandas](/es/guides/wow-forever-zones-dungeons-raids).`,
  ),
  faq: {
    en: [
      {
        q: "When do raids open in WoW Forever?",
        a: "The first three raids of WoW Forever open on 9 December 2026 for level 60 characters: Barrow Deeps for 10 players, Hyjal Summit for 20 players and Onyxia's Lair for 40 players.",
      },
      {
        q: "What is the Brooch of the Wardens in WoW Forever?",
        a: "It is an item of the Barrow Deeps raid. According to Blizzard's video of 1 December 2026, each of the first five bosses drops a fragment, the fragments rebuild the Brooch, and it can only be reforged with enough reputation with the Watchers. It opens the door to the deepest part of the raid.",
      },
      {
        q: "Are there reputation-locked bosses in Barrow Deeps?",
        a: "Probably, but it is not confirmed in detail. Blizzard's video says the door to the deepest section needs the Brooch of the Wardens, which requires reputation with the Watchers. It does not say how much reputation, how it is earned or whether one player with the Brooch is enough for the whole raid.",
      },
      {
        q: "Is Onyxia's Lair different in WoW Forever?",
        a: "No, according to Blizzard. In the video of 1 December 2026 Onyxia's Lair is a fixed 40-player raid with a single three-phase fight, and Blizzard says it returns as Vanilla and Classic players remember it.",
      },
    ],
    it: [
      {
        q: "Quando aprono le incursioni in WoW Forever?",
        a: "Le prime tre incursioni di WoW Forever aprono il 9 dicembre 2026 per i personaggi di livello 60: Barrow Deeps da 10 giocatori, Hyjal Summit da 20 e Onyxia's Lair da 40.",
      },
      {
        q: "Cos'è la Brooch of the Wardens in WoW Forever?",
        a: "È un oggetto dell'incursione Barrow Deeps. Secondo il video Blizzard del 1° dicembre 2026, ognuno dei primi cinque boss lascia un frammento, i frammenti ricostruiscono la spilla e la si può riforgiare solo con abbastanza reputazione con i Watchers. Apre la porta verso la parte più profonda dell'incursione.",
      },
      {
        q: "A Barrow Deeps ci sono boss bloccati dalla reputazione?",
        a: "Probabilmente sì, ma i dettagli non sono confermati. Il video di Blizzard dice che la porta verso la sezione più profonda richiede la Brooch of the Wardens, per cui serve reputazione con i Watchers. Non dice quanta reputazione, come si ottiene né se basta un giocatore con la spilla per tutto il gruppo.",
      },
      {
        q: "Onyxia's Lair è diversa in WoW Forever?",
        a: "No, secondo Blizzard. Nel video del 1° dicembre 2026 Onyxia's Lair è un'incursione da 40 giocatori fissi con un solo scontro in tre fasi, e Blizzard dice che torna come la ricordano i giocatori di Vanilla e Classic.",
      },
    ],
    es: [
      {
        q: "¿Cuándo abren las bandas en WoW Forever?",
        a: "Las tres primeras bandas de WoW Forever abren el 9 de diciembre de 2026 para personajes de nivel 60: Barrow Deeps para 10 jugadores, Hyjal Summit para 20 y Onyxia's Lair para 40.",
      },
      {
        q: "¿Qué es el Brooch of the Wardens en WoW Forever?",
        a: "Es un objeto de la banda Barrow Deeps. Según el vídeo de Blizzard del 1 de diciembre de 2026, cada uno de los cinco primeros jefes suelta un fragmento, los fragmentos reconstruyen el broche y solo se puede reforjar con suficiente reputación con los Watchers. Abre la puerta a la parte más profunda de la banda.",
      },
      {
        q: "¿Hay jefes bloqueados por reputación en Barrow Deeps?",
        a: "Probablemente sí, pero los detalles no están confirmados. El vídeo de Blizzard dice que la puerta a la sección más profunda exige el Brooch of the Wardens, que requiere reputación con los Watchers. No dice cuánta reputación, cómo se gana ni si basta un jugador con el broche para todo el grupo.",
      },
      {
        q: "¿Onyxia's Lair es distinta en WoW Forever?",
        a: "No, según Blizzard. En el vídeo del 1 de diciembre de 2026 Onyxia's Lair es una banda de 40 jugadores fijos con un solo combate en tres fases, y Blizzard dice que vuelve como la recuerdan los jugadores de Vanilla y Classic.",
      },
    ],
  },
};

export default item;
