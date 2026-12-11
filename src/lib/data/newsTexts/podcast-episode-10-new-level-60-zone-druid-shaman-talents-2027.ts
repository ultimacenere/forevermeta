import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Episodio 10 del WoW: Forever Podcast, "Design Philosophy": video YouTube 7ZpIqLlEYKw (10/12/2026, 1:07:54). Nomi e
 * ruoli dalla pagina delle news Blizzard: host Countdown To Classic, Josh Greenfield (Senior Game Designer), Nora Mills
 * (Lead Software Engineer), Kris Zierhut (Principal Game Designer); prossimo episodio a gennaio.
 * Il contenuto viene dai sottotitoli automatici inglesi, letti per intero l'11/12 (provider youtube-com di Firecrawl):
 * solo cose dette chiaramente. Il numero della patch è storpiato dalla trascrizione e resta fuori; dove la trascrizione
 * non dice chi parla si scrive "gli sviluppatori". Guaritori nelle incursioni: Wowhead 384183 (dati Warcraft Logs).
 */
const VIDEO = "https://www.youtube.com/watch?v=7ZpIqLlEYKw";
const NEWS = "https://worldofwarcraft.blizzard.com/en-us/news";
const WH_HEAL = "https://www.wowhead.com/forever/news/holy-paladin-and-restoration-shamans-struggling-in-wow-forever-raids-384183";
const PTR_SLUG = "wow-forever-ptr-battle-net-launcher-next-content-update";
const STAMINA_SLUG = "hotfixes-december-1-stamina-health-buff-enemy-damage-food-potions";
const TUNING_SLUG = "class-tuning-december-4-7-hunter-nerf-rogue-paladin-druid-buffs";
const DEC8_SLUG = "hotfixes-december-8-pet-health-craftsman-writs-crafting-costs";
const NERF_SLUG = "raid-nerfs-barrow-deeps-hyjal-summit-hotfixes-december-10";

const item: NewsItem = {
  slug: "podcast-episode-10-new-level-60-zone-druid-shaman-talents-2027",
  date: "2026-12-10",
  source: "blizzard",
  topic: "news",
  url: VIDEO,
  image: media.newsPodcast10.src,
  imageAlt: media.newsPodcast10.alt,
  guides: ["wow-forever-level-60-endgame", "wow-forever-zones-dungeons-raids"],
  title: n(
    "WoW Forever podcast 10: a new level 60 outdoor zone, Druid and Shaman talent changes, Hardcore on its own",
    "Podcast 10 di WoW Forever: nuova zona al livello 60, talenti di Druido e Sciamano, Hardcore a parte",
    "Pódcast 10 de WoW Forever: nueva zona de nivel 60, cambios de talentos de Druida y Chamán, Hardcore aparte",
  ),
  metaTitle: n(
    "WoW Forever podcast 10: new level 60 zone in 2027",
    "Podcast 10 WoW Forever: nuova zona al livello 60",
    "Pódcast 10 WoW Forever: nueva zona de nivel 60",
  ),
  summary: n(
    "In episode 10 of the official WoW Forever podcast (10 December 2026), the last of the year, Kris Zierhut says the next patch will bring a new outdoor zone designed for level 60 characters, with elite areas, and that he hopes to revise the Druid and Shaman talent trees in the same patch. The developers place it roughly in spring 2027. Hardcore will come in a separate update, the group finder has been fixed, and bot gold farmers make 44% less gold per account than in Classic Era.",
    "Nell'episodio 10 del podcast ufficiale di WoW Forever (10 dicembre 2026), l'ultimo dell'anno, Kris Zierhut dice che la prossima patch porterà una nuova zona all'aperto pensata per i personaggi di livello 60, con aree elite, e che spera di rivedere nella stessa patch gli alberi dei talenti di Druido e Sciamano. Gli sviluppatori la collocano all'incirca nella primavera del 2027. L'Hardcore arriverà in un aggiornamento separato, la ricerca gruppi è stata corretta e i bot guadagnano il 44% di oro in meno per account rispetto a Classic Era.",
    "En el episodio 10 del pódcast oficial de WoW Forever (10 de diciembre de 2026), el último del año, Kris Zierhut dice que el próximo parche traerá una nueva zona al aire libre para personajes de nivel 60, con áreas de élite, y que espera revisar en él los árboles de talentos de Druida y Chamán. Los desarrolladores lo sitúan más o menos en la primavera de 2027. Hardcore llegará en una actualización aparte, el buscador de grupos se ha corregido y los bots ganan un 44% menos de oro por cuenta que en Classic Era.",
  ),
  description: n(
    "WoW Forever podcast 10: a new outdoor zone for level 60, Druid and Shaman talent changes, Hardcore, the group finder fixes and why Stamina changed.",
    "Podcast 10 di WoW Forever: nuova zona all'aperto per il livello 60, talenti di Druido e Sciamano, Hardcore, ricerca gruppi corretta e Stamina.",
    "Pódcast 10 de WoW Forever: nueva zona al aire libre de nivel 60, talentos de Druida y Chamán, Hardcore, buscador de grupos corregido y Stamina.",
  ),
  highlights: {
    en: [
      { label: "New zone", text: "outdoor, for level 60, with elite areas, in the next patch", anchor: "new-zone" },
      { label: "Talents", text: "Druid and Shaman trees to be revised, if there is time", anchor: "talents" },
      { label: "Group finder", text: "listings now last about 12 hours instead of 30 minutes", anchor: "group-finder" },
      { label: "Stamina", text: "why it changed, and what could follow in PvP", anchor: "stamina" },
      { label: "Economy", text: "bots make 44% less gold per account than in Classic Era", anchor: "economy" },
    ],
    it: [
      { label: "Nuova zona", text: "all'aperto, per il livello 60, con aree elite, nella prossima patch", anchor: "nuova-zona" },
      { label: "Talenti", text: "alberi di Druido e Sciamano da rivedere, se c'è tempo", anchor: "talenti" },
      { label: "Ricerca gruppi", text: "gli annunci ora durano circa 12 ore invece di 30 minuti", anchor: "ricerca-gruppi" },
      { label: "Stamina", text: "perché è cambiata e cosa può seguire nel PvP", anchor: "stamina" },
      { label: "Economia", text: "i bot guadagnano il 44% di oro in meno per account che in Classic Era", anchor: "economia" },
    ],
    es: [
      { label: "Nueva zona", text: "al aire libre, de nivel 60, con áreas de élite, en el próximo parche", anchor: "nueva-zona" },
      { label: "Talentos", text: "árboles de Druida y Chamán por revisar, si hay tiempo", anchor: "talentos" },
      { label: "Buscador de grupos", text: "los anuncios duran ahora unas 12 horas en vez de 30 minutos", anchor: "buscador" },
      { label: "Stamina", text: "por qué cambió y qué puede venir en JcJ", anchor: "stamina" },
      { label: "Economía", text: "los bots ganan un 44% menos de oro por cuenta que en Classic Era", anchor: "economia" },
    ],
  },
  body: n(
    `On 10 December 2026 Blizzard released [episode 10 of the WoW: Forever Podcast](${VIDEO}), "Design Philosophy". Host Countdown To Classic talks with Senior Game Designer Josh "Aggrend" Greenfield, Lead Software Engineer Nora Mills and Principal Game Designer Kris Zierhut. It is the last of 2026: [Blizzard](${NEWS}) says the podcast returns in January. This summary comes from the video's automatic English captions and keeps only what was said clearly.

## A new outdoor zone for level 60 {#new-zone}

Asked what level 60 players will have to do besides raids, Zierhut announces a **new outdoor zone in the next patch**. Every zone in the original game, even Silithus and the Eastern Plaguelands, was made for levelling; this one is **designed for level 60 characters**, with **elite areas**, for those who like exploring the world outside dungeons and raids. He compares it to the Burning Crusade's Blade's Edge, Skettis and the area outside Black Temple. No name was given.

**When**: the developers say the patch sits roughly in **spring, early 2027**, on the roadmap. We covered what else is known in our article on the [next content update](/en/news/${PTR_SLUG}).

**Hardcore** will arrive in **a separate update**, not tied to a raid tier. More generally, the team wants to release content as it is ready and use patches for systems and code.

## Druid and Shaman talents {#talents}

Zierhut wants to revise the **Druid and Shaman talent trees** in that same patch, "if we have the time": revisions, not full reworks. For **Elemental Shamans** the aim is more freedom of choice, with fewer forced talents and more utility options.

## The other classes {#classes}

- **Hunter**: the [December changes](/en/news/${TUNING_SLUG}) targeted melee weaving, which was far ahead of everyone, without touching the pure melee Survival build. Zierhut did not mean to kill the style and would not mind making it a bit stronger in the future.
- **Holy Paladin**: meant to be the best single-target healer, for tanks. The team is open to more buffs if needed. [Wowhead](${WH_HEAL}), from Warcraft Logs data of the first raid day, saw Holy Paladins and Restoration Shamans at almost half the healing of the best specs; the raids were [made easier the same day](/en/news/${NERF_SLUG}).
- **Priest, Mage and Warlock**: damage-absorbing shields and Drain Life were buffed by about 30% at low levels, less and less up to 60, where nothing changes.
- **Elemental Shaman**: mana costs were simply cut because players were casting lower-rank Lightning Bolts to save mana.

## The group finder {#group-finder}

Many players saw strangely short lists. Mills explains why: the tool fetched a couple of hundred listings **from all rulesets** and only then hid those you cannot play with; some language filters also worked when they should not. Both have been fixed, and a listing now lasts **about 12 hours** instead of roughly 30 minutes. A list with several pages is something the team could explore.

## Why Stamina changed {#stamina}

Making every class viable raised overall damage, so creatures were given more health in the beta, in two steps: **+43%** compared with Classic Era. Players were not, and at 60 PvP fights ended too fast: hence the [Stamina change of 1 December](/en/news/${STAMINA_SLUG}). Zierhut says it is the same fix used for The Burning Crusade. If it is not enough, the next step could be items with a little damage reduction, like the High Warlord weapons. The team would rather not apply a general PvP damage cut: healers would become too strong, and abilities would do different damage in PvE and PvP.

## Gold, dungeon sets and professions {#economy}

- **Bots**: those who farm gold illicitly make **44% less gold per account** than in Classic Era, according to Zierhut. The Black Market Auction House exists to take gold out of the economy.
- **Dungeon sets**: the pieces will not be sold for Reals, because a currency turns the surprise of a drop into a chore. The vendor will get new items, but always secondary ones.
- **Professions**: the team is thinking about how to ease crafting that needs stations placed at the campfire, especially in cities, while keeping camping social. Reputation and material costs were already eased in the [hotfixes of 8 December](/en/news/${DEC8_SLUG}).

## No news yet {#no-news}

- **Day and night**: still tied to the real clock. The team is discussing it, with no changes to announce.
- **International guilds**: the lag reported by guilds with members on different continents is being investigated.`,
    `Il 10 dicembre 2026 Blizzard ha pubblicato [l'episodio 10 del WoW: Forever Podcast](${VIDEO}), "Design Philosophy". L'host Countdown To Classic parla con Josh "Aggrend" Greenfield (Senior Game Designer), Nora Mills (Lead Software Engineer) e Kris Zierhut (Principal Game Designer). È l'ultimo del 2026: [Blizzard](${NEWS}) dice che il podcast torna a gennaio. Questo riassunto viene dai sottotitoli automatici inglesi del video e tiene solo quello che è stato detto chiaramente.

## Una nuova zona all'aperto per il livello 60 {#nuova-zona}

Alla domanda su cosa avranno da fare i personaggi di livello 60 oltre alle incursioni, Zierhut annuncia una **nuova zona all'aperto nella prossima patch**. Tutte le zone del gioco originale, perfino Silithus ed Eastern Plaguelands, servono a salire di livello; questa è **pensata per i personaggi di livello 60**, con **aree elite**, per chi ama esplorare il mondo fuori da dungeon e incursioni. Il paragone è con Blade's Edge, Skettis e l'esterno di Black Temple in The Burning Crusade. Il nome non è stato detto.

**Quando**: secondo gli sviluppatori sulla roadmap la patch cade all'incirca in **primavera, a inizio 2027**. Il resto di quello che si sa è nella news sul [prossimo aggiornamento](/it/news/${PTR_SLUG}).

L'**Hardcore** arriverà in **un aggiornamento separato**, non legato a un gruppo di incursioni. Più in generale il team vuole far uscire i contenuti quando sono pronti e usare le patch per sistemi e codice.

## I talenti di Druido e Sciamano {#talenti}

Nella stessa patch Zierhut vorrebbe rivedere gli **alberi dei talenti di Druido e Sciamano**, se c'è tempo: una revisione, non un rifacimento. Per lo **Sciamano Elemental** l'obiettivo è più libertà di scelta, con meno talenti obbligati e più utilità tra cui scegliere.

## Le altre classi {#classi}

- **Cacciatore**: le [modifiche di dicembre](/it/news/${TUNING_SLUG}) colpivano chi alterna mischia e tiro (melee weaving), molto avanti a tutti, senza toccare il Survival in sola mischia. Zierhut non voleva uccidere quello stile e non esclude di rinforzarlo un po' in futuro.
- **Paladino Holy**: deve essere il miglior guaritore su un singolo bersaglio, per i tank. Il team è pronto a potenziarlo ancora se serve. [Wowhead](${WH_HEAL}), dai dati di Warcraft Logs del primo giorno di incursioni, vedeva Paladini Holy e Sciamani Restoration a quasi metà delle cure delle specializzazioni migliori; le incursioni sono state [rese più facili lo stesso giorno](/it/news/${NERF_SLUG}).
- **Sacerdote, Mago e Stregone**: gli scudi che assorbono danni e Drain Life sono più forti di circa il 30% ai livelli bassi, sempre meno fino al 60, dove non cambia niente.
- **Sciamano Elemental**: i costi in mana sono stati tagliati e basta, perché i giocatori lanciavano Lightning Bolt di grado più basso per risparmiare.

## La ricerca gruppi {#ricerca-gruppi}

Molti giocatori vedevano liste stranamente corte. Mills spiega perché: lo strumento scaricava un paio di centinaia di annunci **da tutti i ruleset** e solo dopo nascondeva quelli con cui non si può giocare; in più alcuni filtri sulla lingua agivano quando non dovevano. Corretti tutti e due, e un annuncio ora dura **circa 12 ore** invece di una mezz'ora. Una lista su più pagine è una possibilità che il team può valutare.

## Perché è cambiata la Stamina {#stamina}

Rendere valida ogni classe ha alzato i danni di tutti, quindi nella beta i mostri hanno ricevuto più vita in due passaggi: **+43%** rispetto a Classic Era. I giocatori no, e al 60 gli scontri PvP finivano troppo in fretta: da qui la [modifica alla Stamina del 1° dicembre](/it/news/${STAMINA_SLUG}). Zierhut dice che è la stessa soluzione usata per The Burning Crusade. Se non basta, il passo dopo possono essere oggetti con un po' di riduzione dei danni, come le armi da High Warlord. Il team preferisce non tagliare i danni PvP in generale: i guaritori diventerebbero troppo forti e le abilità farebbero danni diversi tra PvE e PvP.

## Oro, set dei dungeon e professioni {#economia}

- **Bot**: chi raccoglie oro in modo illecito ne ottiene il **44% in meno per account** rispetto a Classic Era, secondo Zierhut. La Black Market Auction House serve a togliere oro dall'economia.
- **Set dei dungeon**: i pezzi non si compreranno con i Reals, perché una valuta trasforma la sorpresa del drop in un dovere. Il venditore avrà oggetti nuovi, ma sempre secondari.
- **Professioni**: il team sta pensando a come rendere meno scomodo creare oggetti che chiedono le postazioni del campo, soprattutto in città, tenendo il campeggio un'attività sociale. Reputazione e materiali sono già più leggeri dagli [hotfix dell'8 dicembre](/it/news/${DEC8_SLUG}).

## Ancora senza novità {#senza-novita}

- **Giorno e notte**: restano legati all'orologio reale. Il team ne discute, ma non ha modifiche da annunciare.
- **Gilde internazionali**: il lag segnalato dalle gilde con membri in continenti diversi è sotto esame.`,
    `El 10 de diciembre de 2026 Blizzard publicó [el episodio 10 del WoW: Forever Podcast](${VIDEO}), "Design Philosophy". El presentador Countdown To Classic habla con Josh "Aggrend" Greenfield (Senior Game Designer), Nora Mills (Lead Software Engineer) y Kris Zierhut (Principal Game Designer). Es el último de 2026: [Blizzard](${NEWS}) dice que el pódcast vuelve en enero. Este resumen sale de los subtítulos automáticos en inglés y recoge solo lo que se dijo con claridad.

## Una nueva zona al aire libre de nivel 60 {#nueva-zona}

A la pregunta de qué harán los personajes de nivel 60 además de las bandas, Zierhut anuncia una **nueva zona al aire libre en el próximo parche**. Todas las zonas del juego original, incluso Silithus y Eastern Plaguelands, sirven para subir de nivel; esta está **pensada para personajes de nivel 60**, con **áreas de élite**, para quienes disfrutan explorando el mundo fuera de mazmorras y bandas. La compara con Blade's Edge, Skettis y el exterior de Black Temple en The Burning Crusade. No dio el nombre.

**Cuándo**: según los desarrolladores, en la hoja de ruta el parche cae más o menos en **primavera, a principios de 2027**. Lo demás que se sabe está en la noticia sobre la [próxima actualización](/es/news/${PTR_SLUG}).

**Hardcore** llegará en **una actualización aparte**, sin ligarse a un nivel de bandas. En general, el equipo quiere lanzar el contenido cuando esté listo y usar los parches para sistemas y código.

## Los talentos de Druida y Chamán {#talentos}

En ese mismo parche Zierhut quiere revisar los **árboles de talentos de Druida y Chamán**, si hay tiempo: una revisión, no un rediseño. Para el **Chamán Elemental** el objetivo es más libertad, con menos talentos obligados y más utilidades entre las que elegir.

## Las demás clases {#clases}

- **Cazador**: los [cambios de diciembre](/es/news/${TUNING_SLUG}) apuntaban a quienes alternan cuerpo a cuerpo y disparo (melee weaving), muy por delante de todos, sin tocar el Survival puramente cuerpo a cuerpo. Zierhut no quería acabar con ese estilo y no descarta reforzarlo un poco.
- **Paladín Holy**: debe ser el mejor sanador de un solo objetivo, para los tanques. El equipo está dispuesto a mejorarlo más si hace falta. [Wowhead](${WH_HEAL}), con datos de Warcraft Logs del primer día de bandas, veía a Paladines Holy y Chamanes Restoration en casi la mitad de la sanación de las mejores especializaciones; las bandas se [hicieron más fáciles ese mismo día](/es/news/${NERF_SLUG}).
- **Sacerdote, Mago y Brujo**: los escudos de absorción y Drain Life son un 30% más fuertes, más o menos, en niveles bajos, y cada vez menos hasta el 60, donde nada cambia.
- **Chamán Elemental**: el coste de maná se recortó sin más, porque los jugadores lanzaban Lightning Bolt de rango inferior para ahorrar.

## El buscador de grupos {#buscador}

Muchos jugadores veían listas extrañamente cortas. Mills explica por qué: la herramienta cargaba un par de cientos de anuncios **de todos los tipos de reglas** y solo después ocultaba aquellos con los que no puedes jugar; además, algunos filtros de idioma actuaban cuando no debían. Ambas cosas están corregidas, y un anuncio dura ahora **unas 12 horas** en vez de media hora. Una lista con varias páginas es algo que el equipo podría estudiar.

## Por qué cambió la Stamina {#stamina}

Hacer viables todas las clases subió el daño general, así que en la beta las criaturas recibieron más salud en dos pasos: **+43%** respecto a Classic Era. Los jugadores no, y a nivel 60 los combates JcJ acababan demasiado rápido: de ahí el [cambio de Stamina del 1 de diciembre](/es/news/${STAMINA_SLUG}). Zierhut dice que es la misma solución que en The Burning Crusade. Si no basta, lo siguiente pueden ser objetos con algo de reducción de daño, como las armas de High Warlord. El equipo prefiere no recortar el daño JcJ en general: los sanadores serían demasiado fuertes y las habilidades harían un daño distinto en JcE y JcJ.

## Oro, conjuntos de mazmorra y profesiones {#economia}

- **Bots**: quienes acumulan oro de forma ilícita consiguen un **44% menos por cuenta** que en Classic Era, según Zierhut. La Black Market Auction House existe para sacar oro de la economía.
- **Conjuntos de mazmorra**: las piezas no se venderán por Reals, porque una moneda convierte la sorpresa del botín en una obligación. El vendedor tendrá objetos nuevos, pero siempre secundarios.
- **Profesiones**: el equipo piensa cómo hacer menos incómodo fabricar lo que pide estaciones de campamento, sobre todo en las ciudades, sin que acampar deje de ser algo social. La reputación y los materiales ya se aliviaron en las [correcciones del 8 de diciembre](/es/news/${DEC8_SLUG}).

## Todavía sin novedades {#sin-novedades}

- **Día y noche**: siguen ligados al reloj real. El equipo lo debate, pero no tiene cambios que anunciar.
- **Hermandades internacionales**: se investiga el lag que sufren las que tienen miembros en continentes distintos.`,
  ),
  faq: {
    en: [
      {
        q: "Will WoW Forever get a new zone for level 60?",
        a: "Yes. In the official podcast of 10 December 2026 Kris Zierhut said the next patch will add an outdoor zone designed for level 60 characters, with elite areas. Its name has not been revealed.",
      },
      {
        q: "When does the next WoW Forever patch come out?",
        a: "There is no exact date. In episode 10 of the podcast the developers said the roadmap places it roughly in spring, early 2027.",
      },
      {
        q: "When is Hardcore coming to WoW Forever?",
        a: "No date has been given. On 10 December 2026 the developers said Hardcore will arrive in its own update, separate from a raid tier.",
      },
    ],
    it: [
      {
        q: "WoW Forever avrà una nuova zona per il livello 60?",
        a: "Sì. Nel podcast ufficiale del 10 dicembre 2026 Kris Zierhut ha detto che la prossima patch aggiungerà una zona all'aperto pensata per i personaggi di livello 60, con aree elite. Il nome non è ancora noto.",
      },
      {
        q: "Quando esce la prossima patch di WoW Forever?",
        a: "Non c'è una data precisa. Nell'episodio 10 del podcast gli sviluppatori hanno detto che la roadmap la colloca all'incirca in primavera, a inizio 2027.",
      },
      {
        q: "Quando arriva l'Hardcore in WoW Forever?",
        a: "Non c'è una data. Il 10 dicembre 2026 gli sviluppatori hanno detto che l'Hardcore arriverà in un aggiornamento tutto suo, separato da un gruppo di incursioni.",
      },
    ],
    es: [
      {
        q: "¿Tendrá WoW Forever una nueva zona de nivel 60?",
        a: "Sí. En el pódcast oficial del 10 de diciembre de 2026 Kris Zierhut dijo que el próximo parche añadirá una zona al aire libre pensada para personajes de nivel 60, con áreas de élite. Aún no se conoce el nombre.",
      },
      {
        q: "¿Cuándo sale el próximo parche de WoW Forever?",
        a: "No hay fecha exacta. En el episodio 10 del pódcast los desarrolladores dijeron que la hoja de ruta lo sitúa más o menos en primavera, a principios de 2027.",
      },
      {
        q: "¿Cuándo llega Hardcore a WoW Forever?",
        a: "No hay fecha. El 10 de diciembre de 2026 los desarrolladores dijeron que Hardcore llegará en su propia actualización, separada de un nivel de bandas.",
      },
    ],
  },
};

export default item;
