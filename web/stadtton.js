// Stadt-Ton: sanfte Musik, leise Stadtgeräusche (Verkehr, Vögel am Tag, Grillen in der Nacht)
// und Martinshorn für Feuerwehr und Polizei. Alles wird im Gerät erzeugt (Web Audio), keine Audiodateien.
// Startet erst nach einem Tippen (Regel der Browser). Kinder schalten mit 🔊/🔇 in der Stadt,
// Eltern können den Stadt-Ton in der Elterneinstellung ganz ausschalten. Der Ton-Schalter
// auf dem Startbildschirm (🔇 Ton aus) schaltet ihn ebenfalls aus.
(function(){
const TK='lernstern-stadtton';
let P={parent:1,kid:1};try{Object.assign(P,JSON.parse(localStorage.getItem(TK))||{})}catch(e){}
const saveP=()=>{try{localStorage.setItem(TK,JSON.stringify(P))}catch(e){}};
const allowed=()=>!!P.parent&&(typeof snd==='undefined'||snd);
const wanted=()=>allowed()&&!!P.kid;
// Lautstärken (bewusst leise)
const VOL={master:.9,music:.07,amb:.05,car:.035,bird:.018,cricket:.012,siren:.08};
const PENTA=[0,2,4,7,9],CHORDS=[[0,4,7],[-3,0,4],[-7,-3,0],[-5,-1,2]];   // C, a, F, G
const hz=s=>261.63*Math.pow(2,s/12);

// Baut den Klang in einen beliebigen AudioContext (auch OfflineAudioContext für Hörproben)
function engine(ctx,out){
 const master=ctx.createGain();master.gain.value=VOL.master;master.connect(out);
 const comp=ctx.createDynamicsCompressor();comp.threshold.value=-24;comp.ratio.value=4;comp.connect(master);
 const bus=(v,f)=>{const g=ctx.createGain();g.gain.value=v;if(f){const l=ctx.createBiquadFilter();l.type='lowpass';l.frequency.value=f;g.connect(l);l.connect(comp)}else g.connect(comp);return g};
 const music=bus(VOL.music,1600),amb=bus(1,0),siren=bus(VOL.siren,1800);
 // Rauschen (braun) als Grundlage für Stadtrauschen und vorbeifahrende Autos
 const nb=ctx.createBuffer(1,ctx.sampleRate*3,ctx.sampleRate),d=nb.getChannelData(0);let last=0;
 for(let i=0;i<d.length;i++){last=(last+.02*(Math.random()*2-1))/1.02;d[i]=last*3.5}
 const hum=ctx.createBufferSource();hum.buffer=nb;hum.loop=true;
 const hl=ctx.createBiquadFilter();hl.type='lowpass';hl.frequency.value=420;const hg=ctx.createGain();hg.gain.value=VOL.amb;
 hum.connect(hl);if(still!=='mond')hl.connect(hg);hg.connect(amb);hum.start();
 let night=0,stopped=false;
 const env=(g,t,a,peak,rel)=>{g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(0.0001,t+a+rel)};
 function pad(t,ch,len){for(const s of ch){const o=ctx.createOscillator(),g=ctx.createGain();o.type='triangle';o.frequency.value=hz(s-12+(night>.5?-2:0));
  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(.5,t+1.2);g.gain.setValueAtTime(.5,t+len-1.2);g.gain.exponentialRampToValueAtTime(0.0001,t+len+.3);
  o.connect(g);g.connect(music);o.start(t);o.stop(t+len+.4)}}
 function pluck(t,s){const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.value=hz(s+(night>.5?-2:0));env(g,t,.02,.55,1.1);o.connect(g);g.connect(music);o.start(t);o.stop(t+1.3)}
 function car(t){const s=ctx.createBufferSource();s.buffer=nb;const f=ctx.createBiquadFilter();f.type='bandpass';f.Q.value=1.2;
  f.frequency.setValueAtTime(260,t);f.frequency.linearRampToValueAtTime(700,t+1.1);f.frequency.linearRampToValueAtTime(240,t+2.4);
  const g=ctx.createGain();g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(VOL.car,t+1.1);g.gain.exponentialRampToValueAtTime(0.0001,t+2.5);
  s.connect(f);f.connect(g);g.connect(amb);s.start(t,Math.random()*.5);s.stop(t+2.6)}
 function bird(t){for(let i=0;i<3;i++){const o=ctx.createOscillator(),g=ctx.createGain(),u=t+i*.16,b=2600+Math.random()*700;o.type='sine';
  o.frequency.setValueAtTime(b,u);o.frequency.exponentialRampToValueAtTime(b*1.35,u+.08);env(g,u,.01,VOL.bird,.09);o.connect(g);g.connect(amb);o.start(u);o.stop(u+.13)}}
 function cricket(t){for(let i=0;i<4;i++){const o=ctx.createOscillator(),g=ctx.createGain(),u=t+i*.07;o.type='sine';o.frequency.value=4300;
  env(g,u,.005,VOL.cricket,.04);o.connect(g);g.connect(amb);o.start(u);o.stop(u+.06)}}
 // Martinshorn: zwei Töne im Wechsel, weich gefiltert, kommt näher und fährt weg
 function horn(t,kind){const lo=kind==='pol'?466:440,hi=lo*1.335,step=kind==='pol'?.55:.68,len=5;
  const o=ctx.createOscillator(),o2=ctx.createOscillator(),g=ctx.createGain();o.type='triangle';o2.type='square';
  const g2=ctx.createGain();g2.gain.value=.12;
  for(let u=0,i=0;u<len;u+=step,i++){const f=i%2?hi:lo;o.frequency.setValueAtTime(f,t+u);o2.frequency.setValueAtTime(f,t+u)}
  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(1,t+1.6);g.gain.setValueAtTime(1,t+3);g.gain.exponentialRampToValueAtTime(0.0001,t+len);
  o.connect(g);o2.connect(g2);g2.connect(g);g.connect(siren);o.start(t);o2.start(t);o.stop(t+len+.1);o2.stop(t+len+.1)}
 // Plant alles im Zeitfenster [t0,t1) ein
 let nBar=0,nNote=0,nCar=0,nNat=0,bar=0;
 function plan(t0,t1){
  const bl=night>.5?6:4;
  if(window.Musik&&Musik.an())nBar=Math.max(nBar,t1);   // klassische Musik (musik.js) spielt statt dieser einfachen Melodie
  while(nBar<t1){const t=Math.max(nBar,t0);pad(t,CHORDS[bar%4],bl);
   const step=night>.5?1:.5;for(let u=0;u<bl;u+=step)if(Math.random()<.55)pluck(t+u,PENTA[Math.floor(Math.random()*5)]+(Math.random()<.3?12:0));
   bar++;nBar=t+bl}
  if(still==='mond'){nCar=nNat=t1;return}   // auf dem Mond gibt es keine Autos und keine Vögel
  if(still)nCar=t1;   // auf der Insel nur Meer und Vögel
  while(nCar<t1){const t=Math.max(nCar,t0);if(night<.5||Math.random()<.4)car(t);nCar=t+4+Math.random()*6}
  while(nNat<t1){const t=Math.max(nNat,t0);night>.5?cricket(t):bird(t);nNat=t+(night>.5?1.5+Math.random()*2:5+Math.random()*7)}
 }
 return {plan,horn,setNight:v=>{night=v},stop(){if(stopped)return;stopped=true;const t=ctx.currentTime;master.gain.setTargetAtTime(0,t,.15);setTimeout(()=>{try{hum.stop();master.disconnect()}catch(e){}},700)}};
}

// ---------- Live in der App ----------
let still='',AC2=null,E=null,timer=null,alive=null,nightFn=null;
function ac(){if(!AC2){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;AC2=new C()}if(AC2.state==='suspended')AC2.resume();return AC2}
function start(){
 if(E||!wanted()||!alive||!alive())return;const ctx=ac();if(!ctx)return;
 E=engine(ctx,ctx.destination);
 timer=setInterval(()=>{if(!alive||!alive()||!wanted()||document.hidden){stop();return}E.setNight(nightFn?nightFn():0);E.plan(ctx.currentTime,ctx.currentTime+1.5)},250);
 E.plan(ctx.currentTime+.05,ctx.currentTime+1.5);
}
function stop(){if(timer){clearInterval(timer);timer=null}if(E){E.stop();E=null}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});

window.cityTone={
 // Wird von der Stadtansicht aufgerufen: isAlive sagt, ob die Stadt noch offen ist
 attach(isAlive,getNight,mond){alive=isAlive;nightFn=getNight;still=mond||'';if(AC2&&AC2.state==='running')start()},
 tap(){start()},
 stumm:()=>!!P.parent&&!P.kid,   // 🔇 in der Stadt schaltet auch die klassische Musik dort aus
 siren(kind){if(E&&AC2)E.horn(AC2.currentTime+.05,kind)},
 // 🔊/🔇-Knopf für die Stadt (null, wenn die Eltern den Stadt-Ton ausgeschaltet haben)
 button(){
  if(!allowed())return null;
  const b=btn(P.kid?'🔊':'🔇',()=>{P.kid=P.kid?0:1;saveP();b.textContent=P.kid?'🔊':'🔇';b.setAttribute('aria-label',P.kid?'Stadt-Ton ausschalten':'Stadt-Ton einschalten');if(P.kid)start();else stop()});
  b.setAttribute('aria-label',P.kid?'Stadt-Ton ausschalten':'Stadt-Ton einschalten');b.style.minWidth='52px';return b;
 },
 engine
};
// Schalter in der Elterneinstellung
window.toneParent=function(){
 const b=btn(P.parent?'🎵 Stadt-Ton: an':'🎵 Stadt-Ton: aus',()=>{P.parent=P.parent?0:1;saveP();if(!P.parent)stop();render()},'row');
 return [h('h2',{textContent:'🎵 Musik und Geräusche in der Stadt',style:'font-size:1.2rem;margin:22px 0 0'}),
  h('p',{className:'mut',textContent:'Stadtgeräusche, eine einfache Melodie (wenn die klassische Musik aus ist) und Martinshorn bei Feuerwehr und Polizei. Die Kinder können den Ton in der Stadt mit 🔊 selbst aus- und einschalten.'}),
  h('div',{className:'list',style:'margin-top:4px'},b)];
};
})();
