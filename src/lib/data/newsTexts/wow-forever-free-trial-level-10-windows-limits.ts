import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Prova gratuita di WoW Forever, annunciata da Blizzard il 9/12/2026. Fonti, lette il 13/12 mattina:
 * - pagina del Battle.net Shop (US e EU, anche in italiano): solo PC Windows, nove classi, livello 10, requisiti;
 * - articolo 3226 dell'assistenza Blizzard "World of Warcraft Free Trial Limitations": tabella dei limiti;
 * - annuncio dell'account @Warcraft su X del 9/12 (letto attraverso Icy Veins, che lo riporta per intero).
 * "Circa un'ora" è la stima di giocatori sul forum riportata da Icy Veins: attribuita, non verificata da noi.
 * Gli Skyborne: il Shop chiede l'Heroic Pack per giocarli, la pagina della prova non ne parla.
 */
const SHOP_US = "https://us.shop.battle.net/en-us/product/wow-forever-free-trial";
const SHOP_IT = "https://eu.shop.battle.net/it-it/product/wow-forever-free-trial";
const SHOP_ES = "https://eu.shop.battle.net/es-es/product/wow-forever-free-trial";
const LIMITS = "https://support.blizzard.com/article/3226";
const TWEET = "https://x.com/Warcraft/status/2130769456657740172";
const ICY = "https://www.icy-veins.com/wow-forever/news/players-can-now-try-wow-forever-free-but-level-10-comes-fast/";

const item: NewsItem = {
  slug: "wow-forever-free-trial-level-10-windows-limits",
  date: "2026-12-13",
  source: "blizzard",
  topic: "news",
  url: SHOP_US,
  image: media.newsFreeTrial.src,
  imageAlt: media.newsFreeTrial.alt,
  guides: ["wow-forever-editions-prices", "what-is-wow-forever", "wow-forever-races-classes"],
  title: n(
    "WoW Forever free trial: play up to level 10 on Windows without a subscription, and what the limits are",
    "WoW Forever gratis fino al livello 10: come funziona la prova su Windows e quali limiti ha",
    "WoW Forever gratis hasta el nivel 10: cómo funciona la prueba en Windows y qué límites tiene",
  ),
  metaTitle: n(
    "WoW Forever free trial: level 10 cap and limits",
    "WoW Forever gratis: prova fino al livello 10",
    "WoW Forever gratis: prueba hasta el nivel 10",
  ),
  summary: n(
    "WoW Forever has had a free trial since 9 December 2026: you can play all nine classes up to level 10, with no subscription or Game Time, on Windows PC only. Trial accounts can hold up to 100 gold and cannot trade, use mail or the Auction House, join a guild or form a party. Adding a subscription or Game Time removes the limits, and you pick up where you left off.",
    "Dal 9 dicembre 2026 WoW Forever ha una prova gratuita: si giocano tutte e nove le classi fino al livello 10, senza abbonamento né tempo di gioco, solo su PC Windows. Chi è in prova può avere al massimo 100 monete d'oro e non può scambiare oggetti, usare posta e casa d'aste, entrare in una gilda o formare un gruppo. Con l'abbonamento o il tempo di gioco i limiti cadono e si riprende da dove si era rimasti.",
    "Desde el 9 de diciembre de 2026 WoW Forever tiene una prueba gratuita: se juegan las nueve clases hasta el nivel 10, sin suscripción ni tiempo de juego, solo en PC con Windows. Las cuentas de prueba pueden tener hasta 100 de oro y no pueden comerciar, usar el correo o la casa de subastas, entrar en una hermandad ni formar grupo. Con suscripción o tiempo de juego desaparecen los límites y sigues donde lo dejaste.",
  ),
  description: n(
    "How the WoW Forever free trial works: all nine classes up to level 10, Windows PC only, 100 gold cap, no trading or guilds, and how to lift the limits.",
    "Come funziona la prova gratuita di WoW Forever: nove classi fino al livello 10, solo PC Windows, 100 monete d'oro, niente scambi né gilde.",
    "Cómo funciona la prueba gratuita de WoW Forever: nueve clases hasta el nivel 10, solo PC con Windows, 100 de oro, sin comercio ni hermandades.",
  ),
  highlights: {
    en: [
      { label: "What", text: "all nine classes up to level 10, no subscription", anchor: "what" },
      { label: "Where", text: "Windows PC only, with the Battle.net app", anchor: "start" },
      { label: "Limits", text: "100 gold, no trading, mail, Auction House or guilds", anchor: "limits" },
      { label: "Friends", text: "you can be invited to a party, not form one", anchor: "friends" },
      { label: "Afterwards", text: "a subscription or Game Time lifts the limits", anchor: "after" },
    ],
    it: [
      { label: "Cosa", text: "tutte e nove le classi fino al livello 10, senza abbonamento", anchor: "cosa" },
      { label: "Dove", text: "solo su PC Windows, con l'app di Battle.net", anchor: "iniziare" },
      { label: "Limiti", text: "100 monete d'oro, niente scambi, posta, casa d'aste o gilde", anchor: "limiti" },
      { label: "Amici", text: "si può essere invitati in un gruppo, non formarlo", anchor: "amici" },
      { label: "Dopo", text: "abbonamento o tempo di gioco tolgono i limiti", anchor: "dopo" },
    ],
    es: [
      { label: "Qué", text: "las nueve clases hasta el nivel 10, sin suscripción", anchor: "que" },
      { label: "Dónde", text: "solo en PC con Windows, con la aplicación de Battle.net", anchor: "empezar" },
      { label: "Límites", text: "100 de oro, sin comercio, correo, subastas ni hermandades", anchor: "limites" },
      { label: "Amigos", text: "pueden invitarte a un grupo, pero no puedes formarlo", anchor: "amigos" },
      { label: "Después", text: "la suscripción o el tiempo de juego quitan los límites", anchor: "despues" },
    ],
  },
  body: n(
    `Blizzard [announced the trial on X](${TWEET}) on 9 December 2026, the same day the first raids opened. The details are on two official pages: the [Battle.net Shop](${SHOP_US}) and the support article on [Free Trial limitations](${LIMITS}). We read both on 13 December.

## What the free trial includes {#what}

You can create characters of **any of the nine classes** and play them **up to level 10**, without a subscription or Game Time. Blizzard gives no end date for the offer and mentions no time limit: what stops you is the level.

The trial is for **WoW Forever only**. WoW Classic Era, Hardcore, Anniversary and Mists of Pandaria have none, while modern World of Warcraft keeps its own, which goes up to level 20.

The shop page does not mention the **Skyborne**. That race and its starting zone, Zephras Isle, need at least the Skyborne Heroic Pack, as our [guide to editions and prices](/en/guides/wow-forever-editions-prices) explains, so count on the other races for a free start.

## How to start {#start}

1. Create a Battle.net account, or use the one you have.
2. Open the [trial page on the shop](${SHOP_US}) and choose "Play For Free": it downloads the Windows installer.
3. Install the game through the Battle.net app and create your character.

You need **Windows 10 64-bit or later**, 8 GB of RAM, a DirectX 12 graphics card with 4 GB and **128 GB free on an SSD**. There is no trial on Mac. On the PvP rulesets, the balance between factions may stop you from creating a character on one side: the [ruleset guide](/en/guides/wow-forever-rulesets) helps you choose.

## The limits of a trial account {#limits}

| | WoW Forever trial |
| --- | --- |
| **Level** | up to 10 |
| **Gold** | up to 100 |
| **Trading, mail, Auction House** | no |
| **Guilds** | you cannot join or create one |
| **Parties** | by invitation only |
| **Chat** | friends, Party and /say only |
| **Whispers** | to in-game friends only |
| **In-game voice chat** | no |
| **Realm, faction, name or race change** | no |

Two details save a support ticket. The **Social panel is blank** during the Forever trial, and Blizzard says this is intended. And characters **10 or more levels above you** do not see what you write in /say.

## Playing with a friend {#friends}

You can play together, but **your friend has to send the invitation**, because a trial account cannot form a party. Your friend also cannot pass you items or gold by trade or mail. Dungeons stay out of reach: the first ones start above level 10.

## What happens after level 10 {#after}

To go on you need a **World of Warcraft subscription or Game Time**: Forever is included, and the paid editions stay optional. The shop says you pick up where you left off, so the character is not lost. After buying on the shop, the limits go away once the order shows as Complete, which **can take up to 24 hours**.

## Is level 10 enough to decide? {#enough}

Our reading: it is enough to try the look of the new Azeroth, the first quests and the feel of a class, not much more. Icy Veins reports [players on the official forums](${ICY}) who put it at about an hour of play; we have not timed it. Dungeons and most of what makes the game different come later. If you are undecided between two classes, take both to level 10 before paying: the [guide to races and classes](/en/guides/wow-forever-races-classes) shows the combinations.`,
    `Blizzard ha [annunciato la prova su X](${TWEET}) il 9 dicembre 2026, lo stesso giorno dell'apertura delle prime incursioni. I dettagli sono in due pagine ufficiali: quella del [Battle.net Shop](${SHOP_IT}), anche in italiano, e l'articolo dell'assistenza sui [limiti della prova gratuita](${LIMITS}). Le abbiamo lette entrambe il 13 dicembre.

## Cosa comprende la prova gratuita {#cosa}

Si possono creare personaggi di **tutte e nove le classi** e giocarli **fino al livello 10**, senza abbonamento né tempo di gioco. Blizzard non dà una data di fine dell'offerta e non parla di un limite di tempo: a fermare è il livello.

La prova vale **solo per WoW Forever**. WoW Classic Era, Hardcore, Anniversary e Mists of Pandaria non ce l'hanno, mentre World of Warcraft moderno ha la sua, che arriva al livello 20.

La pagina dello shop non parla degli **Skyborne**. Per giocare quella razza e la sua zona di partenza, Zephras Isle, serve almeno lo Skyborne Heroic Pack, come spiega la [guida a edizioni e prezzi](/it/guides/wow-forever-editions-prices): per iniziare gratis conviene contare sulle altre razze.

## Come si comincia {#iniziare}

1. Crea un account Battle.net, o usa quello che hai già.
2. Apri la [pagina della prova sullo shop](${SHOP_IT}) e scegli "Gioca ora": scarica il programma di installazione per Windows.
3. Installa il gioco con l'app di Battle.net e crea il personaggio.

Servono **Windows 10 a 64 bit o successivo**, 8 GB di RAM, una scheda grafica DirectX 12 da 4 GB e **128 GB liberi su un SSD**. Su Mac la prova non c'è, e tra le lingue indicate dallo shop manca l'italiano. Nei reami PvP l'equilibrio tra le fazioni può impedire di creare un personaggio da una delle due parti: per scegliere c'è la [guida ai ruleset](/it/guides/wow-forever-rulesets).

## I limiti di un account in prova {#limiti}

| | Prova di WoW Forever |
| --- | --- |
| **Livello** | fino al 10 |
| **Oro** | fino a 100 monete |
| **Scambi, posta, casa d'aste** | no |
| **Gilde** | non si può entrare né crearne una |
| **Gruppi** | solo su invito |
| **Chat** | solo amici, gruppo e /say |
| **Messaggi privati** | solo agli amici in gioco |
| **Chat vocale del gioco** | no |
| **Cambio di reame, fazione, nome o razza** | no |

Due dettagli evitano una richiesta all'assistenza. Nella prova di Forever il **pannello Social è vuoto**, e Blizzard dice che è voluto. Inoltre i personaggi **di 10 o più livelli sopra il tuo** non vedono quello che scrivi in /say.

## Giocare con un amico {#amici}

Si può giocare insieme, ma **l'invito deve mandarlo l'amico**, perché un account in prova non può formare un gruppo. L'amico non può nemmeno passarti oggetti o oro con gli scambi o la posta. I dungeon restano fuori portata: i primi partono sopra il livello 10.

## Cosa succede dopo il livello 10 {#dopo}

Per andare avanti serve l'**abbonamento a World of Warcraft o il tempo di gioco**: Forever è compreso e le edizioni a pagamento restano facoltative. Secondo lo shop si riprende da dove si era rimasti, quindi il personaggio non va perso. Se si compra sullo shop, i limiti cadono quando l'ordine risulta completato: **possono volerci fino a 24 ore**.

## Dieci livelli bastano per decidere? {#bastano}

Lettura nostra: bastano per vedere l'Azeroth rinnovata, le prime missioni e come si gioca una classe, non molto di più. Icy Veins riporta la stima di [alcuni giocatori sul forum ufficiale](${ICY}), circa un'ora di gioco; noi non l'abbiamo cronometrata. I dungeon e gran parte delle novità arrivano dopo. Chi è indeciso tra due classi può portarle tutte e due al livello 10 prima di pagare: le combinazioni sono nella [guida a razze e classi](/it/guides/wow-forever-races-classes).`,
    `Blizzard [anunció la prueba en X](${TWEET}) el 9 de diciembre de 2026, el mismo día en que abrieron las primeras bandas. Los detalles están en dos páginas oficiales: la de la [tienda de Battle.net](${SHOP_ES}) y el artículo de asistencia sobre los [límites de la prueba gratuita](${LIMITS}). Las consultamos el 13 de diciembre.

## Qué incluye la prueba gratuita {#que}

Puedes crear personajes de **cualquiera de las nueve clases** y jugarlos **hasta el nivel 10**, sin suscripción ni tiempo de juego. Blizzard no da una fecha de fin de la oferta ni menciona un límite de tiempo: lo que te detiene es el nivel.

La prueba es **solo para WoW Forever**. WoW Classic Era, Hardcore, Anniversary y Mists of Pandaria no la tienen, mientras que el World of Warcraft moderno mantiene la suya, que llega al nivel 20.

La página de la tienda no menciona a los **Skyborne**. Para jugar esa raza y su zona inicial, Zephras Isle, hace falta al menos el Skyborne Heroic Pack, como explica la [guía de ediciones y precios](/es/guides/wow-forever-editions-prices): para empezar gratis, cuenta con las demás razas.

## Cómo empezar {#empezar}

1. Crea una cuenta de Battle.net o usa la que ya tienes.
2. Abre la [página de la prueba en la tienda](${SHOP_ES}) y descarga el instalador para Windows.
3. Instala el juego con la aplicación de Battle.net y crea tu personaje.

Necesitas **Windows 10 de 64 bits o posterior**, 8 GB de RAM, una tarjeta gráfica DirectX 12 de 4 GB y **128 GB libres en un SSD**. En Mac no hay prueba. En los reinos JcJ, el equilibrio entre facciones puede impedirte crear un personaje en uno de los bandos: la [guía de rulesets](/es/guides/wow-forever-rulesets) te ayuda a elegir.

## Los límites de una cuenta de prueba {#limites}

| | Prueba de WoW Forever |
| --- | --- |
| **Nivel** | hasta 10 |
| **Oro** | hasta 100 |
| **Comercio, correo, casa de subastas** | no |
| **Hermandades** | no puedes unirte ni crear una |
| **Grupos** | solo por invitación |
| **Chat** | solo amigos, grupo y /say |
| **Susurros** | solo a amigos del juego |
| **Chat de voz del juego** | no |
| **Cambio de reino, facción, nombre o raza** | no |

Dos detalles te ahorran una consulta a la asistencia. En la prueba de Forever el **panel Social aparece vacío**, y Blizzard dice que es intencionado. Además, los personajes **10 o más niveles por encima de ti** no ven lo que escribes en /say.

## Jugar con un amigo {#amigos}

Podéis jugar juntos, pero **la invitación tiene que enviarla tu amigo**, porque una cuenta de prueba no puede formar grupo. Tampoco puede pasarte objetos ni oro por comercio o correo. Las mazmorras quedan fuera de alcance: las primeras empiezan por encima del nivel 10.

## Qué pasa después del nivel 10 {#despues}

Para seguir necesitas la **suscripción a World of Warcraft o tiempo de juego**: Forever está incluido y las ediciones de pago siguen siendo opcionales. Según la tienda, sigues donde lo dejaste, así que no pierdes el personaje. Si compras en la tienda, los límites desaparecen cuando el pedido figura como completado, y eso **puede tardar hasta 24 horas**.

## ¿Bastan diez niveles para decidir? {#bastan}

Nuestra lectura: bastan para ver la Azeroth renovada, las primeras misiones y cómo se juega una clase, no mucho más. Icy Veins recoge la estimación de [algunos jugadores en el foro oficial](${ICY}), cerca de una hora de juego; nosotros no lo hemos cronometrado. Las mazmorras y gran parte de las novedades llegan después. Si dudas entre dos clases, sube las dos al nivel 10 antes de pagar: las combinaciones están en la [guía de razas y clases](/es/guides/wow-forever-races-classes).`,
  ),
  faq: {
    en: [
      {
        q: "Is WoW Forever free to play?",
        a: "Only up to level 10. Since 9 December 2026 there has been a free trial on Windows PC with all nine classes. From level 10 on you need a World of Warcraft subscription or Game Time.",
      },
      {
        q: "Can you play the WoW Forever free trial on Mac?",
        a: "No. Blizzard offers the trial on Windows PC only, with Windows 10 64-bit or later.",
      },
      {
        q: "What can't you do on a WoW Forever trial account?",
        a: "You cannot trade, use mail or the Auction House, join or create a guild, form a party or whisper players who are not your friends. Gold is capped at 100.",
      },
      {
        q: "Do you keep your character after the WoW Forever trial?",
        a: "Yes. The Battle.net Shop says you pick up where you left off once you subscribe. After a purchase the limits can take up to 24 hours to go away.",
      },
    ],
    it: [
      {
        q: "WoW Forever è gratis?",
        a: "Solo fino al livello 10. Dal 9 dicembre 2026 c'è una prova gratuita su PC Windows con tutte e nove le classi. Per andare oltre servono l'abbonamento a World of Warcraft o il tempo di gioco.",
      },
      {
        q: "La prova gratuita di WoW Forever funziona su Mac?",
        a: "No. Blizzard la offre solo su PC Windows, con Windows 10 a 64 bit o successivo.",
      },
      {
        q: "Cosa non si può fare con un account di prova di WoW Forever?",
        a: "Non si possono scambiare oggetti, usare posta e casa d'aste, entrare in una gilda o crearla, formare un gruppo o scrivere in privato a chi non è tra gli amici. L'oro si ferma a 100 monete.",
      },
      {
        q: "Dopo la prova di WoW Forever si tiene il personaggio?",
        a: "Sì. Secondo il Battle.net Shop, con l'abbonamento si continua da dove si era rimasti. Dopo l'acquisto i limiti possono restare fino a 24 ore.",
      },
    ],
    es: [
      {
        q: "¿WoW Forever es gratis?",
        a: "Solo hasta el nivel 10. Desde el 9 de diciembre de 2026 hay una prueba gratuita en PC con Windows con las nueve clases. Para seguir necesitas la suscripción a World of Warcraft o tiempo de juego.",
      },
      {
        q: "¿Se puede jugar la prueba gratuita de WoW Forever en Mac?",
        a: "No. Blizzard la ofrece solo en PC con Windows, a partir de Windows 10 de 64 bits.",
      },
      {
        q: "¿Qué no se puede hacer con una cuenta de prueba de WoW Forever?",
        a: "No puedes comerciar, usar el correo o la casa de subastas, entrar en una hermandad o crearla, formar grupo ni susurrar a quien no sea tu amigo. El oro se limita a 100.",
      },
      {
        q: "¿Se conserva el personaje después de la prueba de WoW Forever?",
        a: "Sí. Según la tienda de Battle.net, con la suscripción sigues donde lo dejaste. Tras la compra, los límites pueden tardar hasta 24 horas en desaparecer.",
      },
    ],
  },
};

export default item;
