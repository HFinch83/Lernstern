// Motivation: Tagesserie, Tagesziel, Level, Abzeichen und die Lernmaus.
// Tagesziel, Serie, Level und Abzeichen liegen in D (app.js) und werden abgeglichen; der Rest pro Gerät (lernstern-motiv).
(function(){
const st=document.createElement('style');
st.textContent=`.mbar{height:12px;background:var(--line);border-radius:7px;overflow:hidden;margin:6px 0 2px}.mbar i{display:block;height:100%;background:var(--acc);border-radius:7px;transition:width .4s}
.mbar.ok i{background:var(--ok)}.kidm{display:block;font-size:.85rem;font-weight:400;color:var(--mut);margin-top:6px}
.mcardx{background:var(--card);border:2px solid var(--line);border-radius:14px;padding:12px;margin-top:12px}
.mrow{display:flex;justify-content:space-between;align-items:center;gap:8px;font-weight:700}
.mouse{display:flex;align-items:flex-end;gap:8px;margin-top:10px}.mouse svg{width:58px;height:58px;flex:none}
.bub{background:var(--bg);border:2px solid var(--line);border-radius:14px 14px 14px 4px;padding:8px 12px;font-weight:700;animation:mPop .35s}
@keyframes mPop{0%{transform:scale(.6);opacity:0}100%{transform:scale(1);opacity:1}}
.bgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}.bdg{background:var(--card);border:2px solid var(--line);border-radius:14px;padding:10px;text-align:center}
.bdg b{display:block;font-size:2rem;line-height:1.2}.bdg.lock{opacity:.45;filter:grayscale(1)}.bdg small{display:block;color:var(--mut);font-size:.8rem}.bdg .rw{color:var(--star);font-size:.8rem;margin-top:4px}
.bmini{display:flex;flex-wrap:wrap;gap:4px;font-size:1.4rem;margin-top:6px}
@media (prefers-reduced-motion:reduce){.bub{animation:none}}`;
document.head.append(st);

const MK='lernstern-motiv';
let M={};try{M=JSON.parse(localStorage.getItem(MK))||{}}catch(e){}
M.day=M.day||{};M.run=M.run||{};M.perf=M.perf||{};
if(M.goal===undefined)M.goal=10;if(M.mouse===undefined)M.mouse=true;
const save=()=>{try{localStorage.setItem(MK,JSON.stringify(M))}catch(e){}};
const ds=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today=()=>ds(new Date());
const dayOf=(n,d)=>((M.day[n]=M.day[n]||{})[d]=M.day[n][d]||{n:0,r:0,g:0});
const todayRec=n=>(M.day[n]||{})[today()]||{n:0,r:0,g:0};
// Serie: Tage in Folge mit geschafftem Tagesziel (heute zählt mit, sobald geschafft)
function streak(n){
 const d=new Date();let c=0;
 if(!achieved(n,ds(d)))d.setDate(d.getDate()-1);
 while(achieved(n,ds(d))){c++;d.setDate(d.getDate()-1)}
 return c;
}
// Level aus den Sternen seit dem letzten Level-Reset. D.lb[Fach] = alle bis dahin verdienten Sterne (wächst nur, wie D.b beim Sterne-Reset).
// Es zählt der spätere von beiden Resets, deshalb sinkt das Level mit, wenn Sterne zurückgesetzt werden. Level n braucht 5·(n−1)·(n+2) Sterne.
const need=l=>5*(l-1)*(l+2);
const keysOf=n=>{const k=KIDS.find(k=>k.name===n);return k?SUB[k.cl].map(([id])=>k.cl+id):[]};
const lvStars=n=>keysOf(n).reduce((t,k)=>t+Math.max(0,earnedTotal(k)-Math.max(D.b[k]||0,(D.lb||{})[k]||0)),0);
function level(n){const p=lvStars(n);let l=1;while(need(l+1)<=p)l++;return {l,p,from:need(l),to:need(l+1)}}
// Level eines Kindes (null = beide) auf 1 setzen; Sterne, Figurenteile, Blöcke und Abzeichen bleiben
window.motLevelReset=function(n){for(const k of n?[n]:KIDS.map(k=>k.name))for(const key of keysOf(k))grow('lb',key,earnedTotal(key));saveD()};
const kidCl=n=>(KIDS.find(k=>k.name===n)||{}).cl;

// Abzeichen: [id, Symbol, Name, wofür, Belohnung für die Bausteinfigur, Prüfung]
const BADGES=[
 ['start','🌱','Erste Schritte','Die erste Runde geschafft','',n=>answered(n)>=10],
 ['streak3','🔥','Feuerstarter','3 Tage in Folge das Tagesziel','Feuerhaare',n=>best(n)>=3],
 ['streak7','🔥','Wochen-Held','7 Tage in Folge das Tagesziel','Medaille',n=>best(n)>=7],
 ['streak14','🔥','Dauerbrenner','14 Tage in Folge das Tagesziel','Goldumhang',n=>best(n)>=14],
 ['perfect','🎯','Volltreffer','10 von 10 in einer Runde','Sternbrille',n=>(M.perf[n]||0)>=1],
 ['inarow','⚡','Blitzmerker','20 richtig hintereinander','Blitz-Schuhe',n=>(M.run[n]||{}).best>=20],
 ['goal5','✅','Zielstrebig','An 5 Tagen das Tagesziel','',n=>goalDays(n)>=5],
 ['explorer','🧭','Entdecker','In jedem Fach mindestens 1 Stern','Landkarte',n=>{const c=kidCl(n);return !!c&&SUB[c].every(([id])=>(stars[c+id]||0)>0)}],
 ['fleiss','📚','Fleißig','200 Fragen beantwortet','Doktorhut',n=>answered(n)>=200],
 ['master','🏅','Fach-Meister','50 Sterne in einem Fach','',n=>{const c=kidCl(n);return !!c&&SUB[c].some(([id])=>(stars[c+id]||0)>=50)}],
 ['level5','⭐','Level 5','Level 5 erreicht','',n=>level(n).l>=5],
 ['level10','🌟','Level 10','Level 10 erreicht','Sternenumhang',n=>level(n).l>=10]];
// D.bd[kind_abzeichen] = Tag, an dem es verdient wurde. Ein Abzeichen geht nie verloren und gilt auf allen Geräten.
const bid=(n,id)=>n.toLowerCase()+'_'+id;
const hasBadge=(n,id)=>!!(D.bd||{})[bid(n,id)];
window.hasBadge=hasBadge;window.badgeName=id=>{const b=BADGES.find(b=>b[0]===id);return b?b[1]+' '+b[2]:id};
// prüft und merkt neue Abzeichen; gibt die neuen zurück
function checkBadges(n){noteBest(n);const nw=BADGES.filter(b=>!hasBadge(n,b[0])&&b[5](n));for(const b of nw)grow('bd',bid(n,b[0]),dIdx(today()));if(nw.length)saveD();return nw}

// Tage (als Nummer, siehe dIdx) mit geschafftem Tagesziel: synchronisierte Tage und ältere, nur auf diesem Gerät gemerkte
function goalIdx(n){
 const p=n.toLowerCase()+'_',out=new Set(),gs=D.gs||{},gu=D.gu||{};
 for(const d in (M.day[n]||{}))if(M.day[n][d].g&&d!==today()&&!((p+dIdx(d)) in gs))out.add(dIdx(d));
 for(const k in gs)if(k.indexOf(p)===0&&gs[k]>(gu[k]||0))out.add(+k.slice(p.length));
 return out;
}
const goalDays=n=>goalIdx(n).size;
// Längste Serie. D.bs[kind] merkt nur Serien bis gestern: vergangene Tage ändern sich nicht mehr, heute kann noch zurückgesetzt werden.
function noteBest(n){
 const T=dIdx(today()),G=[...goalIdx(n)].filter(i=>i<T).sort((a,b)=>a-b);let c=0,b=0,prev=null;
 for(const i of G){c=i-1===prev?c+1:1;prev=i;b=Math.max(b,c)}
 const k=n.toLowerCase();if(b>((D.bs||{})[k]||0)){grow('bs',k,b);saveD()}
}
const best=n=>Math.max((D.bs||{})[n.toLowerCase()]||0,streak(n));
// Beantwortete Fragen: D.aq[gerät][kind] zählt nur hoch, D.aqb[kind] = Abzug durch Zurücksetzen
const answered=n=>{const k=n.toLowerCase();let t=0;for(const dv in (D.aq||{}))t+=D.aq[dv][k]||0;return Math.max(0,t-((D.aqb||{})[k]||0))};

// Wert in einem Sync-Abschnitt nur erhöhen (passt zum Max-Merge)
function grow(sec,k,v){D[sec]=D[sec]||{};D[sec][k]=Math.max(D[sec][k]||0,v)}

// ---- Synchronisierte Tageszählung (D.mq, D.mqb) und Tagesziel (D.mg) ----
// mq[gerät][kind+fach+_Tag] = Antworten dieses Geräts; mqb = Abzug durch Zurücksetzen (wächst nur).
// Heute = Summe aller Geräte minus Abzug. mg[gerät]["g"+Ziel] = Zeit der letzten Änderung (10-Minuten-Schritte).
const MEP=Date.UTC(2020,0,1);
const dIdx=d=>Math.floor((Date.parse(d+'T00:00:00Z')-MEP)/86400000);
const qid=(n,key,d)=>n.toLowerCase()+key+'_'+dIdx(d);
const qsum=id=>{let t=0;for(const v in (D.mq||{}))t+=((D.mq[v])||{})[id]||0;return t};
const qCount=(n,key)=>{const id=qid(n,key,today());return Math.max(0,qsum(id)-((D.mqb||{})[id]||0))};
const todayN=n=>keysOf(n).reduce((a,k)=>a+qCount(n,k),0);
function goalNow(){let best=null;for(const dv in (D.mg||{}))for(const k in D.mg[dv]){if(k[0]!=='g')continue;const v=+k.slice(1),t=D.mg[dv][k];if(!best||t>best.t||(t===best.t&&v>best.v))best={v,t}}return best}
function motGoal(){const b=goalNow();return b?b.v:(M.goal||10)}
const motDone=n=>todayN(n)>=motGoal();
// Die neue Wahl muss jünger sein als die letzte, auch innerhalb derselben 10 Minuten. Sonst gewinnt das größere Ziel
function setGoal(v){const b=goalNow(),t=Math.max(Math.floor((Date.now()-MEP)/600000),b&&b.v!==v?b.t+1:0);D.mg=D.mg||{};D.mg[dev]=D.mg[dev]||{};D.mg[dev]['g'+v]=Math.max(t,D.mg[dev]['g'+v]||0);M.goal=v;saveD();save()}
// alte Tage aus dem Zähler entfernen (Sync-Server behält ohnehin nur die letzten Tage)
function pruneMq(){const cut=dIdx(today())-2,cut60=dIdx(today())-60;for(const dv in (D.mq||{}))for(const k in D.mq[dv])if(+k.split('_').pop()<cut)delete D.mq[dv][k];for(const k in (D.mqb||{}))if(+k.split('_').pop()<cut)delete D.mqb[k];for(const sec of ['gs','gu'])for(const k in (D[sec]||{}))if(+k.split('_').pop()<cut60)delete D[sec][k]}
// Tagesziel erreicht (Serie): gs = Zeit der letzten Erreichung, gu = Zeit der letzten Rücknahme durch Zurücksetzen. Erreicht = gs > gu.
const gid=(n,d)=>n.toLowerCase()+'_'+dIdx(d);
const stampNow=()=>Math.floor((Date.now()-MEP)/600000);
function achieved(n,d){const id=gid(n,d);return ((D.gs||{})[id]||0)>((D.gu||{})[id]||0)}
function markDone(n){if(!motDone(n))return;const id=gid(n,today());D.gs=D.gs||{};D.gs[id]=Math.max(D.gs[id]||0,stampNow())}
function unmarkDone(n){const id=gid(n,today());if(achieved(n,today())&&todayN(n)<motGoal()){D.gu=D.gu||{};D.gu[id]=Math.max(D.gu[id]||0,stampNow())}}
// ---- Pause (Krankheit, Urlaub): D.pa[kind] = zuletzt eingeschaltet, D.pe[kind] = zuletzt ausgeschaltet ----
const pauseOn=n=>{const k=n.toLowerCase();return ((D.pa||{})[k]||0)>((D.pe||{})[k]||0)};
function setPause(n,on){const k=n.toLowerCase();if(on)grow('pa',k,Math.max(stampNow(),((D.pe||{})[k]||0)+1));else grow('pe',k,Math.max(stampNow(),(D.pa||{})[k]||0));saveD()}
// Räuber zwischen den Städten (bauwelt.js): derselbe Schalter unter dem Schlüssel „raeuber“, ausgeschaltet = Pause an.
// gen wächst mit jedem Einschalten, damit ein alter Räuber danach nicht wiederkommt.
window.motRob={off:()=>pauseOn('raeuber'),gen:()=>(D.pe||{}).raeuber||0,set:on=>setPause('raeuber',!on)};
// Post zwischen den Städten: ebenso unter dem Schlüssel „post“
window.motPost={off:()=>pauseOn('post'),set:on=>setPause('post',!on)};
const stampDay=t=>dIdx(ds(new Date(MEP+t*600000)));
// Für die verpassten Tage in bauwelt.js. Tage sind Nummern (dIdx).
window.motDay={
 today:()=>dIdx(today()),
 idx:t=>dIdx(ds(new Date(t))),
 // Tage mit geschafftem Ziel. Die letzten Tage werden auch aus der Summe aller Geräte berechnet.
 goals(n){const G=goalIdx(n),T=dIdx(today());
  for(let i=T-2;i<=T;i++){const c=keysOf(n).reduce((a,key)=>{const id=n.toLowerCase()+key+'_'+i;return a+Math.max(0,qsum(id)-((D.mqb||{})[id]||0))},0);if(c>=motGoal())G.add(i)}
  return G},
 // Ein Tag ist frei, wenn die Pause an diesem Tag irgendwann an war oder das Profil gesperrt war (dann kann das Kind nicht üben)
 paused(n,i){const k=n.toLowerCase();return [k,'sp_'+k].some(x=>{const a=(D.pa||{})[x]||0,e=(D.pe||{})[x]||0;return !!a&&stampDay(a)<=i&&(a>e||i<=stampDay(e))})||!!window.sperreTag&&sperreTag(n,i)}
};
// Weitere Schalter mit eigenem Schlüssel (Sperre und Hinweise, siehe schutz.js); zeit = wann zuletzt eingeschaltet
window.motSchalter={on:pauseOn,set:setPause,zeit:k=>MEP+((D.pa||{})[k]||0)*600000};
// Ein Tagesziel als Startwert, falls noch keines synchronisiert ist (alter lokaler Wert)
if(!Object.values(D.mg||{}).some(o=>Object.keys(o).some(k=>k[0]==='g'))){D.mg=D.mg||{};D.mg[dev]=D.mg[dev]||{};D.mg[dev]['g'+(M.goal||10)]=1;saveD()}

// Einmalig: bisher nur auf diesem Gerät gespeicherte Level-Resets, Abzeichen, Serien und Fragenzahlen in die Sync-Daten übernehmen
if(!M.mig){
 const lb=M.lb||{};for(const k in lb)if(lb[k]>0)grow('lb',k,(D.b[k]||0)+Math.min(lb[k],stars[k]||0));
 D.aq=D.aq||{};D.aq[dev]=D.aq[dev]||{};
 for(const {name:n} of KIDS){
  const k=n.toLowerCase(),bad=(M.bad||{})[n]||{},s=streak(n);let bst=(M.best||{})[n]||0;
  for(const id in bad)grow('bd',bid(n,id),Math.max(1,dIdx(bad[id])||1));
  if(bst&&bst===s&&achieved(n,today()))bst--; // die laufende Serie zählt heute ohnehin mit
  if(bst>0)grow('bs',k,bst);
  D.aq[dev][k]=Math.max(D.aq[dev][k]||0,Object.values(M.day[n]||{}).reduce((a,x)=>a+x.n,0));
 }
 delete M.lb;delete M.bad;delete M.best;M.mig=1;saveD();save();
}

// Datensicherung (sicherung.js): was nur auf diesem Gerät liegt. Zurückholen nimmt je Wert den größeren
window.motSichern=()=>({day:M.day,run:M.run,perf:M.perf});
window.motZurueck=o=>{for(const k of ['day','run','perf'])M[k]=mx(M[k],o[k]);save()};

// Wird bei jeder Antwort aufgerufen; key = Fach (z. B. "6m"), damit das Zurücksetzen es abziehen kann
window.motAnswer=function(n,ok,key){
 const d=today();const r=dayOf(n,d);r.n++;if(ok)r.r++;
 if(key){const t=(r.t=r.t||{})[key]=r.t[key]||{n:0,r:0};t.n++;if(ok)t.r++;
  const id=qid(n,key,d);D.mq=D.mq||{};D.mq[dev]=D.mq[dev]||{};D.mq[dev][id]=(D.mq[dev][id]||0)+1}
 const aq=((D.aq=D.aq||{})[dev]=D.aq[dev]||{}),kn=n.toLowerCase();aq[kn]=(aq[kn]||0)+1;
 const run=M.run[n]=M.run[n]||{c:0,best:0};run.c=ok?run.c+1:0;run.best=Math.max(run.best,run.c);
 if(!r.g&&motDone(n)){r.g=1;S.goalNow=true}
 markDone(n);
 if(motDone(n)&&window.bwRepair){const f=bwRepair(n);if(f)S.fixed=f}
 noteBest(n);pruneMq();save();saveD();
};

// Sterne zurückgesetzt (Elterneinstellung): heutige Fragen in diesem Fach zählen nicht mehr fürs Tagesziel.
// key=null heißt: alle Sterne beider Kinder, dann zählt heute gar nichts mehr.
// Frühere Tage bleiben, wie sie waren. Ist das Ziel danach nicht mehr erreicht, zählt heute nicht für die Serie.
window.motReset=function(key){
 const d=today();
 // Synchronisiert: heutige Fragen (aller Geräte) bis zum Zurücksetzen abziehen
 const targets=key?KIDS.filter(k=>k.cl===Number(key[0])).map(k=>[k.name,[key]]):KIDS.map(k=>[k.name,keysOf(k.name)]);
 D.mqb=D.mqb||{};
 for(const [n,ks] of targets){const k=n.toLowerCase(),c=ks.reduce((a,kk)=>a+qCount(n,kk),0);if(c)grow('aqb',k,((D.aqb||{})[k]||0)+c)}
 for(const [n,ks] of targets)for(const kk of ks){const id=qid(n,kk,d);D.mqb[id]=Math.max(D.mqb[id]||0,qsum(id))}
 for(const [n] of targets)unmarkDone(n);
 for(const n in M.day){
  const r=M.day[n][d];if(!r)continue;
  if(!key){r.n=0;r.r=0;r.t={}}
  else{const t=(r.t||{})[key];if(!t)continue;r.n=Math.max(0,r.n-t.n);r.r=Math.max(0,r.r-t.r);delete r.t[key]}
  if(r.g&&todayN(n)<motGoal())r.g=0;
 }
 saveD();
 save();
};

// Die Lernmaus (eigene Figur)
const MOUSE='<svg viewBox="0 0 60 60" aria-hidden="true"><g stroke="#1b1b1b" stroke-width="1.4"><circle cx="14" cy="16" r="11" fill="#b0bec5"/><circle cx="46" cy="16" r="11" fill="#b0bec5"/><circle cx="14" cy="16" r="6" fill="#f8bbd0" stroke="none"/><circle cx="46" cy="16" r="6" fill="#f8bbd0" stroke="none"/><ellipse cx="30" cy="34" rx="19" ry="17" fill="#cfd8dc"/></g><circle cx="23" cy="31" r="3" fill="#1b1b1b"/><circle cx="37" cy="31" r="3" fill="#1b1b1b"/><circle cx="24" cy="30" r="1" fill="#fff"/><circle cx="38" cy="30" r="1" fill="#fff"/><circle cx="30" cy="39" r="3" fill="#ec407a"/><path d="M25 44Q30 48 35 44" fill="none" stroke="#1b1b1b" stroke-width="1.6" stroke-linecap="round"/><path d="M20 39L8 37M20 41L9 43M40 39L52 37M40 41L51 43" stroke="#78909c" stroke-width="1"/></svg>';
const LOB=['Super! 🎉','Klasse gemacht!','Richtig! Weiter so!','Stark!','Du bist spitze!','Genau so!','Toll gerechnet!'];
const MUT=['Fast! Lies die Erklärung, dann klappt es.','Nicht schlimm, aus Fehlern lernt man.','Knapp daneben! Du schaffst das.','Kopf hoch, weiter geht’s!'];
const pick=(a,i)=>a[i%a.length];
window.motMouse=function(ok,seed,extra){
 if(!M.mouse)return null;
 let t=ok?pick(LOB,seed):pick(MUT,seed);if(extra)t=extra;
 const d=h('div',{className:'mouse'});d.innerHTML=MOUSE;d.append(h('div',{className:'bub',textContent:t}));return d;
};
window.mouseOn=()=>M.mouse;
// Gefühls-Avatar des Kindes; die Maus sitzt (wenn an) klein daneben und sagt den Spruch
window.motFeel=function(n,ok,seed,r){
 if(!window.feelFace)return motMouse(ok,seed);
 return feelFace(n,ok,r,M.mouse?(ok?pick(LOB,seed):pick(MUT,seed)):null,M.mouse?MOUSE:null);
};

const bar=(v,max,ok)=>{const b=h('div',{className:'mbar'+(ok?' ok':'')});const i=h('i');i.style.width=Math.min(100,Math.round(100*v/Math.max(1,max)))+'%';b.append(i);return b};
// Kurzinfo neben dem Foto auf der Startseite
window.motKid=function(n){
 const s=streak(n),G=motGoal(),c=todayN(n);
 return h('span',{className:'kidm'},bar(c,G,c>=G),h('span',{textContent:`${Math.min(c,G)} von ${G} heute`+(s?` · 🔥 ${s} Tag${s>1?'e':''}`:'')}));
};
// Ring mit dem Stand des Tagesziels
function ring(v,max){
 const r=36,c=2*Math.PI*r,p=Math.min(1,v/Math.max(1,max)),d=h('div',{className:'ring'});
 d.innerHTML=`<svg viewBox="0 0 84 84" aria-hidden="true"><circle cx="42" cy="42" r="${r}"/>${p?`<circle class="an" cx="42" cy="42" r="${r}" stroke-dasharray="${c*p} ${c}" transform="rotate(-90 42 42)"/>`:''}</svg>`;
 d.append(h('b',{textContent:`${Math.min(v,max)}/${max}`}));return d;
}
// Karten auf der Kinderseite: Tagesziel mit Serie, darunter das Level
window.motClass=function(n){
 checkBadges(n);
 const s=streak(n),L=level(n),G=motGoal(),cnt=todayN(n),g=cnt>=G,left=G-cnt;
 const c=h('div',{className:'ziel'},ring(cnt,G),h('div',{},h('b',{textContent:g?'Tagesziel geschafft!':`Noch ${left} ${left>1?'Fragen':'Frage'}`}),
  h('p',{textContent:g?'Super, weiter so.':'bis zum Tagesziel'}),h('p',{className:'serie',textContent:s?`🔥 ${s} Tag${s>1?'e':''} in Folge`:'🔥 Starte heute deine Serie'})));
 const out=h('div',{className:'zielw'},c);
 if(pauseOn(n))out.append(h('p',{className:'mut klein',textContent:'⏸ Pause: Gerade verlierst du keine Münzen, wenn du dein Ziel nicht schaffst.'}));
 else if(!g&&window.bwFine&&bwFine())out.append(h('p',{className:'mut klein',textContent:`Schaffst du dein Ziel heute nicht, kostet das ${muenzen(bwFine())}. Reichen sie nicht, gibt es eine Baustelle.`}));
 out.append(h('div',{className:'lvl'},h('div',{className:'mrow'},h('span',{textContent:`Level ${L.l}`}),h('span',{className:'mut klein',textContent:`noch ${L.to-L.p} ★ bis Level ${L.l+1}`})),bar(L.p-L.from,L.to-L.from)));
 return out;
};
// Ergebnisseite: Tagesziel, Serie, neue Abzeichen
window.motEnd=function(n,right,total){
 if(right===total&&total>=N)M.perf[n]=(M.perf[n]||0)+1;save();
 const nw=checkBadges(n),out=[],s=streak(n),G=motGoal(),cnt=todayN(n);
 let say=null;
 if(S.goalNow){say=s>1?`Tagesziel geschafft! 🔥 ${s} Tage in Folge!`:'Tagesziel geschafft! 🎯'}
 else if(cnt<G)say=`Noch ${G-cnt} neue ${G-cnt>1?'Fragen':'Frage'} bis zum Tagesziel.`;
 if(say){const m=motMouse(true,0,say);out.push(m||h('p',{className:'stars',textContent:say}))}
 if(S.fixed)out.push(h('div',{className:'fb ok bwgn',role:'status',textContent:S.fixed}));
 for(const b of nw){out.push(h('div',{className:'fnew',role:'status'},h('p',{style:'font-weight:700',textContent:`${b[1]} Neues Abzeichen: ${b[2]}!`}),h('p',{className:'mut',textContent:b[3]+(b[4]?` · Für deine Bausteinfiguren: ${b[4]}`:'')})))}
 return out;
};
window.badgesRender=function(app){
 const n=S.who||AVCL[S.cl];checkBadges(n);
 const g=h('div',{className:'bgrid'});
 for(const [id,zei,name,why,rw] of BADGES){const on=hasBadge(n,id);g.append(h('div',{className:'bdg'+(on?'':' lock')},h('b',{textContent:on?zei:'🔒'}),h('span',{style:'font-weight:700',textContent:name}),h('small',{textContent:why}),...(rw?[h('div',{className:'rw',textContent:'🎁 '+rw})]:[])))}
 const L=level(n);
 app.append(btn('← Zurück',()=>go({view:'class',cl:S.cl,who:n})),h('h1',{textContent:'🏅 Meine Abzeichen'}),
  h('p',{textContent:`⭐ Level ${L.l} · 🔥 längste Serie: ${best(n)} Tage`}),h('p',{className:'mut',textContent:'Manche Abzeichen schalten besondere Teile für deine Bausteinfiguren frei.'}),g);
};
// Elterneinstellung: Pause je Kind
function pauseBox(){
 if(!window.bwFine)return [];
 const l=h('div',{className:'list',style:'margin-top:4px'});
 for(const k of KIDS){const on=pauseOn(k.name),b=btn('',()=>{setPause(k.name,!on);render()},'row'+(on?' ok':''));b.setAttribute('aria-pressed',String(on));
  b.append(h('span',{className:'hi'},h('img',{className:'av-s',src:k.img,alt:''}),h('span',{textContent:k.name})),h('span',{textContent:on?'⏸ Pause: an':'Pause: aus'}));l.append(b)}
 const out=[h('p',{className:'mut',style:'margin-top:12px',textContent:`Wird das Tagesziel verpasst, kostet das ${muenzen(bwFine(true))}. Reichen die Münzen nicht, wird ein Gebäude zur Baustelle, bis das Kind sein Ziel wieder schafft. Nach 3 verpassten Tagen in Folge kommt nichts mehr dazu. Schalte bei Krankheit oder Urlaub die Pause ein:`}),l];
 if(sync&&dayOld)out.push(h('p',{className:'mut',textContent:'Hinweis: Der Sync-Server ist noch die alte Version. Verpasste Tage kosten erst Münzen, wenn er aktualisiert ist.'}));
 return out;
}
// Elterneinstellung: Level zurücksetzen, Tagesziel und Maus
window.motParent=function(){
 const sec=h('h2',{textContent:'🎯 Motivation',style:'font-size:1.2rem;margin:22px 0 0'});
 const lsec=[h('h2',{textContent:'⭐ Level zurücksetzen',style:'font-size:1.2rem;margin:22px 0 0'}),
  h('p',{className:'mut',textContent:'Setzt das Level auf 1. Die Sterne bleiben, ab jetzt zählen neue Sterne fürs Level. Figurenteile, Bausteine und Abzeichen bleiben. Beim Zurücksetzen von Sternen sinkt das Level automatisch mit.'})];
 if(S.lvcf){
  const who=S.lvcf==='*'?null:S.lvcf,label=who?`das Level von ${who}`:'die Level beider Kinder';
  const box=h('div',{className:'fb no',role:'alert'},h('p',{textContent:`Wirklich ${label} auf 1 setzen? Das kann man nicht rückgängig machen.`}));
  const row=h('div',{className:'subj'},btn('Ja, zurücksetzen',()=>{motLevelReset(who);go({view:'parent',done:`✓ ${label[0].toUpperCase()+label.slice(1)} ${who?'wurde':'wurden'} auf 1 gesetzt.`})},'pri'),btn('Abbrechen',()=>go({view:'parent'})));
  row.style.marginTop='8px';box.append(row);lsec.push(box);
 }else{
  const l=h('div',{className:'list'});
  for(const k of KIDS){const L=level(k.name),b=btn('',()=>go({view:'parent',lvcf:k.name}),'row');b.append(h('span',{className:'hi'},h('img',{className:'av-s',src:k.img,alt:''}),h('span',{textContent:k.name})),h('span',{className:'stars',textContent:`Level ${L.l} ↺`}));l.append(b)}
  const all=btn('Level beider Kinder zurücksetzen',()=>go({view:'parent',lvcf:'*'}),'no');all.style.width='100%';all.style.marginTop='12px';
  lsec.push(l,all);
 }
 const gl=h('div',{className:'subj',style:'margin-top:8px'},...[5,10,20,30].map(v=>{const b=btn(v+' Fragen',()=>{setGoal(v);render()},motGoal()===v?'pri':'');b.style.flex='1';b.style.padding='10px 4px';return b}));
 const ms=btn(M.mouse?'🐭 Lernmaus: an':'🐭 Lernmaus: aus',()=>{M.mouse=!M.mouse;save();render()},'row');
 return [...lsec,sec,h('p',{className:'mut',textContent:'Tagesziel pro Kind (Fragen pro Tag):'}),gl,...pauseBox(),h('p',{className:'mut',style:'margin-top:12px',textContent:'Die Lernmaus lobt richtige Antworten und tröstet bei Fehlern.'}),h('div',{className:'list',style:'margin-top:4px'},ms)];
};
})();
