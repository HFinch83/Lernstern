// Animierte Bilder für die Lektionen (lektion.js): zwei fertige Filme und die Bausteine für alle anderen.
// Im Bild bekommen Elemente eine Klasse (f = einblenden, fill = einfärben, draw = Linie zeichnen, out = ausblenden)
// und mit --d die Verzögerung in Sekunden.
(function(){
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
  s:svg(bar(20,30,240,4,[O,O,O],[.4,.9,1.4])+frac(302,52,3,4,'f',1.9,40)+
   `<g class="f" ${d(2.6)} fill="${O}" font-size="19" font-weight="700"><text x="334" y="52">← Zähler</text></g>`+
   `<g class="f" ${d(3.4)} fill="${B}" font-size="19" font-weight="700"><text x="334" y="102">← Nenner</text></g>`+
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


// ---------- Bausteine für die Lektionen (lektionen3.js, lektionen6.js), Zeichenfläche 360 × 200 ----------
const INK='currentColor',ROT='#e0533d';
// Text: o = {z:Größe, c:Farbe, a:Ausrichtung, p:1 = aufploppen}
const t=(x,y,s,at=0,o={})=>`<text class="${o.p?'pop':'f'}" ${d(at)} x="${x}" y="${y}" font-size="${o.z||22}" font-weight="700" text-anchor="${o.a||'middle'}" fill="${o.c||INK}">${s}</text>`;
const r=(x,y,w,hh,c,at=0,o=1)=>`<g class="f" ${d(at)}><rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="3" fill="${c}" fill-opacity="${o}" stroke="${INK}" stroke-width="2"/></g>`;
const l=(x1,y1,x2,y2,at=0,c=INK,w=3.5)=>`<line class="draw" ${d(at)} x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const k=(x,y,rad,c,at=0)=>`<circle class="pop" ${d(at)} cx="${x}" cy="${y}" r="${rad}" fill="${c}" stroke="${INK}" stroke-width="1.5"/>`;
// n Punkte in Reihen zu cols
const punkte=(n,cols,x,y,g,c,at=0,dt=.1,rad=9)=>Array.from({length:n},(_,i)=>k(x+i%cols*g,y+Math.floor(i/cols)*g,rad,c,at+i*dt)).join('');
// Rechenzeilen untereinander, eine nach der anderen
const zeilen=(a,at=.3,dt=1.3,o={})=>a.map((s,i)=>t(o.x||180,(o.y||50)+i*(o.dy||42),s,at+i*dt,{z:o.z||26,c:Array.isArray(o.c)?o.c[i]:o.c,a:o.a})).join('');
// Zahlenstrahl. hops = [von, bis, Text, wann]
function nl(min,max,o={}){
 const st=o.st||1,X=v=>20+(v-min)/(max-min)*320,y=o.y||130;let s=`<line x1="10" y1="${y}" x2="350" y2="${y}" stroke="${INK}" stroke-width="3"/>`;
 for(let v=min;v<=max;v+=st)s+=`<line x1="${X(v)}" y1="${y-6}" x2="${X(v)}" y2="${y+6}" stroke="${INK}" stroke-width="2"/>`+((v-min)%(o.lab||st)?'':`<text x="${X(v)}" y="${y+26}" font-size="${o.z||15}" font-weight="700" text-anchor="middle" fill="${INK}">${o.f?o.f(v):String(v).replace('-','−')}</text>`);
 for(const [a,b,tx,at,c] of o.hops||[])s+=`<path class="draw" ${d(at)} d="M${X(a)} ${y-8} Q${(X(a)+X(b))/2} ${y-8-Math.min(56,16+Math.abs(X(b)-X(a))*.6)} ${X(b)} ${y-8}" fill="none" stroke="${c||O}" stroke-width="4"/>`+(tx?t((X(a)+X(b))/2,y-20-Math.min(34,10+Math.abs(X(b)-X(a))*.35),tx,at+.5,{z:17,c:c||O}):'');
 for(const [v,c,at] of o.pt||[])s+=k(X(v),y,8,c,at||0);
 return s;
}
// Stellenwerte als Platten, Stangen und Würfel
function stell(hh,z,e,x,y,at=0){
 let s='',px=x;
 for(let i=0;i<hh;i++){s+=r(px,y,36,36,B,at+i*.15);px+=13}if(hh)px+=30;
 for(let i=0;i<z;i++){s+=r(px,y,6,36,O,at+.5+i*.12);px+=10}if(z)px+=6;
 for(let i=0;i<e;i++)s+=r(px+i%2*10,y+28-Math.floor(i/2)*9,7,7,G,at+1+i*.1);
 return s;
}
// Uhr; von/bis = gefärbte Minuten
function uhr(x,y,R0,std,min,at=0,von,bis){
 const p=(g,q)=>[x+q*Math.sin(g*Math.PI/180),y-q*Math.cos(g*Math.PI/180)],f=a=>a.map(v=>v.toFixed(1)).join(' ');
 let s=`<circle cx="${x}" cy="${y}" r="${R0}" fill="none" stroke="${INK}" stroke-width="3.5"/>`;
 if(bis!==undefined)s+=bis-von>=60?`<circle class="fill" ${d(at)} cx="${x}" cy="${y}" r="${R0-3}" fill="${O}" opacity=".6"/>`:`<path class="fill" ${d(at)} d="M${x} ${y}L${f(p(von*6,R0-3))}A${R0-3} ${R0-3} 0 ${bis-von>30?1:0} 1 ${f(p(bis*6,R0-3))}Z" fill="${O}" opacity=".6"/>`;
 for(let i=0;i<12;i++)s+=`<line x1="${f(p(i*30,R0-3)).split(' ')[0]}" y1="${f(p(i*30,R0-3)).split(' ')[1]}" x2="${f(p(i*30,R0-(i%3?8:13))).split(' ')[0]}" y2="${f(p(i*30,R0-(i%3?8:13))).split(' ')[1]}" stroke="${INK}" stroke-width="2.5"/>`;
 return s+`<path d="M${f(p(min*6,R0*.78))}L${x} ${y}L${f(p((std%12)*30+min/2,R0*.5))}" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>`;
}
const b=(s,hh=200)=>`<svg viewBox="0 0 360 ${hh}" role="img">${s}</svg>`;
// Fertiges Bild aus geo.js mit Beschriftung darüber (Zeichenfläche 320 × 220)
const auf=(bild,s)=>bild.replace('</svg>',s+'</svg>');
window.BILD={O,B,G,ROT,INK,d,t,r,l,k,punkte,zeilen,nl,stell,uhr,b,auf,bar,frac,grid,BRUECHE:BRUECHE.map(x=>[x.c,x.s]),FLAECHE:FLAECHE.map(x=>[x.c,x.s])};
})();
