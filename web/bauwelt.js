// Bauwelt: jedes Kind hat eigene Bauplätze aus bunten Blöcken (eigenes Design).
// Neue Blöcke werden mit Sternen (höchste je erreichte Zahl, nichts wird verbraucht)
// und mit Abzeichen freigeschaltet. Bauten werden pro Gerät gespeichert (lernstern-bau).
(function(){
const st=document.createElement('style');
st.textContent=`.bwc{display:block;width:100%;height:min(54vh,420px);border-radius:16px;background:linear-gradient(#bfe6ff,#eaf7ff);touch-action:none;margin:8px 0}
@media (prefers-color-scheme:dark){.bwc{background:linear-gradient(#1d2b55,#2c3f73)}}
.bwbar{display:flex;gap:4px}.bwbar button{flex:1;min-width:0;padding:4px 0;min-height:46px;font-size:1.05rem}
.bwbar .on,.bwpal .on{border-color:var(--acc);box-shadow:0 0 0 2px var(--acc)}
.bwpal{display:flex;gap:6px;overflow-x:auto;padding:6px 2px 8px;scrollbar-width:thin}
.bwpal button{flex:none;width:76px;padding:4px;min-height:0;display:flex;flex-direction:column;align-items:center;font-size:.72rem;line-height:1.1}
.bwpal canvas,.bwpal .fi{width:48px;height:48px;display:block}.bwpal .fi svg{width:100%;height:100%}
.bwpal button:disabled{opacity:.45}.bwpal .lk{color:var(--star);font-weight:700}
.bwlib{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:10px;margin-top:14px}
.bwlib button{padding:6px;display:flex;flex-direction:column;align-items:center;gap:4px;font-weight:700;font-size:.95rem}
.bwlib canvas{width:100%;height:110px;display:block;border-radius:10px;background:linear-gradient(#bfe6ff,#eaf7ff)}
.bwhint{font-size:.9rem;margin:2px 0 6px}`;
document.head.append(st);

const N=12,HMAX=12,TW=64,TH=32,BH=34,MAXB=24;
// ---------- Blöcke: [id, Name, Freischaltung (Sterne oder Abzeichen), Aussehen] ----------
// Aussehen: c Farbe, t Farbe oben, p Muster, a durchsichtig
const BL=[
 ['holz','Holz',0,{c:'#b9824a',p:'planks'}],['stein','Stein',0,{c:'#9aa1a8',p:'cobble'}],['gras','Gras',0,{c:'#8b5a2b',t:'#5cbf4a',p:'grass'}],
 ['rot','Rot',0,{c:'#e53935'}],['blau','Blau',0,{c:'#1e88e5'}],['gelb','Gelb',0,{c:'#fdd835'}],['gruen','Grün',0,{c:'#43a047'}],['weiss','Weiß',0,{c:'#f4f4f4'}],
 ['erde','Erde',5,{c:'#8b5a2b',p:'dots'}],['sand','Sand',10,{c:'#e9d38f',p:'dots'}],['orange','Orange',15,{c:'#fb8c00'}],['lila','Lila',15,{c:'#8e24aa'}],
 ['ziegel','Ziegel',20,{c:'#c0533a',p:'brick'}],['dach','Dachziegel',25,{c:'#9c2f24',p:'roof'}],['glas','Glas',30,{c:'#cfefff',p:'glass',a:.38}],
 ['laub','Blätter',40,{c:'#3e9a3a',p:'leaf'}],['stamm','Baumstamm',45,{c:'#7a5230',t:'#c59a63',p:'log'}],['wasser','Wasser',55,{c:'#2f8ee5',p:'water',a:.62}],
 ['tuer','Tür',65,{c:'#a8703c',p:'door'}],['fenster','Fenster',75,{c:'#d9f2ff',p:'window',a:.55}],['schnee','Schnee',90,{c:'#fbfdff',p:'dots'}],
 ['pink','Pink',110,{c:'#ec407a'}],['tuerkis','Türkis',110,{c:'#00acc1'}],['eis','Eis',130,{c:'#a9dcf5',p:'ice',a:.8}],['schwarz','Schwarz',150,{c:'#2b3238'}],
 ['truhe','Schatztruhe',180,{c:'#8d5a2b',p:'chest'}],['gold','Gold',220,{c:'#f2c230',p:'shine'}],['kristall','Kristall',280,{c:'#6fe3e8',p:'crystal'}],
 ['regenbogen','Regenbogen',350,{c:'#e53935',p:'rainbow'}],
 ['glut','Glutstein','streak3',{c:'#e8621c',p:'glow'}],['ziel','Zielscheibe','perfect',{c:'#fafafa',p:'target'}],['buch','Bücherregal','fleiss',{c:'#8d5a2b',p:'books'}],
 ['kompass','Kompass','explorer',{c:'#2e6f9e',p:'compass'}],['sternblock','Sternblock','level10',{c:'#1a237e',p:'star'}]];
// Dekoration (steht in einem Feld, ist kein Würfel)
const SP=[['blume','Blume',0],['tulpe','Tulpe',10],['busch','Busch',20],['zaun','Zaun',35],['fahne','Fahne',50],['laterne','Laterne',70],['pilz','Pilz',100],['baum','Bäumchen',140],['fackel','Fackel','streak7']];
const DEF={};for(const [id,name,u,s] of BL)DEF[id]=Object.assign({id,name,u,k:'c'},s);for(const [id,name,u] of SP)DEF[id]={id,name,u,k:'s'};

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
const solid=d=>d&&d.k==='c'&&!d.a;
// Fläche mit Muster: o Ecke, e1/e2 Kanten, f 0 oben, 1 links, 2 rechts
function face(ctx,o,e1,e2,d,f,seed){
 const P=(u,v)=>[o[0]+u*e1[0]+v*e2[0],o[1]+u*e1[1]+v*e2[1]];
 const quad=(u0,v0,u1,v1,col)=>{ctx.beginPath();const a=P(u0,v0),b=P(u1,v0),c=P(u1,v1),e=P(u0,v1);ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(c[0],c[1]);ctx.lineTo(e[0],e[1]);ctx.closePath();ctx.fillStyle=col;ctx.fill()};
 const line=(u0,v0,u1,v1,col,w)=>{const a=P(u0,v0),b=P(u1,v1);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.strokeStyle=col;ctx.lineWidth=w||1;ctx.stroke()};
 const k=f===0?0:f===1?-.16:-.32,base=f===0&&d.t?d.t:d.c,col=sh(base,k),dk=sh(base,k-.22),lt=sh(base,Math.min(.5,k+.35));
 const lw=Math.max(.6,Math.hypot(e1[0],e1[1])/40);
 ctx.globalAlpha=d.a||1;quad(0,0,1,1,col);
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
 switch(id){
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
 for(const k in B.b){const [x,y,z]=k.split(',').map(Number),[vx,vy]=rot(x,y,r),d=DEF[B.b[k]];if(!d)continue;V.set(vx+','+vy+','+z,d);items.push([vx,vy,z,d,null])}
 for(const k in B.f||{}){const [x,y,z]=k.split(',').map(Number),[vx,vy]=rot(x,y,r);items.push([vx,vy,z,null,B.f[k]])}
 items.sort((a,b)=>(a[0]+a[1])-(b[0]+b[1])||a[2]-b[2]);
 const cov=(d,x,y,z)=>{const e=V.get(x+','+y+','+z);return solid(e)||(e&&d.a&&e.id===d.id)};
 for(const [x,y,z,d,fg] of items){
  if(d&&d.k==='c'){
   const seed=x*31+y*17+z*7;
   if(!cov(d,x,y,z+1)){const o=P(x,y,z+1);hits.push({poly:face(ctx,o,sub(P(x+1,y,z+1),o),sub(P(x,y+1,z+1),o),d,0,seed),c:[x,y,z],n:[0,0,1]})}
   if(!cov(d,x,y+1,z)){const o=P(x,y+1,z+1);hits.push({poly:face(ctx,o,sub(P(x+1,y+1,z+1),o),sub(P(x,y+1,z),o),d,1,seed),c:[x,y,z],n:[0,1,0]})}
   if(!cov(d,x+1,y,z)){const o=P(x+1,y+1,z+1);hits.push({poly:face(ctx,o,sub(P(x+1,y,z+1),o),sub(P(x+1,y+1,z),o),d,2,seed),c:[x,y,z],n:[1,0,0]})}
  }else{
   const [cx,cy]=P(x+.5,y+.5,z),u=TW/2*s;
   if(d){sprite(ctx,d.id,cx,cy,u*.9);const hh=d.id==='fahne'||d.id==='laterne'||d.id==='baum'?1.6:1;hits.push({box:[cx-u*.6,cy-u*hh,cx+u*.6,cy+u*.2],c:[x,y,z],n:null})}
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
function icon(d){const c=h('canvas');c.width=96;c.height=96;const ctx=c.getContext('2d'),u=20,ox=48,oy=12,P=(x,y,z)=>[ox+(x-y)*u,oy+(x+y)*u/2+(1-z)*u*1.1],sub=(a,b)=>[a[0]-b[0],a[1]-b[1]];
 if(d.k==='c'){let o=P(0,0,1);face(ctx,o,sub(P(1,0,1),o),sub(P(0,1,1),o),d,0,3);o=P(0,1,1);face(ctx,o,sub(P(1,1,1),o),sub(P(0,1,0),o),d,1,3);o=P(1,1,1);face(ctx,o,sub(P(1,0,1),o),sub(P(1,1,0),o),d,2,3)}
 else sprite(ctx,d.id,48,86,d.id==='fahne'||d.id==='laterne'||d.id==='baum'?44:62);return c}
const icons={};const iconOf=id=>icons[id]=icons[id]||icon(DEF[id]);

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
  h('p',{className:'mut',textContent:'Baue auf deinem eigenen Bauplatz. Mit mehr Sternen und Abzeichen bekommst du neue Blöcke, deine Sterne bleiben dabei erhalten.'+(nx?` Nächster Block: ${nx.name} ab ${nx.u} ★.`:'')}));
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
 if(!ED||ED.id!==B.id)ED={id:B.id,mode:'build',sel:'holz',fig:0,undo:[],cam:null};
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
  }else{ED.undo.push([k,null,null]);B.b[k]=ED.sel}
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
  for(const d of Object.values(DEF)){const lk=isLock(n,d.u,p),b=h('button',{type:'button',className:ED.sel===d.id?'on':'',disabled:lk,onclick:()=>{ED.sel=d.id;render()}});
   b.append(iconOf(d.id).cloneNode(),h('span',{textContent:d.name}));const ic=b.firstChild;ic.getContext('2d').drawImage(iconOf(d.id),0,0);
   if(lk)b.append(h('span',{className:'lk',textContent:lockTxt(d.u)}));b.setAttribute('aria-label',d.name+(lk?', gesperrt':''));pal.append(b)}
 }else pal.append(h('p',{className:'mut',textContent:'Tippe auf einen Block oder eine Figur, um sie wegzunehmen.'}));
 const nm=h('input',{type:'text',maxLength:24,value:B.name,placeholder:'Name des Baus',oninput:e=>{B.name=e.target.value.trim()||B.name;store()}});nm.setAttribute('aria-label','Name des Baus');
 const hint=h('p',{className:'mut bwhint',role:'status',textContent:ED.mode==='build'?'Tippe auf den Boden oder einen Block. Wischen schiebt, zwei Finger zoomen.':''});
 const parts=[btn('← Fertig',()=>go({view:'bauwelt',cl:S.cl,who:n,msg:`✓ „${B.name}“ ist gespeichert.`})),h('h1',{textContent:'🏰 Bauen'}),nm,cv,hint,bar,pal];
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
