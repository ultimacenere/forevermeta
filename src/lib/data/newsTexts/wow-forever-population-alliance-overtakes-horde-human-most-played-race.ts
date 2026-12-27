import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Sorpasso dell'Alleanza nel censimento di Raider.IO. Fonti, lette il 27/12/2026 mattina:
 * - Raider.IO, pagina della popolazione, rilevazione del 27/12 09:15 UTC: tutti i livelli (11.365.187 personaggi) e solo
 *   livello 60 (1.305.505, stesso indirizzo con level=max);
 * - Endgame Tools: gli stessi dati di Raider.IO letti il 13/11 alle 15:55 UTC (3.803.089 personaggi), per il confronto;
 * - Game Rant, 26/12 15:00 UTC: ha dato la notizia sui dati del 25/12;
 * - WoWStats.io, 27/12 09:36 UTC: campione diverso (gilde pubbliche, profili aggiornati negli ultimi 30 giorni), che vede
 *   ancora avanti l'Orda.
 * Raider.IO non dice in che giorno è avvenuto il sorpasso e avverte che le variazioni possono dipendere dalla copertura:
 * scritto nella news. Il legame con i limiti di Blizzard del 10/11 è un'ipotesi nostra, scritta come tale.
 */
const RIO = "https://forever.raiderio.com/population";
const RIO60 = "https://forever.raiderio.com/population?level=max";
const ENDGAME = "https://endgametools.com/en/wow-forever/news/wow-forever-population-races-classes";
const GAMERANT = "https://gamerant.com/world-of-warcraft-wow-forever-most-popular-faction-race-alliance-human/";
const STATS = "https://wowstats.io/forever/statistics";
const BALANCE_SLUG = "pvp-faction-balance-november-10";
const NUMBERS_SLUG = "forever-by-the-numbers-15-million-characters";

const item: NewsItem = {
  slug: "wow-forever-population-alliance-overtakes-horde-human-most-played-race",
  date: "2026-12-27",
  source: "site",
  topic: "news",
  image: media.newsPopulation.src,
  imageAlt: media.newsPopulation.alt,
  guides: ["wow-forever-races-classes", "wow-forever-rulesets"],
  title: n(
    "WoW Forever population: the Alliance overtakes the Horde, but not at level 60",
    "Popolazione di WoW Forever: l'Alleanza supera l'Orda, ma non al livello 60",
    "Población de WoW Forever: la Alianza supera a la Horda, pero no al nivel 60",
  ),
  metaTitle: n(
    "WoW Forever population: Alliance overtakes Horde",
    "WoW Forever, popolazione: l'Alleanza supera l'Orda",
    "Población de WoW Forever: la Alianza supera a la Horda",
  ),
  summary: n(
    "The Alliance is now the larger faction in WoW Forever, with 51.1% of the 11.4 million characters tracked by Raider.IO on 27 December 2026. Human is the most played race (18.5%), just ahead of Undead (18.2%), and Hunter the most played class. At level 60 the Horde still leads, with 53.1%.",
    "L'Alleanza è ora la fazione più numerosa di WoW Forever: ha il 51,1% degli 11,4 milioni di personaggi contati da Raider.IO il 27 dicembre 2026. La razza più giocata è Human (18,5%), appena davanti a Undead (18,2%), e la classe più giocata è l'Hunter. Al livello 60 però è ancora avanti l'Orda, con il 53,1%.",
    "La Alianza es ahora la facción más numerosa de WoW Forever: tiene el 51,1 % de los 11,4 millones de personajes que Raider.IO contaba el 27 de diciembre de 2026. La raza más jugada es Human (18,5 %), justo por delante de Undead (18,2 %), y la clase más jugada, Hunter. Al nivel 60, sin embargo, sigue por delante la Horda, con el 53,1 %.",
  ),
  description: n(
    "Alliance 51.1%, Horde 48.9%: WoW Forever population on 27 December 2026 by faction, race, class and ruleset, and why level 60 looks different.",
    "Alleanza 51,1%, Orda 48,9%: la popolazione di WoW Forever al 27 dicembre 2026 per fazione, razza, classe e set di regole, e al livello 60.",
    "Alianza 51,1 %, Horda 48,9 %: la población de WoW Forever a 27 de diciembre de 2026 por facción, raza, clase y reglas, y al nivel 60.",
  ),
  highlights: {
    en: [
      { label: "Alliance 51.1%", text: "it was 48.4% in mid-November", anchor: "factions" },
      { label: "PvP is almost even", text: "from 44.3% to 50.3% Alliance", anchor: "rulesets" },
      { label: "Level 60", text: "the Horde still leads with 53.1%", anchor: "level-60" },
      { label: "Races and classes", text: "Human and Hunter are first", anchor: "races-classes" },
      { label: "How far to trust it", text: "another tracker still has the Horde ahead", anchor: "limits" },
    ],
    it: [
      { label: "Alleanza al 51,1%", text: "a metà novembre era al 48,4%", anchor: "fazioni" },
      { label: "PvP quasi in parità", text: "Alleanza dal 44,3% al 50,3%", anchor: "set-di-regole" },
      { label: "Livello 60", text: "l'Orda è ancora avanti con il 53,1%", anchor: "livello-60" },
      { label: "Razze e classi", text: "Human e Hunter al primo posto", anchor: "razze-classi" },
      { label: "Quanto fidarsi", text: "un altro sito vede ancora avanti l'Orda", anchor: "limiti" },
    ],
    es: [
      { label: "Alianza, 51,1 %", text: "a mediados de noviembre tenía el 48,4 %", anchor: "facciones" },
      { label: "JcJ casi igualado", text: "la Alianza pasa del 44,3 % al 50,3 %", anchor: "reglas" },
      { label: "Nivel 60", text: "la Horda sigue por delante con el 53,1 %", anchor: "nivel-60" },
      { label: "Razas y clases", text: "Human y Hunter en primer lugar", anchor: "razas-clases" },
      { label: "Hasta qué punto fiarse", text: "otra web aún ve por delante a la Horda", anchor: "limites" },
    ],
  },
  body: n(
    `[Game Rant](${GAMERANT}) reported the change on 26 December, using the previous day's data. We read the [Raider.IO census](${RIO}) again on the 27th (snapshot of 09:15 UTC) and compared it with [the same page as it stood on 13 November](${ENDGAME}), recorded by Endgame Tools. These are not Blizzard figures: they count characters from level 10 up, not players.

## Alliance and Horde, then and now {#factions}

| Raider.IO census | 13 November | 27 December |
|---|---|---|
| Characters tracked | 3,803,089 | 11,365,187 |
| Alliance | 48.4% | **51.1%** |
| Horde | **51.6%** | 48.9% |

The Alliance leads by 255,595 characters. The two big regions differ: in Europe it has 52.2%, while in the Americas the Horde is ahead by a hair, 50.1% to 49.9%.

## PvP rulesets are almost even {#rulesets}

The biggest change is on PvP, where the Horde had a clear majority in November.

| Ruleset | Alliance, 13 November | Alliance, 27 December |
|---|---|---|
| Normal | 50.6% | 50.9% |
| PvP | 44.3% | **50.3%** |
| Roleplay | 64.7% | 62.4% |
| Roleplay-PvP | 45.1% | 48.6% |

On 10 November Blizzard made it [harder to create characters of the larger faction](/en/news/${BALANCE_SLUG}) on PvP, with 50/50 as the goal. The numbers have moved in that direction, but neither Blizzard nor Raider.IO says how much of it comes from those limits.

## At level 60 the Horde is still ahead {#level-60}

Filter the census to [level 60 only](${RIO60}) and the picture flips: of 1,305,505 characters, **53.1% are Horde** and 46.9% Alliance. Undead is still the top race there with 21.0%, against 16.6% for Human, and Paladin is the top class with 14.4%.

So the Alliance's lead comes from characters that are still levelling. If you are choosing a faction for raids or PvP at 60, this is the more useful figure. The closest balance at 60 is on Normal, with 50.8% Horde.

## Most played races and classes {#races-classes}

| Race | 13 November | 27 December |
|---|---|---|
| Human | 17.9% | **18.5%** |
| Undead | **20.4%** | 18.2% |
| Night Elf | 10.4% | 11.3% |
| Tauren | 9.0% | 9.0% |
| Orc | 10.0% | 9.0% |
| Dwarf | 8.9% | 8.9% |
| Gnome | 6.4% | 6.9% |
| Troll | 6.5% | 6.8% |
| Windshaper Skyborne (Horde) | 5.6% | 5.8% |
| High Order Skyborne (Alliance) | 4.7% | 5.6% |

Only 30,721 characters separate Human from Undead, so the order could change again. Undead Paladin, one of the [combinations new to Forever](/en/guides/wow-forever-races-classes), is still the most common pair with 6.3%.

Among classes, **Hunter** is first with 14.8%, ahead of Paladin (13.1%), which led in November, and Druid (12.3%). Rogue is last with 9.1%.

## How far to trust these numbers {#limits}

- **They are characters, not players.** One person can have several, and the census keeps those nobody plays any more.
- **Coverage grows.** Raider.IO itself warns that changes can reflect how many characters it tracks. It has three times as many as in mid-November.
- **Not every tracker agrees.** [WoWStats.io](${STATS}), read on the same morning, has the Horde ahead with 51.7% and Undead first with 19.7%. Its sample is smaller, about 1.57 million characters, and is built largely from guild rosters.

Blizzard's only official count remains the [15,160,147 characters created](/en/news/${NUMBERS_SLUG}) published in November, with no split by faction.`,
    `Del sorpasso ha scritto [Game Rant](${GAMERANT}) il 26 dicembre, con i dati del giorno prima. Il 27 abbiamo riletto il [censimento di Raider.IO](${RIO}) (rilevazione delle 10:15 in Italia) e l'abbiamo confrontato con [la stessa pagina com'era il 13 novembre](${ENDGAME}), registrata da Endgame Tools. Non sono cifre di Blizzard: contano i personaggi dal livello 10 in su, non i giocatori.

## Alleanza e Orda, prima e adesso {#fazioni}

| Censimento di Raider.IO | 13 novembre | 27 dicembre |
|---|---|---|
| Personaggi contati | 3.803.089 | 11.365.187 |
| Alleanza | 48,4% | **51,1%** |
| Orda | **51,6%** | 48,9% |

L'Alleanza è avanti di 255.595 personaggi. Le due regioni più grandi sono diverse: in Europa ha il 52,2%, nelle Americhe è avanti l'Orda per un soffio, 50,1% a 49,9%.

## Sul PvP è quasi parità {#set-di-regole}

Il cambiamento più grande è sul PvP, dove a novembre l'Orda aveva una maggioranza netta.

| Set di regole | Alleanza, 13 novembre | Alleanza, 27 dicembre |
|---|---|---|
| Normal | 50,6% | 50,9% |
| PvP | 44,3% | **50,3%** |
| Roleplay | 64,7% | 62,4% |
| Roleplay-PvP | 45,1% | 48,6% |

Il 10 novembre Blizzard ha reso [più difficile creare personaggi della fazione più numerosa](/it/news/${BALANCE_SLUG}) sul PvP, con il 50/50 come obiettivo. I numeri sono andati in quella direzione, ma né Blizzard né Raider.IO dicono quanto dipenda da quei limiti.

## Al livello 60 è ancora avanti l'Orda {#livello-60}

Se si guardano [solo i personaggi al livello 60](${RIO60}) il risultato si ribalta: su 1.305.505, il **53,1% è dell'Orda** e il 46,9% dell'Alleanza. Lì la prima razza è ancora Undead con il 21,0%, contro il 16,6% di Human, e la prima classe è il Paladin con il 14,4%.

Il vantaggio dell'Alleanza viene quindi da personaggi che stanno ancora salendo di livello. Se state scegliendo la fazione per le incursioni o per il PvP al 60, il dato più utile è questo. Al 60 il set di regole più equilibrato è Normal, con l'Orda al 50,8%.

## Le razze e le classi più giocate {#razze-classi}

| Razza | 13 novembre | 27 dicembre |
|---|---|---|
| Human | 17,9% | **18,5%** |
| Undead | **20,4%** | 18,2% |
| Night Elf | 10,4% | 11,3% |
| Tauren | 9,0% | 9,0% |
| Orc | 10,0% | 9,0% |
| Dwarf | 8,9% | 8,9% |
| Gnome | 6,4% | 6,9% |
| Troll | 6,5% | 6,8% |
| Windshaper Skyborne (Orda) | 5,6% | 5,8% |
| High Order Skyborne (Alleanza) | 4,7% | 5,6% |

Tra Human e Undead ci sono solo 30.721 personaggi, quindi l'ordine può cambiare ancora. Undead Paladin, una delle [combinazioni nuove di Forever](/it/guides/wow-forever-races-classes), resta la coppia più diffusa con il 6,3%.

Tra le classi è primo l'**Hunter** con il 14,8%, davanti al Paladin (13,1%), che a novembre era in testa, e al Druid (12,3%). Ultimo il Rogue con il 9,1%.

## Quanto fidarsi di questi numeri {#limiti}

- **Sono personaggi, non giocatori.** Una persona può averne diversi, e il censimento conta anche quelli che nessuno usa più.
- **La copertura cresce.** È Raider.IO ad avvertire che le variazioni possono dipendere da quanti personaggi riesce a contare: sono il triplo rispetto a metà novembre.
- **Non tutti i siti concordano.** [WoWStats.io](${STATS}), letto la stessa mattina, vede ancora avanti l'Orda con il 51,7% e Undead prima razza con il 19,7%. Il suo campione è più piccolo, circa 1,57 milioni di personaggi, e parte in buona parte dagli elenchi delle gilde.

L'unico conteggio ufficiale di Blizzard resta quello dei [15.160.147 personaggi creati](/it/news/${NUMBERS_SLUG}), pubblicato a novembre e senza divisione per fazione.`,
    `[Game Rant](${GAMERANT}) contó el cambio el 26 de diciembre, con los datos del día anterior. El 27 volvimos a leer el [censo de Raider.IO](${RIO}) (datos de las 10:15, hora peninsular) y lo comparamos con [la misma página tal como estaba el 13 de noviembre](${ENDGAME}), recogida por Endgame Tools. No son cifras de Blizzard: cuentan personajes a partir del nivel 10, no jugadores.

## Alianza y Horda, antes y ahora {#facciones}

| Censo de Raider.IO | 13 de noviembre | 27 de diciembre |
|---|---|---|
| Personajes contados | 3.803.089 | 11.365.187 |
| Alianza | 48,4 % | **51,1 %** |
| Horda | **51,6 %** | 48,9 % |

La Alianza va por delante por 255.595 personajes. Las dos regiones grandes son distintas: en Europa tiene el 52,2 %, y en América la Horda gana por muy poco, 50,1 % a 49,9 %.

## En JcJ hay casi un empate {#reglas}

El mayor cambio está en JcJ, donde en noviembre la Horda tenía una mayoría clara.

| Conjunto de reglas | Alianza, 13 de noviembre | Alianza, 27 de diciembre |
|---|---|---|
| Normal | 50,6 % | 50,9 % |
| JcJ | 44,3 % | **50,3 %** |
| Rol | 64,7 % | 62,4 % |
| Rol-JcJ | 45,1 % | 48,6 % |

El 10 de noviembre Blizzard hizo [más difícil crear personajes de la facción más poblada](/es/news/${BALANCE_SLUG}) en JcJ, con el 50/50 como objetivo. Las cifras han ido en esa dirección, pero ni Blizzard ni Raider.IO dicen cuánto se debe a esos límites.

## Al nivel 60 la Horda sigue por delante {#nivel-60}

Si se miran [solo los personajes de nivel 60](${RIO60}), el resultado se da la vuelta: de 1.305.505, el **53,1 % es de la Horda** y el 46,9 % de la Alianza. Ahí la primera raza sigue siendo Undead con el 21,0 %, frente al 16,6 % de Human, y la primera clase es Paladin con el 14,4 %.

La ventaja de la Alianza viene, por tanto, de personajes que todavía están subiendo de nivel. Si estáis eligiendo facción para las bandas o para el JcJ al 60, este es el dato más útil. Al 60 el conjunto de reglas más equilibrado es Normal, con la Horda en el 50,8 %.

## Las razas y clases más jugadas {#razas-clases}

| Raza | 13 de noviembre | 27 de diciembre |
|---|---|---|
| Human | 17,9 % | **18,5 %** |
| Undead | **20,4 %** | 18,2 % |
| Night Elf | 10,4 % | 11,3 % |
| Tauren | 9,0 % | 9,0 % |
| Orc | 10,0 % | 9,0 % |
| Dwarf | 8,9 % | 8,9 % |
| Gnome | 6,4 % | 6,9 % |
| Troll | 6,5 % | 6,8 % |
| Windshaper Skyborne (Horda) | 5,6 % | 5,8 % |
| High Order Skyborne (Alianza) | 4,7 % | 5,6 % |

Entre Human y Undead hay solo 30.721 personajes, así que el orden puede volver a cambiar. Undead Paladin, una de las [combinaciones nuevas de Forever](/es/guides/wow-forever-races-classes), sigue siendo la pareja más común con el 6,3 %.

Entre las clases, **Hunter** es la primera con el 14,8 %, por delante de Paladin (13,1 %), que lideraba en noviembre, y de Druid (12,3 %). Rogue es la última con el 9,1 %.

## Hasta qué punto fiarse de estas cifras {#limites}

- **Son personajes, no jugadores.** Una persona puede tener varios, y el censo cuenta también los que ya nadie usa.
- **La cobertura crece.** El propio Raider.IO avisa de que los cambios pueden deberse a cuántos personajes consigue contar: son el triple que a mediados de noviembre.
- **No todas las webs coinciden.** [WoWStats.io](${STATS}), leída la misma mañana, aún ve por delante a la Horda con el 51,7 % y a Undead como primera raza con el 19,7 %. Su muestra es más pequeña, unos 1,57 millones de personajes, y sale en buena parte de las listas de las hermandades.

El único recuento oficial de Blizzard sigue siendo el de los [15.160.147 personajes creados](/es/news/${NUMBERS_SLUG}), publicado en noviembre y sin división por facción.`,
  ),
  faq: {
    en: [
      {
        q: "Is the Alliance or the Horde bigger in WoW Forever?",
        a: "The Alliance, with 51.1% of the 11,365,187 characters tracked by Raider.IO on 27 December 2026, against 48.9% for the Horde. At level 60 it is the other way round: 53.1% Horde and 46.9% Alliance.",
      },
      {
        q: "What is the most played race in WoW Forever?",
        a: "Human, with 18.5% of characters according to Raider.IO on 27 December 2026, just ahead of Undead with 18.2%. At level 60 Undead is still first with 21.0%.",
      },
      {
        q: "What is the most played class in WoW Forever?",
        a: "Hunter, with 14.8% of characters, ahead of Paladin (13.1%) and Druid (12.3%), according to Raider.IO on 27 December 2026. At level 60 the most played class is Paladin with 14.4%.",
      },
      {
        q: "How many people play WoW Forever?",
        a: "Nobody outside Blizzard knows. Raider.IO tracks 11.4 million characters of level 10 and above, but one player can have several. Blizzard has published 15,160,147 characters created, not a number of players.",
      },
    ],
    it: [
      {
        q: "È più numerosa l'Alleanza o l'Orda in WoW Forever?",
        a: "L'Alleanza, con il 51,1% degli 11.365.187 personaggi contati da Raider.IO il 27 dicembre 2026, contro il 48,9% dell'Orda. Al livello 60 è il contrario: 53,1% Orda e 46,9% Alleanza.",
      },
      {
        q: "Qual è la razza più giocata in WoW Forever?",
        a: "Human, con il 18,5% dei personaggi secondo Raider.IO al 27 dicembre 2026, appena davanti a Undead con il 18,2%. Al livello 60 è ancora prima Undead, con il 21,0%.",
      },
      {
        q: "Qual è la classe più giocata in WoW Forever?",
        a: "L'Hunter, con il 14,8% dei personaggi, davanti a Paladin (13,1%) e Druid (12,3%), secondo Raider.IO al 27 dicembre 2026. Al livello 60 la classe più giocata è il Paladin con il 14,4%.",
      },
      {
        q: "Quante persone giocano a WoW Forever?",
        a: "Fuori da Blizzard non lo sa nessuno. Raider.IO conta 11,4 milioni di personaggi dal livello 10 in su, ma un giocatore può averne diversi. Blizzard ha pubblicato 15.160.147 personaggi creati, non un numero di giocatori.",
      },
    ],
    es: [
      {
        q: "¿Es más numerosa la Alianza o la Horda en WoW Forever?",
        a: "La Alianza, con el 51,1 % de los 11.365.187 personajes contados por Raider.IO el 27 de diciembre de 2026, frente al 48,9 % de la Horda. Al nivel 60 es al revés: 53,1 % Horda y 46,9 % Alianza.",
      },
      {
        q: "¿Cuál es la raza más jugada en WoW Forever?",
        a: "Human, con el 18,5 % de los personajes según Raider.IO a 27 de diciembre de 2026, justo por delante de Undead con el 18,2 %. Al nivel 60 sigue primera Undead, con el 21,0 %.",
      },
      {
        q: "¿Cuál es la clase más jugada en WoW Forever?",
        a: "Hunter, con el 14,8 % de los personajes, por delante de Paladin (13,1 %) y Druid (12,3 %), según Raider.IO a 27 de diciembre de 2026. Al nivel 60 la clase más jugada es Paladin con el 14,4 %.",
      },
      {
        q: "¿Cuánta gente juega a WoW Forever?",
        a: "Fuera de Blizzard no lo sabe nadie. Raider.IO cuenta 11,4 millones de personajes de nivel 10 o más, pero un jugador puede tener varios. Blizzard ha publicado 15.160.147 personajes creados, no un número de jugadores.",
      },
    ],
  },
};

export default item;
