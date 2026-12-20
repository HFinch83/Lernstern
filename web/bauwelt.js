// Bauwelt: jedes Kind hat eigene Bauplätze aus bunten Blöcken (eigenes Design).
// Neue Blöcke werden mit Sternen (höchste je erreichte Zahl, nichts wird verbraucht)
// und mit Abzeichen freigeschaltet. Bauten werden pro Gerät gespeichert (lernstern-bau).
(function(){
const st=document.createElement('style');
st.textContent=`.bwc{display:block;width:100%;height:min(54vh,420px);border-radius:16px;background:linear-gradient(#bfe6ff,#eaf7ff);touch-action:none;margin:8px 0}
@media (prefers-color-scheme:dark){.bwc{background:linear-gradient(#1d2b55,#2c3f73)}}
.bwbar{display:flex;gap:4px}.bwbar button{flex:1;min-width:0;padding:4px 0;min-height:46px;font-size:1.05rem}
.bwbar .on,.bwpal .on{border-color:var(--acc);box-shadow:0 0 0 2px var(--acc)}
.bwpal{display:flex;flex-wrap:wrap;gap:6px;padding:6px 2px 8px}
.bwpal button{flex:none;width:76px;padding:4px;min-height:0;display:flex;flex-direction:column;align-items:center;font-size:.72rem;line-height:1.1}
.bwpal canvas,.bwpal .fi{width:48px;height:48px;display:block}.bwpal .fi svg{width:100%;height:100%}
.bwpal button:disabled{opacity:.45}.bwpal .lk{color:var(--star);font-weight:700}
.bwlib{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:10px;margin-top:14px}
.bwlib button{padding:6px;display:flex;flex-direction:column;align-items:center;gap:4px;font-weight:700;font-size:.95rem}
.bwlib canvas{width:100%;height:110px;display:block;border-radius:10px;background:linear-gradient(#bfe6ff,#eaf7ff)}
.bwhint{font-size:.9rem;margin:2px 0 6px}
.bwtabs{display:flex;flex-wrap:wrap;gap:4px;margin-top:8px}.bwtabs button{flex:1 1 40%;min-height:40px;padding:4px 8px;font-size:.85rem}
.bwtabs .on{border-color:var(--acc);box-shadow:0 0 0 2px var(--acc)}.bwtabs .dreh{flex:1 1 100%;font-weight:700}`;
document.head.append(st);

const N=12,HMAX=12,TW=64,TH=32,BH=34,MAXB=24;
// ---------- Bauteile: [id, Name, Freischaltung (Sterne oder Abzeichen), Aussehen] ----------
// Aussehen: c Farbe, t Farbe oben, p Muster, a durchsichtig, k Form (c Würfel, s Treppe, r Dachschräge),
// hh Höhe (Platten), g Gruppe (b Blöcke, f Türen & Fenster, d Dach, g Garten)
const BL=[
 ['holz','Holz',0,{c:'#b9824a',p:'planks'}],['stein','Stein',0,{c:'#9aa1a8',p:'cobble'}],['gras','Gras',0,{c:'#8b5a2b',t:'#5cbf4a',p:'grass'}],
 ['putz','Hauswand',0,{c:'#efe3c8',p:'plaster'}],['platteh','Holzplatte',0,{c:'#b9824a',p:'planks',hh:.5}],
 ['rot','Rot',0,{c:'#e53935'}],['blau','Blau',0,{c:'#1e88e5'}],['gelb','Gelb',0,{c:'#fdd835'}],['gruen','Grün',0,{c:'#43a047'}],['weiss','Weiß',0,{c:'#f4f4f4'}],
 ['treppeh','Holztreppe',5,{c:'#b9824a',p:'planks',k:'s'}],['erde','Erde',5,{c:'#8b5a2b',p:'dots'}],['plattes','Steinplatte',10,{c:'#9aa1a8',p:'cobble',hh:.5}],
 ['sand','Sand',10,{c:'#e9d38f',p:'dots'}],['orange','Orange',15,{c:'#fb8c00'}],['lila','Lila',15,{c:'#8e24aa'}],
 ['ziegel','Ziegel',20,{c:'#c0533a',p:'brick'}],['treppes','Steintreppe',25,{c:'#9aa1a8',p:'cobble',k:'s'}],['fachwerk','Fachwerk',35,{c:'#f3ead6',p:'timber'}],
 ['laub','Blätter',40,{c:'#3e9a3a',p:'leaf'}],['stamm','Baumstamm',45,{c:'#7a5230',t:'#c59a63',p:'log'}],['wasser','Wasser',55,{c:'#2f8ee5',p:'water',a:.62}],
 ['saeule','Säule',70,{c:'#e8e4da',t:'#f4f1ea',p:'pillar'}],['schnee','Schnee',90,{c:'#fbfdff',p:'dots'}],
 ['pink','Pink',110,{c:'#ec407a'}],['tuerkis','Türkis',110,{c:'#00acc1'}],['eis','Eis',130,{c:'#a9dcf5',p:'ice',a:.8}],['schwarz','Schwarz',150,{c:'#2b3238'}],
 ['marmor','Marmor',160,{c:'#f1eee9',p:'marble'}],
 ['truhe','Schatztruhe',180,{c:'#8d5a2b',p:'chest'}],['gold','Gold',220,{c:'#f2c230',p:'shine'}],['kristall','Kristall',280,{c:'#6fe3e8',p:'crystal'}],
 ['regenbogen','Regenbogen',350,{c:'#e53935',p:'rainbow'}],
 ['glut','Glutstein','streak3',{c:'#e8621c',p:'glow'}],['ziel','Zielscheibe','perfect',{c:'#fafafa',p:'target'}],['buch','Bücherregal','fleiss',{c:'#8d5a2b',p:'books'}],
 ['kompass','Kompass','explorer',{c:'#2e6f9e',p:'compass'}],['sternblock','Sternblock','level10',{c:'#1a237e',p:'star'}],
 // Türen & Fenster (sitzen als Block in der Wand)
 ['fenster','Fenster',0,{c:'#d9f2ff',p:'window',a:.55,g:'f'}],['tuer','Tür',0,{c:'#a8703c',p:'door',g:'f'}],
 ['wfenster','Wand mit Fenster',0,{c:'#efe3c8',p:'wwin',g:'f'}],['laden','Fenster mit Läden',10,{c:'#efe3c8',p:'shutter',g:'f'}],
 ['glas','Glas',10,{c:'#cfefff',p:'glass',a:.38,g:'f'}],['tuerrot','Rote Haustür',15,{c:'#c62828',p:'door',g:'f'}],
 ['rundf','Rundfenster',20,{c:'#efe3c8',p:'roundwin',g:'f'}],['blumenf','Fenster mit Blumenkasten',30,{c:'#efe3c8',p:'flowerwin',g:'f'}],
 ['glastuer','Glastür',35,{c:'#f4f4f4',p:'glassdoor',g:'f'}],['bogenf','Bogenfenster',45,{c:'#9aa1a8',p:'archwin',g:'f'}],
 ['ziegelf','Ziegelwand mit Fenster',55,{c:'#c0533a',p:'brickwin',g:'f'}],['garage','Garagentor',60,{c:'#cfd8dc',p:'garage',g:'f'}],
 ['buntf','Buntes Fenster',80,{c:'#9aa1a8',p:'stained',g:'f'}],['gitterf','Gitterfenster',100,{c:'#9aa1a8',p:'bars',g:'f'}],
 ['burgtor','Burgtor',120,{c:'#6d4423',p:'gate',g:'f'}],
 // Dach
 ['dachr','Dachschräge rot',0,{c:'#c0392b',p:'roof',k:'r',g:'d'}],['dach','Dachziegel',5,{c:'#9c2f24',p:'roof',g:'d'}],
 ['dachg','Dachschräge grau',10,{c:'#5f6b75',p:'roof',k:'r',g:'d'}],['flach','Flachdach',15,{c:'#78848c',p:'dots',hh:.5,g:'d'}],
 ['dachh','Dachschräge Holz',20,{c:'#9a6a3a',p:'planks',k:'r',g:'d'}],['dachb','Dachschräge blau',40,{c:'#2f5fa8',p:'roof',k:'r',g:'d'}],
 ['kamin','Schornstein',50,{c:'#8e3b2b',p:'chimney',g:'d'}],['dachgr','Dachschräge grün',60,{c:'#3f8f4a',p:'roof',k:'r',g:'d'}],
 ['stroh','Strohdach',90,{c:'#d9b45a',p:'straw',k:'r',g:'d'}],['dachgo','Turmdach gold',200,{c:'#f2c230',p:'roof',k:'r',g:'d'}],
 // Garten (flache Platten und Blöcke)
 ['weg','Gartenweg',0,{c:'#b8b2a6',p:'pavers',hh:.12,g:'g'}],['beet','Blumenbeet',5,{c:'#7a4b25',p:'bed',hh:.3,g:'g'}],
 ['hecke','Hecke',15,{c:'#2e7d32',p:'leaf',g:'g'}],['kies','Kiesweg',20,{c:'#cfc6b4',p:'dots',hh:.12,g:'g'}],
 ['gemuese','Gemüsebeet',30,{c:'#6d4321',p:'veg',hh:.3,g:'g'}],['teich','Teich',40,{c:'#9aa1a8',p:'pond',hh:.2,g:'g'}]];
// Dekoration (steht in einem Feld, ist kein Würfel) – alles im Garten
const SP=[['blume','Blume',0],['zaun','Zaun',0],['steine','Steine',5],['tulpe','Tulpe',10],['sonnenbl','Sonnenblume',10],['bank','Gartenbank',15],
 ['busch','Busch',20],['wzaun','Weißer Zaun',20],['vogelhaus','Vogelhaus',25],['briefk','Briefkasten',30],['kanne','Gießkanne',35],
 ['apfel','Apfelbaum',45],['fahne','Fahne',50],['kuerbis','Kürbis',50],['tanne','Tanne',60],['laterne','Laterne',70],['brunnen','Brunnen',75],
 ['kaktus','Kaktus',80],['huette','Hundehütte',85],['schaukel','Schaukel',95],['pilz','Pilz',100],['schirm','Sonnenschirm',105],
 ['zwerg','Gartenzwerg',120],['baum','Bäumchen',140],['rosen','Rosenbogen',150],['palme','Palme',170],['schneem','Schneemann',200],['fackel','Fackel','streak7']];
const TALL=new Set(['fahne','laterne','baum','apfel','tanne','palme','schaukel','rosen','schirm','sonnenbl','vogelhaus']);
const GR=[['b','🧱 Blöcke'],['f','🚪 Türen & Fenster'],['d','🏠 Dach'],['g','🌷 Garten']];
const DEF={};for(const [id,name,u,s] of BL)DEF[id]=Object.assign({id,name,u,k:'c',g:'b'},s);for(const [id,name,u] of SP)DEF[id]={id,name,u,k:'s2',g:'g'};
for(const d of Object.values(DEF)){d.dir=d.k==='s'||d.k==='r';if(d.k==='s2')d.k='x'}
// gespeicherter Wert: "id" oder "id:Richtung" (0 +x, 1 +y, 2 -x, 3 -y, Richtung in die es abwärts geht)
const parseB=v=>{const i=v.indexOf(':');return i<0?[v,0]:[v.slice(0,i),+v.slice(i+1)||0]};

// ---------- Hilfen ----------
function sh(c,f){const n=parseInt(c.slice(1),16);let r=n>>16,g=(n>>8)&255,b=n&255;const m=x=>Math.max(0,Math.min(255,Math.round(f<0?x*(1+f):x+(255-x)*f)));return 'rgb('+m(r)+','+m(g)+','+m(b)+')'}
const rnd=i=>{const x=Math.sin(i*12.9898+7.233)*43758.5453;return x-Math.floor(x)};
const peak=n=>window.figPeak?figPeak(n):0;
const isLock=(n,u,p)=>typeof u==='string'?!(window.hasBadge&&hasBadge(n,u)):u>p;
const lockTxt=u=>typeof u==='string'?'🔒 '+(window.badgeName?badgeName(u):u):'🔒 '+u+' ★';
const kidName=()=>S.who||AVCL[S.cl];
const myFigs=n=>{try{return ((JSON.parse(localStorage.getItem('lernstern-figur'))||{}).lib||{})[n]||[]}catch(e){return []}};

// ---------- Speicher ----------
const BK='lernstern-bau';
let BS={};try{BS=JSON.parse(localStorage.getItem(BK))||{}}catch(e){}
BS.lib=BS.lib||{};
const saveB=()=>{try{localStorage.setItem(BK,JSON.stringify(BS))}catch(e){}};
const lib=n=>BS.lib[n]=BS.lib[n]||[];

// ---------- Zeichnen ----------
const rot=(x,y,r)=>r===1?[N-1-y,x]:r===2?[N-1-x,N-1-y]:r===3?[y,N-1-x]:[x,y];
const unrot=(x,y,r)=>rot(x,y,(4-r)%4);
const solid=d=>d&&d.k==='c'&&!d.a&&!d.hh;
// Fläche mit Muster: o Ecke, e1/e2 Kanten, f 0 oben, 1 links, 2 rechts
function face(ctx,o,e1,e2,d,f,seed){
 const P=(u,v)=>[o[0]+u*e1[0]+v*e2[0],o[1]+u*e1[1]+v*e2[1]];
 const quad=(u0,v0,u1,v1,col)=>{ctx.beginPath();const a=P(u0,v0),b=P(u1,v0),c=P(u1,v1),e=P(u0,v1);ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(c[0],c[1]);ctx.lineTo(e[0],e[1]);ctx.closePath();ctx.fillStyle=col;ctx.fill()};
 const line=(u0,v0,u1,v1,col,w)=>{const a=P(u0,v0),b=P(u1,v1);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.strokeStyle=col;ctx.lineWidth=w||1;ctx.stroke()};
 const k=[0,-.16,-.32,-.16,-.08,.04,.04][f]||0,base=f===0&&d.t?d.t:d.c,col=sh(base,k),dk=sh(base,k-.22),lt=sh(base,Math.min(.5,k+.35));
 const lw=Math.max(.6,Math.hypot(e1[0],e1[1])/40);
 ctx.globalAlpha=d.a||1;quad(0,0,1,1,col);
 const pg=(pts,c)=>{ctx.beginPath();pts.forEach((q,i)=>{const a=P(q[0],q[1]);i?ctx.lineTo(a[0],a[1]):ctx.moveTo(a[0],a[1])});ctx.closePath();ctx.fillStyle=c;ctx.fill()};
 const circ=(cu,cv,r)=>{const o=[];for(let i=0;i<20;i++){const w=i*Math.PI/10;o.push([cu+r*Math.cos(w),cv+r*Math.sin(w)])}return o};
 const gl=sh('#8fcdf2',k),wf='#fbfbf8';
 const win=(u0,v0,u1,v1)=>{quad(u0,v0,u1,v1,gl);line(u0+.05,v0+.08,u0+.18,v0+.08,'#fff',lw*1.4);for(const [a,b,c,e] of [[u0,v0,u1,v0],[u0,v1,u1,v1],[u0,v0,u0,v1],[u1,v0,u1,v1],[(u0+u1)/2,v0,(u0+u1)/2,v1],[u0,(v0+v1)/2,u1,(v0+v1)/2]])line(a,b,c,e,wf,lw*1.8)};
 const side=f!==0;
 switch(d.p){
 case 'planks':for(const v of [1/3,2/3])line(0,v,1,v,dk,lw);for(let i=0;i<3;i++){const u=.25+.5*((i+seed)%2);line(u,i/3,u,(i+1)/3,dk,lw)}break;
 case 'cobble':for(let i=0;i<6;i++){const u=rnd(seed*7+i*3+f),v=rnd(seed*5+i*7+f);quad(u*.75,v*.75,u*.75+.22,v*.75+.18,i%2?dk:lt)}break;
 case 'grass':if(f===0){for(let i=0;i<6;i++){const u=rnd(seed+i),v=rnd(seed*3+i);quad(u*.85,v*.85,u*.85+.1,v*.85+.1,sh(d.t,-.25))}}else{quad(0,0,1,.28,sh(d.t,k));for(let i=0;i<5;i++)quad(i*.2+.05,.26,i*.2+.12,.36,sh(d.t,k))}break;
 case 'dots':for(let i=0;i<7;i++){const u=rnd(seed*3+i+f*11),v=rnd(seed*9+i*5+f);quad(u*.88,v*.88,u*.88+.08,v*.88+.08,i%2?dk:lt)}break;
 case 'brick':for(const v of [.25,.5,.75])line(0,v,1,v,lt,lw*1.3);for(let r=0;r<4;r++)for(const u of r%2?[.25,.75]:[.5])line(u,r/4,u,(r+1)/4,lt,lw*1.3);break;
 case 'roof':for(let r=0;r<4;r++){line(0,(r+1)/4,1,(r+1)/4,dk,lw*1.4);for(let i=0;i<4;i++)line((i+(r%2)*.5)/4,r/4,(i+(r%2)*.5)/4,(r+1)/4,dk,lw)}break;
 case 'glass':ctx.globalAlpha=.9;line(.2,.15,.45,.15,'#fff',lw*1.6);line(.2,.3,.3,.3,'#fff',lw*1.6);line(0,0,1,0,'#e8f8ff',lw);line(0,1,1,1,'#e8f8ff',lw);line(0,0,0,1,'#e8f8ff',lw);line(1,0,1,1,'#e8f8ff',lw);break;
 case 'leaf':for(let i=0;i<9;i++){const u=rnd(seed*4+i+f*13),v=rnd(seed*6+i*3+f);quad(u*.85,v*.85,u*.85+.14,v*.85+.12,i%3?dk:lt)}break;
 case 'log':if(f===0){quad(.15,.15,.85,.85,sh(d.t,-.15));quad(.32,.32,.68,.68,sh(d.t,0))}else for(const u of [.18,.45,.72])line(u,0,u+.06,1,dk,lw*1.3);break;
 case 'water':if(f===0)for(const v of [.3,.65]){line(.15,v,.4,v-.08,'#e3f4ff',lw*1.3);line(.4,v-.08,.65,v,'#e3f4ff',lw*1.3)}break;
 case 'door':if(f){quad(.18,.1,.82,1,dk);quad(.24,.16,.76,.52,sh(d.c,k-.1));quad(.62,.56,.7,.64,'#f2c230')}else line(0,.5,1,.5,dk,lw);break;
 case 'window':ctx.globalAlpha=1;for(const [a,b,c,e] of [[0,0,1,0],[0,1,1,1],[0,0,0,1],[1,0,1,1],[.5,0,.5,1],[0,.5,1,.5]])line(a,b,c,e,'#f5f5f5',lw*2.2);break;
 case 'ice':line(.15,.2,.5,.55,'#fff',lw);line(.5,.55,.8,.4,'#fff',lw);break;
 case 'chest':if(f){quad(0,.38,1,.5,'#5d3a1a');quad(.42,.33,.58,.6,'#f2c230')}else{line(0,.5,1,.5,'#5d3a1a',lw*2)}break;
 case 'shine':line(.15,.75,.45,.2,'#fff7c2',lw*2.4);line(.35,.85,.55,.5,'#fff7c2',lw*1.6);break;
 case 'crystal':quad(.2,.2,.5,.5,lt);quad(.5,.5,.8,.8,dk);line(0,1,1,0,lt,lw);break;
 case 'rainbow':{const C=['#e53935','#fb8c00','#fdd835','#43a047','#1e88e5','#8e24aa'];for(let i=0;i<6;i++)quad(0,i/6,1,(i+1)/6,sh(C[i],k));break}
 case 'glow':for(let i=0;i<5;i++){const u=rnd(seed+i*3+f),v=rnd(seed*2+i+f*5);line(u,v,Math.min(1,u+.25),Math.min(1,v+.2),'#ffe14d',lw*1.6)}break;
 case 'target':quad(.1,.1,.9,.9,sh('#e53935',k));quad(.25,.25,.75,.75,col);quad(.4,.4,.6,.6,sh('#e53935',k));break;
 case 'books':if(f){const C=['#e53935','#1e88e5','#43a047','#fdd835','#8e24aa','#fb8c00'];line(0,.5,1,.5,dk,lw*2);for(let r=0;r<2;r++)for(let i=0;i<6;i++)quad(.06+i*.15,r*.5+.08,.06+i*.15+.11,r*.5+.46,sh(C[(i+r*2+seed)%6],k))}break;
 case 'compass':quad(.2,.2,.8,.8,sh('#f4f4f4',k));line(.5,.25,.5,.5,'#e53935',lw*2);line(.5,.5,.5,.75,'#263238',lw*2);break;
 case 'plaster':for(let i=0;i<6;i++){const u=rnd(seed*3+i+f*11),v=rnd(seed*9+i*5+f);quad(u*.9,v*.9,u*.9+.06,v*.9+.06,sh(base,k-.07))}break;
 case 'timber':{const B='#5d3a1a';for(const [a,b,c,e] of [[0,0,1,0],[0,1,1,1],[0,0,0,1],[1,0,1,1]])line(a,b,c,e,B,lw*3);if(side){line(0,.5,1,.5,B,lw*2.6);line(0,1,.5,.5,B,lw*2.2);line(.5,.5,1,0,B,lw*2.2)}break}
 case 'pillar':if(side){quad(0,0,1,.1,dk);quad(0,.9,1,1,dk);for(const u of [.2,.4,.6,.8])line(u,.12,u,.88,dk,lw)}else pg(circ(.5,.5,.38),lt);break;
 case 'marble':line(.1,.2,.5,.45,'#b8b0a4',lw);line(.5,.45,.9,.35,'#b8b0a4',lw);line(.3,.7,.7,.92,'#c9c2b6',lw);break;
 case 'wwin':if(side)win(.22,.18,.78,.72);break;
 case 'shutter':if(side){win(.3,.18,.7,.7);const G=sh('#2e7d32',k);quad(.07,.18,.28,.7,G);quad(.72,.18,.93,.7,G);for(const u of [.175,.825])line(u,.2,u,.68,sh('#1b5e20',k),lw)}break;
 case 'roundwin':if(side){pg(circ(.5,.45,.32),wf);pg(circ(.5,.45,.26),gl);line(.24,.45,.76,.45,wf,lw*1.6);line(.5,.19,.5,.71,wf,lw*1.6)}break;
 case 'flowerwin':if(side){win(.22,.1,.78,.55);quad(.14,.62,.86,.76,sh('#8d5a2b',k));const C=['#e53935','#fdd835','#ec407a','#ff7043'];for(let i=0;i<5;i++){quad(.18+i*.13,.56,.24+i*.13,.63,sh('#43a047',k));quad(.17+i*.13,.5,.25+i*.13,.57,sh(C[(i+seed)%4],k))}}break;
 case 'archwin':if(side){const a=[[.26,.88],[.26,.46]];for(let i=0;i<=10;i++){const w=Math.PI+i*Math.PI/10;a.push([.5+.24*Math.cos(w),.46+.24*Math.sin(w)])}a.push([.74,.88]);pg(a,wf);const b=a.map(([u,v])=>[.5+(u-.5)*.8,v<.6?.46+(v-.46)*.8:v-.04]);pg(b,sh('#3b6ea5',k));line(.5,.26,.5,.84,wf,lw*1.4);line(.31,.55,.69,.55,wf,lw*1.4)}break;
 case 'brickwin':for(const v of [.25,.5,.75])line(0,v,1,v,lt,lw*1.3);for(let r=0;r<4;r++)for(const u of r%2?[.25,.75]:[.5])line(u,r/4,u,(r+1)/4,lt,lw*1.3);if(side)win(.22,.2,.78,.72);break;
 case 'stained':if(side){const C=['#e53935','#fdd835','#1e88e5','#43a047','#8e24aa','#fb8c00'];quad(.18,.12,.82,.86,'#37474f');for(let i=0;i<3;i++)for(let j=0;j<3;j++)quad(.21+i*.205,.15+j*.235,.21+i*.205+.18,.15+j*.235+.205,sh(C[(i+j*2+seed)%6],k+.1))}break;
 case 'bars':if(side){quad(.22,.18,.78,.76,'#263238');for(const u of [.36,.5,.64])line(u,.18,u,.76,'#90a4ae',lw*1.6);line(.22,.47,.78,.47,'#90a4ae',lw*1.4)}break;
 case 'glassdoor':if(side){quad(.16,.06,.84,1,sh('#e0e0e0',k));quad(.24,.12,.76,.9,gl);line(.3,.2,.42,.2,'#fff',lw*1.4);quad(.66,.5,.72,.6,'#9e9e9e')}else line(0,.5,1,.5,dk,lw);break;
 case 'garage':if(side){for(let v=.15;v<.98;v+=.14)line(.04,v,.96,v,dk,lw*1.3);quad(.42,.78,.58,.84,'#607d8b')}break;
 case 'gate':for(const u of [.25,.5,.75])line(u,0,u,1,dk,lw*1.2);if(side){const I='#37474f';quad(0,.18,1,.26,I);quad(0,.7,1,.78,I);for(const u of [.12,.37,.62,.87])for(const v of [.22,.74])quad(u-.025,v-.03,u+.025,v+.03,'#b0bec5')}break;
 case 'chimney':if(side){for(const v of [.25,.5,.75])line(0,v,1,v,lt,lw*1.2);for(let r=0;r<4;r++)for(const u of r%2?[.25,.75]:[.5])line(u,r/4,u,(r+1)/4,lt,lw*1.2)}else{quad(.2,.2,.8,.8,'#212121')}break;
 case 'straw':for(let i=0;i<16;i++){const u=rnd(seed*5+i),v=rnd(seed*7+i*3);line(u*.95,v*.8,u*.95+.03,v*.8+.18,i%2?dk:lt,lw*1.2)}break;
 case 'pavers':if(!side){for(const [a,b] of [[.05,.05],[.52,.05],[.05,.52],[.52,.52]])quad(a,b,a+.43,b+.43,(a+b+seed)%2?lt:sh(base,.12))}break;
 case 'bed':if(!side){quad(.1,.1,.9,.9,sh('#4e2e14',0));const C=['#e53935','#fdd835','#ec407a','#8e24aa','#ffffff','#ff7043'];for(let i=0;i<9;i++){const u=.18+(i%3)*.25,v=.18+Math.floor(i/3)*.25;quad(u,v+.06,u+.12,v+.14,'#43a047');quad(u+.02,v,u+.1,v+.08,C[(i+seed)%6])}}break;
 case 'veg':if(!side){quad(.08,.08,.92,.92,'#4e2e14');for(let r=0;r<3;r++)for(let i=0;i<4;i++){const u=.15+i*.2,v=.2+r*.27;quad(u,v,u+.1,v+.06,'#66bb6a');quad(u+.03,v+.06,u+.08,v+.14,r===1?'#e53935':'#fb8c00')}}break;
 case 'pond':if(!side){quad(.14,.14,.86,.86,'#2f8ee5');line(.25,.4,.45,.34,'#e3f4ff',lw*1.3);line(.45,.34,.62,.42,'#e3f4ff',lw*1.3);pg(circ(.66,.66,.08),'#43a047');quad(.3,.62,.36,.68,'#fdd835')}break;
 case 'star':{ctx.beginPath();for(let i=0;i<10;i++){const r=i%2?.17:.38,w=Math.PI/5*i-Math.PI/2,p=P(.5+r*Math.cos(w),.5+r*Math.sin(w));i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1])}ctx.closePath();ctx.fillStyle=sh('#fdd835',k);ctx.fill();for(let i=0;i<4;i++)quad(rnd(seed+i)*.9,rnd(seed*3+i)*.9,rnd(seed+i)*.9+.05,rnd(seed*3+i)*.9+.05,'#fff');break}
 }
 ctx.globalAlpha=1;
 ctx.beginPath();const a=P(0,0),b=P(1,0),c=P(1,1),e=P(0,1);ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(c[0],c[1]);ctx.lineTo(e[0],e[1]);ctx.closePath();
 ctx.strokeStyle='rgba(0,0,0,.28)';ctx.lineWidth=lw;ctx.stroke();
 return [a,b,c,e];
}
// Dekoration, x/y = Mitte unten, u = halbe Feldbreite
function sprite(ctx,id,x,y,u){
 const R=(x0,y0,w,hh,c)=>{ctx.fillStyle=c;ctx.fillRect(x+x0*u,y+y0*u,w*u,hh*u)};
 const C=(cx,cy,r,c)=>{ctx.beginPath();ctx.arc(x+cx*u,y+cy*u,r*u,0,7);ctx.fillStyle=c;ctx.fill();ctx.strokeStyle='rgba(0,0,0,.3)';ctx.lineWidth=Math.max(.6,u/30);ctx.stroke()};
 const L=(x0,y0,x1,y1,c,w)=>{ctx.beginPath();ctx.moveTo(x+x0*u,y+y0*u);ctx.lineTo(x+x1*u,y+y1*u);ctx.strokeStyle=c;ctx.lineWidth=w*u;ctx.lineCap='round';ctx.stroke()};
 const T=(pts,c)=>{ctx.beginPath();pts.forEach(([a,b],i)=>i?ctx.lineTo(x+a*u,y+b*u):ctx.moveTo(x+a*u,y+b*u));ctx.closePath();ctx.fillStyle=c;ctx.fill();ctx.strokeStyle='rgba(0,0,0,.3)';ctx.lineWidth=Math.max(.6,u/30);ctx.stroke()};
 const E=(cx,cy,rx,ry,c,a0,a1)=>{ctx.beginPath();ctx.ellipse(x+cx*u,y+cy*u,rx*u,ry*u,0,a0||0,a1||7);ctx.fillStyle=c;ctx.fill();ctx.strokeStyle='rgba(0,0,0,.3)';ctx.lineWidth=Math.max(.6,u/30);ctx.stroke()};
 switch(id){
 case 'steine':E(-.25,-.12,.25,.14,'#9aa1a8');E(.22,-.1,.22,.12,'#b0b6bc');E(0,-.24,.18,.12,'#878e95');break;
 case 'sonnenbl':R(-.04,-1.1,.08,1.1,'#2e7d32');E(-.18,-.5,.16,.07,'#43a047');E(.18,-.7,.16,.07,'#43a047');for(let i=0;i<12;i++){const w=i*Math.PI/6;E(Math.cos(w)*.2,-1.15+Math.sin(w)*.2,.09,.09,'#fdd835')}C(0,-1.15,.14,'#6d4c41');break;
 case 'bank':R(-.55,-.32,.08,.32,'#5d4037');R(.47,-.32,.08,.32,'#5d4037');R(-.55,-.8,.08,.45,'#5d4037');R(.47,-.8,.08,.45,'#5d4037');R(-.65,-.4,1.3,.1,'#a8703c');R(-.62,-.74,1.24,.1,'#b9824a');R(-.62,-.58,1.24,.1,'#b9824a');break;
 case 'wzaun':for(const dx of [-.55,0,.55]){T([[dx-.07,0],[dx-.07,-.72],[dx,-.82],[dx+.07,-.72],[dx+.07,0]],'#fafafa')}R(-.65,-.58,1.3,.09,'#eeeeee');R(-.65,-.28,1.3,.09,'#eeeeee');break;
 case 'vogelhaus':R(-.04,-1.05,.08,1.05,'#7a5230');R(-.25,-1.42,.5,.4,'#e57373');T([[-.33,-1.4],[0,-1.66],[.33,-1.4]],'#8d3b2b');C(0,-1.24,.07,'#3e2723');R(-.02,-1.12,.04,.06,'#3e2723');break;
 case 'briefk':R(-.04,-.7,.08,.7,'#546e7a');R(-.26,-1.02,.52,.34,'#1e88e5');R(-.15,-.92,.3,.04,'#0d2a4a');R(.2,-1.12,.04,.14,'#e53935');break;
 case 'kanne':R(-.22,-.45,.44,.45,'#43a047');L(.22,-.35,.48,-.62,'#43a047',.08);E(.5,-.64,.07,.05,'#2e7d32');ctx.beginPath();ctx.arc(x-.02*u,y-.45*u,.17*u,Math.PI,0);ctx.strokeStyle='#2e7d32';ctx.lineWidth=.06*u;ctx.stroke();break;
 case 'apfel':R(-.08,-.6,.16,.6,'#7a5230');C(0,-.9,.4,'#2e7d32');C(-.25,-1.15,.3,'#388e3c');C(.25,-1.15,.3,'#43a047');C(0,-1.4,.27,'#4caf50');for(const [a,b] of [[-.2,-.9],[.18,-1.05],[-.05,-1.3],[.3,-1.35],[-.3,-1.2]])C(a,b,.07,'#e53935');break;
 case 'kuerbis':E(-.18,-.25,.2,.25,'#ef6c00');E(.18,-.25,.2,.25,'#ef6c00');E(0,-.26,.2,.27,'#fb8c00');R(-.03,-.6,.06,.12,'#33691e');break;
 case 'tanne':R(-.07,-.35,.14,.35,'#6d4c41');T([[-.55,-.35],[0,-.95],[.55,-.35]],'#1b5e20');T([[-.45,-.7],[0,-1.25],[.45,-.7]],'#2e7d32');T([[-.33,-1.05],[0,-1.55],[.33,-1.05]],'#388e3c');break;
 case 'brunnen':R(-.62,-.38,1.24,.38,'#9aa1a8');E(0,-.38,.62,.14,'#b0b6bc');E(0,-.38,.5,.1,'#4fa3e8');R(-.06,-.95,.12,.57,'#9aa1a8');E(0,-.95,.25,.07,'#b0b6bc');for(const [a,b] of [[-.3,-.75],[.3,-.75],[-.42,-.55],[.42,-.55],[0,-1.12]])C(a,b,.05,'#bfe3ff');break;
 case 'kaktus':R(-.14,-.95,.28,.95,'#43a047');R(-.42,-.62,.12,.3,'#43a047');R(-.42,-.4,.3,.1,'#43a047');R(.3,-.78,.12,.32,'#43a047');R(.14,-.56,.28,.1,'#43a047');C(0,-.98,.08,'#ec407a');R(-.3,-.12,.6,.12,'#bf6b3a');break;
 case 'huette':R(-.48,-.6,.96,.6,'#a1683a');T([[-.6,-.58],[0,-1.02],[.6,-.58]],'#c62828');E(0,-.24,.2,.24,'#3e2723',Math.PI,0);R(-.2,-.24,.4,.24,'#3e2723');R(-.2,-.75,.4,.1,'#fdd835');break;
 case 'schaukel':L(-.6,0,-.42,-1.5,'#795548',.08);L(-.24,0,-.42,-1.5,'#795548',.08);L(.6,0,.42,-1.5,'#795548',.08);L(.24,0,.42,-1.5,'#795548',.08);L(-.48,-1.48,.48,-1.48,'#6d4c41',.1);L(-.15,-1.45,-.15,-.45,'#9e9e9e',.03);L(.15,-1.45,.15,-.45,'#9e9e9e',.03);R(-.22,-.46,.44,.08,'#e53935');break;
 case 'schirm':R(-.03,-1.3,.06,1.3,'#9e9e9e');for(let i=0;i<6;i++){const a0=Math.PI+i*Math.PI/6;ctx.beginPath();ctx.moveTo(x,y-1.3*u);ctx.ellipse(x,y-1.1*u,.7*u,.32*u,0,a0,a0+Math.PI/6);ctx.closePath();ctx.fillStyle=i%2?'#fafafa':'#e53935';ctx.fill()}R(-.3,-.06,.6,.06,'#757575');break;
 case 'zwerg':R(-.16,-.12,.12,.12,'#5d4037');R(.04,-.12,.12,.12,'#5d4037');T([[-.22,-.12],[-.16,-.5],[.16,-.5],[.22,-.12]],'#1e88e5');C(0,-.6,.14,'#ffcc99');T([[-.13,-.56],[0,-.3],[.13,-.56]],'#fafafa');T([[-.17,-.66],[.05,-1.05],[.17,-.66]],'#e53935');C(-.05,-.63,.025,'#3e2723');C(.05,-.63,.025,'#3e2723');break;
 case 'rosen':ctx.beginPath();ctx.arc(x,y-.95*u,.55*u,Math.PI,0);ctx.lineTo(x+.55*u,y);ctx.moveTo(x-.55*u,y);ctx.lineTo(x-.55*u,y-.95*u);ctx.strokeStyle='#2e7d32';ctx.lineWidth=.12*u;ctx.stroke();for(let i=0;i<9;i++){const w=Math.PI+i*Math.PI/8;C(Math.cos(w)*.55,-.95+Math.sin(w)*.55,.08,i%2?'#e91e63':'#f48fb1')}for(const b of [-.25,-.55])for(const a of [-.55,.55])C(a,b,.07,'#e91e63');break;
 case 'palme':for(let i=0;i<6;i++)R(-.07+i*.03,-.25*(i+1),.14,.26,i%2?'#8d6e63':'#a1887f');for(let i=0;i<5;i++){const w=Math.PI*(1.05+i*.22);ctx.save();ctx.translate(x+.13*u,y-1.5*u);ctx.rotate(w+Math.PI/2);ctx.beginPath();ctx.ellipse(0,-.3*u,.1*u,.32*u,0,0,7);ctx.fillStyle=i%2?'#2e7d32':'#43a047';ctx.fill();ctx.restore()}C(.05,-1.42,.07,'#6d4c41');C(.2,-1.44,.07,'#6d4c41');break;
 case 'schneem':C(0,-.3,.3,'#fafafa');C(0,-.78,.22,'#fafafa');R(-.18,-1.04,.36,.06,'#212121');R(-.12,-1.28,.24,.25,'#212121');T([[0,-.8],[.22,-.76],[0,-.74]],'#fb8c00');C(-.07,-.86,.025,'#212121');C(.07,-.86,.025,'#212121');for(const b of [-.42,-.3,-.18])C(0,b,.03,'#212121');break;
 case 'blume':R(-.04,-.6,.08,.6,'#2e7d32');for(let i=0;i<5;i++){const w=i*Math.PI*2/5;C(Math.cos(w)*.16,-.7+Math.sin(w)*.16,.12,'#ec407a')}C(0,-.7,.09,'#fdd835');break;
 case 'tulpe':R(-.04,-.55,.08,.55,'#2e7d32');ctx.beginPath();ctx.moveTo(x-.18*u,y-.8*u);ctx.lineTo(x-.09*u,y-.68*u);ctx.lineTo(x,y-.82*u);ctx.lineTo(x+.09*u,y-.68*u);ctx.lineTo(x+.18*u,y-.8*u);ctx.quadraticCurveTo(x+.2*u,y-.5*u,x,y-.5*u);ctx.quadraticCurveTo(x-.2*u,y-.5*u,x-.18*u,y-.8*u);ctx.fillStyle='#fdd835';ctx.fill();break;
 case 'busch':C(-.3,-.25,.3,'#388e3c');C(.3,-.25,.3,'#388e3c');C(0,-.45,.35,'#43a047');C(.15,-.5,.06,'#e53935');C(-.2,-.3,.06,'#e53935');break;
 case 'zaun':for(const dx of [-.55,0,.55]){R(dx-.07,-.75,.14,.75,'#c9935a')}R(-.65,-.6,1.3,.1,'#a8703c');R(-.65,-.3,1.3,.1,'#a8703c');break;
 case 'fahne':R(-.04,-1.6,.08,1.6,'#9e9e9e');ctx.beginPath();ctx.moveTo(x+.04*u,y-1.6*u);ctx.lineTo(x+.7*u,y-1.42*u);ctx.lineTo(x+.04*u,y-1.2*u);ctx.fillStyle='#e53935';ctx.fill();C(0,-1.62,.07,'#fdd835');break;
 case 'laterne':R(-.05,-1.2,.1,1.2,'#37474f');R(-.18,-1.45,.36,.3,'#fff59d');R(-.22,-1.5,.44,.07,'#37474f');ctx.globalAlpha=.25;C(0,-1.3,.45,'#fff59d');ctx.globalAlpha=1;break;
 case 'pilz':R(-.1,-.35,.2,.35,'#f5f5f5');ctx.beginPath();ctx.ellipse(x,y-.38*u,.38*u,.26*u,0,Math.PI,0);ctx.fillStyle='#e53935';ctx.fill();C(-.15,-.5,.05,'#fff');C(.12,-.55,.05,'#fff');break;
 case 'baum':R(-.08,-.6,.16,.6,'#7a5230');C(0,-.85,.38,'#2e7d32');C(-.2,-1.15,.28,'#388e3c');C(.2,-1.15,.28,'#43a047');C(0,-1.4,.25,'#4caf50');break;
 case 'fackel':R(-.05,-.8,.1,.8,'#7a5230');C(0,-.92,.16,'#fb8c00');C(0,-.98,.09,'#ffe14d');break;
 }
}
// Zeichnet ein Bauteil (Würfel, Platte, Treppe, Dachschräge) in Feld x,y,z mit Blickrichtung v.
// P projiziert, cov(dx,dy,dz) sagt, ob der Nachbar die Seite verdeckt. Gibt antippbare Flächen zurück.
function part(ctx,P,x,y,z,d,v,seed,cov){
 const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],out=[],lw=Math.max(.6,Math.hypot(...sub(P(1,0,0),P(0,0,0)))/40);
 const F=(o3,a3,b3,f,n)=>{const o=P(...o3);out.push({poly:face(ctx,o,sub(P(...a3),o),sub(P(...b3),o),d,f,seed),n})};
 const box=(x0,y0,z0,x1,y1,z1)=>{
  if(!(z1===z+1&&cov(0,0,1)))F([x0,y0,z1],[x1,y0,z1],[x0,y1,z1],0,[0,0,1]);
  if(!(y1===y+1&&z0===z&&z1===z+1&&cov(0,1,0)))F([x0,y1,z1],[x1,y1,z1],[x0,y1,z0],1,[0,1,0]);
  if(!(x1===x+1&&z0===z&&z1===z+1&&cov(1,0,0)))F([x1,y1,z1],[x1,y0,z1],[x1,y1,z0],2,[1,0,0]);
 };
 if(d.k==='s'){
  box(x,y,z,x+1,y+1,z+.5);
  const h=.5;v===0?box(x,y,z+h,x+h,y+1,z+1):v===1?box(x,y,z+h,x+1,y+h,z+1):v===2?box(x+h,y,z+h,x+1,y+1,z+1):box(x,y+h,z+h,x+1,y+1,z+1);
 }else if(d.k==='r'){
  // Höhe der Ecken (00, 10, 01, 11)
  const H=[[1,0,1,0],[1,1,0,0],[0,1,0,1],[0,0,1,1]][v],X=[x,x+1,x,x+1],Y=[y,y,y+1,y+1];
  const S=[[[x,y,z+1],[x,y+1,z+1],[x+1,y,z]],[[x,y,z+1],[x+1,y,z+1],[x,y+1,z]],[[x+1,y,z+1],[x+1,y+1,z+1],[x,y,z]],[[x,y+1,z+1],[x+1,y+1,z+1],[x,y,z]]][v];
  F(S[0],S[1],S[2],3+v,[0,0,1]);
  const wall=(ids,f,n)=>{const pts=[[X[ids[0]],Y[ids[0]],z],[X[ids[1]],Y[ids[1]],z]];for(const i of [ids[1],ids[0]])if(H[i])pts.push([X[i],Y[i],z+1]);if(pts.length<3)return;
   const q=pts.map(p=>P(...p));ctx.beginPath();q.forEach((a,i)=>i?ctx.lineTo(a[0],a[1]):ctx.moveTo(a[0],a[1]));ctx.closePath();ctx.fillStyle=sh(d.c,f===1?-.2:-.36);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.28)';ctx.lineWidth=lw;ctx.stroke();out.push({poly:q,n})};
  if(!cov(0,1,0))wall([2,3],1,[0,1,0]);if(!cov(1,0,0))wall([3,1],2,[1,0,0]);
 }else box(x,y,z,x+1,y+1,z+(d.hh||1));
 return out;
}
const figImg=new Map();
function figPic(f,redraw){const k=JSON.stringify(f);let im=figImg.get(k);if(!im&&window.figSvg){im=new Image();im.onload=()=>redraw&&redraw();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(figSvg(f,'-20 -8 160 200',false));figImg.set(k,im)}return im}

// Zeichnet einen Bau; gibt die antippbaren Flächen zurück (in Zeichenreihenfolge)
function draw(cv,B,cam,redraw){
 const dpr=window.devicePixelRatio||1,W=cv.clientWidth||cv.width,Hh=cv.clientHeight||cv.height;
 if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(Hh*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(Hh*dpr)}
 const ctx=cv.getContext('2d');ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,Hh);
 const s=cam.s,r=cam.r,ox=W/2+cam.ox,oy=Hh/2+cam.oy-N*TH*s/2;
 const P=(x,y,z)=>[ox+(x-y)*TW/2*s,oy+(x+y)*TH/2*s-z*BH*s];
 const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],hits=[];
 // Boden
 for(let x=0;x<N;x++)for(let y=0;y<N;y++){
  const o=P(x,y,0),pts=face(ctx,o,sub(P(x+1,y,0),o),sub(P(x,y+1,0),o),{c:(x+y)%2?'#7cc95e':'#86d167'},0,0);
  hits.push({poly:pts,c:[x,y,-1],n:[0,0,1]});
 }
 const slab={c:'#8b5a2b',p:'dots'},dz=.4;
 for(let i=0;i<N;i++){let o=P(i,N,0);face(ctx,o,sub(P(i+1,N,0),o),[0,dz*BH*s],slab,1,i);o=P(N,N-i,0);face(ctx,o,sub(P(N,N-1-i,0),o),[0,dz*BH*s],slab,2,i+5)}
 // Blöcke und Figuren in Blickrichtung
 const V=new Map(),items=[];
 for(const k in B.b){const [x,y,z]=k.split(',').map(Number),[vx,vy]=rot(x,y,r),[id,o]=parseB(B.b[k]),d=DEF[id];if(!d)continue;V.set(vx+','+vy+','+z,d);items.push([vx,vy,z,d,null,(o+r)%4])}
 for(const k in B.f||{}){const [x,y,z]=k.split(',').map(Number),[vx,vy]=rot(x,y,r);items.push([vx,vy,z,null,B.f[k],0])}
 items.sort((a,b)=>(a[0]+a[1])-(b[0]+b[1])||a[2]-b[2]);
 const cov=(d,x,y,z)=>{const e=V.get(x+','+y+','+z);return solid(e)||(e&&d.a&&e.id===d.id)};
 for(const [x,y,z,d,fg,o] of items){
  if(d&&d.k!=='x'){
   for(const t of part(ctx,P,x,y,z,d,o,x*31+y*17+z*7,(dx,dy,dz)=>cov(d,x+dx,y+dy,z+dz)))hits.push({poly:t.poly,c:[x,y,z],n:t.n});
  }else{
   const [cx,cy]=P(x+.5,y+.5,z),u=TW/2*s;
   if(d){sprite(ctx,d.id,cx,cy,u*.9);const hh=TALL.has(d.id)?1.6:1;hits.push({box:[cx-u*.6,cy-u*hh,cx+u*.6,cy+u*.2],c:[x,y,z],n:null})}
   else{const im=figPic(fg,redraw),hh=BH*s*2,w=hh*.8;if(im&&im.complete&&im.naturalWidth)ctx.drawImage(im,cx-w/2,cy-hh*.95,w,hh);hits.push({box:[cx-w/3,cy-hh*.95,cx+w/3,cy+u*.2],c:[x,y,z],n:null})}
  }
 }
 return hits;
}
function inPoly(p,q){let sgn=0;for(let i=0;i<q.length;i++){const a=q[i],b=q[(i+1)%q.length],c=(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]);if(Math.abs(c)<1e-9)continue;const s=c>0?1:-1;if(sgn&&s!==sgn)return false;sgn=s}return true}
function pick(hits,x,y){for(let i=hits.length-1;i>=0;i--){const t=hits[i];if(t.box?x>=t.box[0]&&x<=t.box[2]&&y>=t.box[1]&&y<=t.box[3]:inPoly([x,y],t.poly))return t}return null}
// Kamera so wählen, dass der ganze Bau ins Bild passt
function fit(cv,B){
 const W=cv.clientWidth||cv.width,Hh=cv.clientHeight||cv.height;let top=2;
 for(const k in B.b)top=Math.max(top,+k.split(',')[2]+2);for(const k in B.f||{})top=Math.max(top,+k.split(',')[2]+3);
 const s=Math.min(W*.94/(N*TW),Hh*.9/(N*TH+top*BH+BH*.4));
 return {s,ox:0,oy:(top*BH*s-BH*.4*s)/2,r:0};
}
function icon(d,v){const c=h('canvas');c.width=96;c.height=96;const ctx=c.getContext('2d'),u=20,ox=48,oy=12,P=(x,y,z)=>[ox+(x-y)*u,oy+(x+y)*u/2+(1-z)*u*1.1];
 if(d.k!=='x')part(ctx,P,0,0,0,d,v||0,3,()=>false);
 else sprite(ctx,d.id,48,86,TALL.has(d.id)?44:62);return c}
const icons={};const iconOf=(id,v)=>{const k=DEF[id].dir?id+':'+(v||0):id;return icons[k]=icons[k]||icon(DEF[id],v)};

// ---------- Kinderseite ----------
window.bwRow=function(n){
 const L=lib(n),b=btn('',()=>go({view:'bauwelt',cl:S.cl,who:n}),'row');
 b.append(h('span',{},'🏰 Meine Bauwelt',h('br'),h('small',{className:'mut',textContent:L.length?`${L.length} Bau${L.length>1?'ten':''} gespeichert`:'Baue Häuser, Türme und Burgen!'})),h('span',{className:'mut',textContent:'▶'}));
 return b;
};
function nextUnlock(n,p){let best=null;for(const d of Object.values(DEF))if(typeof d.u==='number'&&d.u>p&&(!best||d.u<best.u))best=d;return best}

// ---------- Bibliothek der Bauten ----------
window.bwLibRender=function(app){
 const n=kidName(),L=lib(n),p=peak(n),nx=nextUnlock(n,p),free=Object.values(DEF).filter(d=>!isLock(n,d.u,p)).length;
 app.append(btn('← Zurück',()=>go({view:'class',cl:S.cl,who:n})),h('h1',{textContent:'🏰 Meine Bauwelt'}),
  h('p',{className:'stars',textContent:`★ ${p} Sterne · ${free} von ${Object.keys(DEF).length} Bausteinen frei`}),
  h('p',{className:'mut',textContent:'Baue auf deinem eigenen Bauplatz. Mit mehr Sternen und Abzeichen bekommst du neue Bauteile, deine Sterne bleiben dabei erhalten.'+(nx?` Nächstes Bauteil: ${nx.name} ab ${nx.u} ★.`:'')}));
 if(S.msg)app.append(h('div',{className:'fb ok',role:'status',textContent:S.msg}));
 const add=btn(L.length<MAXB?'＋ Neuen Bauplatz anlegen':`Alle ${MAXB} Bauplätze belegt`,()=>{const B={id:'b'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),name:'Bau '+(L.length+1),b:{},f:{}};L.push(B);saveB();go({view:'bau',cl:S.cl,who:n,bid:B.id})},'pri');
 add.disabled=L.length>=MAXB;add.style.width='100%';app.append(add);
 if(!L.length){app.append(h('p',{className:'mut',style:'text-align:center;margin-top:18px',textContent:'Noch nichts gebaut. Leg los! 🧱'}));return}
 const grid=h('div',{className:'bwlib'}),cvs=[];
 L.slice().reverse().forEach(B=>{const c=h('canvas'),b=h('button',{type:'button',onclick:()=>go({view:'bau',cl:S.cl,who:n,bid:B.id})});b.append(c,h('span',{textContent:B.name}));b.setAttribute('aria-label',B.name+' öffnen');grid.append(b);cvs.push([c,B])});
 app.append(grid,h('p',{className:'mut',textContent:`${L.length} von ${MAXB} Bauplätzen belegt. Tippe auf einen Bau, um weiterzubauen.`}));
 requestAnimationFrame(()=>{for(const [c,B] of cvs){const rd=()=>draw(c,B,fit(c,B));rd();setTimeout(rd,300)}});
};

// ---------- Bauen ----------
let ED=null;
window.bwRender=function(app){
 const n=kidName(),L=lib(n),B=L.find(x=>x.id===S.bid);
 if(!B){go({view:'bauwelt',cl:S.cl,who:n});return}
 B.f=B.f||{};
 if(!ED||ED.id!==B.id)ED={id:B.id,mode:'build',sel:'holz',cat:'b',dir:0,fig:0,undo:[],cam:null};
 const p=peak(n),figs=myFigs(n),cv=h('canvas',{className:'bwc'});cv.setAttribute('aria-label','Bauplatz');
 let hits=[];const redraw=()=>{hits=draw(cv,B,ED.cam,redraw)};
 const store=()=>{B.t=Date.now();saveB()};
 const at=(x,y,z)=>x+','+y+','+z;
 const taken=(x,y,z)=>!!(B.b[at(x,y,z)]||B.f[at(x,y,z)]||B.f[at(x,y,z-1)]);
 const tell=t=>{hint.textContent=t};
 function act(px,py){
  const t=pick(hits,px,py);if(!t)return;
  const [vx,vy,vz]=t.c;
  if(ED.mode==='del'){
   if(vz<0)return;const [x,y]=unrot(vx,vy,ED.cam.r),k=at(x,y,vz);
   ED.undo.push([k,B.b[k]||null,B.f[k]||null]);delete B.b[k];delete B.f[k];store();redraw();return;
  }
  if(!t.n){tell('Hier ist schon etwas. Tippe auf einen Block, um daneben zu bauen.');return}
  const tx=vx+t.n[0],ty=vy+t.n[1],tz=vz+t.n[2];
  if(tx<0||ty<0||tx>=N||ty>=N||tz>=HMAX){tell('Hier ist der Bauplatz zu Ende.');return}
  const [x,y]=unrot(tx,ty,ED.cam.r),k=at(x,y,tz);
  if(taken(x,y,tz)){tell('Hier ist kein Platz.');return}
  if(ED.mode==='fig'){
   const F=figs[ED.fig];if(!F)return;if(tz+1>=HMAX||B.b[at(x,y,tz+1)]||B.f[at(x,y,tz+1)]){tell('Die Figur braucht zwei Blöcke Platz nach oben.');return}
   ED.undo.push([k,null,null]);B.f[k]=F.fig;
  }else{ED.undo.push([k,null,null]);B.b[k]=DEF[ED.sel].dir?ED.sel+':'+((ED.dir-ED.cam.r+4)%4):ED.sel}
  if(ED.undo.length>200)ED.undo.shift();
  tell('');store();redraw();
 }
 // Wischen = verschieben, zwei Finger = zoomen, Tippen = bauen
 const pts=new Map();let moved=false,pinch=0,start=null;
 cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.offsetX,e.offsetY]);if(pts.size===1){moved=false;start=[e.offsetX,e.offsetY]}if(pts.size===2){const [a,b]=[...pts.values()];pinch=Math.hypot(a[0]-b[0],a[1]-b[1]);moved=true}};
 cv.onpointermove=e=>{const o=pts.get(e.pointerId);if(!o)return;
  if(pts.size===2){pts.set(e.pointerId,[e.offsetX,e.offsetY]);const [a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch){zoom(d/pinch)}pinch=d;return}
  const dx=e.offsetX-o[0],dy=e.offsetY-o[1];if(!moved&&Math.hypot(e.offsetX-start[0],e.offsetY-start[1])<9)return;
  moved=true;ED.cam.ox+=dx;ED.cam.oy+=dy;pts.set(e.pointerId,[e.offsetX,e.offsetY]);redraw()};
 cv.onpointerup=e=>{if(pts.size===1&&!moved)act(e.offsetX,e.offsetY);pts.delete(e.pointerId);if(!pts.size)pinch=0};
 cv.onpointercancel=e=>{pts.delete(e.pointerId);pinch=0};
 cv.onwheel=e=>{e.preventDefault();zoom(e.deltaY<0?1.12:1/1.12)};
 const zoom=f=>{const c=ED.cam,s=Math.max(.15,Math.min(3,c.s*f));f=s/c.s;c.s=s;c.ox*=f;c.oy*=f;redraw()};
 // Werkzeuge
 const tool=(t,m,lab)=>{const b=btn(t,()=>{ED.mode=m;render()},ED.mode===m?'on':'');b.setAttribute('aria-label',lab);return b};
 const bar=h('div',{className:'bwbar'},tool('🧱','build','Bauen'),tool('⛏️','del','Abbauen'),tool('🧍','fig','Figur hinstellen'),
  btn('↶',()=>{const u=ED.undo.pop();if(!u)return;const [k,b,f]=u;delete B.b[k];delete B.f[k];if(b)B.b[k]=b;if(f)B.f[k]=f;store();redraw()}),
  btn('⟲',()=>{ED.cam.r=(ED.cam.r+3)%4;redraw()}),btn('⟳',()=>{ED.cam.r=(ED.cam.r+1)%4;redraw()}),
  btn('＋',()=>zoom(1.25)),btn('－',()=>zoom(.8)));
 [...bar.children].slice(3).forEach((b,i)=>b.setAttribute('aria-label',['Rückgängig','Nach links drehen','Nach rechts drehen','Größer','Kleiner'][i]));
 const pal=h('div',{className:'bwpal'});
 if(ED.mode==='fig'){
  if(!figs.length)pal.append(h('p',{className:'mut',textContent:'Du hast noch keine Bausteinfiguren. Baue zuerst eine Figur, dann kannst du sie hier hinstellen.'}));
  figs.forEach((F,i)=>{const b=h('button',{type:'button',className:ED.fig===i?'on':'',onclick:()=>{ED.fig=i;render()}}),d=h('div',{className:'fi'});d.innerHTML=window.figSvg?figSvg(F.fig,'-20 -8 160 200',false):'';b.append(d,h('span',{textContent:F.name}));pal.append(b)});
 }else if(ED.mode==='build'){
  const ord=d=>typeof d.u==='number'?d.u:1e4;
  for(const d of Object.values(DEF).filter(d=>d.g===ED.cat).sort((a,b)=>ord(a)-ord(b))){const lk=isLock(n,d.u,p),b=h('button',{type:'button',className:ED.sel===d.id?'on':'',disabled:lk,onclick:()=>{ED.sel=d.id;render()}});
   const src=iconOf(d.id,ED.dir),ic=src.cloneNode();b.append(ic,h('span',{textContent:d.name}));ic.getContext('2d').drawImage(src,0,0);
   if(lk)b.append(h('span',{className:'lk',textContent:lockTxt(d.u)}));b.setAttribute('aria-label',d.name+(lk?', gesperrt':''));pal.append(b)}
 }else pal.append(h('p',{className:'mut',textContent:'Tippe auf einen Block oder eine Figur, um sie wegzunehmen.'}));
 const nm=h('input',{type:'text',maxLength:24,value:B.name,placeholder:'Name des Baus',oninput:e=>{B.name=e.target.value.trim()||B.name;store()}});nm.setAttribute('aria-label','Name des Baus');
 const hint=h('p',{className:'mut bwhint',role:'status',textContent:ED.mode==='build'?'Tippe auf den Boden oder einen Block. Wischen schiebt, zwei Finger zoomen.'+(DEF[ED.sel]&&DEF[ED.sel].dir?' Mit ↻ drehst du Dach und Treppe.':''):''});
 let tabs=null;
 if(ED.mode==='build'){
  tabs=h('div',{className:'bwtabs'});
  for(const [g,t] of GR){const b=btn(t,()=>{ED.cat=g;render()},ED.cat===g?'on':'');tabs.append(b)}
  if(DEF[ED.sel]&&DEF[ED.sel].dir){const b=btn('↻ Drehen '+['↘','↙','↖','↗'][ED.dir],()=>{ED.dir=(ED.dir+1)%4;render()},'dreh');b.setAttribute('aria-label','Dach oder Treppe drehen');tabs.append(b)}
 }
 const parts=[btn('← Fertig',()=>go({view:'bauwelt',cl:S.cl,who:n,msg:`✓ „${B.name}“ ist gespeichert.`})),h('h1',{textContent:'🏰 Bauen'}),nm,cv,hint,bar,...(tabs?[tabs]:[]),pal];
 if(S.del)parts.push(h('div',{className:'fb no',role:'alert'},h('p',{textContent:`„${B.name}“ wirklich abreißen und löschen?`}),h('div',{className:'subj'},btn('Ja, löschen',()=>{BS.lib[n]=lib(n).filter(x=>x.id!==B.id);saveB();ED=null;go({view:'bauwelt',cl:S.cl,who:n,msg:'Bau gelöscht.'})},'pri'),btn('Nein',()=>{S.del=false;render()}))));
 else{const d=btn('🗑 Bau löschen',()=>{S.del=true;render()},'no');d.style.width='100%';d.style.marginTop='14px';parts.push(d)}
 app.append(...parts);
 curRedraw=redraw;requestAnimationFrame(()=>{if(!ED.cam)ED.cam=fit(cv,B);redraw()});
};
let curRedraw=null;window.addEventListener('resize',()=>{if(S.view==='bau'&&curRedraw)curRedraw()});
// Zurück-Taste in der Android-App
const ob=window.back;
window.back=()=>{if(S.view==='bau'){go({view:'bauwelt',cl:S.cl});return true}if(S.view==='bauwelt'){go({view:'class',cl:S.cl});return true}return ob?ob():false};
})();
