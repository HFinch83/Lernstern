// Besuch bei den Geschwistern: Ein Kind drückt „Verbinden“ und ist dann online. Solange beide
// verbunden sind, kann jedes die Bauwelt des anderen ansehen (nicht verändern). Standard: offline.
// „Trennen“ meldet das Kind sofort ab und löscht seine geteilte Welt auf dem Server.
// Übertragen werden nur die Bauten und ein Kürzel für das Kind (Hash aus Familien-Code und Name).
// Namen und Fotos kennt die App selbst, Münzen und Sterne werden nicht geteilt.
(function(){
if(!window.bwVisitView)return;
const ON=8*60e3,FGAP=60e3,TICK=60e3,LIVE=30e3,MAXW=450000,UK='lernstern-besuch';
const sib=n=>Object.keys(AV).find(x=>x!==n);
const gen=n=>/[sßxz]$/.test(n)?n+'’':n+'s';
const cur=()=>{if(['home','pw','parent','pwchg','syncset','preise','sicher','papachat'].includes(S.view))return null;const n=AV[S.who]?S.who:AVCL[S.cl];return n||null};
const ready=()=>!!(sync&&SYNC_URL);
const kidId=n=>sha256('lernstern-kind:'+sync.code+':'+n).slice(0,20);
let P={},pAt=0,pNow=0,err='',busy=false,lastTick=0,cache={},loading={},asked={};
// up[kind] = {on: verbunden, sig/t: zuletzt hochgeladene Welt}, pro Gerät
let up={};try{up=JSON.parse(localStorage.getItem(UK))||{}}catch(e){}
const saveUp=()=>{try{localStorage.setItem(UK,JSON.stringify(up))}catch(e){}};
const isOn=n=>!!(ready()&&up[n]&&up[n].on);

async function call(body){
 const c=new AbortController(),to=setTimeout(()=>c.abort(),15000);
 try{
  const r=await fetch(SYNC_URL+'/welt',{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify(Object.assign({id:sha256('lernstern:'+sync.code)},body)),signal:c.signal});
  if(r.status===404)throw new Error('alt');
  if(r.status===413)throw new Error('gross');
  if(!r.ok)throw new Error('http');
  const j=await r.json();P=j.p||{};pNow=+j.now||Date.now();pAt=Date.now();err='';return j;
 }finally{clearTimeout(to)}
}
// Ist das Kind verbunden und hatte die App in den letzten Minuten offen? (Serverzeit)
const ago=n=>{const e=P[kidId(n)];if(!e||!e.s)return null;return Math.max(0,pNow-e.s+(Date.now()-pAt))};
const online=n=>{const a=ago(n);return a!==null&&a<ON};

// Eigene Welt hochladen (nur wenn verbunden und geändert) und melden, dass das Kind online ist
async function tick(force,get){
 if(!ready()||busy||document.hidden)return;
 const me=cur();if(!me||!isOn(me))return;
 const body={me:kidId(me),sp:1},L=bwMine(me),sig=JSON.stringify(L),u=up[me];
 if(sig!==u.sig&&Date.now()-(u.t||0)>(force?FGAP:cloudGap())){if(sig.length>MAXW)err='gross';else body.w=L}
 if(get)body.get=kidId(get);
 busy=true;lastTick=Date.now();
 try{
  const j=await call(body);
  if(body.w)cloudCount();
  if(body.w&&up[me]&&up[me].on){up[me].sig=sig;up[me].t=Date.now();saveUp()}
  if(get)cache[get]=j.w&&Array.isArray(j.w.w)?{t:+j.w.t||0,L:bwClean(j.w.w)}:{t:0,L:null};
 }catch(e){err=e.message==='alt'?'alt':e.message==='gross'?'gross':'off';if(get&&!cache[get])cache[get]={t:0,L:null}}
 busy=false;
}
async function connect(n){
 up[n]={on:1};saveUp();err='';render();
 await tick(true,sib(n));render();
}
async function disconnect(n){
 up[n]={on:0};saveUp();cache={};P={};pAt=0;render();
 try{await call({me:kidId(n),off:1});P={}}catch(e){}
 render();
}
// Status und Welt des Geschwisterkinds neu holen; neu zeichnen, wenn sich etwas geändert hat
async function load(s){
 if(loading[s])return;loading[s]=1;
 const before=JSON.stringify([online(s),cache[s]&&cache[s].t,err]);
 await tick(false,s);loading[s]=0;
 if(['bauwelt','besuch','besuchbau'].includes(S.view)&&JSON.stringify([online(s),cache[s]&&cache[s].t,err])!==before)render();
}
const worldOf=s=>{const c=cache[s];return online(s)&&c&&c.L&&c.L.length?c:null};
const errTxt=()=>err==='alt'?'Der Sync-Server muss noch aktualisiert werden. Frag Mama oder Papa.':err==='gross'?'Deine Welt ist zu groß zum Teilen.':err==='off'?'Gerade keine Verbindung zum Internet.':'';

// Kasten in "Meine Bauwelt": Verbinden / Trennen und Besuchen
window.bsBox=function(n){
 const s=sib(n);if(!s)return h('span');
 const box=h('div',{className:'mcardx bsbox'});
 box.append(h('div',{className:'bshead'},h('img',{className:'bspic',src:AV[s],alt:'Foto von '+s}),
  h('div',{className:'bstx'},h('b',{textContent:'👫 Besuch bei '+s}),h('br'),h('small',{className:'mut',textContent:
   !ready()?'Damit ihr euch besuchen könnt, richtet ein Elternteil in der Elterneinstellung den Geräte-Sync ein.':
   !isOn(n)?'Du bist offline. Wenn du dich verbindest, könnt ihr eure Welten gegenseitig ansehen.':
   err?errTxt():!pAt?'Verbinde …':online(s)?`🟢 ${s} ist online.`:`⚪ ${s} ist gerade nicht verbunden.`}))));
 if(!ready())return box;
 const me=h('div',{className:'bsme'},h('span',{className:'bsdot'+(isOn(n)?' on':'')}),h('span',{textContent:isOn(n)?'Du bist online':'Du bist offline'}));
 if(!isOn(n)){const b=btn('🔌 Verbinden',()=>connect(n),'pri');box.append(me,b)}
 else{
  const v=btn(`👀 Welt von ${s} ansehen`,()=>go({view:'besuch',cl:S.cl,who:n}),'pri');v.disabled=!online(s);
  const off=btn('⏻ Trennen (offline gehen)',()=>disconnect(n));off.setAttribute('aria-label','Trennen, offline gehen');
  box.append(me,v,off);
  if(!online(s))box.append(h('p',{className:'mut',style:'margin:6px 0 0;font-size:.9rem',textContent:`Wenn ${s} sich auch verbindet, kannst du hier ${gen(s)} Welt besuchen. ${s} sieht deine Welt auch nur, solange du verbunden bist.`}));
  if(!loading[s]&&(!asked[s]||Date.now()-lastTick>LIVE)){asked[s]=1;setTimeout(()=>load(s),50)}
 }
 return box;
};

// Besuchsseiten
window.bsRender=function(app){
 const n=AV[S.who]?S.who:AVCL[S.cl],s=sib(n);
 if(!s||!isOn(n)){go({view:'bauwelt',cl:S.cl,who:n});return}
 const w=worldOf(s);
 const status=h('p',{className:'mut',textContent:err?errTxt():online(s)?`🟢 ${s} ist online. Was ${s} baut, siehst du hier nach ein paar Minuten.`:`⚪ ${s} ist nicht mehr verbunden.`});
 if(S.view==='besuch'||!w){
  app.append(btn('← Zurück',()=>go({view:'bauwelt',cl:S.cl,who:n})),
   h('h1',{className:'bsh1'},h('img',{className:'bspic',src:AV[s],alt:'Foto von '+s}),h('span',{textContent:'Zu Besuch bei '+s})),status);
  if(!w)app.append(h('p',{style:'text-align:center;margin-top:18px',className:'mut',textContent:
   !online(s)?`${s} ist gerade offline. Ihr müsst beide verbunden sein, damit ihr euch besuchen könnt.`:
   !cache[s]||loading[s]?'Die Welt wird geladen …':`${s} hat noch nichts gebaut.`}));
  else app.append(h('p',{className:'mut',textContent:`${w.L.length} Bau${w.L.length>1?'ten':''}. Tippe auf einen Bau, um ihn anzusehen.`}),
   bwVisitGrid(w.L,B=>go({view:'besuchbau',cl:S.cl,who:n,vid:B.id})));
 }else{
  const B=w.L.find(x=>x.id===S.vid);
  if(!B){go({view:'besuch',cl:S.cl,who:n});return}
  const head=h('span',{className:'bwk'},h('img',{className:'bspic sm',src:AV[s],alt:''}),' '+gen(s)+(B.city?' Stadt':' Bau'));
  app.append(btn('← Zurück',()=>go({view:'besuch',cl:S.cl,who:n})),h('h1',{textContent:(B.city?'🏙️ ':'🏰 ')+B.name}),...bwVisitView(B,head),status);
 }
 if(!loading[s]&&(!cache[s]||Date.now()-lastTick>LIVE))load(s);
};

// Alle 30 s: auf den Besuchs- und Bauwelt-Seiten Status und Welt nachladen, sonst nur online melden
setInterval(()=>{
 if(!ready()||document.hidden)return;const n=cur();if(!n||!isOn(n))return;
 if(['bauwelt','besuch','besuchbau'].includes(S.view)){load(sib(n));return}
 if(Date.now()-lastTick>=TICK-1000)tick(false);
},LIVE);
let lastView='';
const prev=window.onRender;
window.onRender=function(){
 if(prev)prev();
 // Nach dem Bauen gleich hochladen, damit das Geschwisterkind es schnell sieht
 if(lastView==='bau'&&S.view!=='bau')setTimeout(()=>tick(true),300);
 else if(lastView!==S.view&&Date.now()-lastTick>TICK)setTimeout(()=>tick(false),300);
 lastView=S.view;
};
document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(()=>tick(false),800)});

const st=document.createElement('style');
st.textContent=`.bsbox{margin-top:12px}.bsbox>button{width:100%;margin-top:8px}.bshead{display:flex;align-items:center;gap:12px}.bspic{width:52px;height:52px;flex:none;border-radius:50%;object-fit:cover;border:3px solid var(--line)}
.bspic.sm{width:30px;height:30px;border-width:2px;vertical-align:middle}.bstx{flex:1;line-height:1.3}.bsh1{display:flex;align-items:center;gap:12px}
.bsme{display:flex;align-items:center;gap:8px;margin-top:10px;font-weight:700}.bsdot{width:12px;height:12px;border-radius:50%;background:#9e9e9e;flex:none}.bsdot.on{background:#2e7d32;box-shadow:0 0 0 3px rgba(46,125,50,.25)}`;
document.head.append(st);

const ob=window.back;
window.back=()=>{if(S.view==='besuchbau'&&!document.body.classList.contains('bwgr')){go({view:'besuch',cl:S.cl});return true}if(S.view==='besuch'){go({view:'bauwelt',cl:S.cl});return true}return ob?ob():false};
})();
