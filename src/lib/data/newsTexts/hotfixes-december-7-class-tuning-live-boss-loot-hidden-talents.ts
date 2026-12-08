import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Hotfix del 7/12/2026. Fonti, lette l'8/12:
 * - voce "December 7, 2026" del thread degli hotfix (topic 2403040, post 20 di Kaivax, 8/12 01:19 UTC, JSON del forum US);
 * - Wowhead 384132 (Squishei, 7/12 22:52 UTC): prezzi dal venditore di sei materiali e oggetti della missione settimanale
 *   diventati Bind on Pickup. Non sono nella nota di Blizzard: attribuiti a Wowhead.
 * Che cosa cambi la regola sul bottino per chi vende i giri e se valga per le incursioni Blizzard non lo dice.
 */
const HOTFIX = "https://us.forums.blizzard.com/en/wow/t/wow-forever-hotfixes-december-7-2026/2403040/20";
const WOWHEAD =
  "https://www.wowhead.com/forever/news/vendor-price-nerfed-on-some-end-game-dungeon-crafting-materials-in-wow-forever-384132";
const TUNING_SLUG = "class-tuning-december-4-7-hunter-nerf-rogue-paladin-druid-buffs";

const item: NewsItem = {
  slug: "hotfixes-december-7-class-tuning-live-boss-loot-hidden-talents",
  date: "2026-12-07",
  source: "blizzard",
  topic: "news",
  url: HOTFIX,
  image: media.newsHotfixesDec7.src,
  imageAlt: media.newsHotfixesDec7.alt,
  guides: ["wow-forever-level-60-endgame", "wow-forever-zones-dungeons-raids"],
  title: n(
    "WoW Forever hotfixes of 7 December: class tuning live, boss loot only for players present at the kill",
    "Hotfix di WoW Forever del 7 dicembre: bilanciamento online, bottino dei boss solo a chi c'era all'uccisione",
    "Correcciones de WoW Forever del 7 de diciembre: ajuste de clases activo y botín solo para los presentes",
  ),
  metaTitle: n(
    "WoW Forever hotfixes 7 December: tuning, boss loot",
    "Hotfix WoW Forever 7 dicembre: classi e bottino",
    "Correcciones WoW Forever 7 dic.: clases y botín",
  ),
  summary: n(
    "Blizzard's WoW Forever hotfixes of 7 December 2026 complete the class tuning announced on 4 December: the Rogue, Paladin, Druid, Priest and Shaman changes are now live. Bind-on-Pickup rewards from dungeon encounters now go only to players who were present when the boss died, and that includes the Dire Maul Tribute chest. Some Priest and Hunter talents left over from early development are no longer accessible, and the points spent on them have been refunded.",
    "Gli hotfix di WoW Forever del 7 dicembre 2026 completano il bilanciamento annunciato il 4 dicembre: le modifiche a Ladro, Paladino, Druido, Sacerdote e Sciamano sono online. Gli oggetti Bind-on-Pickup dei boss dei dungeon vanno solo a chi era presente alla morte del boss, cassa del Tribute di Dire Maul compresa. Alcuni talenti di Sacerdote e Cacciatore rimasti dalle prime fasi di sviluppo non sono più accessibili, e i punti spesi sono stati restituiti.",
    "Las correcciones de WoW Forever del 7 de diciembre de 2026 completan el ajuste de clases anunciado el 4 de diciembre: los cambios de Pícaro, Paladín, Druida, Sacerdote y Chamán ya están activos. Los objetos Bind-on-Pickup de los jefes de mazmorra van solo a quienes estaban presentes cuando murió el jefe, incluido el cofre del Tribute de Dire Maul. Algunos talentos de Sacerdote y Cazador de las primeras fases de desarrollo ya no son accesibles, y los puntos gastados se han devuelto.",
  ),
  description: n(
    "WoW Forever hotfixes of 7 December 2026: class tuning live, Bind-on-Pickup boss loot only for players present, hidden Priest and Hunter talents removed.",
    "Hotfix di WoW Forever del 7 dicembre 2026: classi bilanciate, bottino dei boss solo a chi era presente, via i talenti nascosti di Sacerdote e Cacciatore.",
    "Correcciones de WoW Forever del 7 de diciembre de 2026: ajuste de clases activo, botín de jefes solo para presentes y fuera los talentos ocultos.",
  ),
  highlights: {
    en: [
      { label: "Boss loot", text: "Bind-on-Pickup rewards only for players present at the kill", anchor: "boss-loot" },
      { label: "Classes", text: "the second half of the December tuning is live", anchor: "classes" },
      { label: "Hidden talents", text: "old Priest and Hunter talents closed off, points refunded", anchor: "hidden-talents" },
      { label: "Items and quests", text: "slaying potions, Whitemane's Chapeau, Badlands buzzards", anchor: "items-quests" },
      { label: "Not in the notes", text: "Wowhead reports lower vendor prices for six materials", anchor: "not-in-notes" },
    ],
    it: [
      { label: "Bottino dei boss", text: "oggetti Bind-on-Pickup solo a chi era presente all'uccisione", anchor: "bottino-boss" },
      { label: "Classi", text: "online la seconda metà del bilanciamento di dicembre", anchor: "classi" },
      { label: "Talenti nascosti", text: "chiusi vecchi talenti di Sacerdote e Cacciatore, punti restituiti", anchor: "talenti-nascosti" },
      { label: "Oggetti e missioni", text: "pozioni contro demoni e bestie, Whitemane's Chapeau, avvoltoi delle Badlands", anchor: "oggetti-missioni" },
      { label: "Fuori dalla nota", text: "per Wowhead sei materiali valgono meno dal venditore", anchor: "fuori-dalla-nota" },
    ],
    es: [
      { label: "Botín de jefes", text: "objetos Bind-on-Pickup solo para los presentes en la muerte", anchor: "botin-jefes" },
      { label: "Clases", text: "activa la segunda mitad del ajuste de diciembre", anchor: "clases" },
      { label: "Talentos ocultos", text: "cerrados viejos talentos de Sacerdote y Cazador, puntos devueltos", anchor: "talentos-ocultos" },
      { label: "Objetos y misiones", text: "pociones contra demonios y bestias, Whitemane's Chapeau, Badlands", anchor: "objetos-misiones" },
      { label: "Fuera de la nota", text: "según Wowhead, seis materiales valen menos en el vendedor", anchor: "fuera-de-la-nota" },
    ],
  },
  body: n(
    `On the evening of Monday 7 December 2026 in the Americas (01:19 UTC on 8 December) Kaivax added the [hotfixes of 7 December](${HOTFIX}) to the official thread, two days before the [first raids open](/en/news/raids-go-live-december-9-time-weekly-reset-drakefire-amulet). Spell, item and quest names stay in English, as in the game.

## Boss loot only for those who were there {#boss-loot}

**Bind-on-Pickup rewards from encounters** are now restricted to players who were **present when the boss was defeated**. Blizzard names one case: the **Tribute chest** at the end of Dire Maul.

In practice, someone who joins the dungeon after the kill can no longer receive those items. The change is listed under Dungeons; Blizzard does not give a reason and does not mention raids. How many items the chest holds is a separate matter, covered in our article on the [Tribute chest and boss resets](/en/news/dire-maul-tribute-chest-loot-reduced-boss-resets-kromcrush).

## Class tuning: the second half is live {#classes}

The Hunter nerfs arrived on 4 December. Blizzard now confirms that **the rest is live**, with the figures it had announced:

- **Rogue**: Eviscerate +11%, Deadly Poison +35%, Instant Poison +20%, Garrote and Rupture +18%, plus Mutilate, Aggression and Hemorrhage.
- **Paladin**: Righteous Fury threat bonus 80% (was 33%), Seal of Fury absorb 100%, Holy Shock base healing +20%.
- **Druid**: Natural Reaction up to 10% Dodge, more armor from Thick Hide, lower threat multipliers on bear attacks.
- **Priest**: Shadow Weaving 3% per stack (was 2%), stronger Improved Mind Flay.
- **Shaman**: Call of Thunder halves the mana cost of Lightning Bolt and Chain Lightning, Lightning Mastery on a 2-minute cooldown, stronger Maelstrom Weapon.

Every number, with the old value next to it, is in our [class tuning article](/en/news/${TUNING_SLUG}). Blizzard repeats that more tuning will follow as players reach 60 and find better gear, and that it will announce it.

## Hidden Priest and Hunter talents closed off {#hidden-talents}

Some **Priest** and **Hunter** talents from the early development of Forever could still be reached, unintentionally. They no longer can, and **the talent points spent on them have been refunded**. Blizzard does not say which talents they were. If you play one of these classes, check for unspent points before your next dungeon.

## Items, professions and quests {#items-quests}

- **Potion of Demon Slaying** and **Potion of Beast Slaying** now grant Ranged Attack Power against Demons and Beasts, as they should.
- Some items did not show the **expertise** they grant, such as the 5-piece Deathbone bonus. It was only a display bug.
- **Draconic Infused Emblem** no longer triggers on Soul Link transfers of 0 damage.
- **Whitemane's Chapeau** now shortens the cast of the Druid spell Revive.
- **Tailoring**: Pattern: Cenarion Herb Bag is visible again in Mishta's stock.
- **"A Taste of Flame"** (Burning Steppes): the Black Dragonflight Molt from the Frenzied Black Drake now drops for the whole party.
- **"Badlands Reagent Run"**: the quests show more places to find buzzards for Buzzard Gizzards, and there are more buzzards in the zone.

## Not in Blizzard's notes {#not-in-notes}

[Wowhead reported](${WOWHEAD}) two more changes on 7 December that are not in the official list, so treat them as unconfirmed by Blizzard:

- six **crafting materials** dropped in Blackrock Depths, Shaper's Terrace, Stratholme and Scholomance now sell to vendors for **50 silver** instead of 2 gold 50 silver;
- the valuables found in the bag from the level 60 **weekly quest** are now Bind on Pickup.

For what to do at the cap, see our [level 60 guide](/en/guides/wow-forever-level-60-endgame).`,
    `La sera di lunedì 7 dicembre 2026 nelle Americhe (in Italia le 02:19 dell'8 dicembre) Kaivax ha aggiunto al thread ufficiale gli [hotfix del 7 dicembre](${HOTFIX}), a due giorni dall'[apertura delle prime incursioni](/it/news/raids-go-live-december-9-time-weekly-reset-drakefire-amulet). I nomi di abilità, oggetti e missioni restano in inglese, come nel gioco.

## Il bottino dei boss solo a chi c'era {#bottino-boss}

Gli oggetti **Bind-on-Pickup** dei boss ora vanno solo ai giocatori **presenti quando il boss è stato sconfitto**. Blizzard fa un esempio preciso: la **cassa del Tribute** alla fine di Dire Maul.

In pratica, chi entra nel dungeon dopo l'uccisione non può più ricevere quegli oggetti. La modifica è nella sezione Dungeons; Blizzard non spiega il motivo e non parla delle incursioni. Quanti oggetti contenga la cassa è un'altra faccenda, raccontata nel nostro articolo su [cassa del Tribute e reset dei boss](/it/news/dire-maul-tribute-chest-loot-reduced-boss-resets-kromcrush).

## Bilanciamento delle classi: online la seconda metà {#classi}

I tagli al Cacciatore erano arrivati il 4 dicembre. Ora Blizzard conferma che **il resto è online**, con le cifre annunciate:

- **Ladro**: Eviscerate +11%, Deadly Poison +35%, Instant Poison +20%, Garrote e Rupture +18%, più Mutilate, Aggression e Hemorrhage.
- **Paladino**: bonus alla minaccia di Righteous Fury all'80% (era 33%), assorbimento di Seal of Fury al 100%, cura di base di Holy Shock +20%.
- **Druido**: Natural Reaction fino al 10% di Dodge, più armatura da Thick Hide, moltiplicatori di minaccia più bassi per gli attacchi dell'orso.
- **Sacerdote**: Shadow Weaving al 3% per carica (era 2%), Improved Mind Flay più forte.
- **Sciamano**: Call of Thunder dimezza il mana di Lightning Bolt e Chain Lightning, Lightning Mastery con 2 minuti di ricarica, Maelstrom Weapon più forte.

Tutte le cifre, con il valore di prima accanto, sono nel nostro [articolo sul bilanciamento](/it/news/${TUNING_SLUG}). Blizzard ripete che ne arriveranno altri man mano che i giocatori raggiungono il 60 e trovano equipaggiamento migliore, e che li annuncerà.

## Chiusi i talenti nascosti di Sacerdote e Cacciatore {#talenti-nascosti}

Alcuni talenti di **Sacerdote** e **Cacciatore** delle prime fasi di sviluppo di Forever erano ancora raggiungibili, senza che Blizzard lo volesse. Ora non più, e **i punti talento spesi lì sono stati restituiti**. Blizzard non dice quali fossero. Se giocate una di queste classi, controllate di non avere punti liberi prima del prossimo dungeon.

## Oggetti, professioni e missioni {#oggetti-missioni}

- **Potion of Demon Slaying** e **Potion of Beast Slaying** ora danno Ranged Attack Power contro demoni e bestie, come dovrebbero.
- Alcuni oggetti non mostravano l'**expertise** che danno, per esempio il bonus da 5 pezzi del set Deathbone. Era solo un errore di visualizzazione.
- **Draconic Infused Emblem** non si attiva più con i trasferimenti di Soul Link da 0 danni.
- **Whitemane's Chapeau** ora accorcia il lancio di Revive del Druido.
- **Tailoring**: Pattern: Cenarion Herb Bag si vede di nuovo fra le merci di Mishta.
- **"A Taste of Flame"** (Burning Steppes): la Black Dragonflight Molt del Frenzied Black Drake ora cade a tutto il gruppo.
- **"Badlands Reagent Run"**: le missioni indicano più posti dove trovare gli avvoltoi per i Buzzard Gizzards, e nella zona ce ne sono di più.

## Fuori dalla nota di Blizzard {#fuori-dalla-nota}

[Wowhead ha segnalato](${WOWHEAD}) il 7 dicembre altre due modifiche che nell'elenco ufficiale non ci sono, quindi non confermate da Blizzard:

- sei **materiali da artigianato** che cadono a Blackrock Depths, Shaper's Terrace, Stratholme e Scholomance si vendono ai mercanti per **50 monete d'argento** invece di 2 d'oro e 50 d'argento;
- gli oggetti di valore nella borsa della **missione settimanale** del livello 60 sono diventati Bind on Pickup.

Per cosa fare al massimo livello c'è la nostra [guida al livello 60](/it/guides/wow-forever-level-60-endgame).`,
    `La noche del lunes 7 de diciembre de 2026 en América (02:19 del 8 de diciembre en la España peninsular) Kaivax añadió al hilo oficial las [correcciones del 7 de diciembre](${HOTFIX}), a dos días de la [apertura de las primeras bandas](/es/news/raids-go-live-december-9-time-weekly-reset-drakefire-amulet). Los nombres de habilidades, objetos y misiones se quedan en inglés.

## El botín de los jefes, solo para quien estaba {#botin-jefes}

Los objetos **Bind-on-Pickup** de los jefes van ahora solo a los jugadores **presentes cuando se derrotó al jefe**. Blizzard da un ejemplo concreto: el **cofre del Tribute** al final de Dire Maul.

En la práctica, quien entra en la mazmorra después de la muerte del jefe ya no puede recibir esos objetos. El cambio está en el apartado Dungeons; Blizzard no explica el motivo ni menciona las bandas. Cuántos objetos contiene el cofre es otra cuestión, que contamos en nuestro artículo sobre el [cofre del Tribute y los reinicios de jefes](/es/news/dire-maul-tribute-chest-loot-reduced-boss-resets-kromcrush).

## Ajuste de clases: activa la segunda mitad {#clases}

Los recortes al Cazador llegaron el 4 de diciembre. Ahora Blizzard confirma que **el resto está activo**, con las cifras anunciadas:

- **Pícaro**: Eviscerate +11%, Deadly Poison +35%, Instant Poison +20%, Garrote y Rupture +18%, además de Mutilate, Aggression y Hemorrhage.
- **Paladín**: bonificación de amenaza de Righteous Fury al 80% (era 33%), absorción de Seal of Fury al 100%, sanación base de Holy Shock +20%.
- **Druida**: Natural Reaction hasta un 10% de Dodge, más armadura con Thick Hide, multiplicadores de amenaza más bajos en los ataques del oso.
- **Sacerdote**: Shadow Weaving al 3% por acumulación (era 2%), Improved Mind Flay más fuerte.
- **Chamán**: Call of Thunder reduce a la mitad el maná de Lightning Bolt y Chain Lightning, Lightning Mastery con 2 minutos de reutilización, Maelstrom Weapon más fuerte.

Todas las cifras, con el valor anterior al lado, están en nuestro [artículo sobre el ajuste](/es/news/${TUNING_SLUG}). Blizzard repite que habrá más ajustes a medida que los jugadores lleguen al 60 y consigan mejor equipo, y que los anunciará.

## Cerrados los talentos ocultos de Sacerdote y Cazador {#talentos-ocultos}

Algunos talentos de **Sacerdote** y **Cazador** de las primeras fases de desarrollo de Forever seguían siendo accesibles sin que Blizzard lo quisiera. Ya no lo son, y **los puntos de talento gastados en ellos se han devuelto**. Blizzard no dice cuáles eran. Si juegas una de estas clases, comprueba que no tengas puntos libres antes de la próxima mazmorra.

## Objetos, profesiones y misiones {#objetos-misiones}

- **Potion of Demon Slaying** y **Potion of Beast Slaying** dan ahora Ranged Attack Power contra demonios y bestias, como debían.
- Algunos objetos no mostraban la **expertise** que dan, como la bonificación de 5 piezas de Deathbone. Era solo un error visual.
- **Draconic Infused Emblem** ya no se activa con las transferencias de Soul Link de 0 de daño.
- **Whitemane's Chapeau** acorta ahora el lanzamiento de Revive del Druida.
- **Tailoring**: Pattern: Cenarion Herb Bag vuelve a verse en la lista de Mishta.
- **"A Taste of Flame"** (Burning Steppes): la Black Dragonflight Molt del Frenzied Black Drake cae ahora para todo el grupo.
- **"Badlands Reagent Run"**: las misiones muestran más lugares donde encontrar buitres para los Buzzard Gizzards, y hay más en la zona.

## Fuera de la nota de Blizzard {#fuera-de-la-nota}

[Wowhead informó](${WOWHEAD}) el 7 de diciembre de otros dos cambios que no figuran en la lista oficial, así que Blizzard no los ha confirmado:

- seis **materiales de artesanía** que caen en Blackrock Depths, Shaper's Terrace, Stratholme y Scholomance se venden a los mercaderes por **50 monedas de plata** en lugar de 2 de oro y 50 de plata;
- los objetos de valor de la bolsa de la **misión semanal** de nivel 60 son ahora Bind on Pickup.

Para saber qué hacer en el nivel máximo está nuestra [guía del nivel 60](/es/guides/wow-forever-level-60-endgame).`,
  ),
  faq: {
    en: [
      {
        q: "Can I still get boss loot in WoW Forever if I join after the kill?",
        a: "Not Bind-on-Pickup loot from dungeon encounters. Since the hotfixes of 7 December 2026 those rewards are restricted to players who were present when the boss was defeated, including the Tribute chest at the end of Dire Maul.",
      },
      {
        q: "Is the December class tuning live in WoW Forever?",
        a: "Yes, all of it. The Hunter changes went live on 4 December 2026, and Blizzard's note of 7 December confirms the Druid, Paladin, Priest, Rogue and Shaman changes.",
      },
      {
        q: "Why were my Priest or Hunter talent points refunded in WoW Forever?",
        a: "Because some talents from the early development of Forever were accessible by mistake. Blizzard closed them off with the hotfixes of 7 December 2026 and refunded the points spent on them.",
      },
    ],
    it: [
      {
        q: "In WoW Forever si riceve il bottino di un boss se si entra dopo l'uccisione?",
        a: "Non gli oggetti Bind-on-Pickup dei boss dei dungeon. Dagli hotfix del 7 dicembre 2026 vanno solo ai giocatori presenti quando il boss è stato sconfitto, compresa la cassa del Tribute alla fine di Dire Maul.",
      },
      {
        q: "Il bilanciamento delle classi di dicembre è online in WoW Forever?",
        a: "Sì, tutto. Le modifiche al Cacciatore sono arrivate il 4 dicembre 2026, e la nota di Blizzard del 7 dicembre conferma quelle a Druido, Paladino, Sacerdote, Ladro e Sciamano.",
      },
      {
        q: "Perché mi sono stati restituiti punti talento del Sacerdote o del Cacciatore?",
        a: "Perché alcuni talenti delle prime fasi di sviluppo di Forever erano accessibili per errore. Blizzard li ha chiusi con gli hotfix del 7 dicembre 2026 e ha restituito i punti spesi.",
      },
    ],
    es: [
      {
        q: "¿Se recibe el botín de un jefe en WoW Forever si se entra después de su muerte?",
        a: "No los objetos Bind-on-Pickup de los jefes de mazmorra. Desde las correcciones del 7 de diciembre de 2026 van solo a los jugadores presentes cuando se derrotó al jefe, incluido el cofre del Tribute al final de Dire Maul.",
      },
      {
        q: "¿Está activo el ajuste de clases de diciembre en WoW Forever?",
        a: "Sí, todo. Los cambios del Cazador llegaron el 4 de diciembre de 2026, y la nota de Blizzard del 7 de diciembre confirma los de Druida, Paladín, Sacerdote, Pícaro y Chamán.",
      },
      {
        q: "¿Por qué me han devuelto puntos de talento del Sacerdote o del Cazador?",
        a: "Porque algunos talentos de las primeras fases de desarrollo de Forever eran accesibles por error. Blizzard los cerró con las correcciones del 7 de diciembre de 2026 y devolvió los puntos gastados.",
      },
    ],
  },
};

export default item;
