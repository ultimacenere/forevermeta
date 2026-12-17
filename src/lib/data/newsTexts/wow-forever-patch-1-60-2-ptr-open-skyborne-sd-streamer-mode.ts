import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * PTR della patch 1.60.2 aperto. Fonti, lette il 16/12/2026 mattina:
 * - post di Kaivax "The WoW Forever Patch 1.60.2 Public Test Realm" (topic US 2452142, 16/12 00:04 UTC);
 * - Warcraft Tavern (Luxrah), 16/12: Skyborne in SD nella creazione del personaggio e Streamer Mode nelle opzioni;
 * - Wowhead 384253: forme da Druido in SD e nuovi totem, estratti dai file (datamining). Attribuiti.
 * Lasciati fuori: indizi su Hardcore e Self-Found (solo social), tre cavalcature (un solo sito). Nessuna nota ufficiale.
 * Aggiornata il 17/12: prime note di sviluppo (topic US 2453136, 16/12 21:18 UTC), Hardcore aperto sul PTR.
 */
const POST = "https://us.forums.blizzard.com/en/wow/t/the-wow-forever-patch-1602-public-test-realm/2452142";
const WT_SD = "https://www.warcrafttavern.com/forever/news/wow-forever-patch-1-60-2-is-on-the-ptr-includes-skyborne-sd-models/";
const WT_STREAMER = "https://www.warcrafttavern.com/forever/news/new-streamer-mode-options-available-on-the-wow-forever-ptr/";
const WH_SD = "https://www.wowhead.com/forever/news/sd-models-for-skyborne-and-skyborne-druid-forms-revealed-on-forever-ptr-384253";
const LAUNCHER_SLUG = "wow-forever-ptr-battle-net-launcher-next-content-update";
const SKYBORNE_SLUG = "skyborne-visual-updates-standard-definition";
const PODCAST_SLUG = "podcast-episode-10-new-level-60-zone-druid-shaman-talents-2027";
const MAJOR_SLUG = "major-update-preview-2027-ion-hazzikostas-after-eclipse";
const HARDCORE_SLUG = "wow-forever-hardcore-ruleset-release-date-february-4-self-found-ptr";
const DEV_NOTES = "https://us.forums.blizzard.com/en/wow/t/ptr-patch-1602-development-notes/2453136";

const item: NewsItem = {
  slug: "wow-forever-patch-1-60-2-ptr-open-skyborne-sd-streamer-mode",
  date: "2026-12-16",
  updated: "2026-12-17",
  source: "blizzard",
  topic: "news",
  url: POST,
  image: media.newsPtrOpen.src,
  imageAlt: media.newsPtrOpen.alt,
  guides: ["wow-forever-release-date", "wow-forever-races-classes"],
  title: n(
    "WoW Forever patch 1.60.2 is on the PTR: how to get in, SD Skyborne models and a Streamer Mode",
    "La patch 1.60.2 di WoW Forever è sul PTR: come entrare, Skyborne in SD e Streamer Mode",
    "El parche 1.60.2 de WoW Forever ya está en el PTR: cómo entrar, célicos en SD y Streamer Mode",
  ),
  metaTitle: n(
    "WoW Forever 1.60.2 PTR is open: how to join",
    "WoW Forever 1.60.2, PTR aperto: come entrare",
    "WoW Forever 1.60.2: PTR abierto y cómo entrar",
  ),
  summary: n(
    "Blizzard has opened the Public Test Realm (PTR) for WoW Forever patch 1.60.2, the first since the game launched. To join, pick WoW Forever in the Battle.net app, change the game version to PTR (WoW: Forever) and install the separate client. The first development notes, on 16 December, opened the Hardcore ruleset for testing; full patch notes are still missing. Players have already found standard-definition models for the Skyborne and a new Streamer Mode in the options. No release date has been given.",
    "Blizzard ha aperto il Public Test Realm (PTR) della patch 1.60.2 di WoW Forever, il primo dall'uscita del gioco. Per entrare si sceglie WoW Forever nell'app Battle.net, si cambia la versione in PTR (WoW: Forever) e si installa il client separato. Le prime note di sviluppo, il 16 dicembre, hanno aperto al test il set di regole Hardcore; le note complete della patch mancano ancora. Intanto i giocatori hanno trovato i modelli in definizione standard degli Skyborne e una nuova Streamer Mode nelle opzioni. Non c'è una data di uscita.",
    "Blizzard ha abierto el Public Test Realm (PTR) del parche 1.60.2 de WoW Forever, el primero desde la salida del juego. Para entrar, elige WoW Forever en la aplicación de Battle.net, cambia la versión a PTR (WoW: Forever) e instala el cliente aparte. Las primeras notas de desarrollo, el 16 de diciembre, abrieron a pruebas el conjunto Hardcore; las notas completas del parche aún faltan. Los jugadores ya han encontrado los modelos en definición estándar de los célicos y un nuevo Streamer Mode en las opciones. No hay fecha de salida.",
  ),
  description: n(
    "The WoW Forever 1.60.2 PTR is open: how to install it from Battle.net, what players found (SD Skyborne, Streamer Mode) and what is still unknown.",
    "Il PTR di WoW Forever 1.60.2 è aperto: come installarlo da Battle.net, cosa hanno trovato i giocatori (Skyborne SD, Streamer Mode) e cosa manca.",
    "El PTR de WoW Forever 1.60.2 está abierto: cómo instalarlo desde Battle.net, qué han visto los jugadores (célicos SD, Streamer Mode) y qué falta.",
  ),
  highlights: {
    en: [
      { label: "How to join", text: "Battle.net, WoW Forever, version PTR (WoW: Forever)", anchor: "how-to-join" },
      { label: "Skyborne", text: "SD models in character creation", anchor: "skyborne-sd" },
      { label: "Streamer Mode", text: "hides private details in chat and names", anchor: "streamer-mode" },
      { label: "Patch notes", text: "only Hardcore so far, full notes still missing", anchor: "unknown" },
    ],
    it: [
      { label: "Come entrare", text: "Battle.net, WoW Forever, versione PTR (WoW: Forever)", anchor: "come-entrare" },
      { label: "Skyborne", text: "modelli SD nella creazione del personaggio", anchor: "skyborne-sd" },
      { label: "Streamer Mode", text: "nasconde i dati privati in chat e nei nomi", anchor: "streamer-mode" },
      { label: "Note della patch", text: "per ora solo Hardcore, note complete ancora assenti", anchor: "non-sappiamo" },
    ],
    es: [
      { label: "Cómo entrar", text: "Battle.net, WoW Forever, versión PTR (WoW: Forever)", anchor: "como-entrar" },
      { label: "Célicos", text: "modelos SD en la creación de personaje", anchor: "celicos-sd" },
      { label: "Streamer Mode", text: "oculta datos privados en el chat y los nombres", anchor: "streamer-mode" },
      { label: "Notas del parche", text: "por ahora solo Hardcore, faltan las notas completas", anchor: "no-sabemos" },
    ],
  },
  body: n(
    `Kaivax, Community Manager at Blizzard, [announced the opening](${POST}) on 16 December at 00:04 UTC (01:04 CET), still 15 December in the Americas. The PTR had [appeared in the launcher](/en/news/${LAUNCHER_SLUG}) on 30 November, but its servers were not open yet.

## How to join the WoW Forever PTR {#how-to-join}

1. Open the **Battle.net** app and go to the **WoW Forever** page.
2. Change the game version to **PTR (WoW: Forever)**.
3. Install it: the PTR has **its own client**, separate from the live game.

A PTR is a test server where an update can be tried before release. Expect bugs, and do not treat anything you see there as final.

## Skyborne in standard definition {#skyborne-sd}

[Warcraft Tavern](${WT_SD}) logged in and found that Skyborne characters can now be created with **SD models**. Until now the Skyborne only existed in HD; Blizzard had [promised SD models for early 2027](/en/news/${SKYBORNE_SLUG}), Druid forms included.

[Wowhead](${WH_SD}) has also published SD versions of the Skyborne Bear, Cat, Moonkin and Travel Forms, plus new Shaman totems. The Druid forms come from datamining, so they may still change.

## Streamer Mode {#streamer-mode}

A new group of streaming options sits under Accessibility, in the Interface section. [According to Warcraft Tavern](${WT_STREAMER}), turning on **Streamer Mode** activates privacy settings for the chat window and player names. It is meant for anyone who shows their screen to others.

## What we do not know yet {#unknown}

- **What else is in 1.60.2.** Blizzard only says that more details are coming very soon.
- **When it goes live.** There is no date.
- **Whether this is the big spring update.** In [podcast 10](/en/news/${PODCAST_SLUG}) the developers talked about a new outdoor zone for level 60 in the next patch, and a [major update](/en/news/${MAJOR_SLUG}) will be shown in 2027. The PTR post does not mention either.

We have not tried the PTR ourselves. We will update this article when the official notes arrive.

**Update of 17 December 2026.** The first [development notes](${DEV_NOTES}) came out on 16 December at 21:18 UTC, and they are about one thing: the **Hardcore ruleset is open on the PTR** for an early test. The same day Blizzard set the [Hardcore launch for 4 February 2027](/en/news/${HARDCORE_SLUG}). Full patch notes for 1.60.2 and a release date are still missing.`,
    `Kaivax, Community Manager di Blizzard, [ha annunciato l'apertura](${POST}) il 16 dicembre all'1:04 italiana, quando in America era ancora il 15. La voce PTR era [comparsa nel launcher](/it/news/${LAUNCHER_SLUG}) il 30 novembre, ma i server non erano ancora aperti.

## Come entrare nel PTR di WoW Forever {#come-entrare}

1. Apri l'app **Battle.net** e vai alla pagina di **WoW Forever**.
2. Cambia la versione del gioco in **PTR (WoW: Forever)**.
3. Installala: il PTR ha **un client suo**, separato dal gioco normale.

Un PTR è un server di prova, dove un aggiornamento si può provare prima dell'uscita. Ci saranno bug, e niente di quello che si vede lì è definitivo.

## Skyborne in definizione standard {#skyborne-sd}

[Warcraft Tavern](${WT_SD}) è entrato e ha visto che gli Skyborne si possono creare con i **modelli SD**. Finora esistevano solo in HD; Blizzard aveva [promesso i modelli SD per l'inizio del 2027](/it/news/${SKYBORNE_SLUG}), forme da Druido comprese.

[Wowhead](${WH_SD}) ha pubblicato anche le versioni SD di Bear, Cat, Moonkin e Travel Form degli Skyborne e nuovi totem dello Sciamano. Le forme da Druido vengono dal datamining, cioè dai file del gioco: possono ancora cambiare.

## Streamer Mode {#streamer-mode}

Nelle opzioni, sotto Accessibility, la sezione Interface ha un nuovo gruppo di voci per chi trasmette. [Secondo Warcraft Tavern](${WT_STREAMER}), attivando **Streamer Mode** scattano impostazioni di privacy per la chat e i nomi dei giocatori. Serve a chi mostra il proprio schermo ad altri.

## Cosa non sappiamo ancora {#non-sappiamo}

- **Cos'altro c'è nella 1.60.2.** Blizzard dice solo che i dettagli arriveranno molto presto.
- **Quando esce.** Non c'è una data.
- **Se è il grande aggiornamento di primavera.** Nel [podcast 10](/it/news/${PODCAST_SLUG}) gli sviluppatori hanno parlato di una nuova zona all'aperto per il livello 60 nella prossima patch, e nel 2027 verrà mostrato un [grande aggiornamento](/it/news/${MAJOR_SLUG}). Il post sul PTR non cita né l'una né l'altro.

Noi non abbiamo provato il PTR. Aggiorneremo l'articolo quando usciranno le note ufficiali.

**Aggiornamento del 17 dicembre 2026.** Le prime [note di sviluppo](${DEV_NOTES}) sono uscite il 16 dicembre alle 22:18 italiane e parlano di una cosa sola: il **set di regole Hardcore è aperto sul PTR** per un primo test. Lo stesso giorno Blizzard ha fissato il [lancio di Hardcore al 4 febbraio 2027](/it/news/${HARDCORE_SLUG}). Mancano ancora le note complete della 1.60.2 e la data di uscita.`,
    `Kaivax, Community Manager de Blizzard, [anunció la apertura](${POST}) el 16 de diciembre a las 00:04 UTC (01:04 CET), cuando en América aún era día 15. La entrada del PTR había [aparecido en el launcher](/es/news/${LAUNCHER_SLUG}) el 30 de noviembre, pero los servidores aún no estaban abiertos.

## Cómo entrar en el PTR de WoW Forever {#como-entrar}

1. Abre la aplicación de **Battle.net** y ve a la página de **WoW Forever**.
2. Cambia la versión del juego a **PTR (WoW: Forever)**.
3. Instálala: el PTR tiene **su propio cliente**, separado del juego normal.

Un PTR es un servidor de pruebas donde se puede probar una actualización antes de su salida. Habrá errores, y nada de lo que se ve allí es definitivo.

## Célicos en definición estándar {#celicos-sd}

[Warcraft Tavern](${WT_SD}) entró y comprobó que ya se pueden crear célicos con los **modelos SD**. Hasta ahora solo existían en HD; Blizzard había [prometido los modelos SD para principios de 2027](/es/news/${SKYBORNE_SLUG}), formas de druida incluidas.

[Wowhead](${WH_SD}) ha publicado también las versiones SD de Bear, Cat, Moonkin y Travel Form de los célicos, además de nuevos tótems de Chamán. Las formas de druida vienen del datamining, es decir, de los archivos del juego: aún pueden cambiar.

## Streamer Mode {#streamer-mode}

En las opciones, dentro de Accessibility, la sección Interface tiene un nuevo grupo para quien retransmite. [Según Warcraft Tavern](${WT_STREAMER}), al activar **Streamer Mode** se aplican ajustes de privacidad al chat y a los nombres de los jugadores. Sirve a quien enseña su pantalla a otros.

## Lo que aún no sabemos {#no-sabemos}

- **Qué más trae la 1.60.2.** Blizzard solo dice que los detalles llegarán muy pronto.
- **Cuándo sale.** No hay fecha.
- **Si es la gran actualización de primavera.** En el [pódcast 10](/es/news/${PODCAST_SLUG}) los desarrolladores hablaron de una nueva zona exterior de nivel 60 en el próximo parche, y en 2027 se mostrará una [gran actualización](/es/news/${MAJOR_SLUG}). El mensaje del PTR no menciona ninguna de las dos.

Nosotros no hemos probado el PTR. Actualizaremos el artículo cuando salgan las notas oficiales.

**Actualización del 17 de diciembre de 2026.** Las primeras [notas de desarrollo](${DEV_NOTES}) salieron el 16 de diciembre a las 21:18 UTC (22:18 CET) y tratan de una sola cosa: el **conjunto Hardcore está abierto en el PTR** para una primera prueba. Ese mismo día Blizzard fijó el [lanzamiento de Hardcore el 4 de febrero de 2027](/es/news/${HARDCORE_SLUG}). Siguen faltando las notas completas de la 1.60.2 y la fecha de salida.`,
  ),
  faq: {
    en: [
      {
        q: "How do I play on the WoW Forever PTR?",
        a: "In the Battle.net app choose WoW Forever, change the game version to PTR (WoW: Forever) and install its separate client. Blizzard opened it on 15 December 2026, US time.",
      },
      {
        q: "What is in WoW Forever patch 1.60.2?",
        a: "Blizzard has not published the notes yet. On the PTR, Warcraft Tavern found standard-definition models for the Skyborne and a new Streamer Mode in the options.",
      },
      {
        q: "When does WoW Forever patch 1.60.2 come out?",
        a: "There is no date. As of 16 December 2026 the patch is only on the PTR, and Blizzard says more details are coming very soon.",
      },
    ],
    it: [
      {
        q: "Come si gioca sul PTR di WoW Forever?",
        a: "Nell'app Battle.net si sceglie WoW Forever, si cambia la versione in PTR (WoW: Forever) e si installa il client separato. Blizzard l'ha aperto il 15 dicembre 2026, ora americana.",
      },
      {
        q: "Cosa c'è nella patch 1.60.2 di WoW Forever?",
        a: "Blizzard non ha ancora pubblicato le note. Sul PTR Warcraft Tavern ha trovato i modelli in definizione standard degli Skyborne e una nuova Streamer Mode nelle opzioni.",
      },
      {
        q: "Quando esce la patch 1.60.2 di WoW Forever?",
        a: "Non c'è una data. Al 16 dicembre 2026 la patch è solo sul PTR, e Blizzard dice che i dettagli arriveranno molto presto.",
      },
    ],
    es: [
      {
        q: "¿Cómo se juega en el PTR de WoW Forever?",
        a: "En la aplicación de Battle.net elige WoW Forever, cambia la versión a PTR (WoW: Forever) e instala su cliente aparte. Blizzard lo abrió el 15 de diciembre de 2026, hora de América.",
      },
      {
        q: "¿Qué trae el parche 1.60.2 de WoW Forever?",
        a: "Blizzard aún no ha publicado las notas. En el PTR, Warcraft Tavern encontró los modelos en definición estándar de los célicos y un nuevo Streamer Mode en las opciones.",
      },
      {
        q: "¿Cuándo sale el parche 1.60.2 de WoW Forever?",
        a: "No hay fecha. A 16 de diciembre de 2026 el parche solo está en el PTR, y Blizzard dice que los detalles llegarán muy pronto.",
      },
    ],
  },
};

export default item;
