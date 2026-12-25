// Züge und Flugzeuge für die Stadt (eigene Entwürfe, keine echten Bahn- oder Fluglinien).
// Hier liegen nur Fahrt und Zeichnung. Gleise, Bahnhof und Flughafen sind Bauteile in bauwelt.js.
// Nichts davon wird gespeichert oder abgeglichen: alles entsteht aus den Bauteilen der Stadt.
(function(){
const DIR=[[1,0],[0,1],[-1,0],[0,-1]],TH=32,BH=34;
const key=(x,y)=>x+','+y,cellOf=k=>k.split(',').map(Number);

// ---------- Farben ----------
const CM=new Map();
// c Farbe, k heller (+) oder dunkler (−), q Nacht 0..1
function col(c,k,q){
 if(c==='#ffd866')return c;   // beleuchtete Fenster bleiben nachts hell
 k=Math.round(k*50)/50;q=Math.round(q*10)/10;const id=c+k+'|'+q;let v=CM.get(id);if(v)return v;
 const n=parseInt(c.slice(1),16),m=(x,t)=>{x=k<0?x*(1+k):x+(255-x)*k;return Math.round(x+(t-x)*.6*q)};
 v=`rgb(${m(n>>16,10)},${m((n>>8)&255,16)},${m(n&255,52)})`;if(CM.size>3000)CM.clear();CM.set(id,v);return v;
}

// ---------- Gleise ----------
// Verbindungen eines Gleisfelds in den vier Richtungen. Zwei Gleise nebeneinander bleiben zwei getrennte Strecken.
function links(is,x,y){
 return DIR.map(([dx,dy])=>{const a=x+dx,b=y+dy;if(!is(a,b)||is.cut&&is.cut(x,y,a,b))return false;
  const thr=(u,v)=>is(u+dy,v+dx)&&is(u-dy,v-dx);return !(thr(x,y)&&thr(a,b))});
}
// Gleise als Funktion; rail.cut(x,y,a,b) = keine Verbindung (Seite einer Rampe), rail.hgt(x,y) = Höhe auf einer Brücke
const railIs=rail=>{const f=(x,y)=>rail.has(key(x,y));f.cut=rail.cut;f.hgt=rail.hgt;return f};
// Muster auf der Oberseite: quad/line malen in Feld-Koordinaten 0..1, L = Verbindungen, xing = Bahnübergang
function railTop(quad,line,L,xing,lw){
 const on=[0,1,2,3].filter(i=>L[i]),seg=[];
 const st=a=>seg.push(['s',a]),cu=(a,b)=>seg.push(['c',a,b]);
 if(L[0]&&L[2])st(0);if(L[1]&&L[3])st(1);
 if(on.length<2)st(on.length?on[0]%2:0);
 else if(on.length===2&&(on[0]+on[1])%2)cu(on[0],on[1]);
 else if(on.length===3){const o=on.find(i=>!L[(i+2)%4]);for(const i of on)if(i!==o)cu(o,i)}
 const arc=(a,b,r0,r1,w0,w1)=>{const cx=a===0||b===0?1:0,cy=a===1||b===1?1:0,sx=cx?-1:1,sy=cy?-1:1;
  return [cx+sx*r0*Math.cos(w0),cy+sy*r0*Math.sin(w0),cx+sx*r1*Math.cos(w1),cy+sy*r1*Math.sin(w1)]};
 const WOOD='#6b4a2e',RAIL='#d7dde2',H=Math.PI/2;
 for(const g of seg){
  if(g[0]==='s'){const q=(u0,v0,u1,v1,c)=>g[1]?quad(v0,u0,v1,u1,c):quad(u0,v0,u1,v1,c);
   if(xing)q(0,.24,1,.76,'#8d8378');else for(let i=0;i<5;i++)q(.05+i*.2,.2,.14+i*.2,.8,WOOD)}
  else for(let i=0;i<4;i++){const w=H*(i+.5)/4;line(...arc(g[1],g[2],.2,.8,w,w),WOOD,lw*4)}
 }
 for(const g of seg)for(const r of [.345,.655]){
  if(g[0]==='s'){g[1]?quad(r-.03,0,r+.03,1,RAIL):quad(0,r-.03,1,r+.03,RAIL)}
  else for(let i=0;i<6;i++)line(...arc(g[1],g[2],r,r,H*i/6,H*(i+1)/6),RAIL,lw*2.4)}
}

// ---------- Züge ----------
const AWAY=12,GAP=.98,HL=.46,NC=3;
const TCOL=['#00897b','#fb8c00','#5e35b1','#1e88e5'];
// Zusammenhängende Strecken mit Bahnhof suchen. rail = Menge "x,y", stations = [[[x,y],…],…]
function railNets(rail,stations){
 const is=railIs(rail),seen=new Set(),nets=[];
 for(const k0 of rail){if(seen.has(k0))continue;const cells=[k0];seen.add(k0);
  for(let i=0;i<cells.length;i++){const [x,y]=cellOf(cells[i]);links(is,x,y).forEach((on,d)=>{const k=key(x+DIR[d][0],y+DIR[d][1]);if(on&&!seen.has(k)){seen.add(k);cells.push(k)}})}
  if(cells.length<4)continue;
  const stops=new Set();
  for(const S of stations){let best=3,at=[];   // Bahnhof höchstens zwei Felder neben dem Gleis
   for(const k of cells){const [x,y]=cellOf(k),d=Math.min(...S.map(([a,b])=>Math.max(Math.abs(a-x),Math.abs(b-y))));if(d<best){best=d;at=[k]}else if(d===best&&d<3)at.push(k)}
   if(at.length){const m=at.map(cellOf),cx=m.reduce((a,c)=>a+c[0],0)/m.length,cy=m.reduce((a,c)=>a+c[1],0)/m.length;
    at.sort((a,b)=>{const [ax,ay]=cellOf(a),[bx,by]=cellOf(b);return Math.hypot(ax-cx,ay-cy)-Math.hypot(bx-cx,by-cy)});stops.add(at[0])}}
  if(stops.size)nets.push({cells,stops});
 }
 return nets;
}
// Ausfahrten: Gleise, die gerade am Rand der Stadt enden. Bei verbundenen Städten steht dort ein Tunnel. [x, y, Richtung nach außen]
function exits(cells,is,N){
 const out=[];for(const k of cells){const [x,y]=cellOf(k),L=links(is,x,y);if(L.filter(Boolean).length!==1)continue;const d=(L.indexOf(true)+2)%4,a=x+DIR[d][0],b=y+DIR[d][1];if(a<0||b<0||a>=N||b>=N)out.push([x,y,d])}
 return out;
}
// Kürzester Weg (ohne zu wenden) von Feld c, gekommen von p, bis zu einer Ausfahrt
function toExit(c,p,is,ex){
 const seen=new Set([c+'|'+p]);let q=[[c,p]];
 for(let n=0;q.length&&n<400;n++){const nq=[];
  for(const [a,b] of q){if(ex.some(e=>e[0]===a[0]&&e[1]===a[1]))return n;
   links(is,a[0],a[1]).forEach((on,d)=>{const x=[a[0]+DIR[d][0],a[1]+DIR[d][1]],k=x+'|'+a;if(!on||x[0]===b[0]&&x[1]===b[1]||seen.has(k))return;seen.add(k);nq.push([x,a])})}
  q=nq}
 return Infinity;
}
function nextCell(T,is){
 const n=T.path.length,c=T.path[n-1],p=T.path[n-2],opts=[];
 links(is,c[0],c[1]).forEach((on,d)=>{if(!on)return;const q=[c[0]+DIR[d][0],c[1]+DIR[d][1]];if(p&&q[0]===p[0]&&q[1]===p[1])return;
  const st=p&&q[0]-c[0]===c[0]-p[0]&&q[1]-c[1]===c[1]-p[1];for(let i=st?3:1;i>0;i--)opts.push(q)});
 if(!opts.length){   // durch den Tunnel hinaus, bis der ganze Zug verschwunden ist
  const e=(T.exits||[]).find(q=>q[0]===c[0]&&q[1]===c[1]);if(!e||!p)return false;for(let i=1;i<=4;i++)T.path.push([c[0]+DIR[e[2]][0]*i,c[1]+DIR[e[2]][1]*i]);return false}
 // liegt der Bahnhof schon auf dem Weg: danach auf dem kürzesten Weg in die andere Stadt
 let go=opts;if(T.out&&opts.some(q=>q!==opts[0])){const w=new Map(opts.map(q=>[q,toExit(q,c,is,T.exits)])),m=Math.min(...w.values());if(m<Infinity)go=opts.filter(q=>w.get(q)===m)}
 const q=go[Math.floor(Math.random()*go.length)];T.path.push(q);if(T.exits&&T.exits.length&&T.net.stops.has(key(...q)))T.out=true;return true;
}
// Zug mit drei Wagen (Schnellzug auf längeren Strecken: vier) auf die Strecke setzen, möglichst am Bahnhof
function newTrain(net,is,i,fast){
 const start=[...net.stops,...net.cells];
 for(const k of start)for(let t=0;t<4;t++){const n=fast&&net.cells.length>7?4:NC,T={path:[cellOf(k)],v:0,hold:1.5,c:fast?'#00acc1':TCOL[i%TCOL.length],n,fast,done:null,went:0,net};
  while(T.path.length<n&&nextCell(T,is));if(T.path.length<n)continue;
  T.u=n-1;return T}
 return null;
}
// shut = offene Klappbrücken, davor wartet der Zug
function stepTrain(T,dt,is,shut){
 const last=()=>T.path.length-1,gone=()=>!is(...T.path[last()]);let open=!gone();
 while(open&&last()<T.u+4)open=nextCell(T,is);
 if(T.hold>0){T.hold-=dt;if(T.hold<=0&&T.turn){T.turn=0;const tail=T.u-GAP*(T.n-1);T.u=last()-tail;T.path.reverse()}return}
 if(T.done&&T.went>4)T.done=null;
 // nächster Halt: Mitte des Zuges am Bahnhof oder Ende der Strecke
 let to=open?Infinity:last(),st=null;const mid=GAP*(T.n-1)/2;
 for(let i=Math.max(0,Math.ceil(T.u-mid-.001));i<=last();i++){const k=key(...T.path[i]);if(k!==T.done&&T.net.stops.has(k)){if(i+mid<=to||!open){to=Math.min(to,i+mid);st=k}break}}
 if(shut&&shut.size)for(let i=Math.floor(T.u+HL+.5)+1;i<=Math.min(last(),T.u+4);i++)if(shut.has(key(...T.path[i]))){to=Math.min(to,Math.max(T.u,i-.55-HL));st=null;break}
 const left=to-T.u;
 const f=(T.f&&T.lk?T.lk.fast:T.fast)?1.8:1;T.v=Math.min(1.7*f,T.v+1.1*f*dt,Math.sqrt(Math.max(0,2.2*f*left))+.06);
 const go=Math.min(left,T.v*dt);T.u+=go;T.went+=go;
 if(to-T.u<.002){T.v=0;const end=!open&&last()-T.u<.01;T.hold=st?3.5:1.2;if(st){T.done=st;T.went=0}if(end){T.turn=1;if(gone()){T.hold=AWAY/2;T.f=!T.f;T.out=false}}}   // in der anderen Stadt; danach kommt der Zug von dort
 while(T.u-GAP*(T.n-1)>3){T.path.shift();T.u--}
}
// Punkt und Richtung auf der Strecke, in Kurven rund
function at(path,u){
 const i=Math.max(0,Math.min(path.length-1,Math.round(u))),t=u-i+.5,c=path[i].map(v=>v+.5),a=path[i-1],b=path[i+1];
 const m=p=>[(p[0]+.5+c[0])/2,(p[1]+.5+c[1])/2];let A=a&&m(a),B=b&&m(b);
 if(!A&&!B){A=[c[0]-.5,c[1]];B=[c[0]+.5,c[1]]}else if(!A)A=[2*c[0]-B[0],2*c[1]-B[1]];else if(!B)B=[2*c[0]-A[0],2*c[1]-A[1]];
 const s=1-t,f=j=>s*s*A[j]+2*s*t*c[j]+t*t*B[j],g=j=>2*s*(c[j]-A[j])+2*t*(B[j]-c[j]);
 return [f(0),f(1),Math.atan2(g(1),g(0))];
}
// Wagen als bewegliche Teile. Steht ein Wagen auf zwei Feldern, wird er an der Feldgrenze geteilt,
// damit Häuser davor und dahinter richtig verdecken.
function trainParts(T,z,is,lk){
 const out=[],color=lk?(T.f?lk.col:lk.own):T.c,isOut=j=>j>=0&&j<T.path.length&&!is(...T.path[j]);
 for(let i=0;i<T.n;i++){const u=T.u-i*GAP,[cx,cy,ang]=at(T.path,u),hq=w=>is.hgt?is.hgt(cx+Math.cos(ang)*w,cy+Math.sin(ang)*w):0,zv=hq(.42),zh=hq(-.42),cell=j=>T.path[Math.max(0,Math.min(T.path.length-1,j))];
  const lo=Math.round(u-HL),hi=Math.round(u+HL),base={k:'zug',cx,cy,z:z+(zv+zh)/2,pitch:(zv-zh)/.84,ang,c:color,cab:i===0?1:i===T.n-1?-1:0,fast:lk&&T.f?lk.fast:T.fast,d:0};
  const add=(j,a0,a1)=>{if(isOut(j))return;if(isOut(j+1))a1=Math.min(a1,j-u);if(isOut(j-1))a0=Math.max(a0,j-u);if(a1-a0<.005)return;const [x,y]=cell(j);out.push(Object.assign({x:x+.5,y:y+.5,a0,a1},base))};
  if(lo===hi)add(lo,-HL,HL);else{const cut=lo+.5-u;add(lo,-HL,cut);add(hi,cut,HL)}
 }
 if(lk&&T.f&&out.length)out[0].label='aus '+lk.name;
 return out;
}

// ---------- Flugzeuge ----------
const FV=2.6,PARK=8,STEEP=1.6,FS=1.25,STAND=.8;   // FS = Größe des Flugzeugs, STAND = Abstand des Parkplatzes von der Bahn
const climb=(d,s)=>d<=0?0:s*d*d/(d+1.2);   // Höhe d Felder nach dem Abheben
// Startbahn in cells [[x,y],…], Vorfeld apron, N = Stadtgröße, top(x,y) = Höhe der Bauten auf einem Feld
function airport(cells,apron,N,top){
 const xs=cells.map(c=>c[0]),ys=cells.map(c=>c[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),hor=x1-x0>=y1-y0;
 const L=hor?x1-x0+1:y1-y0+1,mx=(x0+x1+1)/2,my=(y0+y1+1)/2;
 const ax=apron.reduce((a,c)=>a+c[0]+.5,0)/apron.length,ay=apron.reduce((a,c)=>a+c[1]+.5,0)/apron.length;
 const side=hor?[0,Math.sign(ay-my)||1]:[Math.sign(ax-mx)||1,0];
 // Steigung, mit der das Flugzeug über die Häuser hinter dem Ende der Startbahn kommt
 const slope=dr=>{let s=.4;for(let i=1;i<=N;i++)for(const w of [-1,0,1]){const a=L/2+i-.5,x=Math.floor(mx+(hor?dr*a:w)),y=Math.floor(my+(hor?w:dr*a));if(x<0||y<0||x>=N||y>=N)continue;const t=top(x,y);if(t)s=Math.max(s,(t+.4)/climb(i-.4,1))}return s};
 const run=dr=>Math.max(3,(hor?(dr>0?N-mx:mx):(dr>0?N-my:my))-L/2)+7;   // so weit fliegt es über den Rand hinaus
 // Start zur freieren Seite, Landung von der anderen. Steht dort etwas Hohes im Weg, geht beides über die freie Seite.
 const p=slope(1),m=slope(-1),out=p<=m?1:-1,from=Math.max(p,m)>STEEP?out:-out,sl=d=>Math.min(STEEP,d>0?p:m);
 return {L,mx,my,hor,side,out,from,up:sl(out),down:sl(from),far:run(out),near:run(from),t:0};
}
// Ablauf: parken, rollen, starten, weg sein, landen, rollen. Gibt s (Weg auf der Bahn, 0 = Mitte), b (seitlich), z zurück.
const ease=t=>t*t*(3-2*t);
function flight(A,t){
 const h=A.L/2,lift=h-.7,r1=1.7,tr=1.9,ta=2*(lift-r1)/(FV+.7),tc=(A.far+.7)/FV,tl=(A.near+.9)/FV,td=2*(h-.9-r1)/(FV+.7),C=PARK+tr+ta+tc+AWAY+tl+td+tr;
 t%=C;A.C=C;
 const O=A.out,I=-A.from;   // Richtung auf der Bahn beim Starten und beim Landen
 if(t<PARK)return {s:0,b:STAND,z:0};t-=PARK;
 if(t<tr){const q=t/tr;return {s:O*r1*(q*q*.7+.3*q*q*q),b:STAND*(1-ease(q)),z:0}}t-=tr;
 if(t<ta){const v=.7+(FV-.7)*t/ta;return {s:O*(r1+(.7+v)/2*t),b:0,z:0}}t-=ta;
 if(t<tc)return {s:O*(lift+FV*t),b:0,z:climb(FV*t,A.up),fly:1,left:tc-t};t-=tc;
 if(t<AWAY)return null;t-=AWAY;
 const land=-(h-.9);
 if(t<tl)return {s:I*(land-FV*(tl-t)),b:0,z:climb(FV*(tl-t),A.down),fly:1,left:t,nx:1};t-=tl;
 if(t<td){const v=FV+(.7-FV)*t/td;return {s:I*(land+(FV+v)/2*t),b:0,z:0,nx:1}}t-=td;
 const q=1-t/tr;return {s:-I*r1*(q*q*.7+.3*q*q*q),b:STAND*(1-ease(q)),z:0,nx:1};
}
// lk = verbundene Stadt: eigenes und fremdes Flugzeug wechseln sich ab
function planePart(A,z0,lk){
 const f=flight(A,A.t);if(!f)return null;const g=flight(A,A.t+.06)||f;
 const W=p=>A.hor?[A.mx+p.s,A.my+A.side[1]*p.b]:[A.mx+A.side[0]*p.b,A.my+p.s],[x,y]=W(f),[x2,y2]=W(g),run=Math.hypot(x2-x,y2-y);
 const ang=run>1e-4?Math.atan2(y2-y,x2-x):A.hor?0:Math.PI/2;
 const other=lk&&(Math.floor(A.t/A.C)+(f.nx||0))%2;
 return {k:'flug',c:lk?(other?lk.col:lk.own):'#fb8c00',label:other?'aus '+lk.name:'',x,y,cx:x,cy:y,z:z0+f.z,g:z0,ang,pitch:run>1e-4?Math.max(-.35,Math.min(.45,(g.z-f.z)/run*.6)):0,side:A.side,alpha:f.fly?Math.max(0,Math.min(1,f.left/.9)):1,d:0};
}

// ---------- Zeichnen ----------
// Werkzeug für ein gedrehtes Modell: a vorwärts, b seitlich, z nach oben
function kit(ctx,P,cx,cy,z,ang,q,s,pitch,size){
 const F=size||1,c=Math.cos(ang)*F,n=Math.sin(ang)*F,tp=(pitch||0)*F;
 const X=(a,b,h)=>P(cx+a*c-b*n,cy+a*n+b*c,z+h*F+a*tp),o=P(cx,cy,z);
 // Richtung einer Fläche im Bild: [nach rechts, nach unten]
 const N=(a,b)=>{const p=P(cx+a*c-b*n,cy+a*n+b*c,z);return [(p[0]-o[0])/(TH*s),(p[1]-o[1])/(TH/2*s)]};
 const side=v=>-.16-.16*Math.max(0,Math.min(1,(v[0]+1)/2));
 const poly=(pts,color,k,edge)=>{ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fillStyle=col(color,k||0,q);ctx.fill();if(edge){ctx.strokeStyle='rgba(0,0,0,.28)';ctx.lineWidth=Math.max(.5,s*.8);ctx.stroke()}};
 // Quader; ends = [hinten zeichnen, vorne zeichnen]
 const box=(a0,a1,b0,b1,h0,h1,color,ends)=>{
  for(const [v,e] of [[[0,1],1],[[0,-1],1],[[1,0],!ends||ends[1]],[[-1,0],!ends||ends[0]]]){const m=N(...v);if(m[1]<=0.001||!e)continue;
   const p=v[0]?[[v[0]>0?a1:a0,b0],[v[0]>0?a1:a0,b1]]:[[a0,v[1]>0?b1:b0],[a1,v[1]>0?b1:b0]];
   poly([X(...p[0],h1),X(...p[1],h1),X(...p[1],h0),X(...p[0],h0)],color,side(m),1)}
  poly([X(a0,b0,h1),X(a1,b0,h1),X(a1,b1,h1),X(a0,b1,h1)],color,0,1)};
 return {X,N,side,poly,box};
}
const glow=(ctx,p,r,rgb,al)=>{ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(p[0],p[1],0,p[0],p[1],r);g.addColorStop(0,`rgba(${rgb},${al.toFixed(2)})`);g.addColorStop(1,`rgba(${rgb},0)`);ctx.fillStyle=g;ctx.beginPath();ctx.arc(p[0],p[1],r,0,7);ctx.fill();ctx.restore()};
// Ein Wagen oder das Stück davon zwischen a0 und a1. cab: 1 Führerstand vorne, -1 hinten, 0 Mittelwagen
function car(ctx,P,m,cx,cy,ang,night,s){
 if(m.fast)return fastCar(ctx,P,m,cx,cy,ang,night,s);
 const K=kit(ctx,P,cx,cy,m.z,ang,night,s,m.pitch),{X,N,side,poly,box}=K,{a0,a1}=m,W=.21,E=[a0<=-HL+1e-6,a1>=HL-1e-6];
 const clip=(u,v)=>[Math.max(a0,u),Math.min(a1,v)];
 box(a0,a1,-W*.8,W*.8,.0,.07,'#37474f',E);
 box(a0,a1,-W,W,.07,.42,m.c,E);
 // Streifen, Fenster und Türen auf der sichtbaren Längsseite
 for(const b of [1,-1]){const n=N(0,b);if(n[1]<=0.001)continue;const k=side(n),bw=b*W;
  const strip=(u,v,h0,h1,c,kk)=>{const [p,q]=clip(u,v);if(q>p)poly([X(p,bw,h1),X(q,bw,h1),X(q,bw,h0),X(p,bw,h0)],c,kk===undefined?k:kk)};
  strip(-HL,HL,.13,.18,'#fff8e1');
  const lit=night>.05;for(let i=0;i<4;i++){const u=-.37+i*.2;strip(u,u+.14,.23,.35,'#9fd3f5');if(lit){ctx.globalAlpha=night*.92;const [p,q]=clip(u,u+.14);if(q>p){ctx.beginPath();[X(p,bw,.35),X(q,bw,.35),X(q,bw,.23),X(p,bw,.23)].forEach((c,j)=>j?ctx.lineTo(c[0],c[1]):ctx.moveTo(c[0],c[1]));ctx.closePath();ctx.fillStyle='#ffd866';ctx.fill()}ctx.globalAlpha=1}}
 }
 // Stirnseite mit Scheibe und Lichtern
 if(m.cab){const f=m.cab,here=f>0?E[1]:E[0],n=N(f,0);
  if(here&&n[1]>0.001){const a=f*HL,k=side(n);poly([X(a,-W*.8,.37),X(a,W*.8,.37),X(a,W*.8,.23),X(a,-W*.8,.23)],'#9fd3f5',k);
   for(const b of [-1,1])poly([X(a,b*W*.45,.17),X(a,b*W*.85,.17),X(a,b*W*.85,.11),X(a,b*W*.45,.11)],f>0?'#fff59d':'#ff5252',0)}
  if(here&&night>.05)glow(ctx,X(f*(HL+.04),0,.14),14*s,f>0?'255,240,170':'255,70,60',night*.8)}
 box(a0,a1,-W*.82,W*.82,.42,.46,'#eceff1',E);
}
// Schnellzug (eigener Entwurf): weiß, windschnittige Nase, dunkles Fensterband, farbiger Streifen m.c
function fastCar(ctx,P,m,cx,cy,ang,night,s){
 const {X,N,side,poly,box}=kit(ctx,P,cx,cy,m.z,ang,night,s,m.pitch),{a0,a1,cab}=m,W=.21,NL=.42,H=.42,C='#fafafa',E=[a0<=-HL+1e-6,a1>=HL-1e-6];
 // Querschnitt an der Stelle a: [halbe Breite, Höhe]
 const cut=a=>{const t=cab?Math.max(0,(a*cab-HL+NL)/NL):0;return [W*(1-.45*t*t),H-.27*Math.pow(t,1.5)]};
 const seen=q=>{let A=0;q.forEach((p,i)=>{const r=q[(i+1)%q.length];A+=p[0]*r[1]-r[0]*p[1]});return A>0};
 const nose=(u,v)=>{if(v-u<1e-6)return;const [w0,h0]=cut(u),[w1,h1]=cut(v),flat=cab&&(cab>0?v:-u)>HL-NL+1e-6;
  for(const b of [1,-1]){const n=N(0,b);const q=[X(u,b*w0,h0),X(v,b*w1,h1),X(v,b*w1,.05),X(u,b*w0,.05)];if(!seen(b>0?q:q.slice().reverse()))continue;const kk=side(n);
   poly(q,C,kk);const at=(z0,z1,c,kk2)=>poly([X(u,b*w0,Math.min(z1,h0)),X(v,b*w1,Math.min(z1,h1)),X(v,b*w1,Math.min(z0,h1)),X(u,b*w0,Math.min(z0,h0))],c,kk2===undefined?kk:kk2);
   at(.05,.09,'#455a64');at(.13,.19,m.c);if(!flat)at(.25,.35,night>.05?'#ffd866':'#263238',night>.05?0:kk)}
  const top=[X(u,-w0,h0),X(v,-w1,h1),X(v,w1,h1),X(u,w0,h0)];if(seen(top)){poly(top,C,flat?-.05:0);
   if(!flat)poly([X(u,-w0*.5,h0),X(v,-w1*.5,h1),X(v,w1*.5,h1),X(u,w0*.5,h0)],'#cfd8dc',0)}};
 // Stücke von hinten nach vorne (vom Betrachter aus) malen
 const f=HL-NL,pts=[a0];if(cab)for(let i=0;i<=5;i++){const a=cab*(f+NL*i/5);if(a>a0+1e-6&&a<a1-1e-6)pts.push(a)}pts.push(a1);pts.sort((a,b)=>a-b);
 const seg=pts.slice(1).map((v,i)=>[pts[i],v]);if(N(1,0)[1]<0)seg.reverse();
 const end=(a,fr)=>{if(N(fr,0)[1]<=.001)return;const [w,h]=cut(a);poly([X(a,-w,h),X(a,w,h),X(a,w,.05),X(a,-w,.05)],C,side(N(fr,0)))};
 for(const [u,v] of seg)nose(u,v);
 if(E[0])end(a0,-1);if(E[1])end(a1,1);
 // Frontscheibe liegt schräg auf der Nase, darunter die Lichter
 if(cab){const g=[f+.07,f+.22].map(a=>cab*a);if(Math.min(...g)>=a0-1e-6&&Math.max(...g)<=a1+1e-6){const [u,v]=g,[w0,h0]=cut(u),[w1,h1]=cut(v),q=[X(u,-w0*.8,h0+.005),X(v,-w1*.7,h1+.005),X(v,w1*.7,h1+.005),X(u,w0*.8,h0+.005)];if(seen(cab>0?q:q.slice().reverse()))poly(q,'#1c2a33',0)}
  const here=cab>0?E[1]:E[0];if(here){const a=cab*HL,[w]=cut(a);if(N(cab,0)[1]>.001)for(const b of [-1,1])poly([X(a,b*w*.4,.13),X(a,b*w*.95,.13),X(a,b*w*.95,.08),X(a,b*w*.4,.08)],cab>0?'#fff59d':'#ff5252',0);
   if(night>.05)glow(ctx,X(cab*(HL+.04),0,.12),14*s,cab>0?'255,240,170':'255,70,60',night*.8)}}
}
const RINGS=[[-.62,.025,.27],[-.36,.1,.21],[.3,.115,.19],[.46,.09,.18],[.56,.03,.16]];   // [Länge, Radius, Höhe der Mitte]
function plane(ctx,P,m,cx,cy,ang,night,s){
 const al=m.alpha;if(al<=0)return;
 ctx.save();
 const h=m.z-m.g;if(h<3){ctx.globalAlpha=al*.22*(1-h/3);const c=Math.cos(ang)*FS,n=Math.sin(ang)*FS,G=(a,b)=>P(cx+a*c-b*n,cy+a*n+b*c,m.g+.01);ctx.fillStyle='#000';
  for(const pts of [[[-.6,-.09],[.52,-.09],[.52,.09],[-.6,.09]],[[.16,0],[-.16,.6],[-.28,.6],[-.14,0],[-.28,-.6],[-.16,-.6]]]){ctx.beginPath();pts.forEach((p,i)=>{const q=G(...p);i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1])});ctx.fill()}}
 ctx.globalAlpha=al;
 const K=kit(ctx,P,cx,cy,m.z,ang,night,s,m.pitch,FS),{X,N,poly,box}=K,far=N(0,1)[1]>0?-1:1,C=m.c;
 const wing=b=>{const flat=(pts,z,c)=>poly(pts.map(([a,w])=>X(a,b*w,z)),c,-.04,1);
  box(.0,.2,b>0?.24:-.33,b>0?.33:-.24,.07,.15,'#90a4ae');
  flat([[.17,.06],[-.13,.62],[-.25,.62],[-.13,.06]],.17,'#eceff1');flat([[-.11,.585],[-.13,.62],[-.25,.62],[-.24,.585]],.18,C);
  flat([[-.44,.03],[-.56,.25],[-.63,.25],[-.58,.03]],.27,'#eceff1')};
 if(h<1.2)box(.32,.38,-.02,.02,.0,.12,'#37474f');
 wing(far);
 // Rumpf: Ringe mit acht Ecken, nur die sichtbaren Flächen
 const ring=RINGS.map(([a,r,z])=>Array.from({length:10},(_,i)=>{const w=i*Math.PI/5;return X(a,r*Math.cos(w),z+r*Math.sin(w))}));
 for(let i=0;i<RINGS.length-1;i++)for(let j=0;j<10;j++){const j2=(j+1)%10,q=[ring[i][j],ring[i+1][j],ring[i+1][j2],ring[i][j2]];
  let A=0;q.forEach((p,x)=>{const r=q[(x+1)%4];A+=p[0]*r[1]-r[0]*p[1]});if(A>0)continue;
  const w=(j+.5)*Math.PI/5,k=-.17+.17*Math.sin(w);poly(q,i===3&&Math.sin(w)>0?'#4f7fb0':'#fafafa',k)}
 const nr=-far,F=u=>[[u,.24],[u+.06,.24],[u+.06,.2],[u,.2]];
 for(let i=0;i<6;i++)poly(F(-.26+i*.1).map(([a,z])=>X(a,nr*.112,z)),night>.05?'#ffd866':'#4f7fb0',0);
 wing(nr);
 poly([X(-.36,0,.3),X(-.55,0,.56),X(-.66,0,.56),X(-.62,0,.28)],C,-.06,1);
 if(night>.05){const bl=Math.floor((m.t||0)*2)%2;for(const [b,c] of [[1,'90,255,120'],[-1,'255,80,70']])glow(ctx,X(-.19,b*.62,.18),7*s,c,night*.9);if(bl)glow(ctx,X(-.6,0,.57),9*s,'255,255,255',night);glow(ctx,X(.6,0,.15),16*s,'255,240,170',night*.7)}
 ctx.restore();
}

// Tunnel am Stadtrand: fester Block auf der äußeren Hälfte des Felds, a zeigt nach außen
function portal(ctx,P,m,cx,cy,ang,night,s){
 const {X,N,side,poly,box}=kit(ctx,P,cx,cy,m.z,ang,night,s),W=.42;
 box(0,.5,-W,W,-.1,.72,'#9aa1a8');
 for(const [a,f] of [[0,-1],[.5,1]]){const n=N(f,0);if(n[1]<=.001)continue;const arc=(r,h)=>{const p=[[-r,0]];for(let i=0;i<=8;i++){const w=Math.PI-i*Math.PI/8;p.push([r*Math.cos(w),h+r*.75*Math.sin(w)])}p.push([r,0]);return p.map(([b,z])=>X(a,b,z))};
  poly(arc(.34,.34),'#c9cdd1',side(n),1);poly(arc(.27,.33),'#14181c',0)}
 box(-.03,.5,-W-.03,W+.03,.72,.8,'#5cbf4a');
}
// Schild über Tunnel, fremdem Zug und fremdem Flugzeug. p = Punkt im Bild
function label(ctx,p,text,s){
 const f=Math.max(11,Math.min(15,13*s));ctx.save();ctx.font=`bold ${f}px system-ui,sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';
 const w=ctx.measureText(text).width+f,h=f*1.6,x=p[0]-w/2,y=p[1]-h;
 ctx.fillStyle='rgba(255,255,255,.93)';ctx.strokeStyle='#1e4fa3';ctx.lineWidth=1.5;ctx.beginPath();const r=h/2;ctx.moveTo(x+r,y);ctx.arc(x+w-r,y+r,r,-Math.PI/2,Math.PI/2);ctx.arc(x+r,y+r,r,Math.PI/2,Math.PI*1.5);ctx.closePath();ctx.fill();ctx.stroke();
 ctx.fillStyle='#14295c';ctx.fillText(text,p[0],y+r+.5);ctx.restore();
}

// ---------- Schnittstelle für bauwelt.js ----------
// Was hat eine Stadt für die Reise in die andere? train: Bahnhof mit Gleis bis zum Rand, plane: Flughafen
function ready(net){const is=railIs(net.rail);return {train:railNets(net.rail,net.stations).some(n=>exits(n.cells,is,net.N).length>0),plane:net.ports.length>0}}
// st = Speicher je Stadt; net = {rail:Set, xing:Set, stations, ports:[{id,cells,apron}], N, top,
// link = null oder verbundene Stadt {name, own, col (Farben), train, plane}}
function plan(st,net){
 const is=railIs(net.rail),nets=railNets(net.rail,net.stations).slice(0,5),old=st.trains||[],lk=net.link,tl=lk&&lk.train?lk:null;
 const S0=(c)=>c[0]<0||c[1]<0||c[0]>=net.N||c[1]>=net.N;st.lk=lk;st.gates=[];
 st.is=is;st.xing=net.xing;
 st.trains=nets.map((nt,i)=>{const S=new Set(nt.cells),T=old.find(t=>t&&!t.used&&t.fast===!!net.fast&&t.path.every(c=>S.has(key(...c))||tl&&S0(c))&&t.path.every((c,j)=>!j||S0(c)||S0(t.path[j-1])||links(is,...t.path[j-1])[DIR.findIndex(([a,b])=>a===c[0]-t.path[j-1][0]&&b===c[1]-t.path[j-1][1])]));
  const ex=tl?exits(nt.cells,is,net.N):[],G=T||newTrain(nt,is,i,!!net.fast);for(const [x,y,d] of ex)st.gates.push({k:'tor',x:x+.5,y:y+.5,cx:x+.5,cy:y+.5,z:.1,ang:d*Math.PI/2,a0:0,a1:.5,d:0,label:'nach '+lk.name});
  if(!G)return null;G.used=1;G.net=nt;G.exits=ex;G.lk=lk;if(!ex.length)G.f=G.out=false;else if(!T)G.out=true;return G}).filter(Boolean);
 for(const T of st.trains)delete T.used;
 const op=st.ports||{};st.ports={};for(const p of net.ports){const A=airport(p.cells,p.apron,net.N,net.top);if(op[p.id])A.t=op[p.id].t;st.ports[p.id]=A}
}
// Bewegt alles um dt Sekunden weiter und gibt die Teile zum Zeichnen zurück. st.block = gerade gesperrte Bahnübergänge
function step(st,dt,shut){
 const out=[...(st.gates||[])];st.block=new Set();st.near=new Set();   // near = Felder, auf denen gleich ein Zug fährt
 for(const T of st.trains||[]){if(dt)stepTrain(T,dt,st.is,shut);out.push(...trainParts(T,.1,st.is,T.exits&&T.exits.length?st.lk:null));
  for(let i=Math.max(0,Math.floor(T.u-GAP*(T.n-1)-.5));i<=Math.min(T.path.length-1,Math.ceil(T.u)+(T.fast?3:2));i++){const k=key(...T.path[i]);if(st.xing.has(k))st.block.add(k);st.near.add(k)}}
 for(const id in st.ports||{}){const A=st.ports[id];A.t+=dt;const p=planePart(A,.1,st.lk&&st.lk.plane?st.lk:null);if(p){p.t=A.t;out.push(p)}}
 return out;
}
window.Bahn={kit,col,glow,at,links,railTop,plan,step,car,plane,portal,label,ready};
})();
