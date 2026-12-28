// Börse: Aktien von fünf ausgedachten Firmen, eine je Fach. Die Kurse hängen nur davon ab, was beide Kinder zusammen lernen.
// Kurse werden nirgends gespeichert, sondern auf jedem Gerät aus Daten berechnet, die der Abgleich ohnehin überträgt: den
// Büchern der gelösten Aufgaben beider Kinder (BS.pd in bauwelt.js) und den geschafften Tageszielen (motiv.js). Sie ändern sich
// deshalb mit jeder neuen Aufgabe und kosten keinen einzigen Schreibzugriff in der Cloud.
// Käufe und Verkäufe stehen als eigene Einträge mit im Buch BS.pd des Kindes (packen und lesen unten). So liegen sie mit den
// Münzen in einem Stand, werden beim Zusammenführen zweier Geräte genau einmal gezählt und brauchen keinen neuen Worker.
(function(){
// f = Fächer ohne Klasse. Käufe merken sich die Stelle in dieser Liste, deshalb neue Firmen nur hinten anfügen (höchstens 8)
const FIRMEN=[
 {id:'m',f:['m'],name:'Rechenbank',fach:'Mathe'},
 {id:'d',f:['d'],name:'Wortverlag',fach:'Deutsch'},
 {id:'e',f:['e'],name:'Weltreisen',fach:'Englisch'},
 {id:'s',f:['s'],name:'Tierpark AG',fach:'Sachunterricht und BNT'},
 {id:'g',f:['g','geo'],name:'Entdecker AG',fach:'Geschichte und Geografie'}];
// ---------- Kurse ----------
// Ein Kurs liegt immer zwischen LO und HI. Jede neue gelöste Aufgabe hebt ihn, ab VOLL Aufgaben am Tag nicht mehr. Weit oben steigt
// er langsamer. Jede Nacht sinkt er um RUHE, für jedes Kind mit verpasstem Tagesziel noch einmal um FEHLT (Anteil des Abstands zu LO).
// So steigt er höchstens um 10 % am Tag und fällt höchstens um 10 %. Gewinne bleiben klein gegen die Münzen für Aufgaben.
const LO=20,HI=80,BASIS=40,VOLL=15,PLUS=.1,RUHE=.03,FEHLT=.05;
const START=2551;    // erster Handelstag: 26.12.2026 (Tage seit 2020 wie in motiv.js), davor gibt es kein Buch der Aufgaben
const ZIELT=55;      // verpasste Ziele zählen so viele Tage lang, ältere Tagesziele löscht der Sync-Server nach 60 Tagen
const MAXA=5;        // höchstens so viele Aktien je Firma und Kind
const MAXH=10;       // höchstens so viele Käufe und Verkäufe je Kind und Tag, damit das Buch klein bleibt
const auf=(k,n)=>k+PLUS*Math.min(1,n/VOLL)*k*(HI-k)/(HI-LO);
const ab=(k,fehlt)=>LO+(k-LO)*(1-RUHE)*(1-FEHLT)**fehlt;
// Neue gelöste Aufgaben je Kind, Firma und Tag
function gelernt(){
 return KIDS.map(({name:n})=>{
  const je=FIRMEN.map(()=>({}));
  for(const [k,v] of bwBuch(n)){
   if(istHandel(v))continue;
   const f=bwFach(k);if(!f)continue;   // Lektionen zählen nicht
   const i=FIRMEN.findIndex(x=>x.f.includes(f.replace(/\d+$/,'')));if(i>=0)je[i][v]=(je[i][v]||0)+1}
  return je});
}
// {tage:[Tag…], k:[[Kurs am Ende jedes Tages…] je Firma], heute:[neue Aufgaben heute je Kind je Firma]}. Der letzte Wert ist der Kurs von jetzt
function kurse(){
 const T=motDay.today(),G=gelernt(),ziel=KIDS.map(k=>motDay.goals(k.name)),k=FIRMEN.map(()=>[BASIS]),tage=[START-1];
 const n=(i,t)=>G.reduce((a,g)=>a+(g[i][t]||0),0);
 for(let t=START;t<=T;t++){
  const j=t-1,fehlt=j<START||j<T-ZIELT?0:KIDS.filter((x,i)=>!ziel[i].has(j)&&!motDay.paused(x.name,j)).length;
  FIRMEN.forEach((f,i)=>{const L=k[i];let v=L[L.length-1];if(t>START)v=ab(v,fehlt);L.push(auf(v,n(i,t)))});
  tage.push(t);
 }
 return {tage,k,heute:G.map(g=>g.map(x=>x[T]||0))};
}
const preis=(K,i)=>Math.round(K.k[i][K.k[i].length-1]);
const gestern=(K,i)=>Math.round(K.k[i][Math.max(0,K.k[i].length-2)]);

// ---------- Käufe und Verkäufe im Buch BS.pd ----------
// Ein Eintrag im Buch hat 5 Zeichen Schlüssel (30 Bit) und 3 Zeichen Wert (18 Bit). Bei Aufgaben ist der Wert der Tag, immer unter 2^17.
// Beim Handel ist er 2^17 + verkauft (1 Bit) + Firma (3 Bit) + Tag (13 Bit). Schlüssel: Anzahl (4), Preis (8), Minute des Tages (11), Zufall (7).
const HB=131072,istHandel=v=>v>=HB;
const packen=o=>[(o.n*256+o.p)*262144+o.min*128+R(0,127),HB+(o.ab?65536:0)+o.i*8192+o.tag];
function lesen(k,v){const s=bwUn64(k);return {n:Math.floor(s/67108864),p:Math.floor(s/262144)%256,min:Math.floor(s/128)%2048,ab:Math.floor(v/65536)%2===1,i:Math.floor(v/8192)%8,tag:v%8192,k}}
const wert=(k,v)=>{const o=lesen(k,v);return o.n*o.p*(o.ab?1:-1)};   // so viele Münzen hat der Handel gebracht
const reihe=(a,b)=>a.tag-b.tag||a.min-b.min||a.ab-b.ab;
const handel=buch=>[...buch].filter(([,v])=>istHandel(v)).map(([k,v])=>lesen(k,v)).sort(reihe);
// Haben zwei Geräte ohne Internet dieselben Aktien verkauft, gilt der Verkauf nur einmal: L = zusammengeführtes Buch, C = Buch der Cloud.
// Überzählige Verkäufe dieses Geräts verschwinden aus L. Gibt die Münzen zurück, die dafür wieder weg müssen.
function heilen(L,C){
 const H=handel(L);let back=0;
 FIRMEN.forEach((f,i)=>{let da=0;for(const o of H)if(o.i===i)da+=o.ab?-o.n:o.n;
  for(const o of H.slice().reverse()){if(da>=0)break;if(o.i===i&&o.ab&&!C.has(o.k)){L.delete(o.k);da+=o.n;back+=o.n*o.p}}});
 return back;
}
// Depot eines Kindes: je Firma {n: Aktien, ek: dafür bezahlt}, dazu Gewinn aus Verkäufen und Zahl der Käufe und Verkäufe heute
function depot(n){
 const H=handel(bwBuch(n)),d=FIRMEN.map(()=>({n:0,ek:0})),T=motDay.today();let plus=0;
 for(const o of H){const x=d[o.i];if(!x)continue;
  if(!o.ab){x.n+=o.n;x.ek+=o.n*o.p;continue}
  const m=Math.min(o.n,x.n),ek=x.n?x.ek*m/x.n:0;x.n-=m;x.ek-=ek;plus+=o.n*o.p-ek}
 return {d,H,plus:Math.round(plus),heute:H.filter(o=>o.tag===T).length};
}
const aus=()=>motSchalter.on('boerse');
const LT='Aktien und Börse',lektionFertig=n=>lekFertig(n,(KIDS.find(k=>k.name===n)||{}).cl,'boerse',LT);
// Warum geht der Handel gerade nicht? '' = er geht
function sperre(n,D0,x,p,verkauf){
 if(D0.heute>=MAXH)return `Heute hast du schon ${MAXH} Mal gehandelt. Morgen geht es weiter.`;
 if(verkauf)return x.n?'':'Du hast noch keine Aktie dieser Firma.';
 if(x.n>=MAXA)return `Mehr als ${MAXA} Aktien einer Firma gehen nicht. Verteile deine Münzen lieber auf mehrere Firmen.`;
 return bwCash(n)<p?`Eine Aktie kostet ${muenzen(p)}. Du hast ${muenzen(bwCash(n))}.`:'';
}
function handeln(n,i,z,verkauf,p){
 const x=depot(n),d=new Date();
 // Der Kurs kann sich seit dem Zeichnen durch einen Abgleich geändert haben: dann erst den neuen Preis zeigen
 if(aus()||!lektionFertig(n)||preis(kurse(),i)!==p){go({view:'boerse',cl:S.cl,who:n,fa:i,msg:'Der Kurs hat sich gerade geändert. Schau noch einmal hin.'});return}
 if(sperre(n,x,x.d[i],p,verkauf)||z<1||(verkauf?z>x.d[i].n:z>MAXA-x.d[i].n||z*p>bwCash(n)))return;
 bwHandel(n,()=>packen({n:z,p,i,ab:verkauf,tag:motDay.today(),min:d.getHours()*60+d.getMinutes()}),(verkauf?1:-1)*z*p);
 sound(true);
 go({view:'boerse',cl:S.cl,who:n,fa:i,ok:verkauf?`✓ Verkauft: ${aktien(z)} für ${muenzen(z*p)}.`:`✓ Gekauft: ${aktien(z)} für ${muenzen(z*p)}.`});
}

// ---------- Anzeige ----------
const aktien=n=>n+(n===1?' Aktie':' Aktien'),vz=v=>(v>0?'+':v<0?'−':'')+Math.abs(v);
const datum=t=>new Date(Date.UTC(2020,0,1)+t*864e5).toLocaleDateString('de-DE',{day:'numeric',month:'numeric',timeZone:'UTC'});
// Veränderung mit Pfeil, Farbe ist nie das einzige Zeichen
const trend=(v,zusatz='')=>{const e=h('span',{className:'bo-tr '+(v>0?'rauf':v<0?'runter':'')});if(v)e.append(sym(v>0?'trending-up':'trending-down'),' ');e.append((v?vz(v):'gleich')+zusatz);return e};
const TAGE=30;
// Linie der letzten Tage. Der Finger (oder die Pfeiltasten) zeigt Tag und Kurs
function diagramm(K,i){
 const a=Math.max(0,K.tage.length-TAGE),t=K.tage.slice(a),k=K.k[i].slice(a).map(Math.round),W=360,H=190,l=30,r=34,o=14,u=26,n=k.length;
 const lo=Math.floor((Math.min(...k)-2)/10)*10,hi=Math.ceil((Math.max(...k)+2)/10)*10,X=j=>l+j/(n-1)*(W-l-r),Y=v=>o+(hi-v)/(hi-lo)*(H-o-u);
 const name=j=>j===n-1?'jetzt':t[j]<START?'Start':datum(t[j]);
 let s='';for(let v=lo;v<=hi;v+=hi-lo>30?20:10)s+=`<line class="g" x1="${l}" x2="${W-r}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${l-6}" y="${Y(v)+4}" text-anchor="end">${v}</text>`;
 const p=k.map((v,j)=>`${X(j).toFixed(1)} ${Y(v).toFixed(1)}`).join('L');
 s+=`<text x="${l}" y="${H-6}">${name(0)}</text><text x="${W-r}" y="${H-6}" text-anchor="end">jetzt</text>`+
  `<path class="fl" d="M${p}L${X(n-1)} ${H-u}L${l} ${H-u}Z"/><path class="li" d="M${p}"/><line class="z" y1="${o}" y2="${H-u}"/><circle class="pt" r="5"/><text class="w" x="${X(n-1)+9}" y="${Y(k[n-1])+5}">${k[n-1]}</text>`;
 const e=h('div',{className:'bo-dia'}),info=h('p',{className:'bo-info'});
 e.innerHTML=`<svg viewBox="0 0 ${W} ${H}" tabindex="0" role="slider" aria-label="Kurs von ${FIRMEN[i].name}" aria-valuemin="0" aria-valuemax="${n-1}">${s}</svg>`;
 const v=e.firstChild,z=v.querySelector('.z'),pt=v.querySelector('.pt');let j=n-1;
 const zeig=x=>{j=Math.max(0,Math.min(n-1,x));for(const q of ['x1','x2'])z.setAttribute(q,X(j));z.style.display=j===n-1?'none':'';pt.setAttribute('cx',X(j));pt.setAttribute('cy',Y(k[j]));
  info.replaceChildren(h('b',{textContent:muenzen(k[j])}),' '+name(j));v.setAttribute('aria-valuenow',j);v.setAttribute('aria-valuetext',`${name(j)}: ${muenzen(k[j])}`)};
 const wo=ev=>{const b=v.getBoundingClientRect();zeig(Math.round(((ev.clientX-b.left)/b.width*W-l)/(W-l-r)*(n-1)))};
 v.onpointerdown=v.onpointermove=wo;v.onpointerleave=()=>zeig(n-1);
 v.onkeydown=ev=>{const d={ArrowLeft:-1,ArrowRight:1}[ev.key];if(d){ev.preventDefault();zeig(j+d)}};
 zeig(n-1);return h('div',{},info,e);
}
const wertVon=(K,x)=>x.d.reduce((a,y,i)=>a+y.n*preis(K,i),0);
// Bezahlt für die Aktien im Besitz. Je Firma gerundet, damit die Summe zu den einzelnen Firmen passt
const offen=x=>x.d.reduce((a,y)=>a+Math.round(y.ek),0);
// Gewinn oder Verlust, wenn das Kind jetzt verkauft: Wort und Münzen, z. B. „Gewinn“ und „+6 Münzen“
const gvWort=g=>g>0?'Gewinn':g<0?'Verlust':'Gewinn und Verlust';
const gvZahl=g=>{const e=h('span',{className:'bo-tr '+(g>0?'rauf':g<0?'runter':'')});if(g)e.append(sym(g>0?'trending-up':'trending-down'),' ');e.append((g>0?'+':g<0?'−':'')+muenzen(Math.abs(g)));return e};

function liste(n){
 const K=kurse(),x=depot(n),w=wertVon(K,x),fertig=lektionFertig(n),cl=S.cl||(KIDS.find(k=>k.name===n)||{}).cl,L=h('div',{className:'list faecher'}),out=[];
 out.push(h('div',{className:'bo-kopf'},h('div',{},h('span',{textContent:'Deine Aktien'}),h('b',{textContent:muenzen(w)}),h('small',{textContent:w?`bezahlt: ${muenzen(offen(x))}`:'noch keine gekauft'})),
  h('div',{},h('span',{textContent:'Stadtkasse'}),h('b',{textContent:muenzen(bwCash(n))})),
  ...(w?[h('div',{className:'bo-gv'},h('span',{textContent:gvWort(w-offen(x))+' im Moment'}),gvZahl(w-offen(x)))]:[])));
 if(!fertig){const b=btn('🎓 Lektion starten',()=>lekStart(cl,'boerse','Börse',LT),'pri');b.style.width='100%';
  out.push(h('div',{className:'mcardx'},h('p',{textContent:`Bevor du Aktien kaufen kannst, zeigt dir eine kurze Lektion, wie die Börse geht. Dafür bekommst du ${muenzen(bwLekM)}.`}),b))}
 FIRMEN.forEach((f,i)=>{
  const p=preis(K,i),y=x.d[i],g=y.n*p-Math.round(y.ek),b=h('button',{type:'button',className:'row',onclick:()=>{go({view:'boerse',cl:S.cl,who:n,fa:i});scrollTo(0,0)}});
  b.append(fachSym(f.id),h('span',{className:'fn'},f.name,h('small',{className:'mut',textContent:f.fach+(y.n?` · du hast ${aktien(y.n)}`:'')}),...(y.n?[h('small',{},gvWort(g)+': ',gvZahl(g))]:[])),h('span',{className:'bo-pr'},h('b',{textContent:'🪙 '+p}),trend(p-gestern(K,i),' heute')));
  L.append(b)});
 out.push(L);
 const je=KIDS.map((k,i)=>[k.name,K.heute[i].reduce((a,b)=>a+b,0)]);
 out.push(h('h2',{className:'bo-h',textContent:'So bewegen sich die Kurse'}),
  h('p',{textContent:`Heute neu gelöst: ${je.map(([a,b])=>`${a} ${b}`).join(', ')}.`}),
  h('p',{className:'mut',textContent:'Jede neue richtige Aufgabe von euch beiden hebt den Kurs der Firma, die zum Fach gehört. Über Nacht sinken alle Kurse ein wenig. Verpasst einer von euch sein Tagesziel, sinken sie stärker.'}));
 if(fertig)out.push(btn('🎬 Lektion noch einmal ansehen',()=>lekStart(cl,'boerse','Börse',LT),'bo-lek'));
 return out;
}
function firma(n,i){
 const K=kurse(),x=depot(n),y=x.d[i],p=preis(K,i),f=FIRMEN[i],out=[],kann=v=>sperre(n,x,y,p,v);
 const je=KIDS.map((k,j)=>[k.name,K.heute[j][i]]).filter(([a])=>SUB[(KIDS.find(k=>k.name===a)||{}).cl].some(([id])=>f.f.includes(id.replace(/\d+$/,''))));
 if(S.ok)out.push(h('div',{className:'fb ok',role:'status',textContent:S.ok}));
 if(S.msg)out.push(h('div',{className:'fb no',role:'alert',textContent:S.msg}));
 out.push(h('p',{className:'mut',textContent:'Gehört zum Fach '+f.fach}),h('div',{className:'mcardx'},diagramm(K,i),h('p',{},trend(p-gestern(K,i),' seit gestern'))),
  h('p',{textContent:`Heute neu gelöst: ${je.map(([a,b])=>`${a} ${b}`).join(', ')}.`}));
 const g=y.n*p-Math.round(y.ek);
 const zeile=(a,b,c='')=>h('div',{className:'bo-z '+c},h('span',{textContent:a}),typeof b==='string'?h('span',{textContent:b}):b);
 out.push(h('div',{className:'mcardx'},h('b',{textContent:y.n?`Du hast ${aktien(y.n)}`:'Du hast noch keine Aktie'}),
  ...(y.n?[zeile('Bezahlt',muenzen(Math.round(y.ek))),zeile('Jetzt wert',muenzen(y.n*p)),zeile(gvWort(g)+' im Moment',gvZahl(g),'bo-gv'),
   h('p',{className:'mut klein',textContent:g?`Den ${gvWort(g)} machst du erst, wenn du verkaufst. Bis dahin kann er sich noch ändern.`:'Du bekommst gerade genau so viel, wie du bezahlt hast.'})]:[])));
 if(!lektionFertig(n)){const b=btn('🎓 Zuerst die kurze Lektion',()=>lekStart(S.cl||(KIDS.find(k=>k.name===n)||{}).cl,'boerse','Börse',LT),'pri');b.style.width='100%';b.style.marginTop='12px';out.push(b);return out}
 if(S.tun){   // Anzahl wählen und bestätigen
  const v=S.tun==='ab',max=v?y.n:Math.min(MAXA-y.n,Math.floor(bwCash(n)/p));
  if(!kann(v)&&max>0){
   const z=Math.max(1,Math.min(max,S.z||1)),setz=d=>{S.z=z+d;S.ok=S.msg='';render()},vg=z=>z*p-Math.round(y.ek*z/y.n),m=btn('－',()=>setz(-1)),q=btn('＋',()=>setz(1));m.disabled=z<=1;q.disabled=z>=max;m.setAttribute('aria-label','eine weniger');q.setAttribute('aria-label','eine mehr');
   const ja=btn(`${v?'Verkaufen für':'Kaufen für'} ${muenzen(z*p)}`,()=>handeln(n,i,z,v,p),'pri');
   out.push(h('div',{className:'mcardx'},h('b',{textContent:v?'Wie viele verkaufen?':'Wie viele kaufen?'}),h('div',{className:'bo-zahl'},m,h('b',{textContent:z}),q),
    h('p',{className:'mut',textContent:v?`Danach hast du ${muenzen(bwCash(n)+z*p)} in der Stadtkasse.`:`Danach bleiben dir ${muenzen(bwCash(n)-z*p)} in der Stadtkasse. Der Kurs kann auch fallen.`}),
    ...(v?[h('p',{},gvWort(vg(z))+' dabei: ',gvZahl(vg(z)))]:[]),
    h('div',{className:'bo-zwei'},btn('Abbrechen',()=>go({view:'boerse',cl:S.cl,who:n,fa:i})),ja)));
   return out}
 }
 const k=btn('Kaufen',()=>go({view:'boerse',cl:S.cl,who:n,fa:i,tun:'an'}),'pri'),v=btn('Verkaufen',()=>go({view:'boerse',cl:S.cl,who:n,fa:i,tun:'ab'}));
 k.disabled=!!kann(false);v.disabled=!!kann(true);
 out.push(h('div',{className:'bo-zwei'},v,k));
 const warum=kann(false);
 if(warum)out.push(h('p',{className:'mut',textContent:warum}));
 out.push(h('p',{className:'mut klein',textContent:`Höchstens ${MAXA} Aktien je Firma.${x.heute<MAXH?` Noch ${MAXH-x.heute} Käufe oder Verkäufe heute möglich.`:''}`}));
 return out;
}
function page(app){
 const n=wer(),zu=S.fa!==undefined;
 if(aus()){app.append(btn('← Zurück',()=>go({view:'class',cl:S.cl,who:n})),h('h1',{textContent:'Börse'}),h('p',{textContent:'Die Börse hat gerade geschlossen. Deine Aktien bleiben dir erhalten.'}));return}
 app.append(btn('← Zurück',()=>window.back()),h('h1',{textContent:zu?FIRMEN[S.fa].name:'Börse'}),...(zu?firma(n,S.fa):liste(n)));
}
const ob=window.back;
window.back=()=>{
 if(S.view==='lektion'&&S.id==='boerse'){go({view:'boerse',cl:S.cl,who:S.who});return true}
 if(S.view!=='boerse')return ob?ob():false;
 go(S.fa!==undefined?S.tun?{view:'boerse',cl:S.cl,who:S.who,fa:S.fa}:{view:'boerse',cl:S.cl,who:S.who}:{view:'class',cl:S.cl,who:S.who});return true;
};

// ---------- Elterneinstellung ----------
function parent(){
 const K=kurse(),out=[h('h2',{textContent:'📈 Börse',style:'font-size:1.2rem;margin:22px 0 0'}),
  h('p',{className:'mut',textContent:`Die Kinder können Münzen in fünf ausgedachte Firmen stecken, eine je Fach. Die Kurse steigen mit jeder neuen Aufgabe, die eines der Kinder löst, und sinken über Nacht und bei verpassten Tageszielen. Ein Kurs ändert sich höchstens um etwa 10 % am Tag und bleibt zwischen ${LO} und ${HI} Münzen. Jedes Kind hat höchstens ${MAXA} Aktien je Firma. Kredite und Handel zwischen den Kindern gibt es nicht. Beim Ausschalten behalten die Kinder ihre Aktien, können aber nichts kaufen oder verkaufen.`}),
  h('div',{className:'list',style:'margin-top:4px'},btn(aus()?'Börse: aus':'Börse: an',()=>{motSchalter.set('boerse',!aus());render()},'row'))];
 for(const k of KIDS){
  const x=depot(k.name),w=wertVon(K,x),box=h('div',{className:'mcardx'},h('p',{className:'hi',style:'font-weight:700'},h('img',{className:'av-s',src:k.img,alt:''}),h('span',{textContent:`${k.name} · ${w?`Aktien für ${muenzen(w)}`:'keine Aktien'}`})));
  x.d.forEach((y,i)=>{if(y.n)box.append(h('div',{className:'bo-z'},h('span',{textContent:`${FIRMEN[i].name}: ${aktien(y.n)}`}),h('span',{},muenzen(y.n*preis(K,i))+' ',trend(y.n*preis(K,i)-Math.round(y.ek)))))});
  if(x.H.length){
   box.append(h('div',{className:'bo-z'},h('span',{textContent:'Gewinn und Verlust insgesamt'}),trend(x.plus+w-offen(x))));
   const d=h('details',{},h('summary',{textContent:'Letzte Käufe und Verkäufe'}));
   for(const o of x.H.slice(-10).reverse())if(FIRMEN[o.i])d.append(h('div',{className:'bo-z'},h('span',{textContent:`${datum(o.tag)} · ${FIRMEN[o.i].name}`}),h('span',{textContent:`${o.n} ${o.ab?'verkauft':'gekauft'} für ${o.n*o.p}`})));
   box.append(d)}
  out.push(box)}
 return out;
}

// ---------- Lektion ----------
const {O,B,G,ROT,t,r,l,b}=BILD;
const linie=(pts,c,d)=>`<path class="draw" style="--d:${d}s" d="M${pts}" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
const achsen=l(40,20,40,160,.1)+l(40,160,330,160,.1);
const LEKTION={
 f:[['Eine Firma braucht Geld, zum Beispiel für ein neues Haus. Sie teilt sich in viele kleine Teile auf und verkauft sie. Ein solcher Teil heißt Aktie.',
   b([0,1,2,3].map(i=>[0,1].map(j=>r(90+i*46,45+j*46,42,42,i===2&&j===0?O:B,.3+(i+j)*.2,.75)).join('')).join('')+t(180,170,'1 Teil = 1 Aktie',2,{z:24,c:O}))],
  ['Der Preis einer Aktie heißt Kurs. Er ändert sich. Bei uns steigt er, wenn ihr beide neue Aufgaben löst.',
   b(achsen+linie('45 140L100 125L155 128L210 90L265 70L320 40',G,.6)+t(120,50,'Kurs steigt',1.8,{z:22,c:G}))],
  ['Der Kurs kann auch fallen, zum Beispiel wenn ihr eure Tagesziele verpasst. Dann ist deine Aktie weniger wert als vorher. Das nennt man Risiko.',
   b(achsen+linie('45 45L100 60L155 58L210 95L265 110L320 140',ROT,.6)+t(235,50,'Kurs fällt',1.8,{z:22,c:ROT}))],
  ['Stecke nie alle Münzen in eine Firma. Verteile sie auf mehrere. Fällt ein Kurs, können die anderen das ausgleichen. Das heißt streuen.',
   b([[60,B],[150,O],[240,G]].map(([x,c],i)=>r(x,60,64,64,c,.4+i*.5,.8)+t(x+32,99,'🪙',.6+i*.5,{z:26})).join('')+t(180,165,'verteilen = streuen',2.2,{z:24}))]],
 mm:{w:'sortier',a:'Was passiert mit dem Kurs der Rechenbank? Lege jede Karte in die richtige Kiste.',boxes:['Kurs steigt','Kurs fällt'],
  items:[['Ihr löst 10 neue Matheaufgaben',0],['Beide verpassen das Tagesziel',1],['Dein Bruder übt Mathe',0],['Eine Woche lang rechnet niemand',1]],
  tipp:'Neue Matheaufgaben heben den Kurs. Es zählt, was ihr beide löst.',gut:'Lernt ihr viel Neues, steigt der Kurs. Lernt ihr nichts, fällt er.'},
 m:['Aktie = Teil einer Firma<br>Kurs = Preis der Aktie','Kurse steigen und fallen. Kaufe nur mit Münzen, die du gerade nicht brauchst, und verteile sie auf mehrere Firmen.'],
 p:[[0,'Denk an die letzte Szene im Film: Fällt ein Kurs, können andere ihn ausgleichen.'],[1,'Rechne: Was hast du bezahlt, und was bekommst du jetzt?']],
 fragen:[['Du hast 200 Münzen. Was ist weniger riskant?','Auf mehrere Firmen verteilen','Alles in eine Firma stecken','Alles in die teuerste Firma stecken','Verteilen heißt streuen. Fällt ein Kurs, ist nicht alles betroffen.'],
  ['Du kaufst eine Aktie für 40 Münzen. Der Kurs fällt auf 35. Du verkaufst. Was ist passiert?','Du hast 5 Münzen verloren','Du hast 5 Münzen gewonnen','Es ist nichts passiert','40 − 35 = 5. Solange du nicht verkaufst, kann der Kurs wieder steigen oder weiter fallen.']],
 ende:['Zur Börse',()=>go({view:'boerse',cl:S.cl,who:S.who})]};
for(const cl of [3,6])lekAdd(cl,'boerse',LT,LEKTION);

document.head.append(h('style',{textContent:`
.bo-kopf{display:grid;grid-template-columns:1fr 1fr;gap:14px;background:var(--soft);border-radius:24px;padding:18px}.bo-kopf span,.bo-kopf b,.bo-kopf small{display:block}.bo-kopf b{font-size:1.35rem}.bo-kopf .bo-tr{font-size:.9rem}
.bo-tr{font-weight:650;color:var(--mut);white-space:nowrap}.bo-kopf .bo-tr{white-space:normal}.bo-tr.rauf{color:var(--ok)}.bo-tr.runter{color:var(--no)}.bo-kopf .bo-tr .ic,.bo-tr .ic{display:inline-block}
.bo-kopf .bo-gv{grid-column:1/-1;border-top:1px solid var(--line);padding-top:12px}.bo-kopf .bo-gv .bo-tr{font-size:1.6rem}.bo-z.bo-gv{font-weight:700;align-items:baseline}.bo-z.bo-gv .bo-tr{font-size:1.35rem}
.bo-pr{text-align:right}.bo-pr b{display:block}.bo-pr .bo-tr{font-size:.85rem}
.bo-h{font-size:1.15rem;margin:24px 0 4px}.bo-lek{width:100%;margin-top:14px}
.bo-dia svg{display:block;width:100%;touch-action:pan-y;outline-offset:4px}.bo-dia text{font-size:12px;fill:var(--mut);font-family:inherit}.bo-dia .w{font-size:15px;font-weight:700;fill:var(--ink)}
.bo-dia .g{stroke:var(--line);stroke-width:1}.bo-dia .li{fill:none;stroke:var(--acc);stroke-width:2;stroke-linejoin:round;stroke-linecap:round}.bo-dia .fl{fill:var(--acc);opacity:.1}.bo-dia .z{stroke:var(--mut);stroke-width:1}.bo-dia .pt{fill:var(--acc);stroke:var(--card);stroke-width:2}
.bo-info{margin:0 0 6px;color:var(--mut)}.bo-info b{font-size:1.5rem;color:var(--ink);margin-right:4px}
.bo-zwei{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}.bo-zwei button:disabled{opacity:.45}
.bo-zahl{display:flex;align-items:center;justify-content:center;gap:22px;margin:10px 0}.bo-zahl b{font-size:2rem;min-width:44px;text-align:center}.bo-zahl button{width:60px}.bo-zahl button:disabled{opacity:.4}
.bo-z{display:flex;justify-content:space-between;gap:12px;padding:6px 0;border-top:1px solid var(--line)}.bo-z span:last-child{text-align:right}.mcardx details summary{padding:12px 0 6px;cursor:pointer;color:var(--mut)}`}));
window.Boerse={page,parent,aus,istHandel,wert,heilen,kurse,depot,preis,FIRMEN,modell:{auf,ab,BASIS}};
})();
