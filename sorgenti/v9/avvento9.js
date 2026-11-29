/* ================= v9: «🎄 Calendario dell'Avvento» nel telefono (1-24 dicembre, data vera) ================= */
// ogni giorno di dicembre si apre una casella con un regalino; le caselle dei giorni passati si possono aprire dopo
const AVV9=[['🍪','Biscotti di Natale',20],['🧦','Calze colorate',25],['🍫','Cioccolata calda',20],['⛄','Pupazzo di neve',30],['🎨','Pennarelli nuovi',25],['🍊','Mandarini profumati',20],
 ['🧣','Sciarpa calda',35],['⭐','Stella cometa',40],['🕯️','Candela profumata',25],['📚','Libro di fiabe',35],['🧸','Orsetto di peluche',40],['🎈','Palloncini',20],
 ['🍬','Caramelle',20],['🎶','Canzone di Natale',30],['🧤','Guanti di lana',35],['🛷','Slittino',50],['🎀','Fiocco rosso',25],['🦌','Renna di legno',45],
 ['🍭','Lecca-lecca gigante',30],['🪀','Yo-yo',35],['❄️','Fiocco di neve magico',40],['🔔','Campanellino',30],['🌟','Puntale per l\'albero',50],['🎁','Il grande regalo di Natale',250]];
function avvDay(){const d=new Date();return d.getMonth()===11?d.getDate():0}
function avvData(){if(!S)return null;const y=new Date().getFullYear();if(!S.avv9||S.avv9.y!==y)S.avv9={y,d:[]};return S.avv9}
function avvOpen(n){const a=avvData(),t=avvDay();if(!a||n<1||n>24||n>t||a.d.includes(n))return;const g=AVV9[n-1];a.d.push(n);money(g[2]);add('fel',n===24?15:4);save();updateHud();
 if(typeof gtaPassed==='function')gtaPassed(`${n} DICEMBRE ${g[0]}`,`${g[1]}! +${g[2]} €`);else toast(`${g[0]} ${n} dicembre: ${g[1]}! +${g[2]} €`)}
PHX9.avv9={t:'🎄 Avvento',h:()=>{const a=avvData()||{d:[]},t=avvDay(),now=new Date();
 if(!t){const m=now.getMonth(),dd=new Date(now.getFullYear(),11,1)-new Date(now.getFullYear(),m,now.getDate()),gg=Math.round(dd/864e5);
  return `<div class="scr" style="text-align:center"><div style="font-size:60px">🎄</div><p style="font-weight:800;font-size:16px;margin:6px 0">Il Calendario dell'Avvento</p><p style="color:var(--soft)">${gg>0?`Si apre il 1° dicembre: mancano ${gg} giorni!`:'Si apre il 1° dicembre.'}<br>Ogni giorno troverai una casella con un regalino.</p></div>`}
 const L=[];for(let n=1;n<=24;n++){const op=a.d.includes(n),ok=n<=t;L.push(`<button type="button" data-av="${n}" ${!ok||op?'disabled':''} style="aspect-ratio:1;border:0;border-radius:12px;font:800 15px var(--f-body);cursor:${ok&&!op?'pointer':'default'};background:${op?'rgba(63,217,138,.18)':ok?(n===t?'#e5484d':'#c8373f'):'rgba(127,127,127,.18)'};color:${op?'inherit':ok?'#fff':'var(--soft)'};${ok&&!op?'box-shadow:0 0 0 2px #ffd23f inset;':''}">${op?`<span style="font-size:24px">${AVV9[n-1][0]}</span>`:(ok?'🎁<br>':'🔒<br>')+n}</button>`)}
 const da=Math.min(t,24)-a.d.filter(n=>n<=t).length;
 return `<div class="scr"><p style="margin:0 0 10px;color:var(--soft)">${t>24?'🎅 Buon Natale! Hai aperto '+a.d.length+' caselle su 24.':da>0?'Hai '+da+' '+(da===1?'casella':'caselle')+' da aprire: tocca una casella rossa per il tuo regalino!':'Hai aperto la casella di oggi. Torna domani! ⭐'}</p>
 <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:7px">${L.join('')}</div></div>`},
 on(e){e.querySelectorAll('[data-av]').forEach(b=>b.onclick=()=>{avvOpen(+b.dataset.av);phRender()})}};
{const _a=phApps;phApps=function(){const L=_a.apply(this,arguments),i=L.findIndex(x=>x[0]==='set');L.splice(i<0?L.length:i,0,['avv9','🎄','Avvento']);return L}}
// a dicembre, quando entri nel gioco, ti ricorda la casella di oggi
{const _g=startGame;startGame=function(){const r=_g.apply(this,arguments);try{setTimeout(()=>{const t=avvDay(),a=avvData();if(t&&t<=24&&a&&!a.d.includes(t)&&!$('nasc9'))toast(`🎄 C'è una casella nuova nel Calendario dell'Avvento! Apri il telefono 📱`)},9000)}catch(e){}return r}}
