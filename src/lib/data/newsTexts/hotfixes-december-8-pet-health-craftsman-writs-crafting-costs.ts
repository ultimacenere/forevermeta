import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Hotfix dell'8/12/2026. Fonti, lette il 9/12 mattina:
 * - voce "December 8, 2026" del thread degli hotfix (topic 2403040, post 21 di Kaivax, 9/12 01:09 UTC, JSON del forum US),
 *   uguale all'articolo Blizzard News 24315281;
 * - Wowhead (Squishei, 8/12): 384156 (oltre 150 ricette con meno materiali, conteggio e esempi loro), 384148 (Pouch of
 *   Violet Dust tolta col reset settimanale), 384140 (missione settimanale dei tre dungeon di Blackrock), 384139
 *   (manutenzione NA prolungata di un'ora, da un post del supporto Blizzard). Non sono nella nota: attribuiti a Wowhead.
 * Nel post la sezione del Warlock ripete il testo sull'Apprentice riding del Paladino: lo riportiamo per entrambe le classi.
 */
const HOTFIX = "https://us.forums.blizzard.com/en/wow/t/wow-forever-hotfixes-december-8-2026/2403040/21";
const ARTICLE = "https://news.blizzard.com/en-us/article/24315281/wow-forever-hotfixes-december-8-2026";
const WH_CRAFTING = "https://www.wowhead.com/forever/news/massive-crafting-cost-nerfs-in-wow-forever-384156";
const WH_TOY =
  "https://www.wowhead.com/forever/news/purple-campfire-toy-removed-from-players-wow-forever-launch-celebration-over-384148";
const WH_WEEKLY = "https://www.wowhead.com/forever/news/complete-all-3-blackrock-dungeons-for-new-weekly-gold-quest-384140";
const DEC1_SLUG = "hotfixes-december-1-stamina-health-buff-enemy-damage-food-potions";
const RAIDS_SLUG = "raids-go-live-december-9-time-weekly-reset-drakefire-amulet";

const item: NewsItem = {
  slug: "hotfixes-december-8-pet-health-craftsman-writs-crafting-costs",
  date: "2026-12-08",
  source: "blizzard",
  topic: "news",
  url: HOTFIX,
  image: media.newsHotfixesDec8.src,
  imageAlt: media.newsHotfixesDec8.alt,
  guides: ["wow-forever-camping-professions", "wow-forever-level-60-endgame"],
  title: n(
    "WoW Forever hotfixes of 8 December: +25% pet health, Craftsman's Writs reworked, cheaper reputation recipes",
    "Hotfix di WoW Forever dell'8 dicembre: famigli con +25% di vita, Craftsman's Writs rifatti, ricette scontate",
    "Correcciones de WoW Forever del 8 de diciembre: mascotas con +25% de salud, Craftsman's Writs y recetas",
  ),
  metaTitle: n(
    "WoW Forever hotfixes 8 December: pets, writs, crafting",
    "Hotfix WoW Forever 8 dicembre: famigli e Writs",
    "Correcciones WoW Forever 8 dic.: mascotas y Writs",
  ),
  summary: n(
    "Blizzard's WoW Forever hotfixes of 8 December 2026 give Hunter and Warlock pets 25% more health and cut their auto attack damage by 20%, and raise Healthstones and around twenty other heals and absorbs by 25% to match the stamina increase of 1 December. Craftsman's Writs become one-time quests with much more reputation (175, 225 and 300), two new quests from Dokimi and Marcy Baker grant 3,000 and 4,000 reputation, and many reputation recipes now cost far fewer materials.",
    "Gli hotfix di WoW Forever dell'8 dicembre 2026 danno ai famigli di Cacciatore e Stregone il 25% di vita in più e tolgono il 20% al danno dei loro attacchi automatici, e alzano del 25% Healthstone e una ventina di altre cure e assorbimenti, per pareggiare l'aumento della Stamina del 1° dicembre. I Craftsman's Writs diventano missioni da fare una volta sola con molta più reputazione (175, 225 e 300), due missioni nuove di Dokimi e Marcy Baker danno 3.000 e 4.000 reputazione, e molte ricette di reputazione costano molti meno materiali.",
    "Las correcciones de WoW Forever del 8 de diciembre de 2026 dan a las mascotas de Cazador y Brujo un 25% más de salud y reducen un 20% el daño de sus ataques automáticos, y suben un 25% las Healthstone y una veintena de curaciones y absorciones para igualar el aumento de Aguante del 1 de diciembre. Los Craftsman's Writs pasan a ser misiones de una sola vez con mucha más reputación (175, 225 y 300), dos misiones nuevas de Dokimi y Marcy Baker dan 3.000 y 4.000 de reputación y muchas recetas de reputación cuestan muchos menos materiales.",
  ),
  description: n(
    "WoW Forever hotfixes of 8 December 2026: pets +25% health, Healthstones +25%, Craftsman's Writs one-time with more reputation, cheaper recipes.",
    "Hotfix di WoW Forever dell'8 dicembre 2026: famigli +25% di vita, Healthstone +25%, Craftsman's Writs una tantum con più reputazione, ricette scontate.",
    "Correcciones de WoW Forever del 8 de diciembre de 2026: mascotas +25% de salud, Healthstone +25%, Craftsman's Writs únicos con más reputación.",
  ),
  highlights: {
    en: [
      { label: "Pets", text: "+25% health, −20% auto attack damage, Mend Pet and Health Funnel +25%", anchor: "pets" },
      { label: "Heals and absorbs", text: "Healthstones and about twenty items +25%", anchor: "heals-absorbs" },
      { label: "Craftsman's Writs", text: "one-time quests, more reputation and gold, two new quests", anchor: "writs" },
      { label: "Recipes", text: "lower costs, Stormshroud Pants and Gyrofreeze back on vendors", anchor: "recipes" },
      { label: "Not in the notes", text: "toy removed, Blackrock weekly quest, longer maintenance", anchor: "not-in-notes" },
    ],
    it: [
      { label: "Famigli", text: "+25% di vita, −20% al danno automatico, Mend Pet e Health Funnel +25%", anchor: "famigli" },
      { label: "Cure e assorbimenti", text: "Healthstone e una ventina di oggetti +25%", anchor: "cure-assorbimenti" },
      { label: "Craftsman's Writs", text: "una volta sola, più reputazione e oro, due missioni nuove", anchor: "writs" },
      { label: "Ricette", text: "costi più bassi, Stormshroud Pants e Gyrofreeze di nuovo dai venditori", anchor: "ricette" },
      { label: "Fuori dalla nota", text: "giocattolo tolto, settimanale di Blackrock, manutenzione più lunga", anchor: "fuori-dalla-nota" },
    ],
    es: [
      { label: "Mascotas", text: "+25% de salud, −20% al daño automático, Mend Pet y Health Funnel +25%", anchor: "mascotas" },
      { label: "Curas y absorciones", text: "Healthstone y una veintena de objetos +25%", anchor: "curas-absorciones" },
      { label: "Craftsman's Writs", text: "de una sola vez, más reputación y oro, dos misiones nuevas", anchor: "writs" },
      { label: "Recetas", text: "costes más bajos, Stormshroud Pants y Gyrofreeze de vuelta", anchor: "recetas" },
      { label: "Fuera de la nota", text: "juguete retirado, semanal de Blackrock, mantenimiento más largo", anchor: "fuera-de-la-nota" },
    ],
  },
  body: n(
    `On the evening of Tuesday 8 December 2026 in the Americas (01:09 UTC on 9 December) Kaivax posted the [hotfixes of 8 December](${HOTFIX}) in the official thread, also published as an [article on Blizzard News](${ARTICLE}). They land one day before the [first raids open](/en/news/${RAIDS_SLUG}). Spell, item and quest names stay in English, as in the game.

## Pets: more health, less auto attack damage {#pets}

On 1 December Blizzard [raised the health players get from Stamina](/en/news/${DEC1_SLUG}). Now it adjusts the pets to match, for **Hunters** and **Warlocks** alike:

- **base health** and **health scaling** of all pets **+25%**;
- pet **auto attack damage −20%**: Blizzard calls it the fix for a bug that had raised the damage pets dealt;
- **Mend Pet** (Hunter) and **Health Funnel** (Warlock) heal **25%** more.

Hunters also get two fixes: pets were gaining too much hit chance and now take it from the Hunter's **ranged hit chance**, and **Summon Hawk** had been cut too much on 4 December: Blizzard has fixed that.

## Healthstones and other heals: +25% {#heals-absorbs}

For the same reason, all ranks of **Healthstone** heal **25%** more, and so do about twenty items: among them Whipper Root Tuber, Enriched Manna Biscuit, Alterac Manna Biscuit, Major and Minor Recombobulator, Night Dragon's Breath, Restoring Balm and Tea with Sugar (the mana part does not change). The shields of Arena Grand Master, Talisman of Arathor, Defiler's Talisman, Gnomish Harm Prevention Belt, Mark of the Red Flight and Blazing Emblem absorb **25%** more. **Lesser Arcanum of Constitution** gives **50%** more health; its tooltip will be updated later.

The Undead racial **Touch of the Grave** now deals **4%** of maximum health as damage (it was 5%): the damage stays the same as before the stamina change, while the healing grows by 25%.

## Craftsman's Writs: one time only, much more reputation {#writs}

The biggest change is for professions. **Craftsman's Writs** are now **one-time quests** (they were daily) and give more:

| Writ | Reputation | Gold | Level |
|---|---|---|---|
| Journeyman | 175 (was 75) | up to 1g (was 50s) | — |
| Expert | 225 (was 125) | up to 2g 50s (was 1g) | 20 |
| Artisan | 300 (was 200) | up to 6g (was 2g) | 35 |

Two new **one-time quests** come from **Dokimi** and **Marcy Baker**:

- **"You're Hired!"** (after "Shipping Label"): turn in 3 more stocked **Waylaid Crates** for **3,000 reputation**, **25 Merchant's Favor** and a Sealed Journeyman Writ;
- **"Special Deliveries"** (after "You're Hired!"): fulfil 3 Craftsman's Writs for **4,000 reputation**, **30 Merchant's Favor** and a Sealed Writ of your choice (Journeyman, Expert or Artisan). Writs done after the hotfix count even before you pick up this quest.

Writs are now slightly more common than crates, and their destination shows on the map even if you do not have the requested item yet. A bug that gave a lower-tier crate when stocking Wool, Silk, Mageweave, Runecloth or Golden Power Cores is fixed. Blizzard admits that it is now hard to see at a glance whether a writ is already done, and is looking into it.

## Cheaper recipes and patterns back on vendors {#recipes}

Blizzard says the crafting cost of **many reputation recipes** has been **cut significantly**, and their required level now matches each tier of profession skill. [Wowhead counted](${WH_CRAFTING}) over **150 recipes** with fewer reagents: Justicar's Pauldrons, for example, go from 20 to 12 of one material and from 8 to 4 of another. The count and the examples are Wowhead's, not Blizzard's.

Also back on sale:

- **Pattern: Stormshroud Pants** from Leonard Porter and Werg Thickblade (Leatherworking);
- **Schematic: Gyrofreeze Ice Reflector** from Xizzer Fizzbolt (Engineering);
- **Mooncloth Boots** are now learned with the quest "Sacred Cloth"; if you are missing them, talk to Meilosh with more than 240 Tailoring.

## Classes, items and quests {#classes-items}

- **Paladins** and **Warlocks** who did not learn Apprentice riding with their level 40 mount get it by trying to summon the class mount, if the quests are done.
- **Iceblade Hacker**, **Warblade of Caer Darrow**, **Dreadfrost Saber** and the **Defias Enforcer's Garb** bonus no longer trigger on non-damaging attacks or twice on Execute.
- The **Revelation** enchant is no longer used up by the first cast of Holy Shock and Light's Vigil.
- The document box from **"More Valuable Than Gold"** is now Bind on Pickup.
- Paladin chain: Danitha Morr replaces a lost Symbol of Life more reliably, and the Moonsilver Blade for "Old Fire-Eye" can no longer be sold; Ott in Tarren Mill sells a replacement.

## Not in Blizzard's notes {#not-in-notes}

Wowhead reported three more things on 8 December. They are not in the hotfix list, so treat them as unconfirmed by Blizzard:

- with the weekly reset, the **Pouch of Violet Dust** toy, the one that turned campfires purple and [doubled camp buffs](/en/news/taldramir-violet-dust-twitch), [was removed](${WH_TOY}) from toy boxes: the launch celebration is over;
- this week's [weekly quest](${WH_WEEKLY}), picked up in Booty Bay, asks for the last bosses of **Lower Blackrock Spire**, **Upper Blackrock Spire** and **Blackrock Depths**, with a chance at 100 gold;
- maintenance in the Americas on 8 December ran **one hour longer**, until 9:00 PST (18:00 in Italy).

For what to do at the cap, see our [level 60 guide](/en/guides/wow-forever-level-60-endgame); for writs and crates, the [camping and professions guide](/en/guides/wow-forever-camping-professions).`,
    `La sera di martedì 8 dicembre 2026 nelle Americhe (in Italia le 02:09 del 9 dicembre) Kaivax ha pubblicato nel thread ufficiale gli [hotfix dell'8 dicembre](${HOTFIX}), usciti anche come [articolo su Blizzard News](${ARTICLE}). Arrivano un giorno prima dell'[apertura delle prime incursioni](/it/news/${RAIDS_SLUG}). I nomi di abilità, oggetti e missioni restano in inglese, come nel gioco.

## Famigli: più vita, meno danno automatico {#famigli}

Il 1° dicembre Blizzard aveva [alzato la vita che i giocatori ricevono dalla Stamina](/it/news/${DEC1_SLUG}). Ora adegua i famigli, sia del **Cacciatore** sia dello **Stregone**:

- **vita di base** e **crescita della vita** di tutti i famigli **+25%**;
- **danno degli attacchi automatici −20%**: per Blizzard è la correzione di un errore che aveva alzato il danno dei famigli;
- **Mend Pet** (Cacciatore) e **Health Funnel** (Stregone) curano il **25%** in più.

Il Cacciatore ha anche due correzioni: i famigli prendevano troppa probabilità di colpire e ora la ricavano da quella **a distanza** del Cacciatore, e **Summon Hawk**, tagliato troppo il 4 dicembre, è stato corretto.

## Healthstone e altre cure: +25% {#cure-assorbimenti}

Per lo stesso motivo tutti i gradi di **Healthstone** curano il **25%** in più, e così una ventina di oggetti: fra questi Whipper Root Tuber, Enriched Manna Biscuit, Alterac Manna Biscuit, Major e Minor Recombobulator, Night Dragon's Breath, Restoring Balm e Tea with Sugar (la parte di mana non cambia). Gli scudi di Arena Grand Master, Talisman of Arathor, Defiler's Talisman, Gnomish Harm Prevention Belt, Mark of the Red Flight e Blazing Emblem assorbono il **25%** in più. **Lesser Arcanum of Constitution** dà il **50%** di vita in più; il testo dell'oggetto verrà aggiornato più avanti.

Il razziale dei Non Morti **Touch of the Grave** ora fa danni pari al **4%** della vita massima (era il 5%): il danno resta quello di prima dell'aumento della Stamina, la cura cresce del 25%.

## Craftsman's Writs: una volta sola, molta più reputazione {#writs}

La novità più grossa è per le professioni. I **Craftsman's Writs** diventano **missioni da fare una volta sola** (erano giornaliere) e danno di più:

| Writ | Reputazione | Oro | Livello |
|---|---|---|---|
| Journeyman | 175 (era 75) | fino a 1g (era 50s) | — |
| Expert | 225 (era 125) | fino a 2g 50s (era 1g) | 20 |
| Artisan | 300 (era 200) | fino a 6g (era 2g) | 35 |

Due **missioni nuove da fare una volta** arrivano da **Dokimi** e **Marcy Baker**:

- **"You're Hired!"** (dopo "Shipping Label"): consegnate altre 3 **Waylaid Crates** rifornite per **3.000 reputazione**, **25 Merchant's Favor** e un Sealed Journeyman Writ;
- **"Special Deliveries"** (dopo "You're Hired!"): completate 3 Craftsman's Writs per **4.000 reputazione**, **30 Merchant's Favor** e un Sealed Writ a scelta (Journeyman, Expert o Artisan). I Writs fatti dopo l'hotfix contano anche prima di prendere la missione.

Ora i Writs sono un po' più frequenti delle casse, e la loro destinazione compare sulla mappa anche se non avete ancora l'oggetto richiesto. È corretto l'errore che dava una cassa di livello più basso rifornendo Wool, Silk, Mageweave, Runecloth o Golden Power Cores. Blizzard ammette che adesso è difficile capire a colpo d'occhio se un Writ è già stato fatto, e ci sta lavorando.

## Ricette più economiche e modelli di nuovo in vendita {#ricette}

Blizzard dice che il costo di **molte ricette di reputazione** è stato **ridotto di molto**, e che il livello richiesto ora corrisponde a ogni grado della professione. [Wowhead ha contato](${WH_CRAFTING}) oltre **150 ricette** con meno materiali: le Justicar's Pauldrons, per esempio, passano da 20 a 12 di un materiale e da 8 a 4 di un altro. Il conteggio e gli esempi sono di Wowhead, non di Blizzard.

Tornano anche in vendita:

- **Pattern: Stormshroud Pants** da Leonard Porter e Werg Thickblade (Leatherworking);
- **Schematic: Gyrofreeze Ice Reflector** da Xizzer Fizzbolt (Engineering);
- le **Mooncloth Boots** ora si imparano con la missione "Sacred Cloth"; se vi mancano, parlate con Meilosh con più di 240 di Tailoring.

## Classi, oggetti e missioni {#classi-oggetti}

- **Paladini** e **Stregoni** che non avevano imparato l'Apprentice riding con la cavalcatura del 40 lo ricevono provando a evocare la cavalcatura di classe, se hanno finito le missioni.
- **Iceblade Hacker**, **Warblade of Caer Darrow**, **Dreadfrost Saber** e il bonus della **Defias Enforcer's Garb** non si attivano più con attacchi senza danno né due volte con Execute.
- L'incantamento **Revelation** non viene più consumato dal primo lancio di Holy Shock e Light's Vigil.
- La scatola di documenti di **"More Valuable Than Gold"** ora è Bind on Pickup.
- Catena del Paladino: Danitha Morr sostituisce più spesso il Symbol of Life perso, e la Moonsilver Blade di "Old Fire-Eye" non si può più vendere; Ott a Tarren Mill ne vende una nuova.

## Fuori dalla nota di Blizzard {#fuori-dalla-nota}

Wowhead ha segnalato l'8 dicembre altre tre cose. Nell'elenco degli hotfix non ci sono, quindi non sono confermate da Blizzard:

- con il reset settimanale il giocattolo **Pouch of Violet Dust**, quello che rendeva viola i fuochi e [raddoppiava i bonus del campo](/it/news/taldramir-violet-dust-twitch), [è stato tolto](${WH_TOY}) dalle collezioni: la festa del lancio è finita;
- la [missione settimanale](${WH_WEEKLY}) di questa settimana, da prendere a Booty Bay, chiede gli ultimi boss di **Lower Blackrock Spire**, **Upper Blackrock Spire** e **Blackrock Depths**, con la possibilità di vincere 100 monete d'oro;
- la manutenzione nelle Americhe dell'8 dicembre è durata **un'ora in più**, fino alle 9:00 PST (le 18:00 in Italia).

Per cosa fare al massimo livello c'è la nostra [guida al livello 60](/it/guides/wow-forever-level-60-endgame); per Writs e casse, la [guida a camping e professioni](/it/guides/wow-forever-camping-professions).`,
    `La noche del martes 8 de diciembre de 2026 en América (01:09 UTC del 9 de diciembre) Kaivax publicó en el hilo oficial las [correcciones del 8 de diciembre](${HOTFIX}), que también salieron como [artículo en Blizzard News](${ARTICLE}). Llegan un día antes de la [apertura de las primeras bandas](/es/news/${RAIDS_SLUG}). Los nombres de hechizos, objetos y misiones se quedan en inglés, como en el juego.

## Mascotas: más salud, menos daño automático {#mascotas}

El 1 de diciembre Blizzard [subió la salud que los jugadores reciben del Aguante](/es/news/${DEC1_SLUG}). Ahora ajusta las mascotas, tanto del **Cazador** como del **Brujo**:

- **salud base** y **escalado de salud** de todas las mascotas **+25%**;
- **daño de ataque automático −20%**: según Blizzard, es la corrección de un error que había subido el daño de las mascotas;
- **Mend Pet** (Cazador) y **Health Funnel** (Brujo) curan un **25%** más.

El Cazador recibe además dos correcciones: las mascotas ganaban demasiada probabilidad de golpe y ahora la toman de la probabilidad **a distancia** del Cazador, y **Summon Hawk**, recortado de más el 4 de diciembre, queda corregido.

## Healthstone y otras curas: +25% {#curas-absorciones}

Por el mismo motivo todos los rangos de **Healthstone** curan un **25%** más, igual que una veintena de objetos: entre ellos Whipper Root Tuber, Enriched Manna Biscuit, Alterac Manna Biscuit, Major y Minor Recombobulator, Night Dragon's Breath, Restoring Balm y Tea with Sugar (la parte de maná no cambia). Los escudos de Arena Grand Master, Talisman of Arathor, Defiler's Talisman, Gnomish Harm Prevention Belt, Mark of the Red Flight y Blazing Emblem absorben un **25%** más. **Lesser Arcanum of Constitution** da un **50%** más de salud; su descripción se actualizará más adelante.

El racial de los No-muertos **Touch of the Grave** ahora inflige un daño del **4%** de la salud máxima (antes el 5%): el daño queda como antes del aumento de Aguante y la curación crece un 25%.

## Craftsman's Writs: una sola vez, mucha más reputación {#writs}

El cambio más grande es para las profesiones. Los **Craftsman's Writs** pasan a ser **misiones de una sola vez** (eran diarias) y dan más:

| Writ | Reputación | Oro | Nivel |
|---|---|---|---|
| Journeyman | 175 (antes 75) | hasta 1g (antes 50s) | — |
| Expert | 225 (antes 125) | hasta 2g 50s (antes 1g) | 20 |
| Artisan | 300 (antes 200) | hasta 6g (antes 2g) | 35 |

Dos **misiones nuevas de una sola vez** llegan de **Dokimi** y **Marcy Baker**:

- **"You're Hired!"** (después de "Shipping Label"): entrega 3 **Waylaid Crates** abastecidas más por **3.000 de reputación**, **25 Merchant's Favor** y un Sealed Journeyman Writ;
- **"Special Deliveries"** (después de "You're Hired!"): completa 3 Craftsman's Writs por **4.000 de reputación**, **30 Merchant's Favor** y un Sealed Writ a elegir (Journeyman, Expert o Artisan). Los Writs hechos después de la corrección cuentan aunque todavía no tengas la misión.

Ahora los Writs son algo más frecuentes que las cajas, y su destino aparece en el mapa aunque todavía no tengas el objeto pedido. Se corrige el error que daba una caja de nivel inferior al abastecer Wool, Silk, Mageweave, Runecloth o Golden Power Cores. Blizzard reconoce que ahora cuesta ver de un vistazo si un Writ ya está hecho, y lo está estudiando.

## Recetas más baratas y patrones de nuevo a la venta {#recetas}

Blizzard dice que el coste de **muchas recetas de reputación** se ha **reducido mucho**, y que el nivel exigido ahora coincide con cada grado de la profesión. [Wowhead contó](${WH_CRAFTING}) más de **150 recetas** con menos materiales: las Justicar's Pauldrons, por ejemplo, pasan de 20 a 12 de un material y de 8 a 4 de otro. El recuento y los ejemplos son de Wowhead, no de Blizzard.

También vuelven a la venta:

- **Pattern: Stormshroud Pants** de Leonard Porter y Werg Thickblade (Leatherworking);
- **Schematic: Gyrofreeze Ice Reflector** de Xizzer Fizzbolt (Engineering);
- las **Mooncloth Boots** ahora se aprenden con la misión "Sacred Cloth"; si te faltan, habla con Meilosh con más de 240 de Tailoring.

## Clases, objetos y misiones {#clases-objetos}

- Los **Paladines** y **Brujos** que no aprendieron Apprentice riding con la montura del nivel 40 la reciben al intentar invocar la montura de clase, si terminaron las misiones.
- **Iceblade Hacker**, **Warblade of Caer Darrow**, **Dreadfrost Saber** y la bonificación del **Defias Enforcer's Garb** ya no se activan con ataques sin daño ni dos veces con Execute.
- El encantamiento **Revelation** ya no se gasta con el primer lanzamiento de Holy Shock y Light's Vigil.
- La caja de documentos de **"More Valuable Than Gold"** ahora es Bind on Pickup.
- Cadena del Paladín: Danitha Morr repone con más fiabilidad el Symbol of Life perdido, y la Moonsilver Blade de "Old Fire-Eye" ya no se puede vender; Ott, en Tarren Mill, vende otra.

## Fuera de la nota de Blizzard {#fuera-de-la-nota}

Wowhead informó el 8 de diciembre de tres cosas más. No están en la lista de correcciones, así que no las confirma Blizzard:

- con el reinicio semanal se [retiró](${WH_TOY}) de las colecciones el juguete **Pouch of Violet Dust**, el que volvía morados los fuegos y [duplicaba las bonificaciones del campamento](/es/news/taldramir-violet-dust-twitch): la fiesta del lanzamiento ha terminado;
- la [misión semanal](${WH_WEEKLY}) de esta semana, que se recoge en Booty Bay, pide los últimos jefes de **Lower Blackrock Spire**, **Upper Blackrock Spire** y **Blackrock Depths**, con la posibilidad de ganar 100 de oro;
- el mantenimiento en América del 8 de diciembre duró **una hora más**, hasta las 9:00 PST (las 18:00 en España peninsular).

Para qué hacer en el nivel máximo tienes nuestra [guía del nivel 60](/es/guides/wow-forever-level-60-endgame); para Writs y cajas, la [guía de acampada y profesiones](/es/guides/wow-forever-camping-professions).`,
  ),
  faq: {
    en: [
      {
        q: "Are Craftsman's Writs still daily in WoW Forever?",
        a: "No. Since the hotfixes of 8 December 2026 they are one-time quests, and they give more: 175 reputation for Journeyman, 225 for Expert (level 20) and 300 for Artisan (level 35), plus up to 1, 2.5 and 6 gold.",
      },
      {
        q: "Why do Hunter and Warlock pets have more health in WoW Forever?",
        a: "Because on 1 December 2026 Blizzard increased the health players get from Stamina. On 8 December it raised pet base health and health scaling by 25% to match, and cut pet auto attack damage by 20% to fix a bug.",
      },
      {
        q: "Where can I buy Pattern: Stormshroud Pants in WoW Forever?",
        a: "From Leonard Porter and Werg Thickblade. Blizzard put the pattern back on sale with the hotfixes of 8 December 2026.",
      },
    ],
    it: [
      {
        q: "I Craftsman's Writs sono ancora giornalieri in WoW Forever?",
        a: "No. Dagli hotfix dell'8 dicembre 2026 sono missioni da fare una volta sola, e danno di più: 175 reputazione per il Journeyman, 225 per l'Expert (livello 20) e 300 per l'Artisan (livello 35), più fino a 1, 2,5 e 6 monete d'oro.",
      },
      {
        q: "Perché i famigli di Cacciatore e Stregone hanno più vita in WoW Forever?",
        a: "Perché il 1° dicembre 2026 Blizzard ha aumentato la vita che i giocatori ricevono dalla Stamina. L'8 dicembre ha alzato del 25% vita di base e crescita della vita dei famigli per pareggiare, e tolto il 20% al danno dei loro attacchi automatici per correggere un errore.",
      },
      {
        q: "Dove si compra il Pattern: Stormshroud Pants in WoW Forever?",
        a: "Da Leonard Porter e Werg Thickblade. Blizzard l'ha rimesso in vendita con gli hotfix dell'8 dicembre 2026.",
      },
    ],
    es: [
      {
        q: "¿Los Craftsman's Writs siguen siendo diarios en WoW Forever?",
        a: "No. Desde las correcciones del 8 de diciembre de 2026 son misiones de una sola vez, y dan más: 175 de reputación el Journeyman, 225 el Expert (nivel 20) y 300 el Artisan (nivel 35), más hasta 1, 2,5 y 6 de oro.",
      },
      {
        q: "¿Por qué las mascotas de Cazador y Brujo tienen más salud en WoW Forever?",
        a: "Porque el 1 de diciembre de 2026 Blizzard aumentó la salud que los jugadores reciben del Aguante. El 8 de diciembre subió un 25% la salud base y el escalado de las mascotas para igualarlo, y bajó un 20% su daño automático para corregir un error.",
      },
      {
        q: "¿Dónde se compra Pattern: Stormshroud Pants en WoW Forever?",
        a: "A Leonard Porter y Werg Thickblade. Blizzard lo volvió a poner a la venta con las correcciones del 8 de diciembre de 2026.",
      },
    ],
  },
};
export default item;
