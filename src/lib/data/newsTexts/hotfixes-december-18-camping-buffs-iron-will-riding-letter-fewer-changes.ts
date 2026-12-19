import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Hotfix del 18/12/2026 e lettera del team. Fonti, lette il 19/12/2026 mattina:
 * - post 29 di Kaivax nel thread "WoW: Forever Hotfixes" (topic US 2403040, 19/12 01:17 UTC = 18/12 in America),
 *   uguale alla voce del 18/12 dell'articolo Blizzard News 24315281;
 * - "A Letter From the WoW Forever Team", Kaivax, topic US 2455660, 19/12 01:26 UTC (ripreso da Wowhead 384306).
 * Lasciati fuori, perché solo di Wowhead: casa d'aste americana chiusa per qualche ora il 18/12 (384304, poi risolto),
 * Elder Minderel non indebolito in gioco (384294, poi sistemato), nuova catena segreta con una glaive (384301).
 */
const HOTFIXES = "https://us.forums.blizzard.com/en/wow/t/wow-forever-hotfixes-december-18-2026/2403040/29";
const ARTICLE = "https://news.blizzard.com/en-us/article/24315281/wow-forever-hotfixes-december-18-2026";
const LETTER = "https://us.forums.blizzard.com/en/wow/t/a-letter-from-the-wow-forever-team/2455660";
const DEC17_SLUG = "hotfixes-december-17-herbalism-black-lotus-mana-potions-wild-king-40";
const WARRIOR_SLUG = "class-tuning-december-15-holy-paladin-shaman-priest-healing-warrior-buffs";
const RIDING_SLUG = "hotfixes-november-25-balance-druid-alterac-valley-riding";
const MAJOR_UPDATE_SLUG = "major-update-preview-2027-ion-hazzikostas-after-eclipse";

const item: NewsItem = {
  slug: "hotfixes-december-18-camping-buffs-iron-will-riding-letter-fewer-changes",
  date: "2026-12-18",
  source: "blizzard",
  topic: "news",
  url: HOTFIXES,
  image: media.newsHotfixesDec18.src,
  imageAlt: media.newsHotfixesDec18.alt,
  guides: ["wow-forever-camping-professions", "wow-forever-barrow-deeps-raid-guide"],
  title: n(
    "WoW Forever hotfixes of 18 December: Camping buffs kept, Iron Will fixed, free riding; fewer changes ahead",
    "Hotfix di WoW Forever del 18 dicembre: buff da campo salvi, Iron Will, cavalcare gratis; meno modifiche",
    "Correcciones de WoW Forever del 18/12: beneficios de campamento, Iron Will, montar gratis; menos cambios",
  ),
  metaTitle: n(
    "WoW Forever hotfixes 18 December and team letter",
    "Hotfix WoW Forever 18 dicembre e lettera del team",
    "Correcciones WoW Forever 18/12 y carta del equipo",
  ),
  summary: n(
    "With the hotfixes of 18 December 2026 Camping buffs in WoW Forever are no longer lost when a similar class buff lands: they drop to zero and come back when the other buff ends. Iron Will now really reduces fears and stuns, Paladins and Warlocks who missed Apprentice Riding after their level 40 class quest get it free from four trainers, and the Cache of the Wardens after Sonya Darkhallow opens for everyone. In a letter posted the same night, the WoW Forever team says changes this big and this frequent will not be the norm from now on, and promises to talk about future plans in the new year.",
    "Con gli hotfix del 18 dicembre 2026 in WoW Forever i buff degli accampamenti non si perdono più quando arriva un buff di classe simile: scendono a zero e tornano quando l'altro finisce. Iron Will ora riduce davvero paure e stordimenti, Paladini e Stregoni rimasti senza Apprentice Riding dopo la missione di classe del livello 40 lo ricevono gratis da quattro istruttori e la Cache of the Wardens dopo Sonya Darkhallow si apre per tutti. In una lettera pubblicata la stessa notte il team di WoW Forever dice che modifiche così grandi e così frequenti non saranno più la norma e promette di parlare dei piani futuri nel nuovo anno.",
    "Con las correcciones del 18 de diciembre de 2026 en WoW Forever los beneficios de campamento ya no se pierden cuando llega un beneficio de clase parecido: bajan a cero y vuelven cuando el otro termina. Iron Will ya reduce de verdad miedos y aturdimientos, los Paladines y Brujos que se quedaron sin Apprentice Riding tras la misión de clase de nivel 40 lo reciben gratis de cuatro instructores y la Cache of the Wardens tras Sonya Darkhallow se abre para todos. En una carta publicada esa misma noche el equipo de WoW Forever dice que cambios tan grandes y tan frecuentes ya no serán la norma y promete hablar de sus planes en el año nuevo.",
  ),
  description: n(
    "WoW Forever hotfixes of 18 December 2026: Camping buffs no longer lost, Iron Will fixed, free Apprentice Riding, and the team's letter on fewer changes.",
    "Hotfix di WoW Forever del 18/12/2026: buff degli accampamenti non più persi, Iron Will, Apprentice Riding gratis e la lettera del team: meno modifiche.",
    "Correcciones de WoW Forever del 18/12/2026: beneficios de campamento, Iron Will, Apprentice Riding gratis y la carta del equipo: menos cambios.",
  ),
  highlights: {
    en: [
      { label: "Letter", text: "big, frequent changes will not be the norm from now on", anchor: "letter" },
      { label: "Camping", text: "buffs pause at zero under a similar buff instead of vanishing", anchor: "camping" },
      { label: "Warrior", text: "Iron Will now reduces fears and stuns", anchor: "other" },
      { label: "Riding", text: "free Apprentice Riding for Paladins and Warlocks who missed it", anchor: "riding" },
      { label: "Barrow Deeps", text: "Cache of the Wardens lootable by everyone, no more stuck combat", anchor: "dungeons" },
    ],
    it: [
      { label: "Lettera", text: "modifiche grandi e frequenti non saranno più la norma", anchor: "lettera" },
      { label: "Accampamenti", text: "con un buff simile il buff scende a zero invece di sparire", anchor: "accampamenti" },
      { label: "Guerriero", text: "Iron Will ora riduce paure e stordimenti", anchor: "altro" },
      { label: "Cavalcare", text: "Apprentice Riding gratis a Paladini e Stregoni che non l'avevano", anchor: "cavalcare" },
      { label: "Barrow Deeps", text: "Cache of the Wardens per tutti, niente più combattimento bloccato", anchor: "dungeon" },
    ],
    es: [
      { label: "Carta", text: "los cambios grandes y frecuentes ya no serán la norma", anchor: "carta" },
      { label: "Campamentos", text: "con un beneficio parecido el suyo baja a cero en vez de perderse", anchor: "campamentos" },
      { label: "Guerrero", text: "Iron Will ya reduce miedos y aturdimientos", anchor: "otros" },
      { label: "Montar", text: "Apprentice Riding gratis para Paladines y Brujos que no lo tenían", anchor: "montar" },
      { label: "Barrow Deeps", text: "Cache of the Wardens para todos, sin combate bloqueado", anchor: "mazmorras" },
    ],
  },
  body: n(
    `Kaivax, Community Manager at Blizzard, added the 18 December list to the [hotfix thread](${HOTFIXES}) on 19 December at 01:17 UTC (02:17 CET); the same text is in the [Blizzard News article](${ARTICLE}). Nine minutes later he posted a short [letter from the WoW Forever team](${LETTER}). It comes after the heavy hotfixes of the previous days, the last of them [on 17 December](/en/news/${DEC17_SLUG}). Item, spell and place names stay in English, as in the game.

## The letter: fewer big changes from now on {#letter}

The team writes that WoW Forever has changed a lot over the past few weeks, as players reached new content for the first time and Blizzard collected new data. Its intention is that **changes as big and as frequent as those of the past month will not be the norm going forward**. Acting firmly in these early days mattered, it explains, because most players are still levelling and gearing up their characters.

The letter also says the team wants to **talk more in the new year** about future content, systems and other topics that matter to players. It gives no date and no details. The only dated hint so far is [Ion Hazzikostas' letter of 14 December](/en/news/${MAJOR_UPDATE_SLUG}), which places the reveal of a major WoW Forever update not long after Midnight's Eclipse update.

## Camping buffs no longer vanish {#camping}

Until now a Camping buff was lost when you received a similar buff from another player. From 18 December it **stays on you at zero value** while the other buff is active and **comes back on its own** when that buff ends or is cancelled.

Blizzard's example: with Mana Well active, a Paladin's Blessing of Wisdom sets Mana Well to 0 mana per 5 seconds until the Blessing goes away. This happens with **any rank** of Blessing of Wisdom, even one weaker than your Mana Well. The rest of the camp objects are in our [camping and professions guide](/en/guides/wow-forever-camping-professions).

## Apprentice Riding for Paladins and Warlocks {#riding}

Some Paladins and Warlocks finished their level 40 class quest without the Apprentice Riding skill. Four NPCs now have an option that teaches it **for free**:

| Who | NPC | Where |
|---|---|---|
| Forsaken Paladins | Danitha Morr | Bandarion Keep |
| Alliance Paladins | Lord Grayson Shadowbreaker | Stormwind Cathedral |
| Horde Warlocks | Zevrost | Cleft of Shadow, Orgrimmar |
| Alliance Warlocks | Ursula Deline | The Slaughtered Lamb, Stormwind |

It is the same kind of fix Blizzard made for Journeyman Riding in the [hotfixes of 25 November](/en/news/${RIDING_SLUG}).

## Dungeons and raids {#dungeons}

- **Barrow Deeps, Sonya Darkhallow**: players no longer get stuck in combat in the Seat of the Raven, and the **Cache of the Wardens** is no longer locked when it appears: everyone who took part in the fight can loot it.
- **Blackmaw Hold**: the quest item for "The Reliquary of Tyr" can be looted by several players in the same group.
- **Maraudon**: Shadowshard Fragments drop for every member of the group.
- **Gadgetzan**: player spells should no longer behave erratically in the town.

## Everything else {#other}

- **Warrior**: fixed a bug that stopped **Iron Will** from reducing the duration of fears and stuns. The talent had been raised to 3 points with the [class changes of 15 December](/en/news/${WARRIOR_SLUG}).
- **Items**: some set bonuses that give Attack Power against one type of creature now also count for Ranged Attack Power.
- **Feast of Winter's Veil**: the goblins of Powderfuse Port have repaired the Winter Wonderform, so you can turn into a winter helper again.`,
    `Kaivax, Community Manager di Blizzard, ha aggiunto la lista del 18 dicembre al [thread degli hotfix](${HOTFIXES}) il 19 dicembre alle 2:17 italiane; lo stesso testo è nell'[articolo di Blizzard News](${ARTICLE}). Nove minuti dopo ha pubblicato una breve [lettera del team di WoW Forever](${LETTER}). Arriva dopo gli hotfix pesanti dei giorni scorsi, l'ultimo [del 17 dicembre](/it/news/${DEC17_SLUG}). I nomi di oggetti, incantesimi e luoghi restano in inglese, come nel gioco.

## La lettera: meno modifiche grandi d'ora in poi {#lettera}

Il team scrive che WoW Forever è cambiato molto nelle ultime settimane, mentre i giocatori arrivavano per la prima volta ai contenuti nuovi e Blizzard raccoglieva dati nuovi. L'intenzione è che **modifiche grandi e frequenti come quelle dell'ultimo mese non siano più la norma**. Intervenire con decisione in questi primi tempi era importante, spiega, perché la maggior parte dei giocatori sta ancora livellando e cercando equipaggiamento.

La lettera dice anche che il team vuole **parlare di più nel nuovo anno** di contenuti futuri, sistemi e altri temi che interessano ai giocatori. Non dà date né dettagli. L'unico indizio con una data, per ora, è la [lettera di Ion Hazzikostas del 14 dicembre](/it/news/${MAJOR_UPDATE_SLUG}), che colloca la presentazione di un grande aggiornamento di WoW Forever non molto dopo l'aggiornamento Eclipse di Midnight.

## I buff degli accampamenti non spariscono più {#accampamenti}

Fino a ieri un buff degli accampamenti si perdeva quando un altro giocatore ti dava un buff simile. Dal 18 dicembre **resta addosso con valore zero** finché l'altro buff è attivo e **torna da solo** quando quel buff finisce o viene tolto.

L'esempio di Blizzard: con Mana Well attivo, la Blessing of Wisdom di un Paladino porta Mana Well a 0 mana ogni 5 secondi finché la Blessing non va via. Succede con **qualsiasi rango** di Blessing of Wisdom, anche più debole del tuo Mana Well. Gli altri oggetti da campo sono nella nostra [guida ad accampamenti e professioni](/it/guides/wow-forever-camping-professions).

## Apprentice Riding per Paladini e Stregoni {#cavalcare}

Alcuni Paladini e Stregoni hanno finito la missione di classe del livello 40 senza l'abilità Apprentice Riding. Quattro PNG ora hanno un'opzione che la insegna **gratis**:

| Chi | PNG | Dove |
|---|---|---|
| Paladini Forsaken | Danitha Morr | Bandarion Keep |
| Paladini dell'Alleanza | Lord Grayson Shadowbreaker | Cattedrale di Stormwind |
| Stregoni dell'Orda | Zevrost | Cleft of Shadow, Orgrimmar |
| Stregoni dell'Alleanza | Ursula Deline | The Slaughtered Lamb, Stormwind |

È lo stesso tipo di correzione che Blizzard aveva fatto per il Journeyman Riding negli [hotfix del 25 novembre](/it/news/${RIDING_SLUG}).

## Dungeon e incursioni {#dungeon}

- **Barrow Deeps, Sonya Darkhallow**: nel Seat of the Raven non si resta più bloccati in combattimento e la **Cache of the Wardens** non è più chiusa quando compare: la possono aprire tutti quelli che hanno partecipato allo scontro.
- **Blackmaw Hold**: l'oggetto della missione "The Reliquary of Tyr" lo possono raccogliere più giocatori dello stesso gruppo.
- **Maraudon**: gli Shadowshard Fragments cadono per tutti i membri del gruppo.
- **Gadgetzan**: gli incantesimi dei giocatori non dovrebbero più comportarsi in modo strano in città.

## Tutto il resto {#altro}

- **Guerriero**: corretto un bug per cui **Iron Will** non riduceva la durata di paure e stordimenti. Il talento era passato a 3 punti con le [modifiche alle classi del 15 dicembre](/it/news/${WARRIOR_SLUG}).
- **Oggetti**: alcuni bonus di set che danno Potere d'attacco contro un tipo di creatura ora valgono anche per il Potere d'attacco a distanza.
- **Feast of Winter's Veil**: i goblin di Powderfuse Port hanno riparato la Winter Wonderform, quindi ci si può di nuovo trasformare in aiutante invernale.`,
    `Kaivax, Community Manager de Blizzard, añadió la lista del 18 de diciembre al [hilo de correcciones](${HOTFIXES}) el 19 de diciembre a las 01:17 UTC (02:17 CET); el mismo texto está en el [artículo de Blizzard News](${ARTICLE}). Nueve minutos después publicó una breve [carta del equipo de WoW Forever](${LETTER}). Llega tras las correcciones de peso de los días anteriores, la última [del 17 de diciembre](/es/news/${DEC17_SLUG}). Los nombres de objetos, hechizos y lugares se quedan en inglés, como en el juego.

## La carta: menos cambios grandes a partir de ahora {#carta}

El equipo escribe que WoW Forever ha cambiado mucho en las últimas semanas, mientras los jugadores llegaban por primera vez al contenido nuevo y Blizzard reunía datos nuevos. Su intención es que **cambios tan grandes y frecuentes como los del último mes no sean la norma en adelante**. Actuar con decisión en estos primeros tiempos era importante, explica, porque la mayoría de los jugadores aún está subiendo de nivel y equipándose.

La carta dice también que el equipo quiere **hablar más en el año nuevo** sobre contenido futuro, sistemas y otros temas que interesan a los jugadores. No da fechas ni detalles. La única pista con fecha, por ahora, es la [carta de Ion Hazzikostas del 14 de diciembre](/es/news/${MAJOR_UPDATE_SLUG}), que sitúa la presentación de una gran actualización de WoW Forever poco después de la actualización Eclipse de Midnight.

## Los beneficios de campamento ya no desaparecen {#campamentos}

Hasta ahora un beneficio de campamento se perdía cuando otro jugador te daba un beneficio parecido. Desde el 18 de diciembre **se queda contigo con valor cero** mientras el otro beneficio está activo y **vuelve solo** cuando ese beneficio termina o se cancela.

El ejemplo de Blizzard: con Mana Well activo, la Blessing of Wisdom de un Paladín deja Mana Well en 0 de maná cada 5 segundos hasta que la Blessing desaparece. Pasa con **cualquier rango** de Blessing of Wisdom, aunque sea más débil que tu Mana Well. El resto de objetos de campamento está en nuestra [guía de campamentos y profesiones](/es/guides/wow-forever-camping-professions).

## Apprentice Riding para Paladines y Brujos {#montar}

Algunos Paladines y Brujos terminaron la misión de clase de nivel 40 sin la habilidad Apprentice Riding. Cuatro PNJ tienen ahora una opción que la enseña **gratis**:

| Quién | PNJ | Dónde |
|---|---|---|
| Paladines Forsaken | Danitha Morr | Bandarion Keep |
| Paladines de la Alianza | Lord Grayson Shadowbreaker | Catedral de Stormwind |
| Brujos de la Horda | Zevrost | Cleft of Shadow, Orgrimmar |
| Brujos de la Alianza | Ursula Deline | The Slaughtered Lamb, Stormwind |

Es el mismo tipo de arreglo que Blizzard hizo con el Journeyman Riding en las [correcciones del 25 de noviembre](/es/news/${RIDING_SLUG}).

## Mazmorras y bandas {#mazmorras}

- **Barrow Deeps, Sonya Darkhallow**: en el Seat of the Raven ya no te quedas atrapado en combate y la **Cache of the Wardens** ya no aparece bloqueada: la pueden saquear todos los que participaron en el combate.
- **Blackmaw Hold**: el objeto de la misión "The Reliquary of Tyr" lo pueden recoger varios jugadores del mismo grupo.
- **Maraudon**: los Shadowshard Fragments caen para todos los miembros del grupo.
- **Gadgetzan**: los hechizos de los jugadores ya no deberían comportarse de forma extraña en la ciudad.

## Todo lo demás {#otros}

- **Guerrero**: corregido un error por el que **Iron Will** no reducía la duración de miedos y aturdimientos. El talento había pasado a 3 puntos con los [cambios de clase del 15 de diciembre](/es/news/${WARRIOR_SLUG}).
- **Objetos**: algunas bonificaciones de conjunto que dan Poder de ataque contra un tipo de criatura ahora cuentan también para el Poder de ataque a distancia.
- **Feast of Winter's Veil**: los goblins de Powderfuse Port han reparado la Winter Wonderform, así que puedes volver a convertirte en ayudante invernal.`,
  ),
  faq: {
    en: [
      {
        q: "Will WoW Forever keep changing this often?",
        a: "No, according to the team. In a letter of 18 December 2026 it says changes as big and frequent as those of the past month will not be the norm going forward, and that it will talk about future plans in the new year.",
      },
      {
        q: "Do Camping buffs still disappear in WoW Forever?",
        a: "Not any more. Since the hotfixes of 18 December 2026 a Camping buff drops to zero while a similar class buff is active, for example Blessing of Wisdom over Mana Well, and comes back when that buff ends.",
      },
      {
        q: "My Paladin or Warlock has no Apprentice Riding after the level 40 class quest: what do I do?",
        a: "Since 18 December 2026 four NPCs teach it for free: Danitha Morr in Bandarion Keep, Lord Grayson Shadowbreaker in Stormwind Cathedral, Zevrost in Orgrimmar's Cleft of Shadow and Ursula Deline at the Slaughtered Lamb in Stormwind.",
      },
    ],
    it: [
      {
        q: "WoW Forever continuerà a cambiare così spesso?",
        a: "No, secondo il team. In una lettera del 18 dicembre 2026 dice che modifiche grandi e frequenti come quelle dell'ultimo mese non saranno più la norma e che parlerà dei piani futuri nel nuovo anno.",
      },
      {
        q: "In WoW Forever i buff degli accampamenti spariscono ancora?",
        a: "Non più. Dagli hotfix del 18 dicembre 2026 un buff degli accampamenti scende a zero mentre è attivo un buff di classe simile, per esempio Blessing of Wisdom su Mana Well, e torna quando quel buff finisce.",
      },
      {
        q: "Il mio Paladino o Stregone non ha Apprentice Riding dopo la missione del livello 40: cosa faccio?",
        a: "Dal 18 dicembre 2026 quattro PNG lo insegnano gratis: Danitha Morr a Bandarion Keep, Lord Grayson Shadowbreaker nella Cattedrale di Stormwind, Zevrost nel Cleft of Shadow di Orgrimmar e Ursula Deline al Slaughtered Lamb di Stormwind.",
      },
    ],
    es: [
      {
        q: "¿WoW Forever seguirá cambiando tan a menudo?",
        a: "No, según el equipo. En una carta del 18 de diciembre de 2026 dice que los cambios tan grandes y frecuentes como los del último mes ya no serán la norma y que hablará de sus planes en el año nuevo.",
      },
      {
        q: "¿En WoW Forever siguen desapareciendo los beneficios de campamento?",
        a: "Ya no. Desde las correcciones del 18 de diciembre de 2026 un beneficio de campamento baja a cero mientras está activo un beneficio de clase parecido, por ejemplo Blessing of Wisdom sobre Mana Well, y vuelve cuando ese beneficio termina.",
      },
      {
        q: "Mi Paladín o Brujo no tiene Apprentice Riding tras la misión de nivel 40: ¿qué hago?",
        a: "Desde el 18 de diciembre de 2026 cuatro PNJ lo enseñan gratis: Danitha Morr en Bandarion Keep, Lord Grayson Shadowbreaker en la Catedral de Stormwind, Zevrost en el Cleft of Shadow de Orgrimmar y Ursula Deline en The Slaughtered Lamb de Stormwind.",
      },
    ],
  },
};

export default item;
