// Zoo für die Stadt: Gehege mit Wassergraben statt Gittern, sechs Tiere zum Kaufen, kurze Steckbriefe.
// bauwelt.js holt sich hier Bauteile (BL, SP), das Gebäude (GEB), die Zeichnung und die Bewegung der Tiere.
// Welche Tiere da sind, steht beim Gebäude: B.gp[Gruppe].tz = Kürzel der Tiere, z. B. "egp". Der Preis der Tiere
// steckt in B.gp[Gruppe].p, deshalb zählen sie beim Verkaufen des Zoos mit.
(function(){
// ---------- Bauteile ----------
// Boden: s Savanne, l Löwen, e Eis, w Becken. Form: m Mitte, k ein Rand (Richtung q), c Ecke (Ränder q und q+1)
const BODEN={s:'#e2c377',l:'#a9c56a',e:'#eaf4fa',w:'#58b7ea'},BL=[];
for(const g in BODEN)for(const f of 'mkc')BL.push(['zoo'+g+f,'Gehege',{c:BODEN[g],p:'zoo',zg:g,zf:f,hh:.1,g:'x',dir:1}]);
const SP=[['zootor','Zoo-Tor','x'],['zoobaum','Schirmakazie','x'],['zoofels','Felsen','x'],['zooeis','Eisberg','x']];
const GEB=['zoo','Zoo',0,150,'🦁',10,4,t=>{
 // Gehege x0..x1, y 0..2; Richtungen: 0 +x, 1 +y, 2 -x, 3 -y
 const pen=(x0,x1,g,g2)=>{for(let x=x0;x<=x1;x++)for(let y=0;y<3;y++){const L=x===x0,R=x===x1,b=y===2?g2:g;
  t.S(x,y,0,'zoo'+b+(y===1?(L?'k:2':R?'k:0':'m:0'):y===0?(L?'c:2':R?'c:3':'k:3'):L?'c:1':R?'c:0':'k:1'))}};
 pen(0,3,'s','s');pen(4,6,'l','l');pen(7,9,'e','w');
 t.S(0,0,1,'zoobaum');t.S(4,0,1,'zoofels');t.S(9,0,1,'zooeis');
 t.box(0,3,0,9,3,0,'gehweg');t.S(4,3,1,'zootor');
}];

// ---------- Tiere ----------
// [Kürzel, Name, Preis, Gehege, r = Platz (Radius in Feldern), Tempo, Anzahl, Steckbrief, Wusstest du …]
const TIERE=[
 ['p','Pinguine',30,'e',.2,.32,3,[['🌍','leben am Südpol, in der Antarktis (Kaiserpinguine)'],['🐟','fressen Fische, Krebstiere und Tintenfische'],['📏','über 1 m lang, 25 bis 45 kg schwer']],
  ['Pinguine sind Vögel. Sie können nicht fliegen, aber super schwimmen.','Kaiserpinguine können über 500 m tief tauchen.','Bei den Kaiserpinguinen brütet der Vater das Ei aus. Er hält es über 2 Monate lang auf seinen Füßen warm.']],
 ['r','Seehund',45,'e',.34,.3,1,[['🌍','lebt an den Küsten der Nordsee und Ostsee'],['🐟','frisst 3 bis 5 kg Fisch am Tag'],['📏','wird bis zu 100 kg schwer']],
  ['Der Seehund ist ein Säugetier. Er atmet Luft und muss zum Atmen auftauchen.','Mit seinen Barthaaren spürt er seine Beute im Wasser.','Er schwimmt bis zu 35 km/h schnell.']],
 ['z','Zebra',45,'s',.42,.5,1,[['🌍','lebt in Afrika'],['🌿','ist ein Pflanzenfresser und frisst vor allem Gras'],['📏','ein neugeborenes Fohlen wiegt schon etwa 30 kg']],
  ['Kein Zebra hat genau die gleichen Streifen wie ein anderes.','Zebras rennen auf kurzen Strecken bis zu 80 km/h schnell.','Die Streifen helfen wohl gegen Stechfliegen: Die können darauf schlecht landen.']],
 ['l','Löwe',60,'l',.42,.36,1,[['🌍','lebt vor allem in den Savannen Afrikas'],['🥩','ist ein Fleischfresser und jagt zum Beispiel Zebras und Antilopen'],['📏','wiegt 120 bis 240 kg']],
  ['Löwen leben in einer Gruppe. Sie heißt Rudel.','Sein Gebrüll ist bis zu 8 km weit zu hören.','Löwen schlafen und ruhen bis zu 20 Stunden am Tag.']],
 ['g','Giraffe',75,'s',.42,.42,1,[['🌍','lebt in den Savannen Afrikas'],['🌿','frisst Blätter, am liebsten von Akazien'],['📏','wird bis zu 5,50 m hoch, so hoch wie ein Haus mit zwei Stockwerken']],
  ['Ihr Hals ist sehr lang. Trotzdem hat er nur 7 Halswirbel, genau wie deiner!','Ihre Zunge ist etwa 50 cm lang und dunkelblau.','Die Giraffe ist das höchste Tier der Welt.']],
 ['e','Elefant',90,'s',.55,.32,1,[['🌍','lebt in Afrika (es gibt auch Elefanten in Asien)'],['🌿','frisst Gras, Blätter, Wurzeln und Rinde'],['📏','wird fast 4 m hoch und mehrere Tonnen schwer']],
  ['Im Rüssel ist kein einziger Knochen, nur Muskeln.','Der Afrikanische Elefant ist das größte Tier, das an Land lebt.','Mit dem Rüssel riecht, greift und trinkt der Elefant.']]
].map(([id,name,p,g,r,v,n,info,wow])=>({id,name,p,g,r,v,n,info,wow}));
const TD={};for(const T of TIERE)TD[T.id]=T;
const ok=s=>TIERE.filter(T=>typeof s==='string'&&s.includes(T.id)).map(T=>T.id).join('');   // nur bekannte Tiere, jedes einmal
const sum=s=>[...ok(s)].reduce((a,i)=>a+TD[i].p,0);

// Zwei Geräte haben dieselbe Stadt geändert (siehe cityMerge): gekaufte Tiere bleiben erhalten.
// Dasselbe Tier auf beiden Geräten gekauft oder den Zoo inzwischen abgerissen: Münzen zurück. Gibt [Stadt, Münzen] zurück.
function merge(ob,lb,cb,B){
 let back=0,gp=null;const G=(X,g)=>((X&&X.gp)||{})[g];
 for(const g of new Set([...Object.keys(lb.gp||{}),...Object.keys(cb.gp||{})])){
  const L=G(lb,g),C=G(cb,g),F=G(B,g);if((L||C).t!=='zoo')continue;
  const o=ok((G(ob,g)||{}).tz),neu=X=>[...ok(X&&X.tz)].filter(i=>!o.includes(i)),ln=neu(L),cn=neu(C);
  if(!F){back+=sum([...ln,...cn].join(''));continue}
  back+=sum(ln.filter(i=>cn.includes(i)).join(''));
  const all=ok(((L||{}).tz||'')+((C||{}).tz||''));if(all!==ok(F.tz)){gp=gp||Object.assign({},B.gp);gp[g]=Object.assign({},F,{tz:all,p:(F.p||0)-sum(F.tz)+sum(all)})}
 }
 return [gp?Object.assign({},B,{gp}):B,back];
}

// ---------- Boden zeichnen ----------
// Oberseite eines Gehegefelds: außen eine Steinkante, dann der Wassergraben. d.q = Richtung in der Ansicht
function top(quad,d,rnd,seed,lod){
 const q=d.q||0,E=[0,0,0,0],g=d.zg;if(d.zf!=='m')E[q]=1;if(d.zf==='c')E[(q+1)%4]=1;
 const rim=(a,b,c)=>{if(E[0])quad(1-b,E[3]?a:0,1-a,E[1]?1-a:1,c);if(E[2])quad(a,E[3]?a:0,b,E[1]?1-a:1,c);if(E[1])quad(E[2]?a:0,1-b,E[0]?1-a:1,1-a,c);if(E[3])quad(E[2]?a:0,a,E[0]?1-a:1,b,c)};
 if(!lod){const X=(i,m)=>.24+rnd(seed*3+i*m)*.5;
  if(g==='s'||g==='l')for(let i=0;i<3;i++){const u=X(i,7),v=X(i,13),c=g==='s'?(i%2?'#cda857':'#a9b457'):(i%2?'#8fae50':'#c3d987');quad(u,v,u+.1,v+.05,c)}
  else if(g==='e'){const u=X(1,7),v=X(1,13);quad(u,v,u+.2,v+.04,'#cfe6f3')}
  else for(let i=0;i<2;i++){const u=X(i,7),v=X(i,13);quad(u,v,u+.22,v+.035,'#a5dcf8')}}
 rim(.07,.2,'#58b7ea');if(!lod&&g!=='w')rim(.2,.225,'rgba(0,0,0,.18)');rim(0,.07,'#c2b8a6');
}

// ---------- Bewegung ----------
const mod=a=>{while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;return a};
// Gehege aller Zoos einer Stadt. Ist ein Zoo gerade Baustelle, sind die Tiere im Stall.
function plan(st,B,site){
 const old=st.all||[],Z={};st.all=[];
 for(const k in B.grp||{}){const g=B.grp[k],m=(B.gp||{})[g];if(!m||m.t!=='zoo')continue;const o=Z[g]=Z[g]||{ok:true,tz:ok(m.tz),R:{},no:[]};if(site.cells.has(k))o.ok=false;
  const id=(B.b[k]||'').split(':')[0],[x,y,z]=k.split(',').map(Number);if(z){if(id!=='zootor')o.no.push([x+.5,y+.5]);continue}
  if(id.slice(0,3)!=='zoo')continue;const add=n=>{const r=o.R[n]=o.R[n]||[99,99,0,0];r[0]=Math.min(r[0],x);r[1]=Math.min(r[1],y);r[2]=Math.max(r[2],x+1);r[3]=Math.max(r[3],y+1)};
  add(id[3]==='w'?'e':id[3]);if(id[3]==='w')add('w')}
 for(const g in Z){const o=Z[g];if(!o.ok)continue;
  for(const i of o.tz){const T=TD[i],R=o.R[T.g];if(!R)continue;
   for(let j=0;j<T.n;j++){const id=g+i+j,A=old.find(a=>a.id===id)||{k:'tier',id,g,a:i,z:.1,d:0,ang:Math.random()*6.3,ph:Math.random()*9,wait:Math.random()*3,go:0,sink:0,t:0};
    A.R=R;A.W=o.R.w;A.no=o.no.filter(c=>c[0]>R[0]&&c[0]<R[2]&&c[1]>R[1]&&c[1]<R[3]);if(A.x===undefined){const c=spot(A);A.x=A.tx=c[0];A.y=A.ty=c[1]}hold(A);wet(A,9);st.all.push(A)}}}
 for(const A of st.all)push(A,st.all);
}
const NO=.55;   // Radius von Baum, Felsen und Eisberg
function spot(A){const T=TD[A.a],m=.12+T.r;for(let i=0;;i++){const x=A.R[0]+m+Math.random()*(A.R[2]-A.R[0]-2*m),y=A.R[1]+m+Math.random()*(A.R[3]-A.R[1]-2*m);if(i>20||A.no.every(c=>Math.hypot(c[0]-x,c[1]-y)>NO+T.r))return [x,y]}}
function hold(A){const m=.12+TD[A.a].r;A.x=Math.max(A.R[0]+m,Math.min(A.R[2]-m,A.x));A.y=Math.max(A.R[1]+m,Math.min(A.R[3]-m,A.y))}
// Abstand zu Bäumen und anderen Tieren halten
function push(A,all){
 const r=TD[A.a].r,off=(x,y,d,f)=>{let dx=A.x-x,dy=A.y-y,e=Math.hypot(dx,dy);if(e>=d)return;if(e<.01){dx=1;dy=0;e=1}A.x+=dx/e*(d-e)*f;A.y+=dy/e*(d-e)*f};
 for(const c of A.no)off(c[0],c[1],NO+r,1);
 for(const O of all)if(O!==A&&O.R===A.R)off(O.x,O.y,(r+TD[O.a].r)*.95,.5);
 hold(A);
}
function wet(A,dt){const W=A.W,on=W&&A.x>W[0]&&A.x<W[2]&&A.y>W[1]&&A.y<W[3]?1:0;A.sink+=Math.max(-dt*3,Math.min(dt*3,on-A.sink))}
// Bewegt alle Tiere um dt Sekunden weiter. neu = an der Stadt hat sich etwas geändert
function step(sm,B,site,dt,neu){
 const st=sm.zoo=sm.zoo||{};if(neu||!st.all)plan(st,B,site);if(!dt)return st.all;
 for(const A of st.all){const T=TD[A.a];A.t+=dt;
  if(A.wait>0){A.wait-=dt;A.go=Math.max(0,A.go-dt*3);if(A.wait<=0){[A.tx,A.ty]=spot(A);A.max=9}}
  else{const dx=A.tx-A.x,dy=A.ty-A.y,w=mod(Math.atan2(dy,dx)-A.ang),v=T.v*(1+A.sink*.5);A.max-=dt;
   if(Math.hypot(dx,dy)<.12||A.max<0)A.wait=2+Math.random()*(A.a==='l'?9:5);
   else{A.ang=mod(A.ang+Math.max(-2*dt,Math.min(2*dt,w)));const f=Math.max(0,Math.cos(w))*v*dt;A.x+=Math.cos(A.ang)*f;A.y+=Math.sin(A.ang)*f;A.go=Math.min(1,A.go+dt*3);A.ph+=dt*(v/T.r)*2.4}}
  push(A,st.all);wet(A,dt)}
 return st.all;
}

// ---------- Tiere zeichnen ----------
const CM=new Map();
// c Farbe, k heller (+) oder dunkler (−), q Nacht 0..1
function col(c,k,q){
 k=Math.round(k*50)/50;q=Math.round(q*10)/10;const id=c+k+'|'+q;let v=CM.get(id);if(v)return v;
 const n=parseInt(c.slice(1),16),m=(x,t)=>{x=k<0?x*(1+k):x+(255-x)*k;return Math.round(x+(t-x)*.6*q)};
 v=`rgb(${m(n>>16,10)},${m((n>>8)&255,16)},${m(n&255,52)})`;if(CM.size>1500)CM.clear();CM.set(id,v);return v;
}
// Jedes Tier besteht aus runden Teilen: K(a,b,h,r, a2,b2,h2, Farbe) ist eine Wurst von Punkt 1 nach Punkt 2,
// a vorwärts, b zur Seite, h nach oben. Q(...) ist ein Muster ohne eigenen Umriss.
// w = Schritt (−1..1), e = frisst oder ruht (0..1), t = Zeit, n = schwimmt (0..1)
const BLK='#1d1d22',WH='#ffffff';
const MODEL={
 e(K,Q,w,e,t){const c='#9aa3ad',c2='#808a95',s=Math.sin(t*1.6)*.05,D=-.16*e;
  for(const [a,b,g] of [[.2,.13,1],[-.22,.13,-1],[.2,-.13,-1],[-.22,-.13,1]]){K(a,b,.36,.095,a+w*g*.07,b,.09,c2);Q(a+w*g*.07+.06,b,.05,.03,a+w*g*.07+.06,b,.05,'#e8e2d6')}
  K(-.2,0,.55,.25,.14,0,.57,c,.25);K(-.44,0,.55,.02,-.5,s,.3,c2);
  K(.42,0,.72,.19,.42,0,.72,c);for(const b of [1,-1]){K(.32,b*.24,.7,.13,.3,b*.29,.6,c2);Q(.35,b*.26,.68,.08,.33,b*.3,.61,'#d9a9a4');K(.58,b*.09,.58,.025,.7,b*.1,.52,'#fffbe8');Q(.57,b*.13,.78,.026,.57,b*.13,.78,BLK)}
  K(.58,0,.66,.085,.7,s*.5,.4,c);K(.7,s*.5,.4,.065,.73+D*.2,s,.2,c);K(.73+D*.2,s,.2,.05,.8,s*1.6,.12+.1*(1-e),c)},
 g(K,Q,w,e,t){const c='#f0c36a',f='#a8662b',n=-.62*e,s=Math.sin(t*1.1)*.02;
  for(const [a,b,g] of [[.17,.08,1],[-.18,.08,-1],[.17,-.08,-1],[-.18,-.08,1]]){K(a,b,.7,.05,a+w*g*.1,b,.08,c);Q(a+w*g*.1,b,.05,.045,a+w*g*.1,b,.05,'#6b4a2e')}
  K(-.16,0,.8,.155,.14,0,.86,c);K(-.3,0,.84,.018,-.36,s*2,.55,f);
  const hx=.5+.12*e,hh=1.5+n;K(.2,0,.94,.1,hx-.08,s,hh-.05,c,.07);K(hx-.04,s,hh,.085,hx+.14,s,hh-.07,c,.055);Q(hx+.17,s,hh-.08,.045,hx+.17,s,hh-.08,'#8a5a34');
  for(const b of [1,-1]){K(hx-.08,s+b*.04,hh+.06,.017,hx-.1,s+b*.045,hh+.17,'#6b4a2e');K(hx-.08,s+b*.1,hh+.03,.025,hx-.1,s+b*.15,hh+.05,c);Q(hx+.03,s+b*.075,hh+.02,.022,hx+.03,s+b*.075,hh+.02,BLK);
   for(const [a,h,r] of [[-.2,.86,.045],[-.08,.78,.05],[.04,.88,.045],[.15,.8,.045],[-.24,.72,.035],[.1,.95,.035]])Q(a,b*.13,h,r,a+.02,b*.13,h,f);
   for(let i=1;i<5;i++){const u=i/5;Q(.2+(hx-.28)*u,b*(.09-.03*u)+s*u,.94+(hh-.99)*u,.036-.012*u,.2+(hx-.28)*u,b*(.09-.03*u)+s*u,.96+(hh-.99)*u,f)}}},
 z(K,Q,w,e,t){const c='#fbfbf7',s=Math.sin(t*2.3)*.04,n=-.42*e;
  for(const [a,b,g] of [[.18,.08,1],[-.2,.08,-1],[.18,-.08,-1],[-.2,-.08,1]]){const x=a+w*g*.09;K(a,b,.34,.055,x,b,.07,c);Q(x,b,.045,.045,x,b,.045,BLK);for(const h of [.14,.22])Q(a+(x-a)*(.34-h)/.27,b+(b>0?.035:-.035),h,.018,a+(x-a)*(.34-h)/.27+.03,b+(b>0?.035:-.035),h,BLK)}
  K(-.18,0,.48,.16,.16,0,.48,c);K(-.33,0,.5,.02,-.4,s,.28,BLK);
  const hx=.42+.06*e,hh=.8+n;K(.2,0,.55,.11,hx-.06,0,hh,c,.08);K(hx-.03,0,hh,.085,hx+.14,0,hh-.1,c,.06);Q(hx+.18,0,hh-.12,.05,hx+.18,0,hh-.12,'#3a3a40');
  K(.16,0,.68,.03,hx-.11,0,hh+.09,BLK);
  for(const b of [1,-1]){K(hx-.07,b*.05,hh+.07,.025,hx-.08,b*.06,hh+.14,c);Q(hx+.04,b*.075,hh+.01,.02,hx+.04,b*.075,hh+.01,BLK);
   for(let i=0;i<5;i++){const a=-.24+i*.105;Q(a,b*.1,.6,.017,a-.01,b*.155,.48,BLK);Q(a-.01,b*.155,.48,.015,a+.01,b*.12,.38,BLK)}
   for(let i=1;i<4;i++){const u=i/4,x=.2+(hx-.26)*u,h=.55+(hh-.55)*u;Q(x-.03,b*.075,h+.05,.014,x+.03,b*.085,h-.04,BLK)}}},
 l(K,Q,w,e,t){const c='#e5ac4d',m='#8f4f1f',s=Math.sin(t*1.7)*.07,D=-.17*e;   // e: legt sich hin
  for(const [a,b,g] of [[.18,.1,1],[-.2,.1,-1],[.18,-.1,-1],[-.2,-.1,1]])K(a,b,.28+D*.9,.06,a+w*g*.09+.14*e,b*(1+.25*e),.06,c);
  K(-.18,0,.38+D,.14,.14,0,.4+D,c);K(-.31,0,.42+D,.022,-.46,s,.34+D*1.2,c);K(-.46,s,.34+D*1.2,.045,-.49,s,.35+D*1.2,m);
  const h=.54+D*.75;K(.24,0,h,.2,.28,0,h,m);K(.38,0,h+.01,.13,.38,0,h+.01,c);K(.48,0,h-.045,.065,.5,0,h-.045,'#f6dcaa');Q(.55,0,h-.02,.028,.55,0,h-.02,'#5a2e1c');
  for(const b of [1,-1]){K(.33,b*.13,h+.15,.045,.33,b*.13,h+.15,c);Q(.485,b*.06,h+.045,.02,.485,b*.06,h+.045,BLK)}},
 p(K,Q,w,e,t,n){const c='#2b3140';
  if(n>.5){K(-.12,0,.1,.09,.1,0,.12,c);K(.2,0,.17,.075,.2,0,.17,c);K(.27,0,.165,.018,.33,0,.155,'#f59a23');for(const b of [1,-1]){K(.02,b*.1,.12,.03,-.1,b*(.2+w*.03),.1,c);Q(.25,b*.045,.2,.014,.25,b*.045,.2,WH)}return}
  const y=w*.035;for(const b of [1,-1])K(.02,b*.05,.03,.032,.08+w*b*.04,b*.055,.025,'#f59a23');
  K(0,y*.4,.17,.115,0,y,.32,c,.09);K(.045,y*.4,.16,.09,.04,y,.29,WH,.07);K(0,y*1.3,.45,.082,0,y*1.3,.45,c);K(.075,y*1.3,.44,.022,.14,y*1.3,.425,'#f59a23',.01);
  for(const b of [1,-1]){K(-.01,b*.11+y,.3,.03,-.03,b*(.15+.03*Math.abs(w))+y*.5,.15,c);Q(.04,b*.06+y*1.3,.43,.028,.03,b*.065+y*1.3,.4,'#ffd54f');Q(.055,b*.045+y*1.3,.48,.014,.055,b*.045+y*1.3,.48,WH)}},
 r(K,Q,w,e,t,n){const c='#8d99a6',c2='#6f7b88',s=Math.sin(t*(2+n*3))*.05*(n?1:.5),u=.1*(1-n)*(1-e)+Math.abs(w)*.03;
  K(-.3,s,.09,.07,.1,0,.17,c,.15);K(-.34,s,.08,.035,-.45,s*1.8+.06,.08,c2);K(-.34,s,.08,.035,-.45,s*1.8-.06,.08,c2);
  K(.12,0,.2,.14,.27,0,.25+u,c,.11);K(.29,0,.27+u,.115,.29,0,.27+u,c);K(.38,0,.24+u,.055,.39,0,.24+u,'#c3ccd4');Q(.44,0,.265+u,.022,.44,0,.265+u,BLK);
  for(const b of [1,-1]){K(.12,b*.13,.12,.035,.08+w*.06,b*.24,.05,c2);Q(.37,b*.065,.315+u,.022,.37,b*.065,.315+u,BLK);for(const [a,h] of [[-.05,.22],[.05,.25],[-.14,.17]])Q(a,b*.09,h,.018,a+.02,b*.09,h,c2)}}
};
const SIZE={e:1,g:1,z:1,l:1.05,p:1.05,r:1.1};
// P projiziert, ang = Blickrichtung in der Ansicht, u = halbe Feldbreite im Bild, q = Nacht
function draw(ctx,P,m,cx,cy,ang,q,u){
 const F=SIZE[m.a],c=Math.cos(ang)*F,n=Math.sin(ang)*F,z=m.z-m.sink*.1,o=P(cx,cy,0),vh=o[1]-P(cx,cy,1)[1],gy=u/2,R=u*1.18*F;
 const X=(a,b,h)=>{const x=cx+a*c-b*n,y=cy+a*n+b*c,g=P(x,y,0);return [g[0],g[1]-(z+h*F)*vh,(g[1]-o[1])/gy*.61+h*F*.5]};   // [x, y, Nähe zum Betrachter]
 const L=[],add=o=>(a,b,h,r,a2,b2,h2,color,r2)=>{const p=X(a,b,h),k=X(a2,b2,h2);L.push({p,k,r:r*R,r2:(r2===undefined?r:r2)*R,color,d:(p[2]+k[2])/2+(o?0:r*.75),o})};
 // Schatten; im Becken stattdessen eine helle Welle rund um das Tier
 const lw=Math.max(.7,u/26);
 if(m.sink>.3){const [x,y]=P(cx,cy,m.z),r=TD[m.a].r*u*1.6;ctx.save();ctx.globalAlpha=.8*m.sink;ctx.beginPath();ctx.ellipse(x,y,r,r*.5,0,0,7);ctx.fillStyle=col('#8fd3f7',0,q);ctx.fill();ctx.strokeStyle=col('#e3f5ff',0,q);ctx.lineWidth=lw;ctx.stroke();ctx.restore()}
 if(m.sink<.5){ctx.beginPath();const w=TD[m.a].r*.95;for(let i=0;i<14;i++){const v=i*Math.PI/7,p=P(cx+w*Math.cos(v),cy+w*Math.sin(v),m.z);i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1])}ctx.fillStyle='rgba(0,0,0,.16)';ctx.fill()}
 const eat=m.a==='r'||m.a==='p'?0:Math.max(0,1-m.go)*(m.wait>0?Math.min(1,Math.max(0,Math.sin(m.t*.5+m.ph)*3)):0);
 m.eat=m.eat===undefined?eat:m.eat+(eat-m.eat)*.08;
 MODEL[m.a](add(1),add(0),Math.sin(m.ph)*m.go,m.eat,m.t+m.ph,m.sink);
 L.sort((a,b)=>a.d-b.d);
 const shape=(s,e,color,dy,f)=>{const [x,y]=s.p,[X2,Y2]=s.k,r=s.r*f+e,r2=s.r2*f+e,w=Math.atan2(Y2-y,X2-x),D=Math.hypot(X2-x,Y2-y),g=D>Math.abs(r-r2)?Math.acos((r-r2)/D):null;
  ctx.beginPath();
  if(g===null)ctx.arc(r>r2?x:X2,(r>r2?y:Y2)-dy,Math.max(r,r2),0,7);
  else{ctx.arc(x,y-dy,r,w+g,w-g+2*Math.PI);ctx.arc(X2,Y2-dy,r2,w-g,w+g)}
  ctx.closePath();ctx.fillStyle=color;ctx.fill()};
 for(const s of L)if(s.o)shape(s,lw,col('#33291f',0,q),0,1);
 for(const s of L){shape(s,0,col(s.color,s.o?-.08:0,q),0,1);if(s.o&&s.r>u*.05)shape(s,0,col(s.color,.12,q),s.r*.2,.74)}
 // für das Antippen: Mitte und Größe im Bild
 const hg={e:.45,g:.85,z:.4,l:.32,p:.25,r:.18}[m.a];m.hit=[o[0],o[1]-(z+hg)*vh,Math.max(16,TD[m.a].r*u*1.1),Math.max(16,hg*vh*1.15)];
}
// Welches Tier liegt unter dem Finger?
function hit(mov,x,y){let best=null,bd=1;for(const m of mov||[])if(m.k==='tier'&&m.hit){const d=Math.hypot((x-m.hit[0])/m.hit[2],(y-m.hit[1])/m.hit[3]);if(d<bd){bd=d;best=m}}return best}

// Tor, Baum, Felsen, Eisberg. T Vieleck, C Kreis, R Rechteck, E Ellipse (aus sprite), txt schreibt auf das Schild
function sprite(id,T,C,R,E,txt){
 if(id==='zootor'){
  for(const x of [-.8,.8]){E(x,-.03,.16,.08,'#9aa1a8');T([[x-.09,0],[x+.09,0],[x+.08,-1.25],[x-.08,-1.25]],'#8a5a34')}
  C(-.8,-1.32,.12,'#ffb300');C(.8,-1.32,.12,'#ffb300');
  T([[-.95,-1.2],[-.6,-1.62],[.6,-1.62],[.95,-1.2],[.86,-.92],[-.86,-.92]],'#2e7d32');T([[-.8,-1.2],[-.53,-1.52],[.53,-1.52],[.8,-1.2],[.75,-1],[-.75,-1]],'#fff8e1');txt('ZOO',0,-1.07,.5,'#c62828');
  // Pfotenabdruck obendrauf
  E(0,-1.72,.12,.1,'#ffb300');for(const [x,y] of [[-.14,-1.83],[-.05,-1.9],[.05,-1.9],[.14,-1.83]])C(x,y,.04,'#ffb300');
 }else if(id==='zoobaum'){
  T([[-.07,0],[.07,0],[.05,-.6],[.35,-1.1],[.27,-1.12],[0,-.78],[-.27,-1.12],[-.35,-1.1],[-.05,-.6]],'#7a5230');
  E(-.3,-1.2,.5,.2,'#5d8f36');E(.32,-1.22,.5,.2,'#5d8f36');E(0,-1.38,.62,.22,'#74a844');
 }else if(id==='zoofels'){
  T([[-.62,-.02],[-.55,-.42],[-.2,-.55],[.1,-.35],[.1,0]],'#a08d78');T([[-.15,.04],[-.1,-.62],[.2,-.85],[.5,-.5],[.62,0],[.3,.1]],'#b7a48d');T([[.2,-.85],[.5,-.5],[.62,0],[.36,-.05],[.26,-.45]],'#93806b');
 }else{
  T([[-.65,.02],[-.45,-.6],[-.2,-.5],[0,-.05]],'#d7eefa');T([[-.3,.06],[-.12,-.85],[.12,-1.2],[.4,-.6],[.62,0],[.25,.12]],'#f4fbff');T([[.12,-1.2],[.4,-.6],[.62,0],[.3,-.02],[.2,-.5]],'#b9def2');
 }
}
// Bild eines Tiers für Knöpfe und Steckbrief
function icon(a){
 const c=document.createElement('canvas');c.width=c.height=144;const ctx=c.getContext('2d'),[u,y]={e:[74,112],g:[58,130],z:[88,112],l:[104,108],p:[150,122],r:[118,98]}[a];
 draw(ctx,(X,Y,Z)=>[72+(X-Y)*u,y+(X+Y)*u/2-Z*u*1.06],{a,z:0,ph:a==='l'?0:.6,t:0,go:0,wait:0,sink:0,eat:0},a==='g'?-.05:0,a==='g'?.05:0,a==='p'?.9:.35,0,u);return c;
}
window.Zoo={BL,SP,GEB,TIERE,TD,ok,sum,merge,top,step,draw,hit,sprite,icon};
})();
