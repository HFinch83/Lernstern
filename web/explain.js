// Animierte Erklärungen. Schlüssel: Klasse|Fach|Thema. Jede Erklärung besteht aus Szenen (Bild + Text).
// Im Bild bekommen Elemente eine Klasse (f = einblenden, fill = einfärben, draw = Linie zeichnen, out = ausblenden)
// und mit --d die Verzögerung in Sekunden.
(function(){
const st=document.createElement('style');
st.textContent=`.ex{background:var(--card);border-radius:18px;padding:10px;margin:12px 0}
.ex svg{width:100%;height:auto;display:block;color:var(--ink);font-family:system-ui,sans-serif}
.ex .f{opacity:0;animation:exIn .6s var(--d,0s) forwards}.ex .out{animation:exOut .5s var(--d,0s) forwards}
.ex .fill{fill-opacity:0;animation:exFill .5s var(--d,0s) forwards}
.ex .draw{stroke-dasharray:300;stroke-dashoffset:300;animation:exDraw .8s var(--d,0s) forwards}
.ex .pop{transform-box:fill-box;transform-origin:center;opacity:0;animation:exPop .5s var(--d,0s) forwards}
@keyframes exIn{to{opacity:1}}@keyframes exOut{to{opacity:0}}@keyframes exFill{to{fill-opacity:1}}
@keyframes exDraw{to{stroke-dashoffset:0}}@keyframes exPop{0%{opacity:0;transform:scale(.3)}70%{opacity:1;transform:scale(1.15)}100%{opacity:1;transform:scale(1)}}
.cap{font-size:1.15rem;min-height:5.5em;opacity:0;animation:exIn .6s .2s forwards}
.dots{text-align:center;letter-spacing:6px;color:var(--mut)}.dots b{color:var(--acc)}
.ctl{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px}
@media (prefers-reduced-motion:reduce){.ex *,.cap{animation-duration:.01s!important;animation-delay:0s!important}}`;
document.head.append(st);

const O='#f39c12',B='#3b8fd9',G='#27ae60';
const d=s=>`style="--d:${s}s"`;
// Streifen mit n Teilen; col[i] = Farbe von Teil i (oder leer), del[i] = wann er sich einfärbt
function bar(x,y,w,n,col=[],del=[],h=50){
 let s='',pw=w/n;
 for(let i=0;i<n;i++){
  s+=`<rect x="${x+i*pw}" y="${y}" width="${pw}" height="${h}" fill="none" stroke="currentColor" stroke-width="2.5"/>`;
  if(col[i])s+=`<rect class="fill" ${d(del[i]||0)} x="${x+i*pw+2}" y="${y+2}" width="${pw-4}" height="${h-4}" fill="${col[i]}"/>`;
 }
 return s;
}
// Bruch als Text: Zähler, Strich, Nenner
function frac(x,y,z,n,cls='f',t=0,size=30){
 return `<g class="${cls}" ${d(t)} font-size="${size}" font-weight="700" text-anchor="middle" fill="currentColor">
 <text x="${x}" y="${y}">${z}</text><line x1="${x-size*.6}" y1="${y+size*.3}" x2="${x+size*.6}" y2="${y+size*.3}" stroke="currentColor" stroke-width="3"/>
 <text x="${x}" y="${y+size*1.25}">${n}</text></g>`;
}
const txt=(x,y,s,t,o='')=>`<text class="f" ${d(t)} x="${x}" y="${y}" font-size="28" font-weight="700" text-anchor="middle" fill="currentColor" ${o}>${s}</text>`;
const svg=(s,hgt=220)=>`<svg viewBox="0 0 440 ${hgt}" role="img">${s}</svg>`;

const BRUECHE=[
 {t:'Was ist ein Bruch?',c:'Der Streifen ist in 4 gleich große Teile geteilt. 1 Teil ist gefärbt. Das nennt man ein Viertel und schreibt es als Bruch: 1/4.',
  s:svg(bar(40,40,300,4,[O],[1])+frac(395,48,1,4,'pop',2.2,32)+txt(190,150,'„ein Viertel“',3))},
 {t:'Zähler und Nenner',c:'Unten steht der Nenner: In wie viele Teile ist das Ganze geteilt? Oben steht der Zähler: Wie viele Teile nehmen wir?',
  s:svg(bar(20,30,240,4,[O,O,O],[.4,.9,1.4])+frac(330,52,3,4,'f',1.9,40)+
   `<g class="f" ${d(2.6)} fill="${O}" font-size="20" font-weight="700"><text x="365" y="52">← Zähler</text></g>`+
   `<g class="f" ${d(3.4)} fill="${B}" font-size="20" font-weight="700"><text x="365" y="102">← Nenner</text></g>`+
   `<text class="f" ${d(2.6)} x="140" y="130" font-size="20" text-anchor="middle" fill="${O}">3 Teile genommen</text>`+
   `<text class="f" ${d(3.4)} x="140" y="160" font-size="20" text-anchor="middle" fill="${B}">4 Teile insgesamt</text>`)},
 {t:'Plus mit gleichem Nenner',c:'Beide Brüche haben Viertel. Die Teile sind gleich groß, also zählen wir nur die Zähler zusammen: 1 + 2 = 3. Der Nenner 4 bleibt.',
  s:svg(bar(20,20,160,4,[O],[.3],40)+frac(110,100,1,4,'f',.3,26)+txt(210,50,'+',.8)+
   bar(240,20,160,4,[B,B],[1.1,1.1],40)+frac(320,100,2,4,'f',1.1,26)+
   bar(50,170,240,4,[O,B,B],[2,2.6,3.0],40)+txt(355,200,'= 3/4',3.6))},
 {t:'Verschiedene Nenner',c:'1/2 + 1/4: Halbe und Viertel sind verschieden groß. Wir teilen jede Hälfte noch einmal durch. Aus 1/2 werden 2/4. Das nennt man Erweitern.',
  s:svg(bar(20,30,200,2,[O],[.3])+bar(240,30,180,4,[B],[.3])+
   `<line class="draw" ${d(1.5)} x1="70" y1="30" x2="70" y2="80" stroke="currentColor" stroke-width="2.5"/>`+
   `<line class="draw" ${d(1.5)} x1="170" y1="30" x2="170" y2="80" stroke="currentColor" stroke-width="2.5"/>`+
   frac(120,125,1,2,'out',2.6)+frac(120,125,2,4,'pop',3.0)+frac(330,125,1,4,'f',.3)+
   `<text class="f" ${d(3.4)} x="120" y="210" font-size="18" text-anchor="middle" fill="${O}">×2 oben und unten</text>`)},
 {t:'Jetzt passt es',c:'Jetzt haben beide den Nenner 4. Also: 2/4 + 1/4 = 3/4.',
  s:svg(bar(20,20,160,4,[O,O],[.2,.2],40)+frac(100,100,2,4,'f',.2,26)+txt(210,50,'+',.6)+
   bar(240,20,160,4,[B],[.8],40)+frac(320,100,1,4,'f',.8,26)+
   bar(50,170,240,4,[O,O,B],[1.6,1.6,2.2],40)+txt(355,200,'= 3/4',2.8))},
 {t:'Merke',c:'Gleicher Nenner: Zähler addieren, Nenner bleibt. Verschiedene Nenner: zuerst erweitern, bis die Nenner gleich sind.',
  s:svg(`<rect class="f" x="20" y="20" width="400" height="180" rx="18" fill="none" stroke="${G}" stroke-width="4"/>`+
   frac(90,70,1,4,'f',.4)+txt(140,95,'+',.6)+frac(190,70,2,4,'f',.8)+txt(250,95,'=',1.2)+frac(320,70,3,4,'pop',1.6)+
   `<text class="f" ${d(2.2)} x="220" y="175" font-size="22" text-anchor="middle" fill="${G}" font-weight="700">Nenner gleich → Zähler addieren</text>`)}
];

function grid(x,y,cols,rows,sz,mode){
 let s='',k=0;
 for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
  const t=mode==='one'?.6+k*.35:mode==='row'?.5+r*1.1:0;
  s+=`<rect x="${x+c*sz}" y="${y+r*sz}" width="${sz}" height="${sz}" fill="${mode?B:'none'}" ${mode?`class="fill" ${d(t)}`:''} stroke="currentColor" stroke-width="2"/>`;
  if(mode==='one')s+=`<text class="f" ${d(t)} x="${x+c*sz+sz/2}" y="${y+r*sz+sz/2+8}" font-size="22" font-weight="700" text-anchor="middle" fill="#fff">${++k}</text>`;
 }
 return s;
}
const FLAECHE=[
 {t:'Was ist der Flächeninhalt?',c:'Der Flächeninhalt sagt, wie viel Platz eine Fläche bedeckt. Wir schauen uns ein Rechteck an.',
  s:svg(`<rect class="draw" x="100" y="30" width="240" height="160" fill="none" stroke="currentColor" stroke-width="4" style="--d:.3s;stroke-dasharray:800;stroke-dashoffset:800;animation-duration:1.6s"/>`+
   `<rect class="fill" ${d(2)} x="102" y="32" width="236" height="156" fill="${B}" opacity=".35"/>`)},
 {t:'Kästchen zählen',c:'Wir legen Quadrate hinein, die 1 cm lang und 1 cm breit sind. Dann zählen wir: 12 Kästchen. Der Flächeninhalt ist 12 cm².',
  s:svg(`<g>${grid(100,30,4,3,60,'one')}</g>`+txt(220,250,'= 12 cm²',5),270)},
 {t:'Schneller: Reihen',c:'Statt einzeln zu zählen: In einer Reihe liegen 4 Kästchen. Es gibt 3 Reihen. 3 mal 4 ist 12.',
  s:svg(grid(60,20,4,3,55,'row')+txt(320,58,'4',1,`fill="${B}"`)+txt(320,113,'+ 4',2.1,`fill="${B}"`)+txt(320,168,'+ 4',3.2,`fill="${B}"`)+
   txt(220,212,'3 · 4 = 12',4.2),225)},
 {t:'Die Formel',c:'Die Länge nennen wir a, die Breite b. Flächeninhalt A = a · b. Hier: 4 cm · 3 cm = 12 cm².',
  s:svg(grid(100,20,4,3,50,'')+
   `<line class="draw" ${d(.4)} x1="100" y1="180" x2="300" y2="180" stroke="${O}" stroke-width="4"/>`+
   `<text class="f" ${d(1)} x="200" y="205" font-size="22" font-weight="700" text-anchor="middle" fill="${O}">a = 4 cm</text>`+
   `<line class="draw" ${d(1.6)} x1="312" y1="20" x2="312" y2="170" stroke="${G}" stroke-width="4"/>`+
   `<text class="f" ${d(2.2)} x="322" y="102" font-size="22" font-weight="700" fill="${G}">b = 3 cm</text>`+
   `<text class="pop" ${d(3.2)} x="220" y="245" font-size="28" font-weight="700" text-anchor="middle" fill="currentColor">A = a · b = 12 cm²</text>`,260)},
 {t:'Merke',c:'Flächeninhalt Rechteck: Länge mal Breite. Die Einheit hat eine kleine 2: cm², m², km².',
  s:svg(`<rect class="f" x="20" y="20" width="400" height="180" rx="18" fill="none" stroke="${G}" stroke-width="4"/>`+
   `<text class="pop" ${d(.5)} x="220" y="100" font-size="40" font-weight="700" text-anchor="middle" fill="currentColor">A = a · b</text>`+
   `<text class="f" ${d(1.4)} x="220" y="155" font-size="22" text-anchor="middle" fill="${G}" font-weight="700">Länge × Breite, Einheit cm²</text>`)}
];

window.EXPL={'6|m|Brüche':BRUECHE,'6|m|Flächeninhalt':FLAECHE,'6|m|📐 Fläche und Umfang':FLAECHE};
window.hasExpl=(cl,id,t)=>!!EXPL[cl+'|'+id+'|'+t];
window.exRender=function(app){
 const sc=EXPL[S.key],k=S.k,s=sc[k];
 const box=h('div',{className:'ex'});box.innerHTML=s.s;
 const dots=h('p',{className:'dots'});dots.innerHTML=sc.map((_,i)=>i===k?'<b>●</b>':'○').join('');
 const back=btn('◀',()=>{S.k--;render()}),again=btn('↻ Nochmal',()=>render()),
  fwd=k<sc.length-1?btn('Weiter ▶',()=>{S.k++;render()},'pri'):btn('✏️ Jetzt üben',()=>start(S.cl,S.id,S.name,S.t),'pri');
 back.disabled=k===0;back.setAttribute('aria-label','Vorherige Szene');
 app.append(btn('← Zurück',()=>go({view:'topics',cl:S.cl,id:S.id,name:S.name})),
  h('h1',{textContent:'🎬 '+S.t}),h('p',{className:'mut',textContent:`${k+1}. ${s.t}`}),box,
  h('p',{className:'cap',textContent:s.c}),dots,h('div',{className:'ctl'},back,again,fwd));
};
})();
