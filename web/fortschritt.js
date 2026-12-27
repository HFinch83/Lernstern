// Lernfortschritt im Elternbereich: Wie viel vom Inhalt der App hat jedes Kind schon gelöst?
// Grundlage ist das Buch der gelösten Aufgaben (BS.pd in bauwelt.js, gibt es seit v1.36). Es gilt für alle Geräte des Kindes.
(function(){
const FAST_LEER=80;   // ab so viel Prozent: Hinweis, dass bald neue Inhalte nötig sind
const MISCH=200;      // so viele Aufgaben je Mathe-Aufgabentyp werden zur Schätzung erzeugt
const auf=new Set();  // aufgeklappte Fächer, bleiben beim Neuzeichnen offen
const keysOf=list=>new Set(list.map(([q,a])=>bwKey({q,a})));
// Abrunden: 100 % steht nur da, wenn wirklich alles gelöst ist
const proz=(x,g)=>{const p=g?x/g*100:0;return p>0&&p<1?'unter 1 %':Math.floor(p)+' %'};

// Mathe wird immer neu erzeugt, eine feste Gesamtzahl gibt es nicht. Darum eine Probe je Aufgabentyp: Welcher Anteil der
// Aufgaben, die die App stellt, ist schon gelöst? Der Zufall ist hier fest, sonst springt die Zahl bei jedem Öffnen.
const proben={};
function probe(cl){
 if(proben[cl])return proben[cl];
 const echt=Math.random;let s=20261226;
 Math.random=()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296};
 try{return proben[cl]=M[cl].map(f=>Array.from({length:MISCH},()=>bwKey(f())))}finally{Math.random=echt}
}
// Je Fach {id,name,da,ges,p (Anteil 0 bis 1),th:[[Thema,Anteil,Text]]}; bei Mathe ist da = Zahl gelöster Aufgaben, ges fehlt
function stand(kid){
 const buch=bwDone(kid.name),cl=kid.cl,fest=new Set([...lekKeys(),...(window.Profi?Profi.werte().keys():[])]),faecher=[];
 const zahl=ks=>{let n=0;for(const k of ks)if(buch.has(k))n++;return n};
 for(const [id,name] of SUB[cl]){
  if(id==='m')continue;
  const ks=keysOf(pool(id)),da=zahl(ks);ks.forEach(k=>fest.add(k));
  const teil=(t,list)=>{const s=keysOf(list),d=zahl(s);return [t,d/s.size,`${d} von ${s.size}`]};
  faecher.push({id,name,da,ges:ks.size,p:da/ks.size,th:[teil('Grundfragen',Q[id]||[]),...Object.keys(T[id]).map(t=>teil(t,T[id][t]))].filter(x=>x[1]===x[1])});
 }
 const da=faecher.reduce((a,f)=>a+f.da,0),ges=faecher.reduce((a,f)=>a+f.ges,0);
 const typ=probe(cl).map(ks=>zahl(ks)/ks.length),mittel=a=>a.reduce((x,y)=>x+y,0)/a.length;
 let mathe=0;for(const k of buch)if(!fest.has(k))mathe++;
 faecher.unshift({id:'m',name:'Mathe',da:mathe,p:mittel(typ),th:Object.keys(MT[cl]).map(t=>[t,mittel(MT[cl][t].map(i=>typ[i])),''])});
 return {da,ges,faecher};
}
const balken=p=>h('div',{className:'lfb'},h('i',{style:`width:${Math.min(100,p*100)}%`,className:p*100>=FAST_LEER?'voll':''}));
const zeile=(name,wert)=>h('div',{className:'lfz'},h('span',{textContent:name}),h('b',{textContent:wert}));
const klein=t=>h('p',{className:'mut lfk',textContent:t});

function karte(kid){
 const s=stand(kid),box=h('div',{className:'lfc'});
 box.append(h('p',{className:'hi',style:'font-weight:700'},h('img',{className:'av-s',src:kid.img,alt:''}),h('span',{textContent:`${kid.name} · Klasse ${kid.cl}`})),
  h('div',{className:'lfg'},h('b',{textContent:proz(s.da,s.ges)}),h('span',{textContent:`${s.da} von ${s.ges} Fragen gelöst (ohne Mathe)`})),balken(s.da/s.ges));
 const voll=p=>p*100>=FAST_LEER;
 // Mathe insgesamt geht kaum aus, einzelne Mathe-Themen aber schon
 const leer=s.faecher.flatMap(f=>voll(f.p)?[f.name]:f.id==='m'?f.th.filter(x=>voll(x[1])).map(x=>`Mathe „${x[0]}“`):[]);
 if(leer.length)box.append(h('div',{className:'fb no',textContent:`🔔 Bald neue Inhalte nötig: ${leer.join(', ')}`}));
 for(const f of s.faecher){
  const m=f.id==='m',key=kid.name+f.id,d=h('details',{open:auf.has(key)});
  d.ontoggle=()=>{d.open?auf.add(key):auf.delete(key)};
  const rest=f.ges-f.da;
  d.append(h('summary',{},zeile(f.name,(m&&f.p>=.01?'etwa ':'')+proz(f.p,1)),balken(f.p),
   klein(m?`${f.da} Aufgabe${f.da===1?'':'n'} gelöst, neue werden immer erzeugt`:rest?`${f.da} von ${f.ges} gelöst, noch ${rest} neu`:`Alle ${f.ges} gelöst`)),
   ...f.th.map(([t,p,txt])=>h('div',{className:'lft'},zeile(t,(m&&p>=.01?'etwa ':'')+proz(p,1)+(txt?` · ${txt}`:'')),balken(p))));
  box.append(d);
 }
 return box;
}
window.lernParent=()=>[h('h2',{textContent:'📈 Lernfortschritt',style:'font-size:1.2rem;margin:22px 0 0'}),
 h('p',{className:'mut',textContent:`So viel vom Inhalt der App ist schon richtig gelöst. Ab ${FAST_LEER} % sind bald neue Inhalte nötig. Tippe auf ein Fach, dann siehst du die Themen.`}),
 ...KIDS.map(karte),
 klein('Gezählt wird seit Version 1.36. Was davor gelöst wurde, fehlt hier. Mathe-Aufgaben erzeugt die App immer neu. Dort zeigt die Zahl, wie viele der gestellten Aufgaben das Kind ungefähr schon kennt.')];

document.head.append(h('style',{textContent:`
.lfc{background:var(--card);border:2px solid var(--line);border-radius:18px;padding:14px;margin-top:12px}
.lfg{display:flex;align-items:baseline;flex-wrap:wrap;gap:4px 10px;margin-top:8px}.lfg b{font-size:2rem;line-height:1.2}
.lfb{height:10px;border-radius:5px;background:var(--line);overflow:hidden;margin:4px 0}
.lfb i{display:block;height:100%;border-radius:5px;background:var(--acc)}.lfb i.voll{background:var(--no)}
.lfz{display:flex;justify-content:space-between;gap:12px}.lfz b{text-align:right;flex:none}.lfk{font-size:.85rem;margin:0}
.lfc details{border-top:1px solid var(--line);margin-top:10px;padding-top:10px}.lfc summary{cursor:pointer;list-style:none}
.lfc summary::-webkit-details-marker{display:none}.lfc summary .lfz span:before{content:'▸ ';color:var(--mut)}.lfc details[open] summary .lfz span:before{content:'▾ '}
.lft{margin:10px 0 0 16px;font-size:.9rem}.lft .lfb{height:6px}.lft b{font-weight:400}`}));
})();
