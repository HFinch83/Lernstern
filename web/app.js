const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const num=(q,a,why)=>({q,a:String(a).replace('.',','),why,type:'num'});
// Mathe wird immer neu erzeugt
const M={
3:[()=>{const a=R(2,10),b=R(2,10);return num(`${a} · ${b} = ?`,a*b,`${a} · ${b} = ${a*b}`)},
 ()=>{const b=R(2,10),c=R(2,10);return num(`${b*c} : ${b} = ?`,c,`Probe: ${c} · ${b} = ${b*c}`)},
 ()=>{const a=R(100,600),b=R(25,399);return num(`${a} + ${b} = ?`,a+b,`Rechne Hunderter, Zehner und Einer einzeln: ${a+b}`)},
 ()=>{const a=R(300,999),b=R(25,299);return num(`${a} − ${b} = ?`,a-b,`Probe: ${a-b} + ${b} = ${a}`)},
 ()=>{const m=R(2,9);return num(`${m} m = ? cm`,m*100,'1 m = 100 cm')},
 ()=>{const p=R(3,9),n=R(2,4);return num(`Ein Buch kostet ${p} €. Du kaufst ${n} Bücher und bezahlst mit 50 €. Wie viel Euro bekommst du zurück?`,50-p*n,`${n} · ${p} € = ${n*p} €, dann 50 € − ${n*p} €`)}],
6:[()=>{const n=R(3,9),a=R(1,n-1),k=R(2,8);return num(`Erweitere: ${a}/${n} = ?/${n*k}`,a*k,`Zähler und Nenner mal ${k}.`)},
 ()=>{const a=R(11,99),b=R(11,99);return num(`${String(a/10).replace('.',',')} + ${String(b/10).replace('.',',')} = ?`,(a+b)/10,'Komma unter Komma schreiben.')},
 ()=>{const p=[10,20,25,50,75][R(0,4)],g=20*R(2,20);return num(`${p} % von ${g} = ?`,g*p/100,`${g} · ${p} : 100 = ${g*p/100}`)},
 ()=>{const n=R(5,12),k=R(2,n-1),g=n*R(3,12);return num(`Wie viel sind ${k}/${n} von ${g}?`,g/n*k,`${g} : ${n} = ${g/n}, dann · ${k}`)},
 ()=>{const a=R(30,90),b=R(30,80);return num(`Ein Dreieck hat die Winkel ${a}° und ${b}°. Wie groß ist der dritte Winkel (in Grad)?`,180-a-b,'Die Winkelsumme im Dreieck ist 180°.')},
 ()=>{const a=R(2,12),b=R(2,12),c=R(2,12);return num(`${a} + ${b} · ${c} = ?`,a+b*c,'Punkt vor Strich.')}]};
const SUB={3:[['m','Mathe'],['d3','Deutsch'],['e3','Englisch'],['s3','Sachunterricht']],
6:[['m','Mathe'],['d6','Deutsch'],['e6','Englisch'],['s6','BNT'],['g6','Geschichte']]};
const N=10,KEY='lernstern-v1';
// Eltern-Passwort (nur als Hash auf dem Gerät gespeichert)
function sha256(msg){
 const b=unescape(encodeURIComponent(msg)),H=[],K=[],l=b.length*8,rr=(x,n)=>(x>>>n)|(x<<(32-n));
 for(let n=2,c=0;c<64;n++){let p=true;for(let d=2;d*d<=n;d++)if(n%d===0){p=false;break}
  if(p){if(c<8)H[c]=Math.floor((Math.sqrt(n)%1)*4294967296)>>>0;K[c]=Math.floor((Math.cbrt(n)%1)*4294967296)>>>0;c++}}
 const w=new Array((((l+64)>>9)<<4)+16).fill(0);
 for(let i=0;i<b.length;i++)w[i>>2]|=b.charCodeAt(i)<<(24-(i%4)*8);
 w[l>>5]|=0x80<<(24-l%32);w[(((l+64)>>9)<<4)+15]=l;
 for(let i=0;i<w.length;i+=16){
  const W=[];let[a,b2,c,d,e,f,g,h]=H;
  for(let t=0;t<64;t++){
   if(t<16)W[t]=w[i+t];
   else{const s0=rr(W[t-15],7)^rr(W[t-15],18)^(W[t-15]>>>3),s1=rr(W[t-2],17)^rr(W[t-2],19)^(W[t-2]>>>10);W[t]=((s1+W[t-7]|0)+(s0+W[t-16]|0))|0}
   const T1=(h+(rr(e,6)^rr(e,11)^rr(e,25))+((e&f)^(~e&g))+K[t]+W[t])|0,T2=((rr(a,2)^rr(a,13)^rr(a,22))+((a&b2)^(a&c)^(b2&c)))|0;
   h=g;g=f;f=e;e=(d+T1)|0;d=c;c=b2;b2=a;a=(T1+T2)|0}
  [a,b2,c,d,e,f,g,h].forEach((x,j)=>H[j]=(H[j]+x)|0)}
 return H.map(x=>(x>>>0).toString(16).padStart(8,'0')).join('');
}
const PWK='lernstern-pw';let pwFail=0,pwLock=0;
function pwGet(){try{return JSON.parse(localStorage.getItem(PWK))}catch(e){return null}}
function pwSet(p){const s=Math.random().toString(36).slice(2)+Date.now();try{localStorage.setItem(PWK,JSON.stringify({s,h:sha256(s+p)}))}catch(e){}}
function pwOk(p){const o=pwGet();return !!o&&sha256(o.s+p)===o.h}
function doReset(key){
 if(!key){const ks=new Set();for(const d in D.e)for(const k in D.e[d])ks.add(k);for(const k of ks)D.b[k]=earnedTotal(k);for(const cl of [3,6])D.ub[cl]=usedTotal(cl)}
 else{const k=key,cl=Number(k[0]);D.b[k]=earnedTotal(k);recompute();const tot=marken(cl).tot,eff=Math.max(0,usedTotal(cl)-(D.ub[cl]||0));if(eff>tot)D.ub[cl]=usedTotal(cl)-tot}
 recompute();saveD();
 if(window.motReset)motReset(key);
}
// Töne (WebAudio, ohne Dateien)
let AC=null,snd=true;try{snd=localStorage.getItem('lernstern-snd')!=='0'}catch(e){}
function sound(ok){
 if(!snd)return;
 try{
  AC=AC||new (window.AudioContext||window.webkitAudioContext)();
  if(AC.state==='suspended')AC.resume();
  const notes=ok?[[660,0,.14,'sine'],[880,.12,.14,'sine'],[1175,.24,.3,'sine']]:[[196,0,.2,'sawtooth'],[147,.18,.35,'sawtooth']];
  for(const [f,t,d,type] of notes){
   const o=AC.createOscillator(),g=AC.createGain(),t0=AC.currentTime+t;
   o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0.0001,t0);
   g.gain.exponentialRampToValueAtTime(ok?.25:.12,t0+.02);g.gain.exponentialRampToValueAtTime(0.0001,t0+d);
   o.connect(g);g.connect(AC.destination);o.start(t0);o.stop(t0+d+.05);
  }
 }catch(e){}
}

// ===== Daten: je Gerät gezählt, Abgleich per Max-Merge =====
const DK='lernstern-v2',DEVK='lernstern-dev',SYNCK='lernstern-sync';
let dev;try{dev=localStorage.getItem(DEVK);if(!dev){dev='d'+Math.random().toString(36).slice(2,10)+Date.now().toString(36);localStorage.setItem(DEVK,dev)}}catch(e){dev='d'+Math.random().toString(36).slice(2,10)}
const mx=(a,b)=>{
 if((a&&typeof a==='object')||(b&&typeof b==='object')){const o={};for(const k of new Set([...Object.keys(a||{}),...Object.keys(b||{})]))o[k]=mx((a||{})[k],(b||{})[k]);return o}
 return Math.max(+a||0,+b||0);
};
let D={e:{},u:{},b:{},ub:{}},stars={};
try{const r=localStorage.getItem(DK);
 if(r)D=mx(D,JSON.parse(r));
 else{const old=JSON.parse(localStorage.getItem(KEY)||'null');if(old){D.e[dev]={};for(const k in old)if(/^[36][a-z0-9]+$/.test(k)&&!/(games|used)$/.test(k))D.e[dev][k]=+old[k]||0}}}catch(e){}
const earnedTotal=k=>{let t=0;for(const d in D.e)t+=D.e[d][k]||0;return t};
const usedTotal=cl=>{let t=0;for(const d in D.u)t+=D.u[d][cl]||0;return t};
function recompute(){stars={};const ks=new Set();for(const d in D.e)for(const k in D.e[d])ks.add(k);for(const k of ks)stars[k]=Math.max(0,earnedTotal(k)-(D.b[k]||0))}
recompute();
function saveD(){try{localStorage.setItem(DK,JSON.stringify(D))}catch(e){}schedSync()}
function addStar(k){(D.e[dev]=D.e[dev]||{})[k]=(D.e[dev][k]||0)+1;recompute();saveD()}
function addUsed(cl){(D.u[dev]=D.u[dev]||{})[cl]=(D.u[dev][cl]||0)+1;saveD()}
// Spielmarken: je 10 Sterne in einem Fach = 1 Marke (Sterne bleiben erhalten)
function marken(cl){
 let tot=0;for(const [id] of SUB[cl])tot+=Math.floor((stars[cl+id]||0)/10);
 const used=Math.min(Math.max(0,usedTotal(cl)-(D.ub[cl]||0)),tot);return {tot,used,avail:tot-used};
}
// Geräte-Sync über einen kleinen Cloudflare-Worker (siehe worker/)
const SYNC_URL=(window.SYNC_URL||'').replace(/\/$/,'');
let sync=null,syncMsg='',syncT=null,syncBusy=false,giftOld=false,motOld=false,dayOld=false,syncDay='';   // syncDay = Tag des letzten geglückten Abgleichs
try{sync=JSON.parse(localStorage.getItem(SYNCK))}catch(e){}
const CODE_AL='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function newCode(){const a=new Uint8Array(20);if(window.crypto&&crypto.getRandomValues)crypto.getRandomValues(a);else a.forEach((_,i)=>a[i]=Math.random()*256);return [...a].map(x=>CODE_AL[x%32]).join('')}
const fmtCode=c=>c.match(/.{4}/g).join('-');
const normCode=x=>x.toUpperCase().replace(/[^A-Z0-9]/g,'');
// base: beim ersten Abgleich nur merken, welche Münz-Geschenke es schon gab (nicht noch einmal gutschreiben)
function setSync(code){sync={code,base:1};try{localStorage.setItem(SYNCK,JSON.stringify(sync))}catch(e){}syncNow()}
// Sparsam hochladen: Cloudflare erlaubt kostenlos nur 1000 Schreibzugriffe am Tag (für alle Geräte zusammen).
// Die erste Änderung geht gleich hoch, danach höchstens jede Minute eine. Nach 150 Uploads dieses Geräts an einem
// Tag (Cloudflare-Tag, UTC) nur noch alle 5, nach 250 alle 20 Minuten. Beim Verlassen der App wird der Rest sofort hochgeladen.
const CNTK='lernstern-uploads',GAPS=[[150,60e3],[250,5*60e3],[Infinity,20*60e3]];
const utcDay=()=>Math.floor(Date.now()/864e5);
let upl={d:0,n:0};try{upl=JSON.parse(localStorage.getItem(CNTK))||upl}catch(e){}
const cloudN=()=>upl.d===utcDay()?upl.n:0;
function cloudCount(){upl={d:utcDay(),n:cloudN()+1};try{localStorage.setItem(CNTK,JSON.stringify(upl))}catch(e){}}
const cloudGap=()=>GAPS.find(g=>cloudN()<g[0])[1];
// Wartezeit bis zum nächsten Upload; in der Elterneinstellung (Geschenke, Zurücksetzen) ohne Pause
const cloudWait=(last,min)=>['parent','pwchg','syncset','preise'].includes(S.view)?min:Math.max(min,last+cloudGap()-Date.now());
let syncAgain=false,syncLast=0,syncDue=0,synced=null;   // synced = zuletzt abgeglichener Stand, null = seit dem Start noch keiner
const syncDirty=()=>JSON.stringify(D)!==synced;
function schedSync(ms){
 if(!sync||!SYNC_URL)return;
 const w=ms||cloudWait(syncLast,2500),due=Date.now()+w;
 if(syncT&&syncDue<=due)return;   // ein früherer Termin bleibt stehen
 clearTimeout(syncT);syncDue=due;syncT=setTimeout(()=>{syncT=null;syncNow()},w);
}
async function syncNow(){
 if(!sync||!SYNC_URL)return;
 // Läuft schon ein Abgleich, wird nach dessen Ende nochmal abgeglichen (sonst geht z. B. ein Zurücksetzen verloren)
 if(syncBusy){syncAgain=true;return}syncBusy=true;
 clearTimeout(syncT);syncT=null;
 const js=JSON.stringify(D),dirty=synced!==null&&js!==synced;if(dirty)syncLast=Date.now();
 let j=null,neuP=false;
 try{
  const c=new AbortController(),to=setTimeout(()=>c.abort(),10000);
  const r=await fetch(SYNC_URL+'/sync',{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify({id:sha256('lernstern:'+sync.code),data:D}),signal:c.signal});
  clearTimeout(to);
  if(!r.ok)throw new Error('http '+r.status);
  j=await r.json();if(dirty&&!j.limit)cloudCount();
  const same=JSON.stringify(D)===js;D=mx(D,j.data);if(same&&!j.limit)synced=JSON.stringify(D);
  recompute();try{localStorage.setItem(DK,JSON.stringify(D))}catch(e){}
  // Münz-Geschenke der Eltern (D.g) braucht den neuen Sync-Worker; ein alter Worker lässt sie weg
  giftOld=!!(j.data&&!('g' in j.data));
  // Level und Abzeichen brauchen den neuen Sync-Worker (Abschnitte lb, bd, bs, aq, aqb)
  motOld=!!(j.data&&!('bd' in j.data));
  // Verpasste Tagesziele werden nur nach einem Abgleich vom selben Tag gebucht (Abschnitte pa, pe und Feld mz im neuen Worker)
  dayOld=!!(j.data&&!('pa' in j.data));syncDay=new Date().toDateString();
  neuP=!!window.Preise&&Preise.apply();   // von den Eltern geänderte Preise, vor dem Buchen in citySync
  if(window.bwGifts)bwGifts(!!sync.base);
  if(window.citySync)citySync();
  if(window.figSync)figSync();
  if(sync.base){delete sync.base;try{localStorage.setItem(SYNCK,JSON.stringify(sync))}catch(e){}}
  syncMsg=j.limit?'Das Tageslimit der Cloud ist erreicht. Alles bleibt auf diesem Gerät gespeichert und wird später abgeglichen.':'✓ Abgeglichen um '+new Date().toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'});
 }catch(e){syncMsg='Kein Abgleich möglich (offline?)'}
 syncBusy=false;
 if(syncAgain){syncAgain=false;schedSync(2500)}
 if(['home','class','games','syncset','parent','bauwelt','badges'].includes(S.view)||neuP&&['bau','topics'].includes(S.view))render();
}
let S={view:'home'};
const KIDS=[{name:'Johannes',cl:6,img:'img/johannes.jpg'},{name:'Alexander',cl:3,img:'img/alexander.jpg'}];
const app=document.getElementById('app');
function h(tag,props={},...kids){const e=Object.assign(document.createElement(tag),props);e.append(...kids);return e}
const figEl=svg=>{const d=h('div',{className:'fig'});d.innerHTML=svg;return d};
// Menge mit Wort: „1 Münze“, „5 Münzen“
const muenzen=n=>n+(n===1?' Münze':' Münzen');
const btn=(text,fn,cls='')=>h('button',{type:'button',textContent:text,onclick:fn,className:cls});
const go=s=>{if(s.view!=='home'&&!s.who)s.who=S.who;if(tm){clearInterval(tm);tm=null}S=s;render()};
const topics=(cl,id)=>Object.keys(id==='m'?MT[cl]:T[id]);
const pool=(id,t)=>t?T[id][t]:Q[id].concat(...Object.values(T[id]));
const wer=()=>AV[S.who]?S.who:AVCL[S.cl];
const istAlt=n=>window.bwOld?bwOld(n):()=>false;   // schon einmal gelöst, siehe bwEarn in bauwelt.js
// Neue Aufgaben kommen zuerst, damit das Tagesziel zu schaffen ist: nur sie bringen etwas
function start(cl,id,name,t){
 const alt=istAlt(wer());
 let qs;
 if(id==='m'){const g=mix(t?MT[cl][t].map(i=>M[cl][i]):M[cl]);const da=new Set(),frei=q=>!alt(q)&&!da.has(q.q+'|'+q.a);
  qs=Array.from({length:N},(_,i)=>{let q=g[i%g.length]();for(let k=1;k<40&&!frei(q);k++)q=g[(i+k)%g.length]();da.add(q.q+'|'+q.a);return q})}
 else{const p=mix(pool(id,t)),old=p.filter(([q,a])=>alt({q,a})),neu=p.filter(x=>!old.includes(x));qs=mix([...neu,...old].slice(0,N)).map(([q,a,x,y,why])=>({q,a,why,opts:mix([a,x,y])}))}
 go({view:'quiz',cl,id,name,t,qs,i:0,right:0,neu:0,input:'',given:null});
}
function answer(v){
 if(S.given!==null||v==='')return;
 const q=S.qs[S.i];
 const ok=q.type==='num'?Number(v.replace(',','.'))===Number(q.a.replace(',','.')):v===q.a;
 S.given=v;S.ok=ok;sound(ok);
 const n=wer();S.old=istAlt(n)(q);
 if(ok)S.right++;
 // Eine wiederholte Aufgabe bringt nichts mehr
 if(!S.old){
  if(ok){S.neu++;addStar(S.cl+S.id);if(window.bwEarn)bwEarn(n,q,S.id)}
  if(window.motAnswer)motAnswer(n,ok,S.cl+S.id);
 }
 render();
}
function next(){S.i++;S.input='';S.given=null;if(S.i>=S.qs.length)S.view='end';render()}
// ===== Spiele =====
let tm=null,tEl=null;
const GAMEV=['mem','blitz','sort','word'];
const GOAL={3:10,6:8};
const GT=cl=>({
 mem:{t:90,txt:'Finde alle 6 Paare in 90 Sekunden.'},
 blitz:{t:60,txt:`Löse ${GOAL[cl]} Aufgaben in 60 Sekunden.`},
 sort:{t:60,txt:'Sortiere 12 Wörter in 60 Sekunden, höchstens 2 Fehler.'},
 word:{t:120,txt:'Löse 5 Wörter in 2 Minuten, höchstens 1 Fehler.'}});
const GAMES={
 3:[['mem','🃏 Englisch-Memory','en3'],['mem','🃏 Mal-Memory','mal3'],['blitz','⚡ Rechenblitz',''],['sort','🧺 Wortarten sortieren','wa3'],['sort','🧺 Tiere sortieren','tier'],['word','🔤 Buchstabensalat','']],
 6:[['mem','🃏 Verben-Memory','vb6'],['mem','🃏 Brüche-Memory','br6'],['blitz','⚡ Rechenblitz',''],['sort','🧺 Antike sortieren','ant6'],['sort','🧺 Tiere sortieren','tier6'],['word','🔤 Buchstabensalat','']]};
const MEM={
 en3:[['dog','Hund'],['cat','Katze'],['red','rot'],['book','Buch'],['apple','Apfel'],['school','Schule'],['mother','Mutter'],['seven','sieben'],['house','Haus'],['water','Wasser']],
 vb6:[['go','went'],['see','saw'],['take','took'],['eat','ate'],['write','wrote'],['buy','bought'],['bring','brought'],['think','thought'],['drive','drove'],['run','ran']],
 br6:[['1/2','50 %'],['1/4','25 %'],['3/4','75 %'],['1/5','20 %'],['1/10','10 %'],['2/5','40 %'],['3/10','30 %'],['1/20','5 %']]};
function memDeck(id){
 if(id==='mal3'){const used=new Set(),out=[];while(out.length<6){const a=R(2,10),b=R(2,10);if(used.has(a*b))continue;used.add(a*b);out.push([`${a} · ${b}`,String(a*b)])}return out}
 return mix(MEM[id]).slice(0,6);
}
const SORT={
 wa3:{Nomen:['Baum','Hund','Freude','Schule','Tisch','Sonne'],Verb:['laufen','malen','springen','lesen','singen','schlafen'],Adjektiv:['schnell','klein','laut','warm','bunt','leise']},
 tier:{Säugetier:['Fuchs','Igel','Reh','Katze'],Vogel:['Amsel','Meise','Storch','Ente'],Insekt:['Biene','Ameise','Schmetterling','Marienkäfer']},
 ant6:{Ägypten:['Pharao','Pyramide','Nil','Hieroglyphen'],Griechenland:['Zeus','Olympia','Athen','Polis'],Rom:['Kolosseum','Limes','Forum','Caesar']},
 tier6:{Säugetier:['Delfin','Fledermaus','Kuh','Wal'],Vogel:['Pinguin','Adler','Storch','Eule'],Fisch:['Hai','Forelle','Karpfen','Lachs']}};
const WORDS={
 3:[['SCHULE','Dort lernst du.'],['KATZE','Ein Haustier, das miaut.'],['SONNE','Sie scheint am Himmel.'],['FAHRRAD','Damit fährst du mit Pedalen.'],['GARTEN','Dort wachsen Blumen und Gemüse.'],['WINTER','Die kälteste Jahreszeit.'],['BLUME','Sie blüht und duftet.'],['APPLE','Englisch: Apfel'],['WATER','Englisch: Wasser'],['HOUSE','Englisch: Haus'],['FRIEND','Englisch: Freund']],
 6:[['ÄQUATOR','Linie, die die Erde in Nord und Süd teilt.'],['PYRAMIDE','Grabmal der Pharaonen.'],['KOLOSSEUM','Großes Theater in Rom.'],['DREIECK','Figur mit drei Ecken.'],['PROZENT','25 % ist ein Viertel.'],['ADJEKTIV','Wiewort.'],['LIBRARY','Englisch: Bücherei'],['TOMORROW','Englisch: morgen'],['BREAKFAST','Englisch: Frühstück'],['YESTERDAY','Englisch: gestern'],['FOTOSYNTHESE','Pflanzen stellen damit Zucker her.']]};
function newQ(cl){
 const gs=M[cl].filter(f=>!f.fig);let q;for(let k=0;k<12;k++){q=gs[R(0,gs.length-1)]();if(q.q.length<=45)break}
 const dec=q.a.includes(','),ans=Number(q.a.replace(',','.')),fmt=v=>dec?String(Math.round(v*10)/10).replace('.',','):String(v);
 const opts=new Set([q.a]),steps=dec?[.1,.2,1]:[1,2,3,10];let guard=0;
 while(opts.size<3&&guard++<80){const v=ans+steps[R(0,steps.length-1)]*(R(0,1)?1:-1);if(v<0)continue;opts.add(fmt(v))}
 return {q:q.q,a:q.a,opts:mix([...opts])};
}
function wnew(w){let l;for(let k=0;k<12;k++){l=mix([...w[0]]);if(l.join('')!==w[0])break}return {tiles:l.map((ch,id)=>({ch,id})),used:[]}}
function timerEl(){const left=Math.max(0,Math.ceil((S.end-Date.now())/1000));tEl=h('span',{className:'stars',textContent:'⏱ '+left+' s'});return tEl}
function gstart(kind,id,title,tries){
 if(tries===undefined){if(marken(S.cl).avail<1)return;addUsed(S.cl);tries=2}
 const base={view:kind,cl:S.cl,who:S.who,title,id,tries,end:Date.now()+GT(S.cl)[kind].t*1000,score:0,err:0};
 if(kind==='mem'){const cards=mix(memDeck(id).flatMap(([a,b],i)=>[{t:a,p:i},{t:b,p:i}]));go({...base,cards,open:[],done:[],moves:0,lock:false})}
 else if(kind==='blitz'){go({...base,q:newQ(S.cl)})}
 else if(kind==='sort'){const cats=Object.keys(SORT[id]),items=mix(cats.flatMap(c=>mix(SORT[id][c]).slice(0,4).map(w=>({w,c}))));go({...base,cats,items,i:0,given:null})}
 else{const ws=mix(WORDS[S.cl]).slice(0,5);go({...base,ws,i:0,...wnew(ws[0]),correct:0,res:null})}
 tm=setInterval(tick,250);
}
function gend(ok,text,quiet){
 const o=S;if(!quiet)sound(ok);
 go({view:'gend',ok,cl:o.cl,who:o.who,kind:o.view,id:o.id,title:o.title,text,tries:ok?0:(o.tries||1)-1});
}
function tick(){
 if(!GAMEV.includes(S.view))return;
 const left=Math.max(0,Math.ceil((S.end-Date.now())/1000));
 if(tEl)tEl.textContent='⏱ '+left+' s';
 if(left<=0)gend(false,'Die Zeit ist abgelaufen.');
}
function mclick(i){
 if(S.lock||S.open.includes(i)||S.done.includes(i))return;
 S.open.push(i);
 if(S.open.length===2){
  S.moves++;const [a,b]=S.open;
  if(S.cards[a].p===S.cards[b].p){
   sound(true);S.done.push(a,b);S.open=[];
   if(S.done.length===S.cards.length){const m=S.moves,st=S;render();setTimeout(()=>{if(S===st)gend(true,`Alle Paare in ${m} Zügen.`,true)},700);return}
  }else{sound(false);S.lock=true;const st=S;setTimeout(()=>{if(S===st){S.open=[];S.lock=false;render()}},800)}
 }
 render();
}
function bans(o){
 if(S.view!=='blitz')return;
 const ok=o===S.q.a;sound(ok);if(ok)S.score++;
 if(S.score>=GOAL[S.cl]){gend(true,`${S.score} Aufgaben richtig gelöst.`,true);return}
 S.q=newQ(S.cl);render();
}
function sclick(c){
 if(S.given!==null)return;
 const ok=c===S.items[S.i].c;S.given=c;sound(ok);if(ok)S.score++;else S.err++;render();
 const st=S;setTimeout(()=>{if(S!==st)return;
  if(S.err>2){gend(false,'Zu viele Fehler.',true);return}
  S.i++;S.given=null;
  if(S.i>=S.items.length)gend(true,`Alle ${S.items.length} Wörter sortiert, ${S.err} Fehler.`,true);else render()},700);
}
function wtile(id){
 if(S.res!==null||S.used.includes(id))return;
 S.used.push(id);
 const word=S.ws[S.i][0];
 if(S.used.length===word.length){
  const built=S.used.map(u=>S.tiles.find(t=>t.id===u).ch).join(''),ok=built===word;
  sound(ok);if(ok)S.correct++;else S.err++;S.res=ok?'ok':'no';render();
  const st=S;setTimeout(()=>{if(S!==st)return;
   if(S.err>=2){gend(false,'Zu viele Fehler.',true);return}
   S.i++;
   if(S.i>=S.ws.length)gend(true,`${S.correct} von ${S.ws.length} Wörtern richtig.`,true);
   else{Object.assign(S,wnew(S.ws[S.i]),{res:null});render()}},ok?800:1600);
  return;
 }
 render();
}
function wback(){if(S.res!==null)return;S.used.pop();render()}
function render(){
 if(window.schutzVor&&schutzVor())return;   // Profil gesperrt (schutz.js)
 const list=h('div',{className:'list'});app.replaceChildren();
 if(S.view==='home'){
  const mk=(name,cl,src)=>{const b=h('button',{type:'button',onclick:()=>go({view:'class',cl,who:name})});b.append(h('img',{className:'av',src,alt:'Foto von '+name}),h('span',{textContent:(window.schutzGesperrt&&schutzGesperrt(name)?'🔒 ':'')+name}));if(window.motKid)b.append(motKid(name));
   // Eigener Knopf: lädt den neuesten Stand aus der Cloud (Sterne, Tagesziel, Münz-Geschenke)
   const r=h('button',{type:'button',className:'kidref',style:'width:100%;padding:8px;font-size:1rem;margin-top:6px',textContent:'⟳ Aktualisieren',onclick:async e=>{e.stopPropagation();if(!sync){r.textContent='Geräte-Sync ist aus';return}r.disabled=true;r.textContent='… lädt';await syncNow();r.disabled=false;r.textContent=syncMsg.startsWith('✓')?'✓ aktuell':'Kein Abgleich möglich'}});
   const w=h('div',{className:'kidw'});w.append(b,r);return w};
  const who=h('div',{className:'who'},...KIDS.map(k=>mk(k.name,k.cl,k.img)));
  list.append(btn(snd?'🔊 Ton an':'🔇 Ton aus',()=>{snd=!snd;try{localStorage.setItem('lernstern-snd',snd?'1':'0')}catch(e){}if(snd)sound(true);render()}));
  list.append(btn('👪 Elterneinstellung'+(window.schutzNeu&&schutzNeu()?' 🔔':''),()=>go({view:'pw'})));
  app.append(h('h1',{textContent:'⭐ Hallo und willkommen bei Lernstern!'}),h('p',{textContent:'Wer ist gerade dabei zu lernen?'}),who,list,h('p',{className:'credit',textContent:'von Dr W. T. B. de Sousa entwickelt'}));
 }else if(S.view==='class'){
  const kid=KIDS.find(k=>k.name===S.who)||KIDS.find(k=>k.cl===S.cl);
  for(const [id,name] of [...SUB[S.cl],['games','🎮 Spiele']]){
   const isG=id==='games',b=btn('',()=>go(isG?{view:'games',cl:S.cl}:{view:'topics',cl:S.cl,id,name}),'row');
   b.append(h('span',{textContent:name}),h('span',{className:'stars',textContent:isG?'🎟 '+marken(S.cl).avail:'★ '+(stars[S.cl+id]||0)}));
   list.append(b)}
  if(kid&&window.figRow)list.append(figRow(kid.name));
  if(kid&&window.bwRow)list.append(bwRow(kid.name));
  app.append(btn('← Wechseln',()=>go({view:'home'})),h('h1',{className:'hi'},...(kid?[h('img',{className:'av-s',src:kid.img,alt:'Foto von '+kid.name})]:[]),h('span',{textContent:`Hallo ${kid?kid.name:''}!`})),h('p',{className:'mut',textContent:`Klasse ${S.cl} · Was möchtest du üben?`}));
  if(kid&&window.bwMissed){const m=bwMissed(kid.name);if(m)app.append(m)}
  if(kid&&window.bwRobbed)app.append(...bwRobbed(kid.name));
  if(kid&&window.bwMail)app.append(...bwMail(kid.name));
  if(kid&&window.motClass)app.append(motClass(kid.name));
  app.append(list);
 }else if(S.view==='topics'){
  const {cl,id,name}=S,alt=istAlt(wer()),fertig=t=>id!=='m'&&pool(id,t).every(([q,a])=>alt({q,a}))?' ✓':'';   // ✓ = alles schon gelöst
  list.append(btn('Alles gemischt'+fertig(),()=>start(cl,id,name),'pri'),...topics(cl,id).map(t=>{const b=btn(t+fertig(t),()=>start(cl,id,name,t));if(!window.hasExpl||!hasExpl(cl,id,t))return b;
   const v=btn('🎬',()=>go({view:'explain',cl,id,name,t,key:cl+'|'+id+'|'+t,k:0}));v.setAttribute('aria-label','Erklärung ansehen: '+t);v.style.minWidth='54px';b.style.flex='1';return h('div',{className:'subj'},b,v)}));
  app.append(btn('← Zurück',()=>go({view:'class',cl})),h('h1',{textContent:name}),...(window.bwPer?[h('p',{className:'mut',textContent:`🪙 Jede neue richtige Antwort bringt ${muenzen(bwPer(id))}.`})]:[]),list);
 }else if(S.view==='figur'){
  figRender(app);
 }else if(S.view==='figlib'){
  figLibRender(app);
 }else if(S.view==='bauwelt'){
  bwLibRender(app);
 }else if(S.view==='bau'){
  bwRender(app);
 }else if(S.view==='post'){
  bwPostRender(app);
 }else if(S.view==='werkstatt'){
  bwShopRender(app);
 }else if(S.view==='besuch'||S.view==='besuchbau'){
  if(window.bsRender)bsRender(app);
 }else if(S.view==='badges'){
  badgesRender(app);
 }else if(S.view==='explain'){
  exRender(app);
 }else if(S.view==='games'){
  const mk2=marken(S.cl),gt=GT(S.cl);
  for(const [kind,title,id] of GAMES[S.cl]){
   const b=btn('',()=>gstart(kind,id,title),'row');b.disabled=mk2.avail<1;
   b.append(h('span',{},title,h('br'),h('small',{className:'mut',textContent:gt[kind].txt})),h('span',{className:'mut',textContent:mk2.avail<1?'🔒':'▶'}));list.append(b)}
  const prog=SUB[S.cl].map(([id,name])=>`${name} ${stars[S.cl+id]||0}`).join(' · ');
  app.append(btn('← Zurück',()=>go({view:'class',cl:S.cl})),h('h1',{textContent:'🎮 Spiele'}),
   h('p',{textContent:mk2.avail>0?`🎟 Du hast ${mk2.avail} Spielmarke${mk2.avail>1?'n':''}. Ein Spiel kostet 1 Marke und gibt dir 2 Versuche.`:'🔒 Sammle 10 ★ in einem Fach, dann bekommst du eine Spielmarke. Eine Marke = 1 Spiel mit 2 Versuchen.'}),
   h('p',{className:'mut',textContent:'Deine Sterne: '+prog}),list);
 }else if(S.view==='mem'){
  const g=h('div',{className:'mgrid'});
  S.cards.forEach((c,i)=>{const done=S.done.includes(i),show=done||S.open.includes(i),b=btn(show?c.t:'❓',()=>mclick(i),done?'mcard ok':'mcard');b.setAttribute('aria-label',show?c.t:'verdeckte Karte');g.append(b)});
  app.append(btn('✕ Aufgeben',()=>go({view:'games',cl:S.cl})),h('h1',{textContent:S.title}),h('p',{className:'mut'},timerEl(),` · Züge: ${S.moves} · Versuch ${3-S.tries} von 2`),g);
 }else if(S.view==='blitz'){
  for(const o of S.q.opts)list.append(btn(o,()=>bans(o)));
  app.append(btn('✕ Aufgeben',()=>go({view:'games',cl:S.cl})),h('p',{className:'mut'},timerEl(),` · Richtig: ${S.score} von ${GOAL[S.cl]} · Versuch ${3-S.tries} von 2`),h('div',{className:'q',textContent:S.q.q}),list);
 }else if(S.view==='sort'){
  const it=S.items[S.i];
  for(const c of S.cats){const b=btn(c,()=>sclick(c),S.given===null?'':(c===it.c?'ok':c===S.given?'no':''));b.disabled=S.given!==null;list.append(b)}
  const w=h('div',{className:'q',textContent:it.w});w.style.textAlign='center';w.style.fontSize='1.8rem';
  app.append(btn('✕ Aufgeben',()=>go({view:'games',cl:S.cl})),h('p',{className:'mut'},timerEl(),` · Wort ${S.i+1} von ${S.items.length} · Fehler: ${S.err} von 2 erlaubt · Versuch ${3-S.tries} von 2`),w,h('p',{textContent:'Wohin gehört es?'}),list);
 }else if(S.view==='word'){
  const w=S.ws[S.i],arr=S.used.map(u=>S.tiles.find(t=>t.id===u).ch);while(arr.length<w[0].length)arr.push('_');
  const t=h('div',{className:'tiles'});
  S.tiles.forEach(x=>{const b=btn(x.ch,()=>wtile(x.id),'tile');b.disabled=S.used.includes(x.id)||S.res!==null;t.append(b)});
  const d=h('div',{className:'disp'+(S.res?(S.res==='ok'?' ok':' no'):''),textContent:arr.join(' ')});d.style.fontSize='1.3rem';
  const del=btn('⌫ Zurück',wback);del.style.width='100%';del.style.marginTop='10px';
  app.append(btn('✕ Aufgeben',()=>go({view:'games',cl:S.cl})),h('p',{className:'mut'},timerEl(),` · Wort ${S.i+1} von ${S.ws.length} · Fehler: ${S.err} von 1 erlaubt · Versuch ${3-S.tries} von 2`),h('div',{className:'q',textContent:'💡 '+w[1]}),d,t);
  if(S.res==='no')app.append(h('p',{textContent:'Richtig: '+w[0]}));
  app.append(del);
 }else if(S.view==='gend'){
  if(S.ok){
   list.append(btn('Zur Spieleliste',()=>go({view:'games',cl:S.cl}),'pri'));
   app.append(h('h1',{textContent:'🎉 Geschafft!'}),h('p',{textContent:S.title+': '+S.text}),list);
  }else if(S.tries>0){
   list.append(btn('Nochmal versuchen',()=>gstart(S.kind,S.id,S.title,S.tries),'pri'),btn('Aufgeben',()=>go({view:'games',cl:S.cl})));
   app.append(h('h1',{textContent:'⏰ Nicht geschafft'}),h('p',{textContent:S.text}),h('p',{textContent:`Du hast noch ${S.tries} Versuch.`}),list);
  }else{
   list.append(btn('Zur Spieleliste',()=>go({view:'games',cl:S.cl}),'pri'));
   app.append(h('h1',{textContent:'Leider nicht geschafft'}),h('p',{textContent:S.text}),h('p',{textContent:'Sammle wieder 10 ★ in einem Fach für eine neue Spielmarke.'}),list);
  }
 }else if(S.view==='syncset'){
  const parts=[btn('← Elterneinstellung',()=>go({view:'parent'})),h('h1',{textContent:'☁ Geräte-Sync'})];
  if(!SYNC_URL){parts.push(h('p',{textContent:'Der Sync-Server ist in dieser Version noch nicht eingetragen.'}))}
  else if(sync){
   const c=h('div',{className:'q',textContent:fmtCode(sync.code)});c.style.textAlign='center';c.style.fontWeight='700';c.style.userSelect='all';
   parts.push(h('p',{textContent:'Dieses Gerät ist verbunden. Gib auf anderen Geräten diesen Familien-Code ein:'}),c,h('p',{className:'mut',textContent:syncMsg||'Noch nicht abgeglichen.'}));
   if(motOld)parts.push(h('p',{className:'mut',textContent:'Hinweis: Der Sync-Server ist noch die alte Version. Level und Abzeichen gleichen sich erst aus, wenn er aktualisiert ist.'}));
   list.append(btn('Jetzt abgleichen',async()=>{await syncNow();render()},'pri'),btn('Sync auf diesem Gerät ausschalten',()=>{sync=null;try{localStorage.removeItem(SYNCK)}catch(e){}render()}));
   parts.push(list);
  }else{
   const inp=h('input',{type:'text',autocapitalize:'characters',autocomplete:'off',placeholder:'Code von einem anderen Gerät'});
   list.append(btn('Neuen Familien-Code erzeugen',()=>{setSync(newCode());S.m='';render()},'pri'));
   parts.push(h('p',{textContent:'Erstes Gerät? Erzeuge einen Familien-Code. Auf jedem weiteren Gerät gibst du denselben Code ein.'}),list,h('p',{textContent:'Oder mit vorhandenem Code verbinden:'}),inp);
   if(S.m)parts.push(h('div',{className:'fb no',role:'alert',textContent:S.m}));
   parts.push(btn('Mit Code verbinden',()=>{const c=normCode(inp.value);if(c.length!==20||[...c].some(ch=>!CODE_AL.includes(ch))){S.m='Der Code ist nicht gültig (20 Zeichen).';render();return}S.m='';setSync(c);render()}));
  }
  app.append(...parts);
 }else if(S.view==='pw'){
  // Eingang zur Elterneinstellung (beim ersten Mal wird das Passwort festgelegt)
  const has=!!pwGet();
  // Ohne Eltern-Passwort könnte das Kind hier selbst eines festlegen und sich freigeben
  if(!has&&window.sperreBis&&KIDS.some(k=>sperreBis(k.name))){
   app.append(btn('← Zurück',()=>go({view:'home'})),h('h1',{textContent:'🔒 Elterneinstellung'}),h('p',{textContent:'Die App ist gesperrt und auf diesem Gerät gibt es noch kein Eltern-Passwort. Bitte auf dem Gerät der Eltern freigeben.'}));return}
  const i1=h('input',{type:'password',autocomplete:'off',placeholder:has?'Eltern-Passwort':'Neues Eltern-Passwort (mind. 4 Zeichen)'});
  const i2=h('input',{type:'password',autocomplete:'off',placeholder:'Passwort wiederholen'});
  const fail=m=>{S.err=m;render()};
  const submit=()=>{
   if(Date.now()<pwLock)return fail('Zu viele Versuche. Bitte eine Minute warten.');
   const p=i1.value;
   if(has){if(!pwOk(p)){if(++pwFail>=3){pwFail=0;pwLock=Date.now()+60000}return fail('Falsches Passwort.')}}
   else{if(p.length<4)return fail('Mindestens 4 Zeichen.');if(p!==i2.value)return fail('Die Passwörter sind nicht gleich.');pwSet(p)}
   pwFail=0;go({view:'parent'});
  };
  i1.onkeydown=e=>{if(e.key==='Enter'){has?submit():i2.focus()}};i2.onkeydown=e=>{if(e.key==='Enter')submit()};
  app.append(btn('← Abbrechen',()=>go({view:'home'})),h('h1',{textContent:'🔒 Elterneinstellung'}),
   h('p',{textContent:has?'Bitte das Eltern-Passwort eingeben.':'Lege einmalig ein Eltern-Passwort fest. Damit kommst du später in die Elterneinstellung.'}),i1);
  if(!has)app.append(i2);
  if(S.err)app.append(h('div',{className:'fb no',role:'alert',textContent:S.err}));
  const ok=btn(has?'Öffnen':'Passwort speichern',submit,'pri');ok.style.width='100%';ok.style.marginTop='8px';app.append(ok);
  setTimeout(()=>i1.focus(),0);
 }else if(S.view==='parent'){
  // Elternbereich: Geräte-Sync, Sterne zurücksetzen, Passwort ändern
  const sec=t=>h('h2',{textContent:t,style:'font-size:1.2rem;margin:22px 0 0'});
  const ask=(key,label)=>go({view:'parent',cf:{key,label}});
  const parts=[btn('← Fertig',()=>go({view:'home'})),h('h1',{textContent:'👪 Elterneinstellung'})];
  if(S.done)parts.push(h('div',{className:'fb ok',role:'status',textContent:S.done}));
  if(window.sperreParent)parts.push(...sperreParent());
  if(window.schutzParent)parts.push(...schutzParent());
  if(window.lernParent)parts.push(...lernParent());
  parts.push(sec('☁ Geräte-Sync'),h('div',{className:'list'},btn(sync?'Verbunden · '+(syncMsg||'noch nicht abgeglichen'):'Geräte-Sync einrichten',()=>go({view:'syncset',m:''}),'row')));
  parts.push(sec('⭐ Sterne zurücksetzen'),h('p',{className:'mut',textContent:'Setzt die Sterne auf 0. Die Spielmarken passen sich an. Das Level sinkt mit. Heute in diesem Fach beantwortete Fragen zählen nicht mehr fürs Tagesziel.'}));
  if(S.cf){
   const box=h('div',{className:'fb no',role:'alert'},h('p',{textContent:`Wirklich ${S.cf.label} auf 0 setzen? Das kann man nicht rückgängig machen.`}));
   const row=h('div',{className:'subj'},btn('Ja, zurücksetzen',()=>{doReset(S.cf.key);go({view:'parent',done:`✓ ${S.cf.label[0].toUpperCase()+S.cf.label.slice(1)} wurden zurückgesetzt.`})},'pri'),btn('Abbrechen',()=>go({view:'parent'})));
   row.style.marginTop='8px';box.append(row);parts.push(box);
  }else{
   for(const k of KIDS){
    const l=h('div',{className:'list'});
    for(const [id,name] of SUB[k.cl]){const b=btn('',()=>ask(k.cl+id,`die Sterne von ${k.name} in ${name}`),'row');b.append(h('span',{textContent:name}),h('span',{className:'stars',textContent:'★ '+(stars[k.cl+id]||0)+' ↺'}));l.append(b)}
    parts.push(h('p',{className:'hi',style:'margin-top:14px;font-weight:700'},h('img',{className:'av-s',src:k.img,alt:''}),h('span',{textContent:`${k.name} · Klasse ${k.cl}`})),l);
   }
   const all=btn('Alle Sterne beider Kinder zurücksetzen',()=>ask(null,'alle Sterne beider Kinder'),'no');all.style.width='100%';all.style.marginTop='12px';parts.push(all);
  }
  if(window.Preise)parts.push(...Preise.parent());
  if(window.motParent)parts.push(...motParent());
  if(window.bwParent)parts.push(...bwParent());
  if(window.animParent)parts.push(...animParent());
  if(window.toneParent)parts.push(...toneParent());
  parts.push(sec('🔑 Passwort'),h('div',{className:'list'},btn('Eltern-Passwort ändern',()=>go({view:'pwchg'}),'row')));
  app.append(...parts);
 }else if(S.view==='preise'){
  Preise.page(app);
 }else if(S.view==='pwchg'){
  const i1=h('input',{type:'password',autocomplete:'off',placeholder:'Neues Passwort (mind. 4 Zeichen)'});
  const i2=h('input',{type:'password',autocomplete:'off',placeholder:'Neues Passwort wiederholen'});
  const submit=()=>{const p=i1.value;if(p.length<4){S.err='Mindestens 4 Zeichen.';render();return}if(p!==i2.value){S.err='Die Passwörter sind nicht gleich.';render();return}pwSet(p);go({view:'parent',done:'✓ Neues Passwort gespeichert.'})};
  i1.onkeydown=e=>{if(e.key==='Enter')i2.focus()};i2.onkeydown=e=>{if(e.key==='Enter')submit()};
  app.append(btn('← Abbrechen',()=>go({view:'parent'})),h('h1',{textContent:'🔑 Passwort ändern'}),i1,i2);
  if(S.err)app.append(h('div',{className:'fb no',role:'alert',textContent:S.err}));
  const ok=btn('Speichern',submit,'pri');ok.style.width='100%';ok.style.marginTop='8px';app.append(ok);
 }else if(S.view==='quiz'){
  const q=S.qs[S.i],done=S.given!==null;
  app.append(btn('✕ Beenden',()=>go({view:'class',cl:S.cl})),h('p',{className:'mut',textContent:`${S.name} · Frage ${S.i+1} von ${S.qs.length} · ★ ${S.neu}`}),h('div',{className:'q'},q.q,...(q.fig?[figEl(q.fig)]:[])));
  if(q.type==='num'){
   app.append(h('div',{className:'disp'+(done?(S.ok?' ok':' no'):''),textContent:S.input}));
   if(!done){const pad=h('div',{className:'pad'});
    for(const k of ['1','2','3','4','5','6','7','8','9',',','0','⌫'])pad.append(btn(k,()=>press(k)));
    const okb=btn('Prüfen',()=>answer(S.input),'pri');okb.style.gridColumn='1/-1';pad.append(okb);app.append(pad)}
  }else{
   for(const o of q.opts){const b=btn(o,()=>answer(o),done?(o===q.a?'ok':o===S.given?'no':''):'');b.disabled=done;list.append(b)}
   app.append(list);
  }
  if(done){const f=h('div',{className:'fb '+(S.ok?'ok':'no')},h('p',{textContent:S.ok?'Richtig! 🎉':`Noch nicht. Richtig ist: ${q.a}`}),h('p',{textContent:q.why}));
   const kid=AV[S.who]?S.who:AVCL[S.cl];
   if(S.feelI!==S.i){S.feelI=S.i;S.feel=kid&&window.motFeel?motFeel(kid,S.ok,S.i*3+S.right,Math.random()):(window.motMouse&&motMouse(S.ok,S.i*3+S.right))}
   if(S.old)f.append(h('p',{className:'mut',textContent:'🔁 Diese Aufgabe hast du schon einmal gelöst. Wiederholen ist gute Übung, zählt aber nicht noch einmal.'}));
   if(S.feel)f.append(S.feel);
   const n=btn('Weiter →',next,'pri');n.style.width='100%';f.setAttribute('role','status');app.append(f,n)}
 }else{
  list.append(btn('Noch eine Runde',()=>start(S.cl,S.id,S.name,S.t),'pri'),btn('Anderes Fach',()=>go({view:'class',cl:S.cl})));
  app.append(h('h1',{textContent:`${S.right} von ${S.qs.length} richtig`}),h('p',{textContent:S.right>=8?'Super gemacht! 🏆':S.right>=5?'Gut! Übung macht den Meister. 💪':'Dranbleiben – beim nächsten Mal klappt mehr. 🌱'}));
  if(S.me===undefined)S.me=window.motEnd?motEnd(AV[S.who]?S.who:AVCL[S.cl],S.neu,S.qs.length):[];app.append(...S.me);
  if(S.nw===undefined){const n=AV[S.who]?S.who:AVCL[S.cl],t=figStars(n);S.nw=figNew(n,t-S.neu,t)}if(S.nw)app.append(S.nw);
  if(S.bwn===undefined)S.bwn=window.bwEndNote?bwEndNote(AV[S.who]?S.who:AVCL[S.cl],S.neu,S.id):null;if(S.bwn)app.append(S.bwn);
  if(S.neu<S.right)app.append(h('p',{className:'mut',textContent:S.neu?`🔁 ${S.right-S.neu} davon ${S.right-S.neu>1?'waren Wiederholungen und zählen':'war eine Wiederholung und zählt'} nicht noch einmal.`:'🔁 Das waren alles Wiederholungen. Neue Aufgaben findest du immer in Mathe bei „Alles gemischt“.'}));
  app.append(list);
 }
 badge();if(window.onRender)onRender();
}
// Avatar des Kindes, das gerade lernt, immer oben rechts
const AV={Johannes:'img/johannes.jpg',Alexander:'img/alexander.jpg'},AVCL={6:'Johannes',3:'Alexander'};
function badge(){
 if(['home','pw','parent','pwchg','syncset','preise'].includes(S.view)||app.querySelector('.av-s'))return;const n=AV[S.who]?S.who:AVCL[S.cl];if(!n)return;
 app.append(h('img',{className:'badge',src:AV[n],alt:'Foto von '+n,title:n}));
}
function press(k){
 if(S.view!=='quiz'||S.given!==null)return;
 if(k==='⌫')S.input=S.input.slice(0,-1);
 else if(S.input.length<7&&!(k===','&&(S.input===''||S.input.includes(','))))S.input+=k;
 render();
}
addEventListener('keydown',e=>{
 if(S.view!=='quiz'||S.qs[S.i].type!=='num')return;
 if(/^[0-9,]$/.test(e.key))press(e.key);else if(e.key==='Backspace')press('⌫');
 else if(e.key==='Enter'&&S.given===null){e.preventDefault();answer(S.input)}
});
window.claude?.hot?.snapshot(()=>S);
const boot=d=>{if(d&&d.view)S=GAMEV.includes(d.view)?{view:'games',cl:d.cl,who:d.who}:['pw','parent','pwchg','syncset','preise'].includes(d.view)?{view:'home'}:d;render();setTimeout(syncNow,600)};
document.addEventListener('visibilitychange',()=>{
 if(!document.hidden){if(window.bwDays)bwDays();syncNow();return}
 // App wird verlassen: Rest gleich hochladen, damit das nächste Gerät alles hat
 if(!sync||!SYNC_URL)return;
 const free=last=>cloudN()<300||Date.now()-last>cloudGap();
 if(syncDirty()&&free(syncLast))syncNow();
 if(window.cityFlush)cityFlush(free);
 if(window.figFlush)figFlush(free);
});addEventListener('online',syncNow);
function boot2(){window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data)}
// Zurück-Taste in der Android-App
window.back=()=>{if(S.view==='home')return false;if(S.view==='pw'||S.view==='parent'){go({view:'home'});return true}if(S.view==='syncset'||S.view==='pwchg'){go({view:'parent'});return true}if(S.view==='preise'){Preise.raus();return true}if(S.view==='figur'){go({view:'figlib',cl:S.cl});return true}if(S.view==='figlib'||S.view==='badges'){go({view:'class',cl:S.cl});return true}if(GAMEV.includes(S.view)||S.view==='gend'){go({view:'games',cl:S.cl});return true}if(S.view==='games'){go({view:'class',cl:S.cl});return true}go(S.view==='class'?{view:'home'}:S.view==='topics'?{view:'class',cl:S.cl}:{view:'topics',cl:S.cl,id:S.id,name:S.name});return true};
