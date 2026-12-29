// Müll auf den Straßen und die Müllabfuhr (eigene Entwürfe).
// Alle vier Stunden kommt ein Müllstück dazu. Es wird nicht gespeichert, sondern aus der Uhrzeit berechnet,
// deshalb sehen alle Geräte denselben Müll, ohne dass dafür etwas in die Cloud geschrieben wird.
// Gespeichert wird nur das Aufräumen, in der Stadt selbst:
//   ml = {t: bis zu diesem Zeitschritt ist alles berücksichtigt, o: [Schritte davor, deren Müll noch liegt]}
// Ohne ml (Stadt seit dem Update noch nicht geöffnet) liegt kein Müll. Müll kostet nie Münzen.
(function(){
const STEP=4*36e5,MAXM=16,DIRTY=4;   // höchstens MAXM Stücke und nie mehr als eins je fünf Straßenfelder; ab DIRTY sind die Leute unzufrieden
const now=()=>Math.floor(Date.now()/STEP);
const DIRV=[[1,0],[0,1],[-1,0],[0,-1]];
const hash=(a,b,c)=>{let v=Math.imul(a+11,374761393)^Math.imul(b+7,668265263)^Math.imul(c+3,1274126177);v=Math.imul(v^v>>>13,1103515245);v=Math.imul(v^v>>>16,2246822519);return (v^v>>>13)>>>0};

// ---------- Was liegt wo? ----------
const CACHE=new WeakMap(),NONE=[];
// Liste der Müllstücke {i Schritt, x, y Feld, u, v Stelle auf dem Feld, k Sorte}. Dieselbe Liste, solange sich nichts ändert.
function list(B){
 if(!B.city||!B.ml||B.mo!=null)return NONE;
 const t=now(),c=CACHE.get(B);if(c&&c.t===t&&c.bt===B.t&&c.b===B.b&&c.ml===B.ml)return c.L;
 const road=[];for(const k in B.b)if(B.b[k]==='strasse'){const [x,y,z]=k.split(',').map(Number),up=x+','+y+',1';if(!z&&!B.b[up]&&!(B.f&&B.f[up]))road.push([x,y])}
 const max=Math.min(MAXM,Math.floor(road.length/5)),ids=B.ml.o.slice(0,max),L=[],used=new Set();
 for(let i=B.ml.t+1;i<=t&&ids.length<max;i++)ids.push(i);
 for(const i of ids){   // jedes Stück sucht sich sein Feld selbst: neue Straßen verschieben den übrigen Müll kaum
  let best=null,bh=Infinity;for(const [x,y] of road){const v=hash(i,x,y);if(v<bh&&!used.has(x+','+y)){bh=v;best=[x,y]}}
  used.add(best.join());const q=hash(i,5,9);
  L.push({i,x:best[0],y:best[1],u:q&1?.24:.76,v:q&2?.24:.76,k:(q>>>4)%5})}
 CACHE.set(B,{t,bt:B.t,b:B.b,ml:B.ml,L});return L;
}
// Müllstück i wegräumen (ohne i: alles). Speichern muss der Aufrufer.
function take(B,i){B.ml={t:Math.max(now(),B.ml.t),o:i===undefined?[]:list(B).map(m=>m.i).filter(x=>x!==i)}}
// Zwei Stände derselben Stadt: was auf einem Gerät weggeräumt ist, bleibt weg
function merge(a,b,B){
 if(!a.ml&&!b.ml)return B;let ml=a.ml||b.ml;
 if(a.ml&&b.ml){const gone=(m,i)=>i<=m.t&&!m.o.includes(i);
  ml={t:Math.max(a.ml.t,b.ml.t),o:[...new Set([...a.ml.o,...b.ml.o])].filter(i=>!gone(a.ml,i)&&!gone(b.ml,i)).sort((x,y)=>x-y)};
  // Schritte, die nur das neuere Gerät schon kennt, stehen dort in o; die übrigen sind weggeräumt
 }
 return JSON.stringify(ml)===JSON.stringify(B.ml)?B:Object.assign({},B,{ml});
}
// Daten vom anderen Gerät prüfen (Besuch)
const clean=m=>m&&Number.isInteger(m.t)&&Array.isArray(m.o)?{t:m.t,o:m.o.filter(Number.isInteger).slice(0,MAXM)}:null;
// Betriebshof der Stadt: ein Feld davon, null ohne Hof oder solange er Baustelle ist
function depot(B,site){
 if(!Object.values(B.gp||{}).some(g=>g.t==='betriebshof'))return null;
 for(const k in B.grp||{}){const g=B.gp[B.grp[k]];if(g&&g.t==='betriebshof'&&!site.cells.has(k))return k.split(',').map(Number)}
 return null;
}
// Sind die Straßen sauber genug? Mit Betriebshof kümmert sich das Müllauto darum.
const tidy=(B,site)=>list(B).length<DIRTY||!!depot(B,site);

// ---------- Müllauto ----------
const SPEED=2.4,LOAD=1.1;
const cell=k=>k.split(',').map(Number);
// Kürzester Weg über Straßen, Rampen und Brücken von a zum nächsten Feld aus goal (Felder "x,y,z")
function way(a,goal,hop){
 const from=new Map([[a,null]]),q=[a];
 for(const k of q){if(goal.has(k)){const p=[];for(let j=k;j;j=from.get(j))p.unshift(cell(j));return p}
  const [x,y,z]=cell(k);DIRV.forEach(([dx,dy],d)=>{const h=hop(x,y,z,d),j=(x+dx)+','+(y+dy)+','+h;if(h!==null&&!from.has(j)){from.set(j,k);q.push(j)}})}
 return null;
}
const nearest=(set,x,y)=>{let b=null,bd=Infinity;for(const k of set){const [a,c,z]=cell(k),d=Math.abs(a-x)+Math.abs(c-y)+z*9;if(d<bd){bd=d;b=k}}return b};
// Bewegt das Müllauto um dt Sekunden. sm = Speicher der Stadt, road = Straßenfelder "x,y,z", dazu aus bauwelt.js:
// hop(x,y,z,d) = Ebene des nächsten Felds, climb(m) = Höhe unterwegs, wait(nach,von) = Übergang oder Brücke gerade gesperrt.
// sm.mdone zählt fertige Runden: dann speichert bauwelt.js einmal.
function step(B,sm,dt,road,site,{hop,climb,wait}){
 const L=list(B),home=L.length||sm.mt?depot(B,site):null,stop=()=>{if(sm.mt)sm.mdone=(sm.mdone||0)+1;return sm.mt=null};
 if(!home||!road.size)return stop();
 const at=m=>m.path[Math.round(m.u)].join(),end=m=>m.u>=m.path.length-1,base=nearest(road,home[0],home[1]);
 let m=sm.mt;if(!m)m=sm.mt={k:'ma',path:[cell(base)],u:0,d:0,load:0};
 if(!road.has(at(m))){m.path=[cell(nearest(road,...m.path[Math.round(m.u)]))];m.u=0}
 if(m.load>0){m.load-=dt;if(m.load<=0){const p=L.find(p=>p.x+','+p.y+',0'===at(m));if(p)take(B,p.i)}}
 else{
  const goal=new Set(L.map(p=>p.x+','+p.y+',0'));
  // Ziel schon weggeräumt oder Straße abgerissen: nur noch bis zum nächsten Feld fahren, dann neu suchen
  if(m.home?goal.size:!goal.has(m.path[m.path.length-1].join())||m.path.some(c=>!road.has(c.join())))m.path.length=Math.min(m.path.length,Math.ceil(m.u)+1);
  if(end(m)&&goal.has(at(m)))m.load=LOAD;
  else if(end(m)){
   const a=at(m);m.home=!goal.size;let p=way(a,m.home?new Set([base]):goal,hop);
   if(m.home&&(!p||p.length<2))return stop();
   m.path=p||[cell(nearest(goal,...cell(a)))];m.u=0}   // Straße ohne Verbindung: dort weitermachen
  const i=Math.floor(m.u),c=m.path[i],n=m.path[i+1];
  if(n&&!(m.u-i<.4&&wait(n[0]+','+n[1],c[0]+','+c[1])))m.u=Math.min(m.path.length-1,m.u+SPEED*dt);
 }
 const i=Math.min(m.path.length-1,Math.floor(m.u)),a=m.path[i],b=m.path[i+1]||a,d=DIRV.findIndex(([x,y])=>x===b[0]-a[0]&&y===b[1]-a[1]);if(d>=0)m.d=d;
 m.p=m.u-i;[m.fx,m.fy,m.l]=a;[m.tx,m.ty,m.tl]=b;m.z=.1+climb(m);
 const [dx,dy]=DIRV[m.d];m.x=m.fx+.5+(m.tx-m.fx)*m.p-dy*.17;m.y=m.fy+.5+(m.ty-m.fy)*m.p+dx*.17;return m;
}

// ---------- Zeichnen ----------
const shade=(c,q)=>{const n=parseInt(c.slice(1),16),m=(v,t)=>Math.round(v+(t-v)*.6*q);return `rgb(${m(n>>16,10)},${m((n>>8)&255,16)},${m(n&255,52)})`};
// Ein Müllstück, x/y = Mitte unten im Bild, u = halbe Feldbreite, q = Nacht 0..1
function piece(ctx,k,x,y,u,q){
 u*=.74;const lw=Math.max(.6,u/14);
 const poly=(p,c)=>{ctx.beginPath();p.forEach(([a,b],i)=>i?ctx.lineTo(x+a*u,y+b*u):ctx.moveTo(x+a*u,y+b*u));ctx.closePath();done(c)};
 const oval=(cx,cy,rx,ry,c,w)=>{ctx.beginPath();ctx.ellipse(x+cx*u,y+cy*u,rx*u,ry*u,w||0,0,7);done(c)};
 const done=c=>{ctx.fillStyle=shade(c,q);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.45)';ctx.lineWidth=lw;ctx.stroke()};
 ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.ellipse(x,y,.55*u,.2*u,0,0,7);ctx.fill();
 if(k===0){oval(0,-.32,.42,.36,'#5c6b73');poly([[-.12,-.64],[-.2,-.88],[0,-.78],[.2,-.88],[.12,-.64]],'#5c6b73');oval(-.14,-.4,.08,.13,'#8a9aa3',.4)}          // Müllsack
 else if(k===1){for(const s of [-1,1])poly([[0,-.62],[s*.5,-.22],[s*.56,-.02],[s*.24,-.16],[0,-.3]],'#fdd835');poly([[-.13,-.6],[0,-.06],[.13,-.6]],'#ffee58');poly([[-.06,-.6],[-.05,-.76],[.05,-.76],[.06,-.6]],'#6d4c41')}   // Bananenschale
 else if(k===2){poly([[-.44,-.34],[.3,-.42],[.3,-.06],[-.44,.02]],'#e53935');oval(.3,-.24,.1,.19,'#cfd8dc');poly([[-.2,-.37],[-.02,-.39],[-.02,-.03],[-.2,-.01]],'#fafafa')}   // Dose
 else if(k===3){poly([[-.4,-.1],[-.44,-.36],[-.2,-.56],[.08,-.5],[.36,-.42],[.42,-.14],[.16,.02],[-.18,.02]],'#fafafa');poly([[-.2,-.56],[-.05,-.26],[.08,-.5]],'#dfe5e8');poly([[-.05,-.26],[.16,.02],[.42,-.14]],'#cfd8dc')}   // Papier
 else{poly([[-.24,-.62],[.24,-.62],[.17,0],[-.17,0]],'#fb8c00');oval(0,-.62,.27,.09,'#fafafa');poly([[.02,-.64],[.14,-1],[.21,-.98],[.1,-.64]],'#ef5350')}   // Becher
}
// Müllauto: Aufbau hinten, Fahrerhaus vorne. bx zeichnet einen Quader (aus bauwelt.js)
function truck(ctx,P,bx,m,vx,vy,z,vd,night,t,s){
 const [fx,fy]=DIRV[vd],q=(a0,a1,w,z0,z1,c)=>{const X=[vx+fx*a0-fy*w,vx+fx*a1+fy*w],Y=[vy+fy*a0-fx*w,vy+fy*a1+fx*w];bx(ctx,P,Math.min(...X),Math.min(...Y),z+z0,Math.max(...X),Math.max(...Y),z+z1,{c})};
 const O='#fb8c00',W='#fafafa',lift=m.load>0?.05*Math.abs(Math.sin(t/160)):0;
 q(-.38,.38,.15,.03,.1,'#37474f');
 const back=()=>{q(-.38,.14,.165,.1,.24,O);q(-.38,.14,.165,.24,.28,W);q(-.38,.14,.165,.28,.48+lift,O)},cab=()=>{q(.17,.38,.15,.1,.24,O);q(.17,.36,.145,.24,.38,'#9fd3f5');q(.17,.37,.15,.38,.42,O)};
 if(vd<2){back();cab()}else{cab();back()}
 const glow=(a,h,r,c,al)=>{const [gx,gy]=P(vx+fx*a,vy+fy*a,z+h);ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(gx,gy,0,gx,gy,r);g.addColorStop(0,`rgba(${c},${al.toFixed(2)})`);g.addColorStop(1,`rgba(${c},0)`);ctx.fillStyle=g;ctx.beginPath();ctx.arc(gx,gy,r,0,7);ctx.fill();ctx.restore()};
 if(m.load>0&&Math.floor(t/260)%2)glow(.27,.46,14*s,'255,190,60',.9);   // gelbes Blinklicht beim Einladen
 if(night>.05)glow(.42,.14,12*s,'255,240,170',.9*night);
}
// Mülltonnen vor dem Betriebshof; R malt ein Rechteck im Feld (aus sprite in bauwelt.js)
function bins(R){
 for(const [x,c,l] of [[-.62,'#546e7a','#37474f'],[-.19,'#1e88e5','#1565c0'],[.24,'#fdd835','#f9a825']]){R(x,-.62,.36,.58,c);R(x-.03,-.72,.42,.12,l);R(x+.05,-.06,.08,.08,'#212121');R(x+.23,-.06,.08,.08,'#212121')}
}
// ---------- Bauteile ----------
const DEF={tonnen:{id:'tonnen',name:'Mülltonnen',u:0,k:'x',g:'x',dir:false}};
const GEB=['betriebshof','Betriebshof',0,105,'🚛',4,3,t=>{
 t.box(0,0,0,3,1,0,'beton');t.S(0,1,0,'garage');t.S(1,1,0,'garage');t.S(2,1,0,'tuer');t.S(3,1,0,'wfenster');
 t.box(0,0,1,3,1,1,'orange');t.S(3,1,1,'wfenster');t.S(2,1,1,'wfenster');t.flat(2,'flach',0,0,3,1);t.S(2,2,0,'tonnen');t.S(3,2,0,'stadtbaum')}];
window.Muell={list,take,merge,clean,depot,tidy,step,piece,truck,bins,DEF,GEB,now};
})();
