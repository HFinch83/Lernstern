// Eltern sperren die App von einem anderen Gerät aus (z. B. vom eigenen Handy), je Kind, mit oder ohne Zeit.
// Beide Geräte brauchen denselben Familien-Code. Kein neuer Worker nötig: Die Sperren liegen als Schalter in D.pa/D.pe
// (wie die Pause in motiv.js) unter el<art>_<kind>. pa = zuletzt gesperrt, pe = zuletzt freigegeben, gesperrt bei pa > pe.
(function(){
// Zeit in Schritten von 5 Minuten ab EP: Der Worker lässt nur Zahlen bis 1.000.000 durch (reicht bis 2036)
const EP=Date.UTC(2026,11,1),U=300000,nowU=()=>Math.max(1,Math.floor((Date.now()-EP)/U));
const morgen=t=>{const d=new Date(t);return new Date(d.getFullYear(),d.getMonth(),d.getDate()+1,6).getTime()};
// Art: [Knopf, Ende der Sperre]. Das Ende wird auf volle 5 Minuten aufgerundet.
const ART={
 h:['30 Minuten',v=>EP+(v+7)*U],
 s:['1 Stunde',v=>EP+(v+13)*U],
 m:['Bis morgen, 6 Uhr',v=>morgen(EP+v*U)],
 a:['Bis ich freigebe',()=>Infinity]};
const POLL=30000;
const key=(a,n)=>'el'+a+'_'+n.toLowerCase(),get=(s,k)=>(D[s]||{})[k]||0;
const ende=(a,n)=>{const k=key(a,n),v=get('pa',k);return v>get('pe',k)?ART[a][1](v):0};
// Ende der Sperre in ms, Infinity = bis zur Freigabe, 0 = nicht gesperrt
const bis=n=>{const e=n?Math.max(...Object.keys(ART).map(a=>ende(a,n))):0;return e>Date.now()?e:0};
const put=(s,k,v)=>{D[s]=D[s]||{};D[s][k]=Math.max(get(s,k),v)};
function frei(n){for(const a in ART)if(ende(a,n)){const k=key(a,n);put('pe',k,Math.max(nowU(),get('pa',k)))}}
function sperren(n,a){frei(n);const k=key(a,n);put('pa',k,Math.max(nowU(),get('pe',k)+1))}
window.sperreBis=bis;
// Tage mit einer Sperre „bis morgen“ oder „bis ich freigebe“ kosten keine Münzen. Kurze Sperren zählen nicht als frei.
window.sperreTag=(n,i)=>['m','a'].some(a=>{
 const k=key(a,n),v=get('pa',k),e=get('pe',k);if(!v)return false;
 const t=EP+v*U,end=Math.min(ART[a][1](v)-864e5/2,e>=v?EP+e*U:Infinity);   // „bis 6 Uhr“: der nächste Tag ist nicht mehr frei
 return motDay.idx(t)<=i&&(end===Infinity||i<=motDay.idx(Math.max(t,end)));
});
const uhr=t=>{const d=new Date(t),s=d.toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'})+' Uhr';return d.toDateString()===new Date().toDateString()?s:'morgen, '+s};
const text=n=>bis(n)===Infinity?'bis zur Freigabe':'bis '+uhr(bis(n));
// Texte der Sperr-Seite (gezeichnet in schutz.js)
window.sperreInfo=n=>['Mama oder Papa haben die App gerade gesperrt.',
 bis(n)===Infinity?'Sie geben sie auch wieder frei.':`Sie ist gesperrt ${text(n)}. Danach geht sie von allein wieder auf.`];

// ---------- Sperre ankommen lassen ----------
const sig=()=>KIDS.map(k=>bis(k.name)).join();
let last=sig(),asked=Date.now();
function check(){
 const s=sig();if(s===last)return;last=s;
 const n=window.schutzKind&&schutzKind();
 if(n&&bis(n))go({view:'class',cl:(KIDS.find(k=>k.name===n)||{}).cl,who:n});
 else if(['home','class','pw'].includes(S.view)||S.view==='parent'&&!/^(INPUT|TEXTAREA)$/.test((document.activeElement||{}).tagName))render();
}
// Nur lesen: Ein leerer Abgleich ändert in der Cloud nichts und kostet deshalb keinen Schreibzugriff
async function ask(){
 asked=Date.now();
 if(!sync||!SYNC_URL||syncBusy)return;
 if(S.view==='parent'&&syncDirty())return syncNow();   // Sperre konnte noch nicht gesendet werden
 const code=sync.code,c=new AbortController(),to=setTimeout(()=>c.abort(),10000);
 try{
  const r=await fetch(SYNC_URL+'/sync',{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify({id:sha256('lernstern:'+code),data:{}}),signal:c.signal});
  const d=r.ok&&(await r.json()).data;
  if(!d||!sync||sync.code!==code)return;
  const clean=synced!==null&&!syncDirty();
  for(const s of ['pa','pe'])for(const k in d[s]||{})if(/^el[hsma]_/.test(k))put(s,k,d[s][k]);
  try{localStorage.setItem(DK,JSON.stringify(D))}catch(e){}
  if(clean)synced=JSON.stringify(D);
 }catch(e){}finally{clearTimeout(to)}
 check();
}
setInterval(()=>{if(document.hidden)return;check();if(Date.now()-asked>=POLL)ask()},5000);

// ---------- Elterneinstellung ----------
async function tun(names,a){
 names.forEach(n=>a?sperren(n,a):frei(n));last=sig();saveD();
 const p=syncNow();go({view:'parent'});await p;
}
function stand(){
 if(!sync)return ['no','Der Geräte-Sync ist aus. Die Sperre gilt nur auf diesem Gerät. Richte unten den Geräte-Sync mit dem Familien-Code ein.'];
 if(syncBusy)return ['','… wird gesendet'];
 if(syncDirty())return ['no','Noch nicht gesendet. '+(syncMsg.startsWith('✓')?'Bitte kurz warten.':syncMsg)];
 return ['ok','✓ Gesendet. Ein Gerät mit Internet übernimmt es in weniger als einer Minute.'];
}
window.sperreParent=function(){
 const out=[h('h2',{textContent:'🔒 App sperren',style:'font-size:1.2rem;margin:22px 0 0'}),
  h('p',{className:'mut',textContent:'Gilt auf allen Geräten mit demselben Familien-Code. Sterne, Münzen und Städte bleiben erhalten.'})];
 const names=KIDS.map(k=>k.name);
 const wahl=(ns,wer)=>{const g=h('div',{style:'display:grid;grid-template-columns:1fr 1fr;grid-gap:8px;margin-top:8px'});for(const a in ART){const b=btn(ART[a][0],()=>tun(ns,a));b.setAttribute('aria-label',wer+' sperren: '+ART[a][0]);g.append(b)}return g};
 const auf=(ns,t)=>{const b=btn(t,()=>tun(ns,null),'pri');b.style.cssText='width:100%;margin-top:8px';return b};
 for(const k of KIDS){
  const n=k.name,on=bis(n);
  out.push(h('p',{className:'hi',style:'margin-top:14px;font-weight:700'},h('img',{className:'av-s',src:k.img,alt:''}),h('span',{textContent:n+(on?' · 🔒 gesperrt '+text(n):' · offen')})),
   on?auf([n],`🔓 ${n} freigeben`):wahl([n],n));
 }
 const alle=names.every(bis);
 out.push(h('p',{style:'margin-top:14px;font-weight:700',textContent:'Beide Kinder'}),alle?auf(names,'🔓 Beide freigeben'):wahl(names,'Beide'));
 if(names.some(n=>Object.keys(ART).some(a=>get('pa',key(a,n))))||!sync){const [c,t]=stand();out.push(h('div',{className:'fb '+c,role:'status',textContent:t,style:'margin-top:10px'}))}
 return out;
};
})();
