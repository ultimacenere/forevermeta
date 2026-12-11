import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Personaggi spariti (8-11/12/2026). Fonte: discussione ufficiale "Character Gone" del forum US (topic 2443444, aperta
 * l'8/12 alle 16:30 UTC; post 53 di Kaivax del 9/12 21:04 UTC), riletta l'11/12 a 83 messaggi. La causa non è stata
 * spiegata da Blizzard: il testo lo dice. Nessun nome di giocatore riportato.
 */
const THREAD = "https://us.forums.blizzard.com/en/wow/t/character-gone/2443444";
const KAIVAX = "https://us.forums.blizzard.com/en/wow/t/character-gone/2443444/53";
const LIVE_SLUG = "raids-live-hyjal-summit-world-first-vexillum-watchers-reputation";

const item: NewsItem = {
  slug: "missing-characters-character-gone-wow-forever-fix",
  date: "2026-12-11",
  source: "blizzard",
  topic: "news",
  url: THREAD,
  image: media.newsMissingCharacters.src,
  imageAlt: media.newsMissingCharacters.alt,
  guides: ["wow-forever-rulesets"],
  title: n(
    "Missing characters in WoW Forever: most are back after the 9 December maintenance, some are not",
    "Personaggi spariti in WoW Forever: quasi tutti tornati dopo la manutenzione del 9 dicembre, alcuni no",
    "Personajes desaparecidos en WoW Forever: casi todos han vuelto tras el mantenimiento del 9 de diciembre",
  ),
  metaTitle: n(
    "WoW Forever missing characters: what Blizzard says",
    "WoW Forever, personaggi spariti: cosa dice Blizzard",
    "WoW Forever, personajes desaparecidos: qué pasa",
  ),
  summary: n(
    "After the maintenance of 8 December 2026 some WoW Forever players no longer found their characters. On 9 December Blizzard took the game down for unplanned maintenance and then asked for confirmation: many players got their characters back with all their progress. As of 11 December a few still write that theirs are missing or in the wrong ruleset. Blizzard has not explained the cause.",
    "Dopo la manutenzione dell'8 dicembre 2026 alcuni giocatori di WoW Forever non trovavano più i loro personaggi. Il 9 dicembre Blizzard ha fermato il gioco per una manutenzione non prevista e poi ha chiesto conferma: molti li hanno ritrovati con tutti i progressi. All'11 dicembre qualcuno scrive che mancano ancora o che sono nel regolamento sbagliato. Blizzard non ha spiegato la causa.",
    "Tras el mantenimiento del 8 de diciembre de 2026 algunos jugadores de WoW Forever no encontraban sus personajes. El 9 de diciembre Blizzard paró el juego para un mantenimiento imprevisto y luego pidió confirmación: muchos los recuperaron con todo su progreso. A 11 de diciembre unos pocos dicen que aún faltan o que están en el conjunto de reglas equivocado. Blizzard no ha explicado la causa.",
  ),
  description: n(
    "Characters missing in WoW Forever after 8 December 2026: who is affected, what Blizzard did on 9 December and what to do if yours is still gone.",
    "Personaggi spariti in WoW Forever dopo l'8 dicembre 2026: chi è colpito, cosa ha fatto Blizzard il 9 e cosa fare se il tuo non è ancora tornato.",
    "Personajes desaparecidos en WoW Forever tras el 8 de diciembre de 2026: a quién afecta, qué hizo Blizzard y qué hacer si el tuyo no ha vuelto.",
  ),
  highlights: {
    en: [
      { label: "What happened", text: "characters gone after the 8 December maintenance", anchor: "what" },
      { label: "The fix", text: "unplanned maintenance on 9 December, many are back", anchor: "fix" },
      { label: "Still missing?", text: "check the ruleset, do not delete or recreate, report it", anchor: "still-missing" },
    ],
    it: [
      { label: "Cosa è successo", text: "personaggi spariti dopo la manutenzione dell'8 dicembre", anchor: "cosa" },
      { label: "La correzione", text: "manutenzione straordinaria il 9 dicembre, molti sono tornati", anchor: "correzione" },
      { label: "Manca ancora?", text: "controlla il regolamento, non ricrearlo, segnalalo", anchor: "manca-ancora" },
    ],
    es: [
      { label: "Qué ha pasado", text: "personajes perdidos tras el mantenimiento del 8 de diciembre", anchor: "que" },
      { label: "La corrección", text: "mantenimiento extraordinario el 9 de diciembre, muchos han vuelto", anchor: "correccion" },
      { label: "¿Sigue faltando?", text: "mira el conjunto de reglas, no lo recrees, avisa", anchor: "sigue-faltando" },
    ],
  },
  body: n(
    `If your character disappeared from World of Warcraft: Forever between 8 and 9 December 2026, **log in again**: for many players it came back, with nothing lost. Everything below comes from the [official forum thread "Character Gone"](${THREAD}), read on 11 December.

## What happened {#what}

The first report dates from **8 December at 16:30 UTC**, right after the weekly maintenance: characters created weeks earlier were no longer in the list. Many of those writing played on the **roleplay ruleset** or had made the character in the name reservation before launch, and several play from Oceania. That is what players report: Blizzard has not said who was affected or why.

## The 9 December fix {#fix}

On 9 December the game went down for a maintenance that had not been announced. At **21:04 UTC** Kaivax of Blizzard [wrote](${KAIVAX}) that WoW Forever should be up again in the Americas and asked whether the characters could be seen and played. Many said yes, with level, items and gold untouched.

It is a separate matter from the [emergency restart](/en/news/${LIVE_SLUG}) of the following night.

## If your character is still missing {#still-missing}

A few players, up to 11 December, write that theirs is still missing or shows up under another ruleset. There is no official procedure; common sense says:

- look in **all the rulesets**, not only in yours: the differences are in our [rulesets guide](/en/guides/wow-forever-rulesets);
- **do not delete characters and do not make a new one with the same name**;
- write in the official thread and open a ticket with Blizzard support, with name, class, level and ruleset.`,
    `Se fra l'8 e il 9 dicembre 2026 il tuo personaggio è sparito da World of Warcraft: Forever, **rientra nel gioco**: per molti è tornato, senza perdere niente. Quello che segue viene dalla [discussione ufficiale "Character Gone"](${THREAD}) del forum americano, letta l'11 dicembre.

## Cosa è successo {#cosa}

La prima segnalazione è dell'**8 dicembre alle 17:30 italiane**, subito dopo la manutenzione settimanale: personaggi creati da settimane non erano più nell'elenco. Molti di quelli che scrivono giocavano con il **regolamento roleplay** o avevano creato il personaggio con la prenotazione del nome, prima del lancio, e vari giocano dall'Oceania. È quanto raccontano i giocatori: Blizzard non ha detto chi è stato colpito né perché.

## La correzione del 9 dicembre {#correzione}

Il 9 dicembre il gioco si è fermato per una manutenzione non annunciata. Alle **22:04 italiane** Kaivax di Blizzard [ha scritto](${KAIVAX}) che WoW Forever doveva essere di nuovo attivo nelle Americhe e ha chiesto se i personaggi si vedevano e si potevano usare. Molti hanno risposto di sì, con livello, oggetti e oro al loro posto.

È una cosa diversa dal [riavvio d'emergenza](/it/news/${LIVE_SLUG}) della notte seguente.

## Se il tuo personaggio manca ancora {#manca-ancora}

Qualcuno, fino all'11 dicembre, scrive che il suo manca ancora o compare sotto un altro regolamento. Una procedura ufficiale non c'è; il buon senso dice:

- guarda in **tutti i regolamenti**, non solo nel tuo: le differenze sono nella [guida ai regolamenti](/it/guides/wow-forever-rulesets);
- **non cancellare personaggi e non crearne uno nuovo con lo stesso nome**;
- scrivi nella discussione ufficiale e apri una richiesta all'assistenza Blizzard, con nome, classe, livello e regolamento.`,
    `Si entre el 8 y el 9 de diciembre de 2026 tu personaje desapareció de World of Warcraft: Forever, **vuelve a entrar**: a muchos les ha vuelto, sin perder nada. Lo que sigue viene del [hilo oficial "Character Gone"](${THREAD}) del foro de América, leído el 11 de diciembre.

## Qué ha pasado {#que}

El primer aviso es del **8 de diciembre a las 17:30 CET**, justo después del mantenimiento semanal: personajes creados semanas antes ya no estaban en la lista. Muchos de los que escriben jugaban con las **reglas de rol** o habían creado el personaje con la reserva de nombre, antes del lanzamiento, y varios juegan desde Oceanía. Es lo que cuentan los jugadores: Blizzard no ha dicho a quién afecta ni por qué.

## La corrección del 9 de diciembre {#correccion}

El 9 de diciembre el juego se detuvo para un mantenimiento sin anunciar. A las **22:04 CET** Kaivax, de Blizzard, [escribió](${KAIVAX}) que WoW Forever debía estar otra vez activo en América y preguntó si los personajes se veían y se podían usar. Muchos respondieron que sí, con nivel, objetos y oro en su sitio.

Es un asunto distinto del [reinicio urgente](/es/news/${LIVE_SLUG}) de la noche siguiente.

## Si tu personaje sigue faltando {#sigue-faltando}

Unos pocos, hasta el 11 de diciembre, dicen que el suyo aún falta o aparece con otras reglas. No hay un procedimiento oficial; el sentido común dice:

- mira en **todos los conjuntos de reglas**, no solo en el tuyo: las diferencias están en la [guía de reglas](/es/guides/wow-forever-rulesets);
- **no borres personajes ni crees uno nuevo con el mismo nombre**;
- escribe en el hilo oficial y abre una consulta al soporte de Blizzard, con nombre, clase, nivel y reglas.`,
  ),
  faq: {
    en: [
      { q: "Why is my WoW Forever character missing?", a: "Some characters vanished from the list after the maintenance of 8 December 2026. Blizzard carried out unplanned maintenance on 9 December and many came back; the cause has not been explained." },
      { q: "Are the missing WoW Forever characters back?", a: "Most of the players who answered Blizzard say yes, with their progress intact. As of 11 December 2026 a few still report characters that are missing or under the wrong ruleset." },
    ],
    it: [
      { q: "Perché il mio personaggio di WoW Forever è sparito?", a: "Dopo la manutenzione dell'8 dicembre 2026 alcuni personaggi non comparivano più nell'elenco. Blizzard ha fatto una manutenzione straordinaria il 9 dicembre e molti sono tornati; la causa non è stata spiegata." },
      { q: "I personaggi spariti di WoW Forever sono tornati?", a: "Per gran parte dei giocatori che hanno risposto a Blizzard sì, con i progressi intatti. All'11 dicembre 2026 qualcuno segnala ancora personaggi mancanti o nel regolamento sbagliato." },
    ],
    es: [
      { q: "¿Por qué ha desaparecido mi personaje de WoW Forever?", a: "Tras el mantenimiento del 8 de diciembre de 2026 algunos personajes no salían en la lista. Blizzard hizo un mantenimiento extraordinario el 9 de diciembre y muchos volvieron; la causa no se ha explicado." },
      { q: "¿Han vuelto los personajes desaparecidos de WoW Forever?", a: "Para la mayoría de los jugadores que respondieron a Blizzard, sí, con su progreso intacto. A 11 de diciembre de 2026 unos pocos dicen que aún faltan o que están con otras reglas." },
    ],
  },
};

export default item;
