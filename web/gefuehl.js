// Gefühls-Avatar im Quiz: bei richtiger Antwort ein fröhliches, bei falscher ein trauriges Foto
// des Kindes mit wechselnden Effekten. Die Fotos *-froh.jpg / *-traurig.jpg sind bearbeitete
// Kopien; das eigentliche Avatar-Foto bleibt unverändert.
(function(){
const st=document.createElement('style');
st.textContent=`.feel{display:flex;align-items:center;gap:12px;margin-top:10px}
.fx{position:relative;width:96px;height:96px;flex:none;margin:14px 4px 4px}
.fx img.ph{width:96px;height:96px;border-radius:50%;object-fit:cover;display:block;border:3px solid var(--card);box-shadow:0 0 0 3px var(--ok)}
.fb.no .fx img.ph{box-shadow:0 0 0 3px var(--no)}
.fx i,.fx svg{position:absolute;pointer-events:none}
.fx .mini{width:38px;height:38px;right:-14px;bottom:-8px;filter:drop-shadow(0 2px 3px rgba(0,0,0,.35))}
.feel .bub{flex:1}
/* fröhlich */
.fx-hop{animation:fHop .7s ease-out 2}
@keyframes fHop{0%,100%{transform:translateY(0)}35%{transform:translateY(-14px) scale(1.04)}60%{transform:translateY(0) scale(.98,1.02)}}
.fx .cf{width:8px;height:12px;left:44px;top:44px;border-radius:2px;opacity:0;animation:fCf 1.4s ease-out forwards}
@keyframes fCf{0%{opacity:1;transform:translate(0,0) rotate(0)}100%{opacity:0;transform:translate(var(--x),var(--y)) rotate(var(--r))}}
.fx .st{font-style:normal;font-size:22px;animation:fTw 1.2s ease-in-out infinite alternate}
@keyframes fTw{0%{transform:scale(.6) rotate(-15deg);opacity:.5}100%{transform:scale(1.15) rotate(15deg);opacity:1}}
.fx-glow img.ph{box-shadow:0 0 0 3px var(--star),0 0 22px 6px rgba(255,202,40,.65)}
.fx .ht{font-style:normal;font-size:20px;bottom:10px;animation:fUp 1.8s ease-out infinite;opacity:0}
@keyframes fUp{0%{opacity:0;transform:translateY(0) scale(.6)}20%{opacity:1}100%{opacity:0;transform:translateY(-80px) scale(1.2)}}
.fx .hat{width:46px;height:50px;left:26px;top:-34px;transform:rotate(-12deg);transform-origin:50% 100%;animation:fHat .6s ease-in-out 3 alternate}
@keyframes fHat{to{transform:rotate(10deg)}}
.fx .thumb{font-style:normal;font-size:30px;right:-16px;top:-10px;animation:mPop .4s}
/* traurig */
.fx .tr{width:7px;height:10px;background:#64b5f6;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;opacity:0;animation:fTear 1.6s ease-in infinite;box-shadow:inset -2px -2px 0 rgba(255,255,255,.5)}
@keyframes fTear{0%{opacity:0;transform:translateY(0) scale(.4)}15%{opacity:.95;transform:translateY(0) scale(1)}100%{opacity:0;transform:translateY(38px) scale(.9)}}
.fx-blue img.ph{filter:saturate(.55) brightness(.92) hue-rotate(-8deg)}
.fx .cl{width:76px;height:44px;left:10px;top:-34px;animation:fCl 2.4s ease-in-out infinite alternate}
@keyframes fCl{to{transform:translateX(6px)}}
.fx .rd{width:3px;height:10px;background:#90caf9;border-radius:2px;top:8px;opacity:0;animation:fRain 1s linear infinite}
@keyframes fRain{0%{opacity:0;transform:translateY(0)}20%{opacity:1}100%{opacity:0;transform:translateY(46px)}}
.fx-shake{animation:fShake .45s ease-in-out 3}
@keyframes fShake{0%,100%{transform:rotate(0)}25%{transform:rotate(-7deg)}75%{transform:rotate(7deg)}}
.fx .sw{font-style:normal;font-size:22px;right:-6px;top:4px;animation:fSw 1.4s ease-in infinite}
@keyframes fSw{0%{opacity:0;transform:translateY(-4px)}30%{opacity:1}100%{opacity:0;transform:translateY(18px)}}
.fx .sob{font-style:normal;font-size:26px;right:-16px;top:-12px;animation:mPop .4s}
.fx-sun::before{content:'';position:absolute;inset:-22px;border-radius:50%;background:repeating-conic-gradient(rgba(255,202,40,.75) 0 10deg,transparent 10deg 30deg);animation:fSpin 6s linear infinite;z-index:-1}
.fx{z-index:0}
@keyframes fSpin{to{transform:rotate(360deg)}}
.fx .crown{width:52px;height:34px;left:22px;top:-26px;animation:fHat .6s ease-in-out 3 alternate}
.fx .rb{width:140px;height:72px;left:-22px;top:-34px;z-index:-1;animation:mPop .6s}
.fx .big{font-style:normal;font-size:30px;right:-18px;top:-12px;animation:fHop .7s ease-out 2}
.fx-sink{animation:fSink 1.2s ease-in-out forwards}
@keyframes fSink{to{transform:translateY(8px) rotate(-5deg)}}
.fx .sig{font-style:normal;right:-22px;top:-14px;background:#fff;color:#455a64;border:2px solid #90a4ae;border-radius:14px;padding:0 8px;font-weight:700;font-size:18px;animation:mPop .5s}
.fx-grey img.ph{filter:grayscale(.85)}
.fx .lf{font-style:normal;font-size:18px;top:-14px;opacity:0;animation:fLeaf 2.6s ease-in-out infinite}
@keyframes fLeaf{0%{opacity:0;transform:translate(0,0) rotate(0)}15%{opacity:1}50%{transform:translate(14px,50px) rotate(90deg)}100%{opacity:0;transform:translate(-6px,110px) rotate(200deg)}}
.fx .pd{width:110px;height:16px;left:-7px;bottom:-12px;border-radius:50%;background:radial-gradient(#90caf9,rgba(100,181,246,.35));z-index:-1;animation:fPud 2s ease-out forwards;transform:scale(.3)}
@keyframes fPud{to{transform:scale(1)}}
@media (prefers-reduced-motion:reduce){.fx,.fx *{animation:none!important}.fx .cf,.fx .ht,.fx .rd,.fx .tr,.fx .sw,.fx .lf{opacity:1}}`;
document.head.append(st);

// Augenposition (Prozent des Fotos) für die Tränen
const EYES={Alexander:[[34,42],[60,42]],Johannes:[[36,43],[63,43]]};
const COLS=['#ef5350','#ffca28','#66bb6a','#42a5f5','#ab47bc','#ff7043','#26c6da','#ec407a'];
const el=(tag,cls,css,txt)=>{const e=document.createElement(tag);e.className=cls;if(css)e.style.cssText=css;if(txt)e.textContent=txt;return e};
const ring=(n,R)=>Array.from({length:n},(_,i)=>{const a=i/n*Math.PI*2-Math.PI/2;return[Math.round(Math.cos(a)*R),Math.round(Math.sin(a)*R)]});
const HAT='<svg class="hat" viewBox="0 0 46 50"><path d="M23 2L42 46H4Z" fill="#ab47bc" stroke="#1b1b1b" stroke-width="1.5"/><path d="M14 24L30 20M10 34L35 29" stroke="#ffca28" stroke-width="4"/><circle cx="23" cy="3" r="5" fill="#ffca28" stroke="#1b1b1b" stroke-width="1.2"/></svg>';
const CLOUD='<svg class="cl" viewBox="0 0 76 44"><path d="M16 40a12 12 0 0 1 0-24a16 16 0 0 1 30-6a13 13 0 0 1 20 10a10 10 0 0 1-2 20Z" fill="#90a4ae" stroke="#455a64" stroke-width="1.6"/></svg>';

const CROWN='<svg class="crown" viewBox="0 0 52 34"><path d="M4 30L2 8L15 18L26 2L37 18L50 8L48 30Z" fill="#ffca28" stroke="#1b1b1b" stroke-width="1.5" stroke-linejoin="round"/><circle cx="15" cy="24" r="3" fill="#e53935"/><circle cx="26" cy="23" r="3.4" fill="#42a5f5"/><circle cx="37" cy="24" r="3" fill="#66bb6a"/></svg>';
const RAINBOW='<svg class="rb" viewBox="0 0 140 72" fill="none" stroke-width="7">'+['#ef5350','#ffa726','#ffee58','#66bb6a','#42a5f5','#ab47bc'].map((c,i)=>`<path d="M${6+i*7} 72A${64-i*7} ${64-i*7} 0 0 1 ${134-i*7} 72" stroke="${c}"/>`).join('')+'</svg>';
const HAPPY={
 konfetti(w){w.classList.add('fx-hop');ring(14,62).forEach(([x,y],i)=>w.append(el('i','cf',`background:${COLS[i%8]};--x:${x}px;--y:${y}px;--r:${i*97%360+180}deg;animation-delay:${i%3*.08}s`)))},
 sterne(w){w.classList.add('fx-glow');[[-14,-8],[80,-14],[90,56],[-16,64],[38,-26]].forEach(([x,y],i)=>w.append(el('i','st',`left:${x}px;top:${y}px;animation-delay:${i*.2}s`,'⭐')))},
 party(w){w.classList.add('fx-hop');w.insertAdjacentHTML('beforeend',HAT);ring(10,58).forEach(([x,y],i)=>w.append(el('i','cf',`background:${COLS[(i+3)%8]};--x:${x}px;--y:${y}px;--r:${i*131%360}deg;animation-delay:.3s`)))},
 krone(w){w.classList.add('fx-glow');w.insertAdjacentHTML('beforeend',CROWN)},
 regenbogen(w){w.insertAdjacentHTML('afterbegin',RAINBOW);w.classList.add('fx-hop')},
 sonne(w){w.classList.add('fx-sun','fx-hop')},
 pokal(w){w.append(el('i','big','','🏆'));[[-16,-4],[-18,62],[84,70],[36,-30]].forEach(([x,y],i)=>w.append(el('i','st',`left:${x}px;top:${y}px;font-size:18px;animation-delay:${i*.25}s`,'✨')))},
 herzen(w){w.append(el('i','thumb','','👍'));[[-14,0],[80,.5],[-8,1],[86,1.3],[-18,.8]].forEach(([x,d])=>w.append(el('i','ht',`left:${x}px;animation-delay:${d}s`,'❤️')))}
};
const SAD={
 traenen(w,n){(EYES[n]||[[38,44],[56,44]]).forEach(([x,y],i)=>{for(const d of [0,.8])w.append(el('i','tr',`left:calc(${x}% - 3px);top:${y+2}%;animation-delay:${d+i*.35}s`))})},
 wolke(w,n){w.classList.add('fx-blue');w.insertAdjacentHTML('beforeend',CLOUD);[[24,0],[38,.35],[52,.7],[31,.55],[45,.15],[60,.85]].forEach(([x,d])=>w.append(el('i','rd',`left:${x}px;animation-delay:${d}s`)))},
 wackeln(w,n){w.classList.add('fx-shake');w.append(el('i','sw','','💧'));SAD.traenen(w,n)},
 pfuetze(w,n){w.append(el('i','pd'));SAD.traenen(w,n)},
 seufzer(w){w.classList.add('fx-sink','fx-grey');w.append(el('i','sig','','seufz …'))},
 herbst(w){w.classList.add('fx-grey');[[6,0],[44,.9],[78,1.7]].forEach(([x,d])=>w.append(el('i','lf',`left:${x}px;animation-delay:${d}s`,'🍂')))},
 taschentuch(w,n){w.append(el('i','big','','🤧'));SAD.traenen(w,n)},
 schluchz(w,n){w.classList.add('fx-blue');w.append(el('i','sob','','😢'));SAD.traenen(w,n)}
};
let last={};
// n: Name des Kindes, ok: richtig/falsch, r: Zufallszahl 0..1 (für die Variante)
window.feelFace=function(n,ok,r,say,mouse){
 const set=ok?HAPPY:SAD,keys=Object.keys(set);
 let k=keys[Math.floor(r*keys.length)%keys.length];
 if(keys.length>1&&last[ok]===k&&r!==undefined)k=keys[(keys.indexOf(k)+1)%keys.length];
 last[ok]=k;
 const w=el('div','fx fx-'+k);
 const img=el('img','ph');img.src=`img/${n.toLowerCase()}-${ok?'froh':'traurig'}.jpg`;img.alt=n+(ok?' freut sich':' ist traurig');
 w.append(img);set[k](w,n);
 if(mouse){w.insertAdjacentHTML('beforeend',mouse);w.lastElementChild.classList.add('mini')}
 const row=el('div','feel');row.dataset.fx=k;row.append(w);
 if(say)row.append(el('div','bub','',say));
 return row;
};
window.feelKinds={ok:Object.keys(HAPPY),no:Object.keys(SAD)};
})();
