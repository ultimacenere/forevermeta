import type { Locale } from "./i18n";

type L10n = Record<Locale, string>;
const n = (en: string, it: string, es: string): L10n => ({ en, it, es });

/**
 * Immagini del sito, ricavate dal pacco ufficiale "World of Warcraft Forever Reveal" del Blizzard Press Center con
 * scripts/media-from-press-kit.mjs (decisione di Pierluigi del 10/10/2026). Usate come contenuto (testata, copertine),
 * sempre con il credito "© Blizzard Entertainment, Inc."; mai i loghi, mai nell'identità del sito. Il testo alternativo
 * descrive l'immagine, non la pagina.
 */
export type Media = { src: string; width: number; height: number; alt: L10n };

const cover = (src: string, alt: L10n): Media => ({ src, width: 1600, height: 900, alt });

export const media = {
  hero: {
    src: "/media/hero-sky-isles.webp",
    width: 2400,
    height: 1000,
    alt: n(
      "World of Warcraft: Forever cinematic still: islands floating among the clouds, with white towers above a green valley",
      "Fotogramma del cinematic di World of Warcraft: Forever: isole sospese fra le nuvole, con torri bianche sopra una valle verde",
      "Fotograma de la cinemática de World of Warcraft: Forever: islas flotando entre las nubes, con torres blancas sobre un valle verde",
    ),
  },
  og: {
    src: "/media/og-forever.jpg",
    width: 1200,
    height: 630,
    alt: n(
      "World of Warcraft: Forever Alliance key art: a group of heroes on a cliff looking at a land with a giant tree",
      "Illustrazione dell'Alleanza di World of Warcraft: Forever: un gruppo di eroi su una rupe guarda una terra con un albero gigantesco",
      "Ilustración de la Alianza de World of Warcraft: Forever: un grupo de héroes en un acantilado mira una tierra con un árbol gigantesco",
    ),
  },
  whatIs: cover(
    "/media/cover-what-is.webp",
    n(
      "World of Warcraft: Forever Alliance key art: heroes on a cliff above a land with a giant tree",
      "Illustrazione dell'Alleanza di World of Warcraft: Forever: eroi su una rupe sopra una terra con un albero gigantesco",
      "Ilustración de la Alianza de World of Warcraft: Forever: héroes en un acantilado sobre una tierra con un árbol gigantesco",
    ),
  ),
  releaseDate: cover(
    "/media/cover-release-date.webp",
    n(
      "World of Warcraft: Forever cinematic still: a green valley with grazing animals and mountains in the distance",
      "Fotogramma del cinematic di World of Warcraft: Forever: una valle verde con animali al pascolo e montagne all'orizzonte",
      "Fotograma de la cinemática de World of Warcraft: Forever: un valle verde con animales pastando y montañas al fondo",
    ),
  ),
  rulesets: cover(
    "/media/cover-rulesets.webp",
    n(
      "World of Warcraft: Forever Horde key art: a group of Horde heroes in front of a city",
      "Illustrazione dell'Orda di World of Warcraft: Forever: un gruppo di eroi dell'Orda davanti a una città",
      "Ilustración de la Horda de World of Warcraft: Forever: un grupo de héroes de la Horda frente a una ciudad",
    ),
  ),
  racesClasses: cover(
    "/media/cover-races-classes.webp",
    n(
      "World of Warcraft: Forever screenshot: three characters of the new race and class combinations, including a gnome and a dwarf",
      "Screenshot di World of Warcraft: Forever: tre personaggi delle nuove combinazioni di razza e classe, fra cui uno gnomo e un nano",
      "Captura de World of Warcraft: Forever: tres personajes de las nuevas combinaciones de raza y clase, entre ellos un gnomo y un enano",
    ),
  ),
  legacy: cover(
    "/media/cover-legacy.webp",
    n(
      "World of Warcraft: Forever cinematic still: a tower with chains among the clouds and a city in the sky",
      "Fotogramma del cinematic di World of Warcraft: Forever: una torre con catene fra le nuvole e una città nel cielo",
      "Fotograma de la cinemática de World of Warcraft: Forever: una torre con cadenas entre las nubes y una ciudad en el cielo",
    ),
  ),
  camping: cover(
    "/media/cover-camping.webp",
    n(
      "World of Warcraft: Forever screenshot: players around a campfire in front of a tent",
      "Screenshot di World of Warcraft: Forever: giocatori attorno a un fuoco da campo davanti a una tenda",
      "Captura de World of Warcraft: Forever: jugadores alrededor de una hoguera delante de una tienda",
    ),
  ),
  editions: cover(
    "/media/cover-editions.webp",
    n(
      "World of Warcraft: Forever screenshot: three blue-skinned Skyborne characters in a village",
      "Screenshot di World of Warcraft: Forever: tre personaggi Skyborne dalla pelle azzurra in un villaggio",
      "Captura de World of Warcraft: Forever: tres personajes célicos de piel azul en una aldea",
    ),
  ),
  zones: cover(
    "/media/cover-zones.webp",
    n(
      "World of Warcraft: Forever screenshot: sunset over a river with a shipwreck, in the Riverglades",
      "Screenshot di World of Warcraft: Forever: tramonto su un fiume con un relitto di nave, a Riverglades",
      "Captura de World of Warcraft: Forever: atardecer sobre un río con un barco naufragado, en Clarofluvial",
    ),
  ),
  dalaran: cover(
    "/media/news-dalaran.webp",
    n(
      "World of Warcraft: Forever screenshot: the entrance of the City of Dalaran dungeon, with a staircase and purple banners",
      "Screenshot di World of Warcraft: Forever: l'ingresso del dungeon City of Dalaran, con una scalinata e stendardi viola",
      "Captura de World of Warcraft: Forever: la entrada de la mazmorra City of Dalaran, con una escalinata y estandartes morados",
    ),
  ),
  darkspearPvp: cover(
    "/media/news-darkspear-pvp.webp",
    n(
      "World of Warcraft: Forever screenshot: a goblin airship over the Darkspear Islands, with a wooden pier and palm trees",
      "Screenshot di World of Warcraft: Forever: un dirigibile goblin sopra le Darkspear Islands, con un pontile di legno e palme",
      "Captura de World of Warcraft: Forever: un zepelín goblin sobre las Islas Lanza Negra, con un muelle de madera y palmeras",
    ),
  ),
  skyborne: cover(
    "/media/news-skyborne.webp",
    n(
      "World of Warcraft: Forever screenshot: a blue-skinned Skyborne character in golden armour, in front of a stone tower",
      "Screenshot di World of Warcraft: Forever: un personaggio Skyborne dalla pelle azzurra in armatura dorata, davanti a una torre di pietra",
      "Captura de World of Warcraft: Forever: un personaje célico de piel azul con armadura dorada, delante de una torre de piedra",
    ),
  ),
  zephras: cover(
    "/media/zephras.webp",
    n("World of Warcraft: Forever screenshot: green hills on Zephras Isle", "Screenshot di World of Warcraft: Forever: colline verdi a Zephras Isle", "Captura de World of Warcraft: Forever: colinas verdes en la Isla de Zephras"),
  ),
  hyjal: cover(
    "/media/hyjal.webp",
    n("World of Warcraft: Forever screenshot: ruins at sunset in the Hyjal Summit raid", "Screenshot di World of Warcraft: Forever: rovine al tramonto nell'incursione Hyjal Summit", "Captura de World of Warcraft: Forever: ruinas al atardecer en la banda Cima Hyjal"),
  ),
  darkspear: cover(
    "/media/darkspear.webp",
    n("World of Warcraft: Forever screenshot: a ship at sunset off the Darkspear Islands", "Screenshot di World of Warcraft: Forever: una nave al tramonto davanti alle Darkspear Islands", "Captura de World of Warcraft: Forever: un barco al atardecer frente a las Islas Lanza Negra"),
  ),
  dungeonLeveling: cover(
    "/media/news-dungeon-leveling.webp",
    n(
      "World of Warcraft: Forever screenshot: two green-skinned creatures in a dark corridor of the Alcaz Prison dungeon",
      "Screenshot di World of Warcraft: Forever: due creature dalla pelle verde in un corridoio buio del dungeon Alcaz Prison",
      "Captura de World of Warcraft: Forever: dos criaturas de piel verde en un pasillo oscuro de la mazmorra Prisión de Alcaz",
    ),
  ),
  classDeepDives: cover(
    "/media/news-class-deep-dives.webp",
    n(
      "World of Warcraft: Forever screenshot: three characters in purple and gold armour, including an orc, in a forest clearing",
      "Screenshot di World of Warcraft: Forever: tre personaggi in armatura viola e oro, fra cui un orco, in una radura nel bosco",
      "Captura de World of Warcraft: Forever: tres personajes con armadura morada y dorada, entre ellos un orco, en un claro del bosque",
    ),
  ),
  racialsMulgore: cover(
    "/media/news-racials-mulgore.webp",
    n(
      "World of Warcraft: Forever screenshot: an airship flying past the mesas of Thunder Bluff, in Mulgore, at sunset",
      "Screenshot di World of Warcraft: Forever: un'aeronave vola accanto agli altipiani di Thunder Bluff, a Mulgore, al tramonto",
      "Captura de World of Warcraft: Forever: una aeronave pasa junto a las mesetas de Cima del Trueno, en Mulgore, al atardecer",
    ),
  ),
  // copertine della guida addon e delle news del 22-27/10, al posto di quelle tipografiche (28/10/2026)
  addons: cover(
    "/media/cover-addons.webp",
    n(
      "World of Warcraft: Forever screenshot: a blue-skinned Skyborne character in light clothes on a stone path, with large trees in the background",
      "Screenshot di World of Warcraft: Forever: un personaggio Skyborne dalla pelle azzurra in abiti chiari su un sentiero di pietra, con grandi alberi sullo sfondo",
      "Captura de World of Warcraft: Forever: un personaje célico de piel azul con ropa clara en un camino de piedra, con grandes árboles al fondo",
    ),
  ),
  nameReservation: cover(
    "/media/news-name-reservation.webp",
    n(
      "World of Warcraft: Forever cinematic still: a blue-skinned woman with white hair and glowing eyes, arms open among clouds and mountains",
      "Fotogramma del cinematic di World of Warcraft: Forever: una donna dalla pelle azzurra, capelli bianchi e occhi luminosi, a braccia aperte fra nuvole e montagne",
      "Fotograma de la cinemática de World of Warcraft: Forever: una mujer de piel azul, pelo blanco y ojos brillantes, con los brazos abiertos entre nubes y montañas",
    ),
  ),
  nameReservationTimes: cover(
    "/media/news-name-reservation-times.webp",
    n(
      "World of Warcraft: Forever screenshot: a blue-skinned Skyborne character in leather armour on a cobbled path, in front of houses with blue roofs",
      "Screenshot di World of Warcraft: Forever: un personaggio Skyborne dalla pelle azzurra in armatura di cuoio su un sentiero lastricato, davanti a case dai tetti azzurri",
      "Captura de World of Warcraft: Forever: un personaje célico de piel azul con armadura de cuero en un camino empedrado, delante de casas de tejados azules",
    ),
  ),
  nineDungeons: cover(
    "/media/news-nine-dungeons.webp",
    n(
      "World of Warcraft: Forever screenshot: ogres in front of the stone arch of the Krol'dok Stronghold dungeon, with spiked towers",
      "Screenshot di World of Warcraft: Forever: ogre davanti all'arco di pietra del dungeon Krol'dok Stronghold, con torri a punta",
      "Captura de World of Warcraft: Forever: ogros delante del arco de piedra de la mazmorra Krol'dok Stronghold, con torres puntiagudas",
    ),
  ),
  layering: cover(
    "/media/news-layering-orgrimmar.webp",
    n(
      "World of Warcraft: Forever screenshot: Orgrimmar at sunset, with the Horde's buildings and an airship in the sky",
      "Screenshot di World of Warcraft: Forever: Orgrimmar al tramonto, con gli edifici dell'Orda e un dirigibile nel cielo",
      "Captura de World of Warcraft: Forever: Orgrimmar al atardecer, con los edificios de la Horda y un zepelín en el cielo",
    ),
  ),
  racialsDwarf: cover(
    "/media/news-racials-dwarf.webp",
    n(
      "World of Warcraft: Forever cinematic still: a red-bearded dwarf with an axe, in the falling snow",
      "Fotogramma del cinematic di World of Warcraft: Forever: un nano dalla barba rossa con un'ascia, sotto la neve",
      "Fotograma de la cinemática de World of Warcraft: Forever: un enano de barba pelirroja con un hacha, bajo la nieve",
    ),
  ),
  roleplayPvp: cover(
    "/media/news-roleplay-pvp.webp",
    n(
      "World of Warcraft: Forever cinematic still: a hooded undead warrior with the Horde emblem on the chest, shouting",
      "Fotogramma del cinematic di World of Warcraft: Forever: un guerriero non morto incappucciato con il simbolo dell'Orda sul petto, che urla",
      "Fotograma de la cinemática de World of Warcraft: Forever: un guerrero no muerto encapuchado con el emblema de la Horda en el pecho, gritando",
    ),
  ),
  // copertine delle news del 28/10-2/11 (2/11/2026)
  launchTimes: cover(
    "/media/news-launch-times.webp",
    n(
      "World of Warcraft: Forever cinematic still: a city of slender towers and domes behind a glowing violet magic barrier, at sunset",
      "Fotogramma del cinematic di World of Warcraft: Forever: una città di torri sottili e cupole dietro una barriera magica viola e luminosa, al tramonto",
      "Fotograma de la cinemática de World of Warcraft: Forever: una ciudad de torres finas y cúpulas tras una barrera mágica violeta y luminosa, al atardecer",
    ),
  ),
  podcastTech: cover(
    "/media/news-podcast-tech.webp",
    n(
      "World of Warcraft: Forever screenshot of the new water: a calm sea at sunset, with rocks and a small island on the horizon",
      "Screenshot di World of Warcraft: Forever con l'acqua nuova: un mare calmo al tramonto, con scogli e un isolotto all'orizzonte",
      "Captura de World of Warcraft: Forever con el agua nueva: un mar en calma al atardecer, con rocas y un islote en el horizonte",
    ),
  ),
  factionLocks: cover(
    "/media/news-faction-locks.webp",
    n(
      "World of Warcraft: Forever screenshot of the Darkspear Islands battleground: wooden huts on a hill of red sand by a turquoise sea",
      "Screenshot di World of Warcraft: Forever del campo di battaglia Darkspear Islands: capanne di legno su una collina di sabbia rossa sul mare turchese",
      "Captura de World of Warcraft: Forever del campo de batalla Darkspear Islands: chozas de madera en una colina de arena roja junto a un mar turquesa",
    ),
  ),
  classHotfixes: cover(
    "/media/news-class-hotfixes.webp",
    n(
      "World of Warcraft: Forever cinematic still: a hooded warrior in plate armour raises a glowing golden hammer",
      "Fotogramma del cinematic di World of Warcraft: Forever: un guerriero incappucciato in armatura di piastre solleva un martello dorato e luminoso",
      "Fotograma de la cinemática de World of Warcraft: Forever: un guerrero encapuchado con armadura de placas alza un martillo dorado y luminoso",
    ),
  ),
  // copertine delle news del 2-5/11 (5/11/2026)
  newsDevNotesNov2: cover(
    "/media/news-dev-notes-nov-2.webp",
    n(
      "World of Warcraft: Forever cinematic still: a bearded dwarf in furs stands beside a bear at night, as a glowing blue hammer flies overhead",
      "Fotogramma del cinematic di World of Warcraft: Forever: un nano barbuto con le pellicce accanto a un orso di notte, mentre un martello blu e luminoso vola sopra di loro",
      "Fotograma de la cinemática de World of Warcraft: Forever: un enano barbudo con pieles junto a un oso de noche, mientras un martillo azul y luminoso vuela sobre ellos",
    ),
  ),
  newsLaunchDay: cover(
    "/media/news-launch-day.webp",
    n(
      "World of Warcraft: Forever screenshot: three Horde players around a campfire beside a tent on red earth at sunset, with an orc tower behind them",
      "Screenshot di World of Warcraft: Forever: tre giocatori dell'Orda intorno a un fuoco da campo accanto a una tenda, sulla terra rossa al tramonto, con una torre orchesca dietro",
      "Captura de World of Warcraft: Forever: tres jugadores de la Horda alrededor de una hoguera junto a una tienda, sobre tierra roja al atardecer, con una torre orca detrás",
    ),
  ),
  newsTaldramir: cover(
    "/media/news-taldramir.webp",
    n(
      "World of Warcraft: Forever screenshot of Ashenvale with the new lighting: a forest path under tall trees, crossed by shafts of light",
      "Screenshot di World of Warcraft: Forever di Ashenvale con la nuova illuminazione: un sentiero nel bosco sotto alberi altissimi, attraversato da fasci di luce",
      "Captura de World of Warcraft: Forever de Ashenvale con la nueva iluminación: un sendero en el bosque bajo árboles altísimos, atravesado por haces de luz",
    ),
  ),
  newsEveGuides: cover(
    "/media/news-eve-guides.webp",
    n(
      "World of Warcraft: Forever cinematic still: a gigantic tree rises above misty mountains at night, crossed by glowing blue streams",
      "Fotogramma del cinematic di World of Warcraft: Forever: un albero gigantesco si alza sopra montagne nella nebbia, di notte, attraversato da correnti blu luminose",
      "Fotograma de la cinemática de World of Warcraft: Forever: un árbol gigantesco se alza sobre montañas entre la niebla, de noche, atravesado por corrientes azules luminosas",
    ),
  ),
  newsKnownIssues: cover(
    "/media/news-known-issues.webp",
    n(
      "World of Warcraft: Forever screenshot of Dalaran at sunset: a stone road leads to white towers with pointed spires, among pines and red-leaved trees",
      "Screenshot di World of Warcraft: Forever di Dalaran al tramonto: una strada di pietra porta a torri bianche dalle guglie appuntite, fra pini e alberi rossi",
      "Captura de World of Warcraft: Forever de Dalaran al atardecer: un camino de piedra lleva a torres blancas de agujas afiladas, entre pinos y árboles rojos",
    ),
  ),
  newsDayTwo: cover(
    "/media/news-day-two.webp",
    n(
      "World of Warcraft: Forever screenshot of the new water: ships moored at wooden piers in front of a white city, with waves in the foreground",
      "Screenshot di World of Warcraft: Forever della nuova acqua: navi ormeggiate ai pontili di legno davanti a una città bianca, con le onde in primo piano",
      "Captura de World of Warcraft: Forever del agua nueva: barcos amarrados a muelles de madera ante una ciudad blanca, con olas en primer plano",
    ),
  ),
  newsLordaeronQuests: cover(
    "/media/news-lordaeron-quests.webp",
    n(
      "World of Warcraft: Forever screenshot of the Ruins of Lordaeron dungeon: an abomination among ruined stone walls and pines under a green sky",
      "Screenshot di World of Warcraft: Forever del dungeon Ruins of Lordaeron: un abominio fra mura di pietra in rovina e pini sotto un cielo verde",
      "Captura de World of Warcraft: Forever de la mazmorra Ruins of Lordaeron: una abominación entre muros de piedra en ruinas y pinos bajo un cielo verde",
    ),
  ),
  newsRulesetsVideo: cover(
    "/media/news-rulesets-video.webp",
    n(
      "World of Warcraft: Forever screenshot of Darnassus with the new lighting: a character sits on a stone terrace before a pool, domed pavilions and violet trees",
      "Screenshot di World of Warcraft: Forever di Darnassus con la nuova illuminazione: un personaggio seduto su una terrazza di pietra davanti a una vasca, padiglioni a cupola e alberi viola",
      "Captura de World of Warcraft: Forever de Darnassus con la nueva iluminación: un personaje sentado en una terraza de piedra ante un estanque, pabellones con cúpula y árboles violetas",
    ),
  ),
  /** fotogramma 3 del filmato di lancio: news sui ritocchi alle classi del 10/11 */
  newsClassTuning: cover(
    "/media/news-class-tuning.webp",
    n(
      "Still from the World of Warcraft: Forever launch cinematic: two travellers, one of them a bear, climb a snowy mountain slope in a blizzard",
      "Fotogramma del filmato di lancio di World of Warcraft: Forever: due viaggiatori, uno dei quali è un orso, risalgono un pendio innevato nella tormenta",
      "Fotograma de la cinemática de lanzamiento de World of Warcraft: Forever: dos viajeros, uno de ellos un oso, suben una ladera nevada en plena ventisca",
    ),
  ),
  /** Drowned City 062: news su XP dei dungeon e oro delle missioni */
  newsDungeonXpGold: cover(
    "/media/news-dungeon-xp-gold.webp",
    n(
      "World of Warcraft: Forever screenshot of the Drowned City dungeon: a dead tree and wrecked wooden huts on a sunny shore",
      "Screenshot di World of Warcraft: Forever del dungeon Drowned City: un albero secco e capanne di legno in rovina su una riva assolata",
      "Captura de World of Warcraft: Forever de la mazmorra Drowned City: un árbol seco y chozas de madera en ruinas en una orilla soleada",
    ),
  ),
  /** Riverglades 035: news sul bilanciamento delle fazioni sul PvP */
  newsFactionBalance: cover(
    "/media/news-faction-balance.webp",
    n(
      "World of Warcraft: Forever screenshot of the Riverglades: a stone watchtower on a rocky bluff above a river, among wooded hills",
      "Screenshot di World of Warcraft: Forever delle Riverglades: una torre di guardia di pietra su uno sperone di roccia sopra un fiume, fra colline boscose",
      "Captura de World of Warcraft: Forever de los Riverglades: una atalaya de piedra sobre un peñasco junto a un río, entre colinas boscosas",
    ),
  ),
  /** Barrow Deeps 077: news sulle interviste agli sviluppatori sulle incursioni */
  newsRaidsInterviews: cover(
    "/media/news-raids-interviews.webp",
    n(
      "World of Warcraft: Forever screenshot of the Barrow Deeps raid: an icy blue cavern with hanging stalactites and a frozen pool",
      "Screenshot di World of Warcraft: Forever dell'incursione Barrow Deeps: una caverna di ghiaccio azzurro con stalattiti e uno specchio d'acqua gelato",
      "Captura de World of Warcraft: Forever de la banda Cavernas del Túmulo: una caverna de hielo azul con estalactitas y un estanque helado",
    ),
  ),
  /** fotogramma 2 del filmato di lancio: news sulla prima settimana */
  newsFirstWeek: cover(
    "/media/news-first-week.webp",
    n(
      "Still from the World of Warcraft: Forever launch cinematic: a huge shadowy figure looms over dark mountains crossed by glowing blue streams",
      "Fotogramma del filmato di lancio di World of Warcraft: Forever: un'enorme figura d'ombra incombe su montagne scure attraversate da scie azzurre luminose",
      "Fotograma de la cinemática de lanzamiento de World of Warcraft: Forever: una enorme figura en sombra se alza sobre montañas oscuras surcadas por ríos de luz azul",
    ),
  ),
  /** Riverglades 039: news sui numeri ufficiali del 17/11 (15 milioni di personaggi) */
  newsRecordNumbers: cover(
    "/media/news-record-numbers.webp",
    n(
      "World of Warcraft: Forever screenshot of a Riverglades town: a stone statue of a rider in a cobbled square between red-roofed houses",
      "Screenshot di World of Warcraft: Forever di un paese delle Riverglades: la statua di pietra di un cavaliere in una piazza lastricata fra case dai tetti rossi",
      "Captura de World of Warcraft: Forever de un pueblo de Riverglades: la estatua de piedra de un jinete en una plaza empedrada entre casas de tejados rojos",
    ),
  ),
  /** Hall of Thanes 053: news su Blackmaw Hold, XP nei dungeon ed economia (13-18/11) */
  newsBlackmawEconomy: cover(
    "/media/news-blackmaw-economy.webp",
    n(
      "World of Warcraft: Forever screenshot of the Hall of Thanes dungeon: a dark stone hall with statues, blue lamps and a throne at the far end",
      "Screenshot di World of Warcraft: Forever del dungeon Hall of Thanes: una sala di pietra buia con statue, lampade azzurre e un trono in fondo",
      "Captura de World of Warcraft: Forever de la mazmorra Hall of Thanes: una sala de piedra oscura con estatuas, lámparas azules y un trono al fondo",
    ),
  ),
  /** Zephras 042: news sugli hotfix del 13-19/11 */
  newsHotfixesNov13: cover(
    "/media/news-hotfixes-nov-13-19.webp",
    n(
      "World of Warcraft: Forever screenshot of Zephras Isle: houses with blue roofs and a tall white tower in a golden haze",
      "Screenshot di World of Warcraft: Forever di Zephras Isle: case dai tetti azzurri e un'alta torre bianca in una foschia dorata",
      "Captura de World of Warcraft: Forever de Zephras Isle: casas de tejados azules y una alta torre blanca entre una bruma dorada",
    ),
  ),
  /** Riverglades 040: news sui podcast 7 e 8 e sul racconto "Cost of Honor" */
  newsPodcasts78: cover(
    "/media/news-podcasts-7-8.webp",
    n(
      "World of Warcraft: Forever screenshot of the Riverglades at sunset: a calm river between green hills and broad trees",
      "Screenshot di World of Warcraft: Forever delle Riverglades al tramonto: un fiume calmo fra colline verdi e alberi dalle chiome larghe",
      "Captura de World of Warcraft: Forever de Riverglades al atardecer: un río en calma entre colinas verdes y árboles frondosos",
    ),
  ),
  /** Skywatch 023: news sul video Blizzard dei gradi PvP (Honor e Rank Points) del 18/11 */
  newsPvpRanksVideo: cover(
    "/media/news-pvp-ranks-video.webp",
    n(
      "World of Warcraft: Forever screenshot of Skywatch: a tall hide tent with carved wooden poles on a grassy plateau under a blue sky",
      "Screenshot di World of Warcraft: Forever di Skywatch: un'alta tenda di pelli con pali di legno intagliato su un altopiano erboso sotto un cielo azzurro",
      "Captura de World of Warcraft: Forever de Skywatch: una alta tienda de pieles con postes de madera tallada en una meseta de hierba bajo un cielo azul",
    ),
  ),
  /** Darkshore 049: news sugli hotfix del 25/11 (Druido Balance, Alterac Valley) */
  newsHotfixesNov25: cover(
    "/media/news-hotfixes-nov-25.webp",
    n(
      "World of Warcraft: Forever screenshot of Darkshore: a misty beach at sunset with a pink sun over the sea, twisted trees and a small campfire on the sand",
      "Screenshot di World of Warcraft: Forever di Darkshore: una spiaggia nella nebbia al tramonto con un sole rosa sul mare, alberi contorti e un piccolo fuoco sulla sabbia",
      "Captura de World of Warcraft: Forever de Darkshore: una playa entre la niebla al atardecer con un sol rosado sobre el mar, árboles retorcidos y una pequeña hoguera en la arena",
    ),
  ),
  /** Tirisfal Glades 050: news sul PTR di WoW Forever comparso nel launcher (30/11) */
  newsPtrLauncher: cover(
    "/media/news-ptr-launcher.webp",
    n(
      "World of Warcraft: Forever screenshot of Tirisfal Glades: a village with a clock tower among dark pines, under a hazy green sky",
      "Screenshot di World of Warcraft: Forever di Tirisfal Glades: un villaggio con una torre dell'orologio fra pini scuri, sotto un cielo verde e velato",
      "Captura de World of Warcraft: Forever de Tirisfal Glades: una aldea con una torre del reloj entre pinos oscuros, bajo un cielo verde y brumoso",
    ),
  ),
  /** New Water 007: news sul nuovo executive producer di WoW (nota di Blizzard del 30/11) */
  newsExecutiveProducer: cover(
    "/media/news-executive-producer.webp",
    n(
      "World of Warcraft: Forever screenshot of the new water: a green sea at sunrise, with a stone tower on the cliffs and a lighthouse in the mist",
      "Screenshot di World of Warcraft: Forever della nuova acqua: un mare verde all'alba, con una torre di pietra sulle scogliere e un faro nella foschia",
      "Captura de World of Warcraft: Forever del agua nueva: un mar verde al amanecer, con una torre de piedra en los acantilados y un faro entre la bruma",
    ),
  ),
  /** Barrow Deeps 079: news sul video Blizzard delle prime incursioni (1/12) */
  newsFirstRaidsVideo: cover(
    "/media/news-first-raids-video.webp",
    n(
      "World of Warcraft: Forever screenshot of the Barrow Deeps raid: a dark cavern of giant mushrooms hung with glowing orange lanterns and cobwebs",
      "Screenshot di World of Warcraft: Forever dell'incursione Barrow Deeps: una caverna buia di funghi giganti con lanterne arancioni accese e ragnatele",
      "Captura de World of Warcraft: Forever de la banda Barrow Deeps: una caverna oscura de setas gigantes con farolillos naranjas encendidos y telarañas",
    ),
  ),
  /** Hyjal 025: news sull'articolo Blizzard delle incursioni dal 9/12 (3/12) */
  newsRaidsGoLive: cover(
    "/media/news-raids-go-live.webp",
    n(
      "World of Warcraft: Forever screenshot of Mount Hyjal: a pagoda-roofed building beside a glowing pool under giant purple trees, with dragons in the sky",
      "Screenshot di World of Warcraft: Forever del Mount Hyjal: un edificio con tetti a pagoda accanto a uno specchio d'acqua luminoso sotto alberi viola giganti, con draghi in cielo",
      "Captura de World of Warcraft: Forever del Mount Hyjal: un edificio con tejados de pagoda junto a un estanque luminoso bajo árboles morados gigantes, con dragones en el cielo",
    ),
  ),
  /** Zephras 045: news sul bilanciamento delle classi del 4 e 7/12 */
  newsClassTuningDec4: cover(
    "/media/news-class-tuning-dec-4.webp",
    n(
      "World of Warcraft: Forever screenshot of Zephras: a night elf building with a curved wooden roof beside a stone path, under pale blue trees",
      "Screenshot di World of Warcraft: Forever di Zephras: un edificio elfico dal tetto di legno ricurvo accanto a un sentiero di pietra, sotto alberi azzurri",
      "Captura de World of Warcraft: Forever de Zephras: un edificio élfico con tejado curvo de madera junto a un camino de piedra, bajo árboles azulados",
    ),
  ),
  /** Barrow Deeps 104: news sul podcast 9 (incursioni, blocchi, Onyxia, bastone leggendario) */
  newsPodcast9: cover(
    "/media/news-podcast-9.webp",
    n(
      "World of Warcraft: Forever screenshot of Barrow Deeps: a cave hung with giant spider webs, lit by torches and glowing mushrooms",
      "Screenshot di World of Warcraft: Forever di Barrow Deeps: una grotta coperta di enormi ragnatele, illuminata da torce e funghi luminosi",
      "Captura de World of Warcraft: Forever de Barrow Deeps: una cueva cubierta de enormes telarañas, iluminada por antorchas y setas brillantes",
    ),
  ),
  /** Lordaeron 048: news sugli hotfix del 7/12 */
  newsHotfixesDec7: cover(
    "/media/news-hotfixes-dec-7.webp",
    n(
      "World of Warcraft: Forever screenshot of a Lordaeron dungeon: a dry stone fountain and a lit street lamp in a courtyard under a green night sky",
      "Screenshot di World of Warcraft: Forever di un dungeon di Lordaeron: una fontana di pietra e un lampione acceso in un cortile sotto un cielo notturno verde",
      "Captura de World of Warcraft: Forever de una mazmorra de Lordaeron: una fuente de piedra y una farola encendida en un patio bajo un cielo nocturno verde",
    ),
  ),
  /** Hyjal 032: news sul racconto The Road to Eternity */
  newsRoadToEternity: cover(
    "/media/news-road-to-eternity.webp",
    n(
      "World of Warcraft: Forever screenshot of Mount Hyjal at night: a purple moon over dead trees and a glowing green pool",
      "Screenshot di World of Warcraft: Forever del Mount Hyjal di notte: una luna viola sopra alberi spogli e una pozza verde luminosa",
      "Captura de World of Warcraft: Forever del monte Hyjal de noche: una luna morada sobre árboles secos y una charca verde brillante",
    ),
  ),
  /** Zephras 046: news sui numeri 2026 di Blizzard e il BlizzCon 2028 */
  newsNumbers2026: cover(
    "/media/news-numbers-2026.webp",
    n(
      "World of Warcraft: Forever screenshot of Zephras Isle: a tall stone tower with teal decorations beside a cobbled road and houses with teal roofs",
      "Screenshot di World of Warcraft: Forever di Zephras Isle: un'alta torre di pietra con decorazioni verde acqua accanto a una strada lastricata e a case dai tetti verde acqua",
      "Captura de World of Warcraft: Forever de Zephras Isle: una alta torre de piedra con adornos turquesa junto a un camino empedrado y casas de tejados turquesa",
    ),
  ),
  /** Zephras 048: news sugli hotfix dell'8/12 */
  newsHotfixesDec8: cover(
    "/media/news-hotfixes-dec-8.webp",
    n(
      "World of Warcraft: Forever screenshot of Zephras Isle: green terraced hills with a pagoda and standing stones, misty towers in the distance and purple birds in the grass",
      "Screenshot di World of Warcraft: Forever di Zephras Isle: colline verdi a terrazze con una pagoda e pietre erette, torri nella nebbia sullo sfondo e uccelli viola nell'erba",
      "Captura de World of Warcraft: Forever de Zephras Isle: colinas verdes en terrazas con una pagoda y piedras erguidas, torres entre la niebla al fondo y aves moradas en la hierba",
    ),
  ),
  /** Hyjal 030: news sull'apertura delle incursioni e il world first di Hyjal Summit */
  newsRaidsLive: cover(
    "/media/news-raids-live.webp",
    n(
      "World of Warcraft: Forever screenshot of Mount Hyjal at night: a ruined stone tower among dead pines under a green sky with a green moon and a flying dragon",
      "Screenshot di World of Warcraft: Forever del Mount Hyjal di notte: una torre di pietra in rovina tra pini secchi sotto un cielo verde con una luna verde e un drago in volo",
      "Captura de World of Warcraft: Forever del Mount Hyjal de noche: una torre de piedra en ruinas entre pinos secos bajo un cielo verde con una luna verde y un dragón en vuelo",
    ),
  ),
  /** Zephras 050: news sugli hotfix del 9/12 */
  newsHotfixesDec9: cover(
    "/media/news-hotfixes-dec-9.webp",
    n(
      "World of Warcraft: Forever screenshot of Zephras Isle: tall mossy cliffs above a calm lake, long-legged birds on the grass and a white tower in the mist",
      "Screenshot di World of Warcraft: Forever di Zephras Isle: alte scogliere coperte di muschio sopra un lago calmo, uccelli dalle zampe lunghe sull'erba e una torre bianca nella nebbia",
      "Captura de World of Warcraft: Forever de Zephras Isle: altos acantilados con musgo sobre un lago tranquilo, aves de patas largas en la hierba y una torre blanca entre la niebla",
    ),
  ),
  /** Barrow Deeps 083: news sulle incursioni rese più facili il 10/12 */
  newsRaidNerfs: cover(
    "/media/news-raid-nerfs-dec-10.webp",
    n(
      "World of Warcraft: Forever screenshot of Barrow Deeps: a dark cave with glowing purple crystals, furry creatures and a hut among giant roots",
      "Screenshot di World of Warcraft: Forever di Barrow Deeps: una grotta buia con cristalli viola luminosi, creature pelose e una capanna tra radici giganti",
      "Captura de World of Warcraft: Forever de Barrow Deeps: una cueva oscura con cristales morados brillantes, criaturas peludas y una cabaña entre raíces gigantes",
    ),
  ),
  /** Riverglades 037 (ritaglio sul relitto): news sul podcast 10 */
  newsPodcast10: cover(
    "/media/news-podcast-10.webp",
    n(
      "World of Warcraft: Forever screenshot of the Riverglades: the wreck of a sailing ship on the shore at sunset, below rounded hills",
      "Screenshot di World of Warcraft: Forever delle Riverglades: il relitto di un veliero sulla riva al tramonto, sotto colline arrotondate",
      "Captura de World of Warcraft: Forever de las Riverglades: los restos de un velero en la orilla al atardecer, bajo colinas redondeadas",
    ),
  ),
  /** Barrow Deeps 082: news sul video Dungeon Dynamics */
  newsDungeonDynamics: cover(
    "/media/news-dungeon-dynamics.webp",
    n(
      "World of Warcraft: Forever screenshot of Barrow Deeps: two furbolgs guard a round wooden door carved into a dark cavern lit by a small campfire",
      "Screenshot di World of Warcraft: Forever di Barrow Deeps: due furbolg fanno la guardia a una porta di legno rotonda scavata in una caverna buia, illuminata da un piccolo fuoco",
      "Captura de World of Warcraft: Forever de Barrow Deeps: dos furbolgs custodian una puerta redonda de madera en una caverna oscura iluminada por una pequeña hoguera",
    ),
  ),
  /** New Water 008: news sul teaser dell'incursione pirata da 10 (podcast 9, 3/12) */
  newsPirateRaidTeaser: cover(
    "/media/news-pirate-raid-teaser.webp",
    n(
      "World of Warcraft: Forever screenshot of New Water: open sea glittering under a low sun, with rocky cliffs and distant towers in the mist",
      "Screenshot di World of Warcraft: Forever di New Water: mare aperto che luccica sotto un sole basso, con scogliere e torri lontane nella nebbia",
      "Captura de World of Warcraft: Forever de New Water: mar abierto que brilla bajo un sol bajo, con acantilados y torres lejanas entre la niebla",
    ),
  ),
  /** Lordaeron 047: news sugli hotfix del 3/12 (Dire Maul, Paladino, Stratholme) */
  newsHotfixesDec3: cover(
    "/media/news-hotfixes-dec-3.webp",
    n(
      "World of Warcraft: Forever screenshot of a Lordaeron dungeon: a stone statue in a ruined courtyard under a green, misty sky",
      "Screenshot di World of Warcraft: Forever di un dungeon di Lordaeron: una statua di pietra in un cortile in rovina sotto un cielo verde e nebbioso",
      "Captura de World of Warcraft: Forever de una mazmorra de Lordaeron: una estatua de piedra en un patio en ruinas bajo un cielo verde y brumoso",
    ),
  ),
  /** Drowned City 064: news sugli hotfix del 1/12 (più vita dalla Stamina, nemici più forti) */
  newsHotfixesDec1: cover(
    "/media/news-hotfixes-dec-1.webp",
    n(
      "World of Warcraft: Forever screenshot of the Drowned City dungeon: a giant crab on a sandy shore beside a huge ribcage, under a rock arch with the sun behind it",
      "Screenshot di World of Warcraft: Forever del dungeon Drowned City: un granchio gigante su una riva sabbiosa accanto a una grande gabbia toracica, sotto un arco di roccia con il sole alle spalle",
      "Captura de World of Warcraft: Forever de la mazmorra Drowned City: un cangrejo gigante en una orilla de arena junto a un gran costillar, bajo un arco de roca con el sol detrás",
    ),
  ),
  /** Shendralas 024: news sulla cassa del Tribute di Dire Maul (prove di Wowhead del 28/11) */
  newsDireMaulTribute: cover(
    "/media/news-dire-maul-tribute.webp",
    n(
      "World of Warcraft: Forever screenshot of the Shendralas zone: a misty forest pond at dusk, with fish drying on spears and a torch planted in the grass",
      "Screenshot di World of Warcraft: Forever della zona di Shendralas: uno stagno nella foresta avvolto dalla nebbia al crepuscolo, con pesci infilzati su lance e una torcia piantata nell'erba",
      "Captura de World of Warcraft: Forever de la zona de Shendralas: un estanque del bosque entre la niebla al anochecer, con peces ensartados en lanzas y una antorcha clavada en la hierba",
    ),
  ),
  /** City of Dalaran 074: news sul video "Class Utility For Groups" (23/11) */
  newsClassUtilityVideo: cover(
    "/media/news-class-utility-video.webp",
    n(
      "World of Warcraft: Forever screenshot of the City of Dalaran dungeon: robed casters with glowing hands around a purple ritual circle, skeletons on the stone floor",
      "Screenshot di World of Warcraft: Forever del dungeon City of Dalaran: incantatori in tunica con le mani luminose attorno a un cerchio rituale viola, scheletri sul pavimento di pietra",
      "Captura de World of Warcraft: Forever de la mazmorra City of Dalaran: lanzadores con túnica y manos brillantes alrededor de un círculo ritual morado, esqueletos en el suelo de piedra",
    ),
  ),
  /** Zephras 049: news sul fumetto "Al'Aketh Rising" (24/11) */
  newsAlAkethComic: cover(
    "/media/news-al-aketh-comic.webp",
    n(
      "World of Warcraft: Forever screenshot of Zephras Isle: a wooden jetty on a green lagoon, misty peaks on the left and a white spire in the haze",
      "Screenshot di World of Warcraft: Forever di Zephras Isle: un pontile di legno su una laguna verde, picchi nella nebbia a sinistra e una guglia bianca nella foschia",
      "Captura de World of Warcraft: Forever de Zephras Isle: un embarcadero de madera en una laguna verde, picos entre la niebla a la izquierda y una aguja blanca en la bruma",
    ),
  ),
  /** Shaper's Terrace 068: news sugli hotfix del 20/11 (reset dei dungeon a 5 all'ora) */
  newsHotfixesNov20: cover(
    "/media/news-hotfixes-nov-20.webp",
    n(
      "World of Warcraft: Forever screenshot of The Shaper's Terrace dungeon: vine-covered stone gates among giant ferns and glowing yellow crystals under a green sky",
      "Screenshot di World of Warcraft: Forever del dungeon The Shaper's Terrace: portali di pietra coperti di rampicanti fra felci giganti e cristalli gialli luminosi sotto un cielo verde",
      "Captura de World of Warcraft: Forever de la mazmorra The Shaper's Terrace: portones de piedra cubiertos de enredaderas entre helechos gigantes y cristales amarillos brillantes bajo un cielo verde",
    ),
  ),
  /** Excavation Site 055: news sui World Buffs tolti alle schermate di caricamento (bug del 22/11) */
  newsWorldBuffsBug: cover(
    "/media/news-world-buffs-bug.webp",
    n(
      "World of Warcraft: Forever screenshot of the Excavation Site dungeon in the Wetlands: fossil bones in tall marsh grass at dusk, with flat-topped trees and rocks behind",
      "Screenshot di World of Warcraft: Forever del dungeon Excavation Site nelle Wetlands: ossa fossili nell'erba alta di palude al crepuscolo, con alberi dalla chioma piatta e rocce sullo sfondo",
      "Captura de World of Warcraft: Forever de la mazmorra Excavation Site en Wetlands: huesos fósiles entre la hierba alta del pantano al anochecer, con árboles de copa plana y rocas al fondo",
    ),
  ),
  /** Timbermaw Hold 057: news sugli hotfix del 23/11 (World Buffs, Mortal Strike, Uldaman) */
  newsHotfixesNov23: cover(
    "/media/news-hotfixes-nov-23.webp",
    n(
      "World of Warcraft: Forever screenshot of the Timbermaw Hold dungeon: a furbolg on a wooden fishing dock in a dark lake, among autumn trees with red and orange leaves under a blue evening sky",
      "Screenshot di World of Warcraft: Forever del dungeon Timbermaw Hold: un furbolg su un pontile di legno da pesca in un lago scuro, fra alberi autunnali dalle foglie rosse e arancioni sotto un cielo blu di sera",
      "Captura de World of Warcraft: Forever de la mazmorra Timbermaw Hold: un furbolg en un embarcadero de pesca de madera en un lago oscuro, entre árboles otoñales de hojas rojas y naranjas bajo un cielo azul de atardecer",
    ),
  ),
  /** guida a Barrow Deeps: immagine ufficiale di Blizzard News (11/12/2026) */
  guideBarrowDeeps: cover(
    "/media/cover-barrow-deeps.webp",
    n(
      "World of Warcraft: Forever screenshot of the Barrow Deeps raid: a dark blue cave with snow, stalactites and a glowing pool of water",
      "Screenshot di World of Warcraft: Forever dell'incursione Barrow Deeps: una grotta blu scuro con neve, stalattiti e una pozza d'acqua luminosa",
      "Captura de World of Warcraft: Forever de la banda Barrow Deeps: una cueva azul oscura con nieve, estalactitas y un estanque de agua luminosa",
    ),
  ),
  /** guida a Hyjal Summit: immagine ufficiale di Blizzard News (11/12/2026) */
  guideHyjalSummit: cover(
    "/media/cover-hyjal-summit.webp",
    n(
      "World of Warcraft: Forever screenshot of the Hyjal Summit raid: a ruined elven tower and a stone arch among pines, against a pink sunset",
      "Screenshot di World of Warcraft: Forever dell'incursione Hyjal Summit: una torre elfica in rovina e un arco di pietra tra i pini, contro un tramonto rosa",
      "Captura de World of Warcraft: Forever de la banda Hyjal Summit: una torre élfica en ruinas y un arco de piedra entre pinos, contra un atardecer rosa",
    ),
  ),
  /** guida a Onyxia's Lair: immagine ufficiale di Blizzard News (11/12/2026) */
  guideOnyxia: cover(
    "/media/cover-onyxias-lair.webp",
    n(
      "World of Warcraft: Forever screenshot of Onyxia's Lair: the black dragon asleep at the centre of a cave crossed by cracks of lava",
      "Screenshot di World of Warcraft: Forever di Onyxia's Lair: il drago nero addormentato al centro di una caverna attraversata da crepe di lava",
      "Captura de World of Warcraft: Forever de Onyxia's Lair: la dragona negra dormida en el centro de una caverna cruzada por grietas de lava",
    ),
  ),
  /** news sulle statistiche di Taldramir: immagine ufficiale di Blizzard News (11/12/2026) */
  newsTaldramirStats: cover(
    "/media/news-taldramir-stats.webp",
    n(
      "World of Warcraft: Forever screenshot of Barrow Deeps: a cave of giant mushrooms with small orange lights in the dark",
      "Screenshot di World of Warcraft: Forever di Barrow Deeps: una grotta di funghi giganti con piccole luci arancioni nel buio",
      "Captura de World of Warcraft: Forever de Barrow Deeps: una cueva de setas gigantes con pequeñas luces naranjas en la oscuridad",
    ),
  ),
  /** news sul segreto The Dawn Waker: immagine ufficiale di Blizzard News (11/12/2026) */
  newsDawnWaker: cover(
    "/media/news-dawn-waker.webp",
    n(
      "World of Warcraft: Forever screenshot of Duskwood: a dark wood under a green sky, with the houses and the clock tower of Darkshire",
      "Screenshot di World of Warcraft: Forever di Duskwood: un bosco cupo sotto un cielo verde, con le case e la torre dell'orologio di Darkshire",
      "Captura de World of Warcraft: Forever de Duskwood: un bosque sombrío bajo un cielo verde, con las casas y la torre del reloj de Darkshire",
    ),
  ),
  /** news sui personaggi spariti: immagine ufficiale di Blizzard News (11/12/2026) */
  newsMissingCharacters: cover(
    "/media/news-missing-characters.webp",
    n(
      "World of Warcraft: Forever screenshot of an empty Skyborne village in Zephras: stone houses with blue roofs and a tower in the mist",
      "Screenshot di World of Warcraft: Forever di un villaggio deserto degli Skyborne a Zephras: case di pietra con tetti azzurri e una torre nella nebbia",
      "Captura de World of Warcraft: Forever de una aldea vacía de los Skyborne en Zephras: casas de piedra con tejados azules y una torre entre la niebla",
    ),
  ),
  /** news sul video The Flow of Combat: immagine ufficiale di Blizzard News (11/12/2026) */
  newsFlowOfCombat: cover(
    "/media/news-flow-of-combat.webp",
    n(
      "World of Warcraft: Forever screenshot of Barrow Deeps: two guards in front of a round wooden door, in a cave of roots",
      "Screenshot di World of Warcraft: Forever di Barrow Deeps: due guardie davanti a una porta rotonda di legno, in una grotta di radici",
      "Captura de World of Warcraft: Forever de Barrow Deeps: dos guardias ante una puerta redonda de madera, en una cueva de raíces",
    ),
  ),
  /** news sulla prova gratuita: immagine ufficiale di Blizzard News (13/12/2026) */
  newsFreeTrial: cover(
    "/media/news-free-trial.webp",
    n(
      "World of Warcraft: Forever screenshot: a red-bearded dwarf in simple starting clothes stands on a frozen lake among snowy pines",
      "Screenshot di World of Warcraft: Forever: un nano dalla barba rossa, con i semplici abiti di partenza, su un lago ghiacciato tra i pini innevati",
      "Captura de World of Warcraft: Forever: un enano de barba roja, con la ropa sencilla del principio, sobre un lago helado entre pinos nevados",
    ),
  ),
  /** news sulle modifiche alle classi del 15/12: immagine ufficiale di Blizzard News (12/12/2026) */
  newsClassTuningDec15: cover(
    "/media/news-class-tuning-dec-15.webp",
    n(
      "World of Warcraft: Forever art: a group of adventurers of different classes around a campfire at night, with a giant tree in the background",
      "Illustrazione di World of Warcraft: Forever: un gruppo di avventurieri di classi diverse attorno a un falò di notte, con un albero gigante sullo sfondo",
      "Ilustración de World of Warcraft: Forever: un grupo de aventureros de distintas clases alrededor de una hoguera de noche, con un árbol gigante al fondo",
    ),
  ),
  /** news sul bottino delle incursioni rivisto: immagine ufficiale di Blizzard News (12/12/2026) */
  newsRaidLootUpdate: cover(
    "/media/news-raid-loot-update.webp",
    n(
      "World of Warcraft: Forever screenshot of Barrow Deeps: purple crystals glowing beside a path in a dark cave",
      "Screenshot di World of Warcraft: Forever di Barrow Deeps: cristalli viola luminosi accanto a un sentiero in una grotta buia",
      "Captura de World of Warcraft: Forever de Barrow Deeps: cristales morados que brillan junto a un sendero en una cueva oscura",
    ),
  ),
  /** news sul PTR della patch 1.60.2: immagine ufficiale di Blizzard News 24307308 (16/12/2026) */
  newsPtrOpen: cover(
    "/media/news-ptr-open.webp",
    n(
      "World of Warcraft: Forever screenshot: a stone gateway with lit torches, opening onto a bay with palm trees",
      "Screenshot di World of Warcraft: Forever: un portale di pietra con le torce accese, che si apre su una baia con le palme",
      "Captura de World of Warcraft: Forever: un portal de piedra con antorchas encendidas, que se abre a una bahía con palmeras",
    ),
  ),
  /** news su Umbrinoth, boss segreto di Barrow Deeps: immagine ufficiale di Blizzard News 24307308 (16/12/2026) */
  newsUmbrinoth: cover(
    "/media/news-umbrinoth.webp",
    n(
      "World of Warcraft: Forever screenshot: a carved troll stone arch on red ground, with the sea behind it, in the Darkspear Islands battleground",
      "Screenshot di World of Warcraft: Forever: un arco troll di pietra scolpita su terra rossa, con il mare dietro, nel campo di battaglia Darkspear Islands",
      "Captura de World of Warcraft: Forever: un arco trol de piedra tallada sobre tierra roja, con el mar detrás, en el campo de batalla Darkspear Islands",
    ),
  ),
  /** news sugli hotfix del 15/12: immagine ufficiale di Blizzard News 24307308 (16/12/2026) */
  newsHotfixesDec15: cover(
    "/media/news-hotfixes-dec-15.webp",
    n(
      "World of Warcraft: Forever screenshot: a shaded grassy hill with a ruined stone tower, with a red shore and the sea in the distance",
      "Screenshot di World of Warcraft: Forever: una collina erbosa in ombra con una torre di pietra in rovina, e in lontananza una riva rossa e il mare",
      "Captura de World of Warcraft: Forever: una colina de hierba en sombra con una torre de piedra en ruinas, y a lo lejos una orilla roja y el mar",
    ),
  ),
  /** news sulle riduzioni alle incursioni del 16/12: immagine ufficiale di Blizzard News 24307308 (16/12/2026) */
  newsRaidNerfsDec16: cover(
    "/media/news-raid-nerfs-dec-16.webp",
    n(
      "World of Warcraft: Forever screenshot: red hills with troll stone towers, and a Horde zeppelin in the sky",
      "Screenshot di World of Warcraft: Forever: colline rosse con torri troll di pietra, e uno zeppelin dell'Orda nel cielo",
      "Captura de World of Warcraft: Forever: colinas rojas con torres trol de piedra, y un zepelín de la Horda en el cielo",
    ),
  ),
  /** news sul set di regole Hardcore dal 4/2: immagine ufficiale di Blizzard News 24307308 (17/12/2026) */
  newsHardcoreFeb4: cover(
    "/media/news-hardcore-february-4.webp",
    n(
      "World of Warcraft: Forever screenshot: cracked red earth with carved troll stone ruins, palm trees and a bay in the distance",
      "Screenshot di World of Warcraft: Forever: terra rossa spaccata con rovine troll di pietra scolpita, palme e una baia in lontananza",
      "Captura de World of Warcraft: Forever: tierra roja agrietada con ruinas trol de piedra tallada, palmeras y una bahía a lo lejos",
    ),
  ),
  /** news sugli hotfix del 16/12: immagine ufficiale di Blizzard News 24307308 (17/12/2026) */
  newsHotfixesDec16: cover(
    "/media/news-hotfixes-dec-16.webp",
    n(
      "World of Warcraft: Forever screenshot: a grassy hill with a blue-roofed cottage and palm trees, above a harbour with sailing ships",
      "Screenshot di World of Warcraft: Forever: una collina erbosa con una casetta dal tetto blu e delle palme, sopra un porto con velieri",
      "Captura de World of Warcraft: Forever: una colina de hierba con una casita de tejado azul y palmeras, sobre un puerto con veleros",
    ),
  ),
  /** news sugli hotfix del 17/12: immagine ufficiale di Blizzard News 24307308 (18/12/2026) */
  newsHotfixesDec17: cover(
    "/media/news-hotfixes-dec-17.webp",
    n(
      "World of Warcraft: Forever screenshot: red rock hills with palm trees and baobabs above a lagoon, a harbour with tall ships on the right",
      "Screenshot di World of Warcraft: Forever: colline di roccia rossa con palme e baobab sopra una laguna, a destra un porto con grandi velieri",
      "Captura de World of Warcraft: Forever: colinas de roca roja con palmeras y baobabs sobre una laguna, a la derecha un puerto con grandes veleros",
    ),
  ),
  /** news sul video di professioni e accampamenti: ritaglio stretto di Camping_Players_063 del pacco, mai usato per una news (18/12/2026) */
  newsProfessionsCampfireVideo: cover(
    "/media/news-professions-campfire-video.webp",
    n(
      "World of Warcraft: Forever screenshot: three adventurers around a campfire ringed with stones, in front of a large tent under the trees",
      "Screenshot di World of Warcraft: Forever: tre avventurieri attorno a un fuoco cerchiato di pietre, davanti a una grande tenda sotto gli alberi",
      "Captura de World of Warcraft: Forever: tres aventureros alrededor de una hoguera rodeada de piedras, ante una gran tienda bajo los árboles",
    ),
  ),
  /** news sul Temporary Economy Hold: immagine ufficiale di Blizzard News 24302071 (1/1/2027) */
  newsEconomyHold: cover(
    "/media/news-economy-hold.webp",
    n(
      "Official World of Warcraft: Forever image: a Skyborne character in green and brown clothes next to a wooden crate and a wicker basket, under blue wooden roofs",
      "Immagine ufficiale di World of Warcraft: Forever: un personaggio Skyborne in abiti verdi e marroni accanto a una cassa di legno e a una cesta di vimini, sotto tetti di legno azzurri",
      "Imagen oficial de World of Warcraft: Forever: un personaje Skyborne con ropa verde y marrón junto a una caja de madera y una cesta de mimbre, bajo tejados de madera azules",
    ),
  ),
  /** news sui premi di fine anno: immagine ufficiale di Blizzard News 24303862 (31/12/2026) */
  newsAwards2026: cover(
    "/media/news-awards-2026.webp",
    n(
      "Official World of Warcraft: Forever image: a fortress of spiked towers and stone walkways among rounded mountains, under a clear sky",
      "Immagine ufficiale di World of Warcraft: Forever: una fortezza di torri appuntite e passerelle di pietra tra monti arrotondati, sotto un cielo limpido",
      "Imagen oficial de World of Warcraft: Forever: una fortaleza de torres puntiagudas y pasarelas de piedra entre montañas redondeadas, bajo un cielo despejado",
    ),
  ),
  /** news sulla fine dello sviluppo di Wuber: immagine ufficiale di Blizzard News 24303862 (31/12/2026) */
  newsWuberFinal: cover(
    "/media/news-wuber-final.webp",
    n(
      "Official World of Warcraft: Forever image: a forest of huge trees in blue mist, with patches of light on the grass",
      "Immagine ufficiale di World of Warcraft: Forever: una foresta di alberi enormi nella nebbia blu, con chiazze di luce sull'erba",
      "Imagen oficial de World of Warcraft: Forever: un bosque de árboles enormes entre niebla azul, con manchas de luz sobre la hierba",
    ),
  ),
  /** news sull'addon Wuber: immagine ufficiale di Blizzard News 24303862 (30/12/2026) */
  newsWuber: cover(
    "/media/news-wuber-addon.webp",
    n(
      "Official World of Warcraft: Forever image: an adventurer in red and gold armour runs along a paved road among giant mushrooms, under a murky sky",
      "Immagine ufficiale di World of Warcraft: Forever: un personaggio in armatura rossa e oro corre su una strada lastricata tra funghi giganti, sotto un cielo torbido",
      "Imagen oficial de World of Warcraft: Forever: un personaje con armadura roja y dorada corre por un camino empedrado entre setas gigantes, bajo un cielo turbio",
    ),
  ),
  /** news sui danni nelle incursioni, terza settimana: immagine ufficiale di Blizzard News 24303009 (30/12/2026) */
  newsRaidDpsWeek3: cover(
    "/media/news-raid-dps-week-3.webp",
    n(
      "Official World of Warcraft: Forever image: a dark cave covered in giant spider webs, with glowing mushrooms and pale eggs along the wall",
      "Immagine ufficiale di World of Warcraft: Forever: una grotta buia coperta di ragnatele giganti, con funghi luminosi e uova chiare lungo la parete",
      "Imagen oficial de World of Warcraft: Forever: una cueva oscura cubierta de telarañas gigantes, con setas luminosas y huevos pálidos junto a la pared",
    ),
  ),
  /** news sul nuovo associate game director: immagine ufficiale di Blizzard News 24303862 (29/12/2026) */
  newsAssociateGameDirector: cover(
    "/media/news-associate-game-director.webp",
    n(
      "Official World of Warcraft: Forever image: a paved road winds through a green valley past a ruined house, towards a line of violet mountains",
      "Immagine ufficiale di World of Warcraft: Forever: una strada lastricata serpeggia in una valle verde, accanto a una casa in rovina, verso una fila di montagne viola",
      "Imagen oficial de World of Warcraft: Forever: un camino empedrado serpentea por un valle verde, junto a una casa en ruinas, hacia una hilera de montañas violetas",
    ),
  ),
  /** news sulla popolazione e il sorpasso dell'Alleanza: immagine ufficiale di Blizzard News 24307308 (27/12/2026) */
  newsPopulation: cover(
    "/media/news-population-alliance-horde.webp",
    n(
      "Official World of Warcraft: Forever image of the Darkspear Islands from above: a red, rocky island and a green, wooded one face each other, joined by a strip of land and a bridge",
      "Immagine ufficiale di World of Warcraft: Forever delle Darkspear Islands dall'alto: un'isola rossa e rocciosa e una verde e alberata si fronteggiano, unite da una lingua di terra e da un ponte",
      "Imagen oficial de World of Warcraft: Forever de las Darkspear Islands desde arriba: una isla roja y rocosa y otra verde y arbolada frente a frente, unidas por una lengua de tierra y un puente",
    ),
  ),
  /** news di Winter Veil e dei regali del 25/12: immagine ufficiale di Blizzard News 24315750 (24/12/2026) */
  newsWinterVeil: cover(
    "/media/news-winter-veil.webp",
    n(
      "Official World of Warcraft: Forever image: Greatfather Winter, with a long grey beard and a red coat, sits on a wooden throne next to a decorated tree and a pile of wrapped presents, with a goblin vendor in the background",
      "Immagine ufficiale di World of Warcraft: Forever: Greatfather Winter, con la lunga barba grigia e la giacca rossa, siede su un trono di legno accanto all'albero addobbato e a una pila di regali, con un venditore goblin sullo sfondo",
      "Imagen oficial de World of Warcraft: Forever: Greatfather Winter, con larga barba gris y abrigo rojo, sentado en un trono de madera junto al árbol adornado y un montón de regalos, con un vendedor goblin al fondo",
    ),
  ),
  /** news degli hotfix del 22/12 (consumabili, Arcanum of Rapidity): ritaglio dell'illustrazione dell'Alleanza del pacco (23/12/2026) */
  newsHotfixesDec22: cover(
    "/media/news-hotfixes-dec-22.webp",
    n(
      "Official World of Warcraft: Forever artwork: a warrior with sword and shield, an elf with a staff, an armoured dwarf and a small purple-haired spellcaster on a rocky ledge",
      "Illustrazione ufficiale di World of Warcraft: Forever: una guerriera con spada e scudo, un'elfa col bastone, un nano in armatura e una piccola incantatrice dai capelli viola su uno sperone di roccia",
      "Ilustración oficial de World of Warcraft: Forever: una guerrera con espada y escudo, una elfa con bastón, un enano con armadura y una pequeña hechicera de pelo morado sobre un saliente rocoso",
    ),
  ),
  /** news dei buff ai Maghi del 22/12: ritaglio dell'illustrazione dell'Orda del pacco (22/12/2026) */
  newsMageTuningDec22: cover(
    "/media/news-mage-tuning-dec-22.webp",
    n(
      "Official World of Warcraft: Forever artwork: a robed spellcaster with a crystal staff looks over a city by a lake at sunset, beside two Horde warriors",
      "Illustrazione ufficiale di World of Warcraft: Forever: un incantatore in veste rossa con un bastone di cristallo guarda una città sul lago al tramonto, accanto a due guerrieri dell'Orda",
      "Ilustración oficial de World of Warcraft: Forever: un lanzador de hechizos con túnica roja y bastón de cristal mira una ciudad junto al lago al atardecer, junto a dos guerreros de la Horda",
    ),
  ),
  /** news su WoW Token e boost: ritaglio di un fotogramma del filmato di lancio (22/12/2026) */
  newsNoWowTokenBoost: cover(
    "/media/news-no-wow-token-boost.webp",
    n(
      "World of Warcraft: Forever cinematic still: a traveller in a fur cloak walks with a bear towards a river across green plains and misty mountains",
      "Fotogramma del filmato di World of Warcraft: Forever: un viandante col mantello di pelliccia cammina con un orso verso un fiume, tra pianure verdi e montagne nella nebbia",
      "Fotograma del vídeo de World of Warcraft: Forever: un viajero con capa de piel camina con un oso hacia un río, entre llanuras verdes y montañas con niebla",
    ),
  ),
  /** news degli hotfix del 18/12 e della lettera del team: immagine ufficiale dell'articolo Blizzard News 24315820, ultima mai usata (19/12/2026) */
  newsHotfixesDec18: cover(
    "/media/news-hotfixes-dec-18.webp",
    n(
      "World of Warcraft: Forever screenshot: red desert with cacti and rock spires at sunset, with the gamepad controls shown in the middle of the screen",
      "Screenshot di World of Warcraft: Forever: deserto rosso con cactus e guglie di roccia al tramonto, con i comandi del gamepad al centro dello schermo",
      "Captura de World of Warcraft: Forever: desierto rojo con cactus y agujas de roca al atardecer, con los controles del mando en el centro de la pantalla",
    ),
  ),
  /** news sull'equipaggiamento PvP: Darkspear Islands, immagine ufficiale di Blizzard News (15/12/2026) */
  newsPvpGearBuff: cover(
    "/media/news-pvp-gear-buff.webp",
    n(
      "World of Warcraft: Forever screenshot of the Darkspear Islands battleground: a wooden pier leading to a wrecked sailing ship on a green shore",
      "Screenshot di World of Warcraft: Forever del campo di battaglia Darkspear Islands: un pontile di legno che porta a un veliero naufragato su una riva verde",
      "Captura de World of Warcraft: Forever del campo de batalla Darkspear Islands: un muelle de madera que lleva a un velero naufragado en una orilla verde",
    ),
  ),
  /** news sugli hotfix del 14/12: immagine ufficiale di Blizzard News (15/12/2026) */
  newsHotfixesDec14: cover(
    "/media/news-hotfixes-dec-14.webp",
    n(
      "World of Warcraft: Forever screenshot of a snowy valley with tall pines, where several characters fight along a dirt road",
      "Screenshot di World of Warcraft: Forever di una valle innevata con alti pini, dove diversi personaggi combattono lungo una strada sterrata",
      "Captura de World of Warcraft: Forever de un valle nevado con pinos altos, donde varios personajes luchan a lo largo de un camino de tierra",
    ),
  ),
  /** news sul prossimo grande aggiornamento: Darkspear Islands, immagine ufficiale di Blizzard News (15/12/2026) */
  newsMajorUpdate2027: cover(
    "/media/news-major-update-2027.webp",
    n(
      "World of Warcraft: Forever screenshot of a wooden bridge lined with large tusks, leading toward green hills under a bright sky",
      "Screenshot di World of Warcraft: Forever di un ponte di legno fiancheggiato da grandi zanne, che porta verso colline verdi sotto un cielo luminoso",
      "Captura de World of Warcraft: Forever de un puente de madera flanqueado por grandes colmillos, que lleva hacia colinas verdes bajo un cielo luminoso",
    ),
  ),
  /** news sugli hotfix dell'11/12: immagine ufficiale di Blizzard News (12/12/2026) */
  newsHotfixesDec11: cover(
    "/media/news-hotfixes-dec-11.webp",
    n(
      "World of Warcraft: Forever screenshot of a Horde camp: a wooden tower, a palisade and tents on a green meadow, with mountains behind",
      "Screenshot di World of Warcraft: Forever di un accampamento dell'Orda: una torre di legno, una palizzata e tende su un prato verde, con le montagne dietro",
      "Captura de World of Warcraft: Forever de un campamento de la Horda: una torre de madera, una empalizada y tiendas en un prado verde, con montañas detrás",
    ),
  ),
  /** news sul bottino che cambia con il giorno e la notte: immagine ufficiale di Blizzard News (11/12/2026) */
  newsRaidLootEffects: cover(
    "/media/news-raid-loot-effects.webp",
    n(
      "World of Warcraft: Forever screenshot of a beach at dusk: the low sun reflected on the sea, in the mist",
      "Screenshot di World of Warcraft: Forever di una spiaggia al crepuscolo: il sole basso riflesso sul mare, nella nebbia",
      "Captura de World of Warcraft: Forever de una playa al anochecer: el sol bajo reflejado en el mar, entre la niebla",
    ),
  ),
  /** Raid Hyjal 086: guida "cosa fare al livello 60" (3/12/2026) */
  level60: cover(
    "/media/cover-level-60.webp",
    n(
      "World of Warcraft: Forever screenshot from the Hyjal Summit raid reveal: a flooded forest of dead pines in the mist, under a pink and violet sunset sky",
      "Screenshot di World of Warcraft: Forever dalla presentazione dell'incursione Hyjal Summit: una foresta allagata di pini secchi nella nebbia, sotto un cielo rosa e viola al tramonto",
      "Captura de World of Warcraft: Forever de la presentación de la banda Hyjal Summit: un bosque inundado de pinos secos entre la niebla, bajo un cielo rosa y violeta al atardecer",
    ),
  ),
  /** miniatura ufficiale del video "Your Leveling Journey Past 30" (canale YouTube World of Warcraft, 19/10/2026), scelta da Pierluigi */
  levelingPast30: {
    src: "/media/news-leveling-past-30.webp",
    width: 1280,
    height: 720,
    alt: n(
      "Thumbnail of the official World of Warcraft: Forever video: two players on a stone path next to a giant skeleton, beside the words Continuing your Forever journey",
      "Miniatura del video ufficiale di World of Warcraft: Forever: due giocatori su un sentiero di pietra accanto a uno scheletro gigante, con la scritta Continuing your Forever journey",
      "Miniatura del vídeo oficial de World of Warcraft: Forever: dos jugadores en un camino de piedra junto a un esqueleto gigante, con el texto Continuing your Forever journey",
    ),
  },
} satisfies Record<string, Media>;

export type MediaKey = keyof typeof media;
