// Nur in der Windows-App: läuft vor der Web-App (siehe Lernstern.cs).
(function(){
// --- Stimmen von Windows (gleiche Schnittstelle wie in der Android-App) ---
const stimme=re=>{const v=speechSynthesis.getVoices();for(const r of re){const x=v.find(y=>r.test(y.lang));if(x)return x}return null};
const DE=[/^de[-_]DE/i,/^de/i],EN=[/^en[-_]GB/i,/^en[-_]US/i,/^en/i];
let nr=0;
function sprich(text,re,rate,ende){   // ende(true) = fertig, ende(false) = keine passende Stimme
 const id=++nr;let n=0;
 // Direkt nach dem Start ist die Liste der Stimmen noch leer: bis zu 2 Sekunden warten
 (function warten(){
  if(id!==nr)return;
  const v=stimme(re);
  if(!v){if(speechSynthesis.getVoices().length||n++>=20)ende(false);else setTimeout(warten,100);return}
  const u=new SpeechSynthesisUtterance(text);u.lang=v.lang;u.voice=v;u.rate=rate;
  u.onend=u.onerror=()=>{if(id===nr)ende(true)};
  speechSynthesis.speak(u);
 })();
}
window.LernTTS={
 speak(text){sprich(text,DE,.9,ok=>{const f=ok?window.ttsDone:window.ttsErr;if(f)f()})},
 speakEn(text,langsam,n){sprich(text,EN,langsam?.6:.9,ok=>{if(window.hoerEnde)hoerEnde(n,ok)})},
 stop(){nr++;speechSynthesis.cancel()}
};
speechSynthesis.getVoices();

// --- Datensicherung: Datei-Fenster von Windows (siehe web/sicherung.js, Gegenstück in Lernstern.cs) ---
let datei='';
window.LernDatei={
 speichern(name,text){chrome.webview.postMessage('speichern\n'+name+'\n'+text)},
 oeffnen(){chrome.webview.postMessage('oeffnen')},
 inhalt(){const t=datei;datei='';return t}
};
chrome.webview.addEventListener('message',e=>{const i=e.data.indexOf('\n');datei=e.data.slice(i+1);if(window.dateiFertig)dateiFertig(+e.data.slice(0,i))});

// --- Tasten: Esc = zurück, F11 = ganzer Bildschirm ---
addEventListener('keydown',e=>{
 if(e.repeat)return;
 // offene Fenster (Klasse fenster) schließt aussehen.js selbst
 if(e.key==='Escape'&&window.back&&!document.querySelector('.fenster')){e.preventDefault();back()}
 if(e.key==='F11'){e.preventDefault();chrome.webview.postMessage('vollbild')}
});

// --- Mausrad über einer Leiste, die nur seitlich rollt (z. B. Gebäude): seitlich rollen ---
addEventListener('wheel',e=>{
 if(e.defaultPrevented||e.ctrlKey||e.shiftKey||e.deltaX)return;
 for(let n=e.target;n&&n!==document.body&&n.nodeType===1;n=n.parentElement){
  if(n.scrollHeight>n.clientHeight+1&&/auto|scroll/.test(getComputedStyle(n).overflowY))return;
  if(n.scrollWidth<=n.clientWidth+1||!/auto|scroll/.test(getComputedStyle(n).overflowX))continue;
  const vor=n.scrollLeft;n.scrollBy({left:e.deltaY,behavior:'instant'});if(n.scrollLeft!==vor)e.preventDefault();   // am Ende rollt die Seite weiter
  return;
 }
},{passive:false});

// --- Großer Bildschirm: Bauplatz breiter und höher; Hinweise passend für Windows ---
const TEXTE=[
 [/Ein Finger schiebt den Plan, zwei Finger zoomen/,'Ziehen mit der Maus schiebt den Plan, das Mausrad zoomt'],
 [/Ein Finger wischt waagerecht und dreht( die Darstellung)?/,'Ziehen mit der linken Maustaste dreht'],
 [/zwei Finger zoomen( und schieben)?/,'das Mausrad zoomt, Ziehen mit der rechten Maustaste schiebt'],
 [/(den Android-Einstellungen|den Einstellungen des Geräts) unter „Sprachausgabe“/,'den Windows-Einstellungen unter „Zeit und Sprache“ bei den Stimmen']
];
// Nur die Textstellen ändern, damit Symbole im Hinweis bleiben
function hinweis(){
 document.querySelectorAll('.bwhint,.saymsg,.hm').forEach(p=>{
  const w=document.createTreeWalker(p,NodeFilter.SHOW_TEXT);
  while(w.nextNode()){const k=w.currentNode;let t=k.data;for(const [a,b] of TEXTE)t=t.replace(a,b);if(t!==k.data)k.data=t}
 });
}
addEventListener('DOMContentLoaded',()=>{
 const st=document.createElement('style');
 st.textContent=`.who button:has(.av){width:100%}
@media (min-width:900px){
main:has([aria-label="Bauplatz"],[aria-label="Bau ansehen"]){max-width:1100px}
.bwc[aria-label="Bauplatz"],.bwc[aria-label="Bau ansehen"]{height:max(420px,calc(100vh - 480px))}}`;
 document.head.append(st);
 new MutationObserver(hinweis).observe(document.getElementById('app'),{childList:true,subtree:true,characterData:true});
});
})();
