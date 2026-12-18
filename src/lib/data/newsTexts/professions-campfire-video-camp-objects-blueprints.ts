import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Video ufficiale "Professions & Campfire Features | World of Warcraft: Forever" (canale YouTube World of Warcraft, id
 * azGecvMQKJk), segnalato da Wowhead 384281 il 17/12/2026 alle 12:12 CST (19:12 in Italia). Durata circa 5:30.
 * Letto il 18/12 dai sottotitoli inglesi caricati da Blizzard (traccia manuale, 125 righe), con il provider youtube-com.
 * Il video spiega il sistema e non annuncia regole nuove. Le critiche dei giocatori sotto la news di Wowhead (limite di
 * oggetti, ricarica di un'ora, buff sovrascritti) sono commenti e non sono riportate come fatti.
 */
const VIDEO = "https://www.youtube.com/watch?v=azGecvMQKJk";
const WOWHEAD =
  "https://www.wowhead.com/forever/news/blizzard-releases-new-video-highlighting-professions-and-campfire-features-in-384281";
const HOTFIX_SLUG = "hotfixes-december-17-herbalism-black-lotus-mana-potions-wild-king-40";

const item: NewsItem = {
  slug: "professions-campfire-video-camp-objects-blueprints",
  date: "2026-12-17",
  source: "blizzard",
  topic: "news",
  url: VIDEO,
  image: media.newsProfessionsCampfireVideo.src,
  imageAlt: media.newsProfessionsCampfireVideo.alt,
  guides: ["wow-forever-camping-professions", "wow-forever-level-60-endgame"],
  title: n(
    "WoW Forever professions and campfire video: three camp objects per profession, Blueprints from bosses",
    "WoW Forever, il video su professioni e accampamenti: tre oggetti da campo a professione, Blueprint dai boss",
    "WoW Forever, el vídeo de profesiones y campamentos: tres objetos por profesión y Blueprints de los jefes",
  ),
  metaTitle: n(
    "WoW Forever professions and campfires: Blizzard video",
    "Professioni e accampamenti WoW Forever: il video",
    "Profesiones y campamentos WoW Forever: el vídeo",
  ),
  summary: n(
    "On 17 December 2026 Blizzard published a video of about five and a half minutes on professions and campfires in WoW Forever. Every profession has three camp objects: the first at skill 20 from a quest or the trainer, the other two from Blueprints dropped by dungeon and raid bosses. A Basic Campfire holds three objects, so a full camp takes a group. You pick two of nine primary professions and can learn all three secondary ones.",
    "Il 17 dicembre 2026 Blizzard ha pubblicato un video di circa cinque minuti e mezzo su professioni e accampamenti in WoW Forever. Ogni professione ha tre oggetti da campo: il primo a 20 di abilità da una missione o dall'istruttore, gli altri due dai Blueprint che lasciano i boss di dungeon e incursioni. Un Basic Campfire regge tre oggetti, quindi un campo completo si fa in gruppo. Si scelgono due delle nove professioni principali e si possono imparare tutte e tre le secondarie.",
    "El 17 de diciembre de 2026 Blizzard publicó un vídeo de unos cinco minutos y medio sobre profesiones y campamentos en WoW Forever. Cada profesión tiene tres objetos de campamento: el primero con 20 de habilidad, por misión o con el instructor, y los otros dos con Blueprints que sueltan los jefes de mazmorras y bandas. Un Basic Campfire admite tres objetos, así que un campamento completo se monta en grupo. Se eligen dos de las nueve profesiones principales y se pueden aprender las tres secundarias.",
  ),
  description: n(
    "Blizzard's WoW Forever video on professions and campfires: three camp objects per profession, Blueprints from bosses, what each object gives.",
    "Il video di Blizzard su professioni e accampamenti di WoW Forever: tre oggetti da campo a professione, Blueprint dai boss, cosa dà ogni oggetto.",
    "El vídeo de Blizzard sobre profesiones y campamentos de WoW Forever: tres objetos por profesión, Blueprints de jefes y qué da cada objeto.",
  ),
  highlights: {
    en: [
      { label: "Camp objects", text: "three per profession: one at skill 20, two from Blueprints", anchor: "camp-objects" },
      { label: "Campfire", text: "a Basic Campfire holds three objects, bigger fires hold more", anchor: "camp-objects" },
      { label: "What they give", text: "one object per profession, from Intellect to rested XP", anchor: "objects-list" },
      { label: "Head start", text: "a campsite quest around level 5, gathering manuals", anchor: "head-start" },
      { label: "Professions", text: "two primary out of nine, all three secondary", anchor: "professions" },
    ],
    it: [
      { label: "Oggetti da campo", text: "tre a professione: uno a 20 di abilità, due dai Blueprint", anchor: "oggetti-da-campo" },
      { label: "Fuoco", text: "un Basic Campfire regge tre oggetti, i fuochi più grandi di più", anchor: "oggetti-da-campo" },
      { label: "Cosa danno", text: "un oggetto per professione, dall'Intelletto all'esperienza riposata", anchor: "elenco-oggetti" },
      { label: "Partenza", text: "missione dell'accampamento verso il livello 5, manuali di raccolta", anchor: "partenza" },
      { label: "Professioni", text: "due principali su nove, tutte e tre le secondarie", anchor: "professioni" },
    ],
    es: [
      { label: "Objetos de campamento", text: "tres por profesión: uno con 20 de habilidad, dos con Blueprints", anchor: "objetos" },
      { label: "Hoguera", text: "un Basic Campfire admite tres objetos, las hogueras grandes más", anchor: "objetos" },
      { label: "Qué dan", text: "un objeto por profesión, del Intelecto a la experiencia descansada", anchor: "lista-objetos" },
      { label: "Primeros pasos", text: "misión del campamento hacia el nivel 5, manuales de recolección", anchor: "primeros-pasos" },
      { label: "Profesiones", text: "dos principales de nueve, las tres secundarias", anchor: "profesiones" },
    ],
  },
  body: n(
    `On 17 December 2026 the World of Warcraft YouTube channel published [Professions & Campfire Features](${VIDEO}), a video of about five and a half minutes that explains how professions and camping fit together in WoW Forever; Wowhead [reported it](${WOWHEAD}) the same day. It announces no new rules: it is Blizzard's own summary of the system, useful for anyone choosing professions now. The same day's [hotfixes](/en/news/${HOTFIX_SLUG}) doubled herbs per node and made eight cooking recipes cheaper. Object and profession names stay in English, as in the game.

## Camp objects: three per profession {#camp-objects}

- **Every profession has three camp objects.** The first comes at **skill 20**, from a quest or from the trainer; the other two come from **Blueprints** dropped by **dungeon and raid bosses**.
- The starter objects give a **stat**; the higher tiers add a **workstation**, such as a Master Forge or a Loom.
- A **Basic Campfire holds up to three objects**, so a full camp is a group effort. Cooking teaches the Basic Campfire with its first lesson, and later recipes build **bigger fires** with more slots.

## What each object gives {#objects-list}

| Profession | Camp object | Effect for people at the fire |
| --- | --- | --- |
| Herbalism | Herbalist Incense Candle | Intellect |
| Mining | Lodestone | melee attack power |
| Skinning | Skinner's Camp Chair | critical strike chance |
| Alchemy | Mana Well | keeps casters' mana topped up |
| Blacksmithing | Sharpening Wheel | Strength |
| Leatherworking | tent | rested experience |
| Tailoring | Faction Banner | Spirit, same faction only |
| Enchanting | Enchanted Lute | armour, stats and resistances |
| Engineering | Reagent Bot | sells supplies |
| Fishing | Fish Bowl | stats |

The video names one object per profession and does not say which tier each one is.

## A head start from level 5 {#head-start}

Around **level 5** a quest takes you to your first campsite and sends you to a **Cooking trainer**. In the starting zones, **gathering manuals** teach Herbalism, Mining or Skinning on the spot. Crafting milestones also give **Legacy Points**, spent in the Legacy tree.

## Primary and secondary professions {#professions}

- You pick **two of the nine primary professions**: Herbalism, Mining and Skinning for gathering; Alchemy, Blacksmithing, Leatherworking, Tailoring, Enchanting and Engineering for crafting.
- **Everyone can learn all three secondary ones**: Cooking (food with the Well Fed buff, and the fire itself), First Aid (bandages, anti-venoms and the whole healing potion line, from Minor to Major) and Fishing.
- A few details from the video: any beast already looted can be skinned, whoever killed it; mining needs a Mining Pick; cloth comes from humanoids, not from nodes.

What to put in your camp and how to level each profession is in our [camping and professions guide](/en/guides/wow-forever-camping-professions).`,
    `Il 17 dicembre 2026 il canale YouTube di World of Warcraft ha pubblicato [Professions & Campfire Features](${VIDEO}), un video di circa cinque minuti e mezzo che spiega come si legano professioni e accampamenti in WoW Forever; Wowhead [l'ha segnalato](${WOWHEAD}) lo stesso giorno. Non annuncia regole nuove: è il riassunto del sistema fatto da Blizzard, utile a chi sceglie adesso le professioni. Gli [hotfix](/it/news/${HOTFIX_SLUG}) dello stesso giorno hanno raddoppiato le erbe per nodo e reso più economiche otto ricette di cucina. I nomi di oggetti e professioni restano in inglese, come nel gioco.

## Oggetti da campo: tre per professione {#oggetti-da-campo}

- **Ogni professione ha tre oggetti da campo.** Il primo arriva a **20 di abilità**, da una missione o dall'istruttore; gli altri due vengono dai **Blueprint** che lasciano i **boss di dungeon e incursioni**.
- Gli oggetti iniziali danno una **statistica**; quelli di livello più alto aggiungono un **banco da lavoro**, come una Master Forge o un telaio (Loom).
- Un **Basic Campfire regge fino a tre oggetti**, quindi un campo completo si fa in gruppo. Il Basic Campfire si impara con la prima lezione di Cucina, e le ricette successive costruiscono **fuochi più grandi** con più posti.

## Cosa dà ogni oggetto {#elenco-oggetti}

| Professione | Oggetto da campo | Effetto per chi sta al fuoco |
| --- | --- | --- |
| Erboristeria | Herbalist Incense Candle | Intelletto |
| Estrazione | Lodestone | potere d'attacco in mischia |
| Scuoiatura | Skinner's Camp Chair | probabilità di critico |
| Alchimia | Mana Well | tiene pieno il mana degli incantatori |
| Forgiatura | Sharpening Wheel | Forza |
| Conciatura | tenda | esperienza riposata |
| Sartoria | Faction Banner | Spirito, solo per la stessa fazione |
| Incantamento | Enchanted Lute | armatura, statistiche e resistenze |
| Ingegneria | Reagent Bot | vende rifornimenti |
| Pesca | Fish Bowl | statistiche |

Il video nomina un oggetto per professione e non dice di quale livello sia ciascuno.

## Una partenza dal livello 5 {#partenza}

Verso il **livello 5** una missione porta al primo accampamento e manda da un **istruttore di Cucina**. Nelle zone iniziali i **manuali di raccolta** insegnano sul posto Erboristeria, Estrazione o Scuoiatura. I traguardi delle professioni di produzione danno anche **Legacy Points**, da spendere nell'albero del Legacy.

## Professioni principali e secondarie {#professioni}

- Si scelgono **due delle nove professioni principali**: Erboristeria, Estrazione e Scuoiatura per la raccolta; Alchimia, Forgiatura, Conciatura, Sartoria, Incantamento e Ingegneria per la produzione.
- **Tutti possono imparare le tre secondarie**: Cucina (cibo con il buff Well Fed, e il fuoco stesso), Primo soccorso (bende, antiveleni e tutta la serie delle pozioni di cura, da Minor a Major) e Pesca.
- Qualche dettaglio dal video: qualsiasi bestia già saccheggiata si può scuoiare, chiunque l'abbia uccisa; per estrarre serve un Mining Pick; la stoffa cade dagli umanoidi, non dai nodi.

Cosa mettere nel proprio campo e come far salire ogni professione è nella nostra [guida ad accampamenti e professioni](/it/guides/wow-forever-camping-professions).`,
    `El 17 de diciembre de 2026 el canal de YouTube de World of Warcraft publicó [Professions & Campfire Features](${VIDEO}), un vídeo de unos cinco minutos y medio que explica cómo se unen profesiones y campamentos en WoW Forever; Wowhead [lo recogió](${WOWHEAD}) el mismo día. No anuncia reglas nuevas: es el resumen del sistema hecho por Blizzard, útil para quien elige profesiones ahora. Las [correcciones](/es/news/${HOTFIX_SLUG}) del mismo día duplicaron las hierbas por nodo y abarataron ocho recetas de cocina. Los nombres de objetos y profesiones se quedan en inglés, como en el juego.

## Objetos de campamento: tres por profesión {#objetos}

- **Cada profesión tiene tres objetos de campamento.** El primero llega con **20 de habilidad**, por misión o con el instructor; los otros dos salen de **Blueprints** que sueltan los **jefes de mazmorras y bandas**.
- Los objetos iniciales dan una **estadística**; los de nivel más alto añaden un **banco de trabajo**, como una Master Forge o un telar (Loom).
- Un **Basic Campfire admite hasta tres objetos**, así que un campamento completo se monta en grupo. La primera lección de Cocina enseña el Basic Campfire, y las recetas posteriores construyen **hogueras más grandes** con más huecos.

## Qué da cada objeto {#lista-objetos}

| Profesión | Objeto de campamento | Efecto para quien está junto al fuego |
| --- | --- | --- |
| Herboristería | Herbalist Incense Candle | Intelecto |
| Minería | Lodestone | poder de ataque cuerpo a cuerpo |
| Desuello | Skinner's Camp Chair | probabilidad de crítico |
| Alquimia | Mana Well | mantiene lleno el maná de los lanzadores |
| Herrería | Sharpening Wheel | Fuerza |
| Peletería | tienda | experiencia descansada |
| Sastrería | Faction Banner | Espíritu, solo para la misma facción |
| Encantamiento | Enchanted Lute | armadura, estadísticas y resistencias |
| Ingeniería | Reagent Bot | vende suministros |
| Pesca | Fish Bowl | estadísticas |

El vídeo nombra un objeto por profesión y no dice de qué nivel es cada uno.

## Primeros pasos desde el nivel 5 {#primeros-pasos}

Hacia el **nivel 5** una misión te lleva a tu primer campamento y te envía a un **instructor de Cocina**. En las zonas iniciales, los **manuales de recolección** enseñan al momento Herboristería, Minería o Desuello. Los hitos de las profesiones de fabricación dan además **Legacy Points**, que se gastan en el árbol del Legacy.

## Profesiones principales y secundarias {#profesiones}

- Se eligen **dos de las nueve profesiones principales**: Herboristería, Minería y Desuello para recolectar; Alquimia, Herrería, Peletería, Sastrería, Encantamiento e Ingeniería para fabricar.
- **Todos pueden aprender las tres secundarias**: Cocina (comida con el beneficio Well Fed, y la propia hoguera), Primeros auxilios (vendas, antídotos y toda la serie de pociones de salud, de Minor a Major) y Pesca.
- Algunos detalles del vídeo: cualquier bestia ya despojada se puede desollar, la haya matado quien la haya matado; para minar hace falta un Mining Pick; la tela cae de humanoides, no de nodos.

Qué poner en tu campamento y cómo subir cada profesión está en nuestra [guía de campamentos y profesiones](/es/guides/wow-forever-camping-professions).`,
  ),
  faq: {
    en: [
      {
        q: "How do you get camp objects in WoW Forever?",
        a: "Each profession has three. The first comes at skill 20 from a quest or the trainer; the other two come from Blueprints dropped by dungeon and raid bosses.",
      },
      {
        q: "How many objects fit on a campfire in WoW Forever?",
        a: "A Basic Campfire holds up to three camp objects. Higher Cooking recipes build bigger fires with more slots.",
      },
      {
        q: "How many professions can you have in WoW Forever?",
        a: "Two of the nine primary professions, plus all three secondary ones: Cooking, First Aid and Fishing.",
      },
    ],
    it: [
      {
        q: "Come si ottengono gli oggetti da campo in WoW Forever?",
        a: "Ogni professione ne ha tre. Il primo arriva a 20 di abilità da una missione o dall'istruttore; gli altri due dai Blueprint che lasciano i boss di dungeon e incursioni.",
      },
      {
        q: "Quanti oggetti si mettono su un fuoco da campo in WoW Forever?",
        a: "Un Basic Campfire regge fino a tre oggetti da campo. Le ricette di Cucina più alte costruiscono fuochi più grandi con più posti.",
      },
      {
        q: "Quante professioni si possono avere in WoW Forever?",
        a: "Due delle nove professioni principali, più tutte e tre le secondarie: Cucina, Primo soccorso e Pesca.",
      },
    ],
    es: [
      {
        q: "¿Cómo se consiguen los objetos de campamento en WoW Forever?",
        a: "Cada profesión tiene tres. El primero llega con 20 de habilidad, por misión o con el instructor; los otros dos salen de Blueprints que sueltan los jefes de mazmorras y bandas.",
      },
      {
        q: "¿Cuántos objetos caben en una hoguera de WoW Forever?",
        a: "Un Basic Campfire admite hasta tres objetos de campamento. Las recetas de Cocina más altas construyen hogueras más grandes con más huecos.",
      },
      {
        q: "¿Cuántas profesiones se pueden tener en WoW Forever?",
        a: "Dos de las nueve profesiones principales, más las tres secundarias: Cocina, Primeros auxilios y Pesca.",
      },
    ],
  },
};

export default item;
