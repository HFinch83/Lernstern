// Vorlese-Stimme: liest Aufgabe, Antworten, Rückmeldung und Erklärungen vor.
// In der Android-App über die Sprachausgabe des Geräts (window.LernTTS), im Browser über die Web Speech API.
(function(){
const st=document.createElement('style');
st.textContent=`.say{float:right;min-width:48px;min-height:48px;padding:6px 10px;margin:-8px -8px 6px 10px;font-size:1.3rem;line-height:1}
.say.on{background:var(--acc);border-color:var(--acc);color:#fff}
.sayrow{display:flex;justify-content:flex-end}.sayrow .say{float:none;margin:0}`;
document.head.append(st);

const NAT=window.LernTTS;
const WEB=!NAT&&'speechSynthesis' in window;
if(!NAT&&!WEB){window.onRender=null;return}

// --- Text so umschreiben, dass die Stimme ihn gut vorliest ---
const EIN=['','ein','zwei','drei','vier','fünf','sechs','sieben','acht','neun'],
 ZEHN=['zehn','elf','zwölf','dreizehn','vierzehn','fünfzehn','sechzehn','siebzehn','achtzehn','neunzehn'],
 ZIG=['','','zwanzig','dreißig','vierzig','fünfzig','sechzig','siebzig','achtzig','neunzig'];
const wort=n=>n===100?'hundert':n<10?EIN[n]:n<20?ZEHN[n-10]:(n%10?EIN[n%10]+'und':'')+ZIG[Math.floor(n/10)];
// Nenner als Wort: 4 → Viertel, 21 → Einundzwanzigstel
function nenner(n){
 const w={3:'drittel',7:'siebtel',8:'achtel'}[n]||(n<20?wort(n)+'tel':wort(n)+'stel');
 return w[0].toUpperCase()+w.slice(1);
}
const SYM={'?':'Fragezeichen','!':'Ausrufezeichen',',':'Komma','.':'Punkt',':':'Doppelpunkt',';':'Semikolon','-':'Bindestrich'};
function bruch(z,n){
 n=+n;if(!(n>=2&&n<=100))return `${z==='?'?'wie viel':z} geteilt durch ${n}`;
 if(n===2)return z==='?'?'wie viele Halbe':z==='1'?'ein halb':`${z} Halbe`;
 return `${z==='?'?'wie viele':z==='1'?'ein':z} ${nenner(n)}`;
}
function clean(t){
 return String(t)
  .replace(/\p{Extended_Pictographic}|\uFE0F/gu,'')
  .replace(/[„“”"«»]/g,'')
  .replace(/_{2,}/g,' Lücke ')
  .replace(/(\d+|\?)\s*\/\s*(\d+)/g,(_,z,n)=>bruch(z,n))
  .replace(/(\d)\s*:\s*(?=\d)/g,'$1 geteilt durch ')
  .replace(/\s*[·×]\s*/g,' mal ')
  .replace(/\s*−\s*/g,' minus ')
  .replace(/\s*\+\s*/g,' plus ')
  .replace(/=\s*\?\s*$/,' gleich wie viel?')
  .replace(/(^|[\s,(])\?(?=\s|$|[,.)])/g,'$1wie viel')
  .replace(/\s*=\s*/g,' gleich ')
  .replace(/\s*%/g,' Prozent').replace(/°/g,' Grad').replace(/€/g,' Euro')
  .replace(/\bcm³/g,'Kubikzentimeter').replace(/\bm³/g,'Kubikmeter').replace(/\bkm²/g,'Quadratkilometer').replace(/\bcm²/g,'Quadratzentimeter').replace(/\bm²/g,'Quadratmeter')
  .replace(/(\d|viel|in)\s*cm\b/g,'$1 Zentimeter').replace(/(\d|viel|in)\s*mm\b/g,'$1 Millimeter').replace(/(\d|viel|in)\s*km\b/g,'$1 Kilometer')
  .replace(/(\d|viel|in)\s*kg\b/g,'$1 Kilogramm').replace(/(\d|viel|in)\s*m\b/g,'$1 Meter').replace(/(\d|viel|in)\s*g\b/g,'$1 Gramm')
  .replace(/\s{2,}/g,' ').trim();
}
const opt=o=>SYM[String(o).trim()]||clean(o);
function liste(a){a=a.map(opt);return a.length>1?a.slice(0,-1).join('; ')+'; oder '+a[a.length-1]:a[0]||''}

// --- Sprechen ---
let speaking=false,lastKey='',danach=null;   // danach = Aufruf nach dem Satz (Film in lektion.js)
function voice(){const v=speechSynthesis.getVoices();return v.find(x=>/^de[-_]DE/i.test(x.lang))||v.find(x=>/^de/i.test(x.lang))}
let akt=null;
function speak(text){
 stop();speaking=true;mark();
 if(NAT){NAT.speak(text);return}
 const u=new SpeechSynthesisUtterance(text);u.lang='de-DE';u.rate=.9;const v=voice();if(v)u.voice=v;
 u.onend=u.onerror=()=>{if(u===akt)window.ttsDone()};akt=u;   // ein abgebrochener Satz meldet sich noch, zählt aber nicht
 speechSynthesis.speak(u);
}
function stop(){danach=null;akt=null;if(NAT)NAT.stop();else speechSynthesis.cancel();speaking=false;mark()}
const fertig=err=>{const f=danach;danach=null;speaking=false;mark();if(f)f(err)};
window.ttsDone=()=>fertig();
window.ttsErr=()=>{fertig(true);alertMsg('Auf diesem Gerät ist keine deutsche Stimme installiert. Sie lässt sich in den Android-Einstellungen unter „Sprachausgabe“ nachladen.')};
function alertMsg(m){if(document.querySelector('.saymsg'))return;const p=h('div',{className:'fb no saymsg',role:'alert',textContent:m});app.append(p)}
function mark(){document.querySelectorAll('.say').forEach(b=>{b.classList.toggle('on',speaking&&b.dataset.k===cur);b.textContent=speaking&&b.dataset.k===cur?'⏹':'🔊'})}
let cur='';
function sayBtn(k,label,getText){
 const b=btn('🔊',()=>{if(speaking&&cur===k){stop();return}cur=k;speak(getText())},'say');
 b.dataset.k=k;b.setAttribute('aria-label',label);return b;
}

// Text der aktuellen Aufgabe
function aufgabe(){
 const q=S.qs[S.i];let t=clean(q.q);
 if(q.opts)t+=' . Antworten: '+liste(q.opts)+'.';
 return t;
}
function rueck(){
 const q=S.qs[S.i];
 return (S.ok?'Richtig!':'Noch nicht. Richtig ist: '+opt(q.a)+'.')+' '+clean(q.why||'');
}

// Wird nach jedem Neuzeichnen aufgerufen (siehe render in app.js)
window.onRender=function(){
 const key=S.view+'|'+(S.i??'')+'|'+(S.k??'')+'|'+(S.given!==null&&S.given!==undefined?1:0);
 if(key!==lastKey){if(speaking)stop();lastKey=key}
 if(S.view==='quiz'){
  const box=app.querySelector('.q');if(box)box.prepend(sayBtn('q','Aufgabe vorlesen',aufgabe));
  const fb=app.querySelector('.fb');if(fb){const r=h('div',{className:'sayrow'},sayBtn('fb','Erklärung vorlesen',rueck));fb.prepend(r)}
 }
 mark();
};
window.sayText=(t,f)=>{cur='lek';speak(clean(t));danach=f};
window.sayBtn=sayBtn;window.sayStop=()=>{if(speaking)stop()}; // Vorlesen im Zoo (bauwelt.js)
window.sayClean=clean; // für Tests
})();
