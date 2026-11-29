import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Cassa del Tribute di Dire Maul North con meno oggetti Rare (28/11/2026). Fonte: le prove di Wowhead (Squishei) del
 * 28/11, cinque giri con l'esito di ognuno. NON è ufficiale: Blizzard non l'ha confermato e il thread degli hotfix
 * (topic 2403040) la mattina del 29/11 era fermo alla voce del 25/11. Le due "penalità" sono l'ipotesi di Wowhead e
 * sono scritte come tali; il minimo di un oggetto è una sua supposizione. Segnalazioni simili di giocatori su Reddit.
 */
const WH =
  "https://www.wowhead.com/forever/news/dire-maul-tribute-chest-rewards-reduced-when-resetting-bosses-in-wow-forever-383989";

const item: NewsItem = {
  slug: "dire-maul-tribute-chest-loot-reduced-boss-resets-kromcrush",
  date: "2026-11-28",
  source: "site",
  topic: "news",
  image: media.newsDireMaulTribute.src,
  imageAlt: media.newsDireMaulTribute.alt,
  guides: ["wow-forever-zones-dungeons-raids"],
  title: n(
    "WoW Forever Dire Maul Tribute chest drops fewer Rare items after boss resets, Wowhead tests show",
    "Tribute di Dire Maul in WoW Forever: meno oggetti Rare nella cassa se si resettano i boss, secondo Wowhead",
    "Tribute de Dire Maul en WoW Forever: menos objetos Rare en el cofre si reinicias a los jefes, según Wowhead",
  ),
  metaTitle: n(
    "WoW Forever: Dire Maul Tribute chest loot cut on resets",
    "WoW Forever: Tribute di Dire Maul, meno bottino coi reset",
    "WoW Forever: Tribute de Dire Maul, menos botín al reiniciar",
  ),
  summary: n(
    "In WoW Forever the Gordok Tribute chest at the end of a Dire Maul North Tribute run no longer always holds the same loot: according to tests Wowhead published on 28 November 2026, it contains from 1 to 3 Rare items. In its five runs the chest lost one Rare item when a boss was reset and another when Captain Kromcrush was left at his post; the only runs with 3 items were those where the Captain was sent away, with the Gordok Ogre Suit or by talking to him after King Gordok died. Blizzard has not confirmed the change and it is not in the hotfix notes.",
    "In WoW Forever la cassa Gordok Tribute alla fine di un Tribute di Dire Maul North non dà più sempre lo stesso bottino: secondo le prove pubblicate da Wowhead il 28 novembre 2026 contiene da 1 a 3 oggetti Rare. Nei suoi cinque giri la cassa ha perso un oggetto Rare quando un boss è stato resettato e un altro quando Captain Kromcrush è rimasto al suo posto; gli unici giri con 3 oggetti sono quelli in cui il Captain è stato mandato via, con il Gordok Ogre Suit oppure parlandogli dopo la morte di King Gordok. Blizzard non ha confermato il cambio e nelle note degli hotfix non c'è.",
    "En WoW Forever el cofre Gordok Tribute al final de un Tribute de Dire Maul North ya no da siempre el mismo botín: según las pruebas que Wowhead publicó el 28 de noviembre de 2026, contiene de 1 a 3 objetos Rare. En sus cinco recorridos el cofre perdió un objeto Rare cuando se reinició a un jefe y otro cuando Captain Kromcrush se quedó en su puesto; los únicos recorridos con 3 objetos fueron aquellos en los que se echó al Captain, con el Gordok Ogre Suit o hablando con él tras la muerte de King Gordok. Blizzard no ha confirmado el cambio y no figura en las notas de hotfixes.",
  ),
  description: n(
    "Wowhead tests, 28 November: the Dire Maul Tribute chest in WoW Forever holds 1 to 3 Rare items, fewer after boss resets. Not confirmed by Blizzard.",
    "Prove di Wowhead del 28 novembre: la cassa del Tribute di Dire Maul in WoW Forever dà da 1 a 3 oggetti Rare, meno con i reset. Blizzard non conferma.",
    "Pruebas de Wowhead del 28 de noviembre: el cofre del Tribute de Dire Maul en WoW Forever da de 1 a 3 objetos Rare, menos con reinicios. Sin confirmar.",
  ),
  highlights: {
    en: [
      { label: "Chest", text: "Gordok Tribute holds 1 to 3 Rare items, per Wowhead's tests of 28 November", anchor: "what-changed" },
      { label: "Resets", text: "resetting a Guard, the Captain or the King appears to cost one Rare item", anchor: "penalties" },
      { label: "Kromcrush", text: "leaving the Captain at his post appears to cost another", anchor: "penalties" },
      { label: "Full loot", text: "Gordok Ogre Suit, or talk to the Captain after King Gordok dies", anchor: "full-chest" },
      { label: "Trap", text: "freezing Guard Slip'kik or not made no difference in the tests", anchor: "tests" },
      { label: "Blizzard", text: "no confirmation and nothing in the hotfix notes", anchor: "not-official" },
    ],
    it: [
      { label: "Cassa", text: "Gordok Tribute dà da 1 a 3 oggetti Rare, secondo le prove di Wowhead del 28 novembre", anchor: "cosa-cambia" },
      { label: "Reset", text: "resettare una Guard, il Captain o il King sembra costare un oggetto Rare", anchor: "penalita" },
      { label: "Kromcrush", text: "lasciare il Captain al suo posto sembra costarne un altro", anchor: "penalita" },
      { label: "Bottino pieno", text: "Gordok Ogre Suit, oppure parlare al Captain dopo la morte di King Gordok", anchor: "cassa-piena" },
      { label: "Trappola", text: "bloccare o no Guard Slip'kik non ha cambiato niente nelle prove", anchor: "prove" },
      { label: "Blizzard", text: "nessuna conferma e niente nelle note degli hotfix", anchor: "non-ufficiale" },
    ],
    es: [
      { label: "Cofre", text: "Gordok Tribute da de 1 a 3 objetos Rare, según las pruebas de Wowhead del 28 de noviembre", anchor: "que-cambia" },
      { label: "Reinicios", text: "reiniciar a un Guard, al Captain o al King parece costar un objeto Rare", anchor: "penalizaciones" },
      { label: "Kromcrush", text: "dejar al Captain en su puesto parece costar otro", anchor: "penalizaciones" },
      { label: "Botín completo", text: "Gordok Ogre Suit, o hablar con el Captain tras la muerte de King Gordok", anchor: "cofre-lleno" },
      { label: "Trampa", text: "inmovilizar o no a Guard Slip'kik no cambió nada en las pruebas", anchor: "pruebas" },
      { label: "Blizzard", text: "sin confirmación y nada en las notas de hotfixes", anchor: "no-oficial" },
    ],
  },
  body: n(
    `On 28 November 2026 Wowhead published the results of its own tests on the Dire Maul Tribute run in WoW Forever: the chest at the end no longer holds a fixed amount of loot. This article reports what those tests found and keeps it apart from what Blizzard has said, which so far is nothing. Boss, item and place names stay in English, as in the game.

## What changed in the Tribute chest {#what-changed}

A Tribute run in Dire Maul North means killing only the last boss, King Gordok, while five earlier bosses are still alive: Guard Mol'dar, Guard Fengus, Guard Slip'kik, Captain Kromcrush and Cho'Rush the Observer. Whoever does it becomes King of the Gordok, the ogres turn friendly and a special chest appears, the **Gordok Tribute**.

[According to Wowhead](${WH}), in WoW Forever that chest can hold **up to 3 Rare (blue) items**, and the number goes down depending on how the run went. In its tests the chest held 3, 2 or 1.

## The two penalties Wowhead believes it found {#penalties}

Wowhead presents these as its reading of the evidence, not as rules stated by Blizzard. Each one seems to remove one Rare item from the chest:

1. **Resetting a boss.** A Guard, the Captain or the King leaving combat and resetting, for example when the player who pulled it dies or drops combat so that the run can go on.
2. **Leaving Captain Kromcrush at his post.** Walking past him without sending him away.

Wowhead thinks the chest cannot go below 1 Rare item, but calls that a possibility, not a result.

## How to keep the full chest {#full-chest}

From the same tests, a few practical points:

- **Gordok Ogre Suit.** Talking to Captain Kromcrush while wearing it sends him away from the corridor, and that run gave 3 Rare items.
- **Talk to him afterwards.** If you slip past the Captain with stealth or an invisibility potion, he turns friendly once King Gordok is dead. Wowhead talked to him at that point, before the chest was summoned, and also got 3 Rare items. It says it is not clear whether Blizzard intends this to work.
- **Do not reset Kromcrush to get past.** Having someone pull him and reset him was a common way through; in the tests it cost loot.
- **Careful with the Guards.** A pull by mistake that ends in a reset would count as a penalty too, on this reading.

## The five runs, one by one {#tests}

| Guard Slip'kik trapped | How the Captain was passed | Captain at the end | Rare items |
| --- | --- | --- | --- |
| No | Reset | Still at his post | 1 |
| No | Stealth | Still at his post | 2 |
| Yes | Stealth | Still at his post | 2 |
| Yes | Gordok Ogre Suit | Sent away | 3 |
| Yes | Stealth | Sent away after the King died | 3 |

The trap on Guard Slip'kik did not change the count: with or without it, the result was the same.

## Why this is not official {#not-official}

Three limits to keep in mind:

- **Blizzard has not confirmed it.** The change is in no hotfix note. When we checked on the morning of 29 November, Blizzard's hotfix thread still ended with the entry of 25 November, covered in our article on the [hotfixes of 25 November](/en/news/hotfixes-november-25-balance-druid-alterac-valley-riding).
- **Five runs are few.** They are enough to see a pattern, not to rule out other conditions or some randomness in the chest. Wowhead itself asks players for more data.
- **We have not tested it in game ourselves.** Players on Reddit have reported smaller Tribute chests too, which is consistent with Wowhead's result but does not prove the exact rules.

Blizzard did touch Tribute runs officially a few days earlier, on the side of the buffs: that is in the [hotfixes of 23 November](/en/news/hotfixes-november-23-world-buffs-mortal-strike-uldaman). Dire Maul North is also a well-known solo run for Hunters, and the change comes after weeks of interventions on gold sources, from the [dungeon reset cap](/en/news/hotfixes-november-20-dungeon-resets-5-per-hour-stormshroud) to Uldaman. Whether this one is aimed at gold farming is something players assume and Blizzard has not said.

We will update this article if Blizzard documents the change. More on Dire Maul and the other instances in our [guide to zones, dungeons and raids](/en/guides/wow-forever-zones-dungeons-raids).`,
    `Il 28 novembre 2026 Wowhead ha pubblicato i risultati delle sue prove sul Tribute di Dire Maul in WoW Forever: la cassa finale non dà più una quantità fissa di bottino. Questo articolo riporta che cosa hanno trovato quelle prove e lo tiene separato da ciò che ha detto Blizzard, che finora non ha detto niente. I nomi di boss, oggetti e luoghi restano in inglese, come nel gioco.

## Cosa cambia nella cassa del Tribute {#cosa-cambia}

Un Tribute a Dire Maul North vuol dire uccidere solo l'ultimo boss, King Gordok, mentre cinque boss precedenti sono ancora vivi: Guard Mol'dar, Guard Fengus, Guard Slip'kik, Captain Kromcrush e Cho'Rush the Observer. Chi ci riesce diventa King of the Gordok, gli ogre diventano amichevoli e compare una cassa speciale, la **Gordok Tribute**.

[Secondo Wowhead](${WH}), in WoW Forever quella cassa può contenere **fino a 3 oggetti Rare (blu)**, e il numero scende in base a come è andato il giro. Nelle sue prove la cassa ne conteneva 3, 2 oppure 1.

## Le due penalità che Wowhead ritiene di aver trovato {#penalita}

Wowhead le presenta come la sua lettura dei dati, non come regole dichiarate da Blizzard. Ognuna sembra togliere un oggetto Rare dalla cassa:

1. **Resettare un boss.** Una Guard, il Captain o il King che esce dal combattimento e si resetta, per esempio quando chi l'ha attirato muore o esce dal combattimento per far proseguire il giro.
2. **Lasciare Captain Kromcrush al suo posto.** Passargli accanto senza mandarlo via.

Wowhead pensa che la cassa non scenda sotto 1 oggetto Rare, ma la indica come una possibilità, non come un risultato.

## Come tenere la cassa piena {#cassa-piena}

Dalle stesse prove, qualche indicazione pratica:

- **Gordok Ogre Suit.** Parlare a Captain Kromcrush indossandolo lo fa andare via dal corridoio, e quel giro ha dato 3 oggetti Rare.
- **Parlargli dopo.** Se superate il Captain in furtività o con una pozione di invisibilità, lui diventa amichevole appena muore King Gordok. Wowhead gli ha parlato in quel momento, prima di far comparire la cassa, e ha ottenuto comunque 3 oggetti Rare. Dice che non è chiaro se Blizzard voglia che funzioni così.
- **Non resettate Kromcrush per passare.** Farlo attirare e resettare da un compagno era un modo comune di superarlo; nelle prove è costato bottino.
- **Attenzione alle Guard.** Anche un pull per sbaglio che finisce in un reset conterebbe come penalità, secondo questa lettura.

## I cinque giri, uno per uno {#prove}

| Guard Slip'kik in trappola | Come è stato superato il Captain | Captain alla fine | Oggetti Rare |
| --- | --- | --- | --- |
| No | Reset | Ancora al suo posto | 1 |
| No | Furtività | Ancora al suo posto | 2 |
| Sì | Furtività | Ancora al suo posto | 2 |
| Sì | Gordok Ogre Suit | Mandato via | 3 |
| Sì | Furtività | Mandato via dopo la morte del King | 3 |

La trappola su Guard Slip'kik non ha cambiato il conto: con o senza, il risultato è stato lo stesso.

## Perché non è ufficiale {#non-ufficiale}

Tre limiti da tenere presenti:

- **Blizzard non l'ha confermato.** Il cambio non è in nessuna nota degli hotfix. Quando abbiamo controllato, la mattina del 29 novembre, il thread degli hotfix di Blizzard finiva ancora con la voce del 25 novembre, che trovate nel nostro articolo sugli [hotfix del 25 novembre](/it/news/hotfixes-november-25-balance-druid-alterac-valley-riding).
- **Cinque giri sono pochi.** Bastano per vedere uno schema, non per escludere altre condizioni o una parte di casualità nella cassa. Wowhead stesso chiede altri dati ai giocatori.
- **Non l'abbiamo provato noi in gioco.** Anche alcuni giocatori su Reddit hanno segnalato casse del Tribute più povere: è coerente con il risultato di Wowhead, ma non dimostra le regole esatte.

Sul Tribute Blizzard era intervenuta in modo ufficiale pochi giorni prima, dalla parte dei buff: è negli [hotfix del 23 novembre](/it/news/hotfixes-november-23-world-buffs-mortal-strike-uldaman). Dire Maul North è anche un giro in solitaria molto noto fra i Cacciatori, e il cambio arriva dopo settimane di interventi sulle fonti di oro, dal [limite ai reset dei dungeon](/it/news/hotfixes-november-20-dungeon-resets-5-per-hour-stormshroud) a Uldaman. Che anche questo miri al farming dell'oro lo pensano i giocatori: Blizzard non l'ha detto.

Aggiorneremo questo articolo se Blizzard documenta il cambio. Altro su Dire Maul e le altre istanze nella nostra [guida a zone, dungeon e incursioni](/it/guides/wow-forever-zones-dungeons-raids).`,
    `El 28 de noviembre de 2026 Wowhead publicó los resultados de sus propias pruebas sobre el Tribute de Dire Maul en WoW Forever: el cofre final ya no da una cantidad fija de botín. Este artículo recoge lo que encontraron esas pruebas y lo separa de lo que ha dicho Blizzard, que por ahora no ha dicho nada. Los nombres de jefes, objetos y lugares siguen en inglés, como en el juego.

## Qué cambia en el cofre del Tribute {#que-cambia}

Un Tribute en Dire Maul North consiste en matar solo al último jefe, King Gordok, mientras cinco jefes anteriores siguen vivos: Guard Mol'dar, Guard Fengus, Guard Slip'kik, Captain Kromcrush y Cho'Rush the Observer. Quien lo consigue se convierte en King of the Gordok, los ogros pasan a ser amistosos y aparece un cofre especial, el **Gordok Tribute**.

[Según Wowhead](${WH}), en WoW Forever ese cofre puede contener **hasta 3 objetos Rare (azules)**, y el número baja según cómo haya ido el recorrido. En sus pruebas el cofre tenía 3, 2 o 1.

## Las dos penalizaciones que Wowhead cree haber encontrado {#penalizaciones}

Wowhead las presenta como su lectura de los datos, no como reglas declaradas por Blizzard. Cada una parece quitar un objeto Rare del cofre:

1. **Reiniciar a un jefe.** Un Guard, el Captain o el King que sale del combate y se reinicia, por ejemplo cuando quien lo atrajo muere o sale del combate para que el recorrido pueda seguir.
2. **Dejar a Captain Kromcrush en su puesto.** Pasar a su lado sin echarlo.

Wowhead cree que el cofre no baja de 1 objeto Rare, pero lo señala como una posibilidad, no como un resultado.

## Cómo conservar el cofre completo {#cofre-lleno}

De las mismas pruebas salen algunas indicaciones prácticas:

- **Gordok Ogre Suit.** Hablar con Captain Kromcrush con el traje puesto hace que se vaya del pasillo, y ese recorrido dio 3 objetos Rare.
- **Hablar con él después.** Si pasas al Captain con sigilo o con una poción de invisibilidad, se vuelve amistoso en cuanto muere King Gordok. Wowhead habló con él en ese momento, antes de invocar el cofre, y obtuvo igualmente 3 objetos Rare. Dice que no está claro si Blizzard quiere que funcione así.
- **No reinicies a Kromcrush para pasar.** Que un compañero lo atrajera y lo reiniciara era una forma habitual de superarlo; en las pruebas costó botín.
- **Cuidado con los Guards.** Un pull por error que acabe en reinicio también contaría como penalización, según esta lectura.

## Los cinco recorridos, uno por uno {#pruebas}

| Guard Slip'kik en la trampa | Cómo se pasó al Captain | Captain al final | Objetos Rare |
| --- | --- | --- | --- |
| No | Reinicio | Sigue en su puesto | 1 |
| No | Sigilo | Sigue en su puesto | 2 |
| Sí | Sigilo | Sigue en su puesto | 2 |
| Sí | Gordok Ogre Suit | Echado | 3 |
| Sí | Sigilo | Echado tras la muerte del King | 3 |

La trampa sobre Guard Slip'kik no cambió la cuenta: con ella o sin ella, el resultado fue el mismo.

## Por qué no es oficial {#no-oficial}

Tres límites a tener en cuenta:

- **Blizzard no lo ha confirmado.** El cambio no está en ninguna nota de hotfixes. Cuando lo revisamos, la mañana del 29 de noviembre, el hilo de hotfixes de Blizzard seguía terminando en la entrada del 25 de noviembre, que tienes en nuestro artículo sobre los [hotfixes del 25 de noviembre](/es/news/hotfixes-november-25-balance-druid-alterac-valley-riding).
- **Cinco recorridos son pocos.** Bastan para ver un patrón, no para descartar otras condiciones o cierta aleatoriedad en el cofre. El propio Wowhead pide más datos a los jugadores.
- **No lo hemos probado nosotros en el juego.** También algunos jugadores en Reddit han contado que el cofre del Tribute les dio menos: encaja con el resultado de Wowhead, pero no demuestra las reglas exactas.

Blizzard había tocado el Tribute de forma oficial unos días antes, por el lado de los buffs: está en los [hotfixes del 23 de noviembre](/es/news/hotfixes-november-23-world-buffs-mortal-strike-uldaman). Dire Maul North es además un recorrido en solitario muy conocido entre los cazadores, y el cambio llega tras semanas de intervenciones sobre las fuentes de oro, del [límite de reinicios de mazmorra](/es/news/hotfixes-november-20-dungeon-resets-5-per-hour-stormshroud) a Uldaman. Que este también apunte al farmeo de oro es lo que piensan los jugadores: Blizzard no lo ha dicho.

Actualizaremos este artículo si Blizzard documenta el cambio. Más sobre Dire Maul y las demás instancias en nuestra [guía de zonas, mazmorras y bandas](/es/guides/wow-forever-zones-dungeons-raids).`,
  ),
  faq: {
    en: [
      {
        q: "How many items does the Dire Maul Tribute chest drop in WoW Forever?",
        a: "According to tests Wowhead published on 28 November 2026, the Gordok Tribute chest holds from 1 to 3 Rare items. The full 3 came only in runs with no boss reset and with Captain Kromcrush sent away from his post. Blizzard has not confirmed these numbers.",
      },
      {
        q: "Did Blizzard nerf Dire Maul Tribute runs in WoW Forever?",
        a: "Not officially. As of 29 November 2026 no hotfix note mentions the Tribute chest. Wowhead's tests of 28 November found fewer Rare items after boss resets and when Captain Kromcrush stays at his post, and players on Reddit reported smaller chests too.",
      },
      {
        q: "How do you get full loot from a Dire Maul Tribute run in WoW Forever?",
        a: "In Wowhead's tests of 28 November 2026, the chest held 3 Rare items when no boss was reset and Captain Kromcrush was sent away, either with the Gordok Ogre Suit or by talking to him after King Gordok died and before summoning the chest.",
      },
      {
        q: "Does trapping Guard Slip'kik affect the Tribute chest in WoW Forever?",
        a: "No, according to Wowhead's tests of 28 November 2026: runs with and without the trap on Guard Slip'kik gave the same number of Rare items when everything else was equal.",
      },
    ],
    it: [
      {
        q: "Quanti oggetti dà la cassa del Tribute di Dire Maul in WoW Forever?",
        a: "Secondo le prove pubblicate da Wowhead il 28 novembre 2026, la cassa Gordok Tribute contiene da 1 a 3 oggetti Rare. I 3 pieni sono usciti solo nei giri senza reset dei boss e con Captain Kromcrush mandato via dal suo posto. Blizzard non ha confermato questi numeri.",
      },
      {
        q: "Blizzard ha nerfato il Tribute di Dire Maul in WoW Forever?",
        a: "Non in modo ufficiale. Al 29 novembre 2026 nessuna nota degli hotfix parla della cassa del Tribute. Le prove di Wowhead del 28 novembre hanno trovato meno oggetti Rare dopo i reset dei boss e quando Captain Kromcrush resta al suo posto, e anche alcuni giocatori su Reddit hanno segnalato casse più povere.",
      },
      {
        q: "Come si ottiene tutto il bottino da un Tribute di Dire Maul in WoW Forever?",
        a: "Nelle prove di Wowhead del 28 novembre 2026 la cassa conteneva 3 oggetti Rare quando nessun boss veniva resettato e Captain Kromcrush veniva mandato via, con il Gordok Ogre Suit oppure parlandogli dopo la morte di King Gordok e prima di far comparire la cassa.",
      },
      {
        q: "La trappola su Guard Slip'kik cambia la cassa del Tribute in WoW Forever?",
        a: "No, secondo le prove di Wowhead del 28 novembre 2026: i giri con e senza la trappola su Guard Slip'kik hanno dato lo stesso numero di oggetti Rare a parità del resto.",
      },
    ],
    es: [
      {
        q: "¿Cuántos objetos da el cofre del Tribute de Dire Maul en WoW Forever?",
        a: "Según las pruebas que Wowhead publicó el 28 de noviembre de 2026, el cofre Gordok Tribute contiene de 1 a 3 objetos Rare. Los 3 salieron solo en recorridos sin reinicios de jefes y con Captain Kromcrush fuera de su puesto. Blizzard no ha confirmado estas cifras.",
      },
      {
        q: "¿Ha nerfeado Blizzard el Tribute de Dire Maul en WoW Forever?",
        a: "No de forma oficial. A 29 de noviembre de 2026 ninguna nota de hotfixes menciona el cofre del Tribute. Las pruebas de Wowhead del 28 de noviembre encontraron menos objetos Rare tras reiniciar jefes y cuando Captain Kromcrush sigue en su puesto, y algunos jugadores en Reddit también han contado que el cofre les dio menos.",
      },
      {
        q: "¿Cómo se consigue todo el botín de un Tribute de Dire Maul en WoW Forever?",
        a: "En las pruebas de Wowhead del 28 de noviembre de 2026 el cofre tenía 3 objetos Rare cuando no se reiniciaba a ningún jefe y se echaba a Captain Kromcrush, con el Gordok Ogre Suit o hablando con él tras la muerte de King Gordok y antes de invocar el cofre.",
      },
      {
        q: "¿Influye la trampa sobre Guard Slip'kik en el cofre del Tribute de WoW Forever?",
        a: "No, según las pruebas de Wowhead del 28 de noviembre de 2026: los recorridos con y sin la trampa sobre Guard Slip'kik dieron el mismo número de objetos Rare con todo lo demás igual.",
      },
    ],
  },
};

export default item;
