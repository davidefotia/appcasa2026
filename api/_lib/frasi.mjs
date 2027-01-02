// Stesse regole dell'app Android (Frasi.kt).
export const CATEGORIE_SPESA = ['Alimentari', 'Scuola', 'Casa', 'Trasporti', 'Sport', 'Salute', 'Acquisti', 'Tempo libero', 'Tasse e multe', 'Altro'];
const NUM = '(\\d{1,3}(?:\\.\\d{3})+(?:,\\d{1,2})?|\\d+(?:[.,]\\d{1,2})?)';
const VERBO = /^\s*(aggiungi|aggiungere|metti|segna|inserisci|crea)\s+/i;
const EURO_E = /(\d+)\s*(?:€|euro)\s+e\s+(\d{1,2})(?!\d)(\s*centesimi)?/i;
const IMPORTO = new RegExp(`${NUM}\\s*(?:€|euro)|€\\s*${NUM}`, 'i');
const LISTA = /\s*(?:alla|nella|in|sulla|a)?\s*lista(?:\s+della|\s+di)?(?:\s+spesa)?(?=\s|$)|\s*da\s+comprare(?=\s|$)/gi;
const MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
const GIORNI = ["luned[iì]'?", "marted[iì]'?", "mercoled[iì]'?", "gioved[iì]'?", "venerd[iì]'?", 'sabato', 'domenica'];
const DATA = new RegExp(`(?:^|\\s)(?:il\\s+)?(\\d{1,2}|primo)\\s+(${MESI.join('|')})(?:\\s+(20\\d{2}))?(?=\\s|$)`, 'i');
const RELATIVO = /(?:^|\s)(dopodomani|domani|oggi|stasera)(?=\s|$)/i;
const ORA = /(?:^|\s)(?:alle|all'|ore|dalle)\s*(una|\d{1,2})(?:(?:[:.]|\s+e\s+)(\d{2}|mezza|mezzo|un quarto))?(\s+(?:di|del)\s+(?:mattina|mattino|pomeriggio|sera|notte))?(?=\s|$)/i;
// In ordine: mangiare fuori vince su tutto, la spesa al supermercato arriva per ultima.
const REGOLE = [
  ['Alimentari', /\b(?:mc ?don|mac ?don|burger|hamburger|kfc|kebab|sushi|pokeria|poke|pizz(?:a|e|eri)|piadin|focacc|panin(?:o|i|oteca)\b(?! figurin)|tramezzin|ristorant|trattori|osteri|rosticceri|tavola calda|pasticceri|gelat[oi]|gelateri|cornett|cappuccin|colazion|merend|pranz|aperitiv|deliveroo|glovo|just ?eat|starbucks|autogrill|roadhouse|old wild west|birreri|enotec|street food|fast food)|\b(?:bar|pub|mc|caffe|caffetteria|cena|cene|asporto|take away)\b/],
  ['Salute', /\b(?:farmac|parafarmac|medic|dentist|ortodon|pediatr|visita\b(?! (?:al|allo|alla|ai|agli|guidata|museo))|ticket sanitario|analisi|ottic|occhiali|lenti a contatto|terapi|fisioterap|logoped|vaccin|psicolog|oculist|dermatolog|ortoped|radiografi|ecografi|ospedal|integrator|tachipirin|antibiotic|aerosol)/],
  ['Sport', /\b(?:karate|basket|hip ?hop|ginnastic|palestr|piscin|calci(?:o|etto)\b|danza|nuoto|tennis|padel|pallavolo|volley|judo|rugby|sport(?!ell)|decathlon|cisalfa|scarpini)/],
  ['Scuola', /\b(?:scuol|scolastic|mensa\b|libr[oi]\b|gita\b|gite\b|quadern|asilo|nido\b|zaino|astucci|grembiul|ripetizion|doposcuola|centro estivo|cancelleri|diario\b|maestr|insegnant)/],
  ['Trasporti', /\b(?:gasolio|diesel|benzin|carburant|rifornimento|autostrad|telepass|casell|pedaggi|parchegg|parcometr|strisce blu|tren[oi]\b|trenitalia|italo\b|metro\b|metrebus|atac\b|autobus|bus\b|taxi|uber\b|aere[oi]\b|vol[oi]\b|traghett|scooter|motorin|casco\b|bollo|meccanic|gommist|gomme\b|pneumatic|tagliando|revisione|officina|autolavaggi|carrozzer|assicurazione (?:auto|macchina|moto)|olio motore|petroli\b|unipolmove|q8\b|esso\b|tamoil|enilive)/],
  ['Casa', /\b(?:condomini|bollett|luce\b|gas\b|internet|fibra\b|sorgenia|iliad|affitt|mutuo|idraulic|elettricist|ikea|leroy|brico|obi\b|mobil[ei]\b|divan|materass|detersiv|ferrament|lampadin|riparazion|caldai|colf\b|pulizi|elettrodomestic|lavatric|lavastovigli|frigorifer|imbianchin|giardin|piant[ae]\b|tende\b|lenzuol|asciugaman)/],
  ['Tasse e multe', /\b(?:tass[ae]\b|mult[ae]\b|impost[ae]\b|imu\b|tari\b|f24\b|pagopa|agenzia delle entrate|irpef|ztl\b|sanzion)/],
  ['Tempo libero', /\b(?:cinema|teatr|concert|ticketone|eventim|muse[oi]\b|mostra\b|spotify|netflix|disney|amazon (?:music|prime)|google play|playstation|videogioc|hotel|albergo|vacanz|viaggi|campeggi|luna park|zoo\b)/],
  ['Acquisti', /\b(?:amazon|ebay|vinted|zalando|temu|shein|subito\b|ovs\b|zara\b|primark|decathlon|vestit|abbigliament|scarpe\b|giubbott|regal[oi]\b|gioiell|stroili|profum|elettronic|computer|telefono\b|cellulare|giocattol)/],
  ['Alimentari', /\b(?:supermercat|ipermercat|minimarket|discount|alimentar|mercato\b|frutt|verdur|ortaggi|fruttivendol|macell|salumi|pescheri|panett|pandor|panifici|fornaio|biscott|dolc[ei]\b|formagg|prosciutt|mozzarell|yogurt|caramell|cioccolat|bevand|birr[ae]\b|snack|satispay|eurospin|esselunga|carrefour|conad|lidl|todis|despar|eurospar|naturasi|eataly|gros\b)|\b(?:pane|forno|carne|pesce|pollo|latte|uov[ao]|acqua|vin[oi]|olio|pasta|riso|cibo|pasto|pasti|torta|pam|coop|iper|aldi|penny|elite|tigre|md|tuodi)\b|^spesa$|\bspesa (?:online|settiman|gross|mensil|al\b|alla\b|da\b)/],
];
/** I reparti nell'ordine in cui si gira al supermercato. Vale la prima regola che combacia. */
export const ORDINE_REPARTI = ['Frutta e verdura', 'Frigo', 'Colazione', 'Senza glutine', 'Dispensa', 'Gastronomia', 'Casa e igiene', 'Carne', 'Surgelati'];
const REPARTI = [
  ['Surgelati', /surgelat|bastoncin|merluzzo|gelat[oi]|ghiaccio/i],
  ['Casa e igiene', /detersiv|sapone|shampoo|bagnoschiuma|carta|pannolin|spugn|dentifricio|ammorbident|sacch|salviett|fazzolett|tovagliol|candeggin/i],
  ['Colazione', /cereal|corn ?flakes|biscott|pandor|panetton|torron|zuccher|latte( |$)|marmellat|nutella|merendin|cacao|miele|caff[eè]|(^| )t[eè]( |$)/i],
  ['Senza glutine', /senza glutine|(^| )sg( |$)|sch[aä]r/i],
  ['Frigo', /sfoglia|bris[eé]e|frolla/i],
  ['Dispensa', /tonno|legumi|lenticchi|passata|pelati|polpa di pomodor|(^| )ceci( |$)|fagioli|(^| )mais( |$)|piselli|olive( |$)|pesto/i],
  ['Gastronomia', /prosciutt|speck|salam[ei]|salumi|mortadell|bresaola|parmigian|(^| )grana( |$)/i],
  ['Dispensa', /past[ae]( |$)|pastina|(^| )riso( |$)|farina|succo|lievito|curcuma/i],
  ['Carne', /pollo|carne|manzo|macinat|maiale|vitell|tacchino|salsicc|fettine|hamburger|bistecc/i],
  ['Frutta e verdura', /(^| )mel[ae]( |$)|(^| )per[ae]( |$)|banan|aranc|mandarin|clementin|limon|zucc|insalata|lattuga|rucola|pomodor|pachino|patat|carot|cipoll|porr[oi]( |$)|aglio|broccol|spinaci|frutta|verdura|finocch|kiwi|(^| )uva( |$)|peperon|melanzan|basilico|rosmarino/i],
  ['Frigo', /uov[ao]|mozzarell|yogurt|burro|formagg|philadelphia|panna|budin|ricotta|stracchino|salmone|pesce|wurstel/i],
];
export const posto = (r) => { const i = ORDINE_REPARTI.indexOf(r); return i < 0 ? 99 : i; };

export const due = (n) => String(n).padStart(2, '0');
export const iso = (d) => `${d.getFullYear()}-${due(d.getMonth() + 1)}-${due(d.getDate())}`;
export const data = (s) => { const [a, m, g] = s.split('-').map(Number); return new Date(a, m - 1, g); };
export const piu = (s, n) => { const d = data(s); d.setDate(d.getDate() + n); return iso(d); };

/** Dai campi della finestra all'inizio e alla fine come li vuole Google Calendar. */
export function orari({ tutto, g, g2, o1, o2 }, tz) {
  if (tutto) return { start: { date: g, dateTime: null, timeZone: null }, end: { date: piu(g2 < g ? g : g2, 1), dateTime: null, timeZone: null } };
  const quando = (giorno, ora) => { const d = data(giorno), [h, m] = ora.split(':').map(Number); d.setHours(h, m); return d; };
  const da = quando(g, o1);
  let a = quando(g2 < g ? g : g2, o2);
  if (a <= da) a = quando(piu(g, 1), o2); // finisce dopo mezzanotte
  return { start: { dateTime: da.toISOString(), date: null, timeZone: tz }, end: { dateTime: a.toISOString(), date: null, timeZone: tz } };
}

export function maiuscola(s) {
  const x = s.replace(/\s+/g, ' ').replace(/^[\s,.\-]+|[\s,.\-]+$/g, '');
  return x.charAt(0).toUpperCase() + x.slice(1);
}
export function centesimi(testo) {
  let t = testo.trim();
  if (t.includes(',')) t = t.replaceAll('.', '').replace(',', '.');
  else if (/^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replaceAll('.', '');
  if (!/^\d+(\.\d*)?$|^\.\d+$/.test(t)) return null;
  const c = Math.trunc(Number((Number(t) * 100).toFixed(4)));
  return c >= 1 && c <= 99999999 ? c : null;
}
/** Le categorie corrette a mano, condivise tra i due telefoni: valgono più delle regole. */
let imparate = {};
export const ricorda = (p) => { imparate = p || {}; };
export const chiave = (d) => d.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
export function categoriaSpesa(d, altro = 'Altro') {
  const k = chiave(d), note = Object.entries(imparate).filter((x) => CATEGORIE_SPESA.includes(x[1]));
  const n = note.find(([p]) => p === k) || note.filter(([p]) => p.length >= 4 && ` ${k} `.includes(` ${p} `)).sort((a, b) => b[0].length - a[0].length)[0];
  return n ? n[1] : (REGOLE.find((r) => r[1].test(k)) || [altro])[0];
}
/** Se la categoria l'ha scelta una persona, la prossima volta Tribù la propone da sola. Dà la parola da ricordare. */
export function impara(d, categoria, altro = 'Altro') {
  const k = chiave(d);
  if (!k || k === 'spesa' || k.length > 60 || categoriaSpesa(d, altro) === categoria) return null;
  imparate = { ...imparate, [k]: categoria };
  return k;
}
export function reparto(p) {
  return (REPARTI.find((r) => r[1].test(p)) || ['Dispensa'])[0];
}
/** I prodotti salvati con i nomi di prima («Barattoli», «Dispensa e salumi») passano ai reparti di adesso. */
export const repartoDi = (nome, r) => (!r || r === 'Barattoli' || r === 'Dispensa e salumi' || /^lenticchi/i.test(nome) ? reparto(nome) : r);
/** Una lista arrivata da un link: «Reparto:Prodotto=nota,Prodotto;Reparto:…», con + al posto degli spazi. */
export function leggiLink(x) {
  let t; try { t = decodeURIComponent(x.replace(/\+/g, ' ')); } catch { return []; }
  return t.split(';').flatMap((sez) => {
    const i = sez.indexOf(':'), r = sez.slice(0, i).trim().slice(0, 40);
    return i < 1 ? [] : sez.slice(i + 1).split(',').map((v) => { const [nome, nota = ''] = v.split('='); return { nome: nome.trim().slice(0, 60), nota: nota.trim().slice(0, 40), reparto: r }; }).filter((v) => v.nome);
  }).slice(0, 200);
}
export const separa = (t) => t.split(/\s*,\s*|\s+e\s+/i).map(maiuscola).filter(Boolean);

export function capisci(frase, oggi) {
  const t = frase.trim().replace(VERBO, '');
  return t.trim() ? promemoria(t, oggi) || spesa(t) || lista(t) || senzaEuro(t, oggi) || fare(t, oggi) || evento(t, oggi) : null;
}
/** Una frase scritta o detta dentro Da fare: è sempre una cosa da fare, con la data se c'è. */
export function daFare(t, oggi) {
  for (const f of [t, 'da fare: ' + t]) { const c = capisci(f, oggi); if (c?.tipo === 'fare') return c; }
  return { tipo: 'fare', testo: maiuscola(t), scade: null };
}
const RICORDA = /^\s*(?:ricordami|ricordaci|ricordati|ricorda|ricordare|devo|dobbiamo|(?:tra\s+le\s+cose\s+)?da\s+fare|to-?\s?do)(?:\s+(?:di|che|anche))?[\s:,]+(?=\S)/i;
const DA_FARE = /\s+(?:(?:al|alla|alle|ai|nel|nella|nelle|tra|fra)\s+)?(?:(?:le\s+)?cose\s+)?(?:da\s+fare|to-?\s?do)\s*$/i;
const INFINITO = /^\s*\p{L}{2,}(?:are|ere|ire|arsi|ersi|irsi|arlo|arla|arli|arle)\s+\S/iu;
const togliGiorno = (t, oggi) => { const e = evento(t, oggi); return e ? { testo: e.titolo, scade: e.giorno, ora: e.ora } : { testo: maiuscola(t), scade: null, ora: null }; };
/** «Ricordami di…», «devo…», «… da fare»: una cosa da fare, a meno che ci sia un'ora precisa. */
function promemoria(t, oggi) {
  const x = RICORDA.test(t) ? t.replace(RICORDA, '') : DA_FARE.test(t) ? t.replace(DA_FARE, '') : null;
  if (!x?.trim()) return null;
  const f = togliGiorno(x, oggi);
  return f.ora ? evento(x, oggi) : { tipo: 'fare', testo: f.testo, scade: f.scade };
}
/** «Chiamare l'idraulico»: comincia con un verbo e non ha un'ora. */
function fare(t, oggi) {
  if (!INFINITO.test(t)) return null;
  const f = togliGiorno(t, oggi);
  return f.ora ? null : { tipo: 'fare', testo: f.testo, scade: f.scade };
}
function spesa(t) {
  const dop = t.match(EURO_E), m = dop || t.match(IMPORTO);
  if (!m) return null;
  const c = dop ? Number(dop[1]) * 100 + Number(dop[2]) : centesimi(m[1] || m[2]);
  if (!c) return null;
  const descrizione = maiuscola(t.replace(m[0], ' ')
    .replace(/^\s*(?:una\s+)?(?:nuova\s+)?spesa(?!\s+online)(?=\s|$)/i, ' ')
    .replace(/^\s*(?:(?:di|da|per|del|della)\s+)+/i, '')) || 'Spesa';
  return { tipo: 'spesa', centesimi: c, descrizione, categoria: categoriaSpesa(descrizione) };
}
const ORARIO = /(?:^|\s)(?:alle|all'|ore|dalle)\s*\d/i;
const NUDI = [/(^|\s)((?:\d{1,3}(?:\.\d{3})+|\d+),\d{2})(?![\d.,:]|\s*(?:kg|g|gr|grammi|chil[io]|ett[io]|l|litr[io]|ml|cl|%|ore|ora|minuti|giorni|pezzi|confezioni|pacchi)(?=\s|$))/i, /(^\s*(?:una\s+)?(?:nuova\s+)?spesa\s+(?:(?:di|da)\s+)?|^\s*)((?:\d{1,3}(?:\.\d{3})+|\d+)(?:[.,]\d{1,2})?)(?![\d.,:]|\s*(?:kg|g|gr|grammi|chil[io]|ett[io]|l|litr[io]|ml|cl|%|ore|ora|minuti|giorni|pezzi|confezioni|pacchi)(?=\s|$))/i, /(^\s*(?:una\s+)?(?:nuova\s+)?spesa(?:\s+\S+){1,3}?\s+)((?:\d{1,3}(?:\.\d{3})+|\d+)(?:[.,]\d{1,2})?)(?=\s*$)/i];
/** La dettatura spesso si mangia «euro»: «221,75 di spesa», «spesa 50 mensa», «20 di farmacia». Date, orari e quantità restano fuori. */
function senzaEuro(t, oggi) {
  if (ORARIO.test(t) || evento(t, oggi)) return null;
  const x = t.replace(/^\s*(?:ho|abbiamo)\s+(?:speso|pagato)\s+/i, 'spesa ').replace(/(\d)\s+e\s+(\d{2})(?!\d)/, '$1,$2');
  for (const [i, r] of NUDI.entries()) {
    const m = x.match(r);
    // un numero intero da solo all'inizio vale solo con «di», «da» o «per»: «2 latte» non è una spesa
    if (m && !(i === 1 && !m[1].trim() && !/^\s+(?:di|da|per)\s/i.test(x.slice(m[0].length)))) return spesa(x.replace(m[0], `${m[0]} euro `));
  }
  return null;
}
function lista(t) {
  if (t.search(LISTA) < 0) return null;
  const prodotti = separa(t.replace(LISTA, ' '));
  return prodotti.length ? { tipo: 'lista', prodotti } : null;
}
function evento(t, oggi) {
  let resto = t, giorno = null;
  const d = resto.match(DATA), rel = resto.match(RELATIVO);
  if (d) {
    const g = Number(d[1]) || 1, mese = MESI.indexOf(d[2].toLowerCase());
    let anno = Number(d[3]) || data(oggi).getFullYear();
    let x = new Date(anno, mese, g);
    if (x.getMonth() !== mese) return null;
    if (!d[3] && iso(x) < oggi) x = new Date(anno + 1, mese, g);
    giorno = iso(x);
    resto = resto.replace(d[0], ' ');
    for (const w of GIORNI) resto = resto.replace(new RegExp(`(?:^|\\s)${w}(?=\\s|$)`, 'i'), ' ');
  } else if (rel) {
    giorno = piu(oggi, { domani: 1, dopodomani: 2 }[rel[1].toLowerCase()] || 0);
    resto = resto.replace(rel[0], ' ');
  } else {
    for (let i = 0; i < 7; i++) {
      const m = resto.match(new RegExp(`(?:^|\\s)${GIORNI[i]}(?:\\s+prossim[oa])?(?=\\s|$)`, 'i'));
      if (!m) continue;
      const adesso = (data(oggi).getDay() + 6) % 7;
      giorno = piu(oggi, ((i - adesso + 7) % 7) || 7);
      resto = resto.replace(m[0], ' ');
      break;
    }
  }
  let ora = null;
  const o = resto.match(ORA);
  if (o) {
    let h = o[1].toLowerCase() === 'una' ? 1 : Number(o[1]);
    const x = (o[2] || '').toLowerCase();
    const min = !x ? 0 : /mezz/.test(x) ? 30 : x === 'un quarto' ? 15 : Number(x);
    const parte = (o[3] || '').toLowerCase();
    if (h >= 1 && h <= 11 && (/pomeriggio|sera/.test(parte) || (rel && rel[1].toLowerCase() === 'stasera'))) h += 12;
    else if (h >= 1 && h <= 6 && !/mattin|notte/.test(parte)) h += 12;
    if (h > 23 || min > 59) return null;
    ora = `${due(h)}:${due(min)}`;
    resto = resto.replace(o[0], ' ');
  }
  if (!giorno && !ora) return null;
  const titolo = maiuscola(resto.replace(/^\s*(?:un\s+)?(?:evento|appuntamento|impegno)(?=\s)/i, ' ')) || 'Impegno';
  return { tipo: 'evento', titolo, giorno: giorno || oggi, ora, calendario: 'FAMIGLIA' };
}

const CIELO = (c) => (c === 0 ? 'Sereno' : c <= 2 ? 'Poco nuvoloso' : c === 3 ? 'Nuvoloso' : c <= 48 ? 'Nebbia' : c <= 57 ? 'Pioviggine' : (c >= 71 && c <= 77) || c === 85 || c === 86 ? 'Neve' : c >= 95 ? 'Temporale' : 'Pioggia');
/** Dalla previsione oraria di Open-Meteo a tre fasce: mattina, pomeriggio, sera. */
export function riassumi(j) {
  const fascia = (nome, da, a) => {
    const cod = j.hourly.weather_code.slice(da, a), pioggia = Math.max(0, ...j.hourly.precipitation_probability.slice(da, a));
    const conta = {};
    cod.forEach((c) => { conta[CIELO(c)] = (conta[CIELO(c)] || 0) + 1; });
    // se piove davvero lo dice la fascia, altrimenti vale il cielo più frequente
    const peggio = CIELO(Math.max(...cod));
    const cielo = pioggia >= 50 && Math.max(...cod) > 48 ? peggio : Object.entries(conta).sort((x, y) => y[1] - x[1])[0][0];
    return { nome, cielo, pioggia };
  };
  return { ora: Math.round(j.current.temperature_2m), min: Math.round(j.daily.temperature_2m_min[0]), max: Math.round(j.daily.temperature_2m_max[0]), fasce: [fascia('Mattina', 7, 13), fascia('Pomeriggio', 13, 19), fascia('Sera', 19, 24)] };
}

/** Gli impegni di una corsia su più file, così due che si accavallano restano visibili e toccabili. [largo] è la larghezza minima in ore. */
export function file(voci, largo, fine) {
  const f = [];
  for (const v of [...voci].sort((x, y) => x.da - y.da || y.a - x.a)) {
    const w = Math.max(v.a - v.da, largo), x = Math.min(v.da, fine - w);
    const r = f.find((l) => l[l.length - 1].x + l[l.length - 1].w <= x + 0.01);
    if (r) r.push({ ...v, x, w }); else f.push([{ ...v, x, w }]);
  }
  return f;
}

// ---- entrate, spese fisse, scadenze, accantonamenti ----
/** Sposta una data di n mesi, restando nel mese giusto (31 gennaio + 1 = 28 febbraio). */
export function piuMesi(g, n) { const [a, m, d] = g.split('-').map(Number), fine = new Date(a, m + n, 0); return iso(new Date(fine.getFullYear(), fine.getMonth(), Math.min(d, fine.getDate()))); }
export const vale = (f, mese) => f.dal <= mese && (!f.fine || mese <= f.fine);
/** La prossima volta che si paga una scadenza che non è mensile. */
export function prossima(f, oggi) { let k = 0; while (piuMesi(f.quando, k * f.ogni) < oggi) k++; return piuMesi(f.quando, k * f.ogni); }
/** I conti di un mese. Le scadenze pesano con la loro quota, così non arrivano tutte insieme. */
export function conti(fisse, mese) {
  const v = fisse.filter((f) => vale(f, mese)), somma = (l) => l.reduce((t, f) => t + f.centesimi, 0), di = (t) => v.filter((f) => f.tipo === t);
  const r = { entrate: somma(di('entrata')), mensili: somma(di('fissa')), risparmi: somma(di('accantonamento')), quote: Math.round(di('scadenza').reduce((t, f) => t + f.centesimi / f.ogni, 0)) };
  return { ...r, disponibile: r.entrate - r.mensili - r.risparmi - r.quote };
}
// ---- quanto si può spendere fino alla prossima entrata ----
const FESTE = ['01-01', '05-01', '12-25', '12-26'];
/** Gli addebiti che cadono di sabato, domenica o a banche chiuse passano al primo giorno utile. */
export function lavorativo(g) { while ([0, 6].includes(data(g).getDay()) || FESTE.includes(g.slice(5))) g = piu(g, 1); return g; }
/** I giorni in cui una voce si muove, dopo [da] e fino ad [a] compreso. */
export function giorni(f, da, a) {
  const r = [];
  if (f.tipo === 'scadenza') {
    for (let k = 0, g = f.quando; g <= a; k++, g = piuMesi(f.quando, k * f.ogni)) if (vale(f, g.slice(0, 7))) r.push(lavorativo(g));
  } else for (let m = piuMesi(da.slice(0, 7) + '-01', -1); m <= a; m = piuMesi(m, 1)) {
    const [y, x] = m.split('-').map(Number), g = m.slice(0, 8) + due(Math.min((x === 12 && f.dicembre) || f.giorno || 1, new Date(y, x, 0).getDate()));
    if (vale(f, m.slice(0, 7))) r.push(f.tipo === 'entrata' ? g : lavorativo(g));
  }
  return r.filter((g) => g > da && g <= a);
}
export const arrivo = (f, g) => `${f.nome.toLowerCase().trim()}|${g}`;
/**
 * Quanto si può spendere dal conto fino alla prossima entrata. Il saldo vale dal momento in cui è stato scritto:
 * comprende già quello che si è mosso quel giorno. Un'entrata conta dal suo giorno, o da quando si segna come arrivata.
 * Se dopo la prossima entrata c'è un periodo più magro, una parte va tenuta per allora ([parte]).
 */
export function fino(saldo, fisse, spese, oggi) {
  const da = iso(new Date(saldo.il)), a = piu(oggi, 100), entrate = [], uscite = [];
  for (const f of fisse) for (const g of giorni(f, da, a)) (f.tipo === 'entrata' ? entrate : uscite).push({ nome: f.nome, c: f.centesimi, g, k: arrivo(f, g) });
  const segno = (e) => saldo.arrivate?.[e.k], somma = (l) => l.reduce((t, x) => t + x.c, 0);
  const base = saldo.centesimi + somma(entrate.filter((e) => (segno(e) ? segno(e) > saldo.il : e.g <= oggi))) - spese.reduce((t, x) => t + x.centesimi, 0) - (saldo.sospese || 0);
  const attese = entrate.filter((e) => !segno(e) && e.g > oggi).sort((x, y) => x.g.localeCompare(y.g)), date = [...new Set(attese.map((e) => e.g))].slice(0, 3);
  if (!date.length) return null;
  const passi = date.map((g) => ({ n: Math.round((data(g) - data(oggi)) / 864e5), c: base + somma(attese.filter((e) => e.g < g)) - somma(uscite.filter((u) => u.g <= g)) }));
  const [p] = passi, ritmo = Math.min(...passi.map((x) => x.c / x.n)), puoi = Math.max(0, Math.min(p.c, Math.floor(ritmo * p.n + 1e-6)));
  return { nome: attese[0].nome, il: date[0], giorni: p.n, puoi, alGiorno: Math.floor(puoi / p.n), parte: Math.max(0, p.c - puoi), mancano: Math.max(0, -p.c), arriva: attese[0].g <= piu(oggi, 7) ? { nome: attese[0].nome, k: attese[0].k } : null };
}
// ---- movimenti del conto ----
const INUTILI = new Set('pagamento carta addebito bonifico mensile rata mese del della dello per con euro canone abbonamento davide fotia'.split(' '));
const parole = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(/[^a-z0-9]+/).filter((p) => p.length > 2 && !INUTILI.has(p));
const lontani = (a, b) => Math.abs((data(a) - data(b)) / 864e5);
/** Chi sta in mezzo e non dice che cosa si è comprato. */
export const opaco = (m) => /^(?:paypal|amazon|pagopa.*|.*[ -]pagopa)$/i.test(m.nome);
/** Un movimento, sempre lo stesso da una lettura all'altra. */
export const chiaveMov = (m) => `${m.contabile || m.giorno}|${m.centesimi}|${m.nome}`;
/** Quanto un movimento somiglia a una voce fissa attesa in un certo giorno; 0 se non c'entra. */
function somiglia(m, f, g) {
  const c = Math.abs(m.centesimi), scarto = Math.abs(f.centesimi - c) / f.centesimi, dist = lontani(m.contabile || m.giorno, g);
  if ((f.tipo === 'entrata') !== (m.centesimi > 0) || dist > 8) return 0;
  const testo = new Set(parole(`${m.nome} ${m.causale}`)), nome = parole(f.nome).some((p) => testo.has(p));
  if (f.variabile) return nome && c <= f.centesimi * 3 ? 3 - Math.min(scarto, 1) / 2 - dist / 100 : 0;
  const punti = nome && scarto <= 0.3 ? 3 : scarto <= 0.02 && (m.nome === 'PayPal' || (f.tipo === 'entrata' && c >= 50000) || (f.tipo === 'accantonamento' && m.tipo === 'bonifico')) ? 2 : 0;
  return punti && punti - scarto - dist / 100;
}
/**
 * Abbina i movimenti della banca a quello che Tribù sa già: «fissa», «inserita» a mano, «entrata», «giro» tra conti propri, oppure «nuova».
 * Ogni voce fissa vale una volta per scadenza e ogni spesa scritta a mano per un movimento solo. Non cambia niente nei conti.
 * Dà anche le scadenze delle voci fisse nel periodo, con il giorno in cui sono passate davvero.
 */
export function abbina(movimenti, spese, fisse, scelte = {}, fino = null) {
  const mov = movimenti.filter((m) => m.giorno && m.centesimi).sort((a, b) => b.giorno.localeCompare(a.giorno)), usate = new Set(), di = new Map();
  if (!mov.length) return { movimenti: [], scadenze: [] };
  const primo = mov.reduce((x, m) => { const g = m.contabile || m.giorno; return g < x ? g : x; }, mov[0].giorno), ultimo = mov.reduce((x, m) => { const g = m.contabile || m.giorno; return g > x ? g : x; }, mov[0].giorno);
  const scadenze = fisse.flatMap((f) => giorni(f, piu(primo, -1), [piu(ultimo, 8), fino || ''].sort().pop()).map((g) => ({ f, g, pagata: null })));
  const coppie = scadenze.flatMap((s) => mov.map((m) => ({ s, m, p: somiglia(m, s.f, s.g) }))).filter((x) => x.p).sort((a, b) => b.p - a.p);
  for (const { s, m } of coppie) if (!s.pagata && !di.has(m)) { s.pagata = m.contabile || m.giorno; s.altri = [m]; di.set(m, s.f); }
  // il mutuo arriva in due addebiti, e chi dà luce e gas ne manda uno per ciascuno
  for (const s of scadenze) if (s.pagata) for (const m of mov) if (!di.has(m) && m.tipo === 'finanziamento' && /mutuo/i.test(m.nome) && /mutuo/i.test(s.f.nome) && (m.contabile || m.giorno) === s.pagata) { di.set(m, s.f); s.altri.push(m); }
  // le spese scritte a mano: prima le coppie più vicine nel tempo
  const scritte = new Map();
  const vicine = mov.filter((m) => m.centesimi < 0 && !di.has(m)).flatMap((m) => spese.filter((x) => x.centesimi === -m.centesimi).map((x) => ({ m, x, d: lontani(x.giorno, m.giorno) }))).filter((y) => y.d <= 4).sort((a, b) => a.d - b.d);
  for (const { m, x } of vicine) if (!scritte.has(m) && !usate.has(x.id)) { scritte.set(m, x); usate.add(x.id); }
  for (const s of scadenze) if (s.pagata) {
    if (s.f.variabile) for (const m of mov) if (!di.has(m) && lontani(m.contabile || m.giorno, s.pagata) <= 3 && somiglia(m, s.f, s.g)) { di.set(m, s.f); (s.altri ||= []).push(m); }
  }
  return {
    scadenze,
    movimenti: mov.map((m) => {
      const base = { ...m, titolo: m.nome || maiuscola((m.causale || 'Movimento').toLowerCase()).slice(0, 60) }, voce = di.get(m), scelta = scelte[chiaveMov(m)];
      if (voce) return { ...base, stato: 'fissa', voce: voce.nome };
      if (m.centesimi > 0) return { ...base, stato: 'entrata' };
      if (m.tipo === 'bonifico' && /^davide fotia$|^fotia davide$/i.test(m.nome)) return { ...base, stato: 'giro' };
      const sp = scritte.get(m);
      if (sp) return { ...base, stato: 'inserita', spesa: sp.id, voce: sp.descrizione, categoria: sp.categoria };
      return { ...base, stato: 'nuova', categoria: scelta || (m.nome === 'PayPal' ? null : categoriaSpesa(`${m.nome} ${m.causale}`, null)) };
    }),
  };
}
/** Quanto è uscito davvero per una voce fissa. */
export const uscito = (x) => (x.altri || []).reduce((t, m) => t + Math.abs(m.centesimi), 0);
/** Quanto si può spendere da oggi alla prossima entrata, partendo dal saldo vero: toglie solo le voci fisse non ancora passate. */
export function previsione(centesimi, scadenze, fisse, oggi) {
  // per gli importi che cambiano, la stima migliore è l'ultima volta che sono usciti
  const ultimo = {};
  for (const x of scadenze) if (x.f.variabile && x.pagata && !(ultimo[x.f.nome]?.g > x.pagata)) ultimo[x.f.nome] = { g: x.pagata, c: uscito(x) };
  const stima = (f) => (f.variabile && ultimo[f.nome] ? { ...f, centesimi: ultimo[f.nome].c } : f);
  fisse = fisse.map(stima); scadenze = scadenze.map((x) => ({ ...x, f: stima(x.f) }));
  const arrivate = {};
  let c = centesimi;
  for (const x of scadenze) {
    if (x.f.tipo === 'entrata') { if (x.pagata) arrivate[arrivo(x.f, x.g)] = 1; } else if (x.g <= oggi && x.g >= piu(oggi, -10) && !x.pagata) c -= x.f.centesimi; else if (x.g > oggi && x.pagata) c += x.f.centesimi;
  }
  const r = fino({ centesimi: c, il: +data(oggi), arrivate }, fisse, [], oggi);
  return r && { ...r, voci: scadenze.filter((x) => x.f.tipo !== 'entrata' && x.g >= piu(oggi, -10) && x.g <= r.il).sort((a, b) => a.g.localeCompare(b.g)) };
}
/** Da questo giorno le spese del conto entrano da sole; a dicembre 2026 contano solo quelle. */
export const INIZIO_BANCA = '2026-12-01', SOLO_BANCA = '2026-12';
/** Da che conto è uscita una spesa: se non è scritto, da quello di chi l'ha inserita. */
export const contoDi = (x) => x.conto || (x.autore === 'Francesca' ? 'FRANCESCA' : 'DAVIDE');
/** Spese scritte a mano negli ultimi giorni, uscite dal conto ma non ancora arrivate in banca. */
export function inArrivo(movimenti, aMano, oggi, letto) {
  const viste = new Set(movimenti.map((m) => m.spesa).filter(Boolean));
  return aMano.filter((x) => !viste.has(x.id) && contoDi(x) === 'DAVIDE' && x.giorno >= piu(oggi, -4) && (x.creato || 0) <= letto).reduce((t, x) => t + x.centesimi, 0);
}
function impronta(t) {
  let a = 0xdeadbeef, b = 0x41c6ce57;
  for (const ch of t) { const n = ch.codePointAt(0); a = Math.imul(a ^ n, 2654435761); b = Math.imul(b ^ n, 1597334677); }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return 'ing-' + (4294967296 * (2097151 & b) + (a >>> 0)).toString(36);
}
/**
 * Porta i movimenti del conto tra le spese. Ogni movimento ha sempre lo stesso nome, quindi si può ripetere quante volte si vuole senza doppioni.
 * Le spese fisse, quelle già scritte a mano, i giri tra conti propri e le entrate restano fuori. [escluso] vale «auto» se l'ha deciso Tribù e può tornare indietro,
 * «mano» se l'ha tolta una persona e resta tolta. Niente viene mai cancellato.
 */
export function allinea({ conto, spese, fisse, scelte, saldo, oggi, letto }) {
  const aMano = spese.filter((x) => !x.banca), prima = new Map(spese.filter((x) => x.banca).map((x) => [x.id, x])), ab = abbina(conto.movimenti, aMano, fisse, scelte, piu(oggi, 45));
  const crea = [], cambia = [], visti = new Set(), volte = {};
  for (const m of ab.movimenti) {
    if (!m.definitivo || m.giorno < INIZIO_BANCA) continue;
    const mov = chiaveMov(m), n = (volte[mov] = (volte[mov] || 0) + 1), id = impronta(`${mov}|${n}`), c = prima.get(id);
    visti.add(id);
    if (m.stato === 'nuova') {
      if (!c) crea.push({ id, dati: { centesimi: -m.centesimi, descrizione: m.titolo, categoria: m.categoria || 'Da classificare', conto: 'DAVIDE', autore: 'Conto ING', giorno: m.giorno, creato: +data(m.giorno), banca: true, mov } });
      else if (c.escluso === 'auto' || (c.categoria === 'Da classificare' && m.categoria)) cambia.push({ id, dati: { ...(c.escluso === 'auto' && { escluso: null }), ...(c.categoria === 'Da classificare' && m.categoria && { categoria: m.categoria }) } });
    } else if (c && !c.escluso) cambia.push({ id, dati: { escluso: 'auto' } });
  }
  // un movimento che la banca non dà più, in un periodo appena riletto
  const primo = conto.movimenti.reduce((x, m) => (m.contabile && m.contabile < x ? m.contabile : x), '9999');
  for (const x of prima.values()) if (!visti.has(x.id) && !x.escluso && x.giorno > piu(primo, 2)) cambia.push({ id: x.id, dati: { escluso: 'auto' } });
  const abbinate = new Set(ab.movimenti.filter((m) => m.definitivo).map((m) => m.spesa).filter(Boolean));
  for (const x of aMano) if (x.giorno.startsWith(SOLO_BANCA)) {
    if (abbinate.has(x.id) ? x.escluso : !x.escluso) cambia.push({ id: x.id, dati: { escluso: abbinate.has(x.id) ? null : 'auto' } });
  }
  // chi cambia importo ogni mese si stima con l'ultima volta che è uscito
  const ultime = {};
  for (const x of ab.scadenze) if (x.f.variabile && x.pagata && !(ultime[x.f.id]?.g > x.pagata)) ultime[x.f.id] = { g: x.pagata, id: x.f.id, centesimi: uscito(x) };
  const nuove = Object.values(ultime), importo = (f) => ultime[f.id]?.centesimi ?? f.centesimi, stime = nuove.filter((u) => fisse.find((f) => f.id === u.id).centesimi !== u.centesimi).map(({ id, centesimi }) => ({ id, centesimi }));
  const s = saldoBanca(conto);
  if (!s) return { crea, cambia, fisse: stime, saldo: null };
  let sospese = inArrivo(ab.movimenti, aMano, oggi, letto);
  const arrivate = { ...saldo?.arrivate };
  for (const x of ab.scadenze) {
    if (x.f.tipo === 'entrata') { if (x.pagata && x.g > oggi) arrivate[arrivo(x.f, x.g)] = letto; } else if (x.g <= oggi && x.g >= piu(oggi, -10) && !x.pagata) sospese += importo(x.f); else if (x.g > oggi && x.pagata) sospese -= importo(x.f);
  }
  return { crea, cambia, fisse: stime, saldo: { centesimi: s.centesimi, il: letto, arrivate, sospese, banca: true } };
}

/** Gli spicchi del grafico: le categorie con qualcosa dentro, dalla più grande; quello che non ha categoria resta in fondo. */
export function spicchi(voci) {
  const s = new Map();
  for (const v of voci) { const k = CATEGORIE_SPESA.includes(v.categoria) ? v.categoria : v.categoria && v.categoria !== 'Da classificare' ? 'Altro' : 'Da classificare'; s.set(k, (s.get(k) || 0) + Math.abs(v.centesimi)); }
  const tot = [...s.values()].reduce((t, x) => t + x, 0), fondo = (k) => k === 'Da classificare';
  let da = 0;
  return [...s].filter((x) => x[1]).sort((a, b) => fondo(a[0]) - fondo(b[0]) || b[1] - a[1]).map(([nome, c]) => { const r = { nome, centesimi: c, da, quota: c / tot }; da += r.quota; return r; });
}
/** Il saldo da mostrare: prima quello disponibile, poi quello contabile. */
export const saldoBanca = (c) => ['ITAV', 'CLAV', 'XPCD', 'ITBD', 'CLBD'].map((t) => c.saldi.find((x) => x.tipo === t)).find(Boolean) || c.saldi[0] || null;

/** «fino all'assegno», «fino allo stipendio», «fino alla pensione». */
export function finoA(nome) {
  const n = nome.trim(), t = n[0].toLowerCase() + n.slice(1), p = t.split(' ')[0];
  return (/^[aeiouh]/.test(t) ? "all'" : /a$|ione$/.test(p) ? 'alla ' : /^(s[^aeiou]|z|ps|gn)/.test(t) ? 'allo ' : 'al ') + t;
}

/** Un elenco incollato, una voce per riga: tipo; nome; importo; quando. */
export function leggiElenco(testo) {
  const voci = [], errori = [];
  for (const riga of testo.split('\n').map((x) => x.trim()).filter(Boolean)) {
    const [tipo, nome, imp, quando, ogni] = riga.split(';').map((x) => x.trim()), t = tipo.toLowerCase();
    if (t === 'da fare' && nome) { voci.push({ tipo: 'fare', nome: maiuscola(nome) }); continue; }
    const c = centesimi((imp || '').replace(/[€\s]/g, '')), v = { tipo: t, nome: maiuscola(nome || ''), centesimi: c };
    if (!c || !v.nome) { errori.push(riga); continue; }
    if (t === 'scadenza') {
      const m = (quando || '').match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/), g = m && `${m[3]}-${due(m[2])}-${due(m[1])}`, n = ogni ? parseInt(ogni, 10) : 12;
      if (!g || iso(data(g)) !== g || !(n >= 2 && n <= 60)) { errori.push(riga); continue; }
      voci.push({ ...v, quando: g, ogni: n });
    } else if (['fissa', 'entrata', 'accantonamento'].includes(t) && (!quando || /^([1-9]|[12]\d|3[01])$/.test(quando))) voci.push({ ...v, giorno: quando ? Number(quando) : null });
    else errori.push(riga);
  }
  return { voci, errori };
}
