import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Taldramir con le statistiche, visibile nel gioco (10/12/2026). Fonti, lette l'11/12: Wowhead 384188 e Icy Veins
 * (dai riassunti di ricerca: le pagine rifiutano la lettura automatica), video di Recoil Mojo e Thraun Gaming
 * (trascrizioni lette per intero). Blizzard non ha pubblicato né statistiche né modo di ottenerlo: il testo lo dice.
 * I pezzi della catena trovati nei file di gioco non sono riportati (niente datamining).
 */
const WH = "https://www.wowhead.com/forever/news/taldramir-the-whispering-wood-legendary-now-visible-in-game-384188";
const ICY = "https://www.icy-veins.com/wow-forever/news/your-guilds-healers-are-going-to-want-wow-forevers-legendary-staff/";
const MOJO = "https://www.youtube.com/watch?v=8BwUemzfcvo";
const THRAUN = "https://www.youtube.com/watch?v=5mQQHJJ7FQc";
const REVEAL_SLUG = "taldramir-violet-dust-twitch";
const POD9_SLUG = "podcast-episode-9-raids-weekly-lockout-onyxia-40-legendary-healer-staff";

const item: NewsItem = {
  slug: "taldramir-stats-legendary-healer-staff-visible-in-game",
  date: "2026-12-11",
  source: "site",
  topic: "news",
  image: media.newsTaldramirStats.src,
  imageAlt: media.newsTaldramirStats.alt,
  guides: ["wow-forever-hyjal-summit-raid-guide", "wow-forever-barrow-deeps-raid-guide"],
  title: n(
    "Taldramir stats: what WoW Forever's legendary healer staff does, now visible in game",
    "Taldramir, le statistiche: cosa fa il bastone leggendario per curatori di WoW Forever",
    "Taldramir, las estadísticas: qué hace el bastón legendario para sanadores de WoW Forever",
  ),
  metaTitle: n(
    "Taldramir stats: WoW Forever's legendary staff",
    "Taldramir WoW Forever: statistiche ed effetto",
    "Taldramir en WoW Forever: estadísticas y efecto",
  ),
  summary: n(
    "Since the raids opened, players can see the full stats of Taldramir, the Whispering Wood, the first legendary of WoW Forever. It is a two-handed staff for Priests, Shamans and Druids: up to 176 healing, 38 Intellect, and a wisp that heals 720 over time and rushes to save an ally below 20% health. How to get it is still not known, and Blizzard has not published the numbers.",
    "Con l'apertura delle incursioni nel gioco si vedono le statistiche complete di Taldramir, the Whispering Wood, il primo leggendario di WoW Forever. È un bastone a due mani per Sacerdote, Sciamano e Druido: fino a 176 di cure, 38 di Intelletto e un fuoco fatuo che cura 720 punti nel tempo e salva chi scende sotto il 20% di vita. Come si ottiene non si sa ancora, e Blizzard non ha pubblicato le cifre.",
    "Con la apertura de las bandas ya se ven en el juego las estadísticas completas de Taldramir, the Whispering Wood, el primer legendario de WoW Forever. Es un bastón a dos manos para Sacerdote, Chamán y Druida: hasta 176 de sanación, 38 de Intelecto y un fuego fatuo que cura 720 puntos con el tiempo y salva a quien baja del 20% de salud. Aún no se sabe cómo se consigue, y Blizzard no ha publicado las cifras.",
  ),
  description: n(
    "Taldramir, WoW Forever's legendary healer staff: full stats, the wisp effect, which classes can use it and what is known about how to get it.",
    "Taldramir, il bastone leggendario per curatori di WoW Forever: statistiche, effetto del fuoco fatuo, classi che lo usano e cosa si sa su come averlo.",
    "Taldramir, el bastón legendario para sanadores de WoW Forever: estadísticas, efecto del fuego fatuo, clases que lo usan y qué se sabe para lograrlo.",
  ),
  highlights: {
    en: [
      { label: "Stats", text: "up to 176 healing, 38 Intellect, 15 Spirit, 10 Stamina", anchor: "stats" },
      { label: "Effect", text: "a wisp heals 720, at once if the ally drops below 20%", anchor: "effect" },
      { label: "Classes", text: "Priest, Shaman and Druid, no Paladin", anchor: "stats" },
      { label: "How to get it", text: "not known yet", anchor: "how" },
    ],
    it: [
      { label: "Statistiche", text: "fino a 176 di cure, 38 Intelletto, 15 Spirito, 10 Tempra", anchor: "statistiche" },
      { label: "Effetto", text: "un fuoco fatuo cura 720, subito se l'alleato scende sotto il 20%", anchor: "effetto" },
      { label: "Classi", text: "Sacerdote, Sciamano e Druido, niente Paladino", anchor: "statistiche" },
      { label: "Come si ottiene", text: "non si sa ancora", anchor: "come" },
    ],
    es: [
      { label: "Estadísticas", text: "hasta 176 de sanación, 38 Intelecto, 15 Espíritu, 10 Aguante", anchor: "estadisticas" },
      { label: "Efecto", text: "un fuego fatuo cura 720, al instante si el aliado baja del 20%", anchor: "efecto" },
      { label: "Clases", text: "Sacerdote, Chamán y Druida, sin Paladín", anchor: "estadisticas" },
      { label: "Cómo se consigue", text: "aún no se sabe", anchor: "como" },
    ],
  },
  body: n(
    `**Taldramir, the Whispering Wood** is a legendary two-handed staff for healers: **up to 176 healing**, 38 Intellect and a wisp that saves allies about to die. Its full tooltip can be seen and linked in game since the raids opened on 9 December 2026, as [Wowhead](${WH}) and [Icy Veins](${ICY}) report. In November Blizzard had [shown only its name](/en/news/${REVEAL_SLUG}).

## Taldramir's stats {#stats}

| | Taldramir |
|---|---|
| Quality | Legendary, soulbound, two-handed staff |
| Level | Item level 65, requires level 60 |
| Classes | Priest, Shaman, Druid |
| Damage | 109–165, speed 3.00 |
| Attributes | 38 Intellect, 15 Spirit, 10 Stamina |
| Bonus | Up to 176 healing, up to 58 spell damage |

[Recoil Mojo](${MOJO}) reads out the same numbers in a video. The **Paladin is left out**, since the class cannot use staves. For comparison, the Glowing Brightwood Staff, an epic that can be bought from other players, gives 29 Intellect and 150 healing.

## The effect: a wisp that saves lives {#effect}

Your healing spells can call a **wisp** to the ally: it heals **720 health over 18 seconds**. If the ally falls **below 20%**, the wisp gives everything that is left at once. [Thraun Gaming](${THRAUN}) notes a 10-second pause between one wisp and the next. Nobody has tested it in combat: we have not found anyone who owns the staff.

## How to get it {#how}

**It is not known.** Blizzard has not said, and neither has anyone in game. In [episode 9 of the podcast](/en/news/${POD9_SLUG}) the developers said that the healer legendary will take work from the whole guild. Lists of parts found in the game files are around, but they are not confirmed and we do not repeat them.`,
    `**Taldramir, the Whispering Wood** è un bastone leggendario a due mani per curatori: **fino a 176 di cure**, 38 di Intelletto e un fuoco fatuo che salva gli alleati in fin di vita. La scheda completa si vede e si può linkare nel gioco da quando hanno aperto le incursioni, il 9 dicembre 2026, come riportano [Wowhead](${WH}) e [Icy Veins](${ICY}). A novembre Blizzard ne aveva [mostrato solo il nome](/it/news/${REVEAL_SLUG}).

## Le statistiche di Taldramir {#statistiche}

| | Taldramir |
|---|---|
| Qualità | Leggendario, vincolato, bastone a due mani |
| Livello | Livello oggetto 65, richiede il 60 |
| Classi | Sacerdote, Sciamano, Druido |
| Danni | 109–165, velocità 3,00 |
| Attributi | 38 Intelletto, 15 Spirito, 10 Tempra |
| Bonus | Fino a 176 di cure e 58 di danni magici |

Gli stessi numeri sono nel video di [Recoil Mojo](${MOJO}). Resta **fuori il Paladino**, che non può usare i bastoni. Per confronto, il Glowing Brightwood Staff, un epico che si compra dagli altri giocatori, dà 29 di Intelletto e 150 di cure.

## L'effetto: un fuoco fatuo che salva {#effetto}

Le cure possono richiamare un **fuoco fatuo** sull'alleato: cura **720 punti in 18 secondi**. Se l'alleato scende **sotto il 20% di vita**, il fuoco fatuo dà subito tutto quello che resta. [Thraun Gaming](${THRAUN}) segnala una pausa di 10 secondi fra l'uno e l'altro. In combattimento non l'ha provato nessuno: non abbiamo trovato giocatori che abbiano già il bastone.

## Come si ottiene {#come}

**Non si sa.** Non l'ha detto Blizzard e non l'ha scoperto nessuno in gioco. Nella [puntata 9 del podcast](/it/news/${POD9_SLUG}) gli sviluppatori hanno spiegato che il leggendario per curatori richiederà il lavoro di tutta la gilda. Girano elenchi di pezzi trovati nei file di gioco, ma non sono confermati e non li riportiamo.`,
    `**Taldramir, the Whispering Wood** es un bastón legendario a dos manos para sanadores: **hasta 176 de sanación**, 38 de Intelecto y un fuego fatuo que salva a los aliados a punto de morir. Su ficha completa se ve y se puede enlazar en el juego desde que abrieron las bandas, el 9 de diciembre de 2026, como recogen [Wowhead](${WH}) e [Icy Veins](${ICY}). En noviembre Blizzard solo había [mostrado su nombre](/es/news/${REVEAL_SLUG}).

## Las estadísticas de Taldramir {#estadisticas}

| | Taldramir |
|---|---|
| Calidad | Legendario, ligado, bastón a dos manos |
| Nivel | Nivel de objeto 65, requiere el 60 |
| Clases | Sacerdote, Chamán, Druida |
| Daño | 109–165, velocidad 3,00 |
| Atributos | 38 Intelecto, 15 Espíritu, 10 Aguante |
| Bonificación | Hasta 176 de sanación y 58 de daño con hechizos |

Los mismos números están en el vídeo de [Recoil Mojo](${MOJO}). Queda **fuera el Paladín**, que no puede usar bastones. Para comparar, el Glowing Brightwood Staff, un épico que se compra a otros jugadores, da 29 de Intelecto y 150 de sanación.

## El efecto: un fuego fatuo que salva {#efecto}

Tus sanaciones pueden llamar a un **fuego fatuo** sobre el aliado: cura **720 puntos en 18 segundos**. Si el aliado baja **del 20% de salud**, el fuego fatuo da de golpe todo lo que queda. [Thraun Gaming](${THRAUN}) señala una pausa de 10 segundos entre uno y otro. Nadie lo ha probado en combate: no hemos encontrado a ningún jugador que ya tenga el bastón.

## Cómo se consigue {#como}

**No se sabe.** No lo ha dicho Blizzard ni lo ha descubierto nadie en el juego. En el [episodio 9 del pódcast](/es/news/${POD9_SLUG}) los desarrolladores explicaron que el legendario para sanadores pedirá el trabajo de toda la hermandad. Circulan listas de piezas halladas en los archivos del juego, pero no están confirmadas y no las repetimos.`,
  ),
  faq: {
    en: [
      { q: "Which classes can use Taldramir in WoW Forever?", a: "Priest, Shaman and Druid. Paladins cannot, because they do not use staves." },
      { q: "How do you get Taldramir, the Whispering Wood?", a: "As of 11 December 2026 it is not known. Blizzard has only said that the healer legendary takes work from the whole guild." },
      { q: "What does Taldramir do?", a: "Healing spells can send a wisp to an ally: it heals 720 over 18 seconds, and gives the rest at once if the ally drops below 20% health." },
    ],
    it: [
      { q: "Quali classi possono usare Taldramir in WoW Forever?", a: "Sacerdote, Sciamano e Druido. Il Paladino no, perché non usa i bastoni." },
      { q: "Come si ottiene Taldramir, the Whispering Wood?", a: "All'11 dicembre 2026 non si sa. Blizzard ha detto soltanto che il leggendario per curatori richiede il lavoro di tutta la gilda." },
      { q: "Cosa fa Taldramir?", a: "Le cure possono mandare un fuoco fatuo su un alleato: cura 720 punti in 18 secondi e dà subito il resto se l'alleato scende sotto il 20% di vita." },
    ],
    es: [
      { q: "¿Qué clases pueden usar Taldramir en WoW Forever?", a: "Sacerdote, Chamán y Druida. El Paladín no, porque no usa bastones." },
      { q: "¿Cómo se consigue Taldramir, the Whispering Wood?", a: "A 11 de diciembre de 2026 no se sabe. Blizzard solo ha dicho que el legendario para sanadores pide el trabajo de toda la hermandad." },
      { q: "¿Qué hace Taldramir?", a: "Las sanaciones pueden enviar un fuego fatuo a un aliado: cura 720 puntos en 18 segundos y da el resto de golpe si el aliado baja del 20% de salud." },
    ],
  },
};

export default item;
