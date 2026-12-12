import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Bottino delle incursioni rivisto, atteso per il 14/12/2026. Fonte, letta il 12/12 mattina:
 * - "WoW Forever Raid Items Update Incoming" (topic US 2447823, Kaivax, 12/12 01:35 UTC). Le statistiche dei tre esempi
 *   sono lette dalle sei immagini del post (prima e dopo). Le immagini "dopo" non mostrano il livello oggetto: non lo diciamo.
 * Annunciato, non ancora online: quando esce l'hotfix, aggiornare con `updated`.
 */
const POST = "https://us.forums.blizzard.com/en/wow/t/wow-forever-raid-items-update-incoming/2447823";
const NERF_SLUG = "raid-nerfs-barrow-deeps-hyjal-summit-hotfixes-december-10";
const EFFECTS_SLUG = "raid-loot-day-night-season-effects-moonwoven-bulwark";

const item: NewsItem = {
  slug: "raid-loot-update-december-14-item-level-barrow-deeps-hyjal-summit",
  date: "2026-12-12",
  source: "blizzard",
  topic: "news",
  url: POST,
  image: media.newsRaidLootUpdate.src,
  imageAlt: media.newsRaidLootUpdate.alt,
  guides: ["wow-forever-barrow-deeps-raid-guide", "wow-forever-hyjal-summit-raid-guide", "wow-forever-level-60-endgame"],
  title: n(
    "WoW Forever raid loot gets better on 14 December: new stats and higher item levels, so keep your drops",
    "Bottino delle incursioni di WoW Forever migliorato dal 14 dicembre: conviene tenere gli oggetti",
    "El botín de las bandas de WoW Forever mejora el 14 de diciembre: conviene guardar los objetos",
  ),
  metaTitle: n(
    "WoW Forever raid loot update 14 December: item level",
    "Bottino incursioni WoW Forever: cambia il 14 dicembre",
    "Botín de bandas WoW Forever: cambios el 14/12",
  ),
  summary: n(
    "Blizzard is improving most of the items that drop in the WoW Forever raids, with hotfixes expected on Monday 14 December 2026. Bosses in the first half of each raid will drop more useful items; those in the second half will also get a modest increase in item level. Blizzard advises raiders to keep the drops they already have, because they may become worth wearing after the update.",
    "Blizzard migliora la maggior parte degli oggetti che si trovano nelle incursioni di WoW Forever, con hotfix attesi per lunedì 14 dicembre 2026. I boss della prima metà di ogni incursione daranno oggetti più utili; quelli della seconda metà avranno anche un piccolo aumento del livello oggetto. Blizzard consiglia di tenere il bottino già preso, perché dopo l'aggiornamento potrebbe valere la pena indossarlo.",
    "Blizzard mejora la mayoría de los objetos que caen en las bandas de WoW Forever, con correcciones previstas para el lunes 14 de diciembre de 2026. Los jefes de la primera mitad de cada banda darán objetos más útiles; los de la segunda mitad tendrán además un pequeño aumento del nivel de objeto. Blizzard aconseja guardar el botín ya conseguido, porque tras la actualización puede valer la pena equiparlo.",
  ),
  description: n(
    "WoW Forever raid loot changes on 14 December 2026: better stats, higher item levels in late bosses and three before and after examples from Blizzard.",
    "Il bottino delle incursioni di WoW Forever cambia il 14/12/2026: statistiche migliori, livello oggetto più alto e tre esempi prima e dopo.",
    "El botín de las bandas de WoW Forever cambia el 14/12/2026: mejores estadísticas, más nivel de objeto y tres ejemplos de antes y después.",
  ),
  highlights: {
    en: [
      { label: "When", text: "hotfixes expected on Monday 14 December 2026", anchor: "what-changes" },
      { label: "First bosses", text: "more useful stats on the same items", anchor: "what-changes" },
      { label: "Last bosses", text: "also a modest increase in item level", anchor: "what-changes" },
      { label: "Examples", text: "Hood of Twisted Renewal, Spritewing Mantle, Dusksong Dungarees", anchor: "examples" },
      { label: "Advice", text: "do not sell or disenchant your raid drops now", anchor: "advice" },
    ],
    it: [
      { label: "Quando", text: "hotfix attesi per lunedì 14 dicembre 2026", anchor: "cosa-cambia" },
      { label: "Primi boss", text: "statistiche più utili sugli stessi oggetti", anchor: "cosa-cambia" },
      { label: "Ultimi boss", text: "anche un piccolo aumento del livello oggetto", anchor: "cosa-cambia" },
      { label: "Esempi", text: "Hood of Twisted Renewal, Spritewing Mantle, Dusksong Dungarees", anchor: "esempi" },
      { label: "Consiglio", text: "per ora non vendere né disincantare il bottino", anchor: "consiglio" },
    ],
    es: [
      { label: "Cuándo", text: "correcciones previstas para el lunes 14 de diciembre de 2026", anchor: "que-cambia" },
      { label: "Primeros jefes", text: "estadísticas más útiles en los mismos objetos", anchor: "que-cambia" },
      { label: "Últimos jefes", text: "además, un pequeño aumento del nivel de objeto", anchor: "que-cambia" },
      { label: "Ejemplos", text: "Hood of Twisted Renewal, Spritewing Mantle, Dusksong Dungarees", anchor: "ejemplos" },
      { label: "Consejo", text: "por ahora no vendas ni desencantes el botín", anchor: "consejo" },
    ],
  },
  body: n(
    `Kaivax announced it [on the official forums](${POST}) on 12 December at 01:35 UTC, about two days after the raids opened. Item and boss names stay in English, as in the game.

## What changes in raid loot {#what-changes}

As soon as guilds began to kill the new bosses, many players wrote that the drops were not worth replacing their dungeon gear. Blizzard agrees that part of the loot should suit characters **who already prepared well before the raids**, and is reworking it:

- **first half of each raid**: the items become more useful, with better chosen stats and effects;
- **second half of each raid**: on top of that, a **modest increase in item level**;
- **how many items**: a majority of the raid drops;
- **when**: the work should be finished on **Monday 14 December 2026**, with the hotfixes. No time is given.

Blizzard adds that it is moving carefully: it has promised to keep the growth of player power in WoW Forever low over the years, and wants to respect that while rewarding the effort of organising a raid.

## Three examples: before and after {#examples}

The figures come from the images in the official post. All three items come from Hyjal Summit, require level 60 and have item level 65 today.

| Item and boss | Today | After the update |
| --- | --- | --- |
| **Hood of Twisted Renewal** (cloth, head), Ancient of Decay | 81 Armor, 21 Intellect, 21 Spirit, 2% critical strike | 81 Armor, 22 Intellect, 16 Spirit, 2% critical strike, up to 29 healing and 10 spell damage |
| **Spritewing Mantle** (cloth, shoulder), Vaelorian | 75 Armor, 25 Stamina, 14 Intellect, 1% critical strike, up to 24 healing and 8 spell damage | 78 Armor, 11 Stamina, 26 Intellect, 1% critical strike, up to 31 healing and 10 spell damage |
| **Dusksong Dungarees** (leather, legs), Sylvestris Dusksong | 173 Armor, 26 Agility, 20 Stamina, 17 Shadow Resistance, 1% critical strike | 184 Armor, 27 Agility, 21 Stamina, 15 Shadow Resistance, 1% critical strike, 1.1% less chance to be dodged or parried |

Our reading: the two cloth pieces become real healer items, with healing and Intellect in place of Spirit and Stamina, while the leather legs gain an effect that helps whoever attacks in melee. The images do not show the new item level, so we do not know by how much it rises.

## What to do with the items you have {#advice}

Blizzard **encourages raiders to keep their raid drops** and look at them again after the update. The practical advice is simple: until 14 December do not sell or disenchant items from Barrow Deeps and Hyjal Summit, even if they look weak today. The post speaks of "the raids" without a full list, and its examples are all from Hyjal Summit.

## What we do not know yet {#unknown}

- the complete list of changed items and the new item levels;
- whether the items of Onyxia's Lair are included;
- whether effects such as those that [change with day, night and seasons](/en/news/${EFFECTS_SLUG}) will be touched.

The bosses became easier on 10 December: the figures are in our article on the [raid nerfs](/en/news/${NERF_SLUG}). For tactics, see the guides to [Barrow Deeps](/en/guides/wow-forever-barrow-deeps-raid-guide) and [Hyjal Summit](/en/guides/wow-forever-hyjal-summit-raid-guide).`,
    `L'annuncio è di Kaivax, [sul forum ufficiale](${POST}), il 12 dicembre alle 2:35 italiane, circa due giorni dopo l'apertura delle incursioni. I nomi di oggetti e boss restano in inglese, come nel gioco.

## Cosa cambia nel bottino {#cosa-cambia}

Appena le gilde hanno iniziato a battere i nuovi boss, molti giocatori hanno scritto che gli oggetti non valevano il cambio con l'equipaggiamento dei dungeon. Blizzard vuole che il bottino vada bene anche a chi **si è preparato a lungo prima delle incursioni**, e lo sta rivedendo:

- **prima metà di ogni incursione**: gli oggetti diventano più utili, con statistiche ed effetti scelti meglio;
- **seconda metà di ogni incursione**: in più, un **piccolo aumento del livello oggetto**;
- **quanti oggetti**: la maggior parte di quelli delle incursioni;
- **quando**: il lavoro dovrebbe finire **lunedì 14 dicembre 2026**, con gli hotfix. Non c'è un orario.

Blizzard aggiunge che procede con cautela: ha promesso di far crescere poco la potenza dei personaggi di WoW Forever negli anni e vuole mantenere l'impegno, premiando però la fatica di organizzare un'incursione.

## Tre esempi: prima e dopo {#esempi}

Le cifre vengono dalle immagini del post ufficiale. I tre oggetti sono di Hyjal Summit, richiedono il livello 60 e oggi hanno livello oggetto 65.

| Oggetto e boss | Oggi | Dopo l'aggiornamento |
| --- | --- | --- |
| **Hood of Twisted Renewal** (stoffa, testa), Ancient of Decay | 81 armatura, 21 Intellect, 21 Spirit, 2% di critico | 81 armatura, 22 Intellect, 16 Spirit, 2% di critico, fino a 29 cure e 10 danni magici |
| **Spritewing Mantle** (stoffa, spalle), Vaelorian | 75 armatura, 25 Stamina, 14 Intellect, 1% di critico, fino a 24 cure e 8 danni magici | 78 armatura, 11 Stamina, 26 Intellect, 1% di critico, fino a 31 cure e 10 danni magici |
| **Dusksong Dungarees** (cuoio, gambe), Sylvestris Dusksong | 173 armatura, 26 Agility, 20 Stamina, 17 Shadow Resistance, 1% di critico | 184 armatura, 27 Agility, 21 Stamina, 15 Shadow Resistance, 1% di critico, 1,1% in meno di essere schivati o parati |

Lettura nostra: i due pezzi di stoffa diventano veri oggetti da guaritore, con cure e Intellect al posto di Spirit e Stamina, mentre i pantaloni di cuoio hanno un effetto che aiuta chi attacca in mischia. Le immagini non mostrano il nuovo livello oggetto, quindi non sappiamo di quanto sale.

## Cosa fare con gli oggetti già presi {#consiglio}

Blizzard **invita a tenere il bottino delle incursioni** e a riguardarlo dopo l'aggiornamento. In pratica: fino al 14 dicembre non vendere né disincantare gli oggetti di Barrow Deeps e Hyjal Summit, anche se oggi sembrano deboli. Il post parla delle «incursioni» senza un elenco completo, e gli esempi sono tutti di Hyjal Summit.

## Cosa non sappiamo ancora {#non-sappiamo}

- l'elenco completo degli oggetti modificati e i nuovi livelli oggetto;
- se sono compresi gli oggetti di Onyxia's Lair;
- se cambieranno effetti come quelli che [variano con giorno, notte e stagioni](/it/news/${EFFECTS_SLUG}).

I boss sono più facili dal 10 dicembre: le cifre sono nella news sulle [incursioni indebolite](/it/news/${NERF_SLUG}). Per le tattiche ci sono le guide a [Barrow Deeps](/it/guides/wow-forever-barrow-deeps-raid-guide) e [Hyjal Summit](/it/guides/wow-forever-hyjal-summit-raid-guide).`,
    `Lo anunció Kaivax [en el foro oficial](${POST}) el 12 de diciembre a la 01:35 UTC, unos dos días después de abrir las bandas. Los nombres de objetos y jefes se quedan en inglés.

## Qué cambia en el botín {#que-cambia}

En cuanto las hermandades empezaron a derrotar a los nuevos jefes, muchos jugadores escribieron que los objetos no merecían sustituir a su equipo de mazmorras. Blizzard quiere que el botín sirva también a quien **se preparó a fondo antes de las bandas**, y lo está revisando:

- **primera mitad de cada banda**: los objetos serán más útiles, con estadísticas y efectos mejor elegidos;
- **segunda mitad de cada banda**: además, un **pequeño aumento del nivel de objeto**;
- **cuántos objetos**: la mayoría de los que caen en las bandas;
- **cuándo**: el trabajo debería terminar el **lunes 14 de diciembre de 2026**, con las correcciones. No se da una hora.

Blizzard añade que va con cuidado: se ha comprometido a que el poder de los personajes de WoW Forever crezca poco con los años y quiere cumplirlo, premiando a la vez el esfuerzo de organizar una banda.

## Tres ejemplos: antes y después {#ejemplos}

Las cifras salen de las imágenes del mensaje oficial. Los tres objetos son de Hyjal Summit, requieren nivel 60 y hoy tienen nivel de objeto 65.

| Objeto y jefe | Hoy | Tras la actualización |
| --- | --- | --- |
| **Hood of Twisted Renewal** (tela, cabeza), Ancient of Decay | 81 de armadura, 21 Intellect, 21 Spirit, 2% de crítico | 81 de armadura, 22 Intellect, 16 Spirit, 2% de crítico, hasta 29 de sanación y 10 de daño con hechizos |
| **Spritewing Mantle** (tela, hombros), Vaelorian | 75 de armadura, 25 Stamina, 14 Intellect, 1% de crítico, hasta 24 de sanación y 8 de daño con hechizos | 78 de armadura, 11 Stamina, 26 Intellect, 1% de crítico, hasta 31 de sanación y 10 de daño con hechizos |
| **Dusksong Dungarees** (cuero, piernas), Sylvestris Dusksong | 173 de armadura, 26 Agility, 20 Stamina, 17 Shadow Resistance, 1% de crítico | 184 de armadura, 27 Agility, 21 Stamina, 15 Shadow Resistance, 1% de crítico, 1,1% menos de probabilidad de que te esquiven o paren |

Nuestra lectura: las dos piezas de tela pasan a ser objetos de sanador, con sanación e Intellect en lugar de Spirit y Stamina, y las perneras de cuero ganan un efecto que ayuda a quien ataca cuerpo a cuerpo. Las imágenes no muestran el nuevo nivel de objeto, así que no sabemos cuánto sube.

## Qué hacer con los objetos que ya tienes {#consejo}

Blizzard **anima a guardar el botín de las bandas** y a volver a mirarlo tras la actualización. En la práctica: hasta el 14 de diciembre no vendas ni desencantes objetos de Barrow Deeps y Hyjal Summit, aunque hoy parezcan flojos. El mensaje habla de «las bandas» sin una lista completa, y los ejemplos son todos de Hyjal Summit.

## Lo que aún no sabemos {#no-sabemos}

- la lista completa de objetos modificados y los nuevos niveles de objeto;
- si se incluyen los objetos de Onyxia's Lair;
- si cambiarán efectos como los que [varían con el día, la noche y las estaciones](/es/news/${EFFECTS_SLUG}).

Los jefes son más fáciles desde el 10 de diciembre: las cifras están en la noticia sobre el [nerf de las bandas](/es/news/${NERF_SLUG}). Para las tácticas tienes las guías de [Barrow Deeps](/es/guides/wow-forever-barrow-deeps-raid-guide) y [Hyjal Summit](/es/guides/wow-forever-hyjal-summit-raid-guide).`,
  ),
  faq: {
    en: [
      {
        q: "When does WoW Forever raid loot get better?",
        a: "Blizzard expects to finish the work on Monday 14 December 2026 and release it with hotfixes. It has not given a time.",
      },
      {
        q: "Should I keep the raid items I already have?",
        a: "Yes. Blizzard itself encourages raiders to hold on to their drops, because many may become more desirable after the update.",
      },
      {
        q: "Will raid items have a higher item level?",
        a: "Yes, but only modestly and for the bosses in the second half of each raid. In the first half Blizzard is mainly improving how useful the items are.",
      },
    ],
    it: [
      {
        q: "Quando migliora il bottino delle incursioni di WoW Forever?",
        a: "Blizzard conta di finire il lavoro lunedì 14 dicembre 2026 e di pubblicarlo con gli hotfix. Non ha dato un orario.",
      },
      {
        q: "Conviene tenere gli oggetti delle incursioni già presi?",
        a: "Sì. È Blizzard stessa a invitare a tenere il bottino, perché molti oggetti potrebbero diventare più interessanti dopo l'aggiornamento.",
      },
      {
        q: "Gli oggetti delle incursioni avranno un livello più alto?",
        a: "Sì, ma di poco e solo per i boss della seconda metà di ogni incursione. Nella prima metà Blizzard migliora soprattutto l'utilità degli oggetti.",
      },
    ],
    es: [
      {
        q: "¿Cuándo mejora el botín de las bandas de WoW Forever?",
        a: "Blizzard espera terminar el trabajo el lunes 14 de diciembre de 2026 y publicarlo con las correcciones. No ha dado una hora.",
      },
      {
        q: "¿Debo guardar los objetos de banda que ya tengo?",
        a: "Sí. La propia Blizzard anima a guardar el botín, porque muchos objetos pueden resultar más interesantes tras la actualización.",
      },
      {
        q: "¿Los objetos de banda tendrán más nivel de objeto?",
        a: "Sí, pero poco y solo en los jefes de la segunda mitad de cada banda. En la primera mitad Blizzard mejora sobre todo la utilidad de los objetos.",
      },
    ],
  },
};

export default item;
