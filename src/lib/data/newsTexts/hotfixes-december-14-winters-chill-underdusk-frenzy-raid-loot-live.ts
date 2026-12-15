import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Hotfix del 14/12/2026. Fonti, lette il 15/12 mattina:
 * - post 25 di Kaivax nel thread 2403040 (15/12 01:09 UTC), ripreso nell'articolo Blizzard News 24315281;
 * - conferma del bottino: post 389 del topic 2447823 (14/12 21:12 UTC);
 * - blocco degli accessi dopo la build 1.60.1.71427: solo Wowhead 384223, poi segnato come risolto. Attribuito.
 */
const POST = "https://us.forums.blizzard.com/en/wow/t/wow-forever-hotfixes-december-14-2026/2403040/25";
const ARTICLE = "https://worldofwarcraft.blizzard.com/en-us/news/24315281/";
const WH_LOGIN = "https://www.wowhead.com/forever/news/players-unable-to-log-into-wow-forever-after-patch-update-384223";
const LOOT_SLUG = "raid-loot-update-december-14-item-level-barrow-deeps-hyjal-summit";
const PVP_SLUG = "pvp-gear-buff-item-level-68-70-rank-14-weapons-stamina";
const TUNING_SLUG = "class-tuning-december-15-holy-paladin-shaman-priest-healing-warrior-buffs";

const item: NewsItem = {
  slug: "hotfixes-december-14-winters-chill-underdusk-frenzy-raid-loot-live",
  date: "2026-12-14",
  source: "blizzard",
  topic: "news",
  url: POST,
  image: media.newsHotfixesDec14.src,
  imageAlt: media.newsHotfixesDec14.alt,
  guides: ["wow-forever-hyjal-summit-raid-guide", "wow-forever-barrow-deeps-raid-guide", "wow-forever-level-60-endgame"],
  title: n(
    "WoW Forever hotfixes of 14 December: better raid loot is live, Winter's Chill changes for Frost Mages",
    "Hotfix di WoW Forever del 14 dicembre: attivo il nuovo bottino delle incursioni, cambia Winter's Chill",
    "Correcciones de WoW Forever del 14 de diciembre: nuevo botín de banda activo y cambio en Winter's Chill",
  ),
  metaTitle: n(
    "WoW Forever hotfixes 14 December: loot, Frost Mage",
    "Hotfix WoW Forever 14 dicembre: bottino e Mago",
    "Correcciones WoW Forever 14/12: botín y Mago",
  ),
  summary: n(
    "The WoW Forever hotfixes of 14 December 2026 improve most of the gear from Barrow Deeps, Hyjal Summit and Onyxia's Lair. For Frost Mages, the chance to apply Winter's Chill now depends on the Frostbolt's cast time, so low ranks no longer stack it faster. In Hyjal Summit the Underdusk Frenzies hit much less hard in melee, and the Power Overwhelming effect can no longer be taken out of raids.",
    "Gli hotfix di WoW Forever del 14 dicembre 2026 migliorano la maggior parte degli oggetti di Barrow Deeps, Hyjal Summit e Onyxia's Lair. Per il Mago Frost, la probabilità di applicare Winter's Chill ora dipende dal tempo di lancio di Frostbolt: i gradi bassi non lo accumulano più in fretta. A Hyjal Summit gli Underdusk Frenzy colpiscono molto meno in mischia, e l'effetto Power Overwhelming non si può più portare fuori dalle incursioni.",
    "Las correcciones de WoW Forever del 14 de diciembre de 2026 mejoran la mayoría de los objetos de Barrow Deeps, Hyjal Summit y Onyxia's Lair. Para el Mago de Escarcha, la probabilidad de aplicar Winter's Chill depende ahora del tiempo de lanzamiento de Frostbolt: los rangos bajos ya no lo acumulan más rápido. En Hyjal Summit los Underdusk Frenzy pegan mucho menos cuerpo a cuerpo, y el efecto Power Overwhelming ya no se puede sacar de las bandas.",
  ),
  description: n(
    "WoW Forever hotfixes of 14 December 2026: raid loot improved, Winter's Chill tied to Frostbolt cast time, weaker Underdusk Frenzies and quest fixes.",
    "Hotfix di WoW Forever del 14/12/2026: bottino delle incursioni migliorato, Winter's Chill legato al lancio di Frostbolt, Underdusk Frenzy e missioni.",
    "Correcciones de WoW Forever del 14/12/2026: mejor botín de banda, Winter's Chill según el lanzamiento de Frostbolt, Underdusk Frenzy y misiones.",
  ),
  highlights: {
    en: [
      { label: "Raid loot", text: "most items improved, Onyxia's Lair included", anchor: "raid-loot" },
      { label: "Frost Mage", text: "Winter's Chill depends on Frostbolt's cast time", anchor: "winters-chill" },
      { label: "Raids", text: "weaker Underdusk Frenzies, two Power Overwhelming fixes", anchor: "raids" },
      { label: "World", text: "more guards at the Hyjal flight point, The Great Masquerade", anchor: "world" },
      { label: "Next", text: "class tuning and PvP gear still to be confirmed", anchor: "next" },
    ],
    it: [
      { label: "Bottino", text: "migliorata la maggior parte degli oggetti, Onyxia's Lair compresa", anchor: "bottino" },
      { label: "Mago Frost", text: "Winter's Chill dipende dal lancio di Frostbolt", anchor: "winters-chill" },
      { label: "Incursioni", text: "Underdusk Frenzy più deboli, due correzioni a Power Overwhelming", anchor: "incursioni" },
      { label: "Mondo", text: "più guardie al punto di volo di Hyjal, The Great Masquerade", anchor: "mondo" },
      { label: "In arrivo", text: "classi ed equipaggiamento PvP ancora da confermare", anchor: "in-arrivo" },
    ],
    es: [
      { label: "Botín", text: "mejora la mayoría de objetos, incluida Onyxia's Lair", anchor: "botin" },
      { label: "Mago de Escarcha", text: "Winter's Chill depende del lanzamiento de Frostbolt", anchor: "winters-chill" },
      { label: "Bandas", text: "Underdusk Frenzy más débiles y dos arreglos de Power Overwhelming", anchor: "bandas" },
      { label: "Mundo", text: "más guardias en el punto de vuelo de Hyjal, The Great Masquerade", anchor: "mundo" },
      { label: "Próximamente", text: "clases y equipo JcJ aún por confirmar", anchor: "proximamente" },
    ],
  },
  body: n(
    `Kaivax, Community Manager at Blizzard, posted the list [on the official forums](${POST}) on 15 December at 01:09 UTC (02:09 CET); it is also in the [hotfix article](${ARTICLE}) on the World of Warcraft site. Names of spells, items and enemies stay in English, as in the game.

## Raid loot: the improvement is live {#raid-loot}

Most of the gear that drops from bosses in **Barrow Deeps, Hyjal Summit and Onyxia's Lair** has been modestly improved. Blizzard says it was careful, because it has committed to keeping the growth of player power in WoW Forever low over time. What changed, with examples and item levels, is in our updated article on the [raid loot](/en/news/${LOOT_SLUG}).

## Winter's Chill: low-rank Frostbolts lose their edge {#winters-chill}

**Winter's Chill** is the Frost Mage effect that builds up to 5 stacks on the target. A low-rank Frostbolt is faster to cast, so it could build the stacks in less time. From now on the chance to apply the effect depends on how long the Frostbolt takes compared with its maximum cast time. Blizzard gives two examples:

| Frostbolt cast | Improved Frostbolt talent | Chance to apply Winter's Chill |
| --- | --- | --- |
| 1 second | yes | 40% |
| 1.5 seconds | no | 50% |

The aim: reaching 5 stacks should take on average the same time as five Frostbolts of the highest rank, whichever rank you use.

## Barrow Deeps and Hyjal Summit {#raids}

- **Hyjal Summit**: the **Underdusk Frenzies** have much lower melee power. Blizzard gives no percentage.
- **Barrow Deeps, Well of Sorrow**: spells can be cast again when **Power Overwhelming** and **Clearcasting** are active together; a bug prevented it.
- **Power Overwhelming** can no longer be carried outside raids.

## Quests and the open world {#world}

- **The Great Masquerade** (Stormwind): while this quest is active, Lady Katrana Prestor and Highlord Bolvar Fordragon stay available longer for those on The True Masters.
- **Mount Hyjal**: more guards at the Summit of Eternity flight point, to discourage fighting there.
- **Argent Dawn**: Quartermaster Miranda Breechlock no longer shows garbled text to Horde players asking for a replacement commission.

## The login problem of 14 December {#login}

[According to Wowhead](${WH_LOGIN}), on the evening of 14 December in Europe players who had downloaded build 1.60.1.71427 could not log in. The site later marked the problem as fixed. The hotfix notes do not mention it.

## What comes next {#next}

- The [class tuning](/en/news/${TUNING_SLUG}) for healers and Warriors is **not in this list**: it is planned for the weekly maintenance, 15 December in the Americas and 16 December in Europe.
- [PvP gear](/en/news/${PVP_SLUG}) will be improved too, with Epic armor at item level 68-70.`,
    `Kaivax, Community Manager di Blizzard, ha pubblicato la lista [sul forum ufficiale](${POST}) il 15 dicembre alle 2:09 italiane; è anche nell'[articolo degli hotfix](${ARTICLE}) sul sito di World of Warcraft. I nomi di abilità, oggetti e nemici restano in inglese, come nel gioco.

## Bottino delle incursioni: il miglioramento è attivo {#bottino}

La maggior parte degli oggetti lasciati dai boss di **Barrow Deeps, Hyjal Summit e Onyxia's Lair** è migliorata, di poco. Blizzard dice di essere stata prudente, perché si è impegnata a far crescere lentamente la potenza dei personaggi di WoW Forever. Cosa è cambiato, con esempi e livelli oggetto, è nella news aggiornata sul [bottino delle incursioni](/it/news/${LOOT_SLUG}).

## Winter's Chill: i Frostbolt di grado basso perdono il vantaggio {#winters-chill}

**Winter's Chill** è l'effetto del Mago Frost che si accumula sul bersaglio fino a 5 volte. Un Frostbolt di grado basso è più rapido da lanciare, quindi poteva accumularlo in meno tempo. Adesso la probabilità di applicarlo dipende da quanto dura il lancio rispetto a quello massimo di Frostbolt. Blizzard fa due esempi:

| Lancio di Frostbolt | Talento Improved Frostbolt | Probabilità di applicare Winter's Chill |
| --- | --- | --- |
| 1 secondo | sì | 40% |
| 1,5 secondi | no | 50% |

L'obiettivo: arrivare a 5 accumuli deve richiedere in media lo stesso tempo di cinque Frostbolt del grado più alto, qualunque grado si usi.

## Barrow Deeps e Hyjal Summit {#incursioni}

- **Hyjal Summit**: gli **Underdusk Frenzy** colpiscono molto meno in mischia. Blizzard non dà una percentuale.
- **Barrow Deeps, Well of Sorrow**: si possono di nuovo lanciare incantesimi quando **Power Overwhelming** e **Clearcasting** sono attivi insieme; un bug lo impediva.
- **Power Overwhelming** non si può più portare fuori dalle incursioni.

## Missioni e mondo aperto {#mondo}

- **The Great Masquerade** (Stormwind): mentre questa missione è attiva, Lady Katrana Prestor e Highlord Bolvar Fordragon restano disponibili più a lungo per chi fa The True Masters.
- **Mount Hyjal**: più guardie al punto di volo di Summit of Eternity, per scoraggiare le risse.
- **Argent Dawn**: la Quartermaster Miranda Breechlock non mostra più testo illeggibile ai giocatori dell'Orda che chiedono di sostituire la commission.

## Il problema di accesso del 14 dicembre {#accesso}

[Secondo Wowhead](${WH_LOGIN}), la sera del 14 dicembre chi aveva scaricato la build 1.60.1.71427 non riusciva a entrare nel gioco. Il sito ha poi segnato il problema come risolto. Le note degli hotfix non ne parlano.

## Cosa arriva dopo {#in-arrivo}

- Le [modifiche alle classi](/it/news/${TUNING_SLUG}) per guaritori e Guerriero **non sono in questa lista**: sono previste con la manutenzione settimanale, il 15 dicembre in America e il 16 in Europa.
- Migliorerà anche l'[equipaggiamento PvP](/it/news/${PVP_SLUG}), con le armature Epic a livello oggetto 68-70.`,
    `Kaivax, Community Manager de Blizzard, publicó la lista [en el foro oficial](${POST}) el 15 de diciembre a la 01:09 UTC (02:09 CET); también está en el [artículo de correcciones](${ARTICLE}) de la web de World of Warcraft. Los nombres de hechizos, objetos y enemigos se quedan en inglés.

## Botín de las bandas: la mejora está activa {#botin}

La mayoría de los objetos que dejan los jefes de **Barrow Deeps, Hyjal Summit y Onyxia's Lair** ha mejorado un poco. Blizzard dice que ha ido con cuidado, porque se ha comprometido a que el poder de los personajes de WoW Forever crezca despacio. Qué ha cambiado, con ejemplos y niveles de objeto, está en nuestra noticia actualizada sobre el [botín de las bandas](/es/news/${LOOT_SLUG}).

## Winter's Chill: los Frostbolt de rango bajo pierden su ventaja {#winters-chill}

**Winter's Chill** es el efecto del Mago de Escarcha que se acumula en el objetivo hasta 5 veces. Un Frostbolt de rango bajo se lanza más rápido, así que podía acumularlo en menos tiempo. Desde ahora la probabilidad de aplicarlo depende de cuánto dura el lanzamiento respecto al máximo de Frostbolt. Blizzard da dos ejemplos:

| Lanzamiento de Frostbolt | Talento Improved Frostbolt | Probabilidad de aplicar Winter's Chill |
| --- | --- | --- |
| 1 segundo | sí | 40% |
| 1,5 segundos | no | 50% |

El objetivo: llegar a 5 acumulaciones debe costar de media el mismo tiempo que cinco Frostbolt del rango más alto, sea cual sea el rango que uses.

## Barrow Deeps y Hyjal Summit {#bandas}

- **Hyjal Summit**: los **Underdusk Frenzy** pegan mucho menos cuerpo a cuerpo. Blizzard no da un porcentaje.
- **Barrow Deeps, Well of Sorrow**: se pueden volver a lanzar hechizos con **Power Overwhelming** y **Clearcasting** activos a la vez; un error lo impedía.
- **Power Overwhelming** ya no se puede llevar fuera de las bandas.

## Misiones y mundo abierto {#mundo}

- **The Great Masquerade** (Stormwind): mientras esta misión está activa, Lady Katrana Prestor y Highlord Bolvar Fordragon siguen disponibles más tiempo para quien hace The True Masters.
- **Mount Hyjal**: más guardias en el punto de vuelo de Summit of Eternity, para evitar peleas.
- **Argent Dawn**: la Quartermaster Miranda Breechlock ya no muestra texto ilegible a los jugadores de la Horda que piden reponer su commission.

## El problema de acceso del 14 de diciembre {#acceso}

[Según Wowhead](${WH_LOGIN}), la noche del 14 de diciembre en Europa quien había descargado la build 1.60.1.71427 no podía entrar en el juego. La web marcó después el problema como resuelto. Las notas de correcciones no lo mencionan.

## Qué viene después {#proximamente}

- Los [cambios de clases](/es/news/${TUNING_SLUG}) para sanadores y Guerrero **no están en esta lista**: están previstos con el mantenimiento semanal, el 15 de diciembre en América y el 16 en Europa.
- También mejorará el [equipo JcJ](/es/news/${PVP_SLUG}), con las armaduras épicas a nivel de objeto 68-70.`,
  ),
  faq: {
    en: [
      {
        q: "Is the WoW Forever raid loot update live?",
        a: "Yes. Blizzard confirmed on 14 December 2026 at 21:12 UTC that all the raid drops it meant to change have been updated. The hotfix notes name Barrow Deeps, Hyjal Summit and Onyxia's Lair.",
      },
      {
        q: "How does Winter's Chill work now in WoW Forever?",
        a: "The chance to apply it depends on the Frostbolt's cast time compared with the maximum one: 40% for a 1-second cast with Improved Frostbolt, 50% for a 1.5-second cast without the talent.",
      },
      {
        q: "Are the healer and Warrior buffs in the 14 December hotfixes?",
        a: "No. They are planned for the weekly maintenance: 15 December 2026 in the Americas and 16 December in Europe.",
      },
    ],
    it: [
      {
        q: "Il nuovo bottino delle incursioni di WoW Forever è attivo?",
        a: "Sì. Blizzard ha confermato il 14 dicembre 2026 alle 22:12 italiane che tutti gli oggetti da modificare sono stati aggiornati. Le note degli hotfix nominano Barrow Deeps, Hyjal Summit e Onyxia's Lair.",
      },
      {
        q: "Come funziona adesso Winter's Chill in WoW Forever?",
        a: "La probabilità di applicarlo dipende dal lancio di Frostbolt rispetto a quello massimo: 40% con un lancio di 1 secondo e il talento Improved Frostbolt, 50% con 1,5 secondi senza il talento.",
      },
      {
        q: "I potenziamenti di guaritori e Guerriero sono negli hotfix del 14 dicembre?",
        a: "No. Sono previsti con la manutenzione settimanale: il 15 dicembre 2026 in America e il 16 in Europa.",
      },
    ],
    es: [
      {
        q: "¿Está activo el nuevo botín de las bandas de WoW Forever?",
        a: "Sí. Blizzard confirmó el 14 de diciembre de 2026 a las 21:12 UTC que todos los objetos que quería cambiar están actualizados. Las notas nombran Barrow Deeps, Hyjal Summit y Onyxia's Lair.",
      },
      {
        q: "¿Cómo funciona ahora Winter's Chill en WoW Forever?",
        a: "La probabilidad de aplicarlo depende del lanzamiento de Frostbolt respecto al máximo: 40% con un lanzamiento de 1 segundo y el talento Improved Frostbolt, 50% con 1,5 segundos sin el talento.",
      },
      {
        q: "¿Las mejoras de sanadores y Guerrero están en las correcciones del 14 de diciembre?",
        a: "No. Están previstas con el mantenimiento semanal: el 15 de diciembre de 2026 en América y el 16 en Europa.",
      },
    ],
  },
};

export default item;
