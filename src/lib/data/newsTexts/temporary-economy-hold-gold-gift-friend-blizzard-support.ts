import { media } from "../../media";
import type { NewsItem } from "../news";

const n = (en: string, it: string, es: string) => ({ en, it, es });

/**
 * Temporary Economy Hold e oro regalato agli amici: risposte del supporto Blizzard (Vrakthris, forum US del Customer Support).
 * Fonti, lette l'1/1/2027 mattina:
 * - 2464788/2, 31/12 18:28 UTC: 600 oro mandati a un amico, "you don't really fit the criteria", nessuna garanzia;
 * - 2447154/25, 31/12 19:30 UTC: vendere sotto prezzo non c'entra, oro tra fratelli falso positivo possibile ma poco probabile;
 *   2447154/7, 11/12: scambio tra fazioni "isn't really supported", non proprio vietato;
 * - 2463989/16, 30/12: blocco scaduto il 26/12 ma ancora attivo; 2443003/50 (10/12) e /63 (22/12): quando aprire un ticket;
 * - 2431124/3, 27/11: di solito 72 ore, a volte di più; 2458328/35, 22/12: dati, non IA, e blocchi messi a mano;
 * - articolo di supporto 000386826 (nessuna durata indicata); Kaivax 13/10 (2381433) e 27/10 (2394005, tutto WoW).
 * I casi raccontati dai giocatori non sono verificabili: scritto così.
 */
const GIFT = "https://us.forums.blizzard.com/en/wow/t/wow-forever-%E2%80%93-gifted-600g-to-a-friend-before-quitting/2464788/2";
const UNDERCUT = "https://us.forums.blizzard.com/en/wow/t/wow-forever-temporary-economy-hold-%E2%80%93-25g-family-gift-triggered-restriction/2447154/25";
const FACTION = "https://us.forums.blizzard.com/en/wow/t/wow-forever-temporary-economy-hold-%E2%80%93-25g-family-gift-triggered-restriction/2447154/7";
const STUCK30 = "https://us.forums.blizzard.com/en/wow/t/temporary-economy-hold-going-on-10-days/2463989/16";
const TICKET = "https://us.forums.blizzard.com/en/wow/t/stuck-in-temporary-economy-hold/2443003/50";
const FRIENDS = "https://us.forums.blizzard.com/en/wow/t/stuck-in-temporary-economy-hold/2443003/63";
const HOURS = "https://us.forums.blizzard.com/en/wow/t/7-day-economy-hold/2431124/3";
const DATA = "https://us.forums.blizzard.com/en/wow/t/7-day-hold-for-what-ai-is-not-good-use-real-people/2458328/35";
const SUPPORT = "https://us.support.blizzard.com/en/help/article/000386826";
const KAIVAX = "https://us.forums.blizzard.com/en/wow/t/temporary-economy-holds-for-rmt/2381433/1";
const DIRECT = "https://us.forums.blizzard.com/en/wow/t/gold-transactions-must-be-direct/2394005/1";

const item: NewsItem = {
  slug: "temporary-economy-hold-gold-gift-friend-blizzard-support",
  date: "2027-01-01",
  source: "blizzard",
  topic: "news",
  url: GIFT,
  image: media.newsEconomyHold.src,
  imageAlt: media.newsEconomyHold.alt,
  guides: ["wow-forever-level-60-endgame", "wow-forever-camping-professions"],
  title: n(
    "Can you give gold to a friend in WoW Forever? Blizzard support answers on the Temporary Economy Hold",
    "Si può regalare oro a un amico in WoW Forever? Il supporto Blizzard risponde sul Temporary Economy Hold",
    "¿Se puede regalar oro a un amigo en WoW Forever? El soporte de Blizzard responde sobre los bloqueos",
  ),
  metaTitle: n(
    "WoW Forever economy hold: gifting gold to friends",
    "WoW Forever, economy hold: regalare oro si può?",
    "WoW Forever, economy hold: ¿se puede regalar oro?",
  ),
  summary: n(
    "Gifting gold to a friend you really play with is not what Blizzard is looking for, its support staff wrote on 31 December 2026, but they cannot rule out a mistake. Selling below the going price on the Auction House is not a problem either. Accounts suspected of trading gold for real money get a Temporary Economy Hold: no trade, mail, guild bank or Auction House until the check is over.",
    "Regalare oro a un amico con cui giocate davvero non è quello che Blizzard cerca, ha scritto il 31 dicembre 2026 il suo supporto, che però non può escludere un errore. Nemmeno vendere sotto prezzo all'Auction House è un problema. Chi è sospettato di comprare o vendere oro con soldi veri riceve un Temporary Economy Hold: niente scambi, posta, banca di gilda e Auction House fino alla fine del controllo.",
    "Regalar oro a un amigo con el que jugáis de verdad no es lo que busca Blizzard, según escribió su soporte el 31 de diciembre de 2026, aunque no puede descartar un error. Vender por debajo del precio en la Auction House tampoco es un problema. Las cuentas sospechosas de comprar o vender oro con dinero real reciben un Temporary Economy Hold: sin comercio, correo, banco de hermandad ni Auction House hasta que acabe la revisión.",
  ),
  description: n(
    "What Blizzard support says about gifting gold in WoW Forever, what a Temporary Economy Hold blocks, how long it lasts and when to open a ticket.",
    "Che cosa dice il supporto Blizzard sull'oro regalato in WoW Forever, che cosa blocca un Temporary Economy Hold, quanto dura e quando aprire un ticket.",
    "Qué dice el soporte de Blizzard sobre regalar oro en WoW Forever, qué bloquea un Temporary Economy Hold, cuánto dura y cuándo abrir un ticket.",
  ),
  highlights: {
    en: [
      { label: "Gold to a friend", text: "not what Blizzard targets, but no guarantee", anchor: "gifts" },
      { label: "Selling cheap", text: "breaks no rule", anchor: "auction-house" },
      { label: "What it blocks", text: "trade, mail, guild bank, Auction House", anchor: "what-it-blocks" },
      { label: "How long", text: "usually 72 hours, sometimes more", anchor: "how-long" },
    ],
    it: [
      { label: "Oro a un amico", text: "non è il bersaglio di Blizzard, ma nessuna garanzia", anchor: "regali" },
      { label: "Vendere sotto prezzo", text: "non viola nessuna regola", anchor: "auction-house" },
      { label: "Che cosa blocca", text: "scambi, posta, banca di gilda, Auction House", anchor: "che-cosa-blocca" },
      { label: "Quanto dura", text: "di solito 72 ore, a volte di più", anchor: "quanto-dura" },
    ],
    es: [
      { label: "Oro a un amigo", text: "no es lo que persigue Blizzard, pero sin garantías", anchor: "regalos" },
      { label: "Vender barato", text: "no incumple ninguna norma", anchor: "auction-house" },
      { label: "Qué bloquea", text: "comercio, correo, banco de hermandad, Auction House", anchor: "que-bloquea" },
      { label: "Cuánto dura", text: "normalmente 72 horas, a veces más", anchor: "cuanto-dura" },
    ],
  },
  body: n(
    `## Can you gift gold to a friend? {#gifts}

**Yes, and it should not get you in trouble, but Blizzard gives no guarantee.** A player who was leaving WoW Forever had mailed about 600 gold to a friend of ten years and asked whether the friend risked a suspension. [Vrakthris, of Blizzard's Customer Support](${GIFT}), replied on 31 December 2026 that buying and selling gold for real money (RMT) usually involves more than gold changing hands, and that two people who have been friends and played together do not really fit the criteria. He did not rule out a mistake.

On [22 December](${FRIENDS}) he had explained what is checked. The team looks at the accounts passing the gold. It often finds "friends" who have never interacted before, on fairly new accounts that hand out gold to dozens of strangers.

Blizzard has not published a safe amount or a list of what triggers a hold.

## Selling below the going price {#auction-house}

An hour later, [the same support agent](${UNDERCUT}) answered a player held after listing three pieces of armour slightly below the lowest price. He was certain that this had nothing to do with it: undercutting breaks no rule, and how much you charge is up to you. Gold traded between brothers could cause a false alarm, he added, but it is not likely.

Moving gold between Alliance and Horde through the Auction House is less clear. On [11 December](${FACTION}) support said that cross-faction trade is not really supported, though not exactly prohibited.

## What a Temporary Economy Hold blocks {#what-it-blocks}

It is a lock that Blizzard puts on an account while it investigates. According to the [support page](${SUPPORT}), during the hold you cannot use:

- trade with other players;
- mail;
- the guild bank;
- the Auction House.

The page lists nothing else, and a hold is not a ban. Blizzard [announced the system on 13 October](${KAIVAX}) and said that a hold alone leaves no permanent mark on the account. If the check finds nothing, it is removed automatically. If it finds RMT or other abuse, penalties follow.

Some holds are [placed by hand](${DATA}): support mentioned a recent exploit in Scholomance, where the accounts that may have taken part were locked until each case was checked. We covered a similar case in [Blackmaw Hold](/en/news/blackmaw-hold-exploit-dungeon-xp-ubrs-november-17) in November.

## How long it lasts {#how-long}

**The support page gives no length.** On [27 November](${HOURS}) support said that, as far as it knew, a hold usually lasts 72 hours and can be extended. On the forums many players report seven days.

## When to open a ticket {#ticket}

While the investigation is open there is nothing to appeal, and Customer Support cannot shorten it. A ticket makes sense in two cases:

- **The hold is still there after it ended.** Blizzard [knows that some get stuck](${TICKET}) and advises opening a ticket that says you are still on hold. On [30 December](${STUCK30}) support was still working on one that had expired on the 26th.
- **You received a penalty.** That is what you can appeal, not the hold.

You can see whether your account has a hold on the restrictions page of your Battle.net account.

## How to lower the risk {#lower-the-risk}

- **Do not accept gold from strangers.** Gold that came from a seller can put your account under review.
- **Pay directly.** In a post for all of World of Warcraft, [Blizzard asked on 27 October](${DIRECT}) that whoever buys a carry or another service pay the provider directly. Gold that arrives through a third player is very likely to be illicit.
- **Never buy gold.** WoW Forever has [no WoW Token, and none is planned](/en/news/no-wow-token-or-boost-in-wow-forever-blizzard-confirms).

The cases told on the forums come from the players themselves, and we cannot verify them.`,
    `## Si può regalare oro a un amico? {#regali}

**Sì, e non dovrebbe creare problemi, ma Blizzard non dà garanzie.** Un giocatore che lasciava WoW Forever aveva spedito circa 600 monete d'oro a un amico di dieci anni e chiedeva se l'amico rischiasse una sospensione. [Vrakthris, del supporto clienti di Blizzard](${GIFT}), ha risposto il 31 dicembre 2026 che nella compravendita di oro con soldi veri (RMT) di solito c'è più di un semplice passaggio di oro, e che due persone amiche che hanno giocato insieme non rientrano davvero nei criteri. Non ha escluso un errore.

Il [22 dicembre](${FRIENDS}) aveva spiegato che cosa si controlla. La squadra guarda gli account che si passano l'oro. Spesso trova «amici» che non si sono mai parlati prima, con account piuttosto nuovi che regalano oro a decine di sconosciuti.

Blizzard non ha pubblicato una cifra sicura né un elenco di ciò che fa scattare il blocco.

## Vendere sotto prezzo {#auction-house}

Un'ora dopo [lo stesso addetto](${UNDERCUT}) ha risposto a un giocatore bloccato dopo aver messo in vendita tre armature a poco meno del prezzo più basso. Si è detto certo che non c'entrasse niente: vendere a meno degli altri non viola nessuna regola, e il prezzo lo decidete voi. Anche l'oro passato tra fratelli potrebbe far scattare un falso allarme, ha aggiunto, ma è poco probabile.

Meno chiaro è il passaggio di oro tra Alleanza e Orda con l'Auction House. L'[11 dicembre](${FACTION}) il supporto ha scritto che lo scambio tra fazioni non è davvero previsto, anche se non è proprio vietato.

## Che cosa blocca un Temporary Economy Hold {#che-cosa-blocca}

È un blocco che Blizzard mette su un account mentre indaga. Secondo la [pagina del supporto](${SUPPORT}), finché dura non potete usare:

- gli scambi con altri giocatori;
- la posta;
- la banca di gilda;
- l'Auction House.

La pagina non elenca altro, e il blocco non è un ban. Blizzard ha [annunciato il sistema il 13 ottobre](${KAIVAX}) e ha detto che il solo blocco non lascia segni permanenti sull'account. Se il controllo non trova niente, si toglie da solo. Se trova RMT o altri abusi, arrivano le sanzioni.

Alcuni blocchi sono [messi a mano](${DATA}): il supporto ha citato un exploit recente a Scholomance, con gli account forse coinvolti fermati fino alla verifica di ogni caso. Di un caso simile, a [Blackmaw Hold](/it/news/blackmaw-hold-exploit-dungeon-xp-ubrs-november-17), avevamo scritto a novembre.

## Quanto dura {#quanto-dura}

**La pagina del supporto non indica una durata.** Il [27 novembre](${HOURS}) il supporto ha scritto che, per quanto ne sa, un blocco dura di solito 72 ore e può essere prolungato. Sui forum molti giocatori parlano di sette giorni.

## Quando aprire un ticket {#ticket}

Finché l'indagine è aperta non c'è niente da contestare, e il supporto clienti non può accorciarla. Un ticket ha senso in due casi:

- **Il blocco è finito ma resta attivo.** Blizzard [sa che alcuni rimangono incastrati](${TICKET}) e consiglia di aprire un ticket scrivendo che siete ancora bloccati. Il [30 dicembre](${STUCK30}) il supporto stava ancora lavorando su uno scaduto il 26.
- **Avete ricevuto una sanzione.** È quella che si può contestare, non il blocco.

Se il vostro account è bloccato lo vedete nella pagina delle restrizioni del vostro account Battle.net.

## Come ridurre il rischio {#ridurre-il-rischio}

- **Non accettate oro da sconosciuti.** L'oro che viene da un venditore può far finire sotto controllo il vostro account.
- **Pagate direttamente.** In un messaggio per tutto World of Warcraft, il [27 ottobre Blizzard ha chiesto](${DIRECT}) che chi compra un carry o un altro servizio passi l'oro direttamente a chi lo offre. L'oro che arriva da un terzo giocatore è molto probabilmente illecito.
- **Non comprate mai oro.** In WoW Forever [il WoW Token non c'è e non è previsto](/it/news/no-wow-token-or-boost-in-wow-forever-blizzard-confirms).

I casi letti sui forum li raccontano i giocatori stessi, e non possiamo verificarli.`,
    `## ¿Se puede regalar oro a un amigo? {#regalos}

**Sí, y no debería daros problemas, pero Blizzard no ofrece garantías.** Un jugador que dejaba WoW Forever había enviado por correo unas 600 monedas de oro a un amigo de hace diez años y preguntaba si este se arriesgaba a una suspensión. [Vrakthris, del servicio de atención al cliente de Blizzard](${GIFT}), respondió el 31 de diciembre de 2026 que en la compraventa de oro con dinero real (RMT) suele haber algo más que un simple traspaso de oro, y que dos personas que son amigas y han jugado juntas no encajan realmente en los criterios. No descartó un error.

El [22 de diciembre](${FRIENDS}) había explicado qué se comprueba. El equipo mira las cuentas que se pasan el oro. A menudo encuentra «amigos» que nunca habían tenido contacto, con cuentas bastante nuevas que regalan oro a decenas de desconocidos.

Blizzard no ha publicado una cantidad segura ni una lista de lo que activa el bloqueo.

## Vender por debajo del precio {#auction-house}

Una hora después, [el mismo agente](${UNDERCUT}) respondió a un jugador bloqueado tras poner a la venta tres armaduras un poco por debajo del precio más bajo. Aseguró que eso no tenía nada que ver: vender más barato que los demás no incumple ninguna norma, y el precio lo decidís vosotros. El oro entre hermanos podría causar una falsa alarma, añadió, pero es poco probable.

Menos claro es pasar oro entre la Alianza y la Horda con la Auction House. El [11 de diciembre](${FACTION}) el soporte escribió que el comercio entre facciones no está realmente contemplado, aunque tampoco está exactamente prohibido.

## Qué bloquea un Temporary Economy Hold {#que-bloquea}

Es un bloqueo que Blizzard aplica a una cuenta mientras investiga. Según la [página de soporte](${SUPPORT}), mientras dura no podéis usar:

- el comercio con otros jugadores;
- el correo;
- el banco de hermandad;
- la Auction House.

La página no menciona nada más, y el bloqueo no es un baneo. Blizzard [anunció el sistema el 13 de octubre](${KAIVAX}) y dijo que el bloqueo por sí solo no deja marcas permanentes en la cuenta. Si la revisión no encuentra nada, se retira automáticamente. Si encuentra RMT u otros abusos, llegan las sanciones.

Algunos bloqueos se [aplican a mano](${DATA}): el soporte citó un exploit reciente en Scholomance, con las cuentas posiblemente implicadas bloqueadas hasta revisar cada caso. De un caso parecido, en [Blackmaw Hold](/es/news/blackmaw-hold-exploit-dungeon-xp-ubrs-november-17), hablamos en noviembre.

## Cuánto dura {#cuanto-dura}

**La página de soporte no indica una duración.** El [27 de noviembre](${HOURS}) el soporte escribió que, hasta donde sabe, un bloqueo suele durar 72 horas y puede ampliarse. En los foros muchos jugadores hablan de siete días.

## Cuándo abrir un ticket {#ticket}

Mientras la investigación sigue abierta no hay nada que apelar, y el servicio de atención al cliente no puede acortarla. Un ticket tiene sentido en dos casos:

- **El bloqueo ha terminado pero sigue activo.** Blizzard [sabe que algunos se quedan atascados](${TICKET}) y aconseja abrir un ticket diciendo que seguís bloqueados. El [30 de diciembre](${STUCK30}) el soporte aún trabajaba en uno que había caducado el día 26.
- **Habéis recibido una sanción.** Eso es lo que se puede apelar, no el bloqueo.

Podéis ver si vuestra cuenta está bloqueada en la página de restricciones de vuestra cuenta de Battle.net.

## Cómo reducir el riesgo {#reducir-el-riesgo}

- **No aceptéis oro de desconocidos.** El oro que viene de un vendedor puede poner vuestra cuenta bajo revisión.
- **Pagad directamente.** En un mensaje para todo World of Warcraft, [Blizzard pidió el 27 de octubre](${DIRECT}) que quien compre un carry u otro servicio entregue el oro directamente a quien lo ofrece. El oro que llega a través de un tercer jugador es muy probablemente ilícito.
- **No compréis oro nunca.** En WoW Forever [no hay WoW Token ni está previsto](/es/news/no-wow-token-or-boost-in-wow-forever-blizzard-confirms).

Los casos de los foros los cuentan los propios jugadores, y no podemos verificarlos.`,
  ),
  faq: {
    en: [
      { q: "Can I send gold to a friend in WoW Forever?", a: "Yes. Blizzard support wrote on 31 December 2026 that friends who have played together do not really fit the criteria for gold trading with real money. It cannot guarantee that a mistake never happens." },
      { q: "How long does a Temporary Economy Hold last?", a: "Blizzard's support page gives no length. On 27 November 2026 support said it is usually 72 hours and can be extended; many players report seven days." },
      { q: "Is a Temporary Economy Hold a ban?", a: "No. You can no longer use trade, mail, the guild bank and the Auction House while Blizzard investigates. If nothing is found, the hold is removed automatically and leaves no permanent mark." },
      { q: "Can I appeal an economy hold?", a: "Not while the investigation is open. You can appeal a penalty that follows it, and you can open a ticket if the hold stays on after it has ended." },
    ],
    it: [
      { q: "Posso mandare oro a un amico in WoW Forever?", a: "Sì. Il supporto Blizzard ha scritto il 31 dicembre 2026 che due amici che hanno giocato insieme non rientrano davvero nei criteri della compravendita di oro con soldi veri. Non può però garantire che non ci siano mai errori." },
      { q: "Quanto dura un Temporary Economy Hold?", a: "La pagina del supporto Blizzard non indica una durata. Il 27 novembre 2026 il supporto ha parlato di 72 ore di solito, prolungabili; molti giocatori riferiscono sette giorni." },
      { q: "Il Temporary Economy Hold è un ban?", a: "No. Non si possono più usare scambi, posta, banca di gilda e Auction House mentre Blizzard indaga. Se non emerge niente, il blocco si toglie da solo e non lascia segni permanenti." },
      { q: "Si può contestare un economy hold?", a: "Non finché l'indagine è aperta. Si può contestare la sanzione che eventualmente segue, e si può aprire un ticket se il blocco resta attivo dopo la fine." },
    ],
    es: [
      { q: "¿Puedo enviar oro a un amigo en WoW Forever?", a: "Sí. El soporte de Blizzard escribió el 31 de diciembre de 2026 que dos amigos que han jugado juntos no encajan realmente en los criterios de la compraventa de oro con dinero real. No puede garantizar que nunca haya errores." },
      { q: "¿Cuánto dura un Temporary Economy Hold?", a: "La página de soporte de Blizzard no indica una duración. El 27 de noviembre de 2026 el soporte habló de 72 horas normalmente, ampliables; muchos jugadores hablan de siete días." },
      { q: "¿El Temporary Economy Hold es un baneo?", a: "No. No se pueden usar el comercio, el correo, el banco de hermandad ni la Auction House mientras Blizzard investiga. Si no aparece nada, el bloqueo se retira solo y no deja marcas permanentes." },
      { q: "¿Se puede apelar un economy hold?", a: "No mientras la investigación está abierta. Se puede apelar la sanción que llegue después, y se puede abrir un ticket si el bloqueo sigue activo tras haber terminado." },
    ],
  },
};

export default item;
