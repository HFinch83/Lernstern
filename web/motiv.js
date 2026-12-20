// Motivation: Tagesserie, Tagesziel, Level, Abzeichen und die Lernmaus.
// Alles wird pro Gerät gespeichert (lernstern-motiv).
(function(){
const st=document.createElement('style');
st.textContent=`.mbar{height:12px;background:var(--line);border-radius:7px;overflow:hidden;margin:6px 0 2px}.mbar i{display:block;height:100%;background:var(--star);border-radius:7px;transition:width .4s}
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
M.day=M.day||{};M.lb=M.lb||{};M.best=M.best||{};M.bad=M.bad||{};M.run=M.run||{};M.perf=M.perf||{};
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
const goalDays=n=>Object.values(M.day[n]||{}).filter(x=>x.g).length;
const answered=n=>Object.values(M.day[n]||{}).reduce((a,x)=>a+x.n,0);
// Level aus den Sternen seit dem letzten Level-Reset. M.lb[Fach] = Sternstand des Fachs beim Reset.
// Werden Sterne eines Fachs zurückgesetzt, sinkt das Level mit. Level n braucht 5·(n−1)·(n+2) Sterne.
const need=l=>5*(l-1)*(l+2);
const keysOf=n=>{const k=KIDS.find(k=>k.name===n);return k?SUB[k.cl].map(([id])=>k.cl+id):[]};
function lvStars(n){let t=0,ch=0;for(const k of keysOf(n)){const s=stars[k]||0;if((M.lb[k]||0)>s){M.lb[k]=s;ch=1}t+=s-(M.lb[k]||0)}if(ch)save();return t}
function level(n){const p=lvStars(n);let l=1;while(need(l+1)<=p)l++;return {l,p,from:need(l),to:need(l+1)}}
// Level eines Kindes (null = beide) auf 1 setzen; Sterne, Figurenteile, Blöcke und Abzeichen bleiben
window.motLevelReset=function(n){for(const k of n?[n]:KIDS.map(k=>k.name))for(const key of keysOf(k))M.lb[key]=stars[key]||0;save()};
const kidCl=n=>(KIDS.find(k=>k.name===n)||{}).cl;

// Abzeichen: [id, Symbol, Name, wofür, Belohnung für die Bausteinfigur, Prüfung]
const BADGES=[
 ['start','🌱','Erste Schritte','Die erste Runde geschafft','',n=>answered(n)>=10],
 ['streak3','🔥','Feuerstarter','3 Tage in Folge das Tagesziel','Feuerhaare',n=>(M.best[n]||0)>=3],
 ['streak7','🔥','Wochen-Held','7 Tage in Folge das Tagesziel','Medaille',n=>(M.best[n]||0)>=7],
 ['streak14','🔥','Dauerbrenner','14 Tage in Folge das Tagesziel','Goldumhang',n=>(M.best[n]||0)>=14],
 ['perfect','🎯','Volltreffer','10 von 10 in einer Runde','Sternbrille',n=>(M.perf[n]||0)>=1],
 ['inarow','⚡','Blitzmerker','20 richtig hintereinander','Blitz-Schuhe',n=>(M.run[n]||{}).best>=20],
 ['goal5','✅','Zielstrebig','An 5 Tagen das Tagesziel','',n=>goalDays(n)>=5],
 ['explorer','🧭','Entdecker','In jedem Fach mindestens 1 Stern','Landkarte',n=>{const c=kidCl(n);return !!c&&SUB[c].every(([id])=>(stars[c+id]||0)>0)}],
 ['fleiss','📚','Fleißig','200 Fragen beantwortet','Doktorhut',n=>answered(n)>=200],
 ['master','🏅','Fach-Meister','50 Sterne in einem Fach','',n=>{const c=kidCl(n);return !!c&&SUB[c].some(([id])=>(stars[c+id]||0)>=50)}],
 ['level5','⭐','Level 5','Level 5 erreicht','',n=>level(n).l>=5],
 ['level10','🌟','Level 10','Level 10 erreicht','Sternenumhang',n=>level(n).l>=10]];
const hasBadge=(n,id)=>!!(M.bad[n]||{})[id];
window.hasBadge=hasBadge;window.badgeName=id=>{const b=BADGES.find(b=>b[0]===id);return b?b[1]+' '+b[2]:id};
// prüft und merkt neue Abzeichen; gibt die neuen zurück
function checkBadges(n){const got=M.bad[n]=M.bad[n]||{},nw=[];for(const b of BADGES)if(!got[b[0]]&&b[5](n)){got[b[0]]=today();nw.push(b)}if(nw.length)save();return nw}

// Längste Serie über alle gespeicherten Tage
function bestStreak(n){
 const D=M.day[n]||{};let b=0,c=0,prev=null;
 for(const k of Object.keys(D).sort()){
  if(!D[k].g){c=0;prev=null;continue}
  const d=new Date(k+'T12:00:00');if(prev){const p=new Date(prev);p.setDate(p.getDate()+1);c=ds(p)===k?c+1:1}else c=1;
  prev=d;b=Math.max(b,c);
 }
 return b;
}

// ---- Synchronisierte Tageszählung (D.mq, D.mqb) und Tagesziel (D.mg) ----
// mq[gerät][kind+fach+_Tag] = Antworten dieses Geräts; mqb = Abzug durch Zurücksetzen (wächst nur).
// Heute = Summe aller Geräte minus Abzug. mg[gerät]["g"+Ziel] = Zeit der letzten Änderung (10-Minuten-Schritte).
const MEP=Date.UTC(2020,0,1);
const dIdx=d=>Math.floor((Date.parse(d+'T00:00:00Z')-MEP)/86400000);
const qid=(n,key,d)=>n.toLowerCase()+key+'_'+dIdx(d);
const qsum=id=>{let t=0;for(const v in (D.mq||{}))t+=((D.mq[v])||{})[id]||0;return t};
const qCount=(n,key)=>{const id=qid(n,key,today());return Math.max(0,qsum(id)-((D.mqb||{})[id]||0))};
const todayN=n=>keysOf(n).reduce((a,k)=>a+qCount(n,k),0);
function motGoal(){let best=null;for(const dv in (D.mg||{}))for(const k in D.mg[dv]){if(k[0]!=='g')continue;const v=+k.slice(1),t=D.mg[dv][k];if(!best||t>best.t||(t===best.t&&v>best.v))best={v,t}}return best?best.v:(M.goal||10)}
const motDone=n=>todayN(n)>=motGoal();
function setGoal(v){const t=Math.floor((Date.now()-MEP)/600000);D.mg=D.mg||{};D.mg[dev]=D.mg[dev]||{};D.mg[dev]['g'+v]=Math.max(t,D.mg[dev]['g'+v]||0);M.goal=v;saveD();save()}
// alte Tage aus dem Zähler entfernen (Sync-Server behält ohnehin nur die letzten Tage)
function pruneMq(){const cut=dIdx(today())-2,cut60=dIdx(today())-60;for(const dv in (D.mq||{}))for(const k in D.mq[dv])if(+k.split('_').pop()<cut)delete D.mq[dv][k];for(const k in (D.mqb||{}))if(+k.split('_').pop()<cut)delete D.mqb[k];for(const sec of ['gs','gu'])for(const k in (D[sec]||{}))if(+k.split('_').pop()<cut60)delete D[sec][k]}
// Tagesziel erreicht (Serie): gs = Zeit der letzten Erreichung, gu = Zeit der letzten Rücknahme durch Zurücksetzen. Erreicht = gs > gu.
const gid=(n,d)=>n.toLowerCase()+'_'+dIdx(d);
const stampNow=()=>Math.floor((Date.now()-MEP)/600000);
function achieved(n,d){const id=gid(n,d);return ((D.gs||{})[id]||0)>((D.gu||{})[id]||0)}
function markDone(n){if(!motDone(n))return;const id=gid(n,today());D.gs=D.gs||{};D.gs[id]=Math.max(D.gs[id]||0,stampNow())}
function unmarkDone(n){const id=gid(n,today());if(achieved(n,today())&&todayN(n)<motGoal()){D.gu=D.gu||{};D.gu[id]=Math.max(D.gu[id]||0,stampNow())}}
// Ein Tagesziel als Startwert, falls noch keines synchronisiert ist (alter lokaler Wert)
if(!Object.values(D.mg||{}).some(o=>Object.keys(o).some(k=>k[0]==='g'))){D.mg=D.mg||{};D.mg[dev]=D.mg[dev]||{};D.mg[dev]['g'+(M.goal||10)]=1;saveD()}

// Wird bei jeder Antwort aufgerufen; key = Fach (z. B. "6m"), damit das Zurücksetzen es abziehen kann
window.motAnswer=function(n,ok,key){
 const d=today();const r=dayOf(n,d);r.n++;if(ok)r.r++;
 if(key){const t=(r.t=r.t||{})[key]=r.t[key]||{n:0,r:0};t.n++;if(ok)t.r++;
  const id=qid(n,key,d);D.mq=D.mq||{};D.mq[dev]=D.mq[dev]||{};D.mq[dev][id]=(D.mq[dev][id]||0)+1}
 const run=M.run[n]=M.run[n]||{c:0,best:0};run.c=ok?run.c+1:0;run.best=Math.max(run.best,run.c);
 if(!r.g&&motDone(n)){r.g=1;S.goalNow=true}
 markDone(n);
 M.best[n]=Math.max(M.best[n]||0,streak(n));pruneMq();save();saveD();
};

// Sterne zurückgesetzt (Elterneinstellung): heutige Fragen in diesem Fach zählen nicht mehr fürs Tagesziel.
// key=null heißt: alle Sterne beider Kinder, dann zählt heute gar nichts mehr.
// Frühere Tage bleiben, wie sie waren. Ist das Ziel danach nicht mehr erreicht, zählt heute nicht für die Serie.
window.motReset=function(key){
 const d=today();
 // Synchronisiert: heutige Fragen (aller Geräte) bis zum Zurücksetzen abziehen
 const targets=key?KIDS.filter(k=>k.cl===Number(key[0])).map(k=>[k.name,[key]]):KIDS.map(k=>[k.name,keysOf(k.name)]);
 D.mqb=D.mqb||{};
 for(const [n,ks] of targets)for(const kk of ks){const id=qid(n,kk,d);D.mqb[id]=Math.max(D.mqb[id]||0,qsum(id))}
 for(const [n] of targets)unmarkDone(n);
 for(const n in M.day){
  const r=M.day[n][d];if(!r)continue;
  if(!key){r.n=0;r.r=0;r.t={}}
  else{const t=(r.t||{})[key];if(!t)continue;r.n=Math.max(0,r.n-t.n);r.r=Math.max(0,r.r-t.r);delete r.t[key]}
  if(r.g&&todayN(n)<motGoal())r.g=0;
  M.best[n]=bestStreak(n);
 }
 saveD();
 // weniger Sterne heißt auch weniger Level: Level-Basis darf nicht über dem neuen Sternstand liegen
 for(const k in M.lb)if(M.lb[k]>(stars[k]||0))M.lb[k]=stars[k]||0;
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
// Kurzinfo unter dem Foto auf dem Startbild
window.motKid=function(n){
 const s=streak(n),G=motGoal(),c=todayN(n);
 return h('span',{className:'kidm'},h('span',{textContent:`🔥 ${s} · Heute ${Math.min(c,G)}/${G}`}),bar(c,G,c>=G));
};
// Karte auf der Kinderseite: Tagesziel, Serie, Level
window.motClass=function(n){
 checkBadges(n);
 const s=streak(n),L=level(n),got=BADGES.filter(b=>hasBadge(n,b[0]));
 const G=motGoal(),cnt=todayN(n),g=cnt>=G;
 const c=h('div',{className:'mcardx'});
 c.append(h('div',{className:'mrow'},h('span',{textContent:g?'✅ Tagesziel geschafft!':'🎯 Tagesziel'}),h('span',{className:'stars',textContent:`${Math.min(cnt,G)} / ${G} Fragen`})),bar(cnt,G,g));
 c.append(h('p',{className:'mut',style:'margin:6px 0 10px;font-size:.95rem',textContent:s?(g?`🔥 ${s} Tag${s>1?'e':''} in Folge. Super!`:`🔥 ${s} Tag${s>1?'e':''} in Folge. Schaffe heute dein Ziel, damit die Serie weiterläuft!`):'🔥 Schaffe dein Tagesziel an mehreren Tagen hintereinander für eine Serie.'}));
 c.append(h('div',{className:'mrow'},h('span',{textContent:`⭐ Level ${L.l}`}),h('span',{className:'mut',style:'font-weight:400;font-size:.9rem',textContent:`noch ${L.to-L.p} ★ bis Level ${L.l+1}`})),bar(L.p-L.from,L.to-L.from));
 const b=btn('',()=>go({view:'badges',cl:S.cl,who:n}),'row');b.style.width='100%';b.style.marginTop='10px';
 b.append(h('span',{},`🏅 Abzeichen: ${got.length} von ${BADGES.length}`,h('span',{className:'bmini',textContent:got.map(x=>x[1]).join('')||'—'})),h('span',{className:'mut',textContent:'▶'}));
 c.append(b);return c;
};
// Ergebnisseite: Tagesziel, Serie, neue Abzeichen
window.motEnd=function(n,right,total){
 if(right===total)M.perf[n]=(M.perf[n]||0)+1;save();
 const nw=checkBadges(n),out=[],s=streak(n),G=motGoal(),cnt=todayN(n);
 let say=null;
 if(S.goalNow){say=s>1?`Tagesziel geschafft! 🔥 ${s} Tage in Folge!`:'Tagesziel geschafft! 🎯'}
 else if(cnt<G)say=`Noch ${G-cnt} Fragen bis zum Tagesziel.`;
 if(say){const m=motMouse(true,0,say);out.push(m||h('p',{className:'stars',textContent:say}))}
 for(const b of nw){out.push(h('div',{className:'fnew',role:'status'},h('p',{style:'font-weight:700',textContent:`${b[1]} Neues Abzeichen: ${b[2]}!`}),h('p',{className:'mut',textContent:b[3]+(b[4]?` · Für deine Bausteinfiguren: ${b[4]}`:'')})))}
 return out;
};
window.badgesRender=function(app){
 const n=S.who||AVCL[S.cl];checkBadges(n);
 const g=h('div',{className:'bgrid'});
 for(const [id,sym,name,why,rw] of BADGES){const on=hasBadge(n,id);g.append(h('div',{className:'bdg'+(on?'':' lock')},h('b',{textContent:on?sym:'🔒'}),h('span',{style:'font-weight:700',textContent:name}),h('small',{textContent:why}),...(rw?[h('div',{className:'rw',textContent:'🎁 '+rw})]:[])))}
 const L=level(n);
 app.append(btn('← Zurück',()=>go({view:'class',cl:S.cl,who:n})),h('h1',{textContent:'🏅 Meine Abzeichen'}),
  h('p',{textContent:`⭐ Level ${L.l} · 🔥 längste Serie: ${M.best[n]||0} Tage`}),h('p',{className:'mut',textContent:'Manche Abzeichen schalten besondere Teile für deine Bausteinfiguren frei.'}),g);
};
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
 return [...lsec,sec,h('p',{className:'mut',textContent:'Tagesziel pro Kind (Fragen pro Tag):'}),gl,h('p',{className:'mut',style:'margin-top:12px',textContent:'Die Lernmaus lobt richtige Antworten und tröstet bei Fehlern.'}),h('div',{className:'list',style:'margin-top:4px'},ms)];
};
})();
