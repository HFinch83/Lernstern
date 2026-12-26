// Hafen und Schiffe für die Stadt (eigene Entwürfe, keine echten Reedereien).
// Hier liegen nur Fahrt und Zeichnung. Wasser, Brücken und Hafen sind Bauteile in bauwelt.js.
// Fahrten werden nie gespeichert oder abgeglichen: alles entsteht aus den Bauteilen der Stadt und B.sf (gekaufte Schiffe).
(function(){
const DIR=[[1,0],[0,1],[-1,0],[0,-1]],key=(x,y)=>x+','+y,cellOf=k=>k.split(',').map(Number),PI=Math.PI;
// Zum Kaufen, Buchstabe = Eintrag in B.sf
const SHIPS=[['s','Segelboot','⛵',60],['f','Fähre','⛴️',120],['k','Kreuzfahrtschiff','🛳️',240]];
// b = Fischerboot (gehört zum Hafen). l Länge, v Geschwindigkeit, c Farbe, stop = Pause am Ziel
const KIND={b:{l:.8,v:.8,c:'#1e88e5',stop:3},s:{l:.9,v:1,c:'#e53935',stop:1},f:{l:1.3,v:.9,c:'#00897b',stop:2.5},k:{l:1.8,v:.7,c:'#3949ab',stop:2}};
const AWAY=9,OPEN=1.2,GIVEUP=12;

// ---------- Wasserwege ----------
// net = {wat: Map "x,y" → 0 offenes Wasser | 1 Brücke, die man in x-Richtung durchfährt | 2 in y-Richtung, N,
//   ports: [{id, all: Felder des Hafens, bay: seine Wasserfelder}], fleet: gekaufte Schiffe, link: verbundene Stadt oder null}
const step1=(wat,x,y,dx,dy)=>{
 const a=wat.get(key(x,y)),b=wat.get(key(x+dx,y+dy));if(b===undefined||a===undefined)return false;
 if(dx&&dy)return !a&&!b&&wat.get(key(x+dx,y))===0&&wat.get(key(x,y+dy))===0;   // schräg nur auf offenem Wasser
 const ax=dx?1:2;return (!a||a===ax)&&(!b||b===ax);
};
const D8=[];for(let x=-1;x<2;x++)for(let y=-1;y<2;y++)if(x||y)D8.push([x,y]);
// Alle Felder, die man von start aus mit dem Schiff erreicht
function flood(wat,start){
 const seen=new Set(start),q=[...start];for(const k of q){const [x,y]=cellOf(k);for(const [dx,dy] of DIR){const j=key(x+dx,y+dy);if(!seen.has(j)&&step1(wat,x,y,dx,dy)){seen.add(j);q.push(j)}}}
 return seen;
}
// Günstigster Weg, möglichst mit Abstand zum Ufer. ban = gesperrte Brücke
function route(net,from,to,ban){
 const {wat}=net,cost=new Map([[from,0]]),prev=new Map(),B=[[from]];
 for(let c=0;c<B.length;c++)for(const k of B[c]||[]){if(cost.get(k)!==c)continue;
  if(k===to){const p=[];for(let j=to;j!==undefined;j=prev.get(j))p.push(cellOf(j));return p.reverse()}
  const [x,y]=cellOf(k);
  for(const [dx,dy] of D8){const j=key(x+dx,y+dy);if(j===ban||!step1(wat,x,y,dx,dy))continue;
   const n=c+(dx&&dy?14:10)+(net.shore.has(j)?6:0)+(wat.get(j)?20:0);if(n<(cost.has(j)?cost.get(j):Infinity)){cost.set(j,n);prev.set(j,k);(B[n]=B[n]||[]).push(j)}}}
 return null;
}
// Ausfahrt am Stadtrand: [x, y, Richtung nach außen], möglichst breit und nah am Hafen
function exitOf(cells,wat,N,home){
 let best=null,bs=-1e9;const [hx,hy]=home;
 for(const k of cells){if(wat.get(k))continue;const [x,y]=cellOf(k);DIR.forEach(([dx,dy],d)=>{const a=x+dx,b=y+dy;if(a>=0&&b>=0&&a<N&&b<N)return;
  const s=D8.filter(([u,v])=>cells.has(key(x+u,y+v))).length-.15*Math.hypot(x-hx,y-hy);if(s>bs){bs=s;best=[x,y,d]}})}
 return best;
}
// Je Hafen: erreichbares Wasser, Ausfahrt und Liegeplätze
function harbours(net){
 return net.ports.map(p=>{const cells=flood(net.wat,p.bay),home=p.bay.map(cellOf).reduce((a,c)=>[a[0]+c[0]/p.bay.length,a[1]+c[1]/p.bay.length],[0,0]);const near=flood(new Map([...net.wat].filter(a=>!a[1])),p.bay),far=[...cells].filter(k=>!near.has(k)&&!net.wat.get(k));   // far = Wasser hinter einer Brücke
  return {id:p.id,bay:p.bay,cells,far,home,exit:exitOf(cells,net.wat,net.N,home)}});
}
const ready=net=>harbours(net).some(h=>h.exit&&h.cells.size>h.bay.length);
// Reicht das Wasser am Hafen zum Fahren?
const sails=net=>harbours(net).some(h=>h.cells.size>=h.bay.length+4);

function plan(st,net){
 const old=st.ships||[],lk=net.link&&net.link.ship?net.link:null;
 net.shore=new Set();for(const k of net.wat.keys()){const [x,y]=cellOf(k);if(D8.some(([a,b])=>{const u=x+a,v=y+b;return u>=0&&v>=0&&u<net.N&&v<net.N&&!net.wat.has(key(u,v))}))net.shore.add(k)}
 const H=harbours(net).slice(0,4),jobs=H.map(h=>['b',h,'b'+h.id]);
 // gekaufte Schiffe fahren vom Hafen mit dem meisten Wasser, bei verbundenen Städten von einem mit Ausfahrt
 const big=H.slice().sort((a,b)=>(lk?!!b.exit-!!a.exit:0)||b.cells.size-a.cells.size)[0];
 if(big&&big.cells.size>big.bay.length)for(const [t] of SHIPS)if(net.fleet.includes(t))jobs.push([t,big,t]);
 st.net=net;st.lk=lk;st.gates=[];const used=new Set();
 st.ships=jobs.map(([t,h,id])=>{
  // Liegeplatz: kleine Schiffe zwischen den Stegen, große davor
  const free=[...h.cells].filter(k=>!net.wat.get(k)&&(KIND[t].l<=1||!h.bay.includes(k))),far=k=>{const [x,y]=cellOf(k);return [...used].some(u=>{const [a,b]=cellOf(u);return Math.max(Math.abs(a-x),Math.abs(b-y))<2})};
  free.sort((a,b)=>{const [ax,ay]=cellOf(a),[bx,by]=cellOf(b);return Math.hypot(ax-h.home[0],ay-h.home[1])-Math.hypot(bx-h.home[0],by-h.home[1])});
  const berth=free.find(k=>!far(k))||free.find(k=>!used.has(k))||free[0];if(!berth)return null;used.add(berth);
  let T=old.find(o=>o.id===id);const ex=lk?h.exit:null;
  const ok=T&&!!T.ex===!!ex&&(!ex||T.ex.join()===ex.join())&&T.path.every((c,i)=>{const k=key(...c);if(!i)return h.cells.has(k)||T.leg!=='sea';const p=T.path[i-1];return T.out>=0&&(i>=T.out||T.leg==='in'&&i<=2)||step1(net.wat,p[0],p[1],c[0]-p[0],c[1]-p[1])});
  if(!ok){const at=T&&T.leg!=='in'&&!T.gone&&T.path[Math.max(0,Math.min(T.path.length-1,Math.round(T.u)))],here=at&&h.cells.has(key(...at))&&!net.wat.get(key(...at));
   T=Object.assign(here?T:{x:cellOf(berth)[0]+.5,y:cellOf(berth)[1]+.5,ang:Math.random()*4,lat:0,back:0},{path:[here?at:cellOf(berth)],u:0,v:0,hold:here?.5:1+Math.random()*3,leg:here?'sea':'dock',out:-1,wait:0,gone:0,trips:here?T.trips:0});
   if(!ex){T.f=false}}
  T.id=id;T.t=t;T.h=h;T.berth=berth;T.ex=ex;if(!lk)T.f=false;return T}).filter(Boolean);
 if(lk)for(const e of new Set(st.ships.map(T=>T.ex&&T.ex.join()).filter(Boolean))){const [x,y,d]=e.split(',').map(Number);st.gates.push({k:'boje',x:x+.5,y:y+.5,cx:x+.5,cy:y+.5,z:.02,ang:d*PI/2,a0:.3,a1:.3,d:0,label:'nach '+lk.name})}
 const br=st.br||new Map();st.br=new Map();for(const [k,v] of net.wat)if(v)st.br.set(k,br.get(k)||{open:0});
 st.open=st.open||'';
}
const kindOf=(st,T)=>T.f?T.ft:T.t;
// Neuen Weg beginnen. Ist hier kein Platz zum Wenden, fährt ein langes Schiff rückwärts.
function depart(st,T,path,leg){
 T.path=path;T.u=0;T.leg=leg;T.out=-1;T.wait=0;if(path.length<2)return;
 const l=KIND[kindOf(st,T)].l,[x,y]=path[0],w=Math.atan2(path[1][1]-y,path[1][0]-x)+(T.back?PI:0),d=Math.abs(turnTo(T.ang,w));
 if(d>PI/2+.1&&l>1&&!D8.every(([a,b])=>st.net.wat.get(key(x+a,y+b))===0))T.back=T.back?0:1;
}
const turnTo=(a,b)=>{let d=(b-a)%(2*PI);if(d>PI)d-=2*PI;if(d<-PI)d+=2*PI;return d};
const outside=(T)=>{const [x,y,d]=T.ex;return [1,2,3].map(i=>[x+DIR[d][0]*i,y+DIR[d][1]*i])};
function next(st,T,ban){
 const net=st.net,c=key(...T.path[T.path.length-1]),lk=st.lk,K=()=>KIND[kindOf(st,T)];
 if(T.leg==='out'){   // drüben angekommen: jetzt kommt ein Schiff von dort oder das eigene zurück
  T.gone=AWAY*(.7+Math.random()*.6);T.f=!T.f;if(T.f){const F=['b',...(lk.fleet||'')];T.ft=F[Math.floor(Math.random()*F.length)]}
  const p=route(net,key(T.ex[0],T.ex[1]),T.berth);if(!p){T.path=[cellOf(T.berth)];T.u=0;T.leg='dock';T.f=false;return}
  T.path=[...outside(T).slice(0,2).reverse(),...p];T.u=0;T.leg='in';T.out=0;T.back=0;T.snap=1;return}
 if(T.leg==='sea'&&c!==T.berth){const p=route(net,c,T.berth,ban);if(p){depart(st,T,p,'home');return}T.hold=3;return}
 // am Liegeplatz: hinaus zur anderen Stadt oder eine Runde auf dem Wasser
 if(!T.f)T.trips++;
 const away=st.ships.some(o=>o!==T&&(o.f||o.gone||o.leg==='out'));   // immer nur ein Schiff ist gerade auf Reise
 if(T.ex&&!ban&&(T.f||T.trips%2&&!away)){const p=route(net,c,key(T.ex[0],T.ex[1]));if(p){depart(st,T,p.concat(outside(T)),'out');T.out=p.length;return}}
 const all=T.h.far.length&&!ban&&Math.random()<.45?T.h.far:[...T.h.cells].filter(k=>!net.wat.get(k)&&!T.h.bay.includes(k));let to=null,bd=0;const [x,y]=cellOf(c);
 for(let i=0;i<4&&all.length;i++){const k=all[Math.floor(Math.random()*all.length)],[a,b]=cellOf(k),d=Math.min(16,Math.hypot(a-x,b-y));if(d>bd){bd=d;to=k}}
 const p=to&&route(net,c,to,ban);if(p&&p.length>1)depart(st,T,p,'sea');else T.hold=4+K().stop;
}
// Punkt auf dem Weg, in Kurven rund (wie bei den Zügen)
function pose(T,l,u){
 const A=Bahn.at(T.path,u-.35*l),B=Bahn.at(T.path,u+.35*l);return [(A[0]+B[0])/2,(A[1]+B[1])/2,Math.atan2(B[1]-A[1],B[0]-A[0])];
}
function stepShip(st,T,dt){
 const L=T.path.length-1;
 if(T.gone>0){T.gone-=dt;return}
 const kd=KIND[kindOf(st,T)];
 if(T.hold>0){T.hold-=dt;T.v=0;if(T.hold<=0){next(st,T);if(T.gone)return}}
 else if(T.u<L){
  // Brücke voraus: warten, bis sie ganz offen ist
  let lim=Infinity;const a=Math.floor(T.u+kd.l/2+.45);
  for(let i=Math.max(0,Math.ceil(T.u-.01));i<=Math.min(L,a+3);i++){const b=st.br.get(key(...T.path[i]));if(b&&b.open<1){lim=Math.max(T.u,i-.55-kd.l/2);T.stuck=key(...T.path[i]);break}}
  const left=Math.min(L,lim)-T.u,i=Math.min(L-1,Math.floor(T.u)),len=Math.hypot(T.path[i+1][0]-T.path[i][0],T.path[i+1][1]-T.path[i][1])||1;
  const w=pose(T,kd.l,T.u)[2]+(T.back?PI:0),off=T.snap?0:Math.abs(turnTo(T.ang,w)),max=(off>.7?0:kd.v*(1-off*.7))*(T.slow?.3:1);
  T.v=Math.min(max,T.v+.6*dt,Math.sqrt(Math.max(0,1.2*left))+.05);T.u+=Math.min(left,T.v*dt/len);
  if(lim-T.u<.02){T.v=0;T.wait+=dt;if(T.wait>GIVEUP&&T.leg!=='in'){   // Brücke bleibt zu: umkehren
    const c=T.path[Math.max(0,Math.min(L,Math.round(T.u)))];if(!st.net.wat.get(key(...c))){T.path=[c];T.u=0;T.leg=T.leg==='home'?'dock':'sea';next(st,T,T.stuck);T.wait=0}}}else T.wait=0;
  if(T.path.length-1-T.u<.004){T.v=0;if(T.leg==='out')next(st,T);else if(T.leg==='sea')T.hold=kd.stop;else{T.leg='dock';T.hold=4+Math.random()*3}if(T.gone)return}
 }
 // Lage auf dem Wasser: weich nachführen, entgegenkommenden Schiffen nach rechts ausweichen
 const [px,py,w0]=T.path.length>1?pose(T,kd.l,T.u):[T.path[0][0]+.5,T.path[0][1]+.5,T.ang-(T.back?PI:0)],w=w0+(T.back?PI:0);
 let near=0,me=0;T.slow=0;
 for(const o of st.ships){if(o===T){me=1;continue}if(o.gone||T.v<.05)continue;
  const d=Math.hypot(o.x-T.x,o.y-T.y),l=(kd.l+KIND[kindOf(st,o)].l)/2,ah=Math.cos(w0)*(o.x-T.x)+Math.sin(w0)*(o.y-T.y);
  if(d<l+1&&ah>-.6)near=1;if(me===0&&d<l+.7&&ah>0)T.slow=1}   // wer später im Hafen steht, lässt das andere Schiff vor
 const wide=near&&DIR.every(([a,b])=>st.net.wat.get(key(Math.floor(px)+a,Math.floor(py)+b))===0);
 T.lat+=((near?wide?.42:.24:0)-T.lat)*Math.min(1,dt*2.5);
 const tx=px-Math.sin(w0)*T.lat,ty=py+Math.cos(w0)*T.lat,f=T.snap?1:Math.min(1,dt*6),d=turnTo(T.ang,w);
 T.x+=(tx-T.x)*f;T.y+=(ty-T.y)*f;T.ang+=T.snap?d:Math.max(-2*dt,Math.min(2*dt,d));if(dt)T.snap=0;
}
// Das Schiff wird an den Feldgrenzen geteilt, damit Häuser davor und dahinter richtig verdecken
function parts(st,T){
 if(T.gone>0)return [];const N=st.net.N,t=kindOf(st,T),l=KIND[t].l,c=Math.cos(T.ang),s=Math.sin(T.ang),h=l/2,cut=[-h,h],lk=st.lk;
 const e=Math.min(T.x,T.y,N-T.x,N-T.y),alpha=T.leg==='out'&&T.out>=0&&T.u>T.out-3||T.leg==='in'?Math.max(0,Math.min(1,(e-.1)/1.3)):1;if(alpha<=.02)return [];
 for(const [p,v] of [[T.x,c],[T.y,s]])if(Math.abs(v)>1e-3)for(let g=Math.floor(p-h);g<=p+h+1;g++){const a=(g-p)/v;if(a>-h+.04&&a<h-.04)cut.push(a)}
 cut.sort((a,b)=>a-b);const out=[];
 for(let i=0;i<cut.length-1;i++){const a0=cut[i],a1=cut[i+1];if(a1-a0<.03){cut[i+1]=a0;continue}const m=(a0+a1)/2,x=Math.floor(T.x+c*m),y=Math.floor(T.y+s*m),last=out[out.length-1];
  if(last&&!st.net.wat.has(key(x,y))){last.a1=a1;continue}   // Ecke über dem Ufer gehört zum Stück daneben
  out.push({k:'schiff',t,x:x+.5,y:y+.5,cx:T.x,cy:T.y,z:0,ang:T.ang,a0,a1,l,c:lk?(T.f?lk.col:lk.own):KIND[t].c,alpha,go:T.v>.15?(T.back?-1:1):0,d:0})}
 if(lk&&T.f&&e>2.5&&out.length)out[0].label='aus '+lk.name;
 return out;
}
// busy(Feld) = gerade fährt oder läuft jemand auf dieser Brücke. st.shut = für Autos gesperrte, st.hold = für Züge gesperrte Brücken
function step(st,dt,busy){
 const want=new Set();st.shut=new Set();
 for(const T of st.ships||[]){if(dt)stepShip(st,T,dt);if(T.gone>0||T.hold>0&&T.leg==='dock')continue;
  const h=KIND[kindOf(st,T)].l/2;for(let i=Math.max(0,Math.round(T.u-h-.2));i<=Math.min(T.path.length-1,Math.round(T.u+h+1.6));i++){const k=key(...T.path[i]);if(st.br.has(k))want.add(k)}}
 const out=[...(st.gates||[])];st.hold=new Set();
 for(const [k,b] of st.br||[]){
  if(want.has(k)){if(b.open>0||!busy(k))b.open=Math.min(1,b.open+dt/OPEN)}else if(b.open>0)b.open=Math.max(0,b.open-dt/OPEN);
  if(want.has(k)||b.open>0)st.shut.add(k);if(b.open>0){st.hold.add(k);const [x,y]=cellOf(k),along=st.net.wat.get(k)===1?PI/2:0;   // Klappen liegen quer zur Fahrt
   for(const w of [along,along+PI])out.push({k:'klapp',x:x+.5,y:y+.5,cx:x+.5,cy:y+.5,z:0,ang:w,a0:.45,a1:.45,open:b.open,d:0})}}
 st.open=[...st.hold].join(' ');
 for(const T of st.ships||[])out.push(...parts(st,T));
 return out;
}

// ---------- Zeichnen ----------
// Vieleck [[a, b, h]…] auf den Bereich a0..a1 zuschneiden
function clip(p,a0,a1){
 for(const [lim,g] of [[a0,1],[a1,-1]]){const o=[];p.forEach((q,i)=>{const r=p[(i+1)%p.length],qi=(q[0]-lim)*g>=-1e-9,ri=(r[0]-lim)*g>=-1e-9;if(qi)o.push(q);
  if(qi!==ri){const t=(lim-q[0])/(r[0]-q[0]);o.push(q.map((v,j)=>v+(r[j]-v)*t))}});p=o;if(p.length<3)return []}
 return p;
}
const rect=(a0,a1,w)=>[[a0,-w],[a1,-w],[a1,w],[a0,w]];
function ship(ctx,P,m,cx,cy,ang,night,s){
 const {X,N,side,poly}=Bahn.kit(ctx,P,cx,cy,m.z,ang,night,s),{a0,a1,l}=m,h=l/2,C=m.c,W='#fafafa',lit=night>.05,GL=lit?'#ffd866':'#4f7fb0';
 ctx.save();ctx.globalAlpha=m.alpha;
 const flat=(pts,c,k,e)=>{const q=clip(pts,a0,a1);if(q.length>2)poly(q.map(p=>X(p[0],p[1],p[2])),c,k||0,e)};
 // Körper mit Grundriss pts (gegen den Uhrzeigersinn) von h0 bis h1
 const pr=(pts,h0,h1,c,top)=>{const q=clip(pts,a0,a1);if(q.length<3)return;
  q.forEach((p,i)=>{const r=q[(i+1)%q.length],dx=r[0]-p[0],dy=r[1]-p[1],d=Math.hypot(dx,dy);if(d<1e-6)return;
   if(Math.abs(dx)<1e-9&&(Math.abs(p[0]-a0)<1e-9&&a0>-h+1e-6&&dy<0||Math.abs(p[0]-a1)<1e-9&&a1<h-1e-6&&dy>0)&&!pts.some((u,j)=>{const v=pts[(j+1)%pts.length];return Math.abs(u[0]-p[0])<1e-9&&Math.abs(v[0]-p[0])<1e-9}))return;   // Schnittfläche
   const n=N(dy/d,-dx/d);if(n[1]>.001)poly([X(p[0],p[1],h1),X(r[0],r[1],h1),X(r[0],r[1],h0),X(p[0],p[1],h0)],c,side(n),1)});
  poly(q.map(p=>X(p[0],p[1],h1)),top||c,0,1)};
 // Fensterreihe an beiden Längsseiten
 const wins=(u,v,n,w,h0,h1,c)=>{for(const b of [1,-1]){const q=N(0,b);if(q[1]<=.001)continue;const g=(v-u)/n;for(let i=0;i<n;i++)flat([[u+g*(i+.18),b*w,h1],[u+g*(i+.82),b*w,h1],[u+g*(i+.82),b*w,h0],[u+g*(i+.18),b*w,h0]],c||GL,lit?0:side(q))}};
 const pole=(a,h0,h1,c,w)=>{if(a<a0||a>=a1)return;const p=X(a,0,h0),q=X(a,0,h1);ctx.strokeStyle=c;ctx.lineWidth=Math.max(.8,(w||1.6)*s);ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0],q[1]);ctx.stroke()};
 // Aufbauten auf gleicher Höhe von hinten nach vorne
 const lay=(...L)=>L.sort((p,q)=>N(p[0],0)[1]*Math.sign(p[0]||1)*Math.abs(p[0])-N(q[0],0)[1]*Math.sign(q[0]||1)*Math.abs(q[0])).forEach(p=>p[1]());
 const bow=(w,f,k)=>[[-h*(k||1),-w*.86],[h*f,-w],[h,0],[h*f,w],[-h*(k||1),w*.86]];
 // Bugwelle und Spur
 if(m.go){const g=m.go,e=g>0?a0<=-h+1e-6:a1>=h-1e-6,f=g>0?a1>=h-1e-6:a0<=-h+1e-6,line=(p,q,al)=>{const u=X(...p),v=X(...q);ctx.strokeStyle=`rgba(255,255,255,${al*(1-.5*night)})`;ctx.lineWidth=Math.max(.8,1.8*s);ctx.beginPath();ctx.moveTo(u[0],u[1]);ctx.lineTo(v[0],v[1]);ctx.stroke()};
  for(const b of [-1,1]){if(e){line([-g*h*.95,b*.07,.01],[-g*(h+.3),b*.16,.01],.6);line([-g*(h+.05),b*.02,.01],[-g*(h+.22),b*.05,.01],.45)}if(f)line([g*(h+.03),0,.01],[g*h*.55,b*.27,.01],.7)}}
 if(m.t==='b'){
  pr(bow(.13,.35),0,.12,C);pr(bow(.135,.35),.12,.15,W,'#d9b98a');
  lay([-.16,()=>{pr(rect(-.27,-.04,.085),.15,.35,W);wins(-.27,-.04,2,.086,.23,.31);pr(rect(-.29,-.01,.1),.35,.385,C)}],[.12,()=>{pole(.1,.15,.68,'#6d4c41',2);flat([[.1,0,.64],[.1,0,.5],[-.1,0,.57]],'#fdd835',0)}],[.2,()=>pr(rect(.15,.24,.05),.15,.2,'#fb8c00')]);
 }else if(m.t==='s'){
  pr(bow(.11,.2),0,.12,W);wins(-h*.8,h*.2,1,.106,.05,.08,C);pr(rect(-.2,.08,.055),.12,.17,'#d9b98a');
  pole(.06,.12,1.22,'#8d6e63',2);
  const S=[()=>flat([[.05,0,1.18],[.05,0,.26],[-.4,.12,.26]],W,-.03,1),()=>flat([[.4,0,.16],[.07,.05,.28],[.07,0,1.05]],C,0,1)];if(N(1,0)[1]<0)S.reverse();S.forEach(f=>f());
 }else if(m.t==='f'){
  const w=.2,o=[[-h,-w*.5],[-h*.78,-w],[h*.78,-w],[h,-w*.5],[h,w*.5],[h*.78,w],[-h*.78,w],[-h,w*.5]];pr(o,0,.1,C);pr(o,.1,.17,W,'#90a4ae');
  const car=(a,b,c)=>[a,()=>{pr([[a-.07,b-.045],[a+.07,b-.045],[a+.07,b+.045],[a-.07,b+.045]],.17,.24,c)}];
  lay(car(-.48,.07,'#e53935'),car(-.47,-.08,'#fdd835'),car(.48,-.07,'#43a047'),car(.47,.08,'#fb8c00'),[0,()=>{pr(rect(-.36,.36,.17),.17,.36,W);wins(-.34,.34,6,.171,.24,.32);pr(rect(-.38,.38,.18),.36,.385,C,'#eceff1');
   lay([-.22,()=>pr(rect(-.27,-.17,.06),.385,.55,C)],[.05,()=>{pr(rect(-.06,.16,.12),.385,.5,W);wins(-.06,.16,2,.121,.42,.48);pr(rect(-.08,.18,.13),.5,.525,C)}])}]);
 }else{
  pr(bow(.23,.45),0,.09,C);pr(bow(.235,.45),.09,.22,W,'#d9b98a');wins(-h*.85,h*.42,10,.234,.13,.18);
  pr(rect(-h*.86,h*.42,.2),.22,.36,W);wins(-h*.84,h*.4,9,.201,.26,.32);
  pr(rect(-h*.78,h*.32,.18),.36,.49,W);wins(-h*.76,h*.3,8,.181,.4,.455);
  pr(rect(-h*.68,h*.22,.15),.49,.61,W,'#cfd8dc');wins(-h*.66,h*.2,7,.151,.525,.58);
  lay([-.36,()=>{pr(rect(-.45,-.28,.07),.61,.82,C);pr(rect(-.45,-.28,.072),.82,.86,'#263238')}],[-.08,()=>pr(rect(-.17,.0,.09),.61,.625,W,'#26c6da')],[.12,()=>{pr(rect(.06,.18,.13),.61,.7,W);wins(.06,.18,1,.131,.63,.68);pole(.12,.7,.92,'#607d8b')}]);
 }
 if(lit&&a1>=h-1e-6){Bahn.glow(ctx,X(h*.9,0,.16),13*s,'255,240,170',night*.8*m.alpha)}
 ctx.restore();
}
// Zwei Bojen an der Ausfahrt zur anderen Stadt
function buoy(ctx,P,m,cx,cy,ang,night,s){
 const {X}=Bahn.kit(ctx,P,cx,cy,m.z,ang,night,s);
 for(const [b,c,g] of [[-.38,'#e53935','255,80,70'],[.38,'#43a047','90,255,120']].sort((a,b)=>X(.3,a[0],0)[1]-X(.3,b[0],0)[1])){const p=X(.3,b,0),u=s*4.5;
  ctx.fillStyle='rgba(255,255,255,.5)';ctx.beginPath();ctx.ellipse(p[0],p[1],u*1.5,u*.75,0,0,7);ctx.fill();ctx.fillStyle=Bahn.col(c,0,night);ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=Math.max(.6,s*.8);
  ctx.beginPath();ctx.moveTo(p[0]-u,p[1]);ctx.lineTo(p[0]-u*.35,p[1]-u*3);ctx.lineTo(p[0]+u*.35,p[1]-u*3);ctx.lineTo(p[0]+u,p[1]);ctx.closePath();ctx.fill();ctx.stroke();
  if(night>.05)Bahn.glow(ctx,[p[0],p[1]-u*3],10*s,g,night)}
}
// Eine Hälfte der Klappbrücke, Gelenk am Rand des Felds
function flap(ctx,P,m,cx,cy,ang,night,s){
 const {X,poly}=Bahn.kit(ctx,P,cx,cy,m.z,ang,night,s),w=m.open*m.open*(3-2*m.open)*1.25,c=Math.cos(w)*.5,n=Math.sin(w)*.5,F=(u,b)=>X(.5-c*u,b,.1+n*u);
 const q=[F(0,-.48),F(1,-.48),F(1,.48),F(0,.48)];let A=0;q.forEach((p,i)=>{const r=q[(i+1)%4];A+=p[0]*r[1]-r[0]*p[1]});
 poly(q,A>0?'#8d99a3':'#4a4f55',0,1);
 for(let i=0;i<4;i++){const b=-.48+i*.24;poly([F(.82,b),F(1,b),F(1,b+.24),F(.82,b+.24)],i%2?'#fafafa':'#e53935',0)}
}
window.Schiff={SHIPS,plan,step,ship,buoy,flap,ready,sails};
})();
