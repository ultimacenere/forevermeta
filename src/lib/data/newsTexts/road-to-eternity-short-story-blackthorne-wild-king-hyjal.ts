import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Racconto ufficiale "The Road to Eternity": articolo Blizzard 24315648 del 7/12/2026 18:00 UTC (datePublished), forum US
 * topic 2442441. Video sul canale World of Warcraft (kuB1dkCGJjg, 3:31, sottotitoli inglesi manuali letti) e PDF di 11
 * pagine (letto). Pagine es-es ("El camino hacia la eternidad", Blackthorne = Endrino) ed es-mx ("El camino a la
 * eternidad", Puanegra) con PDF propri; it-it dà 404. Letto l'8/12/2026. Il finale non si racconta. Il Wild King come
 * avversario di Hyjal Summit viene dal video Blizzard del 1/12 (news first-raids-video-…).
 */
const ARTICLE = "https://news.blizzard.com/en-us/article/24315648/watch-the-wow-forever-short-story-the-road-to-eternity";
const ARTICLE_ES =
  "https://news.blizzard.com/es-es/article/24315648/no-te-pierdas-el-relato-corto-el-camino-hacia-la-eternidad-de-wow-forever";
const ARTICLE_MX = "https://news.blizzard.com/es-mx/article/24315648/mira-el-cuento-de-wow-forever-el-camino-a-la-eternidad";
const VIDEO = "https://www.youtube.com/watch?v=kuB1dkCGJjg";
const PDF = "https://bnetcmsus-a.akamaihd.net/cms/template_resource/MTI5J4XDRJDE1793638756310.pdf";
const PDF_ES = "https://bnetcmsus-a.akamaihd.net/cms/template_resource/S6MUWZ9ZE0I31793638757974.pdf";
const RAIDS_VIDEO = "first-raids-video-barrow-deeps-brooch-wardens-onyxia-unchanged";

const item: NewsItem = {
  slug: "road-to-eternity-short-story-blackthorne-wild-king-hyjal",
  date: "2026-12-07",
  source: "blizzard",
  topic: "news",
  url: ARTICLE,
  image: media.newsRoadToEternity.src,
  imageAlt: media.newsRoadToEternity.alt,
  guides: ["wow-forever-zones-dungeons-raids"],
  title: n(
    "The Road to Eternity: the WoW Forever short story on Blackthorne, the Wild King of Mount Hyjal",
    "The Road to Eternity: il racconto di WoW Forever su Blackthorne, il Wild King del Mount Hyjal",
    "El camino hacia la eternidad: el relato de WoW Forever sobre Endrino (Blackthorne), el Rey Salvaje",
  ),
  metaTitle: n(
    "WoW Forever: The Road to Eternity, Blackthorne's story",
    "WoW Forever: The Road to Eternity, chi è Blackthorne",
    "WoW Forever: El camino hacia la eternidad, el relato",
  ),
  summary: n(
    "On 7 December 2026 Blizzard published The Road to Eternity, a free World of Warcraft: Forever short story by Jonathan Maberry about Blackthorne, the Wild King. It comes as a video of three and a half minutes, read by Robbie Daymond, and as an 11-page PDF. Blackthorne is a night elf thousands of years old who blames Malfurion for his lost immortality and wants it back through Nordrassil. The Wild King is the villain of Hyjal Summit, the 20-player raid that opens on 9 December.",
    "Il 7 dicembre 2026 Blizzard ha pubblicato The Road to Eternity, un racconto gratuito di World of Warcraft: Forever scritto da Jonathan Maberry su Blackthorne, il Wild King. Esce come video di tre minuti e mezzo, letto da Robbie Daymond, e come PDF di 11 pagine, in inglese. Blackthorne è un elfo della notte vecchio di millenni: accusa Malfurion di avergli tolto l'immortalità e la rivuole attraverso Nordrassil. Il Wild King è l'avversario di Hyjal Summit, l'incursione da 20 che apre il 9 dicembre.",
    "El 7 de diciembre de 2026 Blizzard publicó El camino hacia la eternidad (The Road to Eternity), un relato gratuito de World of Warcraft: Forever escrito por Jonathan Maberry sobre Endrino (Blackthorne), el Rey Salvaje. Sale como vídeo de tres minutos y medio, leído por Robbie Daymond, y como PDF, también en español. Endrino es un elfo de la noche milenario que culpa a Malfurion de su inmortalidad perdida y quiere recuperarla a través de Nordrassil. El Rey Salvaje es el enemigo de Hyjal Summit, la banda de 20 que abre el 9 de diciembre.",
  ),
  description: n(
    "The Road to Eternity, the free WoW Forever short story of 7 December: who Blackthorne the Wild King is, where to watch or read it, and the Hyjal raid.",
    "The Road to Eternity, il racconto gratuito di WoW Forever del 7 dicembre: chi è Blackthorne, il Wild King, dove leggerlo e il legame con Hyjal Summit.",
    "El camino hacia la eternidad, relato gratuito de WoW Forever del 7 de diciembre: quién es Endrino, el Rey Salvaje, dónde leerlo y la banda de Hyjal.",
  ),
  highlights: {
    en: [
      { label: "Who Blackthorne is", text: "a night elf who wants his immortality back", anchor: "blackthorne" },
      { label: "Why now", text: "the Wild King is the villain of Hyjal Summit, open from 9 December", anchor: "raid" },
      { label: "Where to find it", text: "a 3:31 video on YouTube and an 11-page PDF, both free", anchor: "where" },
      { label: "Who made it", text: "Jonathan Maberry, Surfside 3D, read by Robbie Daymond", anchor: "credits" },
    ],
    it: [
      { label: "Chi è Blackthorne", text: "un elfo della notte che rivuole l'immortalità", anchor: "blackthorne" },
      { label: "Perché ora", text: "il Wild King è l'avversario di Hyjal Summit, aperta dal 9 dicembre", anchor: "incursione" },
      { label: "Dove trovarlo", text: "un video di 3:31 su YouTube e un PDF di 11 pagine, gratuiti", anchor: "dove" },
      { label: "Chi l'ha fatto", text: "Jonathan Maberry, Surfside 3D, letto da Robbie Daymond", anchor: "crediti" },
    ],
    es: [
      { label: "Quién es Endrino", text: "un elfo de la noche que quiere recuperar la inmortalidad", anchor: "endrino" },
      { label: "Por qué ahora", text: "el Rey Salvaje es el enemigo de Hyjal Summit, que abre el 9 de diciembre", anchor: "banda" },
      { label: "Dónde encontrarlo", text: "un vídeo de 3:31 en YouTube y un PDF en español, gratuitos", anchor: "donde" },
      { label: "Quién lo hizo", text: "Jonathan Maberry, Surfside 3D, leído por Robbie Daymond", anchor: "creditos" },
    ],
  },
  body: n(
    `On Monday 7 December 2026 at 18:00 UTC (19:00 CET) Blizzard published [The Road to Eternity](${ARTICLE}), a new World of Warcraft: Forever short story. It is the third piece of Forever fiction since launch, after Cost of Honor (covered with [podcast episodes 7 and 8](/en/news/podcast-episodes-7-8-lore-classes)) and the comic [Al'Aketh Rising](/en/news/al-aketh-rising-comic-skyborne-constable-aonda). We read the PDF and leave the ending out.

## Who Blackthorne is {#blackthorne}

The whole story is one night around a fire on **Mount Hyjal**. Blackthorne, who calls himself the **Wild King**, speaks to his followers: veterans, rangers and young recruits.

- **His grudge**: he was already a few thousand years old when **Malfurion**, in his telling, spent the immortality of the night elves for his own glory.
- **His plan**: to draw on **Nordrassil** and the **Second Well of Eternity**, take in more of the essence of the **Wild Gods** and become immortal. He promises his people a share.
- **What he hides**: he has already consumed some Wild Gods, and they are fighting him from the inside. Keeping his own shape in front of the crowd costs him effort, and not everyone around the fire believes he is doing it for them.

The PDF tells you what Blackthorne thinks while he talks. The video keeps only the dialogue, so the PDF is the fuller version.

## Why it matters for the raid {#raid}

Blizzard's video on the first raids names the Wild King as the villain of **Hyjal Summit**, the 20-player raid ([our article](/en/news/${RAIDS_VIDEO})). It opens on **9 December at 15:00 PST** with 13 bosses, together with Barrow Deeps and Onyxia's Lair: times and resets are in our article on the [raid opening](/en/news/raids-go-live-december-9-time-weekly-reset-drakefire-amulet). The story gives his motive. It says nothing about the fight, its mechanics or its loot.

## Where to watch or read it {#where}

- **[Video on YouTube](${VIDEO})**: 3 minutes and 31 seconds, with English subtitles.
- **[PDF](${PDF})**: 11 pages, about 4 MB, in English.

Blizzard also has Spanish pages, each with its own PDF: "El camino hacia la eternidad" for Spain and "El camino a la eternidad" for Latin America.

## Who made it {#credits}

- **Story**: Jonathan Maberry
- **Illustration**: Surfside 3D
- **Reading**: Robbie Daymond as Blackthorne

The PDF also credits people from the game team as consultants, among them Chris Metzen and Rowan Ryder.`,
    `Lunedì 7 dicembre 2026 alle 19:00 italiane Blizzard ha pubblicato [The Road to Eternity](${ARTICLE}) (in inglese), un nuovo racconto di World of Warcraft: Forever. È la terza storia di Forever dall'uscita, dopo Cost of Honor (ne parliamo con gli [episodi 7 e 8 del podcast](/it/news/podcast-episodes-7-8-lore-classes)) e il fumetto [Al'Aketh Rising](/it/news/al-aketh-rising-comic-skyborne-constable-aonda). Abbiamo letto il PDF e il finale non lo raccontiamo.

## Chi è Blackthorne {#blackthorne}

Il racconto è una sola notte attorno a un fuoco sul **Mount Hyjal**. Blackthorne, che si fa chiamare **Wild King**, parla ai suoi seguaci: veterani, ranger e giovani reclute.

- **Il rancore**: aveva già qualche migliaio di anni quando **Malfurion**, nella sua versione dei fatti, ha speso l'immortalità degli elfi della notte per la propria gloria.
- **Il piano**: attingere a **Nordrassil** e al **Second Well of Eternity**, assorbire altra essenza dei **Wild Gods** e diventare immortale. Ai suoi promette una parte del premio.
- **Quello che nasconde**: ha già consumato alcuni Wild Gods, che lo combattono da dentro. Restare sé stesso davanti alla folla gli costa fatica, e non tutti attorno al fuoco credono che lo faccia per loro.

Nel PDF si legge anche quello che Blackthorne pensa mentre parla. Il video tiene solo i dialoghi, quindi la versione più completa è il PDF.

## Cosa c'entra con l'incursione {#incursione}

Il video di Blizzard sulle prime incursioni indica il Wild King come avversario di **Hyjal Summit**, l'incursione da 20 giocatori ([il nostro articolo](/it/news/${RAIDS_VIDEO})). Apre con 13 boss insieme a Barrow Deeps e Onyxia's Lair il **9 dicembre alle 15:00 PST**, cioè a **mezzanotte fra il 9 e il 10 in Italia**: orari e reset sono nell'articolo sull'[apertura delle incursioni](/it/news/raids-go-live-december-9-time-weekly-reset-drakefire-amulet). Il racconto spiega il movente. Sul combattimento, le meccaniche e il bottino non dice niente.

## Dove guardarlo o leggerlo {#dove}

- **[Video su YouTube](${VIDEO})**: 3 minuti e 31 secondi, con sottotitoli in inglese.
- **[PDF](${PDF})**: 11 pagine, circa 4 MB, in inglese.

Una versione italiana non c'è. Blizzard ha invece due pagine in spagnolo, ciascuna con il suo PDF: "El camino hacia la eternidad" per la Spagna ed "El camino a la eternidad" per l'America Latina.

## Chi l'ha fatto {#crediti}

- **Testo**: Jonathan Maberry
- **Illustrazioni**: Surfside 3D
- **Lettura**: Robbie Daymond nella parte di Blackthorne

Fra i consulenti del team di gioco il PDF cita anche Chris Metzen e Rowan Ryder.`,
    `El lunes 7 de diciembre de 2026 a las 18:00 UTC (19:00 en la España peninsular) Blizzard publicó [El camino hacia la eternidad](${ARTICLE_ES}) (título original, The Road to Eternity), un nuevo relato de World of Warcraft: Forever. Es la tercera historia de Forever desde el lanzamiento, después de Cost of Honor (la contamos con los [episodios 7 y 8 del pódcast](/es/news/podcast-episodes-7-8-lore-classes)) y del cómic [Al'Aketh Rising](/es/news/al-aketh-rising-comic-skyborne-constable-aonda). Hemos leído el PDF en inglés y no contamos el final.

## Quién es Endrino {#endrino}

El relato es una sola noche alrededor de una hoguera en el **monte Hyjal**. Endrino (Blackthorne en inglés, Puanegra en la versión latinoamericana), que se hace llamar **Rey Salvaje**, habla a sus seguidores: veteranos, forestales y jóvenes reclutas.

- **Su rencor**: ya tenía unos miles de años cuando **Malfurion**, según su versión, gastó la inmortalidad de los elfos de la noche por su propia gloria.
- **Su plan**: recurrir a **Nordrassil** y al **Second Well of Eternity**, absorber más esencia de los **Wild Gods** y volverse inmortal. A los suyos les promete una parte.
- **Lo que oculta**: ya ha consumido a algunos Wild Gods, que luchan contra él desde dentro. Mantener su forma ante la multitud le cuesta esfuerzo, y no todos junto al fuego creen que lo haga por ellos.

El PDF cuenta también lo que Endrino piensa mientras habla. El vídeo conserva solo los diálogos, así que la versión más completa es el PDF.

## Qué tiene que ver con la banda {#banda}

El vídeo de Blizzard sobre las primeras bandas señala al Rey Salvaje (Wild King) como enemigo de **Hyjal Summit**, la banda de 20 jugadores ([nuestro artículo](/es/news/${RAIDS_VIDEO})). Abre con 13 jefes, junto con Barrow Deeps y Onyxia's Lair, el **9 de diciembre a las 15:00 PST** (00:00 del 10 de diciembre en la España peninsular, 17:00 del 9 en Ciudad de México): horarios y reinicios están en el artículo sobre la [apertura de las bandas](/es/news/raids-go-live-december-9-time-weekly-reset-drakefire-amulet). El relato explica su motivo. Sobre el combate, las mecánicas o el botín no dice nada.

## Dónde verlo o leerlo {#donde}

- **[Vídeo en YouTube](${VIDEO})**: 3 minutos y 31 segundos, en inglés, con subtítulos en inglés.
- **[PDF en español](${PDF_ES})**: enlazado desde la página de Blizzard para España.
- **[Versión latinoamericana](${ARTICLE_MX})**: «El camino a la eternidad», con su propio PDF.

## Quién lo hizo {#creditos}

- **Texto**: Jonathan Maberry
- **Ilustraciones**: Surfside 3D
- **Lectura**: Robbie Daymond como Endrino

Entre los consultores del equipo del juego, el PDF cita también a Chris Metzen y Rowan Ryder.`,
  ),
  faq: {
    en: [
      {
        q: "Who is Blackthorne in WoW Forever?",
        a: "Blackthorne, the Wild King, is a night elf thousands of years old who leads a following on Mount Hyjal. In the short story The Road to Eternity he blames Malfurion for his lost immortality and wants to regain it through Nordrassil and the essence of the Wild Gods.",
      },
      {
        q: "Where can I read The Road to Eternity?",
        a: "On Blizzard's news site, as an 11-page PDF, or as a video of 3 minutes and 31 seconds on the World of Warcraft YouTube channel. Both are free.",
      },
      {
        q: "Is the Wild King in a WoW Forever raid?",
        a: "Yes. Blizzard's video on the first raids names the Wild King as the villain of Hyjal Summit, the 20-player raid with 13 bosses that opens on 9 December 2026 at 15:00 PST.",
      },
    ],
    it: [
      {
        q: "Chi è Blackthorne in WoW Forever?",
        a: "Blackthorne, il Wild King, è un elfo della notte vecchio di millenni che guida un seguito sul Mount Hyjal. Nel racconto The Road to Eternity accusa Malfurion di avergli tolto l'immortalità e vuole riprendersela con Nordrassil e l'essenza dei Wild Gods.",
      },
      {
        q: "Dove si legge The Road to Eternity?",
        a: "Sul sito delle news di Blizzard, come PDF di 11 pagine, oppure come video di 3 minuti e 31 secondi sul canale YouTube di World of Warcraft. Sono gratuiti e in inglese.",
      },
      {
        q: "Il Wild King è in un'incursione di WoW Forever?",
        a: "Sì. Il video di Blizzard sulle prime incursioni lo indica come avversario di Hyjal Summit, l'incursione da 20 giocatori con 13 boss che apre il 9 dicembre 2026 alle 15:00 PST, mezzanotte in Italia.",
      },
    ],
    es: [
      {
        q: "¿Quién es Endrino (Blackthorne) en WoW Forever?",
        a: "Endrino, el Rey Salvaje, es un elfo de la noche milenario que lidera a sus seguidores en el monte Hyjal. En el relato El camino hacia la eternidad culpa a Malfurion de su inmortalidad perdida y quiere recuperarla con Nordrassil y la esencia de los Wild Gods.",
      },
      {
        q: "¿Dónde se puede leer El camino hacia la eternidad?",
        a: "En la web de noticias de Blizzard, como PDF en español, o como vídeo de 3 minutos y 31 segundos en inglés en el canal de YouTube de World of Warcraft. Son gratuitos.",
      },
      {
        q: "¿Está el Rey Salvaje en una banda de WoW Forever?",
        a: "Sí. El vídeo de Blizzard sobre las primeras bandas lo señala como enemigo de Hyjal Summit, la banda de 20 jugadores con 13 jefes que abre el 9 de diciembre de 2026 a las 15:00 PST.",
      },
    ],
  },
};

export default item;
