const CHF = new Intl.NumberFormat('de-CH',{style:'currency',currency:'CHF'});
const STORAGE_KEY = 'stweg_master_v04_owners';
const config = { budgetSoll: 20150, zielGuthaben: 300, stichtag: '30.06.2026' };
const defaultOwners = [
  { id:'bianchi', name:'Renato Bianchi', unit:'Wohnung Bianchi', startSaldo:-1155.69, paidToDate: 1855.69, appSuggestion:540, myAmount:540, risk:'Aufholbedarf Vorjahr', payments:[['Jan','170.00','Akonto'],['Mrz','170.00','Akonto'],['Apr','1155.69','Nachzahlung 2025'],['Mai','280.00','Akonto'],['Jun','280.00','erwartet']]},
  { id:'nickel', name:'Alexander Nickel', unit:'Wohnung Nickel', startSaldo:-308.67, paidToDate: 3400.00, appSuggestion:500, myAmount:500, risk:'Nachforderung fast abgegolten', payments:[['Jan','500.00','Akonto'],['Feb','500.00','Akonto'],['Mrz','600.00','Akonto'],['Apr','600.00','Akonto'],['Mai','600.00','Akonto'],['Jun','600.00','erwartet']]},
  { id:'balsano', name:'Angelo Balsano', unit:'Wohnung Balsano', startSaldo:-806.99, paidToDate: 3056.99, appSuggestion:650, myAmount:650, risk:'hohe Heizkosten, Reserve sinnvoll', payments:[['Jan','450.00','Akonto'],['Feb','450.00','Akonto'],['Mrz','450.00','Akonto'],['Apr','806.99','Nachzahlung 2025'],['Mai','450.00','Akonto'],['Jun','450.00','erwartet']]},
  { id:'rhein', name:'Thomas Rhein', unit:'Wohnung Rhein', startSaldo:283.35, paidToDate: 2400.00, appSuggestion:350, myAmount:350, risk:'Guthaben, tieferes Heizrisiko', payments:[['Jan','400.00','Akonto'],['Feb','400.00','Akonto'],['Mrz','400.00','Akonto'],['Apr','400.00','Akonto'],['Mai','400.00','Akonto'],['Jun','400.00','erwartet']]},
  { id:'jermann', name:'Hans-Peter Jermann', unit:'Wohnung Jermann', startSaldo:664.42, paidToDate: 3000.00, appSuggestion:250, myAmount:300, risk:'Guthaben wird angerechnet', payments:[['Jan','500.00','Akonto'],['Feb','500.00','Akonto'],['Mrz','500.00','Akonto'],['Apr','500.00','Akonto'],['Mai','500.00','Akonto'],['Jun','500.00','erwartet']]}
];
function loadOwners(){ try{ return JSON.parse(localStorage.getItem(STORAGE_KEY)) || defaultOwners; } catch { return defaultOwners; }}
function saveOwners(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(owners)); renderAll(); }
let owners = loadOwners();
function signed(n){ return `${n>=0?'+':'-'} ${CHF.format(Math.abs(n))}`; }
function total(key){ return owners.reduce((s,o)=>s+(Number(o[key])||0),0); }
function renderSummary(){
 const budgetNeed = config.budgetSoll + owners.length * config.zielGuthaben;
 const yearlyAkonto = total('myAmount') * 12;
 const cards = [
  ['Budget Soll', CHF.format(config.budgetSoll), 'status-green'],
  ['Zielguthaben gesamt', CHF.format(owners.length*config.zielGuthaben), 'status-green'],
  ['Mein Betrag / Monat', CHF.format(total('myAmount')), 'status-green'],
  ['Jahresprognose Akonto', CHF.format(yearlyAkonto), yearlyAkonto>=budgetNeed?'status-green':'status-red']
 ];
 document.getElementById('summaryCards').innerHTML = cards.map(c=>`<div class="card"><div class="label">${c[0]}</div><div class="value ${c[2]}">${c[1]}</div></div>`).join('');
}
function renderOwners(){
 document.getElementById('ownersGrid').innerHTML = owners.map(o=>`
  <article class="owner-card">
   <div class="owner-head"><div><h3>${o.name}</h3><p>${o.unit}</p></div><div class="saldo ${o.startSaldo>=0?'plus':'minus'}">${signed(o.startSaldo)}</div></div>
   <div class="owner-metrics">
    <div class="metric"><span class="mini-label">Startsaldo 2025</span><strong class="${o.startSaldo>=0?'status-green':'status-red'}">${signed(o.startSaldo)}</strong></div>
    <div class="metric"><span class="mini-label">Bezahlt bis ${config.stichtag}</span><strong>${CHF.format(o.paidToDate)}</strong></div>
    <div class="metric"><span class="mini-label">App-Vorschlag</span><strong>${CHF.format(o.appSuggestion)}</strong></div>
    <div class="metric"><span class="mini-label">Profil</span><strong style="font-size:14px">${o.risk}</strong></div>
   </div>
   <label class="mini-label" for="amount-${o.id}">Mein Betrag – maßgebend</label>
   <input class="amount-input" id="amount-${o.id}" type="number" step="10" value="${o.myAmount}" data-owner="${o.id}" />
   <div class="active-badge">✓ Aktiv in allen Berechnungen</div>
  </article>`).join('');
 document.querySelectorAll('.amount-input').forEach(input=>input.addEventListener('input', e=>{ const owner=owners.find(o=>o.id===e.target.dataset.owner); owner.myAmount = Number(e.target.value)||0; saveOwners(); }));
}
function renderJournal(){
 const rows = owners.flatMap(o => o.payments.map(p=>({owner:o.name, month:p[0], amount:Number(p[1]), type:p[2]})));
 document.getElementById('journalList').innerHTML = `<h3>Journal-Auszug Eigentümerzahlungen</h3>${rows.map(r=>`<div class="journal-row"><strong>${r.month} 2026</strong><div>${r.owner}<br><span class="mini-label">${r.type}</span></div><div>${CHF.format(r.amount)}</div><div><span class="tag">${r.type.includes('Nach')?'Nachzahlung':'Akonto'}</span></div></div>`).join('')}`;
}
function renderBudget(){
 const cards = [
  ['Gesamtbudget Soll', config.budgetSoll, 52],
  ['Zielguthaben', owners.length*config.zielGuthaben, 100],
  ['Benötigte Einnahmen', config.budgetSoll + owners.length*config.zielGuthaben, 61],
  ['Mein Betrag Jahr', total('myAmount')*12, Math.min(100,(total('myAmount')*12)/(config.budgetSoll+owners.length*config.zielGuthaben)*100)]
 ];
 document.getElementById('budgetGrid').innerHTML = cards.map(c=>`<div class="budget-card"><span class="mini-label">${c[0]}</span><br><strong>${CHF.format(c[1])}</strong><div class="bar"><span style="width:${c[2]}%"></span></div><p>${Math.round(c[2])}% Deckung / Fortschritt</p></div>`).join('');
}
function renderAll(){ renderSummary(); renderOwners(); renderJournal(); renderBudget(); }
document.querySelectorAll('.nav').forEach(btn=>btn.addEventListener('click',()=>{ document.querySelectorAll('.nav,.view').forEach(el=>el.classList.remove('active')); btn.classList.add('active'); document.getElementById(btn.dataset.view).classList.add('active'); }));
document.getElementById('saveOwners').addEventListener('click', saveOwners);
document.getElementById('resetDemo').addEventListener('click', ()=>{ localStorage.removeItem(STORAGE_KEY); owners = loadOwners(); renderAll(); });
renderAll();
