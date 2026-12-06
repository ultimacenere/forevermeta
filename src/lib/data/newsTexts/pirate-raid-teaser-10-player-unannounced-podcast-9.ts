import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Teaser di un'incursione da 10 non ancora annunciata, alla fine dell'episodio 9 del WoW: Forever Podcast (3/12/2026,
 * YouTube dHjbjHEVsCQ, dal minuto 1:02:50 circa). Le parole di Rowan Ryder vengono dai sottotitoli automatici inglesi
 * del video, letti il 6/12 (provider youtube-com di Firecrawl): "one of our upcoming raids that we haven't talked about
 * at all", "a 10 person raid", "that's all I'm allowed to say", "you'll get some idea from the footage".
 * Il filmato NON l'abbiamo visto noi: cosa mostra viene da chi l'ha descritto (Wowhead, Jurdi, 3/12 18:55 UTC, news
 * 384074, letta con il provider wowhead-com; Out of Games, Fluxflashor; GamesRadar+ e IGN solo dagli estratti della
 * ricerca). Ogre e capitano nano sono "potentially" anche per Wowhead. Booty Bay e Plunder Isle sono ipotesi dei
 * commenti di Wowhead, scritte come tali. Nessun nome, zona o data da Blizzard.
 * La copertina (New Water 008, mare aperto) è scelta per il tema: l'alt non dice che è l'incursione.
 */
const VIDEO = "https://www.youtube.com/watch?v=dHjbjHEVsCQ&t=3770s";
const WH = "https://www.wowhead.com/forever/news/new-pirate-themed-10-player-raid-teased-in-forever-podcast-384074";
const OOG = "https://outof.games/news/10404-wow-forever-teases-a-new-10-player-pirate-themed-raid/";

const item: NewsItem = {
  slug: "pirate-raid-teaser-10-player-unannounced-podcast-9",
  date: "2026-12-03",
  source: "blizzard",
  topic: "news",
  url: VIDEO,
  image: media.newsPirateRaidTeaser.src,
  imageAlt: media.newsPirateRaidTeaser.alt,
  guides: ["wow-forever-zones-dungeons-raids", "wow-forever-level-60-endgame"],
  title: n(
    "WoW Forever teases an unannounced 10-player raid with pirates in the footage: what we know so far",
    "WoW Forever mostra un'incursione da 10 mai annunciata, e nel filmato ci sono i pirati: cosa ha detto Blizzard",
    "WoW Forever enseña una banda de 10 sin anunciar con piratas en las imágenes: lo que dijo Blizzard y lo que no",
  ),
  metaTitle: n(
    "WoW Forever pirate raid teaser: 10 players, no name",
    "WoW Forever: incursione pirata da 10, il teaser",
    "WoW Forever: banda pirata de 10, el avance",
  ),
  summary: n(
    "At the end of episode 9 of the official WoW Forever podcast (3 December 2026) Blizzard showed a short teaser of a future raid it had never talked about. Senior Game Designer Rowan Ryder said only that it is a 10-player raid and that the footage would give players an idea. Those who described the footage, starting with Wowhead, saw a clear pirate theme: ships, docks, pirate hats and possible bosses such as an ogre. Blizzard has given no name, zone or date, and the raid is not part of the three raids opening on 9 December.",
    "Alla fine dell'episodio 9 del podcast ufficiale di WoW Forever (3 dicembre 2026) Blizzard ha mostrato un breve teaser di un'incursione futura di cui non aveva mai parlato. Il Senior Game Designer Rowan Ryder ha detto solo che è un'incursione da 10 giocatori e che il filmato avrebbe dato un'idea. Chi ha descritto il filmato, a partire da Wowhead, ci ha visto un tema pirata chiaro: navi, moli, cappelli da pirata e possibili boss come un ogre. Blizzard non ha dato nome, zona né data, e l'incursione non è fra le tre che aprono il 9 dicembre.",
    "Al final del episodio 9 del pódcast oficial de WoW Forever (3 de diciembre de 2026) Blizzard enseñó un breve avance de una banda futura de la que nunca había hablado. El Senior Game Designer Rowan Ryder solo dijo que es una banda de 10 jugadores y que las imágenes darían una idea. Quienes describieron las imágenes, empezando por Wowhead, vieron una temática pirata clara: barcos, muelles, sombreros de pirata y posibles jefes como un ogro. Blizzard no ha dado nombre, zona ni fecha, y la banda no está entre las tres que abren el 9 de diciembre.",
  ),
  description: n(
    "WoW Forever pirate raid: a 10-player raid teased at the end of podcast 9 on 3 December 2026. What Blizzard confirmed, what the footage shows, no date.",
    "Incursione pirata di WoW Forever: teaser da 10 giocatori a fine podcast 9 (3 dicembre 2026). Cosa ha confermato Blizzard, cosa si vede, nessuna data.",
    "Banda pirata de WoW Forever: avance de 10 jugadores al final del pódcast 9 (3 de diciembre de 2026). Lo que confirmó Blizzard, lo que se ve, sin fecha.",
  ),
  highlights: {
    en: [
      { label: "Official", text: "a 10-player raid never discussed before; that is all Blizzard said", anchor: "official" },
      { label: "Footage", text: "pirates, ships and docks, according to Wowhead and other sites", anchor: "footage" },
      { label: "Not said", text: "no name, no zone, no date", anchor: "not-said" },
      { label: "When", text: "not on 9 December; our reading: a later update", anchor: "when" },
    ],
    it: [
      { label: "Ufficiale", text: "un'incursione da 10 mai presentata prima; Blizzard non ha detto altro", anchor: "ufficiale" },
      { label: "Filmato", text: "pirati, navi e moli, secondo Wowhead e altri siti", anchor: "filmato" },
      { label: "Non detto", text: "niente nome, niente zona, niente data", anchor: "non-detto" },
      { label: "Quando", text: "non il 9 dicembre; lettura nostra: un aggiornamento successivo", anchor: "quando" },
    ],
    es: [
      { label: "Oficial", text: "una banda de 10 nunca presentada; Blizzard no dijo nada más", anchor: "oficial" },
      { label: "Imágenes", text: "piratas, barcos y muelles, según Wowhead y otros sitios", anchor: "imagenes" },
      { label: "No dicho", text: "sin nombre, sin zona, sin fecha", anchor: "no-dicho" },
      { label: "Cuándo", text: "no el 9 de diciembre; nuestra lectura: una actualización posterior", anchor: "cuando" },
    ],
  },
  body: n(
    `Our article on [episode 9 of the WoW: Forever Podcast](/en/news/podcast-episode-9-raids-weekly-lockout-onyxia-40-legendary-healer-staff) covers the three raids that open on **9 December**. The episode, released on 3 December 2026, also ends with something else: a short [teaser of a raid](${VIDEO}) that Blizzard had never mentioned. Here is what is official, what the footage shows according to those who described it, and what is still unknown.

## What Blizzard said {#official}

Asked by the host what they were teasing, **Senior Game Designer Rowan Ryder** said it is one of the team's **upcoming raids**, one they **had not talked about at all**, and that it is a **10-player raid**. He added that this was all he was allowed to say, and that players would get some idea from the footage. These words come from the English automatic captions of the video.

That is the whole official statement: a 10-player raid, not yet announced, shown in development footage.

## What the footage shows {#footage}

We have not described the footage ourselves; this is what other sites reported.

- **Wowhead** ([3 December](${WH})) calls it a **pirate-themed** 10-player raid and says the shots may show bosses such as an **ogre** and a **dwarf pirate captain**: "may", because nothing is labelled.
- **Out of Games** ([article](${OOG})) describes a very clear pirate theme, with many NPCs in **pirate hats** and a pirate **riding a parrot**, in images it labels as early development footage.
- **GamesRadar+** mentions **ships and docks**, and **IGN** an ogre with a big gun.

In Wowhead's comments players guess at places such as **Booty Bay** or **Plunder Isle**: these are guesses, and Blizzard has not named any location.

## What Blizzard did not say {#not-said}

- **Name**: none.
- **Zone**: none.
- **Release date or update**: none.
- **Loot, bosses and difficulty**: nothing official; any names circulating come from reading the footage.

## When it could arrive {#when}

It is **not** one of the raids of 9 December, which are Barrow Deeps (10 players), Hyjal Summit (20) and Onyxia's Lair (40): details in our article on the [raid opening](/en/news/raids-go-live-december-9-time-weekly-reset-drakefire-amulet).

Before launch Blizzard set the pace at roughly **one major update every four months**, with raid tiers and PvP seasons ([our article on the cadence](/en/news/blizzard-layering-cadence-dual-spec)), and Wowhead places the next update in **spring 2027** ([PTR in the launcher](/en/news/wow-forever-ptr-battle-net-launcher-next-content-update)). **Our reading**, not a Blizzard statement: the pirate raid belongs to a later update, possibly the next one. We will update this article when Blizzard gives a name or a date.`,
    `Il nostro articolo sull'[episodio 9 del WoW: Forever Podcast](/it/news/podcast-episode-9-raids-weekly-lockout-onyxia-40-legendary-healer-staff) racconta le tre incursioni che aprono il **9 dicembre**. L'episodio, uscito il 3 dicembre 2026, finisce però con un'altra cosa: un breve [teaser di un'incursione](${VIDEO}) di cui Blizzard non aveva mai parlato. Ecco cosa è ufficiale, cosa mostra il filmato secondo chi l'ha descritto e cosa ancora non si sa.

## Cosa ha detto Blizzard {#ufficiale}

Alla domanda del conduttore su cosa stessero mostrando, il **Senior Game Designer Rowan Ryder** ha detto che è una delle **prossime incursioni** della squadra, una di cui **non avevano mai parlato**, e che è un'**incursione da 10 giocatori**. Ha aggiunto che era tutto quello che poteva dire, e che i giocatori si sarebbero fatti un'idea dal filmato. Le sue parole vengono dai sottotitoli automatici inglesi del video.

È tutta la dichiarazione ufficiale: un'incursione da 10, non ancora annunciata, mostrata in immagini di lavorazione.

## Cosa si vede nel filmato {#filmato}

Il filmato non l'abbiamo descritto noi: qui c'è quello che hanno riportato altri siti.

- **Wowhead** ([3 dicembre](${WH})) parla di un'incursione da 10 **a tema pirata** e dice che le immagini potrebbero mostrare boss come un **ogre** e un **capitano pirata nano**: "potrebbero", perché niente è indicato per nome.
- **Out of Games** ([articolo](${OOG})) descrive un tema pirata molto chiaro, con tanti personaggi con il **cappello da pirata** e un pirata **in groppa a un pappagallo**, in immagini che presenta come lavorazione ancora agli inizi.
- **GamesRadar+** parla di **navi e moli**, **IGN** di un ogre con un grosso fucile.

Nei commenti di Wowhead i giocatori ipotizzano posti come **Booty Bay** o **Plunder Isle**: sono ipotesi, Blizzard non ha nominato nessun luogo.

## Cosa Blizzard non ha detto {#non-detto}

- **Nome**: nessuno.
- **Zona**: nessuna.
- **Data o aggiornamento**: nessuno.
- **Bottino, boss e difficoltà**: niente di ufficiale; i nomi che girano vengono dalla lettura del filmato.

## Quando potrebbe arrivare {#quando}

**Non** è una delle incursioni del 9 dicembre, che sono Barrow Deeps (10 giocatori), Hyjal Summit (20) e Onyxia's Lair (40): i dettagli sono nel nostro articolo sull'[apertura delle incursioni](/it/news/raids-go-live-december-9-time-weekly-reset-drakefire-amulet).

Prima del lancio Blizzard ha indicato un ritmo di circa **un aggiornamento importante ogni quattro mesi**, con incursioni e stagioni PvP ([il nostro articolo sulla cadenza](/it/news/blizzard-layering-cadence-dual-spec)), e Wowhead colloca il prossimo aggiornamento nella **primavera del 2027** ([PTR nel launcher](/it/news/wow-forever-ptr-battle-net-launcher-next-content-update)). **Lettura nostra**, non una dichiarazione di Blizzard: l'incursione pirata fa parte di un aggiornamento successivo, forse il prossimo. Aggiorneremo l'articolo quando Blizzard darà un nome o una data.`,
    `Nuestro artículo sobre el [episodio 9 del WoW: Forever Podcast](/es/news/podcast-episode-9-raids-weekly-lockout-onyxia-40-legendary-healer-staff) cuenta las tres bandas que abren el **9 de diciembre**. Pero el episodio, publicado el 3 de diciembre de 2026, termina con otra cosa: un breve [avance de una banda](${VIDEO}) de la que Blizzard nunca había hablado. Esto es lo oficial, lo que muestran las imágenes según quienes las describieron y lo que aún no se sabe.

## Lo que dijo Blizzard {#oficial}

Cuando el presentador preguntó qué estaban enseñando, el **Senior Game Designer Rowan Ryder** dijo que es una de las **próximas bandas** del equipo, una de la que **no habían hablado nunca**, y que es una **banda de 10 jugadores**. Añadió que era todo lo que podía decir, y que los jugadores se harían una idea con las imágenes. Sus palabras salen de los subtítulos automáticos en inglés del vídeo.

Esa es toda la declaración oficial: una banda de 10, aún sin anunciar, mostrada en imágenes de desarrollo.

## Lo que se ve en las imágenes {#imagenes}

Las imágenes no las hemos descrito nosotros: aquí va lo que han contado otros sitios.

- **Wowhead** ([3 de diciembre](${WH})) habla de una banda de 10 **de temática pirata** y dice que las imágenes podrían mostrar jefes como un **ogro** y un **capitán pirata enano**: "podrían", porque nada lleva nombre.
- **Out of Games** ([artículo](${OOG})) describe una temática pirata muy clara, con muchos personajes con **sombrero de pirata** y un pirata **montado en un loro**, en imágenes que presenta como desarrollo temprano.
- **GamesRadar+** menciona **barcos y muelles**, e **IGN** un ogro con una gran arma de fuego.

En los comentarios de Wowhead los jugadores apuntan a lugares como **Booty Bay** o **Plunder Isle**: son suposiciones, Blizzard no ha nombrado ningún lugar.

## Lo que Blizzard no dijo {#no-dicho}

- **Nombre**: ninguno.
- **Zona**: ninguna.
- **Fecha o actualización**: ninguna.
- **Botín, jefes y dificultad**: nada oficial; los nombres que circulan salen de mirar las imágenes.

## Cuándo podría llegar {#cuando}

**No** es una de las bandas del 9 de diciembre, que son Barrow Deeps (10 jugadores), Hyjal Summit (20) y Onyxia's Lair (40): los detalles están en nuestro artículo sobre la [apertura de las bandas](/es/news/raids-go-live-december-9-time-weekly-reset-drakefire-amulet).

Antes del lanzamiento Blizzard marcó un ritmo de aproximadamente **una gran actualización cada cuatro meses**, con bandas y temporadas JcJ ([nuestro artículo sobre el ritmo](/es/news/blizzard-layering-cadence-dual-spec)), y Wowhead sitúa la próxima actualización en la **primavera de 2027** ([PTR en el launcher](/es/news/wow-forever-ptr-battle-net-launcher-next-content-update)). **Nuestra lectura**, no una declaración de Blizzard: la banda pirata forma parte de una actualización posterior, quizá la siguiente. Actualizaremos el artículo cuando Blizzard dé un nombre o una fecha.`,
  ),
  faq: {
    en: [
      {
        q: "Is there a pirate raid in WoW Forever?",
        a: "One is in development. At the end of podcast 9 on 3 December 2026 Blizzard teased an unannounced 10-player raid, and the footage shows a pirate theme according to Wowhead and other sites. It has no name or date yet.",
      },
      {
        q: "When does the WoW Forever pirate raid come out?",
        a: "Blizzard has not said. It is not one of the raids opening on 9 December 2026; Blizzard aims for a major update about every four months, and Wowhead places the next one in spring 2027.",
      },
      {
        q: "How many players is the new WoW Forever raid for?",
        a: "Ten. Senior Game Designer Rowan Ryder said it is a 10-player raid and that this was all he was allowed to say.",
      },
      {
        q: "Is the WoW Forever pirate raid in Booty Bay?",
        a: "Unknown. Booty Bay and Plunder Isle are player guesses; Blizzard has given no name or location for the raid.",
      },
    ],
    it: [
      {
        q: "C'è un'incursione pirata in WoW Forever?",
        a: "Ce n'è una in lavorazione. Alla fine del podcast 9 del 3 dicembre 2026 Blizzard ha mostrato un teaser di un'incursione da 10 non ancora annunciata, e secondo Wowhead e altri siti il filmato ha un tema pirata. Non ha ancora nome né data.",
      },
      {
        q: "Quando esce l'incursione pirata di WoW Forever?",
        a: "Blizzard non l'ha detto. Non è fra le incursioni che aprono il 9 dicembre 2026; Blizzard punta a un aggiornamento importante ogni quattro mesi circa, e Wowhead colloca il prossimo nella primavera del 2027.",
      },
      {
        q: "Per quanti giocatori è la nuova incursione di WoW Forever?",
        a: "Dieci. Il Senior Game Designer Rowan Ryder ha detto che è un'incursione da 10 giocatori e che non poteva dire altro.",
      },
      {
        q: "L'incursione pirata di WoW Forever è a Booty Bay?",
        a: "Non si sa. Booty Bay e Plunder Isle sono ipotesi dei giocatori; Blizzard non ha dato né il nome né il luogo dell'incursione.",
      },
    ],
    es: [
      {
        q: "¿Hay una banda pirata en WoW Forever?",
        a: "Hay una en desarrollo. Al final del pódcast 9 del 3 de diciembre de 2026 Blizzard enseñó un avance de una banda de 10 sin anunciar, y según Wowhead y otros sitios las imágenes tienen temática pirata. Aún no tiene nombre ni fecha.",
      },
      {
        q: "¿Cuándo sale la banda pirata de WoW Forever?",
        a: "Blizzard no lo ha dicho. No está entre las bandas que abren el 9 de diciembre de 2026; Blizzard apunta a una gran actualización cada cuatro meses aproximadamente, y Wowhead sitúa la próxima en la primavera de 2027.",
      },
      {
        q: "¿Para cuántos jugadores es la nueva banda de WoW Forever?",
        a: "Diez. El Senior Game Designer Rowan Ryder dijo que es una banda de 10 jugadores y que no podía decir nada más.",
      },
      {
        q: "¿La banda pirata de WoW Forever está en Booty Bay?",
        a: "No se sabe. Booty Bay y Plunder Isle son suposiciones de los jugadores; Blizzard no ha dado ni el nombre ni el lugar de la banda.",
      },
    ],
  },
};

export default item;
