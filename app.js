const owners=[
 {name:'Bianchi',saldo:-1155.69,app:540,my:540},
 {name:'Nickel',saldo:-308.67,app:500,my:500},
 {name:'Balsano',saldo:-806.99,app:540,my:550},
 {name:'Rhein',saldo:283.35,app:350,my:350},
 {name:'Jermann',saldo:664.42,app:250,my:300}
];
const journal=[['Mai','Balsano Nachzahlung','806.99','Nachzahlung'],['Mai','Nickel Akonto','600.00','Eigentümerzahlung'],['April','Gebäudeversicherung','903.75','Versicherung'],['März','Verwaltung Alexander Nickel','2000.00','Verwaltung']];
const budget=[['Hausverwaltung',3000,3000],['Hauswart',3000,3000],['Versicherung',1100,903.75],['Wasser',3300,0],['Warmwasser + Heizung',5500,0],['Liegenschaftsunterhalt',1000,972.90],['Bankspesen',150,37.50]];

document.querySelectorAll('.nav').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.nav').forEach(b=>b.classList.remove('active'));btn.classList.add('active');document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));document.getElementById(btn.dataset.view).classList.add('active');document.getElementById('page-title').textContent=btn.textContent.replace(/^[^ ]+ /,'')}));

document.getElementById('journal-list').innerHTML=journal.map(j=>`<div class="entry"><div><strong>${j[1]}</strong><br><span>${j[0]} · ${j[3]}</span></div><strong>CHF ${j[2]}</strong></div>`).join('');
document.getElementById('owner-list').innerHTML=owners.map((o,i)=>`<article class="owner-card"><h3>${o.name}</h3><p>Startsaldo: <strong>${o.saldo>=0?'+':'-'} CHF ${Math.abs(o.saldo).toFixed(2)}</strong></p><p>🤖 App-Vorschlag: CHF ${o.app}</p><label>✏️ Mein Betrag<br><input data-owner="${i}" value="${o.my}"></label><p class="ok">✓ Mein Betrag ist maßgebend</p></article>`).join('');
document.getElementById('budget-list').innerHTML=`<div class="budget-row"><strong>Kategorie</strong><strong>Soll</strong><strong>Ist</strong><strong>Rest</strong></div>`+budget.map(b=>`<div class="budget-row"><span>${b[0]}</span><span>CHF ${b[1]}</span><span>CHF ${b[2]}</span><span>CHF ${(b[1]-b[2]).toFixed(2)}</span></div>`).join('');
