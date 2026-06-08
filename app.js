const CHF = new Intl.NumberFormat("de-CH", {
  style: "currency",
  currency: "CHF"
});

const STORAGE_KEY = "stweg_master_owners_v05";

const config = {
  budgetSoll: 20150,
  zielGuthaben: 300,
  stichtag: "30.06.2026"
};

const defaultOwners = [
  {
    id: "bianchi",
    name: "Renato Bianchi",
    unit: "Wohnung Bianchi",
    startSaldo: -1155.69,
    paidToDate: 1855.69,
    appSuggestion: 540,
    myAmount: 540,
    risk: "Aufholbedarf Vorjahr",
    payments: [
      ["Jan", 170, "Akonto"],
      ["Mrz", 170, "Akonto"],
      ["Apr", 1155.69, "Nachzahlung 2025"],
      ["Mai", 280, "Akonto"],
      ["Jun", 280, "erwartet"]
    ]
  },
  {
    id: "nickel",
    name: "Alexander Nickel",
    unit: "Wohnung Nickel",
    startSaldo: -308.67,
    paidToDate: 3400,
    appSuggestion: 500,
    myAmount: 500,
    risk: "Nachforderung fast abgegolten",
    payments: [
      ["Jan", 500, "Akonto"],
      ["Feb", 500, "Akonto"],
      ["Mrz", 600, "Akonto"],
      ["Apr", 600, "Akonto"],
      ["Mai", 600, "Akonto"],
      ["Jun", 600, "erwartet"]
    ]
  },
  {
    id: "balsano",
    name: "Angelo Balsano",
    unit: "Wohnung Balsano",
    startSaldo: -806.99,
    paidToDate: 3056.99,
    appSuggestion: 650,
    myAmount: 650,
    risk: "Hohe Heizkosten, Reserve sinnvoll",
    payments: [
      ["Jan", 450, "Akonto"],
      ["Feb", 450, "Akonto"],
      ["Mrz", 450, "Akonto"],
      ["Apr", 806.99, "Nachzahlung 2025"],
      ["Mai", 450, "Akonto"],
      ["Jun", 450, "erwartet"]
    ]
  },
  {
    id: "rhein",
    name: "Thomas Rhein",
    unit: "Wohnung Rhein",
    startSaldo: 283.35,
    paidToDate: 2400,
    appSuggestion: 350,
    myAmount: 350,
    risk: "Guthaben, tieferes Heizrisiko",
    payments: [
      ["Jan", 400, "Akonto"],
      ["Feb", 400, "Akonto"],
      ["Mrz", 400, "Akonto"],
      ["Apr", 400, "Akonto"],
      ["Mai", 400, "Akonto"],
      ["Jun", 400, "erwartet"]
    ]
  },
  {
    id: "jermann",
    name: "Hans-Peter Jermann",
    unit: "Wohnung Jermann",
    startSaldo: 664.42,
    paidToDate: 3000,
    appSuggestion: 250,
    myAmount: 300,
    risk: "Guthaben wird angerechnet",
    payments: [
      ["Jan", 500, "Akonto"],
      ["Feb", 500, "Akonto"],
      ["Mrz", 500, "Akonto"],
      ["Apr", 500, "Akonto"],
      ["Mai", 500, "Akonto"],
      ["Jun", 500, "erwartet"]
    ]
  }
];

let owners = loadOwners();

function loadOwners() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : structuredClone(defaultOwners);
  } catch {
    return structuredClone(defaultOwners);
  }
}

function saveOwnersOnly() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(owners));
}

function formatSigned(value) {
  const sign = value >= 0 ? "+" : "-";
  return `${sign} ${CHF.format(Math.abs(value))}`;
}

function total(key) {
  return owners.reduce((sum, owner) => sum + (Number(owner[key]) || 0), 0);
}

function renderSummary() {
  const zielGuthabenGesamt = owners.length * config.zielGuthaben;
  const benoetigt = config.budgetSoll + zielGuthabenGesamt;
  const monatlich = total("myAmount");
  const jahresPrognose = monatlich * 12;

  const cards = [
    ["Gesamtbudget Soll", CHF.format(config.budgetSoll), "status-green"],
    ["Zielguthaben gesamt", CHF.format(zielGuthabenGesamt), "status-green"],
    ["Mein Betrag / Monat", CHF.format(monatlich), "status-green"],
    [
      "Jahresprognose Akonto",
      CHF.format(jahresPrognose),
      jahresPrognose >= benoetigt ? "status-green" : "status-red"
    ]
  ];

  document.getElementById("summaryCards").innerHTML = cards
    .map(
      ([label, value, status]) => `
      <div class="card">
        <div class="label">${label}</div>
        <div class="value ${status}">${value}</div>
      </div>
    `
    )
    .join("");
}

function renderOwners() {
  document.getElementById("ownersGrid").innerHTML = owners
    .map(
      owner => `
      <article class="owner-card">
        <div class="owner-head">
          <div>
            <h3>${owner.name}</h3>
            <p>${owner.unit}</p>
          </div>
          <div class="saldo ${owner.startSaldo >= 0 ? "plus" : "minus"}">
            ${formatSigned(owner.startSaldo)}
          </div>
        </div>

        <div class="owner-metrics">
          <div class="metric">
            <span class="mini-label">Startsaldo 2025</span>
            <strong class="${owner.startSaldo >= 0 ? "status-green" : "status-red"}">
              ${formatSigned(owner.startSaldo)}
            </strong>
          </div>

          <div class="metric">
            <span class="mini-label">Bezahlt bis ${config.stichtag}</span>
            <strong>${CHF.format(owner.paidToDate)}</strong>
          </div>

          <div class="metric">
            <span class="mini-label">App-Vorschlag</span>
            <strong>${CHF.format(owner.appSuggestion)}</strong>
          </div>

          <div class="metric">
            <span class="mini-label">Profil</span>
            <strong style="font-size:14px">${owner.risk}</strong>
          </div>
        </div>

        <label class="mini-label" for="amount-${owner.id}">
          Mein Betrag – maßgebend
        </label>

        <input
          class="amount-input"
          id="amount-${owner.id}"
          type="number"
          step="10"
          value="${owner.myAmount}"
          data-owner="${owner.id}"
        />

        <div class="active-badge">✓ Aktiv in allen Berechnungen</div>
      </article>
    `
    )
    .join("");

  document.querySelectorAll(".amount-input").forEach(input => {
    input.addEventListener("change", event => {
      const owner = owners.find(o => o.id === event.target.dataset.owner);
      owner.myAmount = Number(event.target.value) || 0;
      saveOwnersOnly();
      renderSummary();
      renderBudget();
    });
  });
}

function renderJournal() {
  const rows = owners.flatMap(owner =>
    owner.payments.map(payment => ({
      owner: owner.name,
      month: payment[0],
      amount: Number(payment[1]),
      type: payment[2]
    }))
  );

  document.getElementById("journalList").innerHTML = `
    <h3>Journal-Auszug Eigentümerzahlungen</h3>
    ${rows
      .map(
        row => `
        <div class="journal-row">
          <strong>${row.month} 2026</strong>
          <div>
            ${row.owner}<br>
            <span class="mini-label">${row.type}</span>
          </div>
          <div>${CHF.format(row.amount)}</div>
          <div>
            <span class="tag">
              ${row.type.includes("Nach") ? "Nachzahlung" : "Akonto"}
            </span>
          </div>
        </div>
      `
      )
      .join("")}
  `;
}

function renderBudget() {
  const zielGuthabenGesamt = owners.length * config.zielGuthaben;
  const benoetigt = config.budgetSoll + zielGuthabenGesamt;
  const jahresPrognose = total("myAmount") * 12;

  const cards = [
    ["Gesamtbudget Soll", config.budgetSoll, 100],
    ["Zielguthaben", zielGuthabenGesamt, 100],
    ["Benötigte Einnahmen", benoetigt, 100],
    ["Mein Betrag Jahr", jahresPrognose, Math.min(100, (jahresPrognose / benoetigt) * 100)]
  ];

  document.getElementById("budgetGrid").innerHTML = cards
    .map(
      ([label, value, percent]) => `
      <div class="budget-card">
        <span class="mini-label">${label}</span><br>
        <strong>${CHF.format(value)}</strong>
        <div class="bar">
          <span style="width:${percent}%"></span>
        </div>
        <p>${Math.round(percent)}% Deckung / Fortschritt</p>
      </div>
    `
    )
    .join("");
}

function renderAll() {
  renderSummary();
  renderOwners();
  renderJournal();
  renderBudget();
}

document.querySelectorAll(".nav").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav, .view").forEach(element => {
      element.classList.remove("active");
    });

    button.classList.add("active");
    document.getElementById(button.dataset.view).classList.add("active");
  });
});

document.getElementById("saveOwners").addEventListener("click", () => {
  saveOwnersOnly();
  renderAll();
});

document.getElementById("resetDemo").addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  owners = structuredClone(defaultOwners);
  renderAll();
});

renderAll();