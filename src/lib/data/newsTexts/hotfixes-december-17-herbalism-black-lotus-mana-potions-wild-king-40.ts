import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Hotfix del 17/12/2026. Fonti, lette il 18/12/2026 mattina:
 * - post 28 di Kaivax nel thread "WoW: Forever Hotfixes" (topic US 2403040, 18/12 01:04 UTC = 17/12 in America),
 *   uguale alla voce del 17/12 dell'articolo Blizzard News 24315281 e al post EU (topic 639885, 18/12 01:07 UTC);
 * - Wowhead 384289 (17/12, 18:56 CST): erbe e Black Lotus visti in gioco dallo streamer Kesslive, prima delle note.
 * Le note correggono due punti della news del 16/12: Wild King -40% (il 60% era un refuso) e Crushing Brambles di Nythus
 * riportati a prima. Le reazioni dei giocatori (prezzi delle erbe in calo) non sono riportate: commenti, non fatti.
 */
const HOTFIXES = "https://us.forums.blizzard.com/en/wow/t/wow-forever-hotfixes-december-17-2026/2403040/28";
const ARTICLE = "https://news.blizzard.com/en-us/article/24315281/wow-forever-hotfixes-december-17-2026";
const WH_HERBS =
  "https://www.wowhead.com/forever/news/massive-buffs-to-herbalism-in-wow-forever-black-lotus-from-random-flowers-384289";
const DEC16_SLUG = "hotfixes-december-16-raid-nerfs-wild-king-onyxia-in-dreams";
const DEC11_SLUG = "hotfixes-december-11-flask-elixir-costs-anara-chillwind-undermine-crate";
const ANNOUNCE_SLUG = "raid-nerfs-december-16-almost-every-encounter-consumables-umbrinoth";

const item: NewsItem = {
  slug: "hotfixes-december-17-herbalism-black-lotus-mana-potions-wild-king-40",
  date: "2026-12-17",
  source: "blizzard",
  topic: "news",
  url: HOTFIXES,
  image: media.newsHotfixesDec17.src,
  imageAlt: media.newsHotfixesDec17.alt,
  guides: ["wow-forever-camping-professions", "wow-forever-hyjal-summit-raid-guide", "wow-forever-barrow-deeps-raid-guide"],
  title: n(
    "WoW Forever hotfixes of 17 December: twice the herbs, bonus Black Lotus, more mana potions, Wild King at -40%",
    "Hotfix di WoW Forever del 17 dicembre: erbe doppie, Black Lotus in più, più pozioni di mana, Wild King -40%",
    "Correcciones de WoW Forever 17/12: doble de hierbas, Black Lotus extra, más pociones de maná, Wild King -40%",
  ),
  metaTitle: n(
    "WoW Forever hotfixes 17 December: herbs and Black Lotus",
    "Hotfix WoW Forever 17 dicembre: erbe e Black Lotus",
    "Correcciones WoW Forever 17/12: hierbas y Black Lotus",
  ),
  summary: n(
    "With the hotfixes of 17 December 2026 Blizzard makes raid consumables cheaper in WoW Forever: herb nodes give twice as many herbs on average, nine high-level herbs have a 1-3% chance to hold a bonus Black Lotus, and enemies drop mana potions twice as often. The notes also fix two figures from the day before: the Wild King's health cut is 40%, not 60% (a typo), and the change to Nythus' Crushing Brambles has been reverted.",
    "Con gli hotfix del 17 dicembre 2026 Blizzard rende più economici i consumabili delle incursioni in WoW Forever: i nodi di erbe danno in media il doppio delle erbe, nove erbe di alto livello hanno dall'1 al 3% di probabilità di contenere un Black Lotus in più e i nemici lasciano pozioni di mana il doppio delle volte. Le note correggono anche due cifre del giorno prima: il Wild King perde il 40% della vita, non il 60% (era un refuso), e la modifica ai Crushing Brambles di Nythus è stata annullata.",
    "Con las correcciones del 17 de diciembre de 2026 Blizzard abarata los consumibles de banda en WoW Forever: los nodos de hierbas dan de media el doble de hierbas, nueve hierbas de nivel alto tienen entre un 1 y un 3% de probabilidad de traer un Black Lotus extra y los enemigos sueltan pociones de maná el doble de veces. Las notas corrigen además dos cifras del día anterior: el Wild King pierde un 40% de salud, no un 60% (era una errata), y se ha anulado el cambio a los Crushing Brambles de Nythus.",
  ),
  description: n(
    "WoW Forever hotfixes of 17 December 2026: twice the herbs per node, bonus Black Lotus, more mana potions, the Wild King nerf corrected to 40%.",
    "Hotfix di WoW Forever del 17/12/2026: il doppio delle erbe per nodo, Black Lotus in più, più pozioni di mana, nerf al Wild King corretto al 40%.",
    "Correcciones de WoW Forever del 17/12/2026: el doble de hierbas por nodo, Black Lotus extra, más pociones de maná y el Wild King al -40%.",
  ),
  highlights: {
    en: [
      { label: "Herbalism", text: "twice the herbs per node on average", anchor: "herbs" },
      { label: "Black Lotus", text: "1-3% bonus chance from nine high-level herbs", anchor: "herbs" },
      { label: "Mana potions", text: "dropped twice as often, food a little less", anchor: "potions" },
      { label: "Raids", text: "Wild King -40% (typo fixed), Brambles reverted, ghost teleport", anchor: "raids" },
      { label: "Also", text: "Camp Chair, Arcane Mage, Venomhide Ravasaur, Winter's Veil", anchor: "other" },
    ],
    it: [
      { label: "Erboristeria", text: "in media il doppio delle erbe per nodo", anchor: "erbe" },
      { label: "Black Lotus", text: "dall'1 al 3% di probabilità in più da nove erbe", anchor: "erbe" },
      { label: "Pozioni di mana", text: "cadono il doppio delle volte, il cibo un po' meno", anchor: "pozioni" },
      { label: "Incursioni", text: "Wild King -40% (refuso corretto), Brambles come prima", anchor: "incursioni" },
      { label: "Inoltre", text: "Camp Chair, Mago Arcane, Venomhide Ravasaur, Winter's Veil", anchor: "altro" },
    ],
    es: [
      { label: "Herboristería", text: "de media el doble de hierbas por nodo", anchor: "hierbas" },
      { label: "Black Lotus", text: "entre un 1 y un 3% extra en nueve hierbas", anchor: "hierbas" },
      { label: "Pociones de maná", text: "caen el doble de veces, la comida algo menos", anchor: "pociones" },
      { label: "Bandas", text: "Wild King -40% (errata corregida), Brambles como antes", anchor: "bandas" },
      { label: "Además", text: "Camp Chair, Mago Arcano, Venomhide Ravasaur, Winter's Veil", anchor: "otros" },
    ],
  },
  body: n(
    `Kaivax, Community Manager at Blizzard, added the 17 December list to the [hotfix thread](${HOTFIXES}) on 18 December at 01:04 UTC (02:04 CET); the same text is in the [Blizzard News article](${ARTICLE}). It is the second step against the cost of raiding that Blizzard [admitted on 16 December](/en/news/${ANNOUNCE_SLUG}), after the [cheaper flasks and elixirs of 11 December](/en/news/${DEC11_SLUG}). Item, spell and boss names stay in English, as in the game.

## Herbs and Black Lotus {#herbs}

Blizzard says it wants to lower prices and make the consumables of high-level content easier to find, using two tricks already tried in other versions of the game: more Black Lotus (Classic Anniversary) and more herbs per node (Season of Discovery).

- **Herb nodes give twice as many herbs on average** (+100%). Scarce herbs and those tied to one zone or one quest are excluded.
- **Gromsblood, Golden Sansam, Dreamfoil, Mountain Silversage, Plaguebloom, Icecap, Black Lotus, Demonsage and Marefoil** have a **1-3% chance** to also give **one bonus Black Lotus**.

Before the notes came out, [Wowhead reported](${WH_HERBS}) that the streamer Kesslive was already seeing 4 to 6 herbs per node instead of 1 to 3, and Black Lotus from ordinary flowers.

## Mana potions and recipes {#potions}

- Enemies that drop food, mana potions and healing potions now drop **mana potions twice as often** and food somewhat less often.
- **Cooking**: eight recipes now cost 5 silver at the vendor and are no longer Bind-on-Pickup: Soaring Pamplona, Bat Hachee, Savory Turtle Stew, Flank au Poivre, Bear Bruscitti, Swiftstrike Steak, Prehistoric Pulled Raptor and Clam Linguine.
- **Enchanting**: Formula: Enchant Bracer - Agility is no longer Bind-on-Pickup.
- **Tailoring**: Pattern: Pants of Conviction now asks for the quest "Friendly Advice" when bought with a Seal of Armorsmithing.

## Raids: two corrections and a ghost shortcut {#raids}

- **The Wild King**: the "-60% health" in the [notes of 16 December](/en/news/${DEC16_SLUG}) was a **typo**: the intended cut is **40%**, the same figure Wowhead had measured in the logs.
- **Nythus**: the change to **Crushing Brambles** has been **removed entirely** because it "did not work as intended". It had made them hit harder instead of softer.
- **Barrow Deeps**: if you die inside, your ghost can talk to a **Fallen Warden** near the Winterspring entrance and be sent to the **Mount Hyjal entrance**. Players who killed Del'lynar Songwood and Sonya Darkhallow without getting Conqueror of the Deeps now have it; the Legacy Point arrives with the next full clear.
- **Hyjal Summit**: healing Ala'ro now starts the Elder Minderel fight; the Council of Thorns resets if you leave the Emerald Antechamber; Anara Chillwind resets if you leave her area.

## Everything else {#other}

- **Camping**: Leader of the Pack and Moonkin Aura no longer stack with the **Camp Chair** buff.
- **Arcane Mage**: Arcane Wrath now benefits from the Gnome racial Eureka! and from Arcane Subtlety; Counterspell too, from Arcane Subtlety.
- **Warlock**: Rain of Fire's channel no longer benefits from Haste.
- **Darkmoon Card: Heroism** no longer gets its bonus chance in every city and stronghold.
- **Venomhide Ravasaur** no longer needs Raptor Riding, like the Winterspring Frostsaber, and has a 3-second cast like the other mounts.
- **Feast of Winter's Veil**: the Red and Green Winter Hats are now Cosmetic, so every class can wear them; the Winter Revelers no longer turn into humans when killed.
- **Quests**: Archmage Xylem no longer offers "Craftsman's Writ: Potion of Demonslaying", which has to start from the writ itself.

The full picture of camp objects and professions is in our [camping and professions guide](/en/guides/wow-forever-camping-professions).`,
    `Kaivax, Community Manager di Blizzard, ha aggiunto la lista del 17 dicembre al [thread degli hotfix](${HOTFIXES}) il 18 dicembre alle 2:04 italiane; lo stesso testo è nell'[articolo di Blizzard News](${ARTICLE}). È il secondo passo contro il costo delle incursioni che Blizzard [aveva ammesso il 16 dicembre](/it/news/${ANNOUNCE_SLUG}), dopo [fiaschi ed elisir più economici dell'11 dicembre](/it/news/${DEC11_SLUG}). I nomi di oggetti, incantesimi e boss restano in inglese, come nel gioco.

## Erbe e Black Lotus {#erbe}

Blizzard dice di voler abbassare i prezzi e rendere più facili da trovare i consumabili dei contenuti di alto livello, con due soluzioni già provate in altre versioni del gioco: più Black Lotus (Classic Anniversary) e più erbe per nodo (Season of Discovery).

- **I nodi di erbe danno in media il doppio delle erbe** (+100%). Restano fuori le erbe rare e quelle legate a una sola zona o a una missione.
- **Gromsblood, Golden Sansam, Dreamfoil, Mountain Silversage, Plaguebloom, Icecap, Black Lotus, Demonsage e Marefoil** hanno dall'**1 al 3% di probabilità** di dare anche **un Black Lotus in più**.

Prima che uscissero le note, [Wowhead aveva segnalato](${WH_HERBS}) che lo streamer Kesslive raccoglieva già da 4 a 6 erbe per nodo invece di 1-3, e Black Lotus da fiori qualsiasi.

## Pozioni di mana e ricette {#pozioni}

- I nemici che lasciano cibo, pozioni di mana e pozioni di cura ora lasciano **pozioni di mana il doppio delle volte** e un po' meno cibo.
- **Cucina**: otto ricette costano 5 argento dal venditore e non sono più Bind-on-Pickup: Soaring Pamplona, Bat Hachee, Savory Turtle Stew, Flank au Poivre, Bear Bruscitti, Swiftstrike Steak, Prehistoric Pulled Raptor e Clam Linguine.
- **Incantamento**: Formula: Enchant Bracer - Agility non è più Bind-on-Pickup.
- **Sartoria**: Pattern: Pants of Conviction ora richiede la missione "Friendly Advice" quando si compra con un Seal of Armorsmithing.

## Incursioni: due correzioni e una scorciatoia per i fantasmi {#incursioni}

- **The Wild King**: il "-60% di vita" delle [note del 16 dicembre](/it/news/${DEC16_SLUG}) era un **refuso**: il taglio voluto è del **40%**, la stessa cifra che Wowhead aveva misurato nei log.
- **Nythus**: la modifica ai **Crushing Brambles** è stata **tolta del tutto** perché "non ha funzionato come previsto". Li aveva resi più forti invece che più deboli.
- **Barrow Deeps**: chi muore dentro può parlare da fantasma con un **Fallen Warden** vicino all'ingresso di Winterspring e farsi portare all'**ingresso di Mount Hyjal**. Chi ha ucciso Del'lynar Songwood e Sonya Darkhallow senza ricevere Conqueror of the Deeps ora ce l'ha; il Legacy Point arriva con il prossimo giro completo.
- **Hyjal Summit**: curare Ala'ro ora fa partire lo scontro con Elder Minderel; il Council of Thorns si azzera se si esce dall'Emerald Antechamber; Anara Chillwind si azzera se si esce dalla sua area.

## Tutto il resto {#altro}

- **Accampamenti**: Leader of the Pack e Moonkin Aura non si sommano più al buff della **Camp Chair**.
- **Mago Arcane**: Arcane Wrath ora sfrutta il razziale degli Gnomi Eureka! e Arcane Subtlety; anche Counterspell sfrutta Arcane Subtlety.
- **Stregone**: la canalizzazione di Rain of Fire non beneficia più della Celerità (Haste).
- **Darkmoon Card: Heroism** non ha più la probabilità in più in tutte le città e le roccaforti.
- **Venomhide Ravasaur** non richiede più Raptor Riding, come il Winterspring Frostsaber, e si evoca in 3 secondi come le altre cavalcature.
- **Feast of Winter's Veil**: i Red e Green Winter Hat ora sono Cosmetic, quindi li possono indossare tutte le classi; i Winter Revelers non si trasformano più in umani quando muoiono.
- **Missioni**: Archmage Xylem non offre più "Craftsman's Writ: Potion of Demonslaying", che deve partire dal writ.

Il quadro completo di oggetti da campo e professioni è nella nostra [guida ad accampamenti e professioni](/it/guides/wow-forever-camping-professions).`,
    `Kaivax, Community Manager de Blizzard, añadió la lista del 17 de diciembre al [hilo de correcciones](${HOTFIXES}) el 18 de diciembre a las 01:04 UTC (02:04 CET); el mismo texto está en el [artículo de Blizzard News](${ARTICLE}). Es el segundo paso contra el coste de las bandas que Blizzard [reconoció el 16 de diciembre](/es/news/${ANNOUNCE_SLUG}), tras los [frascos y elixires más baratos del 11 de diciembre](/es/news/${DEC11_SLUG}). Los nombres de objetos, hechizos y jefes se quedan en inglés, como en el juego.

## Hierbas y Black Lotus {#hierbas}

Blizzard dice que quiere bajar los precios y facilitar los consumibles del contenido de nivel alto, con dos soluciones ya probadas en otras versiones del juego: más Black Lotus (Classic Anniversary) y más hierbas por nodo (Season of Discovery).

- **Los nodos de hierbas dan de media el doble de hierbas** (+100%). Quedan fuera las hierbas escasas y las ligadas a una sola zona o misión.
- **Gromsblood, Golden Sansam, Dreamfoil, Mountain Silversage, Plaguebloom, Icecap, Black Lotus, Demonsage y Marefoil** tienen entre un **1 y un 3% de probabilidad** de dar también **un Black Lotus extra**.

Antes de que salieran las notas, [Wowhead contó](${WH_HERBS}) que el streamer Kesslive ya recogía de 4 a 6 hierbas por nodo en lugar de 1 a 3, y Black Lotus de flores cualesquiera.

## Pociones de maná y recetas {#pociones}

- Los enemigos que sueltan comida, pociones de maná y pociones de salud ahora sueltan **pociones de maná el doble de veces** y algo menos de comida.
- **Cocina**: ocho recetas cuestan 5 de plata en el vendedor y ya no son Bind-on-Pickup: Soaring Pamplona, Bat Hachee, Savory Turtle Stew, Flank au Poivre, Bear Bruscitti, Swiftstrike Steak, Prehistoric Pulled Raptor y Clam Linguine.
- **Encantamiento**: Formula: Enchant Bracer - Agility ya no es Bind-on-Pickup.
- **Sastrería**: Pattern: Pants of Conviction ahora pide la misión "Friendly Advice" cuando se compra con un Seal of Armorsmithing.

## Bandas: dos correcciones y un atajo para fantasmas {#bandas}

- **The Wild King**: el "-60% de salud" de las [notas del 16 de diciembre](/es/news/${DEC16_SLUG}) era una **errata**: el recorte buscado es del **40%**, la misma cifra que Wowhead había medido en los registros.
- **Nythus**: el cambio a los **Crushing Brambles** se ha **retirado por completo** porque "no funcionó como se esperaba". Los había hecho más fuertes en lugar de más débiles.
- **Barrow Deeps**: si mueres dentro, tu fantasma puede hablar con un **Fallen Warden** cerca de la entrada de Winterspring y viajar a la **entrada de Mount Hyjal**. Quien mató a Del'lynar Songwood y Sonya Darkhallow sin recibir Conqueror of the Deeps ya lo tiene; el Legacy Point llega con la próxima vuelta completa.
- **Hyjal Summit**: sanar a Ala'ro ahora inicia el combate contra Elder Minderel; el Council of Thorns se reinicia si sales de la Emerald Antechamber; Anara Chillwind se reinicia si sales de su zona.

## Todo lo demás {#otros}

- **Campamentos**: Leader of the Pack y Moonkin Aura ya no se acumulan con el beneficio de la **Camp Chair**.
- **Mago Arcano**: Arcane Wrath ya aprovecha el racial gnomo Eureka! y Arcane Subtlety; Counterspell también aprovecha Arcane Subtlety.
- **Brujo**: la canalización de Rain of Fire ya no se beneficia de la Celeridad (Haste).
- **Darkmoon Card: Heroism** ya no tiene la probabilidad extra en todas las ciudades y fortalezas.
- **Venomhide Ravasaur** ya no pide Raptor Riding, como el Winterspring Frostsaber, y se invoca en 3 segundos como las demás monturas.
- **Feast of Winter's Veil**: los Red y Green Winter Hat ahora son Cosmetic, así que los pueden llevar todas las clases; los Winter Revelers ya no se convierten en humanos al morir.
- **Misiones**: Archmage Xylem ya no ofrece "Craftsman's Writ: Potion of Demonslaying", que debe empezar desde el propio writ.

El panorama completo de objetos de campamento y profesiones está en nuestra [guía de campamentos y profesiones](/es/guides/wow-forever-camping-professions).`,
  ),
  faq: {
    en: [
      {
        q: "Did WoW Forever buff Herbalism?",
        a: "Yes. With the hotfixes of 17 December 2026 herb nodes give twice as many herbs on average, and nine high-level herbs have a 1-3% chance to hold a bonus Black Lotus. Scarce and zone-specific herbs are excluded.",
      },
      {
        q: "How much was the Wild King nerfed in WoW Forever?",
        a: "40% health. On 17 December 2026 Blizzard said the 60% in the notes of 16 December was a typo.",
      },
      {
        q: "Where do I get more mana potions in WoW Forever?",
        a: "From the same enemies as before: since 17 December 2026 those that drop food and potions drop mana potions twice as often.",
      },
    ],
    it: [
      {
        q: "WoW Forever ha potenziato l'Erboristeria?",
        a: "Sì. Con gli hotfix del 17 dicembre 2026 i nodi di erbe danno in media il doppio delle erbe e nove erbe di alto livello hanno dall'1 al 3% di probabilità di contenere un Black Lotus in più. Restano fuori le erbe rare e quelle di una sola zona.",
      },
      {
        q: "Di quanto è stato indebolito il Wild King in WoW Forever?",
        a: "Del 40% della vita. Il 17 dicembre 2026 Blizzard ha chiarito che il 60% delle note del 16 dicembre era un refuso.",
      },
      {
        q: "Dove si trovano più pozioni di mana in WoW Forever?",
        a: "Dagli stessi nemici di prima: dal 17 dicembre 2026 quelli che lasciano cibo e pozioni lasciano pozioni di mana il doppio delle volte.",
      },
    ],
    es: [
      {
        q: "¿WoW Forever ha mejorado la Herboristería?",
        a: "Sí. Con las correcciones del 17 de diciembre de 2026 los nodos de hierbas dan de media el doble de hierbas y nueve hierbas de nivel alto tienen entre un 1 y un 3% de probabilidad de traer un Black Lotus extra. Quedan fuera las hierbas escasas y las de una sola zona.",
      },
      {
        q: "¿Cuánto se ha debilitado al Wild King en WoW Forever?",
        a: "Un 40% de salud. El 17 de diciembre de 2026 Blizzard aclaró que el 60% de las notas del 16 de diciembre era una errata.",
      },
      {
        q: "¿Dónde consigo más pociones de maná en WoW Forever?",
        a: "De los mismos enemigos que antes: desde el 17 de diciembre de 2026 los que sueltan comida y pociones sueltan pociones de maná el doble de veces.",
      },
    ],
  },
};

export default item;
