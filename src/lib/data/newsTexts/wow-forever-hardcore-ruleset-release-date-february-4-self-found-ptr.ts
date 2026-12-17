import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Set di regole Hardcore di WoW Forever dal 4/2/2027. Fonti, lette il 17/12/2026 mattina:
 * - articolo Blizzard News 24319210 "The World of Warcraft: Forever Hardcore Ruleset Goes Live February 4"
 *   (16/12/2026 18:00 UTC): 4/2 alle 15:00 PST = 23:00 UTC = mezzanotte del 5/2 in Italia e in Spagna (la pagina italiana
 *   di Blizzard dice infatti «dal 5 febbraio»);
 * - post di Kaivax "PTR Patch 1.60.2 Development Notes" (topic US 2453136, 16/12 21:18 UTC): Hardcore attivo sul PTR.
 * Le regole sono tutte dall'articolo ufficiale, riscritte con parole nostre. Anno 2027: è il prossimo 4 febbraio.
 */
const ARTICLE = "https://news.blizzard.com/en-us/article/24319210/the-world-of-warcraft-forever-hardcore-ruleset-goes-live-february-4";
const PTR_NOTES = "https://us.forums.blizzard.com/en/wow/t/ptr-patch-1602-development-notes/2453136";
const PTR_SLUG = "wow-forever-patch-1-60-2-ptr-open-skyborne-sd-streamer-mode";
const RULESETS_VIDEO_SLUG = "rulesets-video-faction-limits";
const PODCAST_SLUG = "podcast-episode-10-new-level-60-zone-druid-shaman-talents-2027";

const item: NewsItem = {
  slug: "wow-forever-hardcore-ruleset-release-date-february-4-self-found-ptr",
  date: "2026-12-16",
  source: "blizzard",
  topic: "event",
  url: ARTICLE,
  image: media.newsHardcoreFeb4.src,
  imageAlt: media.newsHardcoreFeb4.alt,
  guides: ["wow-forever-rulesets", "wow-forever-legacy-system", "wow-forever-release-date"],
  title: n(
    "WoW Forever Hardcore launches on 4 February: permanent death, Self-Found mode, and it is already on the PTR",
    "Hardcore di WoW Forever dal 4 febbraio: morte permanente, modalità Self-Found e test già aperto sul PTR",
    "Hardcore de WoW Forever llega el 4 de febrero: muerte permanente, modo Self-Found y ya en el PTR",
  ),
  metaTitle: n(
    "WoW Forever Hardcore release date: 4 February",
    "Hardcore WoW Forever dal 4 febbraio: data e regole",
    "Hardcore WoW Forever el 4 de febrero: fecha y reglas",
  ),
  summary: n(
    "The Hardcore ruleset of WoW Forever opens worldwide on 4 February 2027 at 15:00 PST (23:00 GMT; midnight between 4 and 5 February in central Europe). Death is permanent, but a dead character can move to any other ruleset with the Hardcore Character Transfer service and be resurrected there. It comes with Self-Found mode, Duels to the Death and two titles, needs no extra purchase beyond the subscription, and can already be tested on the PTR since 16 December.",
    "Il set di regole Hardcore di WoW Forever apre in tutto il mondo il 4 febbraio 2027 alle 15:00 PST, cioè a mezzanotte fra il 4 e il 5 febbraio in Italia. La morte è permanente, ma un personaggio morto può passare a qualunque altro set di regole con il servizio Hardcore Character Transfer e lì tornare in vita. Arriva con la modalità Self-Found, i Duelli all'ultimo sangue e due titoli, è compreso nell'abbonamento e si può già provare sul PTR dal 16 dicembre.",
    "El conjunto de reglas Hardcore de WoW Forever abre en todo el mundo el 4 de febrero de 2027 a las 15:00 PST, es decir, a medianoche entre el 4 y el 5 de febrero en España peninsular. La muerte es permanente, pero un personaje muerto puede pasar a cualquier otro conjunto con el servicio Hardcore Character Transfer y resucitar allí. Llega con el modo Self-Found, los Duelos a muerte y dos títulos, va incluido en la suscripción y ya se puede probar en el PTR desde el 16 de diciembre.",
  ),
  description: n(
    "WoW Forever Hardcore goes live on 4 February 2027 at 15:00 PST: permanent death, transfer of dead characters, Self-Found, Duel to the Death and PTR test.",
    "Hardcore di WoW Forever dal 4 febbraio 2027 (mezzanotte del 5 in Italia): morte permanente, trasferimento dei morti, Self-Found, duelli e test sul PTR.",
    "Hardcore de WoW Forever desde el 4 de febrero de 2027 (medianoche del 5 en España): muerte permanente, traslado de muertos, Self-Found y prueba en el PTR.",
  ),
  highlights: {
    en: [
      { label: "When", text: "4 February 2027, 15:00 PST (23:00 GMT)", anchor: "when" },
      { label: "Death", text: "permanent, but the character can move to another ruleset", anchor: "death" },
      { label: "PvP", text: "only with /pvp, no battlegrounds, Duel to the Death", anchor: "pvp" },
      { label: "Self-Found", text: "no trading, mail or Auction House, by choice", anchor: "self-found" },
      { label: "Test it now", text: "Hardcore is open on the 1.60.2 PTR", anchor: "ptr" },
    ],
    it: [
      { label: "Quando", text: "4 febbraio 2027 alle 15:00 PST, mezzanotte del 5 in Italia", anchor: "quando" },
      { label: "Morte", text: "permanente, ma il personaggio può cambiare set di regole", anchor: "morte" },
      { label: "PvP", text: "solo con /pvp, niente campi di battaglia, duelli all'ultimo sangue", anchor: "pvp" },
      { label: "Self-Found", text: "niente scambi, posta e casa d'aste, per scelta", anchor: "self-found" },
      { label: "Provarlo ora", text: "Hardcore è aperto sul PTR della 1.60.2", anchor: "ptr" },
    ],
    es: [
      { label: "Cuándo", text: "4 de febrero de 2027, 15:00 PST: medianoche del 5 en España", anchor: "cuando" },
      { label: "Muerte", text: "permanente, pero el personaje puede cambiar de conjunto", anchor: "muerte" },
      { label: "JcJ", text: "solo con /pvp, sin campos de batalla, Duelo a muerte", anchor: "jcj" },
      { label: "Self-Found", text: "sin comercio, correo ni casa de subastas, por elección", anchor: "self-found" },
      { label: "Pruébalo ya", text: "Hardcore está abierto en el PTR de la 1.60.2", anchor: "ptr" },
    ],
  },
  body: n(
    `Blizzard announced the date in [an official article](${ARTICLE}) on 16 December 2026. Hardcore had been confirmed as a separate update in the [rulesets video](/en/news/${RULESETS_VIDEO_SLUG}) and again in [podcast 10](/en/news/${PODCAST_SLUG}); now it has a day. Ability and place names stay in English, as in the game.

## When Hardcore opens {#when}

- **Global launch**: 4 February 2027 at 15:00 PST, which is 23:00 GMT and **00:00 on 5 February** in Italy, Spain and the rest of central Europe.
- **Price**: included with an active World of Warcraft subscription, no extra purchase.
- **How to start**: in the Battle.net app pick WoW: Forever, choose the Hardcore ruleset and create a new character. At creation the game asks you to accept that death is permanent and to accept the rules of conduct.

## What happens when you die {#death}

There is no corpse run and no resurrection: no spell or class ability brings you back, so Shaman Reincarnation and Warlock Soulstone are useless. The dead character stays in the world as a ghost, so you can still talk to friends or hand over the guild if you were its Guild Master.

The difference from other Hardcore versions: with the **Hardcore Character Transfer** service the dead character can move to **any other ruleset**, PvP included (faction and ruleset balance limits still apply). There it comes back to life as normal, but it can never return to Hardcore.

## Legacy Points work one way {#legacy}

- Points earned on other rulesets **do not count** in Hardcore.
- Points from Hardcore achievements that also exist elsewhere **are shared** with your non-Hardcore characters.
- **12 points** come from Hardcore-only Legacy achievements: they can only be earned and spent in Hardcore.

How the system works is explained in our [Legacy System guide](/en/guides/wow-forever-legacy-system).

## PvP, duels and world rules {#pvp}

- **PvP only by choice**: attacking a player no longer flags you. You must type **/pvp**, and you cannot hit a flagged enemy unless you flagged yourself on purpose. Attacking an NPC of the other faction still flags you.
- **No battlegrounds**: they and their Battlemasters are switched off. Quests that flagged you for PvP, or that required you to die, have been changed, and escort NPCs cannot be attacked by the other faction.
- **Duel to the Death**: from the target's portrait menu or with **/makgora**. Both players must type "I Agree", and the loser's death is permanent. Each win adds one to the **String of Ears** buff, visible to anyone. It needs both players at level 19 or more and no more than 5 levels apart.
- **Leashed monsters**: most creatures reset when they leave their area, so nobody can drag them onto low-level zones. Hunters kiting elites to solo quests is still fine.
- **Dungeons**: at least a 24-hour lockout below level 60. Level 60 characters cannot enter lower dungeons with players under 60, and a much higher player makes the monsters give trivial XP: no power-leveling.
- **No bubble hearth**: Paladins cannot use the Hearthstone under Blessing of Protection, Divine Protection or Divine Shield.

## Play nice, or lose the account {#rules}

Griefing outside consensual PvP is not tolerated: killing quest NPCs over and over, kiting elites onto other players, wiping a group on purpose. Blizzard can close the account for good, and the same goes for people who file false reports to get someone banned. A death in normal play, like a tank lost despite the healer, is not a reason to report anyone.

## Self-Found mode {#self-found}

Chosen at character creation, from level 1. A Self-Found character **cannot use mail with other players, the Auction House or any trade**, items and enchantments included. It gets a buff and an icon on the character screen. To turn it off, talk to an **Apprentice Watcher**: Hall of Explorers in Ironforge or Moon Temple in Darnassus for the Alliance, near the PvP vendors in Orgrimmar or in The Apothecarium in Undercity for the Horde. Once off, it cannot be turned back on.

## Two titles at level 60 {#titles}

**the Undying** for reaching 60 in Hardcore, **the Lone Survivor** for reaching it in Self-Found. Once earned they are available to all your characters on the other rulesets; inside Hardcore they stay on the character that earned them.

## Try it now on the PTR {#ptr}

Since 16 December at 21:18 UTC (22:18 in Italy) the Hardcore ruleset is open on the [patch 1.60.2 PTR](/en/news/${PTR_SLUG}), as Kaivax wrote in the [development notes](${PTR_NOTES}). Blizzard calls it an early test: the server can go offline without notice, and bugs are reported in game with F6 while hovering over the creature, item or spell. The other rulesets are compared in our [rulesets guide](/en/guides/wow-forever-rulesets).`,
    `Blizzard ha annunciato la data in [un articolo ufficiale](${ARTICLE}) il 16 dicembre 2026. Che Hardcore sarebbe arrivato in un aggiornamento a parte lo si sapeva dal [video sui set di regole](/it/news/${RULESETS_VIDEO_SLUG}) e dal [podcast 10](/it/news/${PODCAST_SLUG}); adesso ha un giorno. I nomi di abilità e luoghi restano in inglese, come nel gioco.

## Quando apre Hardcore {#quando}

- **Lancio mondiale**: 4 febbraio 2027 alle 15:00 PST, cioè le 23:00 GMT e la **mezzanotte fra il 4 e il 5 febbraio** in Italia. Per questo la pagina italiana di Blizzard parla del 5 febbraio.
- **Prezzo**: compreso nell'abbonamento attivo a World of Warcraft, niente acquisti in più.
- **Come si comincia**: nell'app Battle.net si sceglie WoW: Forever, poi il set di regole Hardcore, e si crea un personaggio nuovo. Alla creazione il gioco chiede di accettare che la morte è permanente e le regole di comportamento.

## Cosa succede quando si muore {#morte}

Niente corsa al cadavere e niente resurrezione: nessun incantesimo o abilità di classe riporta in vita, quindi Reincarnation dello Sciamano e Soulstone dello Stregone non servono. Il personaggio morto resta nel mondo come fantasma, così si può ancora parlare con gli amici o passare la gilda a un altro se si era Guild Master.

La differenza rispetto ad altre versioni di Hardcore: con il servizio **Hardcore Character Transfer** il personaggio morto può passare a **qualsiasi altro set di regole**, PvP compreso (restano i limiti di fazione e di equilibrio fra i set). Lì torna in vita come sempre, ma in Hardcore non può più rientrare.

## I Legacy Points vanno in una sola direzione {#legacy}

- I punti guadagnati negli altri set di regole **non valgono** in Hardcore.
- I punti delle imprese Hardcore che esistono anche altrove **passano** ai personaggi non Hardcore dell'account.
- **12 punti** arrivano da imprese Legacy solo Hardcore: si guadagnano e si spendono solo in Hardcore.

Come funziona il sistema è spiegato nella nostra [guida al Legacy System](/it/guides/wow-forever-legacy-system).

## PvP, duelli e regole del mondo {#pvp}

- **PvP solo se lo si vuole**: attaccare un giocatore non attiva più il PvP. Bisogna scrivere **/pvp**, e non si può colpire un nemico in PvP se non lo si è attivato apposta. Attaccare un PNG dell'altra fazione invece lo attiva ancora.
- **Niente campi di battaglia**: spenti, insieme ai loro Battlemaster. Le missioni che attivavano il PvP, o che chiedevano di morire, sono state cambiate, e i PNG di scorta non possono essere attaccati dall'altra fazione.
- **Duello all'ultimo sangue**: dal menu del ritratto del bersaglio o con **/makgora**. Tutti e due devono scrivere "I Agree", e chi perde muore per sempre. Ogni vittoria aggiunge un'unità al buff **String of Ears**, che chiunque può vedere. Serve che entrambi siano almeno di livello 19 e a non più di 5 livelli di distanza.
- **Mostri al guinzaglio**: quasi tutte le creature si azzerano quando escono dalla loro zona, così nessuno può trascinarle fra i personaggi di livello basso. Il Cacciatore che tira un elite per fare una missione da solo resta lecito.
- **Dungeon**: blocco di almeno 24 ore sotto il livello 60. Un personaggio di livello 60 non può entrare nei dungeon più bassi con chi è sotto il 60, e un giocatore di livello molto più alto fa dare ai mostri un'esperienza minima: niente power-leveling.
- **Niente bolla e pietra del ritorno**: il Paladino non può usare la Hearthstone sotto Blessing of Protection, Divine Protection o Divine Shield.

## Giocare pulito, o si perde l'account {#regole}

Il disturbo fuori dal PvP consensuale non è tollerato: uccidere di continuo i PNG delle missioni, portare gli elite addosso agli altri, far morire il gruppo apposta. Blizzard può chiudere l'account per sempre, e lo stesso vale per chi fa segnalazioni false per far bannare qualcuno. Una morte nel gioco normale, come un tank caduto nonostante il guaritore, non è un motivo per segnalare nessuno.

## La modalità Self-Found {#self-found}

Si sceglie alla creazione del personaggio, dal livello 1. Un personaggio Self-Found **non può usare la posta con altri giocatori, la casa d'aste né alcuno scambio**, oggetti e incantamenti compresi. Riceve un buff e un'icona nella schermata dei personaggi. Per toglierla si parla con un **Apprentice Watcher**: Hall of Explorers a Ironforge o Moon Temple a Darnassus per l'Alleanza, vicino ai venditori PvP di Orgrimmar o in The Apothecarium a Undercity per l'Orda. Una volta tolta, non si può rimettere.

## Due titoli al livello 60 {#titoli}

**the Undying** per chi arriva al 60 in Hardcore, **the Lone Survivor** per chi ci arriva in Self-Found. Una volta ottenuti valgono per tutti i personaggi dell'account negli altri set di regole; dentro Hardcore restano solo al personaggio che li ha guadagnati.

## Provarlo subito sul PTR {#ptr}

Dal 16 dicembre alle 22:18 italiane il set di regole Hardcore è aperto sul [PTR della patch 1.60.2](/it/news/${PTR_SLUG}), come ha scritto Kaivax nelle [note di sviluppo](${PTR_NOTES}). Blizzard lo chiama un primo test: il server può andare offline senza preavviso, e i bug si segnalano nel gioco con F6 tenendo il cursore sulla creatura, sull'oggetto o sull'incantesimo. Gli altri set di regole sono messi a confronto nella nostra [guida ai set di regole](/it/guides/wow-forever-rulesets).`,
    `Blizzard anunció la fecha en [un artículo oficial](${ARTICLE}) el 16 de diciembre de 2026. Que Hardcore llegaría en una actualización aparte se sabía por el [vídeo de los conjuntos de reglas](/es/news/${RULESETS_VIDEO_SLUG}) y por el [pódcast 10](/es/news/${PODCAST_SLUG}); ahora tiene día. Los nombres de habilidades y lugares se quedan en inglés, como en el juego.

## Cuándo abre Hardcore {#cuando}

- **Lanzamiento mundial**: 4 de febrero de 2027 a las 15:00 PST, es decir, las 23:00 GMT y la **medianoche entre el 4 y el 5 de febrero** en España peninsular (las 23:00 del día 4 en Canarias).
- **Precio**: incluido en la suscripción activa de World of Warcraft, sin compras aparte.
- **Cómo empezar**: en la aplicación de Battle.net se elige WoW: Forever, luego el conjunto Hardcore, y se crea un personaje nuevo. Al crearlo, el juego pide aceptar que la muerte es permanente y las normas de conducta.

## Qué pasa al morir {#muerte}

No hay carrera al cadáver ni resurrección: ningún hechizo ni habilidad de clase te devuelve la vida, así que Reincarnation del chamán y Soulstone del brujo no sirven. El personaje muerto sigue en el mundo como fantasma, para hablar con los amigos o pasar la hermandad a otro si eras Guild Master.

La diferencia con otras versiones de Hardcore: con el servicio **Hardcore Character Transfer** el personaje muerto puede pasar a **cualquier otro conjunto de reglas**, JcJ incluido (siguen los límites de facción y de equilibrio entre conjuntos). Allí resucita como siempre, pero ya no puede volver a Hardcore.

## Los puntos de legado van en un solo sentido {#legado}

- Los puntos ganados en otros conjuntos **no cuentan** en Hardcore.
- Los puntos de logros Hardcore que también existen fuera **se comparten** con tus personajes no Hardcore.
- **12 puntos** salen de logros de legado solo Hardcore: se ganan y se gastan solo en Hardcore.

Cómo funciona el sistema lo explica nuestra [guía del sistema de legado](/es/guides/wow-forever-legacy-system).

## JcJ, duelos y reglas del mundo {#jcj}

- **JcJ solo si quieres**: atacar a un jugador ya no te activa el JcJ. Hay que escribir **/pvp**, y no puedes golpear a un enemigo con JcJ activo si no lo activaste tú a propósito. Atacar a un PNJ de la otra facción sí lo sigue activando.
- **Sin campos de batalla**: desactivados, junto con sus Battlemasters. Las misiones que activaban el JcJ, o que pedían morir, se han cambiado, y los PNJ de escolta no pueden ser atacados por la otra facción.
- **Duelo a muerte**: desde el menú del retrato del objetivo o con **/makgora**. Los dos deben escribir "I Agree", y quien pierde muere para siempre. Cada victoria suma uno al beneficio **String of Ears**, que cualquiera puede ver. Hace falta que ambos tengan nivel 19 o más y no se lleven más de 5 niveles.
- **Monstruos atados**: casi todas las criaturas se reinician al salir de su zona, para que nadie las arrastre hasta los personajes de nivel bajo. El cazador que lleva un élite para hacer una misión en solitario sigue siendo válido.
- **Mazmorras**: bloqueo de al menos 24 horas por debajo del nivel 60. Un personaje de nivel 60 no puede entrar en mazmorras inferiores con jugadores de menos de 60, y un jugador de nivel muy superior hace que los monstruos den una experiencia mínima: nada de power-leveling.
- **Sin burbuja y piedra de hogar**: el paladín no puede usar la Hearthstone bajo Blessing of Protection, Divine Protection o Divine Shield.

## Jugar limpio, o perder la cuenta {#normas}

No se tolera el acoso fuera del JcJ consentido: matar una y otra vez a los PNJ de misión, llevar élites encima de otros jugadores, provocar a propósito la muerte del grupo. Blizzard puede cerrar la cuenta para siempre, y lo mismo vale para quien haga denuncias falsas para que sancionen a alguien. Una muerte en el juego normal, como un tanque caído pese al sanador, no es motivo para denunciar a nadie.

## El modo Self-Found {#self-found}

Se elige al crear el personaje, desde el nivel 1. Un personaje Self-Found **no puede usar el correo con otros jugadores, la casa de subastas ni ningún comercio**, objetos y encantamientos incluidos. Recibe un beneficio y un icono en la pantalla de personajes. Para quitarlo hay que hablar con un **Apprentice Watcher**: Hall of Explorers en Ironforge o Moon Temple en Darnassus para la Alianza, junto a los vendedores JcJ de Orgrimmar o en The Apothecarium de Undercity para la Horda. Una vez quitado, no se puede volver a activar.

## Dos títulos a nivel 60 {#titulos}

**the Undying** por llegar a 60 en Hardcore, **the Lone Survivor** por llegar en Self-Found. Una vez ganados sirven para todos los personajes de la cuenta en los otros conjuntos; dentro de Hardcore se quedan en el personaje que los consiguió.

## Pruébalo ya en el PTR {#ptr}

Desde el 16 de diciembre a las 21:18 UTC (22:18 CET) el conjunto Hardcore está abierto en el [PTR del parche 1.60.2](/es/news/${PTR_SLUG}), como escribió Kaivax en las [notas de desarrollo](${PTR_NOTES}). Blizzard lo llama una primera prueba: el servidor puede caer sin aviso, y los errores se notifican en el juego con F6 con el cursor sobre la criatura, el objeto o el hechizo. Los demás conjuntos se comparan en nuestra [guía de los conjuntos de reglas](/es/guides/wow-forever-rulesets).`,
  ),
  faq: {
    en: [
      {
        q: "When does WoW Forever Hardcore come out?",
        a: "On 4 February 2027 at 15:00 PST, worldwide. That is 23:00 GMT and midnight between 4 and 5 February in central Europe.",
      },
      {
        q: "What happens to a dead character in WoW Forever Hardcore?",
        a: "It cannot be resurrected in Hardcore, but with the Hardcore Character Transfer service it can move to any other ruleset, PvP included, and come back to life there. It can never return to Hardcore.",
      },
      {
        q: "Does WoW Forever Hardcore cost extra?",
        a: "No. Blizzard says it is included with an active World of Warcraft subscription.",
      },
      {
        q: "Can I try WoW Forever Hardcore before February?",
        a: "Yes. Since 16 December 2026 the Hardcore ruleset is open on the patch 1.60.2 Public Test Realm, as an early test that can go offline at any time.",
      },
    ],
    it: [
      {
        q: "Quando esce Hardcore di WoW Forever?",
        a: "Il 4 febbraio 2027 alle 15:00 PST, in tutto il mondo. In Italia è la mezzanotte fra il 4 e il 5 febbraio.",
      },
      {
        q: "Cosa succede a un personaggio morto in Hardcore di WoW Forever?",
        a: "In Hardcore non può tornare in vita, ma con il servizio Hardcore Character Transfer può passare a qualsiasi altro set di regole, PvP compreso, e lì risorgere. In Hardcore non può più rientrare.",
      },
      {
        q: "Hardcore di WoW Forever si paga a parte?",
        a: "No. Blizzard dice che è compreso nell'abbonamento attivo a World of Warcraft.",
      },
      {
        q: "Si può provare Hardcore di WoW Forever prima di febbraio?",
        a: "Sì. Dal 16 dicembre 2026 il set di regole Hardcore è aperto sul PTR della patch 1.60.2, come primo test che può andare offline in qualsiasi momento.",
      },
    ],
    es: [
      {
        q: "¿Cuándo sale Hardcore de WoW Forever?",
        a: "El 4 de febrero de 2027 a las 15:00 PST, en todo el mundo. En España peninsular es la medianoche entre el 4 y el 5 de febrero.",
      },
      {
        q: "¿Qué pasa con un personaje muerto en Hardcore de WoW Forever?",
        a: "En Hardcore no puede resucitar, pero con el servicio Hardcore Character Transfer puede pasar a cualquier otro conjunto de reglas, JcJ incluido, y resucitar allí. Ya no puede volver a Hardcore.",
      },
      {
        q: "¿Hardcore de WoW Forever se paga aparte?",
        a: "No. Blizzard dice que va incluido en la suscripción activa de World of Warcraft.",
      },
      {
        q: "¿Se puede probar Hardcore de WoW Forever antes de febrero?",
        a: "Sí. Desde el 16 de diciembre de 2026 el conjunto Hardcore está abierto en el PTR del parche 1.60.2, como primera prueba que puede caer en cualquier momento.",
      },
    ],
  },
};

export default item;
