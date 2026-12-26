// Nur in der Windows-App: läuft vor der Web-App (siehe Lernstern.cs).
(function(){
// --- Vorlesen mit der deutschen Windows-Stimme (gleiche Schnittstelle wie in der Android-App) ---
const deutsch=()=>{const v=speechSynthesis.getVoices();return v.find(x=>/^de[-_]DE/i.test(x.lang))||v.find(x=>/^de/i.test(x.lang))};
let nr=0;
function keineStimme(){
 if(window.ttsDone)ttsDone();
 if(document.querySelector('.saymsg'))return;
 const p=document.createElement('div');p.className='fb no saymsg';p.setAttribute('role','alert');
 p.textContent='Auf diesem Computer ist keine deutsche Stimme installiert. Sie lässt sich in den Windows-Einstellungen unter „Zeit und Sprache“, „Spracheingabe“, „Stimmen hinzufügen“ nachladen.';
 document.getElementById('app').append(p);
}
window.LernTTS={
 speak(text){
  const id=++nr;
  const los=v=>{
   if(id!==nr)return;
   const u=new SpeechSynthesisUtterance(text);u.lang=v.lang;u.voice=v;u.rate=.9;
   u.onend=u.onerror=()=>{if(id===nr&&window.ttsDone)ttsDone()};
   speechSynthesis.speak(u);
  };
  // Direkt nach dem Start ist die Liste der Stimmen noch leer: bis zu 2 Sekunden warten
  let n=0;const warten=()=>{if(id!==nr)return;const v=deutsch();if(v)los(v);else if(n++<20)setTimeout(warten,100);else keineStimme()};
  warten();
 },
 stop(){nr++;speechSynthesis.cancel()}
};
speechSynthesis.getVoices();

// --- Tasten: Esc = zurück, F11 = ganzer Bildschirm ---
addEventListener('keydown',e=>{
 if(e.repeat)return;
 if(e.key==='Escape'&&window.back){e.preventDefault();back()}
 if(e.key==='F11'){e.preventDefault();chrome.webview.postMessage('vollbild')}
});

// --- Großer Bildschirm: Bauplatz breiter und höher; Hinweise für die Maus ---
const MAUS=[
 [/Ein Finger schiebt den Plan, zwei Finger zoomen/,'Ziehen mit der Maus schiebt den Plan, das Mausrad zoomt'],
 [/Ein Finger wischt waagerecht und dreht( die Darstellung)?/,'Ziehen mit der linken Maustaste dreht'],
 [/zwei Finger zoomen( und schieben)?/,'das Mausrad zoomt, Ziehen mit der rechten Maustaste schiebt']
];
function hinweis(){document.querySelectorAll('.bwhint').forEach(p=>{let t=p.textContent;for(const [a,b] of MAUS)t=t.replace(a,b);if(t!==p.textContent)p.textContent=t})}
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
