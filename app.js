const owners = [
  { name:'Bianchi', start:-1155.69, paid:1835.69, app:540, mine:550, risk:'Aufholbedarf', status:'red' },
  { name:'Nickel', start:-308.67, paid:3400, app:430, mine:500, risk:'Nachforderung bald erledigt', status:'orange' },
  { name:'Balsano', start:-806.99, paid:2606.99, app:540, mine:550, risk:'Hohe Heizkosten', status:'red' },
  { name:'Rhein', start:283.35, paid:2100, app:350, mine:350, risk:'niedriges Heizrisiko', status:'green' },
  { name:'Jermann', start:664.42, paid:3000, app:250, mine:300, risk:'Guthaben vorhanden', status:'green' }
];

const journal = [
  { date:'05.01.2026', title:'Nickel Akonto', cat:'Eigentümerzahlung', amount:500, type:'plus' },
  { date:'10.03.2026', title:'Balsano Nachzahlung', cat:'Nachzahlung Vorjahr', amount:806.99, type:'plus' },
  { date:'12.04.2026', title:'Bianchi Nachzahlung', cat:'Nachzahlung Vorjahr', amount:1155.69, type:'plus' },
  { date:'18.04.2026', title:'Gebäudeversicherung', cat:'Versicherung', amount:903.75, type:'minus' },
  { date:'28.05.2026', title:'Jermann Akonto', cat:'Eigentümerzahlung', amount:500, type:'plus' }
];

const budget = [
  { name:'Heizung + Warmwasser', soll:5500, ist:3420 },
  { name:'Verwaltung', soll:3000, ist:3000 },
  { name:'Hauswart', soll:3000, ist:3000 },
  { name:'Versicherung', soll:1100, ist:903.75 },
  { name:'Wasser', soll:3300, ist:0 },
  { name:'Liegenschaftsunterhalt', soll:1000, ist:972.90 },
  { name:'Umgebungsunterhalt', soll:500, ist:150 },
  { name:'Bankspesen', soll:150, ist:48 }
];

const checks = ['Journal geprüft','Bankkonto geprüft','Eigentümerkonten geprüft','Budget geprüft','Heizkostenabrechnung geprüft','Warmwasser geprüft','Wasser geprüft','Erneuerungsfonds geprüft','Belege vollständig','Jahresabschluss geprüft'];

function formatCHF(n){return `CHF ${Number(n).toLocaleString('de-CH',{minimumFractionDigits: n%1?2:0, maximumFractionDigits:2})}`}

function renderDashboardOwners(){
  const el=document.getElementById('dashboardOwners');
  el.innerHTML=owners.map(o=>`<div class="owner-line"><div><strong>${o.name}</strong><br><small>${o.risk}</small></div><span>${formatCHF(o.mine)}</span><span class="badge ${o.status}">${o.status==='green'?'OK':o.status==='orange'?'Prüfen':'Erhöht'}</span></div>`).join('');
}
function renderJournal(){
 const el=document.getElementById('journalList');
 el.innerHTML=journal.map(j=>`<article class="timeline-item"><strong>${j.date}</strong><div><h4>${j.title}</h4><p>${j.cat} · Journal = Wahrheit</p></div><strong class="amount ${j.type}">${j.type==='plus'?'+':'-'} ${formatCHF(j.amount)}</strong></article>`).join('');
}
function renderOwners(){
 const el=document.getElementById('ownersGrid');
 el.innerHTML=owners.map((o,i)=>`<article class="owner-card"><h4>${o.name}</h4><div class="owner-meta"><div class="mini"><span>Startsaldo</span><strong>${formatCHF(o.start)}</strong></div><div class="mini"><span>Bezahlt</span><strong>${formatCHF(o.paid)}</strong></div><div class="mini"><span>App</span><strong>${formatCHF(o.app)}</strong></div></div><p class="badge ${o.status}">${o.risk}</p><div class="amount-input"><label>Mein Betrag</label><input type="number" data-owner="${i}" value="${o.mine}"><span class="valid">✓ maßgebend</span></div></article>`).join('');
 document.querySelectorAll('[data-owner]').forEach(input=>input.addEventListener('input',e=>{owners[e.target.dataset.owner].mine=Number(e.target.value||0);renderDashboardOwners();}));
}
function renderBudget(){
 const el=document.getElementById('budgetList');
 el.innerHTML=budget.map(b=>{const p=Math.min(100,Math.round((b.ist/b.soll)*100));return `<article class="budget-row"><div class="budget-top"><strong>${b.name}</strong><span>${formatCHF(b.ist)} / ${formatCHF(b.soll)}</span></div><div class="bar"><span style="width:${p}%"></span></div></article>`}).join('');
}
function renderChecks(){
 document.getElementById('revisionChecks').innerHTML=checks.map(c=>`<label><input type="checkbox"> ${c}</label>`).join('');
}

document.querySelectorAll('.nav,[data-page-link]').forEach(btn=>btn.addEventListener('click',()=>{const page=btn.dataset.page||btn.dataset.pageLink;document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));document.getElementById(page).classList.add('active');document.querySelectorAll('.nav').forEach(n=>n.classList.toggle('active',n.dataset.page===page));document.getElementById('pageTitle').textContent=page==='owners'?'Eigentümer':page.charAt(0).toUpperCase()+page.slice(1);}));

document.getElementById('addJournal').addEventListener('click',()=>{journal.unshift({date:'08.06.2026',title:'Neue Demo-Buchung',cat:'Manuell erfasst',amount:250,type:'plus'});renderJournal();});
document.getElementById('resetOwnerAmounts').addEventListener('click',()=>{owners.forEach(o=>o.mine=o.app);renderOwners();renderDashboardOwners();});

renderDashboardOwners();renderJournal();renderOwners();renderBudget();renderChecks();
