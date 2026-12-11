import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Video ufficiale "The Flow of Combat | World of Warcraft: Forever" (canale YouTube World of Warcraft, 4/12/2026
 * 18:00 UTC, 7 min 16 s), ascoltato per intero: riassunto con parole nostre, nessuna trascrizione copiata.
 */
const VIDEO = "https://www.youtube.com/watch?v=9ZtfnHaMIaY";
const DUNGEON_SLUG = "dungeon-dynamics-video-group-finder-need-greed-honor-system";
const UTILITY_SLUG = "class-utility-groups-video-battle-shout-banes";

const item: NewsItem = {
  slug: "flow-of-combat-video-pull-crowd-control-threat",
  date: "2026-12-11",
  source: "blizzard",
  topic: "news",
  url: VIDEO,
  image: media.newsFlowOfCombat.src,
  imageAlt: media.newsFlowOfCombat.alt,
  guides: ["wow-forever-level-60-endgame", "wow-forever-races-classes"],
  title: n(
    "How to fight in WoW Forever: Blizzard's Flow of Combat video on pulls, crowd control and threat",
    "Come si combatte in WoW Forever: il video Blizzard The Flow of Combat su pull, controllo e minaccia",
    "Cómo se combate en WoW Forever: el vídeo de Blizzard The Flow of Combat sobre pull, control y amenaza",
  ),
  metaTitle: n(
    "WoW Forever combat guide: pulls, control and threat",
    "WoW Forever, come combattere: pull e minaccia",
    "WoW Forever, cómo combatir: pull y amenaza",
  ),
  summary: n(
    "The Flow of Combat is a seven-minute Blizzard video, out on 4 December 2026, that explains to new players how a group fight works in WoW Forever. In short: choose the pull, mark the enemies, let the tank build threat, control the dangerous ones, and drink before the next fight.",
    "The Flow of Combat è un video Blizzard di sette minuti, uscito il 4 dicembre 2026, che spiega ai nuovi giocatori come funziona uno scontro in gruppo su WoW Forever. In breve: scegliere chi attirare, segnare i nemici, lasciare al tank il tempo di creare minaccia, bloccare i più pericolosi e bere prima del prossimo.",
    "The Flow of Combat es un vídeo de Blizzard de siete minutos, del 4 de diciembre de 2026, que explica a los nuevos jugadores cómo funciona un combate en grupo en WoW Forever. En resumen: elegir a quién atraer, marcar a los enemigos, dejar que el tanque genere amenaza, bloquear a los peligrosos y beber antes del siguiente.",
  ),
  description: n(
    "Blizzard's Flow of Combat video explained: how to pull in WoW Forever, mark targets, use crowd control, hold threat and heal without wiping.",
    "Il video Blizzard The Flow of Combat in breve: come attirare i nemici in WoW Forever, segnarli, controllarli, tenere la minaccia e curare bene.",
    "El vídeo de Blizzard The Flow of Combat en breve: cómo atraer enemigos en WoW Forever, marcarlos, controlarlos, mantener la amenaza y sanar.",
  ),
  highlights: {
    en: [
      { label: "Before the fight", text: "look for patrols, pick and mark the targets", anchor: "before" },
      { label: "During the fight", text: "what tanks, damage dealers and healers should do", anchor: "roles" },
      { label: "After the fight", text: "health, mana, then the next pull", anchor: "after" },
    ],
    it: [
      { label: "Prima dello scontro", text: "guardare le pattuglie, scegliere e segnare i bersagli", anchor: "prima" },
      { label: "Durante lo scontro", text: "cosa fanno tank, chi fa danni e curatori", anchor: "ruoli" },
      { label: "Dopo lo scontro", text: "vita, mana, poi il gruppo seguente", anchor: "dopo" },
    ],
    es: [
      { label: "Antes del combate", text: "mirar las patrullas, elegir y marcar objetivos", anchor: "antes" },
      { label: "Durante el combate", text: "qué hacen tanques, atacantes y sanadores", anchor: "papeles" },
      { label: "Después del combate", text: "salud, maná y luego el siguiente grupo", anchor: "despues" },
    ],
  },
  body: n(
    `[The Flow of Combat](${VIDEO}) is on the official World of Warcraft channel, lasts 7 minutes and 16 seconds and is made for people starting out in dungeons. Here are its tips in our words.

## Before the fight: the pull decides {#before}

1. **Look before you pull.** Watch the patrols, how many enemies are close together, and which ones run away when hurt and bring others.
2. **Decide who gets controlled.** Use the raid icons: **skull** on the first to die, other marks such as **moon** or **square** on those to put to sleep or freeze.
3. **The tank starts.** Nobody hits before the tank, and nobody touches a controlled enemy: the first hit wakes it up.

## During the fight: one job each {#roles}

| Role | What to do |
|---|---|
| **Tank** | Turn enemies away from the group, build threat on all of them, keep an eye on the healer's mana |
| **Damage** | Wait a moment, start with damage over time, attack the skull, watch your threat, interrupt spells |
| **Healer** | Keep the tank alive; no big heals in the first seconds, or the enemies come to you |

If an enemy attacks the healer, **the closest player takes it off**: a stun, a root or a slow is enough until the tank gets it back. Potions and bandages are for using, not for saving.

## After the fight {#after}

Check health and mana, drink, put buffs back and only then pull again. Most wipes in low-level groups come from a pull made in a hurry.

Useful next: the Blizzard video on [dungeons and the Group Finder](/en/news/${DUNGEON_SLUG}) and the one on [what each class brings to a group](/en/news/${UTILITY_SLUG}).`,
    `[The Flow of Combat](${VIDEO}) è sul canale ufficiale di World of Warcraft, dura 7 minuti e 16 secondi ed è pensato per chi comincia con i dungeon. Il video è in inglese: ecco i consigli con parole nostre.

## Prima dello scontro: conta come si attirano i nemici {#prima}

1. **Guardate prima di tirare.** Occhio alle pattuglie, a quanti nemici sono vicini fra loro e a quelli che scappano quando sono feriti e ne portano altri.
2. **Decidete chi va bloccato.** Si usano i simboli: il **teschio** su chi muore per primo, altri come **luna** o **quadrato** su chi va addormentato o congelato.
3. **Comincia il tank.** Nessuno colpisce prima di lui e nessuno tocca un nemico bloccato: al primo colpo si sveglia.

## Durante lo scontro: a ognuno il suo {#ruoli}

| Ruolo | Cosa fare |
|---|---|
| **Tank** | Girare i nemici lontano dal gruppo, creare minaccia su tutti, controllare il mana del curatore |
| **Danni** | Aspettare un attimo, partire con i danni nel tempo, colpire il teschio, non superare il tank in minaccia, interrompere gli incantesimi |
| **Curatore** | Tenere in vita il tank; niente cure grosse nei primi secondi, o i nemici vengono da voi |

Se un nemico va sul curatore, **lo ferma chi è più vicino**: basta uno stordimento, una radice o un rallentamento finché il tank non lo riprende. Pozioni e bende vanno usate, non conservate.

## Dopo lo scontro {#dopo}

Controllate vita e mana, bevete, rimettete i buff e solo allora ripartite. Nei gruppi di basso livello si muore quasi sempre per un pull fatto di fretta.

Per continuare: il video Blizzard su [dungeon e Group Finder](/it/news/${DUNGEON_SLUG}) e quello su [cosa porta ogni classe al gruppo](/it/news/${UTILITY_SLUG}).`,
    `[The Flow of Combat](${VIDEO}) está en el canal oficial de World of Warcraft, dura 7 minutos y 16 segundos y es para quienes empiezan con las mazmorras. El vídeo está en inglés: estos son sus consejos con nuestras palabras.

## Antes del combate: el pull decide {#antes}

1. **Mirad antes de atraer.** Fijaos en las patrullas, en cuántos enemigos están juntos y en los que huyen al estar heridos y traen a otros.
2. **Decidid a quién bloquear.** Se usan los iconos: la **calavera** sobre el primero en morir, otros como **luna** o **cuadrado** sobre los que hay que dormir o congelar.
3. **Empieza el tanque.** Nadie pega antes que él y nadie toca a un enemigo bloqueado: al primer golpe despierta.

## Durante el combate: cada uno a lo suyo {#papeles}

| Papel | Qué hacer |
|---|---|
| **Tanque** | Girar a los enemigos lejos del grupo, generar amenaza sobre todos, vigilar el maná del sanador |
| **Daño** | Esperar un momento, empezar con daño en el tiempo, atacar a la calavera, vigilar la amenaza, interrumpir hechizos |
| **Sanador** | Mantener vivo al tanque; nada de sanaciones grandes en los primeros segundos, o los enemigos irán a por ti |

Si un enemigo va a por el sanador, **lo frena el que esté más cerca**: basta un aturdimiento, una raíz o una ralentización hasta que el tanque lo recupere. Pociones y vendas están para usarlas.

## Después del combate {#despues}

Revisad salud y maná, bebed, renovad los beneficios y solo entonces seguid. En los grupos de nivel bajo casi siempre se muere por un pull con prisas.

Para seguir: el vídeo de Blizzard sobre [mazmorras y el Group Finder](/es/news/${DUNGEON_SLUG}) y el de [qué aporta cada clase al grupo](/es/news/${UTILITY_SLUG}).`,
  ),
  faq: {
    en: [
      { q: "Who should pull in a WoW Forever dungeon?", a: "The tank, after looking for patrols and marking the targets. The others wait a moment before attacking, so the tank can build threat." },
      { q: "What do the skull and moon icons mean?", a: "The skull marks the enemy to kill first. Moon, square and other icons usually mark the ones to control, and they must not be hit until their turn comes." },
    ],
    it: [
      { q: "Chi deve attirare i nemici nei dungeon di WoW Forever?", a: "Il tank, dopo aver guardato le pattuglie e segnato i bersagli. Gli altri aspettano un attimo prima di attaccare, così il tank crea minaccia." },
      { q: "Cosa significano il teschio e la luna sopra i nemici?", a: "Il teschio indica il nemico da uccidere per primo. Luna, quadrato e altri simboli indicano di solito quelli da bloccare, che non vanno colpiti finché non tocca a loro." },
    ],
    es: [
      { q: "¿Quién debe atraer a los enemigos en las mazmorras de WoW Forever?", a: "El tanque, tras mirar las patrullas y marcar los objetivos. Los demás esperan un momento antes de atacar, para que genere amenaza." },
      { q: "¿Qué significan la calavera y la luna sobre los enemigos?", a: "La calavera marca al enemigo que muere primero. Luna, cuadrado y otros iconos suelen marcar a los que hay que bloquear, y no se tocan hasta que llega su turno." },
    ],
  },
};

export default item;
