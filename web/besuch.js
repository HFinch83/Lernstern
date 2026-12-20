// Besuch bei den Geschwistern: jedes Kind teilt seine Bauwelt über den Sync-Worker,
// das andere Kind kann sie ansehen (nicht verändern). Nur mit dem Familien-Code.
// Übertragen werden nur die Bauten und ein Kürzel für das Kind (Hash aus Code und Name).
// Namen und Fotos kennt die App selbst, Taler und Sterne werden nicht geteilt.
(function(){
if(!window.bwVisitView)return;
const ON=5*60e3,UPGAP=100e3,TICK=60e3,LIVE=30e3,MAXW=450000,UK='lernstern-besuch';
const sib=n=>Object.keys(AV).find(x=>x!==n);
const cur=()=>{if(['home','pw','parent','pwchg','syncset'].includes(S.view))return null;const n=AV[S.who]?S.who:AVCL[S.cl];return n||null};
const gen=n=>/[sßxz]$/.test(n)?n+'’':n+'s';
const ready=()=>!!(sync&&SYNC_URL);
const kidId=n=>sha256('lernstern-kind:'+sync.code+':'+n).slice(0,20);
let P={},pAt=0,pNow=0,err='',busy=false,lastTick=0,cache={},loading={};
let up={};try{up=JSON.parse(localStorage.getItem(UK))||{}}catch(e){}
const saveUp=()=>{try{localStorage.setItem(UK,JSON.stringify(up))}catch(e){}};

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
// Wie lange ist es her, dass das Kind die App offen hatte? (Serverzeit, unabhängig von der Uhr des Geräts)
const ago=n=>{const e=P[kidId(n)];if(!e||!e.s)return null;return Math.max(0,pNow-e.s+(Date.now()-pAt))};
const online=n=>{const a=ago(n);return a!==null&&a<ON};
const agoTxt=a=>a<ON?'ist gerade online':a<3600e3?`war vor ${Math.round(a/60e3)} Min. online`:a<86400e3?`war vor ${Math.round(a/3600e3)} Std. online`:`war vor ${Math.round(a/86400e3)} Tag${a<2*86400e3?'':'en'} online`;

// Eigene Welt hochladen (nur wenn sie sich geändert hat) und melden, dass das Kind online ist
async function tick(force,get){
 if(!ready()||busy||document.hidden)return;
 const me=cur();if(!me)return;
 const body={me:kidId(me)},L=bwMine(me),sig=JSON.stringify(L),u=up[me]||{};
 if(sig!==u.sig&&(L.length||u.sig)&&(force||Date.now()-(u.t||0)>UPGAP)){
  if(sig.length>MAXW)err='gross';else body.w=L;
 }
 if(get)body.get=kidId(get);
 busy=true;lastTick=Date.now();
 try{
  const j=await call(body);
  if(body.w){up[me]={sig,t:Date.now()};saveUp()}
  if(get){const w=j.w&&Array.isArray(j.w.w)?{t:+j.w.t||0,L:bwClean(j.w.w)}:null;cache[get]=w||{t:0,L:null}}
 }catch(e){err=e.message==='alt'?'alt':e.message==='gross'?'gross':'off';if(get&&!cache[get])cache[get]={t:0,L:null}}
 busy=false;
}

// Welt des Geschwisterkinds laden; während des Besuchs alle 30 s auf Neues prüfen
async function load(s,quiet){
 if(loading[s])return;loading[s]=1;
 const old=cache[s]&&cache[s].t;
 await tick(false,s);loading[s]=0;
 if((S.view==='besuch'||S.view==='besuchbau')&&(!quiet||(cache[s]&&cache[s].t!==old)))render();
 else if(S.view==='bauwelt'&&!quiet)render();
}
// Welten des Geschwisterkinds: vom Server, sonst (gleiches Gerät) die auf diesem Gerät gespeicherten
function worldOf(s){
 const c=cache[s];if(c&&c.L&&c.L.length)return {L:c.L,t:c.t,src:'net'};
 const loc=bwClean(bwMine(s));if(loc.length)return {L:loc,t:0,src:'lokal'};
 return null;
}

// Kasten in "Meine Bauwelt"
window.bsBox=function(n){
 const s=sib(n);if(!s)return h('span');
 const box=h('div',{className:'mcardx bsbox'});
 const pic=h('img',{className:'bspic',src:AV[s],alt:'Foto von '+s});
 const w=worldOf(s),a=ready()?ago(s):null;
 let st;
 if(ready()&&err==='alt')st='Der Sync-Server muss noch aktualisiert werden. Frag Mama oder Papa.';
 else if(a!==null)st=(online(s)?'🟢 ':'⚪ ')+s+' '+agoTxt(a)+'.';
 else if(ready())st=err==='off'?'Gerade keine Verbindung.':'Noch nicht online gesehen.';
 else st=w?'':'Damit ihr euch besuchen könnt, richtet ein Elternteil in der Elterneinstellung den Geräte-Sync ein.';
 const txt=h('div',{className:'bstx'},h('b',{textContent:'👫 Besuch bei '+s}),h('br'),h('small',{className:'mut',textContent:st}));
 box.append(h('div',{className:'bshead'},pic,txt));
 const b=btn(`👀 Welt von ${s} ansehen`,()=>go({view:'besuch',cl:S.cl,who:n}),'pri');b.style.width='100%';b.style.marginTop='8px';
 if(ready()||w)box.append(b);
 if(ready()&&!cache[s]&&!loading[s])setTimeout(()=>load(s,true).then(()=>{if(S.view==='bauwelt')render()}),50);
 return box;
};

// Besuchsseiten
window.bsRender=function(app){
 const n=AV[S.who]?S.who:AVCL[S.cl],s=sib(n);
 if(!s){go({view:'bauwelt',cl:S.cl,who:n});return}
 const w=worldOf(s),a=ready()?ago(s):null;
 const status=h('p',{className:'mut',textContent:a!==null?(online(s)?'🟢 ':'⚪ ')+s+' '+agoTxt(a)+'.'+(online(s)?' Was '+s+' baut, siehst du hier nach kurzer Zeit.':''):''});
 if(S.view==='besuch'){
  app.append(btn('← Zurück',()=>go({view:'bauwelt',cl:S.cl,who:n})),
   h('h1',{className:'bsh1'},h('img',{className:'bspic',src:AV[s],alt:'Foto von '+s}),h('span',{textContent:'Zu Besuch bei '+s})),status);
  if(!w){
   app.append(h('p',{style:'text-align:center;margin-top:18px',className:'mut',textContent:ready()&&!cache[s]&&err!=='off'&&err!=='alt'?'Die Welt wird geladen …':err==='alt'?'Der Sync-Server muss noch aktualisiert werden. Frag Mama oder Papa.':err==='off'?'Gerade keine Verbindung. Versuch es gleich noch einmal.':s+' hat noch keine Welt geteilt. Sobald '+s+' die App öffnet und baut, kannst du hier schauen.'}));
  }else{
   app.append(h('p',{className:'mut',textContent:`${w.L.length} Bau${w.L.length>1?'ten':''}. Tippe auf einen Bau, um ihn anzusehen.`}),
    bwVisitGrid(w.L,B=>go({view:'besuchbau',cl:S.cl,who:n,vid:B.id})));
  }
 }else{
  const B=w&&w.L.find(x=>x.id===S.vid);
  if(!B){go({view:'besuch',cl:S.cl,who:n});return}
  const head=h('span',{className:'bwk'},h('img',{className:'bspic sm',src:AV[s],alt:''}),' '+gen(s)+(B.city?' Stadt':' Bau'));
  app.append(btn('← Zurück',()=>go({view:'besuch',cl:S.cl,who:n})),h('h1',{textContent:(B.city?'🏙️ ':'🏰 ')+B.name}),...bwVisitView(B,head),status);
 }
 if(ready()&&!loading[s]&&(!cache[s]||Date.now()-lastTick>LIVE))load(s,!!cache[s]);
};

// Regelmäßig: online melden, eigene Welt hochladen; beim Besuch die andere Welt nachladen
setInterval(()=>{
 if(!ready()||document.hidden)return;
 if(S.view==='besuch'||S.view==='besuchbau'){const n=cur(),s=n&&sib(n);if(s&&(online(s)||!cache[s]))load(s,true);return}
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
st.textContent=`.bsbox{margin-top:12px}.bshead{display:flex;align-items:center;gap:12px}.bspic{width:52px;height:52px;flex:none;border-radius:50%;object-fit:cover;border:3px solid var(--line)}
.bspic.sm{width:30px;height:30px;border-width:2px;vertical-align:middle}.bstx{flex:1;line-height:1.3}.bsh1{display:flex;align-items:center;gap:12px}`;
document.head.append(st);

const ob=window.back;
window.back=()=>{if(S.view==='besuchbau'){go({view:'besuch',cl:S.cl});return true}if(S.view==='besuch'){go({view:'bauwelt',cl:S.cl});return true}return ob?ob():false};
})();
