import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Bottino delle incursioni rivisto, atteso per il 14/12/2026. Fonte, letta il 12/12 mattina:
 * - "WoW Forever Raid Items Update Incoming" (topic US 2447823, Kaivax, 12/12 01:35 UTC). Le statistiche dei tre esempi
 *   sono lette dalle sei immagini del post (prima e dopo). Le immagini "dopo" non mostrano il livello oggetto: non lo diciamo.
 * Aggiornata il 15/12: online dal 14/12 21:12 UTC (post 389 dello stesso topic), Onyxia's Lair compresa (note degli
 * hotfix, post 25 del thread 2403040). Livelli oggetto dall'elenco di Wowhead 384226, attribuiti; lista non copiata.
 */
const POST = "https://us.forums.blizzard.com/en/wow/t/wow-forever-raid-items-update-incoming/2447823";
const LIVE = "https://us.forums.blizzard.com/en/wow/t/wow-forever-raid-items-update-incoming/2447823/389";
const WH_ITEMS = "https://www.wowhead.com/forever/news/over-350-items-buffed-from-onyxia-barrow-deeps-hyjal-summit-in-wow-forever-384226";
const HOTFIX_SLUG = "hotfixes-december-14-winters-chill-underdusk-frenzy-raid-loot-live";
const PVP_SLUG = "pvp-gear-buff-item-level-68-70-rank-14-weapons-stamina";
const NERF_SLUG = "raid-nerfs-barrow-deeps-hyjal-summit-hotfixes-december-10";
const EFFECTS_SLUG = "raid-loot-day-night-season-effects-moonwoven-bulwark";

const item: NewsItem = {
  slug: "raid-loot-update-december-14-item-level-barrow-deeps-hyjal-summit",
  date: "2026-12-12",
  updated: "2026-12-15",
  source: "blizzard",
  topic: "news",
  url: POST,
  image: media.newsRaidLootUpdate.src,
  imageAlt: media.newsRaidLootUpdate.alt,
  guides: ["wow-forever-barrow-deeps-raid-guide", "wow-forever-hyjal-summit-raid-guide", "wow-forever-level-60-endgame"],
  title: n(
    "WoW Forever raid loot update is live: better stats and item levels up to 72",
    "Bottino delle incursioni di WoW Forever migliorato: statistiche migliori e livello oggetto fino a 72",
    "El botín de las bandas de WoW Forever ya ha mejorado: mejores estadísticas y nivel de objeto hasta 72",
  ),
  metaTitle: n(
    "WoW Forever raid loot update: item level up to 72",
    "Bottino incursioni WoW Forever: livello fino a 72",
    "Botín de bandas WoW Forever: nivel hasta 72",
  ),
  summary: n(
    "Since 14 December 2026 most of the items that drop in the WoW Forever raids are better: Blizzard has confirmed that the update is live in Barrow Deeps, Hyjal Summit and Onyxia's Lair. Bosses in the first half of each raid drop more useful items; those in the second half also give a higher item level. According to Wowhead over 350 items changed, some from item level 65 to 68, 70 or, at most, 72.",
    "Dal 14 dicembre 2026 la maggior parte degli oggetti delle incursioni di WoW Forever è migliore: Blizzard ha confermato che l'aggiornamento è attivo a Barrow Deeps, Hyjal Summit e Onyxia's Lair. I boss della prima metà di ogni incursione danno oggetti più utili; quelli della seconda metà danno anche un livello oggetto più alto. Secondo Wowhead sono cambiati oltre 350 oggetti, alcuni da livello 65 a 68, 70 o al massimo 72.",
    "Desde el 14 de diciembre de 2026 la mayoría de los objetos de las bandas de WoW Forever es mejor: Blizzard ha confirmado que la actualización está activa en Barrow Deeps, Hyjal Summit y Onyxia's Lair. Los jefes de la primera mitad de cada banda dan objetos más útiles; los de la segunda mitad dan además más nivel de objeto. Según Wowhead han cambiado más de 350 objetos, algunos de nivel 65 a 68, 70 o, como máximo, 72.",
  ),
  description: n(
    "WoW Forever raid loot update, live since 14 December 2026: better stats, item levels up to 72 and three before and after examples from Blizzard.",
    "Il nuovo bottino delle incursioni di WoW Forever è attivo dal 14/12/2026: statistiche migliori, livello oggetto fino a 72 e tre esempi prima e dopo.",
    "El nuevo botín de las bandas de WoW Forever está activo desde el 14/12/2026: mejores estadísticas, nivel hasta 72 y tres ejemplos.",
  ),
  highlights: {
    en: [
      { label: "When", text: "live since 14 December 2026, 21:12 UTC", anchor: "update" },
      { label: "First bosses", text: "more useful stats on the same items", anchor: "what-changes" },
      { label: "Last bosses", text: "also a higher item level, up to 72 in Hyjal Summit", anchor: "what-changes" },
      { label: "Examples", text: "Hood of Twisted Renewal, Spritewing Mantle, Dusksong Dungarees", anchor: "examples" },
      { label: "Advice", text: "look again at the drops you kept", anchor: "advice" },
    ],
    it: [
      { label: "Quando", text: "attivo dal 14 dicembre 2026, ore 22:12 italiane", anchor: "aggiornamento" },
      { label: "Primi boss", text: "statistiche più utili sugli stessi oggetti", anchor: "cosa-cambia" },
      { label: "Ultimi boss", text: "anche un livello oggetto più alto, fino a 72 a Hyjal Summit", anchor: "cosa-cambia" },
      { label: "Esempi", text: "Hood of Twisted Renewal, Spritewing Mantle, Dusksong Dungarees", anchor: "esempi" },
      { label: "Consiglio", text: "riguarda gli oggetti che hai tenuto", anchor: "consiglio" },
    ],
    es: [
      { label: "Cuándo", text: "activo desde el 14 de diciembre de 2026, 21:12 UTC", anchor: "actualizacion" },
      { label: "Primeros jefes", text: "estadísticas más útiles en los mismos objetos", anchor: "que-cambia" },
      { label: "Últimos jefes", text: "además, más nivel de objeto, hasta 72 en Hyjal Summit", anchor: "que-cambia" },
      { label: "Ejemplos", text: "Hood of Twisted Renewal, Spritewing Mantle, Dusksong Dungarees", anchor: "ejemplos" },
      { label: "Consejo", text: "vuelve a mirar los objetos que guardaste", anchor: "consejo" },
    ],
  },
  body: n(
    `Kaivax announced it [on the official forums](${POST}) on 12 December at 01:35 UTC, about two days after the raids opened. Item and boss names stay in English, as in the game.

## Update of 15 December: the new loot is live {#update}

On 14 December at 21:12 UTC (22:12 CET) [Kaivax confirmed](${LIVE}) that every raid drop Blizzard meant to change has been updated. The [hotfix notes](/en/news/${HOTFIX_SLUG}) name the three raids: **Barrow Deeps, Hyjal Summit and Onyxia's Lair**.

[Wowhead's list](${WH_ITEMS}), taken from the game data, counts over 350 changed items. Those that go up start from item level 65:

| Section of Wowhead's list | New item levels |
| --- | --- |
| **Onyxia's Lair** | 68 or 70 |
| **Barrow Deeps** | 68 or 70 |
| **Hyjal Summit** | 68, 70 or 72 |
| **Other end-game items**, such as Quel'Serrar | 68, 70 or 72 |

Many other items keep item level 65 and only get different stats. Next in line is [PvP gear](/en/news/${PVP_SLUG}). The rest of this article explains the announcement of 12 December.

## What changes in raid loot {#what-changes}

As soon as guilds began to kill the new bosses, many players wrote that the drops were not worth replacing their dungeon gear. Blizzard agrees that part of the loot should suit characters **who already prepared well before the raids**, and has reworked it:

- **first half of each raid**: the items are more useful, with better chosen stats and effects;
- **second half of each raid**: on top of that, a **modest increase in item level**;
- **how many items**: a majority of the raid drops;
- **when**: announced for **Monday 14 December 2026**, and released that day.

Blizzard adds that it is moving carefully: it has promised to keep the growth of player power in WoW Forever low over the years, and wants to respect that while rewarding the effort of organising a raid.

## Three examples: before and after {#examples}

The figures come from the images in the official post. All three items come from Hyjal Summit, require level 60 and had item level 65 before the update.

| Item and boss | Before | After the update |
| --- | --- | --- |
| **Hood of Twisted Renewal** (cloth, head), Ancient of Decay | 81 Armor, 21 Intellect, 21 Spirit, 2% critical strike | 81 Armor, 22 Intellect, 16 Spirit, 2% critical strike, up to 29 healing and 10 spell damage |
| **Spritewing Mantle** (cloth, shoulder), Vaelorian | 75 Armor, 25 Stamina, 14 Intellect, 1% critical strike, up to 24 healing and 8 spell damage | 78 Armor, 11 Stamina, 26 Intellect, 1% critical strike, up to 31 healing and 10 spell damage |
| **Dusksong Dungarees** (leather, legs), Sylvestris Dusksong | 173 Armor, 26 Agility, 20 Stamina, 17 Shadow Resistance, 1% critical strike | 184 Armor, 27 Agility, 21 Stamina, 15 Shadow Resistance, 1% critical strike, 1.1% less chance to be dodged or parried |

Our reading: the two cloth pieces become real healer items, with healing and Intellect in place of Spirit and Stamina, while the leather legs gain an effect that helps whoever attacks in melee. In Wowhead's list the Hood keeps its item level, the Mantle goes to 68 and the Dungarees to 70.

## What to do with the items you have {#advice}

Before the update Blizzard **encouraged raiders to keep their raid drops** and look at them again afterwards. Now is the time: if you put aside items from Barrow Deeps, Hyjal Summit or Onyxia's Lair, compare their new stats with what you are wearing before you sell or disenchant them.

## What we do not know yet {#unknown}

- an official list of the changed items: Blizzard has not published one;
- whether effects such as those that [change with day, night and seasons](/en/news/${EFFECTS_SLUG}) were touched: the notes do not say.

The bosses became easier on 10 December: the figures are in our article on the [raid nerfs](/en/news/${NERF_SLUG}). For tactics, see the guides to [Barrow Deeps](/en/guides/wow-forever-barrow-deeps-raid-guide) and [Hyjal Summit](/en/guides/wow-forever-hyjal-summit-raid-guide).`,
    `L'annuncio è di Kaivax, [sul forum ufficiale](${POST}), il 12 dicembre alle 2:35 italiane, circa due giorni dopo l'apertura delle incursioni. I nomi di oggetti e boss restano in inglese, come nel gioco.

## Aggiornamento del 15 dicembre: il nuovo bottino è attivo {#aggiornamento}

Il 14 dicembre alle 22:12 italiane [Kaivax ha confermato](${LIVE}) che tutti gli oggetti delle incursioni da modificare sono stati aggiornati. Le [note degli hotfix](/it/news/${HOTFIX_SLUG}) nominano le tre incursioni: **Barrow Deeps, Hyjal Summit e Onyxia's Lair**.

[L'elenco di Wowhead](${WH_ITEMS}), ricavato dai dati di gioco, conta oltre 350 oggetti modificati. Quelli che salgono partono da livello oggetto 65:

| Sezione dell'elenco di Wowhead | Nuovi livelli oggetto |
| --- | --- |
| **Onyxia's Lair** | 68 o 70 |
| **Barrow Deeps** | 68 o 70 |
| **Hyjal Summit** | 68, 70 o 72 |
| **Altri oggetti di fine gioco**, come Quel'Serrar | 68, 70 o 72 |

Molti altri oggetti restano a 65 e hanno solo statistiche diverse. Il prossimo passo è l'[equipaggiamento PvP](/it/news/${PVP_SLUG}). Il resto dell'articolo spiega l'annuncio del 12 dicembre.

## Cosa cambia nel bottino {#cosa-cambia}

Appena le gilde hanno iniziato a battere i nuovi boss, molti giocatori hanno scritto che gli oggetti non valevano il cambio con l'equipaggiamento dei dungeon. Blizzard vuole che il bottino vada bene anche a chi **si è preparato a lungo prima delle incursioni**, e lo ha rivisto:

- **prima metà di ogni incursione**: gli oggetti sono più utili, con statistiche ed effetti scelti meglio;
- **seconda metà di ogni incursione**: in più, un **piccolo aumento del livello oggetto**;
- **quanti oggetti**: la maggior parte di quelli delle incursioni;
- **quando**: annunciato per **lunedì 14 dicembre 2026** e uscito quel giorno.

Blizzard aggiunge che procede con cautela: ha promesso di far crescere poco la potenza dei personaggi di WoW Forever negli anni e vuole mantenere l'impegno, premiando però la fatica di organizzare un'incursione.

## Tre esempi: prima e dopo {#esempi}

Le cifre vengono dalle immagini del post ufficiale. I tre oggetti sono di Hyjal Summit, richiedono il livello 60 e prima dell'aggiornamento avevano livello oggetto 65.

| Oggetto e boss | Prima | Dopo l'aggiornamento |
| --- | --- | --- |
| **Hood of Twisted Renewal** (stoffa, testa), Ancient of Decay | 81 armatura, 21 Intellect, 21 Spirit, 2% di critico | 81 armatura, 22 Intellect, 16 Spirit, 2% di critico, fino a 29 cure e 10 danni magici |
| **Spritewing Mantle** (stoffa, spalle), Vaelorian | 75 armatura, 25 Stamina, 14 Intellect, 1% di critico, fino a 24 cure e 8 danni magici | 78 armatura, 11 Stamina, 26 Intellect, 1% di critico, fino a 31 cure e 10 danni magici |
| **Dusksong Dungarees** (cuoio, gambe), Sylvestris Dusksong | 173 armatura, 26 Agility, 20 Stamina, 17 Shadow Resistance, 1% di critico | 184 armatura, 27 Agility, 21 Stamina, 15 Shadow Resistance, 1% di critico, 1,1% in meno di essere schivati o parati |

Lettura nostra: i due pezzi di stoffa diventano veri oggetti da guaritore, con cure e Intellect al posto di Spirit e Stamina, mentre i pantaloni di cuoio hanno un effetto che aiuta chi attacca in mischia. Nell'elenco di Wowhead la Hood mantiene il suo livello oggetto, la Mantle sale a 68 e i Dungarees a 70.

## Cosa fare con gli oggetti già presi {#consiglio}

Prima dell'aggiornamento Blizzard **invitava a tenere il bottino delle incursioni** e a riguardarlo dopo. È il momento: se hai messo da parte oggetti di Barrow Deeps, Hyjal Summit o Onyxia's Lair, confronta le nuove statistiche con quello che indossi prima di venderli o disincantarli.

## Cosa non sappiamo ancora {#non-sappiamo}

- un elenco ufficiale degli oggetti modificati: Blizzard non l'ha pubblicato;
- se sono cambiati effetti come quelli che [variano con giorno, notte e stagioni](/it/news/${EFFECTS_SLUG}): le note non lo dicono.

I boss sono più facili dal 10 dicembre: le cifre sono nella news sulle [incursioni indebolite](/it/news/${NERF_SLUG}). Per le tattiche ci sono le guide a [Barrow Deeps](/it/guides/wow-forever-barrow-deeps-raid-guide) e [Hyjal Summit](/it/guides/wow-forever-hyjal-summit-raid-guide).`,
    `Lo anunció Kaivax [en el foro oficial](${POST}) el 12 de diciembre a la 01:35 UTC, unos dos días después de abrir las bandas. Los nombres de objetos y jefes se quedan en inglés.

## Actualización del 15 de diciembre: el nuevo botín está activo {#actualizacion}

El 14 de diciembre a las 21:12 UTC (22:12 CET) [Kaivax confirmó](${LIVE}) que todos los objetos de banda que Blizzard quería cambiar están actualizados. Las [notas de correcciones](/es/news/${HOTFIX_SLUG}) nombran las tres bandas: **Barrow Deeps, Hyjal Summit y Onyxia's Lair**.

[La lista de Wowhead](${WH_ITEMS}), sacada de los datos del juego, cuenta más de 350 objetos modificados. Los que suben parten de nivel de objeto 65:

| Sección de la lista de Wowhead | Nuevos niveles de objeto |
| --- | --- |
| **Onyxia's Lair** | 68 o 70 |
| **Barrow Deeps** | 68 o 70 |
| **Hyjal Summit** | 68, 70 o 72 |
| **Otros objetos de final de juego**, como Quel'Serrar | 68, 70 o 72 |

Muchos otros objetos siguen a 65 y solo tienen estadísticas distintas. Lo siguiente es el [equipo JcJ](/es/news/${PVP_SLUG}). El resto del artículo explica el anuncio del 12 de diciembre.

## Qué cambia en el botín {#que-cambia}

En cuanto las hermandades empezaron a derrotar a los nuevos jefes, muchos jugadores escribieron que los objetos no merecían sustituir a su equipo de mazmorras. Blizzard quiere que el botín sirva también a quien **se preparó a fondo antes de las bandas**, y lo ha revisado:

- **primera mitad de cada banda**: los objetos son más útiles, con estadísticas y efectos mejor elegidos;
- **segunda mitad de cada banda**: además, un **pequeño aumento del nivel de objeto**;
- **cuántos objetos**: la mayoría de los que caen en las bandas;
- **cuándo**: anunciado para el **lunes 14 de diciembre de 2026** y publicado ese día.

Blizzard añade que va con cuidado: se ha comprometido a que el poder de los personajes de WoW Forever crezca poco con los años y quiere cumplirlo, premiando a la vez el esfuerzo de organizar una banda.

## Tres ejemplos: antes y después {#ejemplos}

Las cifras salen de las imágenes del mensaje oficial. Los tres objetos son de Hyjal Summit, requieren nivel 60 y antes de la actualización tenían nivel de objeto 65.

| Objeto y jefe | Antes | Tras la actualización |
| --- | --- | --- |
| **Hood of Twisted Renewal** (tela, cabeza), Ancient of Decay | 81 de armadura, 21 Intellect, 21 Spirit, 2% de crítico | 81 de armadura, 22 Intellect, 16 Spirit, 2% de crítico, hasta 29 de sanación y 10 de daño con hechizos |
| **Spritewing Mantle** (tela, hombros), Vaelorian | 75 de armadura, 25 Stamina, 14 Intellect, 1% de crítico, hasta 24 de sanación y 8 de daño con hechizos | 78 de armadura, 11 Stamina, 26 Intellect, 1% de crítico, hasta 31 de sanación y 10 de daño con hechizos |
| **Dusksong Dungarees** (cuero, piernas), Sylvestris Dusksong | 173 de armadura, 26 Agility, 20 Stamina, 17 Shadow Resistance, 1% de crítico | 184 de armadura, 27 Agility, 21 Stamina, 15 Shadow Resistance, 1% de crítico, 1,1% menos de probabilidad de que te esquiven o paren |

Nuestra lectura: las dos piezas de tela pasan a ser objetos de sanador, con sanación e Intellect en lugar de Spirit y Stamina, y las perneras de cuero ganan un efecto que ayuda a quien ataca cuerpo a cuerpo. En la lista de Wowhead la Hood mantiene su nivel de objeto, la Mantle sube a 68 y los Dungarees a 70.

## Qué hacer con los objetos que ya tienes {#consejo}

Antes de la actualización Blizzard **animaba a guardar el botín de las bandas** y a volver a mirarlo después. Es el momento: si apartaste objetos de Barrow Deeps, Hyjal Summit u Onyxia's Lair, compara sus nuevas estadísticas con lo que llevas antes de venderlos o desencantarlos.

## Lo que aún no sabemos {#no-sabemos}

- una lista oficial de los objetos modificados: Blizzard no la ha publicado;
- si han cambiado efectos como los que [varían con el día, la noche y las estaciones](/es/news/${EFFECTS_SLUG}): las notas no lo dicen.

Los jefes son más fáciles desde el 10 de diciembre: las cifras están en la noticia sobre el [nerf de las bandas](/es/news/${NERF_SLUG}). Para las tácticas tienes las guías de [Barrow Deeps](/es/guides/wow-forever-barrow-deeps-raid-guide) y [Hyjal Summit](/es/guides/wow-forever-hyjal-summit-raid-guide).`,
  ),
  faq: {
    en: [
      {
        q: "Is the WoW Forever raid loot update live?",
        a: "Yes, since 14 December 2026 at 21:12 UTC. It covers Barrow Deeps, Hyjal Summit and Onyxia's Lair.",
      },
      {
        q: "Should I keep the raid items I already have?",
        a: "Yes, at least until you have compared them: most raid items have been improved since 14 December 2026, and Blizzard itself advised keeping them.",
      },
      {
        q: "What item level is raid gear in WoW Forever?",
        a: "Between 65 and 72: many items went from 65 to 68 or 70, and some in Hyjal Summit to 72, according to Wowhead's list. Others stay at 65 with different stats.",
      },
    ],
    it: [
      {
        q: "Il nuovo bottino delle incursioni di WoW Forever è attivo?",
        a: "Sì, dal 14 dicembre 2026 alle 22:12 italiane. Riguarda Barrow Deeps, Hyjal Summit e Onyxia's Lair.",
      },
      {
        q: "Conviene tenere gli oggetti delle incursioni già presi?",
        a: "Sì, almeno finché non li hai confrontati: dal 14 dicembre 2026 la maggior parte è migliorata, e Blizzard stessa consigliava di tenerli.",
      },
      {
        q: "Che livello oggetto ha il bottino delle incursioni di WoW Forever?",
        a: "Tra 65 e 72: molti oggetti sono passati da 65 a 68 o 70, e alcuni di Hyjal Summit a 72, secondo l'elenco di Wowhead. Altri restano a 65 con statistiche diverse.",
      },
    ],
    es: [
      {
        q: "¿Está activo el nuevo botín de las bandas de WoW Forever?",
        a: "Sí, desde el 14 de diciembre de 2026 a las 21:12 UTC. Afecta a Barrow Deeps, Hyjal Summit y Onyxia's Lair.",
      },
      {
        q: "¿Debo guardar los objetos de banda que ya tengo?",
        a: "Sí, al menos hasta compararlos: desde el 14 de diciembre de 2026 la mayoría ha mejorado, y la propia Blizzard aconsejaba guardarlos.",
      },
      {
        q: "¿Qué nivel de objeto tiene el botín de las bandas de WoW Forever?",
        a: "Entre 65 y 72: muchos objetos han pasado de 65 a 68 o 70, y algunos de Hyjal Summit a 72, según la lista de Wowhead. Otros siguen a 65 con estadísticas distintas.",
      },
    ],
  },
};

export default item;
