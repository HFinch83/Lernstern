// Mondstation: eine zweite Welt für jedes Kind. Hier stehen Regeln, Baupläne, Wissen und Zeichnung.
// bauwelt.js holt sich die Bauteile (BL, SP) und Gebäude (GEB). Die Mondstation ist dort ein Eintrag wie eine Stadt (B.city)
// mit B.mo = Zahl der gelösten Aufgaben beim Start der Mission und B.ld = 1, sobald die Rakete gelandet ist.
// Alles andere wird daraus berechnet: Nach JE neuen richtigen Antworten ist die Rakete voll, nach je JE weiteren gibt es ein neues Gebäude.
(function(){
const JE=20;
// ---------- Bauteile ----------
// Flache Platten und Wände sind Würfel wie in der Stadt. Runde Körper (mr = Radius in Feldern, mh = Höhe) zeichnet koerper() weiter unten.
const BL=[
 ['mondweg','Fahrweg',{c:'#5d626b',p:'road',hh:.1,g:'mw'}],['mondpfad','Gehweg',{c:'#c3c8d1',p:'sidewalk',hh:.12,g:'mw'}],
 ['mplatte','Bodenplatte',{c:'#8b919c',p:'dots',hh:.1,g:'mw'}],
 ['mwand','Modulwand',{c:'#e9edf3',p:'plaster',g:'x'}],['mfen','Modul mit Fenster',{c:'#e9edf3',p:'roundwin',g:'x'}],['mtuer','Schleuse',{c:'#e9edf3',p:'glassdoor',g:'x'}],
 ['mtor','Modultor',{c:'#cfd6e0',p:'garage',g:'x'}],['mdach','Moduldach',{c:'#f28c38',p:'dots',hh:.3,g:'x'}]];
const SP=[
 ['mlampe','Mondlampe','mw',.3,1.5],['mflagge','Sternflagge','mw',.35,1.7],['mstein','Mondstein','mw',.45,.6],['mkugel','Funkboje','mw',.35,1.2],
 ['mlande','Landefähre','x',1.25,2.6],['mkuppel','Wohnkuppel','x',1.4,1.6],['msolar','Solarfeld','x',.75,1.1],['mtank','Tank','x',.46,1.5],
 ['mglas','Gewächshaus','x',2.35,2.4],['mschuessel','Funkschüssel','x',1.35,3],['mbohr','Eisbohrer','x',.8,3],['mfern','Sternwarte','x',1.4,2.5],
 ['mhalle','Hüpfhalle','x',2.35,2.2],['mrakete','Rakete','x',1.3,6.2],['mstadt','Große Kuppel','x',3.4,3.6]];
const PREIS={mondweg:2,mondpfad:2,mplatte:2,mlampe:4,mflagge:6,mstein:2,mkugel:4};
// ---------- Gebäude: [id, Name, frei nach so vielen Forschungen, Preis, Zeichen, Breite, Tiefe, Bauplan, Wissen] ----------
const platte=t=>t.box(0,0,0,t.w-1,t.d-1,0,'mplatte');
const GEB=[
 ['mo_lande','Landefähre',0,20,'🛬',3,3,t=>{platte(t);t.S(1,1,0,'mlande')},'Am 20. Juli 1969 landeten zum ersten Mal Menschen auf dem Mond. Sie hießen Neil Armstrong und Buzz Aldrin.'],
 ['mo_wohn','Wohnkuppel',0,60,'🏠',3,3,t=>{platte(t);t.S(1,1,0,'mkuppel')},'Auf dem Mond wird es am Tag über 100 Grad heiß. In der Nacht wird es kälter als minus 100 Grad.'],
 ['mo_solar','Solaranlage',0,40,'🔆',4,2,t=>{platte(t);for(let x=0;x<4;x++)for(let y=0;y<2;y++)t.S(x,y,0,'msolar')},'Auf dem Mond ist es etwa zwei Wochen lang hell. Danach ist es etwa zwei Wochen lang dunkel.'],
 ['mo_luft','Sauerstoff-Anlage',1,60,'💨',4,2,t=>{platte(t);t.S(0,0,0,'mtank');t.S(0,1,0,'mtank');t.S(1,0,0,'mtank');t.S(1,1,0,'mtank');t.box(2,0,0,3,0,0,'mwand');t.S(2,1,0,'mfen');t.S(3,1,0,'mtuer');t.box(2,0,1,3,1,1,'mdach')},'Auf dem Mond gibt es keine Luft zum Atmen. Im Mondgestein steckt aber viel Sauerstoff.'],
 ['mo_garten','Gewächshaus',2,90,'🌱',5,5,t=>{platte(t);t.S(2,2,0,'mglas')},'Im Jahr 2022 haben Forscher zum ersten Mal Pflanzen in echter Monderde wachsen lassen.'],
 ['mo_funk','Funkstation',3,75,'📡',3,3,t=>{platte(t);t.S(1,1,0,'mschuessel')},'Ein Funksignal braucht vom Mond bis zur Erde nur etwas mehr als eine Sekunde.'],
 ['mo_garage','Mondauto-Garage',4,80,'🚙',4,3,t=>{platte(t);t.box(0,0,0,3,1,0,'mwand');t.S(0,1,0,'mtor');t.S(1,1,0,'mtor');t.S(2,1,0,'mfen');t.S(3,1,0,'mtuer');t.box(0,0,1,3,1,1,'mdach')},'1971 fuhren zum ersten Mal Menschen mit einem Auto über den Mond. Das Auto steht heute noch dort.'],
 ['mo_eis','Eis-Bergwerk',5,90,'🧊',4,3,t=>{platte(t);t.S(1,1,0,'mbohr');t.S(3,0,0,'mtank');t.S(3,1,0,'mtank');t.S(3,2,0,'mstein')},'Am Südpol des Mondes gibt es tiefe Krater ohne Sonnenlicht. Dort haben Sonden gefrorenes Wasser entdeckt.'],
 ['mo_labor','Mondlabor',6,105,'🔬',5,3,t=>{platte(t);t.box(0,0,0,2,1,0,'mwand');t.S(0,1,0,'mfen');t.S(1,1,0,'mtuer');t.S(2,1,0,'mfen');t.box(0,0,1,2,1,1,'mwand');t.S(0,1,1,'mfen');t.S(1,1,1,'mfen');t.S(2,1,1,'mfen');t.S(2,0,1,'mfen');t.box(0,0,2,2,1,2,'mdach');t.S(3,2,0,'mstein');t.S(4,1,0,'mlampe')},'Astronauten haben zusammen 382 Kilogramm Mondgestein zur Erde gebracht.'],
 ['mo_stern','Sternwarte',7,120,'🔭',3,3,t=>{platte(t);t.S(1,1,0,'mfern')},'Auf dem Mond ist der Himmel auch am Tag schwarz. Es gibt keine Luft, die das Licht verteilt.'],
 ['mo_huepf','Hüpfhalle',8,105,'🤸',5,5,t=>{platte(t);t.S(2,2,0,'mhalle')},'Auf dem Mond wiegt alles nur ein Sechstel. Eine Waage, die hier 30 Kilo anzeigt, zeigt dort nur 5 Kilo an.'],
 ['mo_start','Raketen-Startplatz',9,150,'🚀',5,5,t=>{platte(t);t.S(2,2,0,'mrakete');for(const [x,y] of [[0,0],[4,0],[0,4],[4,4]])t.S(x,y,0,'mlampe')},'Der Mond ist etwa 384 000 Kilometer von der Erde entfernt. Die Apollo-Raketen brauchten rund drei Tage.'],
 ['mo_stadt','Große Mondkuppel',10,240,'🌐',7,7,t=>{platte(t);t.S(3,3,0,'mstadt')},'Fußspuren bleiben auf dem Mond sehr lange liegen. Dort gibt es keinen Wind und keinen Regen.']];
const MAX=Math.max(...GEB.map(g=>g[2]));
const NEED=[['🏠','Wohnkuppel','mo_wohn'],['🔆','Strom von der Sonne','mo_solar'],['💨','Sauerstoff','mo_luft'],['🌱','Essen aus dem Gewächshaus','mo_garten'],['📡','Funk zur Erde','mo_funk'],['🧊','Wasser aus Eis','mo_eis']];
const BETT={mo_lande:2,mo_wohn:4,mo_stadt:20};
const ist=B=>!!B&&B.mo!=null;
function census(B,NEED,BETT){
 const g={};for(const i in B.gp||{})g[B.gp[i].t]=(g[B.gp[i].t]||0)+1;
 const need=NEED.map(([e,t,id])=>[e,t,!!g[id]]);
 return {c:{},inc:0,out:0,people:Object.keys(BETT).reduce((a,id)=>a+BETT[id]*(g[id]||0),0),need,happy:need.filter(x=>x[2]).length};
}
// Stand der Mission. z = neue richtige Antworten seit dem Start
const stand=z=>{const f=Math.max(0,Math.floor(z/JE)-1);return {tank:Math.min(JE,z),voll:z>=JE,f:Math.min(MAX,f),rest:f>=MAX?0:JE-z%JE,alle:f>=MAX}};

// ---------- Zeichnen ----------
const rnd=i=>{const x=Math.sin(i*12.9898+7.233)*43758.5453;return x-Math.floor(x)};
const mix=(c,d,t)=>{const a=parseInt(c.slice(1),16),b=parseInt(d.slice(1),16),m=s=>Math.round(((a>>s)&255)*(1-t)+((b>>s)&255)*t);return '#'+((1<<24)|(m(16)<<16)|(m(8)<<8)|m(0)).toString(16).slice(1)};
function erde(ctx,x,y,r){
 const g=ctx.createRadialGradient(x,y,r*.9,x,y,r*1.35);g.addColorStop(0,'rgba(120,190,255,.45)');g.addColorStop(1,'rgba(120,190,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r*1.35,0,7);ctx.fill();
 ctx.save();ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.clip();ctx.fillStyle='#2f7fd6';ctx.fillRect(x-r,y-r,2*r,2*r);
 const e=(a,b,c,d,w,f)=>{ctx.beginPath();ctx.ellipse(x+a*r,y+b*r,c*r,d*r,w,0,7);ctx.fillStyle=f;ctx.fill()};
 e(-.1,-.42,.34,.2,.2,'#4fae5a');e(.06,.16,.27,.4,-.15,'#4fae5a');e(.52,-.4,.36,.26,.3,'#4fae5a');e(-.72,.1,.2,.42,.3,'#4fae5a');e(0,-.98,.55,.16,0,'#ffffff');e(0,1,.6,.17,0,'#ffffff');
 e(-.35,.02,.4,.07,-.2,'rgba(255,255,255,.8)');e(.45,.3,.42,.07,.15,'rgba(255,255,255,.8)');e(.1,-.68,.45,.06,.1,'rgba(255,255,255,.7)');
 const s=ctx.createLinearGradient(x-r,y-r*.3,x+r,y+r*.3);s.addColorStop(.45,'rgba(5,8,25,0)');s.addColorStop(1,'rgba(5,8,25,.75)');ctx.fillStyle=s;ctx.fillRect(x-r,y-r,2*r,2*r);ctx.restore();
}
function himmel(ctx,W,H,mitErde){
 ctx.fillStyle='#0a0d1c';ctx.fillRect(0,0,W,H);
 for(let i=0;i<130;i++){const a=.35+.65*rnd(i+400),q=i%11?1.3:2.3;ctx.fillStyle=`rgba(255,255,255,${a.toFixed(2)})`;ctx.fillRect(rnd(i)*W,rnd(i+199)*H,q,q)}
 if(mitErde)erde(ctx,W*.8,H*.2,Math.min(W,H)*.085);
}
// Krater einer n×n großen Fläche: [x, y, Radius], immer an derselben Stelle
const KR={};
function krater(n){
 if(KR[n])return KR[n];const L=[];
 for(let i=0;i<n*n*.6&&L.length<n*n/22;i++){const r=.22+Math.pow(rnd(i*3+5),3)*1.5,x=r+.1+rnd(i*3+6)*(n-2*r-.2),y=r+.1+rnd(i*3+7)*(n-2*r-.2);if(L.every(k=>Math.hypot(k[0]-x,k[1]-y)>k[2]+r+.35))L.push([x,y,r])}
 return KR[n]=L;
}
// Ein Kreis auf dem Boden ist im Bild eine Ellipse. a, b = halbe Breite und Höhe für Radius 1
function mass(P){const o=P(0,0,0),p=P(1,0,0),q=P(0,1,0);return [Math.hypot(p[0]-o[0],q[0]-o[0]),Math.hypot(p[1]-o[1],q[1]-o[1])]}
// P = Feld nach Bildpunkt, rot = Stelle in der Stadt nach Stelle im gedrehten Bild
function kraterBild(ctx,P,n,rot){
 const [a,b]=mass(P);
 for(const [wx,wy,r] of krater(n)){const [x,y]=P(...rot(wx,wy),0),e=(k,dy,c)=>{ctx.beginPath();ctx.ellipse(x,y+dy*b*r,a*r*k,b*r*k,0,0,7);ctx.fillStyle=c;ctx.fill()};
  e(1,0,'#c3c7ce');e(.86,-.03,'#7f848e');e(.76,.1,'#969ba5')}
}
const GRUND={a:'#a8adb6',b:'#a1a6b0',l:'rgba(30,35,50,.16)',s:'#6d727c',r:'#5b6069'};

const EXTRA={};   // weitere Körper von insel.js: id -> Zeichnung mit denselben Werkzeugen
// Runde Körper. c = Mitte im Bild, F(farbe) = Farbe mit Nacht. Jeder Körper besteht aus Scheiben [z, Radius].
function koerper(ctx,P,vx,vy,z,id,night,s,top){
 const [a,b]=mass(P),F=c=>night>.01?mix(c,'#0a1034',.55*night):c,at=(r,w,h)=>P(vx+r*Math.cos(w),vy+r*Math.sin(w),z+h),mitte=(h,x,y)=>P(vx+(x||0),vy+(y||0),z+h);
 const verlauf=(x,r,c)=>{const g=ctx.createLinearGradient(x-a*r,0,x+a*r,0);g.addColorStop(0,F(mix(c,'#ffffff',.25)));g.addColorStop(.45,F(c));g.addColorStop(1,F(mix(c,'#1c2340',.42)));return g};
 const form=(L,x0,y0)=>{ctx.beginPath();for(let i=0;i<L.length;i++){const [h,r]=L[i],[x,y]=mitte(h,x0,y0);ctx.moveTo(x+a*r,y);ctx.ellipse(x,y,a*r,b*r,0,0,Math.PI*2);
  if(i){const [h1,r1]=L[i-1],[u,v]=mitte(h1,x0,y0);ctx.moveTo(x-a*r,y);ctx.lineTo(x+a*r,y);ctx.lineTo(u+a*r1,v);ctx.lineTo(u-a*r1,v);ctx.closePath()}}};
 const dreh=(L,c,x0,y0)=>{const [x]=mitte(0,x0,y0),r=Math.max(...L.map(q=>q[1]));form(L,x0,y0);ctx.fillStyle=verlauf(x,r,c);ctx.fill()};
 const scheibe=(h,r,c,x0,y0)=>{const [x,y]=mitte(h,x0,y0);ctx.beginPath();ctx.ellipse(x,y,a*r,b*r,0,0,7);ctx.fillStyle=F(c);ctx.fill()};
 const kugel=(r,h,h0,n)=>Array.from({length:(n||9)+1},(_,i)=>{const w=i/(n||9)*Math.PI/2;return [(h0||0)+h*Math.sin(w),r*Math.cos(w)]});
 const lin=(p,q,c,w)=>{ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0],q[1]);ctx.strokeStyle=F(c);ctx.lineWidth=Math.max(.7,w*s);ctx.lineCap='round';ctx.stroke()};
 const flaeche=(L,c)=>{ctx.beginPath();L.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.closePath();ctx.fillStyle=F(c);ctx.fill()};
 const schatten=r=>{const [x,y]=mitte(0);ctx.beginPath();ctx.ellipse(x+a*.08*r,y+b*.06*r,a*r*1.05,b*r*1.05,0,0,7);ctx.fillStyle='rgba(20,24,40,.28)';ctx.fill()};
 // Fenster rund um einen Körper, nur vorne sichtbar. In der Nacht leuchten sie
 const fenster=(r,h,n,g)=>{if(top)return;const y0=mitte(h)[1];for(let i=0;i<n;i++){const w=(i+.5)/n*Math.PI*2,[x,y]=at(r,w,h),k=(y-y0)/(b*r);if(k<.3)continue;ctx.beginPath();ctx.ellipse(x,y,g*24*s*Math.min(1,k*1.15),g*24*s,0,0,7);ctx.fillStyle=mix('#7cc4f0','#ffd866',night);ctx.fill();ctx.strokeStyle=F('#ffffff');ctx.lineWidth=Math.max(.6,1.8*s);ctx.stroke()}};
 // Glaskuppel: durchsichtig, mit Rippen und Glanz
 const glas=(r,h,n)=>{const K=kugel(r,h,.12,12),[x,y]=mitte(h*.5);form(K);const g=ctx.createLinearGradient(x-a*r,0,x+a*r,0);g.addColorStop(0,`rgba(205,238,255,${.5-.1*night})`);g.addColorStop(.5,night>.4?'rgba(255,226,140,.2)':'rgba(150,212,245,.2)');g.addColorStop(1,'rgba(70,130,190,.42)');ctx.fillStyle=g;ctx.fill();
  ctx.strokeStyle=night>.4?'rgba(230,240,255,.5)':'rgba(255,255,255,.75)';ctx.lineWidth=Math.max(.6,1.5*s);
  for(let i=0;i<n;i++){const w=i/n*Math.PI*2;ctx.beginPath();K.forEach(([q,u],j)=>{const p=at(u,w,q);j?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1])});ctx.stroke()}
  for(const j of [4,8]){const [q,u]=K[j],p=mitte(q);ctx.beginPath();ctx.ellipse(p[0],p[1],a*u,b*u,0,0,7);ctx.stroke()}
  if(!top){ctx.beginPath();ctx.ellipse(x-a*r*.42,y-b*r*.35,a*r*.1,a*r*.24,.6,0,7);ctx.fillStyle='rgba(255,255,255,.45)';ctx.fill()}};
 const ring=(r,h,c)=>dreh([[0,r],[h,r]],c);
 const tuer=(r,h)=>{if(top)return;const w=Math.PI/4,[x,y]=at(r,w,0);ctx.fillStyle=F('#5b6472');ctx.beginPath();ctx.arc(x,y-h*22*s,9*s,Math.PI,0);ctx.lineTo(x+9*s,y);ctx.lineTo(x-9*s,y);ctx.closePath();ctx.fill();ctx.fillStyle=mix('#9fd3f5','#ffd866',night);ctx.fillRect(x-4*s,y-h*24*s,8*s,7*s)};
 const licht=(x,y,r,al)=>{if(night<.05)return;const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(255,226,140,${(al*night).toFixed(2)})`);g.addColorStop(1,'rgba(255,226,140,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()};
 const baum=(x,y,h,c)=>{dreh([[.1,.05],[h*.5,.05]],'#8a5a30',x,y);dreh([[h*.4,.12],[h*.55,.24],[h*.8,.2],[h,.04]],c,x,y)};
 // nach hinten zuerst: Dinge innerhalb einer Kuppel nach ihrer Stelle im Bild sortieren
 const innen=L=>L.map(q=>[q,mitte(0,q[0],q[1])[1]]).sort((p,q)=>p[1]-q[1]).forEach(([q])=>q[2](q[0],q[1]));
 ctx.save();
 if(EXTRA[id])EXTRA[id]({ctx,s,a,b,top,night,F,at,mitte,dreh,scheibe,kugel,lin,flaeche,schatten,fenster,glas,ring,tuer,licht,baum,innen});
 else if(id==='mlampe'){const o=mitte(0),t=mitte(1.25);lin(o,t,'#8d95a3',3);dreh([[1.2,.1],[1.3,.14],[1.42,.08]],'#fff3c4');licht(t[0],t[1],44*s,.75)}
 else if(id==='mflagge'){const o=mitte(0),t=mitte(1.6),u=[t[0]+26*s,t[1]+2*s];lin(o,t,'#d5dae2',2.4);flaeche([t,u,[u[0],u[1]+17*s],[t[0],t[1]+17*s]],'#2b4fb3');ctx.beginPath();for(let i=0;i<10;i++){const r=(i%2?2.8:6.6)*s,w=Math.PI/5*i-Math.PI/2,x=t[0]+13*s+r*Math.cos(w),y=t[1]+9.5*s+r*Math.sin(w);i?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.closePath();ctx.fillStyle=F('#fdd835');ctx.fill()}
 else if(id==='mstein'){schatten(.36);dreh([[0,.36],[.2,.38],[.4,.24],[.5,.08]],'#8a8f99',-.05,.05);dreh([[0,.18],[.14,.18],[.24,.05]],'#9da2ac',.25,.15)}
 else if(id==='mkugel'){dreh([[0,.26],[.12,.26]],'#8d95a3');lin(mitte(.1),mitte(.7),'#c9ced8',3);dreh(kugel(.2,.24,.66,5),'#e53935');const t=mitte(.8);licht(t[0],t[1],26*s,.5)}
 else if(id==='mlande'){
  for(let i=0;i<4;i++){const w=i*Math.PI/2,p=at(1.12,w,0);lin(at(.55,w,.75),p,'#c2c8d2',4);dreh([[0,.17],[.06,.17]],'#c2c8d2',1.12*Math.cos(w),1.12*Math.sin(w))}
  dreh([[.1,.2],[.4,.34]],'#6b7280');dreh([[.4,.72],[.95,.78],[1,.7]],'#e0a92e');dreh([[1,.55],[1.5,.6],[1.95,.42],[2.15,.16]],'#e9edf3');fenster(.6,1.45,8,.2);lin(mitte(2.1),mitte(2.6),'#c2c8d2',2);
  if(!top){const p=at(.78,Math.PI/4,.9),q=at(1.15,Math.PI/4,0);for(const d of [-4,4])lin([p[0]+d*s,p[1]],[q[0]+d*s,q[1]],'#ffffff',1.6);for(let i=1;i<5;i++){const t=i/5,x=p[0]+(q[0]-p[0])*t,y=p[1]+(q[1]-p[1])*t;lin([x-4*s,y],[x+4*s,y],'#ffffff',1.4)}}}
 else if(id==='mkuppel'){schatten(1.35);dreh([[0,1.36],[.28,1.36]],'#f28c38');dreh(kugel(1.28,1.22,.28),'#eef1f6');fenster(1.17,.66,8,.3);dreh([[1.46,.22],[1.6,.2]],'#f28c38');tuer(1.36,.9)}
 else if(id==='msolar'){const h=x=>.42+x*.42,q=(x,y)=>mitte(h(-y),x,y);lin(mitte(0),mitte(.42),'#8d95a3',4);flaeche([q(-.46,-.46),q(.46,-.46),q(.46,.46),q(-.46,.46)],'#d5dae2');flaeche([q(-.42,-.42),q(.42,-.42),q(.42,.42),q(-.42,.42)],'#1f4fa8');
  for(const t of [-.21,0,.21]){lin(q(t,-.42),q(t,.42),'#7fb2f0',1);lin(q(-.42,t),q(.42,t),'#7fb2f0',1)}}
 else if(id==='mtank'){schatten(.4);dreh([[0,.38],[.95,.38],[1.12,.32],[1.24,.18],[1.28,.04]],'#dfe6ee');dreh([[.42,.385],[.58,.385]],'#2f9bd8')}
 else if(id==='mglas'){schatten(2.3);ring(2.3,.18,'#eef1f6');scheibe(.18,2.16,'#6d4a2c');
  const p=[];for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){const x=i*.72,y=j*.72;if(Math.hypot(x,y)>1.75)continue;const k=(i+5+j*3)%3;p.push([x,y,(x,y)=>k?dreh([[.18,.2],[.36,.26],[.52,.14]],k>1?'#58b24c':'#8ccf4d',x,y):baum(x,y,1,'#3f9a45')])}innen(p);
  const m=mitte(.6);licht(m[0],m[1],a*2.2,.35);glas(2.24,2.1,12)}
 else if(id==='mstadt'){schatten(3.3);ring(3.3,.2,'#eef1f6');scheibe(.2,3.14,'#6fbf5b');scheibe(.2,.9,'#d8c79a');scheibe(.2,.5,'#58b7ea');
  const haus=(c,d,h)=>(x,y)=>{dreh([[.2,.42],[.2+h,.42]],c,x,y);dreh([[.2+h,.5],[.62+h,.06]],d,x,y);if(!top){const q=mitte(.2+h*.55,x,y);ctx.fillStyle=mix('#8fcdf2','#ffd866',night);for(const e of [-.45,.1])ctx.fillRect(q[0]+e*a*.55,q[1]+b*.32,a*.16,a*.2)}},p=[];
  for(let i=0;i<8;i++){const w=i*Math.PI/4,x=2.15*Math.cos(w),y=2.15*Math.sin(w);p.push([x,y,haus(['#f7e3c0','#f3c7a5','#cfe3f5','#f5d6e0'][i%4],['#d3543f','#4a78c2','#e08b2e','#5a9c5a'][i%4],.7+(i%3)*.35)]);const u=w+Math.PI/8;p.push([2.75*Math.cos(u),2.75*Math.sin(u),(x,y)=>baum(x,y,1,'#3f9a45')]);if(i%2)p.push([1.3*Math.cos(w),1.3*Math.sin(w),(x,y)=>baum(x,y,.8,'#58b24c')])}innen(p);
  const m=mitte(1);licht(m[0],m[1],a*3,.35);glas(3.22,3.1,16)}
 else if(id==='mhalle'){schatten(2.3);dreh([[0,2.3],[.3,2.3]],'#7e57c2');dreh(kugel(2.2,1.7,.3),'#ffcf4a');if(!top){for(let i=0;i<12;i+=1){const w=i/12*Math.PI*2,K=kugel(2.2,1.7,.3);if(at(1,w,0)[1]<mitte(0)[1]-b*.05)continue;ctx.beginPath();K.forEach(([q,u],j)=>{const p=at(u,w,q);j?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1])});ctx.strokeStyle=F('#f28c38');ctx.lineWidth=5*s;ctx.stroke()}}
  fenster(2.12,.85,12,.3);dreh([[1.95,.3],[2.12,.26]],'#7e57c2');tuer(2.3,1.1)}
 else if(id==='mschuessel'){schatten(.9);dreh([[0,.85],[.5,.8],[.62,.6]],'#eef1f6');fenster(.84,.32,8,.18);dreh([[.6,.2],[1.5,.14]],'#8d95a3');
  const [x,y]=mitte(1.9),R=a*1.02;ctx.save();ctx.translate(x,y);if(!top)ctx.rotate(.5);const g=ctx.createLinearGradient(-R,0,R,0);g.addColorStop(0,F('#ffffff'));g.addColorStop(1,F('#a9b2c0'));ctx.beginPath();ctx.ellipse(0,0,R,R*(top?.9:.66),0,0,7);ctx.fillStyle=F('#8d95a3');ctx.fill();ctx.beginPath();ctx.ellipse(0,-R*.05,R*.95,R*(top?.85:.58),0,0,7);ctx.fillStyle=g;ctx.fill();
  ctx.strokeStyle=F('#b9c1cd');ctx.lineWidth=Math.max(.6,1.3*s);ctx.beginPath();ctx.ellipse(0,-R*.05,R*.55,R*(top?.5:.33),0,0,7);ctx.stroke();ctx.restore();
  const t=top?[x,y]:[x+R*.42,y-R*.72];for(const d of [-.5,.5])lin([x+d*R,y+d*R*.4],t,'#6b7280',2);ctx.beginPath();ctx.arc(t[0],t[1],5*s,0,7);ctx.fillStyle=F('#e53935');ctx.fill()}
 else if(id==='mbohr'){scheibe(.02,.72,'#5b6069');scheibe(.03,.56,'#bfe9fb');dreh([[0,.12],[.9,.12]],'#6b7280');const t=mitte(2.7);for(let i=0;i<4;i++){const w=i*Math.PI/2;lin(at(.75,w,0),t,'#f28c38',4)}for(const h of [.8,1.6])for(let i=0;i<4;i++){const r=.75*(1-h/2.7);lin(at(r,i*Math.PI/2,h),at(r,(i+1)*Math.PI/2,h),'#f28c38',2.4)}lin(mitte(.8),t,'#4a4f5a',3);dreh([[2.6,.16],[2.85,.16]],'#e53935');dreh([[0,.16],[.2,.13],[.28,.03]],'#d9f4ff',.62,.5);dreh([[0,.13],[.16,.1],[.22,.02]],'#c4ecfb',.3,.75)}
 else if(id==='mfern'){schatten(1.3);dreh([[0,1.25],[.85,1.25]],'#eef1f6');dreh([[.4,1.26],[.55,1.26]],'#3f6fc4');fenster(1.25,.2,8,.16);dreh(kugel(1.22,1.15,.85),'#c9d3e2');
  if(!top){const p=mitte(1.55),q=[p[0]+a*.95,p[1]-a*.95],d=[7*s,7*s];const o=mitte(1.98);ctx.beginPath();ctx.moveTo(o[0]-9*s,o[1]-2*s);ctx.quadraticCurveTo(o[0]+a*.75,o[1]+2*s,o[0]+a*.9,p[1]+14*s);ctx.lineTo(o[0]+a*.6,p[1]+18*s);ctx.quadraticCurveTo(o[0]+a*.35,o[1]+14*s,o[0]-13*s,o[1]+9*s);ctx.closePath();ctx.fillStyle=F('#2a3040');ctx.fill();
   const v=[p[0]+a*.35,p[1]-a*.2];flaeche([[v[0]-d[0],v[1]-d[1]],[q[0]-d[0]*1.25,q[1]-d[1]*1.25],[q[0]+d[0]*1.25,q[1]+d[1]*1.25],[v[0]+d[0],v[1]+d[1]]],'#f4f6fa');lin([q[0]-d[0]*1.2,q[1]-d[1]*1.2],[q[0]+d[0]*1.2,q[1]+d[1]*1.2],'#3f6fc4',5)}else dreh([[2,.4],[2,.3]],'#2a3040')}
 else if(id==='mrakete')rakete({dreh,schatten,scheibe,flaeche,at,mitte,top,fenster});
 ctx.restore();
}
// Die Rakete steht auf dem Startplatz und fliegt am Anfang zum Mond
function rakete(q){
 const {dreh,schatten,flaeche,at,mitte,top,scheibe}=q;schatten(1.1);scheibe(.02,1.3,'#5b6069');scheibe(.03,1.05,'#747a85');
 const finne=w=>{flaeche([at(.4,w,1.7),at(1.02,w,.75),at(1.02,w,.12),at(.4,w,.6)],'#d63a34')};
 const L=[0,1,2,3].map(i=>[i*Math.PI/2,at(1,i*Math.PI/2,0)[1]]).sort((a,b)=>a[1]-b[1]),m=mitte(0)[1];
 if(!top)L.filter(x=>x[1]<m).forEach(x=>finne(x[0]));
 dreh([[.25,.42],[.5,.3]],'#4a4f5a');dreh([[.5,.46],[1.2,.6],[2.4,.64],[3.6,.55],[4.3,.4]],'#f2f4f8');dreh([[4.3,.4],[4.9,.24],[5.4,.03]],'#d63a34');dreh([[1.6,.625],[1.85,.635]],'#2b4fb3');
 if(!top){L.filter(x=>x[1]>=m).forEach(x=>finne(x[0]));q.fenster(.6,3.2,4,.36)}
 else for(const x of L)flaeche([at(.4,x[0]-.12,1),at(1.05,x[0]-.06,0),at(1.05,x[0]+.06,0),at(.4,x[0]+.12,1)],'#d63a34');
}

// Astronautin oder Astronaut: weißer Anzug, hüpft in hohen, langsamen Sprüngen
function astro(ctx,P,m,vx,vy,z,t,u,night){
 const k=u/30,ph=t/520+m.ph,hop=m.p?Math.abs(Math.sin(ph)):0,[x,y0]=P(vx,vy,z),y=y0-hop*11*k,F=c=>night>.01?mix(c,'#0a1034',.45*night):c;
 ctx.fillStyle='rgba(15,18,32,.3)';ctx.beginPath();ctx.ellipse(x,y0,(6-hop*1.6)*k,(2.6-hop*.7)*k,0,0,7);ctx.fill();
 const w=hop*2.2*k;ctx.fillStyle=F('#c8ced8');ctx.fillRect(x-4.4*k,y-8*k,3.6*k,8*k-w);ctx.fillRect(x+.8*k,y-8*k,3.6*k,8*k-w*.3);
 ctx.fillStyle=F('#9aa3b1');ctx.fillRect(x-6.4*k,y-19*k,12.8*k,10*k);ctx.fillStyle=F('#f4f6fa');ctx.fillRect(x-5*k,y-19.5*k,10*k,12*k);ctx.fillStyle=F(m.c||'#f28c38');ctx.fillRect(x-5*k,y-13*k,10*k,2.4*k);
 ctx.beginPath();ctx.arc(x,y-24*k,6.2*k,0,7);ctx.fillStyle=F('#f4f6fa');ctx.fill();ctx.beginPath();ctx.ellipse(x,y-24*k,4.4*k,3.6*k,0,0,7);ctx.fillStyle=F('#e0a92e');ctx.fill();ctx.beginPath();ctx.ellipse(x-1.5*k,y-25.3*k,1.3*k,.8*k,0,0,7);ctx.fillStyle='rgba(255,255,255,.85)';ctx.fill();
}
// Mondauto: offener Wagen mit vier dicken Rädern, zwei Sitzen und kleiner Schüssel. bx = Quader aus bauwelt.js
function auto(ctx,P,bx,m,vx,vy,z,vd,night,s){
 const strand=m.k==='buggy',[fx,fy]=[[1,0],[0,1],[-1,0],[0,-1]][vd],F=c=>night>.01?mix(c,'#0a1034',.55*night):c;
 const q=(a0,a1,b0,b1,z0,z1,c)=>{const x=[vx+fx*a0-fy*b0,vx+fx*a1-fy*b1],y=[vy+fy*a0+fx*b0,vy+fy*a1+fx*b1];bx(ctx,P,Math.min(...x),Math.min(...y),z+z0,Math.max(...x),Math.max(...y),z+z1,{c:F(c)})};
 const rad=(a,b)=>{const [x,y]=P(vx+fx*a-fy*b,vy+fy*a+fx*b,z+.12);ctx.beginPath();ctx.ellipse(x,y,5.4*s,6*s,0,0,7);ctx.fillStyle=F('#3a3f49');ctx.fill();ctx.beginPath();ctx.arc(x,y,2.4*s,0,7);ctx.fillStyle=F('#c2c8d2');ctx.fill()};
 const R=[[-.24,-.2],[.24,-.2],[-.24,.2],[.24,.2]].sort((p,o)=>P(vx+fx*p[0]-fy*p[1],vy+fy*p[0]+fx*p[1],0)[1]-P(vx+fx*o[0]-fy*o[1],vy+fy*o[0]+fx*o[1],0)[1]);
 rad(...R[0]);rad(...R[1]);q(-.34,.34,-.15,.15,.14,.22,'#e9edf3');
 const teile=[()=>{q(-.12,-.05,-.13,.13,.22,.46,m.c||'#f28c38');q(-.05,.08,-.13,.13,.22,.28,m.c||'#f28c38')},()=>strand?q(-.34,-.14,-.13,.13,.22,.3,'#ffffff'):q(-.34,-.16,-.13,.13,.22,.36,'#e0a92e'),()=>{if(strand){q(.1,.32,-.13,.13,.22,.3,m.c||'#f28c38');return}const [x,y]=P(vx+fx*.27,vy+fy*.27,z+.22),y1=y-17*s;ctx.strokeStyle=F('#c2c8d2');ctx.lineWidth=Math.max(.6,1.6*s);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y1);ctx.stroke();ctx.beginPath();ctx.ellipse(x,y1,7*s,4.4*s,-.4,0,7);ctx.fillStyle=F('#ffffff');ctx.fill()}];
 if(fx+fy>0){teile[1]();teile[0]();teile[2]()}else{teile[2]();teile[0]();teile[1]()}
 rad(...R[2]);rad(...R[3]);
 if(night>.05){const [x,y]=P(vx+fx*.5,vy+fy*.5,z+.15),g=ctx.createRadialGradient(x,y,0,x,y,22*s);g.addColorStop(0,`rgba(255,240,180,${(.6*night).toFixed(2)})`);g.addColorStop(1,'rgba(255,240,180,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,22*s,0,7);ctx.fill()}
}
const MASS={};for(const [id,,,r,hh] of SP)MASS[id]=[r,hh];

// Rakete frei im Bild: Fuß bei x, y, gr = Höhe in Bildpunkten, feuer 0 bis 1
function raketeBild(ctx,x,y,gr,feuer,t){
 const s=gr/190;ctx.save();ctx.translate(x,y);
 if(feuer){for(const [w,l,c] of [[17,70,'#ff7a1a'],[11,48,'#ffc02e'],[5,28,'#fff6cf']]){const L=l*feuer*(1+.18*Math.sin(t/38+w));ctx.beginPath();ctx.moveTo(-w*s,-14*s);ctx.quadraticCurveTo(-w*.8*s,(L*.5)*s,0,L*s);ctx.quadraticCurveTo(w*.8*s,(L*.5)*s,w*s,-14*s);ctx.closePath();ctx.fillStyle=c;ctx.fill()}}
 const pf=(d,c)=>{ctx.beginPath();d.forEach((p,i)=>i?ctx.lineTo(p[0]*s,p[1]*s):ctx.moveTo(p[0]*s,p[1]*s));ctx.closePath();ctx.fillStyle=c;ctx.fill()};
 pf([[-26,-70],[-50,-24],[-50,0],[-22,-22]],'#d63a34');pf([[26,-70],[50,-24],[50,0],[22,-22]],'#a82a2a');pf([[-14,-20],[14,-20],[18,-6],[-18,-6]],'#4a4f5a');
 const g=ctx.createLinearGradient(-32*s,0,32*s,0);g.addColorStop(0,'#ffffff');g.addColorStop(.5,'#eef1f6');g.addColorStop(1,'#aab3c2');
 ctx.beginPath();ctx.moveTo(-22*s,-18*s);ctx.bezierCurveTo(-40*s,-70*s,-34*s,-120*s,-20*s,-146*s);ctx.lineTo(20*s,-146*s);ctx.bezierCurveTo(34*s,-120*s,40*s,-70*s,22*s,-18*s);ctx.closePath();ctx.fillStyle=g;ctx.fill();
 ctx.beginPath();ctx.moveTo(-20*s,-146*s);ctx.quadraticCurveTo(-12*s,-172*s,0,-188*s);ctx.quadraticCurveTo(12*s,-172*s,20*s,-146*s);ctx.closePath();ctx.fillStyle='#d63a34';ctx.fill();
 for(const [r,c] of [[14,'#2b4fb3'],[10,'#9fd3f5']]){ctx.beginPath();ctx.arc(0,-108*s,r*s,0,7);ctx.fillStyle=c;ctx.fill()}
 pf([[-31,-62],[31,-62],[30,-52],[-30,-52]],'#2b4fb3');pf([[-4,-52],[4,-52],[4,-8],[-4,-8]],'#d63a34');ctx.restore();
}

// Startbild: Rakete auf der Rampe, hoch = wie weit sie schon weg ist (0 bis 1), voll = Füllung des Tanks
function start(ctx,W,H,hoch,t,voll){
 himmel(ctx,W,H,false);const mx=W*.82,my=H*.26,mr=Math.min(W,H)*.13;ctx.beginPath();ctx.arc(mx,my,mr,0,7);ctx.fillStyle='#e8e6da';ctx.fill();
 for(const [a,b,c] of [[-.3,-.2,.24],[.35,.1,.17],[-.1,.45,.2],[.2,-.5,.12]]){ctx.beginPath();ctx.arc(mx+a*mr,my+b*mr,c*mr,0,7);ctx.fillStyle='#cfccbd';ctx.fill()}
 const by=H*.88+hoch*H*1.2,gr=Math.min(H*.68,300);ctx.fillStyle='#3f8f4a';ctx.beginPath();ctx.ellipse(W/2,by+H*.5,W*.9,H*.52,0,0,7);ctx.fill();ctx.fillStyle='#8d95a3';ctx.fillRect(W/2-gr*.42,by-gr*.03,gr*.84,gr*.05);
 const tx=W/2-gr*.62,q=v=>{ctx.fillStyle='#8d95a3';for(let i=0;i<6;i++)ctx.fillRect(tx-gr*.05,by-gr*(.15+i*.14),gr*.1,gr*.012);ctx.fillRect(tx-gr*.05,by-gr*.9,gr*.014,gr*.9);ctx.fillRect(tx+gr*.036,by-gr*.9,gr*.014,gr*.9)};q();
 if(voll!=null){const w=gr*.17,hh=gr*.55,x=W/2+gr*.5,y=by-hh;ctx.fillStyle='#2a3040';ctx.fillRect(x,y,w,hh);ctx.fillStyle='#53c26b';ctx.fillRect(x+2,y+2+(hh-4)*(1-voll),w-4,(hh-4)*voll);ctx.strokeStyle='#d5dae2';ctx.lineWidth=2;ctx.strokeRect(x,y,w,hh)}
 raketeBild(ctx,W/2,by-gr*.04-hoch*H*1.25-(hoch?0:0),gr,hoch>0||t<0?1:0,Math.abs(t));
}
// Der Flug: Countdown, Start, Weltall, Landung. Danach (oder nach „Überspringen“) geht es mit fertig() weiter
function flug(app,fertig){
 const c=document.createElement('canvas');c.className='mondflug';const txt=h('p',{className:'stars',role:'status',style:'text-align:center;font-size:1.3rem',textContent:'3'}),b=btn('Überspringen',fertig);
 app.append(h('h1',{className:'nurlese',textContent:'Flug zum Mond'}),c,txt,b);if(window.animOn&&!animOn()){txt.textContent='Deine Rakete ist gelandet!';b.textContent='🌙 Aussteigen';b.className='pri'}
 let t0=0;const sag=t=>{if(txt.textContent!==t)txt.textContent=t},weich=k=>k*k*(3-2*k);
 const bild=(ts)=>{
  if(!c.isConnected)return;if(!t0)t0=ts;const still=window.animOn&&!animOn(),t=still?11.9:(ts-t0)/1000,W=c.clientWidth,H=c.clientHeight,d=Math.min(1.5,window.devicePixelRatio||1);
  if(c.width!==Math.round(W*d)||c.height!==Math.round(H*d)){c.width=Math.round(W*d);c.height=Math.round(H*d)}
  const x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);
  if(t<5){start(x,W,H,t<3?0:Math.pow((t-3)/2,2),t>2.4?-ts:0);sag(t<3?String(3-Math.floor(t)):'Los geht es!')}
  else if(t<8){const k=(t-5)/3;himmel(x,W,H,false);x.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<26;i++){const y=((rnd(i+7)+k*2.4*(.5+rnd(i+50)))%1)*H;x.fillRect(rnd(i+90)*W,y,1.6,14)}
   erde(x,W*.22,H*(.75+k*.5),H*.16*(1.2-k*.5));raketeBild(x,W/2+Math.sin(t*2)*6,H*.72,Math.min(H*.42,240),.8,ts);sag('Unterwegs zum Mond')}
  else{const k=Math.min(1,(t-8)/3.2),u=weich(k),gr=Math.min(H*.42,240);himmel(x,W,H,true);x.fillStyle=GRUND.a;x.beginPath();x.ellipse(W/2,H*1.28,W*.95,H*.5,0,0,7);x.fill();
   for(const [a,b2,r] of [[.2,.9,.05],[.8,.93,.07],[.62,.86,.03],[.35,.97,.06]]){x.beginPath();x.ellipse(W*a,H*b2,W*r,W*r*.35,0,0,7);x.fillStyle=GRUND.s;x.fill()}
   if(k>.6){x.fillStyle=`rgba(220,223,230,${(.6*(k-.6)/.4*(t<12?1:0)).toFixed(2)})`;for(const m of [-1,1]){x.beginPath();x.ellipse(W/2+m*gr*.4,H*.85,gr*.35*(k-.3),gr*.09,0,0,7);x.fill()}}
   raketeBild(x,W/2,H*(-.1+.95*u),gr,k<1?.9-.5*u:0,ts);sag(k<1?'Wir landen':'Deine Rakete ist gelandet!')}
  if(still)return;if(t>12.4){fertig();return}requestAnimationFrame(bild)};
 requestAnimationFrame(bild);
}

// Texte für bauwelt.js
const txt={id:'mond',e:'🌙',titel:'Mondstation',name:'Mondstation',std:'mo_wohn',weg:'mondweg',cat:'mh',deko:'mw',frei:'freien Mondboden',boden:'🌙 Mondboden',derBoden:'Der Mondboden',leute:'🧑‍🚀',nichts:'🛏️ Das sind die Betten für Astronauten. Auf dem Mond gibt es keine Steuern und keine Gehälter.',
 los:`Baue deine eigene Station auf dem Mond! Zuerst muss die Rakete tanken: Dafür brauchst du ${JE} neue richtige Antworten.`,start:'🚀 Mission starten',warten:(z,r)=>`⛽ Der Tank: ${z} von ${JE}. Noch ${r} neue richtige Antworten, dann startet deine Rakete.`,voll:'Der Tank ist voll. Alles bereit für den Start!',ab:'🚀 Zum Mond fliegen',
 kurz:z=>`🚀 Deine Mondrakete: ${z} von ${JE} Antworten getankt.`,kurzVoll:'🚀 Deine Rakete ist vollgetankt! Flieg zum Mond.',alle:'🔬 Du hast alles erforscht!'};
// Was am Anfang da ist: [Bauteile {Feld: Teil}, Gebäude [[id, x, y]]]
function anfang(){const b={};for(let i=6;i<15;i++)for(let j=6;j<15;j++){const e=Math.max(Math.abs(i-10),Math.abs(j-10));if(e===3||e===2)b[i+','+j+',0']=e===3?'mondweg':'mondpfad'}b['14,6,0']='mflagge';return [b,[['mo_lande',9,9]]]}

window.Mond={EXTRA,NEED,BETT,txt,anfang,start,flug,JE,MAX,BL,SP,PREIS,GEB,MASS,GRUND,ist,census,stand,himmel,kraterBild,koerper,astro,auto,raketeBild,erde};
})();
