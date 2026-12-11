import type { GuideEntry } from "../guides";

/**
 * Guida all'incursione Hyjal Summit (11/12/2026). Fonti lette il 10 e l'11/12:
 * - ufficiali: articolo Blizzard 24320506 e post di Kaivax del 10/12 sui ritocchi (topic US 2446356);
 * - strategie: il video completo di Shindigg, la cui gilda ha finito l'incursione (prima dei ritocchi del 10/12);
 *   confronto con Ctrl Alt Flex (capitoli del video).
 * Le strategie non sono state provate da noi: il testo lo dice. Il nome proprio del Wild King (Blackthorne) è nel
 * racconto ufficiale The Road to Eternity.
 */
const RAIDS = "https://news.blizzard.com/en-us/article/24320506/world-of-warcraft-forever-raids-now-live";
const NERFS = "https://us.forums.blizzard.com/en/wow/t/wow-forever-raid-adjustments-december-10/2446356";
const SHIN = "https://www.youtube.com/watch?v=itCVJvogAM0";
const FLEX = "https://www.youtube.com/watch?v=4BrHsKipUDY";
const NERF_SLUG = "raid-nerfs-barrow-deeps-hyjal-summit-hotfixes-december-10";
const LIVE_SLUG = "raids-live-hyjal-summit-world-first-vexillum-watchers-reputation";
const STORY_SLUG = "road-to-eternity-short-story-blackthorne-wild-king-hyjal";

export const guide: GuideEntry = {
  slug: "wow-forever-hyjal-summit-raid-guide",
  category: "world",
  published: "2026-12-11",
  updated: "2026-12-11",
  cover: { word: "Hyjal Summit", tone: "gold" },
  sources: [
    { label: "World of Warcraft: Forever Raids Now Live! (Blizzard News, 9 December 2026)", url: RAIDS },
    { label: "WoW Forever Raid Adjustments, December 10 (Blizzard forums)", url: NERFS },
    { label: "Hyjal Summit, every boss explained (Shindigg, YouTube)", url: SHIN },
    { label: "Hyjal Summit guide (Ctrl Alt Flex, YouTube)", url: FLEX },
  ],
  text: {
    en: {
      title: "Hyjal Summit raid guide for WoW Forever: route and tactics for all 13 bosses of the 20-player raid",
      metaTitle: "Hyjal Summit Raid Guide: WoW Forever Boss Tactics",
      excerpt:
        "Hyjal Summit guide for WoW Forever: the route through the three wings and what to do on all 13 bosses of the 20-player raid, up to the Wild King.",
      imageAlt: "World of Warcraft: Forever screenshot of the Hyjal Summit raid: a ruined elven tower and a stone arch at sunset",
      highlights: [
        { label: "Route", text: "two bosses at the start, three wings in any order, three at the end", anchor: "route" },
        { label: "Lake wing", text: "Gharalis needs three pearls to appear, then comes Kathris", anchor: "lake-wing" },
        { label: "Snow wing", text: "Anara Chillwind, Elder Minderel, Tracker Stillwind", anchor: "snow-wing" },
        { label: "Decay wing", text: "Ancient of Decay, Time-Lost Battalion, Sylvestris Dusksong", anchor: "decay-wing" },
        { label: "Final bosses", text: "Council of Thorns, Nythus, The Wild King", anchor: "final" },
      ],
      body: `**Hyjal Summit** is the 20-player raid of World of Warcraft: Forever: **13 bosses, level 60, no attunement**, near Nordrassil on Mount Hyjal, open since 9 December 2026. You start with **Bandalar** and **Old Gloomlurker**, then clear **three wings** in the order you like, then face the **Council of Thorns**, **Nythus the Dreambound** and **the Wild King**.

How to read this guide: the facts about the raid and the 10 December changes come from [Blizzard](${RAIDS}). The tactics come mostly from the [walkthrough by Shindigg](${SHIN}), whose guild finished the raid before the changes, with the [video by Ctrl Alt Flex](${FLEX}) for comparison. We have not tested them. Many bosses are now easier: the list is in our [article on the raid changes](/en/news/${NERF_SLUG}).

## Route and what to bring {#route}

| Part | Bosses |
|---|---|
| Start | Bandalar, Old Gloomlurker |
| Lake wing | Gharalis the Abyssal, Kathris the Haunted |
| Snow wing | Anara Chillwind, Elder Minderel, Tracker Stillwind |
| Decay wing | Ancient of Decay, Time-Lost Battalion, Sylvestris Dusksong |
| End | Council of Thorns, Nythus the Dreambound, The Wild King |

Bring at least **three tanks** (Shindigg's guild used four on the Council), dispels for magic and curses, a Hunter with Tranquilizing Shot, fear protection, and **nature resistance potions**. Reset: Wednesday 05:00 CET in Europe, Tuesday 07:00 PST in North America.

## Bandalar and Old Gloomlurker {#start}

**Bandalar**: bring the treants to the tanks and kill them with area damage; dispel the roots; the three players with **Heaven's Wrath** leave the group.

**Old Gloomlurker**: you cannot see far, so split into two groups with healers in each. Tank the Mist-Forgotten Horrors **away from the boss**: near him their fog heals him.

## Lake wing: Gharalis and Kathris {#lake-wing}

**Gharalis the Abyssal**, the crocodile, has to be summoned: take **three pearls** from under the water and bring them to their stands within about a minute. Hunter pets can distract the fish. In the fight, drag him in a circle away from the acid, and wash **Reeking Miasma** off in the water. At the end the ghost appears: bring her to 40% or the crocodile comes back.

**Kathris the Haunted**: always **interrupt Shriek**. Shadow Bolt on the tank is the sign to swap. During Soul Tether stay at maximum range, because she fears those nearby. **Soul Rip** creates copies that walk to her, more each time: stun and kill them. The boss should die before the third wave.

## Snow wing: Anara, Minderel, Stillwind {#snow-wing}

**Anara Chillwind**: whoever has **Lunar Mark** goes to the edge to be dispelled. The whole raid moves together, counter-clockwise, out of Starfall. **Umbral Mark** pulls players in: do not touch the void at the centre.

**Elder Minderel**: **heal the bear Ala'ro** to full to remove the shield. Keep the two huntresses apart; stun and kill the Druid of the Claw; ranged players kill the archers on the ice. Swap tanks on Faerie Fire.

**Tracker Stillwind**: stay **close** to the boss to avoid the multi-shot. When Howling Wind blows, run against it: falling means death. Traps stay on the ground.

## Decay wing: Ancient, Battalion, Sylvestris {#decay-wing}

**Ancient of Decay**: clear the enemies on the left first. Dispel **Mycosis** away from the raid, because it leaves mushrooms; move all together for Putrefaction and do not waste space.

**Time-Lost Battalion**: three enemies in turn, a demon hunter, the giant Basaltus and a dragon. The next one arrives at about 45% of the previous, which stops at 35%; then a second round to zero. Spread out for Metamorphosis, do not stand in front of Basaltus, take the dragon's bomb away from the group.

**Sylvestris Dusksong**: she and her gryphon Stormwraith share health. **While the gryphon is on the ground, hit the gryphon**: she takes 99% less damage. Remove her curse, then hit both.

## Council of Thorns, Nythus and the Wild King {#final}

**Council of Thorns**: four druids with one health pool. Pull them apart and fight for control, not speed: interrupt **Tranquility**, use Tranquilizing Shot on the cat, stay 40 yards away from Hurricane, keep treants busy.

**Nythus the Dreambound**: talk to him to begin. Swap tanks every **two stacks of breath**, spread for the emerald lightning, stun the Crushing Brambles. At full energy Unstable Dream gives free mana and heavy damage; then he is **stunned for 10 seconds and takes double damage**: save cooldowns for that. Shindigg's guild used six healers.

**The Wild King**, the Blackthorne of the [official short story](/en/news/${STORY_SLUG}), has three phases:

1. **Beasts**: raven (fear and a bleed, swap tanks), rhino (melee out of the charge), spider (group up and kill). Dreamfall hits everyone: nature resistance.
2. **At 60%, Convoke the Spirits**: wisps chase players. **Kill them before they touch anyone**, or the raid dies.
3. **At 45%, Wild Form**: fears, green puddles and chain lightning on the tank. Stay apart and finish him.

The [first guild to do it](/en/news/${LIVE_SLUG}) was Vexillum. The quest "The Wild King Must Die" gives no rewards for now: Blizzard knows and will grant them later.

The other raids: [Barrow Deeps guide](/en/guides/wow-forever-barrow-deeps-raid-guide) and [Onyxia's Lair guide](/en/guides/wow-forever-onyxia-lair-guide).`,
      faq: [
        { q: "How many bosses are there in Hyjal Summit?", a: "Thirteen. Hyjal Summit is the 20-player raid of WoW Forever: two bosses at the start, eight in three wings and three at the end, the last being the Wild King." },
        { q: "Is there an attunement for Hyjal Summit?", a: "No. Any level 60 character can enter. Of the first three raids only Onyxia's Lair asks for an item, the Drakefire Amulet." },
        { q: "How do you summon Gharalis in Hyjal Summit?", a: "By bringing three pearls from under the water to their stands within about a minute, according to players who have killed him. The water is full of dangerous fish: Hunter pets can distract them." },
        { q: "How hard is Hyjal Summit after the changes of 10 December?", a: "Easier than on day one: enemies deal 25% less melee damage, and Bandalar, Ancient of Decay and Anara Chillwind have 20% less health. Blizzard wants the last bosses to stay hard." },
      ],
    },
    it: {
      title: "Guida a Hyjal Summit in WoW Forever: percorso e tattiche dei 13 boss dell'incursione da 20",
      metaTitle: "Guida Hyjal Summit WoW Forever: i 13 boss",
      excerpt:
        "Guida a Hyjal Summit di WoW Forever: il percorso tra le tre ali e cosa fare contro i 13 boss dell'incursione da 20 giocatori, fino al Wild King.",
      imageAlt: "Screenshot di World of Warcraft: Forever dell'incursione Hyjal Summit: una torre elfica in rovina e un arco di pietra al tramonto",
      highlights: [
        { label: "Percorso", text: "due boss all'inizio, tre ali in ordine libero, tre boss alla fine", anchor: "percorso" },
        { label: "Ala del lago", text: "Gharalis si evoca con tre perle, poi arriva Kathris", anchor: "ala-lago" },
        { label: "Ala della neve", text: "Anara Chillwind, Elder Minderel, Tracker Stillwind", anchor: "ala-neve" },
        { label: "Ala della putrefazione", text: "Ancient of Decay, Time-Lost Battalion, Sylvestris Dusksong", anchor: "ala-putrefazione" },
        { label: "Boss finali", text: "Council of Thorns, Nythus, The Wild King", anchor: "finale" },
      ],
      body: `**Hyjal Summit** è l'incursione da 20 giocatori di World of Warcraft: Forever: **13 boss, livello 60, nessuna chiave per entrare**, vicino a Nordrassil sul Mount Hyjal, aperta dal 9 dicembre 2026. Si comincia con **Bandalar** e **Old Gloomlurker**, poi **tre ali** nell'ordine che si vuole, infine **Council of Thorns**, **Nythus the Dreambound** e **The Wild King**.

Come leggere la guida: i dati sull'incursione e le modifiche del 10 dicembre vengono da [Blizzard](${RAIDS}). Le tattiche vengono soprattutto dal [video di Shindigg](${SHIN}), la cui gilda ha finito l'incursione prima delle modifiche, confrontato con [quello di Ctrl Alt Flex](${FLEX}). Noi non le abbiamo provate. Molti boss adesso sono più facili: l'elenco è nella [news sulle modifiche](/it/news/${NERF_SLUG}). I nomi restano in inglese, come nel gioco.

## Percorso e cosa portare {#percorso}

| Parte | Boss |
|---|---|
| Inizio | Bandalar, Old Gloomlurker |
| Ala del lago | Gharalis the Abyssal, Kathris the Haunted |
| Ala della neve | Anara Chillwind, Elder Minderel, Tracker Stillwind |
| Ala della putrefazione | Ancient of Decay, Time-Lost Battalion, Sylvestris Dusksong |
| Fine | Council of Thorns, Nythus the Dreambound, The Wild King |

Servono almeno **tre tank** (la gilda di Shindigg ne ha usati quattro contro il Council), chi toglie magie e maledizioni, un Cacciatore con Tranquilizing Shot, protezioni dalla paura e **pozioni di resistenza alla natura**. Reset: mercoledì alle 05:00 in Europa, martedì alle 07:00 PST in Nord America.

## Bandalar e Old Gloomlurker {#inizio}

**Bandalar**: portate i treant dai tank e uccideteli con i danni ad area; togliete le radici; i tre giocatori con **Heaven's Wrath** si allontanano dal gruppo.

**Old Gloomlurker**: si vede poco, quindi dividetevi in due gruppi con i curatori in entrambi. I Mist-Forgotten Horrors vanno tenuti **lontani dal boss**: vicino a lui la loro nebbia lo cura.

## Ala del lago: Gharalis e Kathris {#ala-lago}

**Gharalis the Abyssal**, il coccodrillo, va evocato: si prendono **tre perle** sott'acqua e si portano sui piedistalli in circa un minuto. I famigli dei Cacciatori possono distrarre i pesci. Nello scontro trascinatelo in cerchio lontano dall'acido, e lavate via **Reeking Miasma** nell'acqua. Alla fine appare il fantasma: portatela al 40% o il coccodrillo torna in vita.

**Kathris the Haunted**: **interrompete sempre Shriek**. Shadow Bolt sul tank è il segnale del cambio. Durante Soul Tether state alla distanza massima, perché spaventa chi è vicino. **Soul Rip** crea copie che camminano verso di lei, ogni volta di più: si stordiscono e si uccidono. Il boss deve morire prima della terza ondata.

## Ala della neve: Anara, Minderel, Stillwind {#ala-neve}

**Anara Chillwind**: chi ha **Lunar Mark** va al bordo per farselo togliere. Tutti si muovono insieme, in senso antiorario, fuori da Starfall. **Umbral Mark** attira i giocatori: non toccate il vuoto al centro.

**Elder Minderel**: **curate l'orso Ala'ro** al massimo per togliere lo scudo. Tenete separate le due cacciatrici; stordite e uccidete il Druid of the Claw; chi attacca da lontano uccide gli arcieri sul ghiaccio. Cambio di tank con Faerie Fire.

**Tracker Stillwind**: state **vicini** al boss per evitare il colpo multiplo. Quando soffia Howling Wind correte controvento: chi cade muore. Le trappole restano a terra.

## Ala della putrefazione: Ancient, Battalion, Sylvestris {#ala-putrefazione}

**Ancient of Decay**: uccidete prima i nemici a sinistra. **Mycosis** si toglie lontano dal gruppo, perché lascia funghi; muovetevi tutti insieme per Putrefaction e non sprecate spazio.

**Time-Lost Battalion**: tre nemici a turno, un cacciatore di demoni, il gigante Basaltus e un drago. Il successivo arriva verso il 45% del precedente, che si ferma al 35%; poi un secondo giro fino a zero. State larghi per Metamorphosis, mai davanti a Basaltus, e portate la bomba del drago lontano dal gruppo.

**Sylvestris Dusksong**: lei e il grifone Stormwraith hanno la vita in comune. **Finché il grifone è a terra, colpite il grifone**: lei subisce il 99% di danni in meno. Togliete la maledizione, poi colpite entrambi.

## Council of Thorns, Nythus e il Wild King {#finale}

**Council of Thorns**: quattro druidi con una sola barra della vita. Separateli e puntate sul controllo, non sulla velocità: interrompete **Tranquility**, usate Tranquilizing Shot sul felino, state a 40 metri da Hurricane, tenete impegnati i treant.

**Nythus the Dreambound**: si parte parlandogli. Cambio di tank ogni **due accumuli del soffio**, larghi per il fulmine di smeraldo, stordite i Crushing Brambles. A energia piena Unstable Dream dà mana gratis e danni pesanti; poi resta **stordito 10 secondi e subisce il doppio dei danni**: tenete le abilità migliori per allora. La gilda di Shindigg ha usato sei curatori.

**The Wild King**, il Blackthorne del [racconto ufficiale](/it/news/${STORY_SLUG}), ha tre fasi:

1. **Bestie**: corvo (paura e sanguinamento, cambio di tank), rinoceronte (chi è in mischia si sposta dalla carica), ragno (vicini e danni ad area). Dreamfall colpisce tutti: resistenza alla natura.
2. **Al 60%, Convoke the Spirits**: i fuochi fatui inseguono i giocatori. **Uccideteli prima che tocchino qualcuno**, o muoiono tutti.
3. **Al 45%, Wild Form**: paura, pozze verdi e fulmini a catena sul tank. State distanti e finitelo.

La [prima gilda a riuscirci](/it/news/${LIVE_SLUG}) è stata Vexillum. La missione "The Wild King Must Die" per ora non dà ricompense: Blizzard lo sa e le darà in seguito.

Le altre incursioni: [guida a Barrow Deeps](/it/guides/wow-forever-barrow-deeps-raid-guide) e [guida a Onyxia's Lair](/it/guides/wow-forever-onyxia-lair-guide).`,
      faq: [
        { q: "Quanti boss ci sono a Hyjal Summit?", a: "Tredici. Hyjal Summit è l'incursione da 20 giocatori di WoW Forever: due boss all'inizio, otto divisi in tre ali e tre alla fine, l'ultimo dei quali è il Wild King." },
        { q: "Serve una chiave per entrare a Hyjal Summit?", a: "No. Può entrare qualsiasi personaggio di livello 60. Delle prime tre incursioni solo Onyxia's Lair chiede un oggetto, la Drakefire Amulet." },
        { q: "Come si evoca Gharalis a Hyjal Summit?", a: "Portando tre perle da sott'acqua ai loro piedistalli in circa un minuto, secondo chi lo ha ucciso. L'acqua è piena di pesci pericolosi: i famigli dei Cacciatori possono distrarli." },
        { q: "Quanto è difficile Hyjal Summit dopo le modifiche del 10 dicembre?", a: "Meno che al primo giorno: i nemici fanno il 25% di danni in mischia in meno, e Bandalar, Ancient of Decay e Anara Chillwind hanno il 20% di vita in meno. Blizzard vuole che gli ultimi boss restino difficili." },
      ],
    },
    es: {
      title: "Guía de la Cima Hyjal (Hyjal Summit) en WoW Forever: ruta y tácticas de los 13 jefes",
      metaTitle: "Cima Hyjal en WoW Forever: guía de los 13 jefes",
      excerpt:
        "Guía de la Cima Hyjal en WoW Forever: la ruta por las tres alas y qué hacer contra los 13 jefes de la banda de 20 jugadores, hasta el Wild King.",
      imageAlt: "Captura de World of Warcraft: Forever de la banda Cima Hyjal: una torre élfica en ruinas y un arco de piedra al atardecer",
      highlights: [
        { label: "Ruta", text: "dos jefes al principio, tres alas en cualquier orden, tres jefes al final", anchor: "ruta" },
        { label: "Ala del lago", text: "Gharalis se invoca con tres perlas, luego llega Kathris", anchor: "ala-lago" },
        { label: "Ala de la nieve", text: "Anara Chillwind, Elder Minderel, Tracker Stillwind", anchor: "ala-nieve" },
        { label: "Ala de la podredumbre", text: "Ancient of Decay, Time-Lost Battalion, Sylvestris Dusksong", anchor: "ala-podredumbre" },
        { label: "Jefes finales", text: "Council of Thorns, Nythus, The Wild King", anchor: "final" },
      ],
      body: `La **Cima Hyjal** (Hyjal Summit) es la banda de 20 jugadores de World of Warcraft: Forever: **13 jefes, nivel 60, sin requisito de acceso**, cerca de Nordrassil en el Monte Hyjal, abierta desde el 9 de diciembre de 2026. Se empieza por **Bandalar** y **Old Gloomlurker**, siguen **tres alas** en el orden que quieras y al final están **Council of Thorns**, **Nythus the Dreambound** y **The Wild King**.

Cómo leer la guía: los datos de la banda y los cambios del 10 de diciembre vienen de [Blizzard](${RAIDS}). Las tácticas son sobre todo del [vídeo de Shindigg](${SHIN}), cuya hermandad terminó la banda antes de los cambios, comparado con [el de Ctrl Alt Flex](${FLEX}). Nosotros no las hemos probado. Muchos jefes ahora son más fáciles: la lista está en la [noticia sobre los cambios](/es/news/${NERF_SLUG}). Los nombres de jefes y hechizos van en inglés.

## Ruta y qué llevar {#ruta}

| Parte | Jefes |
|---|---|
| Inicio | Bandalar, Old Gloomlurker |
| Ala del lago | Gharalis the Abyssal, Kathris the Haunted |
| Ala de la nieve | Anara Chillwind, Elder Minderel, Tracker Stillwind |
| Ala de la podredumbre | Ancient of Decay, Time-Lost Battalion, Sylvestris Dusksong |
| Final | Council of Thorns, Nythus the Dreambound, The Wild King |

Hacen falta al menos **tres tanques** (la hermandad de Shindigg usó cuatro contra el Council), disipaciones de magia y maldiciones, un Cazador con Tranquilizing Shot, protección contra el miedo y **pociones de resistencia a la Naturaleza**. Reinicio: miércoles a las 05:00 CET en Europa, martes a las 07:00 PST en Norteamérica.

## Bandalar y Old Gloomlurker {#inicio}

**Bandalar**: llevad los antárboles a los tanques y matadlos con daño de área; disipad las raíces; los tres jugadores con **Heaven's Wrath** se alejan del grupo.

**Old Gloomlurker**: se ve poco, así que dividíos en dos grupos con sanadores en ambos. Los Mist-Forgotten Horrors deben estar **lejos del jefe**: cerca de él, su niebla lo cura.

## Ala del lago: Gharalis y Kathris {#ala-lago}

**Gharalis the Abyssal**, el crocolisco, hay que invocarlo: se cogen **tres perlas** bajo el agua y se llevan a sus pedestales en un minuto más o menos. Las mascotas de los Cazadores pueden distraer a los peces. En el combate arrastradlo en círculo lejos del ácido y quitaos **Reeking Miasma** en el agua. Al final aparece el fantasma: bajadla al 40% o el crocolisco revive.

**Kathris the Haunted**: **interrumpid siempre Shriek**. Shadow Bolt sobre el tanque es la señal del cambio. Durante Soul Tether quedaos a la máxima distancia, porque asusta a los cercanos. **Soul Rip** crea copias que caminan hacia ella, cada vez más: aturdidlas y matadlas. El jefe debe morir antes de la tercera oleada.

## Ala de la nieve: Anara, Minderel, Stillwind {#ala-nieve}

**Anara Chillwind**: quien tenga **Lunar Mark** va al borde para que se lo disipen. Todos se mueven juntos, en sentido antihorario, fuera de Starfall. **Umbral Mark** atrae a los jugadores: no toquéis el vacío del centro.

**Elder Minderel**: **sanad al oso Ala'ro** del todo para quitar el escudo. Separad a las dos cazadoras; aturdid y matad al Druid of the Claw; los de distancia matan a los arqueros del hielo. Cambio de tanque con Faerie Fire.

**Tracker Stillwind**: quedaos **cerca** del jefe para evitar el disparo múltiple. Cuando sopla Howling Wind, corred contra el viento: caer es morir. Las trampas se quedan en el suelo.

## Ala de la podredumbre: Ancient, Battalion, Sylvestris {#ala-podredumbre}

**Ancient of Decay**: limpiad antes a los enemigos de la izquierda. **Mycosis** se disipa lejos del grupo, porque deja setas; moveos todos juntos con Putrefaction y no malgastéis espacio.

**Time-Lost Battalion**: tres enemigos por turnos, un cazador de demonios, el gigante Basaltus y un dragón. El siguiente llega hacia el 45% del anterior, que se detiene al 35%; luego una segunda vuelta hasta cero. Separaos con Metamorphosis, nunca delante de Basaltus, y llevad la bomba del dragón lejos del grupo.

**Sylvestris Dusksong**: ella y su grifo Stormwraith comparten salud. **Mientras el grifo está en el suelo, pegad al grifo**: ella recibe un 99% menos de daño. Quitad su maldición y luego pegad a los dos.

## Council of Thorns, Nythus y el Wild King {#final}

**Council of Thorns**: cuatro druidas con una sola barra de salud. Separadlos y buscad control, no velocidad: interrumpid **Tranquility**, usad Tranquilizing Shot con el felino, quedaos a 40 metros de Hurricane y mantened ocupados a los antárboles.

**Nythus the Dreambound**: se empieza hablando con él. Cambio de tanque cada **dos acumulaciones del aliento**, separados por el rayo esmeralda, aturdid las Crushing Brambles. Con la energía llena, Unstable Dream da maná gratis y mucho daño; después queda **aturdido 10 segundos y recibe el doble de daño**: guardad lo mejor para entonces. La hermandad de Shindigg usó seis sanadores.

**The Wild King**, el Blackthorne del [relato oficial](/es/news/${STORY_SLUG}), tiene tres fases:

1. **Bestias**: cuervo (miedo y sangrado, cambio de tanque), rinoceronte (los cuerpo a cuerpo, fuera de la carga), araña (juntos y daño de área). Dreamfall golpea a todos: resistencia a la Naturaleza.
2. **Al 60%, Convoke the Spirits**: fuegos fatuos que persiguen a los jugadores. **Matadlos antes de que toquen a nadie** o muere toda la banda.
3. **Al 45%, Wild Form**: miedos, charcos verdes y rayos en cadena sobre el tanque. Separaos y rematadlo.

La [primera hermandad en lograrlo](/es/news/${LIVE_SLUG}) fue Vexillum. La misión "The Wild King Must Die" por ahora no da recompensas: Blizzard lo sabe y las dará más adelante.

Las otras bandas: [guía de las Cavernas del Túmulo](/es/guides/wow-forever-barrow-deeps-raid-guide) y [guía de la Guarida de Onyxia](/es/guides/wow-forever-onyxia-lair-guide).`,
      faq: [
        { q: "¿Cuántos jefes hay en la Cima Hyjal?", a: "Trece. La Cima Hyjal es la banda de 20 jugadores de WoW Forever: dos jefes al principio, ocho repartidos en tres alas y tres al final, el último de ellos el Wild King." },
        { q: "¿Hace falta algún requisito para entrar en la Cima Hyjal?", a: "No. Puede entrar cualquier personaje de nivel 60. De las tres primeras bandas solo la Guarida de Onyxia pide un objeto, el amuleto Pirodraco." },
        { q: "¿Cómo se invoca a Gharalis en la Cima Hyjal?", a: "Llevando tres perlas desde el fondo del agua a sus pedestales en un minuto más o menos, según quienes lo han matado. El agua está llena de peces peligrosos: las mascotas de los Cazadores pueden distraerlos." },
        { q: "¿Qué dificultad tiene Hyjal Summit tras los cambios del 10 de diciembre?", a: "Menos que el primer día: los enemigos hacen un 25% menos de daño cuerpo a cuerpo, y Bandalar, Ancient of Decay y Anara Chillwind tienen un 20% menos de salud. Blizzard quiere que los últimos jefes sigan siendo difíciles." },
      ],
    },
  },
};
