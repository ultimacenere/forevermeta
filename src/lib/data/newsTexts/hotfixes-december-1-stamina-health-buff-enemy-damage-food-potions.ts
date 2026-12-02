import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Hotfix del 1/12/2026. Fonti, lette il 2/12: la voce "December 1, 2026" del thread degli hotfix (topic 2403040,
 * post 17 di Kaivax, 1/12 21:58 UTC, letta dal JSON del forum US) e l'articolo Blizzard 24315281 che la riprende.
 * Le cifre (15 punti vita per Stamina, +25%, +10%, +20%, circa 25% e 35% di vita in più) sono di Blizzard.
 * Gli esempi di calcolo e le considerazioni pratiche sono nostri e scritti come tali.
 */
const HOTFIX = "https://us.forums.blizzard.com/en/wow/t/wow-forever-hotfixes-december-1-2026/2403040";
const ARTICLE = "https://worldofwarcraft.blizzard.com/en-us/news/24315281";

const item: NewsItem = {
  slug: "hotfixes-december-1-stamina-health-buff-enemy-damage-food-potions",
  date: "2026-12-01",
  source: "blizzard",
  topic: "news",
  url: `${HOTFIX}/17`,
  image: media.newsHotfixesDec1.src,
  imageAlt: media.newsHotfixesDec1.alt,
  guides: ["wow-forever-races-classes", "wow-forever-zones-dungeons-raids"],
  title: n(
    "WoW Forever hotfixes of 1 December: more health from Stamina, stronger food and potions, enemies hit harder",
    "Hotfix di WoW Forever del 1° dicembre: più vita dalla Stamina, cibo e pozioni più forti, nemici più duri",
    "WoW Forever, hotfixes del 1 de diciembre: más salud por Stamina, mejores pociones y enemigos más duros",
  ),
  metaTitle: n(
    "WoW Forever hotfixes, 1 December: Stamina health buff",
    "WoW Forever, hotfix del 1° dicembre: più vita",
    "WoW Forever, hotfixes del 1 de diciembre: más salud",
  ),
  summary: n(
    "With the hotfixes of 1 December 2026 Blizzard raised player health in WoW Forever: each point of Stamina above 20 now gives 15 health instead of 10, and bandages, food and healing potions restore 25% more health, drinks 25% more mana. Blizzard estimates about 25% more health while levelling and about 35% at level 60 in dungeon or Honor gear. In return, outdoor enemies deal 20% more damage and enemies in level 50+ dungeons 10% more. Blizzard says the change targets burst damage in PvP and that more PvP changes will follow.",
    "Con gli hotfix del 1° dicembre 2026 Blizzard ha alzato la vita dei personaggi in WoW Forever: ogni punto di Stamina oltre i 20 dà ora 15 punti vita invece di 10, e bende, cibo e pozioni curative restituiscono il 25% di vita in più, le bevande il 25% di mana in più. Blizzard stima circa il 25% di vita in più mentre si sale di livello e circa il 35% al livello 60 con equipaggiamento dei dungeon o dell'Honor. In cambio, i nemici all'aperto fanno il 20% di danni in più e quelli dei dungeon dal livello 50 in su il 10%. Blizzard dice che la modifica riguarda i danni a raffica nel PvP e che ne arriveranno altre.",
    "Con los hotfixes del 1 de diciembre de 2026 Blizzard subió la salud de los personajes en WoW Forever: cada punto de Stamina por encima de 20 da ahora 15 de salud en vez de 10, y vendas, comida y pociones de sanación restauran un 25% más de salud, las bebidas un 25% más de maná. Blizzard calcula alrededor de un 25% más de salud al subir de nivel y un 35% a nivel 60 con equipo de mazmorras o de honor. A cambio, los enemigos del mundo exterior hacen un 20% más de daño y los de mazmorras de nivel 50 o más un 10%. Blizzard dice que el cambio apunta al daño explosivo en JcJ y que habrá más ajustes.",
  ),
  description: n(
    "WoW Forever hotfixes of 1 December: 15 health per Stamina, food and potions 25% stronger, outdoor enemies +20% damage, level 50+ dungeons +10%.",
    "Hotfix di WoW Forever del 1° dicembre: 15 punti vita per Stamina, cibo e pozioni +25%, nemici all'aperto +20% di danni, dungeon dal 50 in su +10%.",
    "Hotfixes de WoW Forever del 1 de diciembre: 15 de salud por Stamina, comida y pociones +25%, enemigos exteriores +20% de daño, mazmorras 50+ un 10%.",
  ),
  highlights: {
    en: [
      { label: "Stamina", text: "15 health per point above 20 Stamina, up from 10", anchor: "health" },
      { label: "Food and potions", text: "bandages, food and healing potions +25% health, drinks +25% mana", anchor: "health" },
      { label: "Enemies", text: "outdoor enemies +20% damage, level 50+ dungeons +10%", anchor: "enemies" },
      { label: "PvP", text: "aimed at burst damage; Blizzard expects further changes", anchor: "pvp" },
      { label: "Mage", text: "Fingers of Frost rolls once per wave of Blizzard; Frostfire Bolt bug fixed", anchor: "classes" },
      { label: "Dungeons", text: "bosses respawn on reset in Dire Maul, Scholomance and Stratholme", anchor: "dungeons" },
    ],
    it: [
      { label: "Stamina", text: "15 punti vita per ogni punto oltre i 20, erano 10", anchor: "vita" },
      { label: "Cibo e pozioni", text: "bende, cibo e pozioni curative +25% di vita, bevande +25% di mana", anchor: "vita" },
      { label: "Nemici", text: "all'aperto +20% di danni, nei dungeon dal livello 50 +10%", anchor: "nemici" },
      { label: "PvP", text: "contro i danni a raffica; Blizzard prevede altre modifiche", anchor: "pvp" },
      { label: "Mago", text: "Fingers of Frost tira una volta per ondata di Blizzard; corretto Frostfire Bolt", anchor: "classi" },
      { label: "Dungeon", text: "i boss ricompaiono al reset a Dire Maul, Scholomance e Stratholme", anchor: "dungeon" },
    ],
    es: [
      { label: "Stamina", text: "15 de salud por cada punto por encima de 20, antes 10", anchor: "salud" },
      { label: "Comida y pociones", text: "vendas, comida y pociones de sanación +25% de salud, bebidas +25% de maná", anchor: "salud" },
      { label: "Enemigos", text: "en el exterior +20% de daño, en mazmorras de nivel 50 o más +10%", anchor: "enemigos" },
      { label: "JcJ", text: "contra el daño explosivo; Blizzard prevé más cambios", anchor: "jcj" },
      { label: "Mago", text: "Fingers of Frost tira una vez por oleada de Blizzard; corregido Frostfire Bolt", anchor: "clases" },
      { label: "Mazmorras", text: "los jefes reaparecen al reiniciar en Dire Maul, Scholomance y Stratholme", anchor: "mazmorras" },
    ],
  },
  body: n(
    `On 1 December 2026 at 21:58 UTC (22:58 CET) Blizzard added the [1 December entry](${HOTFIX}/17) to the WoW Forever hotfix thread, and published the same list as a [news article](${ARTICLE}). It is the first entry since 25 November and the biggest balance change since launch: every character gets more health, and enemies hit harder to match. All the changes are already live. Spell, talent, item and quest names stay in English, as in the game. The previous entry is in our article on the [hotfixes of 25 November](/en/news/hotfixes-november-25-balance-druid-alterac-valley-riding).

## More health for everyone {#health}

Three changes, listed by Blizzard under both Classes and Player versus Player:

| What | Before | Now |
|---|---|---|
| Health per point of Stamina above 20 | 10 | **15** |
| Health from bandages, food and healing potions | base | **+25%** |
| Mana from drinks | base | **+25%** |

The potion line covers rejuvenation and discolored potions too. Blizzard's own estimate: a typical levelling character gains **about 25% health**, depending on class and gear, and a typical level 60 character in dungeon or Honor gear gains **about 35%**.

An example of ours, to show the arithmetic: a character with 220 Stamina used to get 2,000 health from the 200 points above 20 and now gets 3,000, so 1,000 more. The more Stamina your gear has, the bigger the gain, which is why level 60 characters gain more than levelling ones.

## Enemies hit harder {#enemies}

Blizzard pairs the health increase with two damage increases:

- **all outdoor world enemies deal 20% more damage**;
- enemies in **high-level dungeons (level 50 and above) deal 10% more damage**; lower-level dungeons are not touched.

Our reading, not Blizzard's. While levelling, about 25% more health against 20% more damage leaves each single fight roughly where it was; the real gain is between fights, because food, drinks and bandages restore 25% more. At level 60 in the hardest dungeons, about 35% more health against 10% more damage is a clear gain in survival. The notes do not mention healing spells, so healers have larger health bars to fill with the same heals.

## PvP: an answer to burst damage {#pvp}

In PvP nothing compensates for the extra health: players do the same damage as before, so everyone takes longer to kill. Blizzard writes that this is part of a larger strategy against the "quick lethality of burst damage" in many PvP situations, that it will keep watching PvP closely and that it **expects to make further changes** to PvP balance. No date or detail is given for those.

One more PvP line: the Mage's **Frigid Power** now counts as Magic and can be dispelled. And for Undead, **Touch of the Grave** can no longer trigger on targets under breakable crowd control or roots, such as Frost Nova. More on ranks and rewards in our article on [PvP ranks and Honor](/en/news/pvp-ranks-honor-rank-points-seasons-journey-video).

## Classes {#classes}

- **Druid**: Demoralizing Roar now tags targets for the Druid. Feral: Feral Charge (Cat) no longer breaks Prowl when it fails for no path or no line of sight.
- **Mage, Arcane**: Frostfire Bolt no longer gets twice the normal benefit from Arcane Blast stacks; Blizzard (the spell) no longer rolls for Clearcasting at lower ranks, or twice at max rank.
- **Mage, Fire**: a second Pyroblast cast straight after the first no longer benefits from your Heating Up stacks.
- **Mage, Frost**: **Fingers of Frost now rolls once per wave of Blizzard**, not once for every target hit. Blizzard notes that it will still usually trigger during a full channel, just not over and over.
- **Priest**: a Soulstone now works after Spirit of Redemption ends; Shadow Focus also raises the chance that Mana Burn lands.
- **Rogue**: Hack and Slash reapplies after resurrecting in a battleground. **Sap no longer has a chance to raise weapon skill**: Blizzard explains that in Forever Sap does not break stealth as it does in Classic Era.
- **Shaman**: Windfury Totem now grants its attack power bonus on the extra attack.
- **Warlock**: Succubus and Incubus get the correct spell critical strike chance. Affliction: Wrack is no longer pushed onto the action bars when you learn it or change specialization. Demonology: the Demonic Sacrifice buff is no longer lost at login with a Demonic Pact pet out. Destruction: Bane of Havoc keeps working when you change its target or the original target despawns.

To read each talent, open the [talent builder](/en/builder); check the in-game tooltip if a text looks different.

## Dungeons {#dungeons}

- **Bosses that did not come back after a reset** now respawn: Immol'thar and Tsu'zee in Dire Maul, Rattlegore in Scholomance, Timmy the Cruel and Ramstein the Gorger in Stratholme.
- **Stratholme**: gates and doors close and open correctly when Baron Rivendare enters and leaves combat; loot from Jarien and Sothos now goes to the party, not only to whoever opened the chest.
- **Blackmaw Hold**: Blackmaw and Legashi creatures outside the dungeon now leash at a reasonable distance.
- **City of Dalaran**: the lever of the Sewer Grate no longer stays unusable for long periods.
- **Excavation Site: Wetlands**: the Muculet Rot effect is reduced.

The notes say nothing about the Gordok Tribute chest of Dire Maul, which we covered in our article on the [Tribute chest and boss resets](/en/news/dire-maul-tribute-chest-loot-reduced-boss-resets-kromcrush). More on instances in our [guide to zones, dungeons and raids](/en/guides/wow-forever-zones-dungeons-raids).

## Items, professions, NPCs and quests {#items}

- **Items**: the Magician's Cord bought with Undermine Reals can now be used by Priests and Warlocks; Don Rodrigo's Band is no longer class restricted, but you can equip only one between it and Don Julio's Band; the Plated Armorfish no longer has its Armor multiplied by Bear Form and Dire Bear Form; Bleed effects on items such as the Barman Shanker no longer interact partly with armor.
- **Cooking**: Pincer Bites and Skywall Souffle need Mild Spices instead of Simple Flour, and the Souffle needs only one Small Egg.
- **Engineering**: SAF-T Tabs and SAF-T Copper Bomb ask for Linen Cloth, not a Linen Cloak.
- **NPCs**: Blackthorne's Ward, cast by the Blackthorne Cultists on the Summit of Eternity, can no longer be removed by ordinary dispels and now really reduces damage taken; Executor Asharell no longer vanishes right after dying; Furze can no longer be attacked, because it gives a quest to players Friendly with Timbermaw Hold.
- **Quests**: in Tanaris the Model 4711-FTZ Power Source leaves your bags after "Tanaris Field Sampling"; in Dustwallow Marsh you can no longer fail to spy on Jaina in "The Return of the King?".

Not in this round: the proper fix for lockboxes, which Blizzard called temporary on 23 November, and the Rogue poisons made bind on pickup on 25 November.`,
    `Il 1° dicembre 2026 alle 21:58 UTC (le 22:58 in Italia) Blizzard ha aggiunto la [voce del 1° dicembre](${HOTFIX}/17) al thread degli hotfix di WoW Forever e ha pubblicato lo stesso elenco come [articolo](${ARTICLE}). È la prima voce dal 25 novembre e la modifica di bilanciamento più grossa dal lancio: tutti i personaggi hanno più vita e, per compensare, i nemici fanno più danni. Tutte le modifiche sono già attive. I nomi di incantesimi, talenti, oggetti e missioni restano in inglese, come nel gioco. La voce precedente è nel nostro articolo sugli [hotfix del 25 novembre](/it/news/hotfixes-november-25-balance-druid-alterac-valley-riding).

## Più vita per tutti {#vita}

Tre modifiche, che Blizzard elenca sia fra le Classi sia nel Player versus Player:

| Cosa | Prima | Ora |
|---|---|---|
| Punti vita per ogni punto di Stamina oltre i 20 | 10 | **15** |
| Vita da bende, cibo e pozioni curative | base | **+25%** |
| Mana dalle bevande | base | **+25%** |

La riga sulle pozioni comprende anche le pozioni di rejuvenation e le discolored. La stima è di Blizzard: un personaggio tipico che sta salendo di livello guadagna **circa il 25% di vita**, a seconda di classe ed equipaggiamento, e uno tipico al livello 60 con equipaggiamento dei dungeon o dell'Honor ne guadagna **circa il 35%**.

Un esempio nostro, per mostrare il conto: un personaggio con 220 di Stamina prendeva 2.000 punti vita dai 200 punti oltre i 20 e ora ne prende 3.000, quindi 1.000 in più. Più Stamina c'è sull'equipaggiamento, più si guadagna: per questo al livello 60 l'aumento è maggiore.

## I nemici fanno più danni {#nemici}

Blizzard accompagna l'aumento della vita con due aumenti dei danni:

- **tutti i nemici del mondo all'aperto fanno il 20% di danni in più**;
- i nemici dei **dungeon di alto livello (dal 50 in su) fanno il 10% di danni in più**; i dungeon di livello più basso non cambiano.

La lettura è nostra, non di Blizzard. Mentre si sale di livello, circa il 25% di vita in più contro il 20% di danni in più lascia ogni singolo scontro più o meno com'era; il guadagno vero è fra uno scontro e l'altro, perché cibo, bevande e bende rendono il 25% in più. Al livello 60, nei dungeon più difficili, circa il 35% di vita in più contro il 10% di danni in più è un margine netto. Le note non parlano degli incantesimi di cura: i curatori hanno barre della vita più grandi da riempire con le stesse cure.

## PvP: una risposta ai danni a raffica {#pvp}

Nel PvP niente compensa la vita in più: i giocatori fanno gli stessi danni di prima, quindi ci vuole più tempo per uccidere chiunque. Blizzard scrive che è parte di una strategia più ampia contro la «rapida letalità» dei danni a raffica in molte situazioni di PvP, che continuerà a osservare il PvP da vicino e che **prevede altre modifiche** al bilanciamento. Non dà date né dettagli.

Un'altra riga per il PvP: **Frigid Power** del Mago ora è di tipo Magic e si può dissolvere. E per i Non Morti, **Touch of the Grave** non si attiva più su bersagli sotto un controllo che si spezza con i danni o sotto un root, come Frost Nova. Su gradi e ricompense c'è il nostro articolo su [gradi PvP e Honor](/it/news/pvp-ranks-honor-rank-points-seasons-journey-video).

## Classi {#classi}

- **Druido**: Demoralizing Roar ora assegna i bersagli al Druido. Feral: Feral Charge (Cat) non interrompe più Prowl quando fallisce per mancanza di percorso o di linea di vista.
- **Mago, Arcane**: Frostfire Bolt non prende più il doppio del beneficio dalle cariche di Arcane Blast; Blizzard (l'incantesimo) non tira più per Clearcasting ai ranghi bassi, né due volte al rango massimo.
- **Mago, Fire**: un secondo Pyroblast lanciato subito dopo il primo non sfrutta più le cariche di Heating Up.
- **Mago, Frost**: **Fingers of Frost ora tira una volta per ondata di Blizzard**, non una volta per ogni bersaglio colpito. Blizzard precisa che durante una canalizzazione intera scatterà ancora quasi sempre, ma non a ripetizione.
- **Sacerdote**: la Soulstone ora funziona quando finisce Spirit of Redemption; Shadow Focus aumenta anche la probabilità che Mana Burn vada a segno.
- **Ladro**: Hack and Slash si riattiva dopo la resurrezione in un campo di battaglia. **Sap non può più far salire l'abilità con le armi**: Blizzard spiega che in Forever Sap non interrompe la furtività, a differenza di Classic Era.
- **Sciamano**: Windfury Totem ora dà il suo bonus al potere d'attacco sull'attacco extra.
- **Stregone**: Succubus e Incubus hanno la probabilità di critico degli incantesimi corretta. Affliction: Wrack non finisce più sulle barre delle azioni quando lo si impara o si cambia specializzazione. Demonology: il buff di Demonic Sacrifice non si perde più all'accesso con un famiglio di Demonic Pact attivo. Destruction: Bane of Havoc continua a funzionare quando si cambia bersaglio o il bersaglio originale sparisce.

Per leggere ogni talento c'è il [builder dei talenti](/it/builder); se un testo vi sembra diverso, fa fede il tooltip in gioco.

## Dungeon {#dungeon}

- **I boss che non tornavano dopo un reset** ora ricompaiono: Immol'thar e Tsu'zee a Dire Maul, Rattlegore a Scholomance, Timmy the Cruel e Ramstein the Gorger a Stratholme.
- **Stratholme**: cancelli e porte si chiudono e si aprono come devono quando Baron Rivendare entra ed esce dal combattimento; il bottino di Jarien e Sothos va al gruppo, non solo a chi apre il forziere.
- **Blackmaw Hold**: le creature Blackmaw e Legashi all'esterno del dungeon tornano indietro a una distanza ragionevole.
- **City of Dalaran**: la leva della Sewer Grate non resta più inutilizzabile per lunghi periodi.
- **Excavation Site: Wetlands**: l'effetto Muculet Rot è ridotto.

Le note non dicono niente sulla cassa del Gordok Tribute di Dire Maul, di cui abbiamo scritto nell'articolo sulla [cassa del Tribute e i reset dei boss](/it/news/dire-maul-tribute-chest-loot-reduced-boss-resets-kromcrush). Altro sulle istanze nella nostra [guida a zone, dungeon e incursioni](/it/guides/wow-forever-zones-dungeons-raids).

## Oggetti, professioni, PNG e missioni {#oggetti}

- **Oggetti**: la Magician's Cord che si compra con gli Undermine Reals ora va bene anche per Sacerdoti e Stregoni; Don Rodrigo's Band non ha più limiti di classe, ma se ne può indossare uno solo fra questo e Don Julio's Band; il Plated Armorfish non ha più l'armatura moltiplicata da Bear Form e Dire Bear Form; gli effetti di Bleed di oggetti come il Barman Shanker non interagiscono più in parte con l'armatura.
- **Cucina**: Pincer Bites e Skywall Souffle chiedono Mild Spices al posto di Simple Flour, e al Souffle basta un solo Small Egg.
- **Ingegneria**: SAF-T Tabs e SAF-T Copper Bomb chiedono Linen Cloth, non un Linen Cloak.
- **PNG**: Blackthorne's Ward, lanciato dai Blackthorne Cultists sul Summit of Eternity, non si toglie più con i dissolvi normali e ora riduce davvero i danni subiti; Executor Asharell non sparisce più appena ucciso; Furze non si può più attaccare, perché dà una missione a chi è Friendly con Timbermaw Hold.
- **Missioni**: a Tanaris la Model 4711-FTZ Power Source esce dalle borse dopo "Tanaris Field Sampling"; a Dustwallow Marsh non si può più fallire lo spionaggio di Jaina in "The Return of the King?".

Non ci sono in questo giro la correzione vera dei lockbox, che Blizzard il 23 novembre aveva definito temporanea, né i veleni del Ladro resi vincolati alla raccolta il 25 novembre.`,
    `El 1 de diciembre de 2026 a las 21:58 UTC (22:58 en España) Blizzard añadió la [entrada del 1 de diciembre](${HOTFIX}/17) al hilo de hotfixes de WoW Forever y publicó la misma lista como [artículo](${ARTICLE}). Es la primera entrada desde el 25 de noviembre y el mayor cambio de equilibrio desde el lanzamiento: todos los personajes tienen más salud y, para compensar, los enemigos hacen más daño. Todos los cambios ya están activos. Los nombres de hechizos, talentos, objetos y misiones se quedan en inglés, como en el juego. La entrada anterior está en nuestro artículo sobre los [hotfixes del 25 de noviembre](/es/news/hotfixes-november-25-balance-druid-alterac-valley-riding).

## Más salud para todos {#salud}

Tres cambios, que Blizzard lista tanto en Clases como en Player versus Player:

| Qué | Antes | Ahora |
|---|---|---|
| Salud por cada punto de Stamina por encima de 20 | 10 | **15** |
| Salud de vendas, comida y pociones de sanación | base | **+25%** |
| Maná de las bebidas | base | **+25%** |

La línea de las pociones incluye también las de rejuvenation y las discolored. La estimación es de Blizzard: un personaje típico que está subiendo de nivel gana **alrededor de un 25% de salud**, según clase y equipo, y uno típico de nivel 60 con equipo de mazmorras o de honor gana **alrededor de un 35%**.

Un ejemplo nuestro, para enseñar la cuenta: un personaje con 220 de Stamina recibía 2.000 de salud por los 200 puntos por encima de 20 y ahora recibe 3.000, es decir, 1.000 más. Cuanta más Stamina tenga tu equipo, más ganas: por eso a nivel 60 la subida es mayor.

## Los enemigos pegan más fuerte {#enemigos}

Blizzard acompaña la subida de salud con dos subidas de daño:

- **todos los enemigos del mundo exterior hacen un 20% más de daño**;
- los enemigos de las **mazmorras de nivel alto (50 o más) hacen un 10% más de daño**; las mazmorras de nivel más bajo no cambian.

La lectura es nuestra, no de Blizzard. Al subir de nivel, alrededor de un 25% más de salud contra un 20% más de daño deja cada combate más o menos como estaba; la ganancia real está entre combates, porque comida, bebidas y vendas rinden un 25% más. A nivel 60, en las mazmorras más difíciles, un 35% más de salud contra un 10% más de daño es un margen claro. Las notas no hablan de los hechizos de sanación: los sanadores tienen barras de salud más grandes que llenar con las mismas curas.

## JcJ: una respuesta al daño explosivo {#jcj}

En JcJ nada compensa la salud extra: los jugadores hacen el mismo daño que antes, así que se tarda más en matar a cualquiera. Blizzard escribe que forma parte de una estrategia más amplia contra la «rápida letalidad» del daño explosivo en muchas situaciones de JcJ, que seguirá vigilando el JcJ de cerca y que **prevé más cambios** de equilibrio. No da fechas ni detalles.

Otra línea de JcJ: **Frigid Power** del mago cuenta ahora como Magic y se puede disipar. Y para los no-muertos, **Touch of the Grave** ya no se activa sobre objetivos bajo un control que se rompe con daño o bajo un enraizamiento, como Frost Nova. Sobre rangos y recompensas está nuestro artículo sobre [rangos JcJ y honor](/es/news/pvp-ranks-honor-rank-points-seasons-journey-video).

## Clases {#clases}

- **Druida**: Demoralizing Roar ya marca los objetivos para el druida. Feral: Feral Charge (Cat) ya no rompe Prowl cuando falla por falta de camino o de línea de visión.
- **Mago, Arcane**: Frostfire Bolt ya no recibe el doble del beneficio de las acumulaciones de Arcane Blast; Blizzard (el hechizo) ya no tira por Clearcasting en rangos bajos, ni dos veces en el rango máximo.
- **Mago, Fire**: un segundo Pyroblast lanzado justo después del primero ya no aprovecha las acumulaciones de Heating Up.
- **Mago, Frost**: **Fingers of Frost tira ahora una vez por oleada de Blizzard**, no una vez por cada objetivo alcanzado. Blizzard aclara que durante una canalización completa seguirá activándose casi siempre, pero no sin parar.
- **Sacerdote**: la Soulstone ya funciona cuando termina Spirit of Redemption; Shadow Focus también aumenta la probabilidad de que Mana Burn acierte.
- **Pícaro**: Hack and Slash vuelve a aplicarse tras resucitar en un campo de batalla. **Sap ya no puede subir la habilidad con armas**: Blizzard explica que en Forever Sap no rompe el sigilo, a diferencia de Classic Era.
- **Chamán**: Windfury Totem ya da su bonificación de poder de ataque en el ataque extra.
- **Brujo**: Succubus e Incubus tienen la probabilidad de crítico con hechizos correcta. Affliction: Wrack ya no se coloca en las barras de acción al aprenderlo o al cambiar de especialización. Demonology: el buff de Demonic Sacrifice ya no se pierde al conectarse con una mascota de Demonic Pact activa. Destruction: Bane of Havoc sigue funcionando al cambiar de objetivo o cuando el objetivo original desaparece.

Para leer cada talento está el [creador de talentos](/es/builder); si un texto te parece distinto, manda el tooltip del juego.

## Mazmorras {#mazmorras}

- **Los jefes que no volvían tras un reinicio** ya reaparecen: Immol'thar y Tsu'zee en Dire Maul, Rattlegore en Scholomance, Timmy the Cruel y Ramstein the Gorger en Stratholme.
- **Stratholme**: las verjas y puertas se cierran y se abren como deben cuando Baron Rivendare entra y sale de combate; el botín de Jarien y Sothos va al grupo, no solo a quien abre el cofre.
- **Blackmaw Hold**: las criaturas Blackmaw y Legashi del exterior de la mazmorra vuelven atrás a una distancia razonable.
- **City of Dalaran**: la palanca de la Sewer Grate ya no se queda inutilizable durante mucho tiempo.
- **Excavation Site: Wetlands**: el efecto Muculet Rot se reduce.

Las notas no dicen nada del cofre del Gordok Tribute de Dire Maul, del que hablamos en el artículo sobre el [cofre del Tribute y los reinicios de jefes](/es/news/dire-maul-tribute-chest-loot-reduced-boss-resets-kromcrush). Más sobre las instancias en nuestra [guía de zonas, mazmorras y bandas](/es/guides/wow-forever-zones-dungeons-raids).

## Objetos, profesiones, PNJ y misiones {#objetos}

- **Objetos**: el Magician's Cord que se compra con Undermine Reals ya sirve para sacerdotes y brujos; Don Rodrigo's Band ya no tiene restricción de clase, pero solo puedes llevar uno entre este y Don Julio's Band; el Plated Armorfish ya no ve su armadura multiplicada por Bear Form y Dire Bear Form; los efectos de Bleed de objetos como el Barman Shanker ya no interactúan en parte con la armadura.
- **Cocina**: Pincer Bites y Skywall Souffle piden Mild Spices en lugar de Simple Flour, y al Souffle le basta un solo Small Egg.
- **Ingeniería**: SAF-T Tabs y SAF-T Copper Bomb piden Linen Cloth, no un Linen Cloak.
- **PNJ**: Blackthorne's Ward, que lanzan los Blackthorne Cultists en el Summit of Eternity, ya no se quita con disipaciones normales y ahora reduce de verdad el daño recibido; Executor Asharell ya no desaparece nada más morir; Furze ya no se puede atacar, porque da una misión a quien es Friendly con Timbermaw Hold.
- **Misiones**: en Tanaris la Model 4711-FTZ Power Source sale de las bolsas tras "Tanaris Field Sampling"; en Dustwallow Marsh ya no se puede fallar al espiar a Jaina en "The Return of the King?".

En esta tanda no están el arreglo definitivo de los lockboxes, que Blizzard llamó temporal el 23 de noviembre, ni los venenos del pícaro que se ligan al recogerlos desde el 25 de noviembre.`,
  ),
  faq: {
    en: [
      {
        q: "How much health does Stamina give in WoW Forever?",
        a: "Since the hotfixes of 1 December 2026 each point of Stamina above 20 gives 15 health, up from 10. Blizzard estimates about 25% more health for a typical levelling character and about 35% for a level 60 character in dungeon or Honor gear.",
      },
      {
        q: "Did enemies get stronger in WoW Forever on 1 December?",
        a: "Yes. Since 1 December 2026 all outdoor world enemies deal 20% more damage and enemies in dungeons of level 50 and above deal 10% more. Lower-level dungeons were not changed. Blizzard made the change to go with the increase in player health.",
      },
      {
        q: "Do food and potions heal more in WoW Forever now?",
        a: "Yes. Since 1 December 2026 bandages, food and healing potions, including rejuvenation and discolored potions, restore 25% more health, and drinks restore 25% more mana.",
      },
      {
        q: "Why did Blizzard raise player health in WoW Forever?",
        a: "Blizzard says it is part of a larger strategy for PvP balance, aimed at how quickly burst damage kills players in many PvP situations. It added that it expects to make further PvP changes, without giving a date.",
      },
    ],
    it: [
      {
        q: "Quanta vita dà la Stamina in WoW Forever?",
        a: "Dagli hotfix del 1° dicembre 2026 ogni punto di Stamina oltre i 20 dà 15 punti vita, contro i 10 di prima. Blizzard stima circa il 25% di vita in più per un personaggio tipico che sale di livello e circa il 35% per uno di livello 60 con equipaggiamento dei dungeon o dell'Honor.",
      },
      {
        q: "I nemici sono diventati più forti in WoW Forever il 1° dicembre?",
        a: "Sì. Dal 1° dicembre 2026 tutti i nemici del mondo all'aperto fanno il 20% di danni in più e quelli dei dungeon dal livello 50 in su il 10% in più. I dungeon di livello più basso non sono cambiati. Blizzard lo ha fatto per accompagnare l'aumento della vita dei personaggi.",
      },
      {
        q: "Cibo e pozioni curano di più in WoW Forever adesso?",
        a: "Sì. Dal 1° dicembre 2026 bende, cibo e pozioni curative, comprese quelle di rejuvenation e le discolored, restituiscono il 25% di vita in più, e le bevande il 25% di mana in più.",
      },
      {
        q: "Perché Blizzard ha aumentato la vita dei personaggi in WoW Forever?",
        a: "Blizzard dice che fa parte di una strategia più ampia per il bilanciamento del PvP, contro la rapidità con cui i danni a raffica uccidono in molte situazioni. Ha aggiunto che prevede altre modifiche al PvP, senza dare una data.",
      },
    ],
    es: [
      {
        q: "¿Cuánta salud da la Stamina en WoW Forever?",
        a: "Desde los hotfixes del 1 de diciembre de 2026 cada punto de Stamina por encima de 20 da 15 de salud, frente a los 10 de antes. Blizzard calcula alrededor de un 25% más de salud para un personaje típico que sube de nivel y un 35% para uno de nivel 60 con equipo de mazmorras o de honor.",
      },
      {
        q: "¿Los enemigos son más fuertes en WoW Forever desde el 1 de diciembre?",
        a: "Sí. Desde el 1 de diciembre de 2026 todos los enemigos del mundo exterior hacen un 20% más de daño y los de mazmorras de nivel 50 o más un 10% más. Las mazmorras de nivel más bajo no cambiaron. Blizzard lo hizo para acompañar la subida de salud de los personajes.",
      },
      {
        q: "¿La comida y las pociones curan más en WoW Forever ahora?",
        a: "Sí. Desde el 1 de diciembre de 2026 vendas, comida y pociones de sanación, incluidas las de rejuvenation y las discolored, restauran un 25% más de salud, y las bebidas un 25% más de maná.",
      },
      {
        q: "¿Por qué Blizzard subió la salud de los personajes en WoW Forever?",
        a: "Blizzard dice que forma parte de una estrategia más amplia para el equilibrio del JcJ, contra la rapidez con la que el daño explosivo mata en muchas situaciones. Añadió que prevé más cambios en el JcJ, sin dar fecha.",
      },
    ],
  },
};

export default item;
