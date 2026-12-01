const matches = [
 {id:1,sport:'Футбол',league:'АПЛ',time:'Сегодня, 21:00',home:'Арсенал',away:'Челси',logo1:'ARS',logo2:'CHE',odds:[2.15,3.40,3.10]},
 {id:2,sport:'Футбол',league:'Ла Лига',time:'Сегодня, 22:30',home:'Реал Мадрид',away:'Барселона',logo1:'RMA',logo2:'FCB',odds:[1.85,3.65,4.20]},
 {id:3,sport:'Баскетбол',league:'NBA',time:'Сегодня, 19:45',home:'Бостон',away:'Майами',logo1:'BOS',logo2:'MIA',odds:[1.55,2.45,0]},
 {id:4,sport:'Хоккей',league:'НХЛ',time:'Сегодня, 20:15',home:'Нью-Йорк Р',away:'Бостон',logo1:'NYR',logo2:'BOS',odds:[1.72,3.20,2.90]},
 {id:5,sport:'Теннис',league:'Australian Open',time:'Завтра, 10:00',home:'Синнер',away:'Алькарас',logo1:'SIN',logo2:'ALC',odds:[1.65,0,2.10]},
 {id:6,sport:'Футбол',league:'Серия А',time:'Завтра, 18:00',home:'Милан',away:'Интер',logo1:'MIL',logo2:'INT',odds:[2.30,3.15,2.75]}
];
let balance=10000;let selections=[];
const grid=document.getElementById('matchGrid');
function renderMatches(filter='Все'){
 const list=filter==='Все'?matches:matches.filter(m=>m.sport===filter);
 grid.innerHTML=list.map(m=>`<article class="match-card"><div class="match-top"><span>${m.league}</span><span class="match-time">● ${m.time}</span></div><div class="teams"><div class="team"><div class="team-logo">${m.logo1}</div>${m.home}</div><div class="score">VS</div><div class="team"><div class="team-logo">${m.logo2}</div>${m.away}</div></div><div class="odds">${m.sport==='Теннис'||m.sport==='Баскетбол'?`<button class="odd" data-id="${m.id}" data-name="${m.home}" data-odd="${m.odds[0]}"><span>П1</span><strong>${m.odds[0].toFixed(2)}</strong></button><button class="odd" disabled style="visibility:hidden"></button><button class="odd" data-id="${m.id}" data-name="${m.away}" data-odd="${m.odds[2]}"><span>П2</span><strong>${m.odds[2].toFixed(2)}</strong></button>`:`<button class="odd" data-id="${m.id}" data-name="${m.home}" data-odd="${m.odds[0]}"><span>П1</span><strong>${m.odds[0].toFixed(2)}</strong></button><button class="odd" data-id="${m.id}" data-name="Ничья" data-odd="${m.odds[1]}"><span>X</span><strong>${m.odds[1].toFixed(2)}</strong></button><button class="odd" data-id="${m.id}" data-name="${m.away}" data-odd="${m.odds[2]}"><span>П2</span><strong>${m.odds[2].toFixed(2)}</strong></button>`}</div></article>`).join('');
}
function renderSelections(){
 const container=document.getElementById('selections');
 document.getElementById('count').textContent=selections.length;
 document.getElementById('placeBet').disabled=!selections.length;
 if(!selections.length){container.className='empty';container.innerHTML='<div class="empty-icon">＋</div><p>Выберите исход из матча</p>';}else{container.className='';container.innerHTML=selections.map((s,i)=>{const m=matches.find(x=>x.id===s.id);return `<div class="selection"><div class="selection-top"><span>${m.home} — ${m.away}</span><button class="selection-close" data-index="${i}">×</button></div><b>${s.name}<strong>${s.odd.toFixed(2)}</strong></b></div>`}).join('');}
 updatePayout();
}
function updatePayout(){const stake=Number(document.getElementById('stake').value)||0;const odds=selections.reduce((a,s)=>a*s.odd,1);document.getElementById('payout').textContent=(stake*odds).toLocaleString('ru-RU')+' $';}
function toast(text){const el=document.getElementById('toast');el.textContent=text;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2200)}
renderMatches();
grid.addEventListener('click',e=>{const btn=e.target.closest('.odd');if(!btn||btn.disabled)return;const id=Number(btn.dataset.id);const name=btn.dataset.name;const odd=Number(btn.dataset.odd);const existing=selections.findIndex(s=>s.id===id);if(existing>=0)selections.splice(existing,1);selections.push({id,name,odd});document.querySelectorAll('.odd').forEach(b=>b.classList.remove('selected'));btn.classList.add('selected');renderSelections();});
document.querySelectorAll('.sport').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.sport').forEach(b=>b.classList.remove('active'));btn.classList.add('active');renderMatches(btn.dataset.sport)}));
document.getElementById('selections').addEventListener('click',e=>{if(e.target.classList.contains('selection-close')){selections.splice(Number(e.target.dataset.index),1);renderSelections();}});
document.getElementById('clear').addEventListener('click',()=>{selections=[];document.querySelectorAll('.odd').forEach(b=>b.classList.remove('selected'));renderSelections();});
document.getElementById('stake').addEventListener('input',updatePayout);
document.querySelectorAll('.stake-presets button').forEach(b=>b.addEventListener('click',()=>{document.getElementById('stake').value=b.dataset.amount;updatePayout();}));
document.getElementById('placeBet').addEventListener('click',()=>{const stake=Number(document.getElementById('stake').value)||0;if(stake<1)return toast('Введите сумму ставки');if(stake>balance)return toast('Недостаточно виртуального баланса');balance-=stake;document.getElementById('balance').textContent=balance.toLocaleString('ru-RU')+' $';selections=[];document.querySelectorAll('.odd').forEach(b=>b.classList.remove('selected'));renderSelections();toast('Ставка принята в демо-режиме');});
document.getElementById('refresh').addEventListener('click',()=>toast('Коэффициенты обновлены'));
