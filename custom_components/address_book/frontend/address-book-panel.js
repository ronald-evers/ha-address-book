/* Address Book panel: the people, one person, and a form to add or change one.
 *
 * One file, no build step. Everything shown comes from the integration over
 * the websocket commands in websocket_api.py; text from the address book is
 * always escaped before it goes into the page.
 */

const TEXT = {
  en: {
    title: "Address Book",
    add: "Add person",
    search: "Search by name, nickname or place",
    searchHint: "For example: noor",
    soon: "Coming up",
    inDays: (n) => (n === 0 ? "Today" : n === 1 ? "Tomorrow" : `In ${n} days`),
    turns: (name, n) => `${name} turns ${n}`,
    birthdayOf: (name) => `${name} has a birthday`,
    wedding: (name, n) => `Wedding anniversary of ${name}${n ? ` (${n} years)` : ""}`,
    memorial: (name) => `In memory of ${name}`,
    nobody: "Nobody in the address book yet. Start with “Add person”.",
    noMatch: "Nobody found.",
    years: (n) => `${n} years old`,
    yearUnknown: "year unknown",
    listHint: "Sorted by family name, without the prefix. Choose someone to see everything about them.",
    all: "Everyone",
    edit: "Change",
    remove: "Remove",
    removeAsk: (name) => `Remove ${name} from the address book? Their family links go too.`,
    removeYes: "Yes, remove",
    cancel: "Cancel",
    livesAt: "Lives at",
    noAddress: "No address known.",
    with: "Together with",
    copy: "Copy address",
    copied: "Copied",
    reach: "Contact",
    phone: "Phone",
    email: "Email",
    notes: "Note",
    family: "Family",
    marriedTo: "Married to",
    partner: "Partner",
    ex: "Former partner",
    exSpouse: "Was married to",
    children: "Children",
    parents: "Parents",
    derived: "Worked out by the address book",
    noFamily: "No family linked yet.",
    since: "since",
    birthdayLine: (date, days, turns) =>
      `birthday on ${date}${days === 0 ? ", today" : `, in ${days} days`}${turns ? ` (turns ${turns})` : ""}`,
    deceased: "deceased",
    bornOn: (date) => `born ${date}`,
    diedOn: (date) => `died ${date}`,
    diedIn: (year) => `died ${year}`,
    aged: (n) => `aged ${n}`,
    livedAt: "Lived at",
    hasDied: "Has died",
    died: "Died on",
    diedHint: "The date may stay empty. With a day and month, a day of remembrance comes on the calendar every year; birthdays stop.",
    addTitle: "Add person",
    editTitle: (name) => `Change ${name}`,
    onlyGiven: "Only the given name is required. You can fill in the rest later.",
    who: "1. Who is it?",
    given: "Given name",
    prefix: "Prefix",
    familyName: "Family name",
    nickname: "Nickname",
    birthday: "Birthday",
    day: "Day",
    month: "Month",
    year: "Year (may be empty)",
    unknown: "unknown",
    noYear: "Without a year the birthday is on the calendar, but without an age.",
    gender: "For words like uncle or aunt",
    male: "Man",
    female: "Woman",
    other: "Other",
    notSaid: "Not filled in",
    card: "Send a birthday card",
    where: (name) => `2. Where does ${name || "this person"} live?`,
    keep: "Leave as it is",
    existing: "With someone already in the address book",
    existingHint: "Type a name or street",
    newAddress: "At a new address",
    updateAddress: "Correct this address (for everyone living there)",
    alsoFor: "Also changes for:",
    none: "Unknown, or fill in later",
    street: "Street",
    number: "Number",
    addition: "Addition",
    postal: "Postal code",
    city: "City",
    country: "Country",
    familyStep: "3. Family of someone?",
    skip: "(you may skip this)",
    is: (name) => `${name || "This person"} is`,
    child_of: "child of",
    parent_of: "parent of",
    spouse_of: "married to",
    partner_of: "partner of",
    pick: "Search for someone in the address book",
    familyHint: "Grandparents, aunts, cousins and the rest follow by themselves.",
    linkFamily: "Link family",
    storedNow: "Stored now",
    newLink: "New link",
    typeName: "Type a name to choose someone.",
    link: "Link",
    done: "Done",
    linked: "Stored:",
    change: "choose someone else",
    unlinkAsk: (line) => `Remove the link “${line}”? Both people stay in the address book.`,
    says: (relation, gender) => ({
      parent_of: { male: "is the father of", female: "is the mother of" }[gender] || "is a parent of",
      child_of: { male: "is the son of", female: "is the daughter of" }[gender] || "is a child of",
      spouse_of: "is married to",
      partner_of: "is the partner of",
      ex_spouse_of: "was married to",
      ex_partner_of: "was the partner of",
    }[relation]),
    fromTo: (from, until) => [from && `from ${from}`, until && `until ${until}`].filter(Boolean).join(" "),
    theseAre: "These two are",
    kindSpouse: "married",
    kindPartner: "partners (not married)",
    weddingOn: "Married on",
    togetherSince: "Together since",
    weddingHint: "Everything may stay empty. With a day and month, the wedding day comes on the calendar every year; with the year as well, it says how many years.",
    sinceHint: "Everything may stay empty.",
    endedCheck: "No longer together (divorced or separated)",
    endedOn: "Until",
    endedHint: "After a divorce the in-laws go; children keep both parents. A death does not end a marriage: record that with the person.",
    save: "Save",
    needGiven: "Fill in a given name.",
    needDay: "Fill in both day and month, or leave both empty.",
    needHousehold: "Choose an address from the list.",
    failed: "That did not work:",
    loading: "Loading…",
  },
  nl: {
    title: "Adresboek",
    add: "Persoon toevoegen",
    search: "Zoek op naam, roepnaam of plaats",
    searchHint: "Bijvoorbeeld: noor",
    soon: "Binnenkort",
    inDays: (n) => (n === 0 ? "Vandaag" : n === 1 ? "Morgen" : `Over ${n} dagen`),
    turns: (name, n) => `${name} wordt ${n}`,
    birthdayOf: (name) => `${name} is jarig`,
    wedding: (name, n) => `Trouwdag van ${name}${n ? ` (${n} jaar)` : ""}`,
    memorial: (name) => `Gedenkdag van ${name}`,
    nobody: "Nog niemand in het adresboek. Begin met ‘Persoon toevoegen’.",
    noMatch: "Niemand gevonden.",
    years: (n) => `${n} jaar`,
    yearUnknown: "jaar onbekend",
    listHint: "Op achternaam, zonder tussenvoegsel. Kies iemand om alles over die persoon te zien.",
    all: "Alle mensen",
    edit: "Wijzigen",
    remove: "Verwijderen",
    removeAsk: (name) => `${name} uit het adresboek verwijderen? De familiebanden van deze persoon gaan ook weg.`,
    removeYes: "Ja, verwijderen",
    cancel: "Annuleren",
    livesAt: "Woont op",
    noAddress: "Geen adres bekend.",
    with: "Samen met",
    copy: "Adres kopiëren",
    copied: "Gekopieerd",
    reach: "Bereikbaar",
    phone: "Telefoon",
    email: "E-mail",
    notes: "Notitie",
    family: "Familie",
    marriedTo: "Getrouwd met",
    partner: "Partner",
    ex: "Ex-partner",
    exSpouse: "Was getrouwd met",
    children: "Kinderen",
    parents: "Ouders",
    derived: "Vanzelf afgeleid door het adresboek",
    noFamily: "Nog geen familie gekoppeld.",
    since: "sinds",
    birthdayLine: (date, days, turns) =>
      `jarig op ${date}${days === 0 ? ", vandaag" : `, over ${days} dagen`}${turns ? ` (wordt ${turns})` : ""}`,
    deceased: "overleden",
    bornOn: (date) => `geboren ${date}`,
    diedOn: (date) => `overleden ${date}`,
    diedIn: (year) => `overleden ${year}`,
    aged: (n) => `${n} jaar geworden`,
    livedAt: "Woonde op",
    hasDied: "Is overleden",
    died: "Overleden op",
    diedHint: "De datum mag leeg blijven. Met dag en maand komt er elk jaar een gedenkdag op de kalender; de verjaardag vervalt.",
    addTitle: "Persoon toevoegen",
    editTitle: (name) => `${name} wijzigen`,
    onlyGiven: "Alleen de voornaam is verplicht. De rest kun je later aanvullen.",
    who: "1. Wie is het?",
    given: "Voornaam",
    prefix: "Tussenvoegsel",
    familyName: "Achternaam",
    nickname: "Roepnaam",
    birthday: "Jarig op",
    day: "Dag",
    month: "Maand",
    year: "Jaar (mag leeg)",
    unknown: "onbekend",
    noYear: "Zonder jaar staat de verjaardag wel op de kalender, maar zonder leeftijd.",
    gender: "Voor woorden als oom of tante",
    male: "Man",
    female: "Vrouw",
    other: "Anders",
    notSaid: "Niet ingevuld",
    card: "Verjaardagskaart sturen",
    where: (name) => `2. Waar woont ${name || "deze persoon"}?`,
    keep: "Laten zoals het is",
    existing: "Bij iemand die al in het adresboek staat",
    existingHint: "Typ een naam of straat",
    newAddress: "Op een nieuw adres",
    updateAddress: "Dit adres verbeteren (voor iedereen die er woont)",
    alsoFor: "Verandert ook voor:",
    none: "Weet ik niet, of later invullen",
    street: "Straat",
    number: "Huisnummer",
    addition: "Toevoeging",
    postal: "Postcode",
    city: "Plaats",
    country: "Land",
    familyStep: "3. Familie van iemand?",
    skip: "(mag je overslaan)",
    is: (name) => `${name || "Deze persoon"} is`,
    child_of: "kind van",
    parent_of: "ouder van",
    spouse_of: "getrouwd met",
    partner_of: "partner van",
    pick: "Zoek iemand uit het adresboek",
    familyHint: "Opa, oma, tante, neef en nicht volgen daarna vanzelf.",
    linkFamily: "Familie koppelen",
    storedNow: "Nu vastgelegd",
    newLink: "Nieuwe koppeling",
    typeName: "Typ een naam om iemand te kiezen.",
    link: "Koppelen",
    done: "Klaar",
    linked: "Vastgelegd:",
    change: "iemand anders kiezen",
    unlinkAsk: (line) => `De koppeling ‘${line}’ verwijderen? Beide personen blijven in het adresboek.`,
    problems: {
      "this relationship already exists": "deze koppeling bestaat al.",
      "these two are already linked as a couple": "deze twee zijn al als stel gekoppeld. Verwijder eerst die koppeling.",
      "a person cannot be their own ancestor": "iemand kan niet zijn eigen voorouder zijn.",
      "a relationship needs two different people": "kies twee verschillende personen.",
      "Unknown person": "deze persoon staat niet meer in het adresboek.",
      "Unknown relationship": "deze koppeling bestaat niet meer.",
      "a relationship cannot end before it started": "de einddatum ligt vóór de begindatum.",
    },
    badDate: "die datum bestaat niet.",
    says: (relation, gender) => ({
      parent_of: { male: "is de vader van", female: "is de moeder van" }[gender] || "is ouder van",
      child_of: { male: "is de zoon van", female: "is de dochter van" }[gender] || "is kind van",
      spouse_of: "is getrouwd met",
      partner_of: "is de partner van",
      ex_spouse_of: "was getrouwd met",
      ex_partner_of: "was de partner van",
    }[relation]),
    fromTo: (from, until) => [from && `van ${from}`, until && `tot ${until}`].filter(Boolean).join(" "),
    theseAre: "Deze twee zijn",
    kindSpouse: "getrouwd",
    kindPartner: "partners (niet getrouwd)",
    weddingOn: "Getrouwd op",
    togetherSince: "Samen sinds",
    weddingHint: "Alles mag leeg blijven. Met dag en maand komt de trouwdag elk jaar op de kalender; met het jaar erbij ook het aantal jaren.",
    sinceHint: "Alles mag leeg blijven.",
    endedCheck: "Niet meer samen (gescheiden of uit elkaar)",
    endedOn: "Tot",
    endedHint: "Na een scheiding vervalt de schoonfamilie; kinderen houden beide ouders. Een overlijden beëindigt een huwelijk niet: vul dat bij de persoon in.",
    save: "Opslaan",
    needGiven: "Vul een voornaam in.",
    needDay: "Vul dag en maand allebei in, of laat ze allebei leeg.",
    needHousehold: "Kies een adres uit de lijst.",
    failed: "Dat is niet gelukt:",
    loading: "Laden…",
  },
};

const esc = (value) =>
  String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const STYLE = `
:host { display: block; min-height: 100vh; background: var(--primary-background-color, #f3f4f6); color: var(--primary-text-color, #1c1c1e); font-family: var(--paper-font-body1_-_font-family, Roboto, system-ui, sans-serif); }
* { box-sizing: border-box; }
.bar { display: flex; align-items: center; gap: 8px; min-height: 56px; padding: 0 12px; background: var(--app-header-background-color, var(--primary-color, #03a9f4)); color: var(--app-header-text-color, #fff); font-size: 20px; }
.page { max-width: 920px; margin: 0 auto; padding: 20px 16px 64px; display: flex; flex-direction: column; gap: 20px; }
.page.narrow { max-width: 680px; }
.row { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px 16px; }
h1 { margin: 0; font-size: 28px; font-weight: 500; }
h2 { margin: 0; font-size: 17px; font-weight: 500; }
h2.cap, .cap { margin: 0; font-size: 13px; font-weight: 700; letter-spacing: .4px; text-transform: uppercase; color: var(--secondary-text-color, #5f6368); }
p { margin: 0; }
.muted { color: var(--secondary-text-color, #5f6368); font-size: 14px; }
.card { background: var(--card-background-color, #fff); border: 1px solid var(--divider-color, #e0e3e7); border-radius: 16px; padding: 20px; display: flex; flex-direction: column; gap: 14px; }
.card.flush { padding: 0; overflow: hidden; gap: 0; }
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; }
.cols { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px 24px; }
button, .btn { font: inherit; font-size: 15px; font-weight: 500; min-height: 44px; padding: 0 18px; border-radius: 22px; border: 1px solid var(--divider-color, #c4c8ce); background: var(--card-background-color, #fff); color: var(--primary-text-color, #1c1c1e); cursor: pointer; display: inline-flex; align-items: center; gap: 8px; }
button:disabled { opacity: .45; cursor: default; }
button.primary { background: var(--primary-color, #03a9f4); border-color: var(--primary-color, #03a9f4); color: var(--text-primary-color, #fff); }
button.danger { color: var(--error-color, #b3261e); border-color: var(--error-color, #b3261e); }
button.link { border: 0; background: none; padding: 0; min-height: 44px; color: var(--primary-color, #03a9f4); border-radius: 4px; text-align: left; }
button.item { width: 100%; border: 0; border-radius: 0; border-bottom: 1px solid var(--divider-color, #eceef1); padding: 14px 20px; display: flex; flex-wrap: wrap; gap: 4px 16px; text-align: left; font-weight: 400; }
button.item:last-child { border-bottom: 0; }
button.item .name { flex: 1 1 220px; font-size: 16px; font-weight: 500; }
button.item .when { flex: 1 1 150px; }
button.item .where { flex: 2 1 240px; }
button.soon { flex: 1 1 220px; flex-direction: column; align-items: flex-start; gap: 2px; border: 0; border-radius: 12px; padding: 12px 14px; height: auto; background: var(--secondary-background-color, #f3f4f6); }
button.soon.near { background: var(--warning-color, #ffa600); color: #1c1c1e; }
button.soon.near .muted { color: #1c1c1e; }
button.chip { background: var(--secondary-background-color, #f3f4f6); border: 0; font-weight: 400; }
.letter { margin: 0; padding: 8px 20px; font-size: 13px; font-weight: 700; color: var(--secondary-text-color, #5f6368); background: var(--secondary-background-color, #f7f8fa); border-bottom: 1px solid var(--divider-color, #e0e3e7); }
label.field { display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: var(--secondary-text-color, #5f6368); }
input[type=text], input[type=search], input[type=tel], input[type=email], select, textarea { font: inherit; font-size: 16px; min-height: 48px; padding: 0 14px; border: 1px solid var(--secondary-text-color, #8a9099); border-radius: 10px; background: var(--card-background-color, #fff); color: var(--primary-text-color, #1c1c1e); width: 100%; }
textarea { padding: 12px 14px; min-height: 88px; resize: vertical; }
.fields { display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-end; }
.fields > * { flex: 1 1 150px; min-width: 0; }
.fields > .small { flex: 0 1 110px; }
.fields > .wide { flex: 3 1 220px; }
.choice { border: 1px solid var(--divider-color, #c4c8ce); border-radius: 12px; }
.choice.on { border: 2px solid var(--primary-color, #03a9f4); margin: -1px; }
.choice > label.pick { display: flex; align-items: flex-start; gap: 12px; padding: 14px; font-size: 16px; cursor: pointer; }
.choice > .inner { display: flex; flex-direction: column; gap: 12px; padding: 0 14px 14px 46px; }
label.pick > input, label.check > input { width: 20px; height: 20px; margin: 2px 0 0; flex: none; }
label.check { display: flex; align-items: center; gap: 12px; min-height: 44px; font-size: 15px; cursor: pointer; }
@media (max-width: 520px) { .choice > .inner { padding-left: 14px; } }
.options { border: 1px solid var(--divider-color, #c4c8ce); border-radius: 10px; overflow: hidden; max-height: 264px; overflow-y: auto; }
.options button { width: 100%; border: 0; border-radius: 0; border-bottom: 1px solid var(--divider-color, #eceef1); flex-direction: column; align-items: flex-start; gap: 2px; padding: 10px 14px; height: auto; font-weight: 400; }
.options button.on { background: var(--primary-color, #03a9f4); color: var(--text-primary-color, #fff); }
.options button.on .muted { color: inherit; }
.options button:last-child { border-bottom: 0; }
.error { color: var(--error-color, #b3261e); font-weight: 500; }
.ok { color: var(--success-color, #2e7d32); font-weight: 500; }
.box { border-top: 1px solid var(--divider-color, #e0e3e7); padding-top: 16px; display: flex; flex-direction: column; gap: 16px; }
.line { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 16px; min-height: 44px; }
.line > span:first-child { flex: 1 1 240px; }
.edit { display: flex; flex-direction: column; gap: 12px; padding: 16px; border-radius: 12px; background: var(--secondary-background-color, #f3f4f6); }
.big { font-size: 18px; line-height: 1.45; }
.end { display: flex; flex-wrap: wrap; gap: 12px; justify-content: flex-end; }
.stack { display: flex; flex-direction: column; gap: 6px; }
.chips { display: flex; flex-wrap: wrap; gap: 8px; }
:focus-visible { outline: 3px solid var(--primary-color, #03a9f4); outline-offset: 2px; }
`;

class AddressBookPanel extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._view = { name: "list" };
    this._query = "";
    this._overview = null;
    this._detail = null;
    this._form = null;
    this._error = "";
    this.shadowRoot.addEventListener("click", (event) => this._onClick(event));
    this.shadowRoot.addEventListener("input", (event) => this._onInput(event));
    this.shadowRoot.addEventListener("change", (event) => this._onInput(event));
    this.shadowRoot.addEventListener("submit", (event) => event.preventDefault());
  }

  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    const menu = this.shadowRoot.querySelector("ha-menu-button");
    if (menu) menu.hass = hass;
    if (first) this._loadOverview();
  }

  set narrow(narrow) {
    this._narrow = narrow;
    const menu = this.shadowRoot.querySelector("ha-menu-button");
    if (menu) menu.narrow = narrow;
  }

  get _t() {
    const code = ((this._hass && this._hass.language) || "en").split("-")[0];
    return TEXT[code] || TEXT.en;
  }

  get _locale() {
    return (this._hass && this._hass.language) || "en";
  }

  /* ---------- data ---------- */

  async _ws(message) {
    return this._hass.callWS(message);
  }

  async _loadOverview() {
    try {
      this._overview = await this._ws({ type: "address_book/overview" });
      this._error = "";
    } catch (err) {
      this._error = err.message || String(err);
    }
    this._render();
  }

  async _open(personId) {
    this._view = { name: "person", id: personId, confirm: false };
    this._detail = null;
    this._render();
    try {
      this._detail = await this._ws({ type: "address_book/person", person_id: personId });
      this._error = "";
    } catch (err) {
      this._error = err.message || String(err);
    }
    this._render();
  }

  /* ---------- formatting ---------- */

  _dayMonth(month, day) {
    const date = new Date(Date.UTC(2000, month - 1, day));
    return new Intl.DateTimeFormat(this._locale, { day: "numeric", month: "long", timeZone: "UTC" }).format(date);
  }

  _partial(text) {
    // "1980-05-17", "--05-17" or "1980"
    if (!text) return { year: "", month: "", day: "" };
    if (text.startsWith("--")) return { year: "", month: String(+text.slice(2, 4)), day: String(+text.slice(5, 7)) };
    if (text.length === 4) return { year: text, month: "", day: "" };
    return { year: text.slice(0, 4), month: String(+text.slice(5, 7)), day: String(+text.slice(8, 10)) };
  }

  _partialText(text) {
    // In words: "17 May 1980", "17 May" or "1980".
    const parts = this._partial(text);
    if (!parts.month) return parts.year;
    if (!parts.year) return this._dayMonth(+parts.month, +parts.day);
    const date = new Date(Date.UTC(+parts.year, +parts.month - 1, +parts.day));
    return new Intl.DateTimeFormat(this._locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(date);
  }

  _monthOptions(chosen) {
    return this._months().map((name, i) => `<option value="${i + 1}"${String(i + 1) === chosen ? " selected" : ""}>${esc(name)}</option>`).join("");
  }

  _compose(day, month, year) {
    // Day, month and year from a form, as "1980-05-17", "--05-17", "1980" or nothing.
    const pad = (n, width) => String(n).trim().padStart(width, "0");
    if (month && year.trim()) return `${pad(year, 4)}-${pad(month, 2)}-${pad(day, 2)}`;
    if (month) return `--${pad(month, 2)}-${pad(day, 2)}`;
    return year.trim() ? pad(year, 4) : null;
  }

  _birthdayText(person) {
    const t = this._t;
    if (person.deceased) {
      const died = this._partial(person.death_date);
      return died.year ? t.diedIn(died.year) : t.deceased;
    }
    const parts = this._partial(person.birth_date);
    if (!parts.month) return parts.year ? parts.year : "";
    const day = this._dayMonth(+parts.month, +parts.day);
    return person.age === null || person.age === undefined ? `${day} · ${t.yearUnknown}` : `${day} · ${t.years(person.age)}`;
  }

  _months() {
    const format = new Intl.DateTimeFormat(this._locale, { month: "long", timeZone: "UTC" });
    return Array.from({ length: 12 }, (_, i) => format.format(new Date(Date.UTC(2000, i, 1))));
  }

  /* ---------- rendering ---------- */

  _render() {
    const t = this._t;
    let body;
    if (this._error && !this._overview) body = `<div class="page"><p class="error">${esc(this._error)}</p></div>`;
    else if (!this._overview) body = `<div class="page"><p class="muted">${esc(t.loading)}</p></div>`;
    else if (this._view.name === "person") body = this._renderPerson();
    else if (this._view.name === "form") body = this._renderForm();
    else body = this._renderList();

    const active = this.shadowRoot.activeElement;
    const keep = active && active.id ? { id: active.id, start: active.selectionStart, end: active.selectionEnd } : null;
    this.shadowRoot.innerHTML = `<style>${STYLE}</style><div class="bar"><ha-menu-button></ha-menu-button><span>${esc(t.title)}</span></div>${body}`;
    const menu = this.shadowRoot.querySelector("ha-menu-button");
    menu.hass = this._hass;
    menu.narrow = this._narrow;
    if (keep) {
      const again = this.shadowRoot.getElementById(keep.id);
      if (again) {
        again.focus();
        try { again.setSelectionRange(keep.start, keep.end); } catch (err) { /* not a text field */ }
      }
    }
  }

  _matches(person, words) {
    const hay = `${person.name} ${person.nickname} ${person.address}`.toLowerCase();
    return words.every((word) => hay.includes(word));
  }

  _renderList() {
    const t = this._t;
    const { people, upcoming } = this._overview;
    const words = this._query.toLowerCase().split(/\s+/).filter(Boolean);
    const shown = words.length ? people.filter((p) => this._matches(p, words)) : people;

    const soon = upcoming.slice(0, 6).map((item) => {
      let line;
      if (item.kind === "birthday") line = item.years ? t.turns(item.name, item.years) : t.birthdayOf(item.name);
      else if (item.kind === "wedding_anniversary") line = t.wedding(item.name, item.years);
      else if (item.kind === "death_anniversary") line = t.memorial(item.name);
      else line = item.name;
      const date = this._dayMonth(+item.date.slice(5, 7), +item.date.slice(8, 10));
      const target = item.person_ids && item.person_ids.length ? ` data-open="${esc(item.person_ids[0])}"` : "";
      return `<button type="button" class="soon${item.days <= 7 ? " near" : ""}"${target}><span class="muted"><b>${esc(t.inDays(item.days))} · ${esc(date)}</b></span><span>${esc(line)}</span></button>`;
    }).join("");

    let rows = "";
    let letter = null;
    for (const person of shown) {
      const first = ((person.family_name || person.given_name)[0] || "#").toUpperCase();
      if (first !== letter) {
        letter = first;
        rows += `<h2 class="letter">${esc(letter)}</h2>`;
      }
      rows += `<button type="button" class="item" data-open="${esc(person.id)}"><span class="name">${esc(person.name)}</span><span class="when muted">${esc(this._birthdayText(person))}</span><span class="where muted">${esc([person.street_line, person.city].filter(Boolean).join(", "))}</span></button>`;
    }
    if (!people.length) rows = `<p class="muted" style="padding:20px">${esc(t.nobody)}</p>`;
    else if (!shown.length) rows = `<p class="muted" style="padding:20px">${esc(t.noMatch)}</p>`;

    return `<div class="page">
      <div class="row"><h1>${esc(t.title)}</h1><button type="button" class="primary" data-action="add">+ ${esc(t.add)}</button></div>
      <label class="field">${esc(t.search)}<input id="search" type="search" placeholder="${esc(t.searchHint)}" value="${esc(this._query)}" data-bind="query"></label>
      ${soon && !words.length ? `<section class="card"><h2 class="cap">${esc(t.soon)}</h2><div class="chips">${soon}</div></section>` : ""}
      <section class="card flush" aria-label="${esc(t.all)}">${rows}</section>
      ${people.length ? `<p class="muted">${esc(t.listHint)}</p>` : ""}
    </div>`;
  }

  _personLink(person, extra = "") {
    const tail = extra || (person.deceased ? this._t.deceased : "");
    return `<button type="button" class="link" data-open="${esc(person.id)}">${esc(person.name)}${tail ? ` <span class="muted">· ${esc(tail)}</span>` : ""}</button>`;
  }

  _renderPerson() {
    const t = this._t;
    const back = `<button type="button" class="link" data-action="list">‹ ${esc(t.all)}</button>`;
    if (!this._detail) return `<div class="page">${back}<p class="${this._error ? "error" : "muted"}">${esc(this._error || t.loading)}</p></div>`;
    const { person, household, couples, children, parents, derived } = this._detail;

    let sub = "";
    const parts = this._partial(person.birth_date);
    if (person.deceased) {
      const bits = [];
      if (person.birth_date) bits.push(t.bornOn(this._partialText(person.birth_date)));
      bits.push(person.death_date ? t.diedOn(this._partialText(person.death_date)) : t.deceased);
      if (person.age_at_death !== null && person.age_at_death !== undefined) bits.push(t.aged(person.age_at_death));
      sub = bits.join(" · ");
    } else if (parts.month && person.next_birthday) {
      const day = this._dayMonth(+parts.month, +parts.day);
      const line = t.birthdayLine(day, person.days_until_birthday, person.age === null ? "" : person.age + (person.days_until_birthday === 0 ? 0 : 1));
      sub = person.age === null ? line : `${t.years(person.age)} · ${line}`;
    } else if (person.age !== null && person.age !== undefined) sub = t.years(person.age);

    // Someone who has died is not listed as living with the others any more.
    const mates = household ? household.members.filter((m) => m.id !== person.id && (person.deceased || !m.deceased)) : [];
    const address = household
      ? `<div class="big">${esc(household.street_line)}${household.street2 ? `<br>${esc(household.street2)}` : ""}<br>${esc([household.postal_code, household.city].filter(Boolean).join(" "))}${household.country ? `<br>${esc(household.country)}` : ""}</div>
         ${mates.length ? `<div class="muted">${esc(t.with)} ${mates.map((m) => this._personLink(m)).join(", ")}</div>` : ""}
         <div><button type="button" data-action="copy" data-text="${esc(household.address)}">${esc(t.copy)}</button></div>`
      : `<p class="muted">${esc(t.noAddress)}</p>`;

    const contact = [
      ...person.phones.map((p) => `<div><span class="muted">${esc(p.label || t.phone)}</span><br><a href="tel:${esc(p.value.replace(/\s+/g, ""))}">${esc(p.value)}</a></div>`),
      ...person.emails.map((e) => `<div><span class="muted">${esc(e.label || t.email)}</span><br><a href="mailto:${esc(e.value)}">${esc(e.value)}</a></div>`),
    ].join("");

    const couple = couples.map((c) => {
      const title = c.type === "spouse" ? (c.ended ? t.exSpouse : t.marriedTo) : c.ended ? t.ex : t.partner;
      const from = c.since ? this._partialText(c.since) : "";
      const since = c.ended ? t.fromTo(from, c.until ? this._partialText(c.until) : "") : from ? `${t.since} ${from}` : "";
      return `<div class="stack"><div class="cap">${esc(title)}</div>${this._personLink(c)}${since ? `<div class="muted">${esc(since)}</div>` : ""}</div>`;
    }).join("");
    const group = (title, list) => list.length
      ? `<div class="stack"><div class="cap">${esc(title)}</div>${list.map((p) => this._personLink(p, p.age === null ? "" : String(p.age))).join("")}</div>` : "";
    const direct = couple + group(t.children, children) + group(t.parents, parents);
    const more = derived.length
      ? `<div class="stack"><div class="cap">${esc(t.derived)}</div><div class="chips">${derived.map((d) => `<button type="button" class="chip" data-open="${esc(d.id)}">${esc(d.name)} · ${esc(d.label)}</button>`).join("")}</div></div>` : "";

    const confirm = this._view.confirm
      ? `<section class="card"><p>${esc(t.removeAsk(person.name))}</p><div class="end"><button type="button" data-action="remove-no">${esc(t.cancel)}</button><button type="button" class="danger" data-action="remove-yes">${esc(t.removeYes)}</button></div></section>` : "";

    return `<div class="page">
      ${back}
      <div class="row"><div class="stack"><h1>${esc(person.name)}</h1><p class="muted" style="font-size:16px">${esc(sub)}</p></div>
        <div class="chips"><button type="button" data-action="edit">${esc(t.edit)}</button><button type="button" class="danger" data-action="remove">${esc(t.remove)}</button></div></div>
      ${this._error && !this._view.link ? `<p class="error">${esc(t.failed)} ${esc(this._error)}</p>` : ""}
      ${confirm}
      <div class="grid">
        <section class="card"><h2 class="cap">${esc(person.deceased ? t.livedAt : t.livesAt)}</h2>${address}</section>
        <section class="card"><h2 class="cap">${esc(t.reach)}</h2>${contact || `<p class="muted">–</p>`}${person.notes ? `<h2 class="cap">${esc(t.notes)}</h2><p style="white-space:pre-line">${esc(person.notes)}</p>` : ""}</section>
      </div>
      <section class="card"><div class="row"><h2 class="cap">${esc(t.family)}</h2>${this._view.link ? "" : `<button type="button" data-action="link">${esc(t.linkFamily)}</button>`}</div>${direct ? `<div class="cols">${direct}</div>` : `<p class="muted">${esc(t.noFamily)}</p>`}${more}${this._view.link ? this._renderLink() : ""}</section>
    </div>`;
  }

  _linkSentence(relation, other) {
    const { person } = this._detail;
    return `${person.name} ${this._t.says(relation, person.gender || "")} ${other.name}`;
  }

  _renderLink() {
    const t = this._t;
    const link = this._view.link;
    const { person, couples, children, parents } = this._detail;

    // What is stored now, each with a way to take it away again.
    const problem = this._error ? `<p class="error" role="alert">${esc(this._error)}</p>` : "";
    const coupleLine = (c) => {
      const from = c.since ? this._partialText(c.since) : "";
      const text = this._linkSentence(`${c.ended ? "ex_" : ""}${c.type === "spouse" ? "spouse_of" : "partner_of"}`, c);
      const dates = c.ended ? t.fromTo(from, c.until ? this._partialText(c.until) : "") : from ? `${t.since} ${from}` : "";
      return { id: c.relationship_id, text, dates, couple: c };
    };
    const stored = [
      ...couples.map(coupleLine),
      ...children.map((c) => ({ id: c.relationship_id, text: this._linkSentence("parent_of", c) })),
      ...parents.map((c) => ({ id: c.relationship_id, text: this._linkSentence("child_of", c) })),
    ].map((item) => {
      if (link.editing && link.editing.id === item.id) return this._renderCouple(item.couple, problem);
      if (link.removing === item.id) return `<div class="line"><span>${esc(t.unlinkAsk(item.text))}</span><span class="chips"><button type="button" id="l-unlink-no" data-action="unlink-no">${esc(t.cancel)}</button><button type="button" class="danger" data-unlink-yes="${esc(item.id)}">${esc(t.removeYes)}</button></span></div>`;
      return `<div class="line"><span>${esc(item.text)}${item.dates ? `<br><span class="muted">${esc(item.dates)}</span>` : ""}</span><span class="chips">${item.couple ? `<button type="button" data-couple-edit="${esc(item.id)}">${esc(t.edit)}</button>` : ""}<button type="button" data-unlink="${esc(item.id)}">${esc(t.remove)}</button></span></div>`;
    }).join("");

    // Someone who is linked directly already cannot be linked again.
    const taken = new Set([person.id, ...children.map((c) => c.id), ...parents.map((c) => c.id), ...couples.filter((c) => !c.ended).map((c) => c.id)]);
    const other = link.other_id ? this._overview.people.find((p) => p.id === link.other_id) : null;
    const words = link.query.toLowerCase().split(/\s+/).filter(Boolean);
    const candidates = !other && words.length
      ? this._overview.people.filter((p) => !taken.has(p.id) && this._matches(p, words)).slice(0, 8)
          .map((p) => `<button type="button" data-link-pick="${esc(p.id)}"><span>${esc(p.name)}</span><span class="muted">${esc([this._birthdayText(p), p.city].filter(Boolean).join(" · "))}</span></button>`).join("")
      : "";
    const relations = ["child_of", "parent_of", "spouse_of", "partner_of"].map((r) => `<option value="${r}"${link.relation === r ? " selected" : ""}>${esc(t[r])}</option>`).join("");
    const who = other
      ? `<div class="stack"><div class="big">${esc(other.name)}</div><button type="button" class="link" data-action="link-clear">${esc(t.change)}</button></div>`
      : `<label class="field">${esc(t.pick)}<input id="l-query" type="search" value="${esc(link.query)}" data-link="query"></label>`;

    return `<div class="box">
      ${link.done ? `<p class="ok" role="status">✓ ${esc(t.linked)} ${esc(link.done)}.</p>` : ""}
      ${stored ? `<div class="stack"><div class="cap">${esc(t.storedNow)}</div>${stored}</div>` : ""}
      <div class="stack" style="gap:12px"><div class="cap">${esc(t.newLink)}</div>
        <div class="fields"><label class="field">${esc(t.is(person.given_name))}<select id="l-relation" data-link="relation">${relations}</select></label>${who}</div>
        ${candidates ? `<div class="options">${candidates}</div>` : ""}
        ${!other && words.length && !candidates ? `<p class="muted">${esc(t.noMatch)}</p>` : ""}
        ${other ? `<p class="big">${esc(this._linkSentence(link.relation, other))}.</p><p class="muted">${esc(t.familyHint)}</p>` : `<p class="muted">${esc(t.typeName)}</p>`}
      </div>
      ${link.editing ? "" : problem}
      <div class="end"><button type="button" data-action="link-close">${esc(t.done)}</button><button type="button" id="l-save" class="primary" data-action="link-save"${other ? "" : " disabled"}>${esc(t.link)}</button></div>
    </div>`;
  }

  _startForm(detail) {
    const person = detail ? detail.person : null;
    const birth = this._partial(person ? person.birth_date : "");
    const death = this._partial(person ? person.death_date : "");
    const household = detail ? detail.household : null;
    // The address as it is stored, to go back to when "correct this address" is chosen.
    const home = {
      street: household ? household.street : "", house_number: household ? household.house_number : "",
      house_number_addition: household ? household.house_number_addition : "",
      postal_code: household ? household.postal_code : "", city: household ? household.city : "",
      country: household ? household.country : "",
    };
    this._form = {
      id: person ? person.id : null,
      original: person,
      given_name: person ? person.given_name : "",
      family_name_prefix: person ? person.family_name_prefix : "",
      family_name: person ? person.family_name : "",
      nickname: person ? person.nickname : "",
      gender: person ? person.gender || "" : "",
      day: birth.day, month: birth.month, year: birth.year,
      deceased: person ? !!person.deceased : false,
      d_day: death.day, d_month: death.month, d_year: death.year,
      phone: person && person.phones[0] ? person.phones[0].value : "",
      email: person && person.emails[0] ? person.emails[0].value : "",
      notes: person ? person.notes : "",
      send_birthday_card: person ? person.send_birthday_card : false,
      mode: person ? "keep" : "none",
      had_household: !!household,
      housemates: household ? household.members.filter((m) => m.id !== person.id && !m.deceased).map((m) => m.name) : [],
      household_id: "",
      household_query: "",
      home, ...home,
      relation: "child_of", family: [], family_query: "",
    };
    this._view = { name: "form" };
    this._error = "";
  }

  _input(id, label, value, extra = "") {
    return `<label class="field">${esc(label)}<input id="f-${id}" type="text" value="${esc(value)}" data-field="${id}" ${extra}></label>`;
  }

  _renderForm() {
    const t = this._t;
    const f = this._form;
    const monthOptions = (chosen) => this._monthOptions(chosen);
    // The fields of a choice sit next to its label, not inside it: a label
    // around text fields would hand every click to the radio button.
    const choice = (mode, label, inner = "") =>
      `<div class="choice${f.mode === mode ? " on" : ""}"><label class="pick"><input id="f-mode-${mode}" type="radio" name="mode" value="${mode}" data-field="mode"${f.mode === mode ? " checked" : ""}><span>${esc(label)}</span></label>${f.mode === mode && inner ? `<div class="inner">${inner}</div>` : ""}</div>`;

    const words = f.household_query.toLowerCase().split(/\s+/).filter(Boolean);
    const households = this._overview.households
      .filter((h) => words.every((w) => `${h.address} ${h.members.map((m) => m.name).join(" ")}`.toLowerCase().includes(w)))
      .map((h) => `<button type="button" class="${h.id === f.household_id ? "on" : ""}" data-household="${esc(h.id)}"><span>${esc(h.address)}</span><span class="muted">${esc(h.members.map((m) => m.name).join(", "))}</span></button>`).join("");
    const existing = `<label class="field">${esc(t.existingHint)}<input id="f-hq" type="search" value="${esc(f.household_query)}" data-field="household_query"></label><div class="options">${households || `<p class="muted" style="padding:12px">${esc(t.noMatch)}</p>`}</div>`;
    const addressFields = `<div class="fields"><span class="wide">${this._input("street", t.street, f.street)}</span><span class="small">${this._input("house_number", t.number, f.house_number, 'inputmode="numeric"')}</span><span class="small">${this._input("house_number_addition", t.addition, f.house_number_addition)}</span></div>
      <div class="fields"><span class="small">${this._input("postal_code", t.postal, f.postal_code)}</span><span class="wide">${this._input("city", t.city, f.city)}</span><span class="small">${this._input("country", t.country, f.country, 'maxlength="2" placeholder="NL"')}</span></div>`;
    const alsoFor = f.housemates.length ? `<p class="muted">${esc(t.alsoFor)} ${esc(f.housemates.join(", "))}</p>` : "";

    let familyStep = "";
    if (!f.id) {
      const picked = new Set(f.family.map((x) => x.person_id));
      const fw = f.family_query.toLowerCase().split(/\s+/).filter(Boolean);
      const candidates = fw.length
        ? this._overview.people.filter((p) => !picked.has(p.id) && this._matches(p, fw)).slice(0, 8)
            .map((p) => `<button type="button" data-family-add="${esc(p.id)}"><span>${esc(p.name)}</span><span class="muted">${esc([this._birthdayText(p), p.city].filter(Boolean).join(" · "))}</span></button>`).join("")
        : "";
      const chosen = f.family.map((x, i) => {
        const p = this._overview.people.find((q) => q.id === x.person_id);
        return `<button type="button" class="chip" data-family-remove="${i}" aria-label="${esc(t.remove)}: ${esc(p ? p.name : "")}">${esc(t[x.relation])} ${esc(p ? p.name : "")} ✕</button>`;
      }).join("");
      const relations = ["child_of", "parent_of", "spouse_of", "partner_of"].map((r) => `<option value="${r}"${f.relation === r ? " selected" : ""}>${esc(t[r])}</option>`).join("");
      familyStep = `<section class="card"><h2>${esc(t.familyStep)} <span class="muted">${esc(t.skip)}</span></h2>
        ${chosen ? `<div class="chips">${chosen}</div>` : ""}
        <div class="fields"><label class="field">${esc(t.is(f.given_name))}<select id="f-relation" data-field="relation">${relations}</select></label>
        <label class="field">${esc(t.pick)}<input id="f-fq" type="search" value="${esc(f.family_query)}" data-field="family_query"></label></div>
        ${candidates ? `<div class="options">${candidates}</div>` : ""}
        <p class="muted">${esc(t.familyHint)}</p></section>`;
    }

    return `<form class="page narrow">
      <button type="button" class="link" data-action="cancel">‹ ${esc(t.cancel)}</button>
      <h1>${esc(f.id ? t.editTitle(f.original.name) : t.addTitle)}</h1>
      <p class="muted">${esc(t.onlyGiven)}</p>
      <section class="card"><h2>${esc(t.who)}</h2>
        <div class="fields">${this._input("given_name", t.given, f.given_name)}<span class="small">${this._input("family_name_prefix", t.prefix, f.family_name_prefix)}</span>${this._input("family_name", t.familyName, f.family_name)}</div>
        <div class="fields">${this._input("nickname", t.nickname, f.nickname)}
          <label class="field">${esc(t.gender)}<select id="f-gender" data-field="gender"><option value="">${esc(t.notSaid)}</option>${["male", "female", "other"].map((g) => `<option value="${g}"${f.gender === g ? " selected" : ""}>${esc(t[g])}</option>`).join("")}</select></label></div>
        <div class="cap">${esc(t.birthday)}</div>
        <div class="fields"><span class="small">${this._input("day", t.day, f.day, 'inputmode="numeric" maxlength="2"')}</span>
          <label class="field">${esc(t.month)}<select id="f-month" data-field="month"><option value="">–</option>${monthOptions(f.month)}</select></label>
          <span class="small">${this._input("year", t.year, f.year, `inputmode="numeric" maxlength="4" placeholder="${esc(t.unknown)}"`)}</span></div>
        <p class="muted">${esc(t.noYear)}</p>
        <label class="check"><input id="f-deceased" type="checkbox" data-field="deceased"${f.deceased ? " checked" : ""}>${esc(t.hasDied)}</label>
        ${f.deceased ? `<div class="cap">${esc(t.died)}</div>
        <div class="fields"><span class="small">${this._input("d_day", t.day, f.d_day, 'inputmode="numeric" maxlength="2"')}</span>
          <label class="field">${esc(t.month)}<select id="f-d_month" data-field="d_month"><option value="">–</option>${monthOptions(f.d_month)}</select></label>
          <span class="small">${this._input("d_year", t.year, f.d_year, `inputmode="numeric" maxlength="4" placeholder="${esc(t.unknown)}"`)}</span></div>
        <p class="muted">${esc(t.diedHint)}</p>` : ""}
        <div class="fields"><label class="field">${esc(t.phone)}<input id="f-phone" type="tel" value="${esc(f.phone)}" data-field="phone"></label><label class="field">${esc(t.email)}<input id="f-email" type="email" value="${esc(f.email)}" data-field="email"></label></div>
        <label class="field">${esc(t.notes)}<textarea id="f-notes" data-field="notes">${esc(f.notes)}</textarea></label>
        <label class="check"><input type="checkbox" data-field="send_birthday_card"${f.send_birthday_card ? " checked" : ""}>${esc(t.card)}</label>
      </section>
      <section class="card"><h2>${esc(t.where(f.given_name))}</h2>
        ${f.id ? choice("keep", t.keep) : ""}
        ${f.id && f.had_household ? choice("update", t.updateAddress, alsoFor + addressFields) : ""}
        ${this._overview.households.length ? choice("existing", t.existing, existing) : ""}
        ${choice("new", t.newAddress, addressFields)}
        ${choice("none", t.none)}
      </section>
      ${familyStep}
      ${this._error ? `<p class="error" role="alert">${esc(this._error)}</p>` : ""}
      <div class="end"><button type="button" data-action="cancel">${esc(t.cancel)}</button><button type="button" class="primary" data-action="save">${esc(t.save)}</button></div>
    </form>`;
  }

  _renderCouple(couple, problem) {
    // Married or partners, since when, and whether it has ended.
    const t = this._t;
    const e = this._view.link.editing;
    const { person } = this._detail;
    const date = (prefix) => `<div class="fields"><span class="small"><label class="field">${esc(t.day)}<input id="e-${prefix}_day" type="text" inputmode="numeric" maxlength="2" value="${esc(e[`${prefix}_day`])}" data-edit="${prefix}_day"></label></span>
        <label class="field">${esc(t.month)}<select id="e-${prefix}_month" data-edit="${prefix}_month"><option value="">–</option>${this._monthOptions(e[`${prefix}_month`])}</select></label>
        <span class="small"><label class="field">${esc(t.year)}<input id="e-${prefix}_year" type="text" inputmode="numeric" maxlength="4" placeholder="${esc(t.unknown)}" value="${esc(e[`${prefix}_year`])}" data-edit="${prefix}_year"></label></span></div>`;
    const married = e.kind === "spouse";
    return `<div class="edit">
      <div class="big">${esc(person.name)} &amp; ${esc(couple.name)}</div>
      <div class="fields"><label class="field">${esc(t.theseAre)}<select id="e-kind" data-edit="kind"><option value="spouse"${married ? " selected" : ""}>${esc(t.kindSpouse)}</option><option value="partner"${married ? "" : " selected"}>${esc(t.kindPartner)}</option></select></label></div>
      <div class="cap">${esc(married ? t.weddingOn : t.togetherSince)}</div>
      ${date("s")}
      <p class="muted">${esc(married ? t.weddingHint : t.sinceHint)}</p>
      <label class="check"><input id="e-ended" type="checkbox" data-edit="ended"${e.ended ? " checked" : ""}>${esc(t.endedCheck)}</label>
      ${e.ended ? `<div class="cap">${esc(t.endedOn)}</div>${date("e")}` : ""}
      <p class="muted">${esc(t.endedHint)}</p>
      ${problem}
      <div class="end"><button type="button" data-action="couple-cancel">${esc(t.cancel)}</button><button type="button" id="e-save" class="primary" data-action="couple-save">${esc(t.save)}</button></div>
    </div>`;
  }

  /* ---------- events ---------- */

  _onInput(event) {
    const target = event.target;
    if (target.dataset.bind === "query") {
      this._query = target.value;
      this._render();
      return;
    }
    if (target.dataset.edit && this._view.link && this._view.link.editing) {
      const key = target.dataset.edit;
      this._view.link.editing[key] = target.type === "checkbox" ? target.checked : target.value;
      // Only what changes the questions redraws; typing a day or a year does not.
      if (key === "kind" || key === "ended") this._render();
      return;
    }
    if (target.dataset.link && this._view.link) {
      this._view.link[target.dataset.link] = target.value;
      this._view.link.done = "";
      this._render();
      return;
    }
    const field = target.dataset.field;
    if (!field || !this._form) return;
    const f = this._form;
    const previous = f[field];
    if (target.type === "checkbox") f[field] = target.checked;
    else f[field] = target.value;
    if (field === "mode" && f.id && previous !== f.mode) {
      // A new address starts empty; correcting starts from the address as it is.
      // What was typed for the one must never end up in the other.
      if (f.mode === "new") Object.assign(f, { street: "", house_number: "", house_number_addition: "", postal_code: "", city: "", country: "" });
      else if (f.mode === "update") Object.assign(f, f.home);
    }
    // Only redraw when the screen has to change; typing in a text field does not.
    if (["mode", "household_query", "family_query", "relation", "deceased"].includes(field) || (field === "given_name" && event.type === "change")) this._render();
  }

  async _onClick(event) {
    const target = event.target.closest("button");
    if (!target) return;
    const data = target.dataset;
    if (data.open) return this._open(data.open);
    if (data.household) { this._form.household_id = data.household; return this._render(); }
    if (data.familyAdd) {
      this._form.family.push({ relation: this._form.relation, person_id: data.familyAdd });
      this._form.family_query = "";
      return this._render();
    }
    if (data.familyRemove) { this._form.family.splice(+data.familyRemove, 1); return this._render(); }
    if (data.linkPick) {
      Object.assign(this._view.link, { other_id: data.linkPick, query: "", done: "" });
      this._render();
      return this._focus("l-save");
    }
    if (data.unlink) {
      Object.assign(this._view.link, { removing: data.unlink, done: "" });
      this._render();
      return this._focus("l-unlink-no");
    }
    if (data.unlinkYes) return this._unlink(data.unlinkYes);
    if (data.coupleEdit) {
      const couple = this._detail.couples.find((c) => c.relationship_id === data.coupleEdit);
      const from = this._partial(couple.since);
      const until = this._partial(couple.until);
      Object.assign(this._view.link, {
        removing: "", done: "",
        editing: { id: couple.relationship_id, kind: couple.type, s_day: from.day, s_month: from.month, s_year: from.year, ended: !!couple.ended, e_day: until.day, e_month: until.month, e_year: until.year },
      });
      this._error = "";
      this._render();
      return this._focus("e-kind");
    }
    switch (data.action) {
      case "list": this._view = { name: "list" }; this._error = ""; return this._loadOverview();
      case "add": this._startForm(null); return this._render();
      case "edit": this._startForm(this._detail); return this._render();
      case "cancel":
        this._error = "";
        if (this._form && this._form.id) return this._open(this._form.id);
        this._view = { name: "list" };
        return this._render();
      case "copy":
        try { await navigator.clipboard.writeText(data.text); target.textContent = this._t.copied; } catch (err) { /* no clipboard */ }
        return undefined;
      case "link":
        this._view.link = { relation: "child_of", query: "", other_id: "", removing: "", done: "", editing: null };
        this._error = "";
        this._render();
        return this._focus("l-relation");
      case "link-close": this._view.link = null; this._error = ""; return this._render();
      case "link-clear": this._view.link.other_id = ""; this._render(); return this._focus("l-query");
      case "link-save": return this._linkSave();
      case "couple-cancel": this._view.link.editing = null; this._error = ""; return this._render();
      case "couple-save": return this._coupleSave();
      case "unlink-no": this._view.link.removing = ""; return this._render();
      case "remove": this._view.confirm = true; return this._render();
      case "remove-no": this._view.confirm = false; return this._render();
      case "remove-yes": return this._remove();
      case "save": return this._save();
      default: return undefined;
    }
  }

  _problem(err) {
    const message = err.message || String(err);
    if (this._t.badDate && /^(day|month|year) out of range|^not a valid date/.test(message)) return this._t.badDate;
    return (this._t.problems && this._t.problems[message]) || message;
  }

  _focus(id) {
    const element = this.shadowRoot.getElementById(id);
    if (element) element.focus();
  }

  async _linkSave() {
    const link = this._view.link;
    const other = link && this._overview.people.find((p) => p.id === link.other_id);
    if (!other) return;
    const personId = this._view.id;
    const sentence = this._linkSentence(link.relation, other);
    try {
      await this._ws({ type: "address_book/link_family", person_id: personId, relation: link.relation, other_id: other.id });
      this._detail = await this._ws({ type: "address_book/person", person_id: personId });
      this._error = "";
      // Stay open with the same choice: the next child is often next.
      this._view.link = { relation: link.relation, query: "", other_id: "", removing: "", done: sentence, editing: null };
    } catch (err) {
      this._error = `${this._t.failed} ${this._problem(err)}`;
    }
    this._render();
    this._focus("l-query");
  }

  async _coupleSave() {
    const t = this._t;
    const link = this._view.link;
    const e = link.editing;
    const personId = this._view.id;
    if (!!e.s_day.trim() !== !!e.s_month || (e.ended && !!e.e_day.trim() !== !!e.e_month)) {
      this._error = t.needDay;
      return this._render();
    }
    try {
      await this._ws({
        type: "address_book/edit_couple", relationship_id: e.id, kind: e.kind,
        start_date: this._compose(e.s_day, e.s_month, e.s_year) || "",
        ended: !!e.ended,
        end_date: (e.ended && this._compose(e.e_day, e.e_month, e.e_year)) || "",
      });
      this._detail = await this._ws({ type: "address_book/person", person_id: personId });
      this._overview = await this._ws({ type: "address_book/overview" });
      const couple = this._detail.couples.find((c) => c.relationship_id === e.id);
      link.editing = null;
      link.done = couple ? this._linkSentence(`${couple.ended ? "ex_" : ""}${couple.type === "spouse" ? "spouse_of" : "partner_of"}`, couple) : "";
      this._error = "";
    } catch (err) {
      this._error = `${this._t.failed} ${this._problem(err)}`;
    }
    return this._render();
  }

  async _unlink(relationshipId) {
    const personId = this._view.id;
    try {
      await this._ws({ type: "address_book/unlink_family", relationship_id: relationshipId });
      this._detail = await this._ws({ type: "address_book/person", person_id: personId });
      this._error = "";
    } catch (err) {
      this._error = `${this._t.failed} ${this._problem(err)}`;
    }
    if (this._view.link) this._view.link.removing = "";
    this._render();
  }

  async _remove() {
    try {
      await this._ws({ type: "address_book/delete_person", person_id: this._view.id });
      this._view = { name: "list" };
      this._error = "";
      await this._loadOverview();
    } catch (err) {
      this._error = err.message || String(err);
      this._render();
    }
  }

  async _save() {
    const t = this._t;
    const f = this._form;
    const fail = (message) => { this._error = message; this._render(); };
    if (!f.given_name.trim()) return fail(t.needGiven);
    if (!!f.day.trim() !== !!f.month) return fail(t.needDay);
    if (f.deceased && !!f.d_day.trim() !== !!f.d_month) return fail(t.needDay);
    const pad = (n, width) => String(n).trim().padStart(width, "0");
    const partial = (day, month, year) => {
      if (month && year.trim()) return `${pad(year, 4)}-${pad(month, 2)}-${pad(day, 2)}`;
      if (month) return `--${pad(month, 2)}-${pad(day, 2)}`;
      return year.trim() ? pad(year, 4) : null;
    };
    const birth = partial(f.day, f.month, f.year);

    const keepRest = (list, value) => {
      const rest = (list || []).slice(1);
      const first = (list || [])[0];
      return value.trim() ? [{ value: value.trim(), label: first ? first.label : "" }, ...rest] : rest;
    };
    const person = {
      given_name: f.given_name.trim(),
      family_name_prefix: f.family_name_prefix.trim(),
      family_name: f.family_name.trim(),
      nickname: f.nickname.trim(),
      gender: f.gender || null,
      birth_date: birth,
      deceased: !!f.deceased,
      death_date: f.deceased ? partial(f.d_day, f.d_month, f.d_year) : null,
      phones: keepRest(f.original && f.original.phones, f.phone),
      emails: keepRest(f.original && f.original.emails, f.email),
      notes: f.notes,
      send_birthday_card: !!f.send_birthday_card,
    };
    let address = { mode: f.mode };
    if (f.mode === "existing") {
      if (!f.household_id) return fail(t.needHousehold);
      address.household_id = f.household_id;
    } else if (f.mode === "new" || f.mode === "update") {
      address.household = {
        street: f.street.trim(), house_number: f.house_number.trim(),
        house_number_addition: f.house_number_addition.trim(),
        postal_code: f.postal_code.trim(), city: f.city.trim(), country: f.country.trim().toUpperCase(),
      };
    }
    const message = { type: "address_book/save_person", person, address, family: f.family };
    if (f.id) message.person_id = f.id;
    try {
      const result = await this._ws(message);
      this._error = "";
      this._overview = await this._ws({ type: "address_book/overview" });
      return this._open(result.id);
    } catch (err) {
      return fail(`${t.failed} ${err.message || String(err)}`);
    }
  }
}

if (!customElements.get("address-book-panel")) {
  customElements.define("address-book-panel", AddressBookPanel);
}
