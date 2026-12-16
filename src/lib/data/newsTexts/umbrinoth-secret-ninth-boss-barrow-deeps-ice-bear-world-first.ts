import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Umbrinoth, nono boss segreto di Barrow Deeps. Fonti, lette il 16/12/2026 mattina:
 * - Wowhead 384247 (scoperta, abilità, limite di tempo), 384244 (Ice Bear 22/22), 384168 (porta e Brooch of the Wardens);
 * - Warcraft Logs, corsa di Barrow Deeps: ice bear 9/9 al tentativo 16, ripbozo seconda;
 * - Blizzard (topic US 2452302, 16/12 02:13 UTC): Umbrinoth è una sfida facoltativa e non verrà indebolito;
 * - video di Drohgoh (YouTube pJ5U-Vzq1nY): attribuisce l'uccisione alla gilda POLAR, tentativo 16, e parla di due
 *   hotfix durante le prove. Non sappiamo se sia lo stesso gruppo di ice bear: scritto come tale.
 * Wowhead scrive "Darkhollow": qui resta Darkhallow, come in Warcraft Logs e nella nostra guida.
 */
const WH_BOSS = "https://www.wowhead.com/forever/news/hidden-ninth-boss-discovered-in-barrow-deeps-raid-wow-forever-384247";
const WH_FIRST = "https://www.wowhead.com/news=384244";
const WH_DOOR = "https://www.wowhead.com/forever/news/how-to-open-the-locked-doors-in-barrow-deeps-to-fight-final-raid-bosses-384168";
const LOGS = "https://forever.warcraftlogs.com/zone/race/3003";
const VIDEO = "https://www.youtube.com/watch?v=pJ5U-Vzq1nY";
const BLIZZ = "https://us.forums.blizzard.com/en/wow/t/wow-forever-additional-raid-adjustments-december-16/2452302";
const NERF_SLUG = "raid-nerfs-december-16-almost-every-encounter-consumables-umbrinoth";
const LIVE_SLUG = "raids-live-hyjal-summit-world-first-vexillum-watchers-reputation";

const item: NewsItem = {
  slug: "umbrinoth-secret-ninth-boss-barrow-deeps-ice-bear-world-first",
  date: "2026-12-15",
  source: "site",
  topic: "news",
  image: media.newsUmbrinoth.src,
  imageAlt: media.newsUmbrinoth.alt,
  guides: ["wow-forever-barrow-deeps-raid-guide", "wow-forever-level-60-endgame"],
  title: n(
    "Umbrinoth, the secret ninth boss of Barrow Deeps in WoW Forever: how to unlock it and who killed it first",
    "Umbrinoth, il nono boss segreto di Barrow Deeps in WoW Forever: come si sblocca e chi l'ha ucciso per primo",
    "Umbrinoth, el noveno jefe secreto de Barrow Deeps en WoW Forever: cómo desbloquearlo y quién lo mató primero",
  ),
  metaTitle: n(
    "Umbrinoth: secret Barrow Deeps boss in WoW Forever",
    "Umbrinoth, boss segreto di Barrow Deeps WoW Forever",
    "Umbrinoth: jefe secreto de Barrow Deeps, WoW Forever",
  ),
  summary: n(
    "Barrow Deeps, the 10-player raid of WoW Forever, has a hidden ninth boss: Umbrinoth. Players found it on 15 December 2026: after defeating Sonya Darkhallow, the last known boss, the raid resurrects her and she opens the way. According to Warcraft Logs the guild ice bear killed it first, on its 16th attempt. Blizzard confirms that Umbrinoth is an optional challenge and will not be made easier with the raid nerfs of 16 December.",
    "Barrow Deeps, l'incursione da 10 giocatori di WoW Forever, ha un nono boss nascosto: Umbrinoth. I giocatori l'hanno trovato il 15 dicembre 2026: dopo aver sconfitto Sonya Darkhallow, l'ultimo boss conosciuto, la si resuscita e lei apre la strada. Secondo Warcraft Logs la prima gilda a ucciderlo è ice bear, al sedicesimo tentativo. Blizzard conferma che Umbrinoth è una sfida facoltativa e non diventerà più facile con le riduzioni del 16 dicembre.",
    "Barrow Deeps, la banda de 10 jugadores de WoW Forever, tiene un noveno jefe oculto: Umbrinoth. Los jugadores lo encontraron el 15 de diciembre de 2026: tras derrotar a Sonya Darkhallow, el último jefe conocido, se la resucita y ella abre el camino. Según Warcraft Logs, la primera hermandad en matarlo fue ice bear, en su intento número 16. Blizzard confirma que Umbrinoth es un desafío opcional y que no será más fácil con los cambios del 16 de diciembre.",
  ),
  description: n(
    "Umbrinoth is the hidden ninth boss of Barrow Deeps in WoW Forever: how to summon it after Sonya Darkhallow, its abilities and the world first kill.",
    "Umbrinoth è il nono boss nascosto di Barrow Deeps in WoW Forever: come farlo apparire dopo Sonya Darkhallow, le abilità e la prima uccisione.",
    "Umbrinoth es el noveno jefe oculto de Barrow Deeps en WoW Forever: cómo invocarlo tras Sonya Darkhallow, sus habilidades y la primera muerte.",
  ),
  highlights: {
    en: [
      { label: "How to unlock it", text: "resurrect Sonya Darkhallow after killing her", anchor: "unlock" },
      { label: "The fight", text: "demonic abilities and Berserk after about eight and a half minutes", anchor: "fight" },
      { label: "World first", text: "ice bear, on attempt 16, according to Warcraft Logs", anchor: "world-first" },
      { label: "No nerf", text: "Blizzard wants it to stay an optional challenge", anchor: "no-nerf" },
    ],
    it: [
      { label: "Come si sblocca", text: "si resuscita Sonya Darkhallow dopo averla uccisa", anchor: "sblocco" },
      { label: "Lo scontro", text: "abilità demoniache e Berserk dopo circa otto minuti e mezzo", anchor: "scontro" },
      { label: "Prima uccisione", text: "ice bear, al tentativo 16, secondo Warcraft Logs", anchor: "prima-uccisione" },
      { label: "Nessuna riduzione", text: "per Blizzard resta una sfida facoltativa", anchor: "nessuna-riduzione" },
    ],
    es: [
      { label: "Cómo se desbloquea", text: "se resucita a Sonya Darkhallow tras matarla", anchor: "desbloqueo" },
      { label: "El combate", text: "habilidades demoníacas y Berserk a los ocho minutos y medio", anchor: "combate" },
      { label: "Primera muerte", text: "ice bear, en el intento 16, según Warcraft Logs", anchor: "primera-muerte" },
      { label: "Sin nerf", text: "Blizzard quiere que siga siendo un desafío opcional", anchor: "sin-nerf" },
    ],
  },
  body: n(
    `The achievement for Barrow Deeps lists eight bosses. On 15 December, with the second weekly reset in the Americas, guilds reached the last three for the first time and one of them found a ninth. Names stay in English, as in the game.

## How to unlock Umbrinoth {#unlock}

[According to Wowhead](${WH_BOSS}), which credits the player R37r0:

1. Defeat **Sonya Darkhallow**, the eighth boss.
2. **Resurrect her** after the fight.
3. She unlocks the real final boss of the raid, **Umbrinoth**.

We have not found an in-game hint that explains the step, and we have not tested it ourselves.

## First you need the key {#key}

Sonya is behind the locked door, with Ravus and Darlissa and Del'lynar Songwood. [Wowhead explains](${WH_DOOR}) that one player in the raid needs the **Brooch of the Wardens**:

- collect the corrupted shards from the first five bosses and combine them;
- follow the quest **Secret of the Barrow Deeps**, which asks for 2 Arcanite Bar, 1 Greater Eternal Essence and 1 Intricate Filigree;
- the Filigree is sold by Nelanna Keeneye in Mount Hyjal to those who are **Honored with The Watchers**.

For a new group that takes at least two weeks, again according to Wowhead. How reputation works is in our article on the [raid opening](/en/news/${LIVE_SLUG}); for the first five bosses there is the [Barrow Deeps guide](/en/guides/wow-forever-barrow-deeps-raid-guide).

## What we know about the fight {#fight}

In the first public log, Umbrinoth went into **Berserk at 8 minutes and 34 seconds**: a long fight by Classic standards. Wowhead lists these abilities:

- **Infernal Slash**, **Mark of Chaos**, **Mark of Doom** and **Marks of the Legion**;
- **Rain of Chaos** and **Nether Tear**;
- Imps with Fel Blast and Phase Explosion, Infernals with Hellfire, and an Enraged Felguard that stuns.

There is no tested guide yet. One player, Drohgoh, has published a [video of a kill](${VIDEO}).

## Who killed Umbrinoth first {#world-first}

On [Warcraft Logs](${LOGS}) the first guild at 9 bosses out of 9 is **ice bear**, after **16 attempts**. On the morning of 16 December **ripbozo** was second, and no other guild had finished.

The same guild had [already been the first](${WH_FIRST}) to clear all 22 regular bosses of the three raids, about two and a half hours after the reset in the Americas.

Drohgoh's video credits its kill, also on attempt 16, to a guild called **POLAR**. We do not know whether it is the same group under another name. The video also says that Blizzard corrected the boss twice while they were trying: the official notes do not mention it.

## Umbrinoth will not be nerfed {#no-nerf}

On 16 December Blizzard announced [another round of raid nerfs](/en/news/${NERF_SLUG}) for almost every encounter. [The post](${BLIZZ}) makes one exception by name: Umbrinoth stays as it is, because it is meant as an optional challenge.`,
    `L'achievement di Barrow Deeps elenca otto boss. Il 15 dicembre, con il secondo reset settimanale in America, le gilde sono arrivate per la prima volta agli ultimi tre, e una di loro ne ha trovato un nono. I nomi restano in inglese, come nel gioco.

## Come si sblocca Umbrinoth {#sblocco}

[Secondo Wowhead](${WH_BOSS}), che cita il giocatore R37r0:

1. Si sconfigge **Sonya Darkhallow**, l'ottavo boss.
2. Dopo lo scontro **la si resuscita**.
3. Lei sblocca il vero boss finale dell'incursione, **Umbrinoth**.

Non abbiamo trovato un indizio nel gioco che spieghi il passaggio, e non l'abbiamo provato noi.

## Prima serve la chiave {#chiave}

Sonya sta dietro la porta chiusa, con Ravus e Darlissa e Del'lynar Songwood. [Wowhead spiega](${WH_DOOR}) che un giocatore del gruppo deve avere la **Brooch of the Wardens**:

- si raccolgono i frammenti corrotti dei primi cinque boss e si uniscono;
- si segue la missione **Secret of the Barrow Deeps**, che chiede 2 Arcanite Bar, 1 Greater Eternal Essence e 1 Intricate Filigree;
- la Filigree la vende Nelanna Keeneye, a Mount Hyjal, a chi è **Honored con The Watchers**.

Per un gruppo nuovo servono almeno due settimane, sempre secondo Wowhead. Come funziona la reputazione è nella news sull'[apertura delle incursioni](/it/news/${LIVE_SLUG}); per i primi cinque boss c'è la [guida a Barrow Deeps](/it/guides/wow-forever-barrow-deeps-raid-guide).

## Cosa si sa dello scontro {#scontro}

Nel primo log pubblico Umbrinoth è andato in **Berserk a 8 minuti e 34 secondi**: uno scontro lungo per gli standard di Classic. Wowhead elenca queste abilità:

- **Infernal Slash**, **Mark of Chaos**, **Mark of Doom** e **Marks of the Legion**;
- **Rain of Chaos** e **Nether Tear**;
- Imp con Fel Blast e Phase Explosion, Infernal con Hellfire e un Enraged Felguard che stordisce.

Una guida provata ancora non c'è. Un giocatore, Drohgoh, ha pubblicato il [video di un'uccisione](${VIDEO}).

## Chi ha ucciso Umbrinoth per primo {#prima-uccisione}

Su [Warcraft Logs](${LOGS}) la prima gilda a 9 boss su 9 è **ice bear**, dopo **16 tentativi**. La mattina del 16 dicembre seconda era **ripbozo**, e nessun'altra aveva finito.

La stessa gilda era [già stata la prima](${WH_FIRST}) a completare i 22 boss normali delle tre incursioni, circa due ore e mezza dopo il reset americano.

Il video di Drohgoh attribuisce la sua uccisione, anche questa al tentativo 16, a una gilda chiamata **POLAR**. Non sappiamo se sia lo stesso gruppo con un altro nome. Il video dice anche che Blizzard ha corretto il boss due volte mentre lo provavano: le note ufficiali non ne parlano.

## Umbrinoth non verrà indebolito {#nessuna-riduzione}

Il 16 dicembre Blizzard ha annunciato [altre riduzioni alle incursioni](/it/news/${NERF_SLUG}) per quasi tutti gli scontri. [Il post](${BLIZZ}) fa una sola eccezione, per nome: Umbrinoth resta com'è, perché è pensato come una sfida facoltativa.`,
    `El logro de Barrow Deeps enumera ocho jefes. El 15 de diciembre, con el segundo reinicio semanal en América, las hermandades llegaron por primera vez a los tres últimos, y una de ellas encontró un noveno. Los nombres se quedan en inglés.

## Cómo se desbloquea Umbrinoth {#desbloqueo}

[Según Wowhead](${WH_BOSS}), que cita al jugador R37r0:

1. Se derrota a **Sonya Darkhallow**, el octavo jefe.
2. Tras el combate **se la resucita**.
3. Ella desbloquea al verdadero jefe final de la banda, **Umbrinoth**.

No hemos encontrado una pista en el juego que explique el paso, y nosotros no lo hemos probado.

## Primero hace falta la llave {#llave}

Sonya está tras la puerta cerrada, con Ravus y Darlissa y Del'lynar Songwood. [Wowhead explica](${WH_DOOR}) que un jugador del grupo necesita el **Brooch of the Wardens**:

- se reúnen los fragmentos corruptos de los cinco primeros jefes y se combinan;
- se sigue la misión **Secret of the Barrow Deeps**, que pide 2 Arcanite Bar, 1 Greater Eternal Essence y 1 Intricate Filigree;
- la Filigree la vende Nelanna Keeneye, en Mount Hyjal, a quien sea **Honored con The Watchers**.

Un grupo nuevo necesita al menos dos semanas, también según Wowhead. Cómo funciona la reputación está en la noticia sobre la [apertura de las bandas](/es/news/${LIVE_SLUG}); para los cinco primeros jefes tienes la [guía de Barrow Deeps](/es/guides/wow-forever-barrow-deeps-raid-guide).

## Qué se sabe del combate {#combate}

En el primer registro público, Umbrinoth entró en **Berserk a los 8 minutos y 34 segundos**: un combate largo para Classic. Wowhead enumera estas habilidades:

- **Infernal Slash**, **Mark of Chaos**, **Mark of Doom** y **Marks of the Legion**;
- **Rain of Chaos** y **Nether Tear**;
- Imps con Fel Blast y Phase Explosion, Infernals con Hellfire y un Enraged Felguard que aturde.

Aún no hay una guía probada. Un jugador, Drohgoh, ha publicado el [vídeo de una muerte del jefe](${VIDEO}).

## Quién mató primero a Umbrinoth {#primera-muerte}

En [Warcraft Logs](${LOGS}) la primera hermandad con 9 jefes de 9 es **ice bear**, tras **16 intentos**. La mañana del 16 de diciembre **ripbozo** era la segunda, y ninguna otra había terminado.

La misma hermandad [ya había sido la primera](${WH_FIRST}) en completar los 22 jefes normales de las tres bandas, unas dos horas y media después del reinicio en América.

El vídeo de Drohgoh atribuye su muerte del jefe, también en el intento 16, a una hermandad llamada **POLAR**. No sabemos si es el mismo grupo con otro nombre. El vídeo dice además que Blizzard corrigió al jefe dos veces mientras lo intentaban: las notas oficiales no lo mencionan.

## Umbrinoth no se debilitará {#sin-nerf}

El 16 de diciembre Blizzard anunció [otra ronda de nerfs a las bandas](/es/news/${NERF_SLUG}) para casi todos los combates. [El mensaje](${BLIZZ}) hace una sola excepción, por su nombre: Umbrinoth se queda como está, porque está pensado como un desafío opcional.`,
  ),
  faq: {
    en: [
      {
        q: "How do you summon Umbrinoth in Barrow Deeps?",
        a: "According to Wowhead, defeat Sonya Darkhallow, the eighth boss, and then resurrect her: she unlocks Umbrinoth, the hidden ninth boss.",
      },
      {
        q: "Who got the world first Umbrinoth kill?",
        a: "The guild ice bear, according to Warcraft Logs, on its 16th attempt on 15 December 2026.",
      },
      {
        q: "Will Blizzard nerf Umbrinoth?",
        a: "No. Blizzard wrote on 16 December 2026 that Umbrinoth will not be adjusted, because it is intended as an optional challenge.",
      },
      {
        q: "How many bosses are in Barrow Deeps?",
        a: "Eight count for the achievement, plus the hidden Umbrinoth: nine in all.",
      },
    ],
    it: [
      {
        q: "Come si fa apparire Umbrinoth a Barrow Deeps?",
        a: "Secondo Wowhead si sconfigge Sonya Darkhallow, l'ottavo boss, e poi la si resuscita: lei sblocca Umbrinoth, il nono boss nascosto.",
      },
      {
        q: "Chi ha ucciso Umbrinoth per primo?",
        a: "La gilda ice bear, secondo Warcraft Logs, al sedicesimo tentativo, il 15 dicembre 2026.",
      },
      {
        q: "Blizzard renderà Umbrinoth più facile?",
        a: "No. Il 16 dicembre 2026 Blizzard ha scritto che Umbrinoth non verrà modificato, perché è pensato come una sfida facoltativa.",
      },
      {
        q: "Quanti boss ci sono a Barrow Deeps?",
        a: "Otto contano per l'achievement, più Umbrinoth, nascosto: nove in tutto.",
      },
    ],
    es: [
      {
        q: "¿Cómo se invoca a Umbrinoth en Barrow Deeps?",
        a: "Según Wowhead, se derrota a Sonya Darkhallow, el octavo jefe, y después se la resucita: ella desbloquea a Umbrinoth, el noveno jefe oculto.",
      },
      {
        q: "¿Quién mató primero a Umbrinoth?",
        a: "La hermandad ice bear, según Warcraft Logs, en su intento número 16, el 15 de diciembre de 2026.",
      },
      {
        q: "¿Blizzard hará más fácil a Umbrinoth?",
        a: "No. El 16 de diciembre de 2026 Blizzard escribió que Umbrinoth no se ajustará, porque está pensado como un desafío opcional.",
      },
      {
        q: "¿Cuántos jefes hay en Barrow Deeps?",
        a: "Ocho cuentan para el logro, más Umbrinoth, que está oculto: nueve en total.",
      },
    ],
  },
};

export default item;
