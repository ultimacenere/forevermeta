import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Apertura delle incursioni (9/12/2026 15:00 PST) e primo world first. Fonti, lette il 10/12 mattina:
 * - articolo Blizzard News 24320506 "World of Warcraft: Forever Raids Now Live!" (9/12): tre incursioni, dimensioni,
 *   orari del reset settimanale per regione, Drakefire Amulet;
 * - Wowhead (Jezartroz, 9/12 21:39 CST = 04:39 in Italia del 10/12), 384174: Vexillum primo a finire Hyjal Summit
 *   (The Wild King), Numen tra gli inseguitori, Barrow Deeps non ancora finito;
 * - Wowhead (Squishei, 9/12) 384170 e 384172: reputazione con i Watchers dai nemici normali di Barrow Deeps fino a
 *   Friendly (da 5 a 40 a uccisione), anello a Friendly con una missione che chiede 8 Enchanted Thorium Bar;
 * - Wowhead (Squishei, 9/12 23:45 CST) 384176: riavvio d'emergenza dei reami per un "problema critico", 2:00 ET.
 * Le cose di Wowhead non sono nella nota Blizzard: attribuite a Wowhead. Il primo Onyxia uccisa compare solo su
 * tracker dei fan: non lo riportiamo.
 */
const ARTICLE = "https://news.blizzard.com/en-us/article/24320506/world-of-warcraft-forever-raids-now-live";
const WH_WF = "https://www.wowhead.com/forever/news/world-first-hyjal-summit-cleared-by-vexillum-in-wow-forever-384174";
const WH_REP =
  "https://www.wowhead.com/forever/news/farm-reputation-with-trash-runs-to-unlock-later-raid-bosses-faster-in-wow-384170";
const WH_RING =
  "https://www.wowhead.com/forever/news/earn-new-rings-from-barrow-deeps-reputation-farming-in-wow-forever-384172";
const WH_MAINT = "https://www.wowhead.com/forever/news/emergency-realm-maintenance-tonight-for-wow-forever-384176";
const RAIDS_SLUG = "raids-go-live-december-9-time-weekly-reset-drakefire-amulet";
const VIDEO_SLUG = "first-raids-video-barrow-deeps-brooch-wardens-onyxia-unchanged";
const STORY_SLUG = "road-to-eternity-short-story-blackthorne-wild-king-hyjal";
const HOTFIX_SLUG = "hotfixes-december-9-world-buffs-all-capital-cities-darkmoon-decks";

const item: NewsItem = {
  slug: "raids-live-hyjal-summit-world-first-vexillum-watchers-reputation",
  date: "2026-12-09",
  source: "blizzard",
  topic: "news",
  url: ARTICLE,
  image: media.newsRaidsLive.src,
  imageAlt: media.newsRaidsLive.alt,
  guides: ["wow-forever-zones-dungeons-raids", "wow-forever-level-60-endgame"],
  title: n(
    "WoW Forever raids are live: Vexillum takes the Hyjal Summit world first in under five hours",
    "Incursioni di WoW Forever aperte: Vexillum fa il world first di Hyjal Summit in meno di cinque ore",
    "Las bandas de WoW Forever ya están abiertas: Vexillum logra el world first de Hyjal Summit",
  ),
  metaTitle: n(
    "WoW Forever raids live: Hyjal Summit world first",
    "Incursioni WoW Forever: world first di Hyjal Summit",
    "Bandas de WoW Forever: world first de Hyjal Summit",
  ),
  summary: n(
    "The three World of Warcraft: Forever raids, Barrow Deeps (10 players, 8 bosses), Hyjal Summit (20 players, 13 bosses) and Onyxia's Lair (40 players), opened on 9 December 2026 at 15:00 PST, midnight in Italy and Spain. According to Wowhead, the guild Vexillum was the first in the world to clear Hyjal Summit by killing The Wild King, in less than five hours, while Barrow Deeps was still uncleared. In Barrow Deeps, normal enemies give reputation with the Watchers up to Friendly.",
    "Le tre incursioni di World of Warcraft: Forever, Barrow Deeps (10 giocatori, 8 boss), Hyjal Summit (20 giocatori, 13 boss) e Onyxia's Lair (40 giocatori), hanno aperto il 9 dicembre 2026 alle 15:00 PST, la mezzanotte in Italia. Secondo Wowhead la gilda Vexillum è stata la prima al mondo a finire Hyjal Summit uccidendo The Wild King, in meno di cinque ore, mentre Barrow Deeps non era ancora stata completata. In Barrow Deeps i nemici normali danno reputazione con i Watchers fino a Friendly.",
    "Las tres bandas de World of Warcraft: Forever, Barrow Deeps (10 jugadores, 8 jefes), Hyjal Summit (20 jugadores, 13 jefes) y Onyxia's Lair (40 jugadores), abrieron el 9 de diciembre de 2026 a las 15:00 PST, medianoche en España peninsular. Según Wowhead, la hermandad Vexillum fue la primera del mundo en completar Hyjal Summit al matar a The Wild King, en menos de cinco horas, mientras Barrow Deeps seguía sin completarse. En Barrow Deeps los enemigos normales dan reputación con los Watchers hasta Amistoso (Friendly).",
  ),
  description: n(
    "WoW Forever raids opened on 9 December 2026: Barrow Deeps, Hyjal Summit and Onyxia. Vexillum got the Hyjal world first; Watchers reputation explained.",
    "Incursioni di WoW Forever aperte il 9/12/2026: Barrow Deeps, Hyjal Summit e Onyxia. World first di Hyjal a Vexillum e reputazione con i Watchers.",
    "Bandas de WoW Forever abiertas el 9/12/2026: Barrow Deeps, Hyjal Summit y Onyxia. World first de Hyjal para Vexillum y reputación con los Watchers.",
  ),
  highlights: {
    en: [
      { label: "Open", text: "three raids since 9 December, 15:00 PST", anchor: "open" },
      { label: "World first", text: "Vexillum clears Hyjal Summit, Barrow Deeps still standing", anchor: "world-first" },
      { label: "Watchers", text: "reputation from trash up to Friendly, a ring at Friendly", anchor: "watchers" },
      { label: "Emergency restart", text: "realms restarted overnight for a critical issue", anchor: "restart" },
    ],
    it: [
      { label: "Aperte", text: "tre incursioni dal 9 dicembre alle 15:00 PST", anchor: "aperte" },
      { label: "World first", text: "Vexillum finisce Hyjal Summit, Barrow Deeps resiste", anchor: "world-first" },
      { label: "Watchers", text: "reputazione dai nemici normali fino a Friendly, un anello a Friendly", anchor: "watchers" },
      { label: "Riavvio d'emergenza", text: "reami riavviati nella notte per un problema critico", anchor: "riavvio" },
    ],
    es: [
      { label: "Abiertas", text: "tres bandas desde el 9 de diciembre a las 15:00 PST", anchor: "abiertas" },
      { label: "World first", text: "Vexillum completa Hyjal Summit, Barrow Deeps resiste", anchor: "world-first" },
      { label: "Watchers", text: "reputación de enemigos normales hasta Friendly y un anillo", anchor: "watchers" },
      { label: "Reinicio urgente", text: "reinos reiniciados de madrugada por un problema crítico", anchor: "reinicio" },
    ],
  },
  body: n(
    `Blizzard confirmed it in the article [World of Warcraft: Forever Raids Now Live!](${ARTICLE}): the first raids of WoW Forever opened on **Wednesday 9 December 2026 at 15:00 PST** (midnight in Italy and Spain). We covered times, resets and the Onyxia attunement in [our raid launch article](/en/news/${RAIDS_SLUG}); here is what happened in the first night. Boss, item and faction names stay in English, as in the game.

## Three raids, all level 60 {#open}

| Raid | Where | Players | Bosses |
|---|---|---|---|
| **Barrow Deeps** | under Mount Hyjal, entrances from Mount Hyjal, Winterspring and Blackmaw Hold | 10 | 8 |
| **Hyjal Summit** | top of Mount Hyjal, near Nordrassil | 20 | 13 |
| **Onyxia's Lair** | Dustwallow Marsh | 40 | 1 |

All raids reset **once a week**, at the same time for every raid in a region: Wednesday at **05:00 CET** in Europe, Tuesday at 07:00 PST in the Americas. To enter Onyxia's Lair every player needs the **Drakefire Amulet** in their bags (it does not have to be equipped). Hyjal Summit starts with a fight against an ancient guardian and then lets the raid choose between several paths before the final bosses.

## World first: Vexillum clears Hyjal Summit {#world-first}

According to [Wowhead](${WH_WF}), the guild **Vexillum** was the first in the world to clear **Hyjal Summit**, by killing **The Wild King**, the last boss (the same figure as in Blizzard's [short story about Blackthorne](/en/news/${STORY_SLUG})). The race was close: Wowhead says **Numen** and other guilds swapped the lead several times. Wowhead's article went up at 21:39 Central time on 9 December, **less than five hours after the raids opened**, and links the logs and a video of the kill published by one of the raiders.

At that moment **Barrow Deeps** had not been cleared by anyone yet. These are not official Blizzard rankings: race results come from the guilds and from sites like Wowhead.

## Barrow Deeps: Watchers reputation from trash {#watchers}

Blizzard had already said that the last bosses of Barrow Deeps sit behind reputation with the **Watchers** (see [the raid video](/en/news/${VIDEO_SLUG})). In the first hours players found out more, [reported by Wowhead](${WH_REP}):

- you start at **Neutral**; every normal enemy in Barrow Deeps gives **5 to 40 reputation**, depending on the type, but **only up to Friendly**;
- so it pays to clear the trash **before** killing bosses, to get closer to the locked door;
- at Friendly a Watchers quest gives [a ring](${WH_RING}) in exchange for **8 Enchanted Thorium Bar**; players report more rings at Honored and higher.

Which reputation level opens the door of the final bosses has not been confirmed yet.

## Emergency realm restart {#restart}

During the first night Blizzard announced in game a **realm restart** to fix "a critical issue", scheduled at 2:00 Eastern / 23:00 Pacific, which is **08:00 in Italy on 10 December**. The Battle.net launcher estimated about an hour of downtime ([Wowhead](${WH_MAINT})). Blizzard did not say what the issue was.

The hotfixes of the same day, with world buffs in all six capitals, are in [our article on the hotfixes of 9 December](/en/news/${HOTFIX_SLUG}). For the full list of zones, dungeons and raids see our [guide](/en/guides/wow-forever-zones-dungeons-raids).`,
    `Blizzard l'ha confermato nell'articolo [World of Warcraft: Forever Raids Now Live!](${ARTICLE}): le prime incursioni di WoW Forever hanno aperto **mercoledì 9 dicembre 2026 alle 15:00 PST**, la mezzanotte in Italia. Orari, reset e sintonia per Onyxia sono nella [nostra news sull'apertura](/it/news/${RAIDS_SLUG}); qui c'è cosa è successo nella prima notte. I nomi di boss, oggetti e fazioni restano in inglese, come nel gioco.

## Tre incursioni, tutte al livello 60 {#aperte}

| Incursione | Dove | Giocatori | Boss |
|---|---|---|---|
| **Barrow Deeps** | sotto Mount Hyjal, ingressi da Mount Hyjal, Winterspring e Blackmaw Hold | 10 | 8 |
| **Hyjal Summit** | in cima a Mount Hyjal, vicino a Nordrassil | 20 | 13 |
| **Onyxia's Lair** | Dustwallow Marsh | 40 | 1 |

Tutte le incursioni si azzerano **una volta alla settimana**, alla stessa ora per tutte in una regione: in Europa il mercoledì alle **5:00** (ora italiana), nelle Americhe il martedì alle 7:00 PST. Per entrare a Onyxia's Lair ogni giocatore deve avere nella borsa la **Drakefire Amulet** (non serve indossarla). Hyjal Summit comincia con uno scontro contro un antico guardiano e poi lascia scegliere tra più percorsi prima degli ultimi boss.

## World first: Vexillum finisce Hyjal Summit {#world-first}

Secondo [Wowhead](${WH_WF}) la gilda **Vexillum** è stata la prima al mondo a finire **Hyjal Summit**, uccidendo **The Wild King**, l'ultimo boss (lo stesso personaggio del [racconto di Blizzard su Blackthorne](/it/news/${STORY_SLUG})). La corsa è stata serrata: Wowhead scrive che **Numen** e altre gilde si sono scambiate più volte il comando. L'articolo di Wowhead è uscito alle 4:39 italiane del 10 dicembre, **meno di cinque ore dopo l'apertura**, con i log e un video dell'uccisione pubblicati da uno dei giocatori della gilda.

A quell'ora **Barrow Deeps** non l'aveva ancora completata nessuno. Non sono classifiche ufficiali di Blizzard: i risultati della corsa arrivano dalle gilde e da siti come Wowhead.

## Barrow Deeps: reputazione con i Watchers dai nemici normali {#watchers}

Blizzard aveva già detto che gli ultimi boss di Barrow Deeps sono chiusi dietro la reputazione con i **Watchers** (vedi [il video sulle incursioni](/it/news/${VIDEO_SLUG})). Nelle prime ore i giocatori hanno scoperto di più, [come riporta Wowhead](${WH_REP}):

- si parte da **Neutral**; ogni nemico normale di Barrow Deeps dà **da 5 a 40 punti di reputazione**, secondo il tipo, ma **solo fino a Friendly**;
- conviene quindi ripulire i nemici normali **prima** di uccidere i boss, per avvicinarsi alla porta chiusa;
- a Friendly una missione dei Watchers dà [un anello](${WH_RING}) in cambio di **8 Enchanted Thorium Bar**; i giocatori segnalano altri anelli da Honored in su.

Quale livello di reputazione apra la porta degli ultimi boss non è ancora confermato.

## Riavvio d'emergenza dei reami {#riavvio}

Nella prima notte Blizzard ha annunciato in gioco un **riavvio dei reami** per risolvere «un problema critico», alle 2:00 della costa est americana, cioè le **8:00 italiane del 10 dicembre**. Il launcher di Battle.net stimava circa un'ora di fermo ([Wowhead](${WH_MAINT})). Blizzard non ha detto di che problema si trattasse.

Gli hotfix dello stesso giorno, con i world buff in tutte e sei le capitali, sono nella [nostra news sugli hotfix del 9 dicembre](/it/news/${HOTFIX_SLUG}). Per l'elenco completo di zone, dungeon e incursioni c'è la nostra [guida](/it/guides/wow-forever-zones-dungeons-raids).`,
    `Blizzard lo confirmó en el artículo [World of Warcraft: Forever Raids Now Live!](${ARTICLE}): las primeras bandas de WoW Forever abrieron el **miércoles 9 de diciembre de 2026 a las 15:00 PST**, medianoche en España peninsular. Horarios, reinicios y la sintonía de Onyxia están en [nuestra noticia sobre la apertura](/es/news/${RAIDS_SLUG}); aquí va lo que pasó la primera noche. Los nombres de jefes, objetos y facciones se quedan en inglés, como en el juego.

## Tres bandas, todas de nivel 60 {#abiertas}

| Banda | Dónde | Jugadores | Jefes |
|---|---|---|---|
| **Barrow Deeps** | bajo Mount Hyjal, entradas desde Mount Hyjal, Winterspring y Blackmaw Hold | 10 | 8 |
| **Hyjal Summit** | en la cima de Mount Hyjal, cerca de Nordrassil | 20 | 13 |
| **Onyxia's Lair** | Dustwallow Marsh | 40 | 1 |

Todas las bandas se reinician **una vez por semana**, a la misma hora en cada región: en Europa el miércoles a las **5:00 CET**, en América el martes a las 7:00 PST. Para entrar en Onyxia's Lair cada jugador necesita el **Drakefire Amulet** en las bolsas (no hace falta equiparlo). Hyjal Summit empieza con un combate contra un antiguo guardián y luego deja elegir entre varios caminos antes de los últimos jefes.

## World first: Vexillum completa Hyjal Summit {#world-first}

Según [Wowhead](${WH_WF}), la hermandad **Vexillum** fue la primera del mundo en completar **Hyjal Summit** al matar a **The Wild King**, el último jefe (el mismo personaje del [relato de Blizzard sobre Blackthorne](/es/news/${STORY_SLUG})). La carrera fue reñida: Wowhead cuenta que **Numen** y otras hermandades se turnaron varias veces en cabeza. El artículo de Wowhead salió a las 4:39 (hora peninsular) del 10 de diciembre, **menos de cinco horas después de la apertura**, con los registros y un vídeo de la muerte publicados por uno de sus jugadores.

A esa hora nadie había completado todavía **Barrow Deeps**. No son clasificaciones oficiales de Blizzard: los resultados de la carrera los publican las hermandades y sitios como Wowhead.

## Barrow Deeps: reputación con los Watchers {#watchers}

Blizzard ya había dicho que los últimos jefes de Barrow Deeps están cerrados tras la reputación con los **Watchers** (mira [el vídeo de las bandas](/es/news/${VIDEO_SLUG})). En las primeras horas los jugadores descubrieron más, [según Wowhead](${WH_REP}):

- se empieza en **Neutral**; cada enemigo normal de Barrow Deeps da **de 5 a 40 de reputación**, según el tipo, pero **solo hasta Friendly**;
- conviene limpiar los enemigos normales **antes** de matar jefes, para acercarse a la puerta cerrada;
- en Friendly una misión de los Watchers da [un anillo](${WH_RING}) a cambio de **8 Enchanted Thorium Bar**; los jugadores hablan de más anillos desde Honored.

Qué nivel de reputación abre la puerta de los últimos jefes aún no está confirmado.

## Reinicio urgente de los reinos {#reinicio}

La primera noche Blizzard anunció en el juego un **reinicio de los reinos** para resolver «un problema crítico», a las 2:00 de la costa este de EE. UU., las **8:00 peninsulares del 10 de diciembre**. El lanzador de Battle.net calculaba alrededor de una hora sin servicio ([Wowhead](${WH_MAINT})). Blizzard no dijo cuál era el problema.

Las correcciones del mismo día, con los world buff en las seis capitales, están en [nuestra noticia sobre las correcciones del 9 de diciembre](/es/news/${HOTFIX_SLUG}). Para la lista completa de zonas, mazmorras y bandas tienes nuestra [guía](/es/guides/wow-forever-zones-dungeons-raids).`,
  ),
  faq: {
    en: [
      {
        q: "When did the WoW Forever raids open?",
        a: "On Wednesday 9 December 2026 at 15:00 PST, midnight in Italy and Spain. Barrow Deeps (10 players), Hyjal Summit (20) and Onyxia's Lair (40) opened together, all for level 60.",
      },
      {
        q: "Who got the world first in WoW Forever?",
        a: "According to Wowhead, the guild Vexillum was the first to clear Hyjal Summit, killing The Wild King less than five hours after the raids opened. Barrow Deeps was still uncleared at that time.",
      },
      {
        q: "How do you get Watchers reputation in WoW Forever?",
        a: "By killing normal enemies in Barrow Deeps: each gives 5 to 40 reputation, but only up to Friendly. The last bosses of the raid are locked behind Watchers reputation, so it pays to clear trash first.",
      },
      {
        q: "When do WoW Forever raids reset in Europe?",
        a: "Every Wednesday at 05:00 CET, the same time for all three raids. In the Americas the reset is on Tuesday at 07:00 PST.",
      },
    ],
    it: [
      {
        q: "Quando hanno aperto le incursioni di WoW Forever?",
        a: "Mercoledì 9 dicembre 2026 alle 15:00 PST, la mezzanotte in Italia. Barrow Deeps (10 giocatori), Hyjal Summit (20) e Onyxia's Lair (40) hanno aperto insieme, tutte per il livello 60.",
      },
      {
        q: "Chi ha fatto il world first in WoW Forever?",
        a: "Secondo Wowhead la gilda Vexillum è stata la prima a finire Hyjal Summit, uccidendo The Wild King meno di cinque ore dopo l'apertura. A quell'ora Barrow Deeps non era ancora stata completata.",
      },
      {
        q: "Come si fa reputazione con i Watchers in WoW Forever?",
        a: "Uccidendo i nemici normali di Barrow Deeps: ognuno dà da 5 a 40 punti, ma solo fino a Friendly. Gli ultimi boss dell'incursione sono chiusi dietro questa reputazione, quindi conviene ripulire prima i nemici normali.",
      },
      {
        q: "Quando si azzerano le incursioni di WoW Forever in Europa?",
        a: "Ogni mercoledì alle 5:00 ora italiana, alla stessa ora per tutte e tre. Nelle Americhe il reset è il martedì alle 7:00 PST.",
      },
    ],
    es: [
      {
        q: "¿Cuándo abrieron las bandas de WoW Forever?",
        a: "El miércoles 9 de diciembre de 2026 a las 15:00 PST, medianoche en España peninsular. Barrow Deeps (10 jugadores), Hyjal Summit (20) y Onyxia's Lair (40) abrieron a la vez, todas de nivel 60.",
      },
      {
        q: "¿Quién consiguió el world first en WoW Forever?",
        a: "Según Wowhead, la hermandad Vexillum fue la primera en completar Hyjal Summit, matando a The Wild King menos de cinco horas después de la apertura. Barrow Deeps seguía sin completarse.",
      },
      {
        q: "¿Cómo se consigue reputación con los Watchers en WoW Forever?",
        a: "Matando enemigos normales en Barrow Deeps: cada uno da de 5 a 40 de reputación, pero solo hasta Friendly. Los últimos jefes de la banda están cerrados tras esta reputación, así que conviene limpiar primero.",
      },
      {
        q: "¿Cuándo se reinician las bandas de WoW Forever en Europa?",
        a: "Cada miércoles a las 5:00 CET, a la misma hora para las tres. En América el reinicio es el martes a las 7:00 PST.",
      },
    ],
  },
};
export default item;
