// Lettura del conto tramite Enable Banking. Sola lettura: qui non esiste nessuna chiamata di pagamento.
// Chi può usarla lo decide il database di famiglia: il token di chi chiama deve poter leggere impostazioni/banca.
import { createPrivateKey, sign, randomUUID } from 'node:crypto';
import { allinea, INIZIO_BANCA, piu, ricorda } from './_lib/frasi.mjs';

const EB = 'https://api.enablebanking.com';
const RADICE = 'projects/casa-mia-60cfb/databases/(default)/documents', FS = `https://firestore.googleapis.com/v1/${RADICE}`, DOC = `${FS}/impostazioni/banca`;
const RITORNO = 'https://appcasa2026.vercel.app/banca.html';
const b64 = (x) => Buffer.from(typeof x === 'string' ? x : JSON.stringify(x)).toString('base64url');

class Errore extends Error { constructor(stato, testo) { super(testo); this.stato = stato; } }

function gettone() {
  const scritto = process.env.ENABLE_BANKING_APP_ID?.trim(), id = scritto?.match(/[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}/i)?.[0].toLowerCase(), pem = process.env.ENABLE_BANKING_KEY?.trim().replace(/\\n/g, '\n');
  if (!scritto || !pem) throw new Errore(503, 'chiavi mancanti');
  if (!id) throw new Errore(503, 'application id non valido');
  let chiave;
  try { chiave = createPrivateKey(pem); } catch { throw new Errore(503, 'chiave non valida'); }
  const ora = Math.floor(Date.now() / 1000), corpo = `${b64({ typ: 'JWT', alg: 'RS256', kid: id })}.${b64({ iss: 'enablebanking.com', aud: 'api.enablebanking.com', iat: ora, exp: ora + 600 })}`;
  return `${corpo}.${sign('RSA-SHA256', Buffer.from(corpo), chiave).toString('base64url')}`;
}
async function eb(via, corpo) {
  const r = await fetch(EB + via, { method: corpo ? 'POST' : 'GET', headers: { Authorization: `Bearer ${gettone()}`, 'Content-Type': 'application/json' }, body: corpo && JSON.stringify(corpo) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Errore(r.status === 429 ? 429 : 502, pulisci(`${via.split(/[?/]/)[1]} ${r.status}: ${j.error || ''} ${j.message || ''}`).slice(0, 160));
  return j;
}

/** Il documento con la sessione, letto e scritto con i permessi di chi chiama. */
async function documento(token, dati) {
  const campi = dati && { fields: Object.fromEntries(Object.entries(dati).map(([k, v]) => [k, { stringValue: v }])) };
  const r = await fetch(DOC, { method: dati ? 'PATCH' : 'GET', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }, body: campi && JSON.stringify(campi) });
  if (r.status === 404 && !dati) return {};
  if (!r.ok) throw new Errore(r.status === 401 || r.status === 403 ? 403 : 502, 'accesso non consentito');
  const j = await r.json();
  return Object.fromEntries(Object.entries(j.fields || {}).map(([k, v]) => [k, v.stringValue]));
}

// ---- il database, sempre con i permessi di chi chiama ----
const leggiV = (v) => ('integerValue' in v ? Number(v.integerValue) : 'mapValue' in v ? leggiF(v.mapValue.fields) : 'arrayValue' in v ? (v.arrayValue.values || []).map(leggiV) : 'nullValue' in v ? null : Object.values(v)[0]);
const leggiF = (f) => Object.fromEntries(Object.entries(f || {}).map(([k, v]) => [k, leggiV(v)]));
const scriviV = (v) => (v === null ? { nullValue: null } : typeof v === 'string' ? { stringValue: v } : typeof v === 'boolean' ? { booleanValue: v } : typeof v === 'number' ? (Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v }) : { mapValue: { fields: scriviF(v) } });
const scriviF = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, scriviV(v)]));
async function fs(token, via, corpo) {
  const r = await fetch(FS + via, { method: corpo ? 'POST' : 'GET', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }, body: corpo && JSON.stringify(corpo) });
  if (r.status === 404 && !corpo) return {};
  if (!r.ok) throw new Errore(r.status === 401 || r.status === 403 ? 403 : r.status === 409 ? 409 : 502, r.status === 409 ? 'scrittura doppia' : `database ${r.status}`);
  return r.json();
}
const scheda = (d) => ({ id: d.name.split('/').pop(), ...leggiF(d.fields) });
async function cerca(token, tabella, dal) {
  const r = await fs(token, ':runQuery', { structuredQuery: { from: [{ collectionId: tabella }], ...(dal && { where: { fieldFilter: { field: { fieldPath: 'giorno' }, op: 'GREATER_THAN_OR_EQUAL', value: { stringValue: dal } } } }) } });
  return r.filter((x) => x.document).map((x) => scheda(x.document));
}
/** [nuovo]: la scrittura vale solo se il documento non c'è ancora. Altrimenti tocca solo i campi indicati. */
const scrivi = (via, dati, nuovo) => ({ update: { name: `${RADICE}/${via}`, fields: scriviF(dati) }, ...(nuovo ? { currentDocument: { exists: false } } : { updateMask: { fieldPaths: Object.keys(dati) } }) });

/** Toglie IBAN, numeri di carta e codici lunghi: resta solo quello che serve a capire la spesa. */
export function pulisci(t) {
  return String(t || '').replace(/\b[A-Z]{2}\d{2}(?:\s?[A-Z0-9]{4}){2,7}(?:\s?[A-Z0-9]{1,4})?\b/g, ' ')
    .replace(/\b(?:\d[ -]?){9,}\b/g, ' ').replace(/\b(?=\w*\d\w*\d\w*\d)[A-Z0-9]{10,}\b/gi, ' ').replace(/[*xX]{4,}\s?\d{2,4}/g, ' ')
    .replace(/\s+/g, ' ').trim().slice(0, 600);
}
const bello = (t) => { const x = t.replace(/\b(?:S\.?\s?R\.?\s?L\.?\s?S?\.?|S\.?\s?P\.?\s?A\.?|S\.?\s?A\.?\s?S\.?)(?=\s|$)/gi, ' ').replace(/[\s.,*-]+$/, '').replace(/\s+/g, ' ').trim(); return /[a-z]/.test(x) ? x : x.toLowerCase().replace(/(^|[\s.(/-])(\p{L})/gu, (_, a, b) => a + b.toUpperCase()); };
/** Il nome del negozio, senza i codici che le casse ci attaccano. */
function negozio(n) {
  if (/^(?:amzn|amazon)/i.test(n)) return /music/i.test(n) ? 'Amazon Music' : /prime/i.test(n) ? 'Amazon Prime' : 'Amazon';
  if (/^google\s*\*/i.test(n)) return 'Google ' + n.replace(/^google\s*\*\s*/i, '');
  return bello(n.replace(/^(?:sumup|paypal|sq|zettle_?|nexi)\s*\*\s*/i, '').replace(/\*\s*/g, ' ').replace(/_TRANSACTIONS$/i, '').replace(/\s+\d{2,}$/, '').replace(/^WWW\./i, ''));
}
/** Legge le causali di ING: tipo, nome da mostrare, nota breve e giorno in cui si è speso. */
export function leggiCausale(grezza) {
  const t = pulisci(grezza); let m;
  const g = /\bdel (\d\d)\/(\d\d)\/(\d{4}) alle ore/.exec(t), giorno = g ? `${g[3]}-${g[2]}-${g[1]}` : null;
  if (/^Maggiorazione/i.test(t)) return { tipo: 'banca', nome: 'Commissione di cambio', causale: '' };
  if (/^Operazione\b/i.test(t) && (m = /\bpresso\s+(.+?)(?:\s+-\s+Transazione.*|\.?\s*Tasso di cambio.*)?$/i.exec(t))) return { tipo: 'carta', nome: negozio(m[1]), causale: '', giorno };
  if (/Addebito SDD/i.test(t)) {
    const rif = (/\bRif\.\s*(.*)$/i.exec(t)?.[1] || '').replace(/^\/|\/$/g, '').slice(0, 80);
    if (/RAPPORTI INTERNI/i.test(t)) return { tipo: 'finanziamento', nome: 'Rata mutuo ING', causale: /installment n\. (\d+)/i.test(rif) ? `Rata ${/installment n\. (\d+)/i.exec(rif)[1]}` : 'Seconda parte' };
    const c = (/Creditor id\.\s*(.*?)\s*Id Mandato/i.exec(t)?.[1] || '').trim();
    const nome = /paypal/i.test(c) ? 'PayPal' : /amazon/i.test(c) ? 'Amazon' : /satispay/i.test(c) ? 'Satispay' : /agenzia delle entrate/i.test(c) ? 'Agenzia delle Entrate' : bello(c);
    return { tipo: 'addebito', nome: nome || 'Addebito diretto', causale: /^paypal$/i.test(rif) || nome === 'Amazon' ? '' : /PIANO DI RATEAZIONE/i.test(rif) ? 'Rateazione' : /^FOTIA|^ABBONATO/i.test(rif) ? '' : rif };
  }
  if (/PRESTITI ARANCIO/i.test(t)) return { tipo: 'finanziamento', nome: 'Prestito ING', causale: /RATA N\. ?(\d+)/i.test(t) ? `Rata ${/RATA N\. ?(\d+)/i.exec(t)[1]}` : '' };
  if ((m = /A favore di\s+(.+?)\s+(?:IBAN beneficiario.*?)?Note:\s*(.*)$/i.exec(t))) return { tipo: 'bonifico', nome: bello(m[1]), causale: m[2].slice(0, 80) };
  if ((m = /Anagrafica Ordinante\s+(.+?)\s+Note:\s*(.*)$/i.exec(t))) return { tipo: 'bonifico', nome: bello(m[1]), causale: m[2].replace(/\s*-?\s*NUMERO PRATICA.*$/i, '').slice(0, 80) };
  if (/^(?:Canone|Estratto conto|Imposta|Commissione)/i.test(t)) return { tipo: 'banca', nome: t.replace(/\s+al \d+$/, '').slice(0, 60), causale: '' };
  return { tipo: null, nome: '', causale: t.slice(0, 120) };
}
export function movimento(t) {
  const esce = t.credit_debit_indicator === 'DBIT', v = Math.round(Math.abs(Number(t.transaction_amount?.amount)) * 100);
  const c = leggiCausale((t.remittance_information || []).join(' ')), contabile = t.booking_date || t.transaction_date || t.value_date || null;
  return { giorno: c.giorno || contabile, contabile, centesimi: esce ? -v : v, tipo: c.tipo, nome: c.nome || bello(pulisci((esce ? t.creditor : t.debtor)?.name)), causale: c.causale, definitivo: t.status === 'BOOK' };
}

const AZIONI = {
  async stato(d) { return { chiavi: !!(process.env.ENABLE_BANKING_APP_ID && process.env.ENABLE_BANKING_KEY), collegato: !!d.sessione && d.scade > new Date().toISOString(), scade: d.scade || null }; },
  async avvia(_, q) {
    const ing = (await eb('/aspsps?country=IT')).aspsps?.find((a) => /^ING\b/i.test(a.name));
    if (!ing) throw new Errore(502, 'ING non trovata');
    const giorni = Math.min(180, Math.floor((ing.maximum_consent_validity || 180 * 86400) / 86400));
    const r = await eb('/auth', { access: { valid_until: new Date(Date.now() + giorni * 864e5 - 36e5).toISOString() }, aspsp: { name: ing.name, country: 'IT' }, state: /^[\w-]{16,80}$/.test(q.stato) ? q.stato : randomUUID(), redirect_url: RITORNO, psu_type: 'personal', language: 'it' });
    return { url: r.url };
  },
  async completa(_, q, token) {
    if (typeof q.code !== 'string' || q.code.length > 500) throw new Errore(400, 'codice mancante');
    const r = await eb('/sessions', { code: q.code }), conti = (r.accounts || []).filter((a) => a.uid);
    if (!conti.length) throw new Errore(502, 'nessun conto collegato');
    await documento(token, { sessione: r.session_id, scade: r.access.valid_until, conti: JSON.stringify(conti.map((a) => ({ uid: a.uid, tipo: a.cash_account_type || '', nome: pulisci(a.product || a.details || '') }))) });
    return { conti: conti.length };
  },
  async movimenti(d, q) {
    if (!d.sessione) throw new Errore(409, 'conto non collegato');
    const dal = /^\d{4}-\d\d-\d\d$/.test(q.dal) ? q.dal : new Date(Date.now() - 30 * 864e5).toISOString().slice(0, 10), conti = [];
    for (const c of JSON.parse(d.conti || '[]')) {
      const s = (await eb(`/accounts/${encodeURIComponent(c.uid)}/balances`)).balances || [], movimenti = [];
      const leggi = async (al) => {
        const r = []; let k = null;
        for (let i = 0; i < 10; i++) {
          const x = await eb(`/accounts/${encodeURIComponent(c.uid)}/transactions?date_from=${dal}${al ? `&date_to=${al}` : ''}${k ? `&continuation_key=${encodeURIComponent(k)}` : ''}`);
          r.push(...(x.transactions || [])); k = x.continuation_key; if (!k) break;
        }
        return r.map(movimento);
      };
      movimenti.push(...await leggi());
      // ING dà al massimo 100 movimenti per volta: se siamo al limite si chiede anche il periodo prima
      for (let i = 0; i < 3 && movimenti.length >= 100 * (i + 1); i++) {
        const primo = movimenti.reduce((x, m) => (m.contabile && m.contabile < x ? m.contabile : x), '9999');
        if (primo <= dal || primo === '9999') break;
        let altri; try { altri = await leggi(primo); } catch { break; }
        const resto = movimenti.filter((m) => m.contabile !== primo), n = movimenti.length;
        // il giorno di confine può essere a metà: vale la lettura più completa
        const qui = movimenti.filter((m) => m.contabile === primo), la = altri.filter((m) => m.contabile === primo);
        movimenti.splice(0, n, ...resto, ...(la.length >= qui.length ? la : qui), ...altri.filter((m) => m.contabile !== primo));
        if (movimenti.length === n) break;
      }
      conti.push({ nome: c.nome, tipo: c.tipo, saldi: s.map((x) => ({ tipo: x.balance_type, centesimi: Math.round(Number(x.balance_amount?.amount) * 100) })), movimenti });
    }
    return { conti };
  },
  /** Rilegge il conto se è passato abbastanza tempo e mette le spese nuove insieme alle altre. Rifarlo non crea doppioni. */
  async allinea(d, q, token) {
    if (!d.sessione || d.scade < new Date().toISOString()) throw new Errore(409, 'conto non collegato');
    const oggi = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Rome' }).format(new Date());
    let m = leggiF((await fs(token, '/impostazioni/movimenti')).fields), errore = null, conti = m.v === 2 ? JSON.parse(m.conti) : null;
    if (!conti || Date.now() - m.il > (q.forza ? 2 * 6e4 : 6 * 36e5)) {
      try {
        conti = (await AZIONI.movimenti(d, { dal: piu(oggi, -60) })).conti;
        m = { il: Date.now(), v: 2, conti: JSON.stringify(conti) };
        await fs(token, ':commit', { writes: [scrivi('impostazioni/movimenti', m)] });
      } catch (e) { if (!conti || q.forza) throw e; errore = e.message; } // la banca non risponde: si lavora con l'ultima lettura
    }
    if (!conti[0]) throw new Errore(502, 'nessun conto');
    for (let giro = 0; ; giro++) {
      const [spese, fisse, cat, scelte, saldo] = await Promise.all([cerca(token, 'spese', piu(INIZIO_BANCA, -6)), cerca(token, 'fisse'), fs(token, '/impostazioni/categorie'), fs(token, '/impostazioni/sceltebanca'), fs(token, '/impostazioni/saldo')]);
      ricorda(leggiF(cat.fields).parole);
      const r = allinea({ conto: conti[0], spese, fisse, scelte: leggiF(scelte.fields).scelte || {}, saldo: leggiF(saldo.fields), oggi, letto: m.il });
      const w = [...r.crea.map((x) => scrivi(`spese/${x.id}`, x.dati, true)), ...r.cambia.map((x) => scrivi(`spese/${x.id}`, x.dati)), ...r.fisse.map((x) => scrivi(`fisse/${x.id}`, { centesimi: x.centesimi })), ...(r.saldo ? [scrivi('impostazioni/saldo', r.saldo)] : [])];
      try { await fs(token, ':commit', { writes: w }); } catch (e) { if (e.stato === 409 && giro < 2) continue; throw e; } // l'altro telefono è arrivato prima: si rilegge
      return { il: m.il, nuove: r.crea.length, cambiate: r.cambia.length, errore };
    }
  },
};

export default async function (req, res) {
  res.setHeader('Cache-Control', 'no-store');
  try {
    // solo un sì o un no: serve a capire se le chiavi sono al loro posto
    if (req.method === 'GET') { let chiavi = true; try { gettone(); } catch (e) { chiavi = e.message; } return res.status(200).json({ chiavi }); }
    if (req.method !== 'POST') throw new Errore(405, 'solo POST');
    const token = /^Bearer ([\w.-]+)$/.exec(req.headers.authorization || '')?.[1];
    if (!token) throw new Errore(401, 'serve l\'accesso');
    const q = req.body && typeof req.body === 'object' ? req.body : {};
    if (!Object.hasOwn(AZIONI, q.azione)) throw new Errore(400, 'azione sconosciuta');
    const d = await documento(token); // prima di tutto: se il database dice no, ci si ferma qui
    res.status(200).json(await AZIONI[q.azione](d, q, token));
  } catch (e) {
    // mai dati del conto nei registri
    if (!e.stato) console.error('banca:', e.name);
    res.status(e.stato || 500).json({ errore: e.stato ? e.message : 'errore interno' });
  }
}
