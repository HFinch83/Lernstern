// Kino für die Stadt: Leuchtschrift, erfundene Filmplakate, Popcorn auf dem Dach und Besucher.
// bauwelt.js holt sich hier die Bauteile (BL), das Gebäude (GEB) und die Zeichnung der Wände (face).
(function(){
const LILA='#4b3a8c',GOLD='#f2c230';
const wand=kn=>({c:LILA,p:'kino',kn,g:'x',dir:1});
// kn = was auf der Vorderseite (Richtung des Bauteils) zu sehen ist; Wand und Filmstreifen laufen rundherum
const BL=[['kinowand','Kinowand',{c:LILA,p:'kino',kn:'wand',g:'x'}],['kinofilm','Filmstreifen',{c:LILA,p:'kino',kn:'film',g:'x'}],['kinotuer','Kinotür',wand('tuer')],
 ...['K','I','N','O'].map(b=>['kino'+b,'Leuchtschrift '+b,wand(b)]),
 ...['kaese','hai','gurke','dino'].map(b=>['plakat'+b,'Filmplakat',wand(b)]),
 ['teppich','Roter Teppich',{c:'#c62828',p:'teppich',hh:.15,g:'x'}]];
const SIGN=['kinoK','kinoI','kinoN','kinoO'];
const GEB=['kino','Kino',0,105,'🎬',4,4,t=>{
 for(const z of [0,1])t.floor(z,'kinowand','',0,0,3,2);
 t.floor(2,'kinofilm','',0,0,3,2);t.flat(3,'flach',0,0,3,2);t.S(1,1,4,'popcorn');
 t.S(0,2,0,'plakatkaese:1');t.S(1,2,0,'kinotuer:1');t.S(2,2,0,'kinotuer:1');t.S(3,2,0,'plakathai:1');
 t.S(3,1,0,'plakatgurke:0');t.S(0,1,0,'plakatdino:2');
 SIGN.forEach((id,x)=>t.S(x,2,1,id+':1'));
 for(let x=0;x<4;x++)t.S(x,3,0,x%3?'teppich':'gehweg');
}];

// ---------- Zeichnen ----------
// Seitenwand zeichnen. P(u,v) = Punkt auf der Fläche, e1/e2 = Kanten, f 1 links, 2 rechts, k = Helligkeit,
// lit = 0 am Tag, sonst nur das, was nachts leuchtet (mit dieser Deckkraft)
function face(ctx,P,o,e1,e2,d,f,k,lw,sh,lit){
 const kn=d.q===undefined||d.q===(f===1?1:0)?d.kn:d.kn==='film'?'film':'wand',c=x=>sh(x,lit?0:k);
 const pg=(pts,x)=>{ctx.beginPath();pts.forEach(([u,v],i)=>{const a=P(u,v);i?ctx.lineTo(a[0],a[1]):ctx.moveTo(a[0],a[1])});ctx.closePath();ctx.fillStyle=c(x);ctx.fill()};
 const quad=(u0,v0,u1,v1,x)=>pg([[u0,v0],[u1,v0],[u1,v1],[u0,v1]],x);
 const oval=(cu,cv,ru,rv,x)=>{const a=[];for(let i=0;i<16;i++){const w=i*Math.PI/8;a.push([cu+ru*Math.cos(w),cv+rv*Math.sin(w)])}pg(a,x)};
 const line=(u0,v0,u1,v1,x,w)=>{const a=P(u0,v0),b=P(u1,v1);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.strokeStyle=c(x);ctx.lineWidth=lw*w;ctx.stroke()};
 const txt=(u,v,t,sz,x)=>{ctx.save();ctx.transform(e1[0]/100,e1[1]/100,e2[0]/100,e2[1]/100,o[0],o[1]);ctx.fillStyle=c(x);ctx.font='bold '+sz+'px system-ui,sans-serif';ctx.textAlign='center';ctx.fillText(t,u*100,v*100);ctx.restore()};
 ctx.globalAlpha=lit||1;
 if(!lit)quad(0,0,1,1,LILA);
 if(kn==='wand'){if(!lit){quad(0,.9,1,1,'#33276a');line(0,.06,1,.06,GOLD,1.6)}}
 else if(kn==='film'){if(!lit){quad(0,.2,1,.8,'#22242c');for(let i=0;i<5;i++){quad(i*.2+.06,.25,i*.2+.14,.32,'#fafafa');quad(i*.2+.06,.68,i*.2+.14,.75,'#fafafa')}quad(.06,.38,.47,.62,'#8fcdf2');quad(.53,.38,.94,.62,'#ffcc80')}}
 else if(kn==='tuer'){
  if(!lit)quad(.06,.08,.94,1,GOLD);
  for(const a of [.12,.52]){quad(a,.16,a+.36,lit?.94:1,lit?'#ffd866':'#8fcdf2');if(!lit)line(a+.06,.26,a+.18,.26,'#ffffff',1.4)}
  if(!lit){quad(.42,.55,.46,.72,'#6d4c41');quad(.54,.55,.58,.72,'#6d4c41')}
 }else if(kn.length===1){
  // Leuchtschrift: ein Buchstabe je Feld, oben und unten eine Reihe Lämpchen
  quad(0,.04,1,.96,GOLD);quad(0,.17,1,.83,lit?'#fff3c4':'#fff8e1');txt(.5,.73,kn,66,'#d32f2f');
  for(let i=0;i<5;i++)for(const v of [.105,.895])oval(i*.2+.1,v,.04,.04,lit?'#ffffff':'#fff3c4');
 }else{
  quad(.14,.06,.86,.94,GOLD);const T=(t,bg)=>{quad(.18,.76,.82,.9,bg);txt(.5,.855,t,7.4,'#ffffff')};
  if(kn==='kaese'){   // „Käse im All“: Käsemond und Rakete
   quad(.18,.1,.82,.9,'#16235e');for(const [u,v] of [[.26,.18],[.72,.16],[.76,.5],[.24,.6],[.5,.14]])oval(u,v,.012,.012,'#ffffff');
   oval(.42,.42,.2,.2,'#fdd835');for(const [u,v,r] of [[.35,.36,.045],[.5,.38,.03],[.43,.52,.05],[.31,.48,.025]])oval(u,v,r,r,'#e0a800');
   pg([[.62,.66],[.62,.42],[.69,.28],[.76,.42],[.76,.66]],'#eceff1');pg([[.63,.4],[.69,.28],[.75,.4]],'#e53935');oval(.69,.49,.035,.035,'#1e88e5');pg([[.64,.66],[.69,.76],[.74,.66]],'#fb8c00');T('KÄSE IM ALL','#0b1440');
  }else if(kn==='hai'){   // „Der Sockenhai“: ein Hai mit Ringelsocke auf der Nase
   quad(.18,.1,.82,.9,'#4fc3f7');oval(.32,.2,.05,.05,'#fff176');quad(.18,.58,.82,.78,'#0277bd');
   pg([[.36,.7],[.38,.4],[.5,.24],[.62,.4],[.64,.7]],'#78909c');pg([[.42,.7],[.44,.52],[.56,.52],[.58,.7]],'#eceff1');oval(.44,.42,.028,.028,'#ffffff');oval(.56,.42,.028,.028,'#ffffff');oval(.445,.425,.013,.013,'#111111');oval(.555,.425,.013,.013,'#111111');
   pg([[.44,.56],[.56,.56],[.5,.66]],'#b71c1c');for(let i=0;i<4;i++)quad(.44,.14+i*.045,.56,.185+i*.045,i%2?'#ffffff':'#e53935');quad(.54,.14,.66,.2,'#e53935');T('DER SOCKENHAI','#01447a');
  }else if(kn==='gurke'){   // „Super-Gurke“: eine Gurke mit Umhang
   quad(.18,.1,.82,.9,'#ffb74d');for(let i=0;i<8;i++){const w=i*Math.PI/4;pg([[.5,.44],[.5+.31*Math.cos(w),.44+.31*Math.sin(w)],[.5+.31*Math.cos(w+.35),.44+.31*Math.sin(w+.35)]],'#ffe082')}
   pg([[.42,.36],[.58,.36],[.74,.72],[.28,.72]],'#d32f2f');oval(.5,.44,.11,.27,'#43a047');for(const [u,v] of [[.45,.56],[.54,.6],[.5,.52],[.47,.25],[.55,.24]])oval(u,v,.013,.013,'#1b5e20');
   quad(.4,.31,.6,.39,'#1a237e');oval(.46,.35,.022,.022,'#ffffff');oval(.54,.35,.022,.022,'#ffffff');line(.45,.45,.55,.45,'#1b5e20',2);T('SUPER-GURKE','#8e2400');
  }else{   // „Dino muss mal“: ein Dino mit Klopapier
   quad(.18,.1,.82,.9,'#f8bbd0');quad(.18,.66,.82,.78,'#ad7fa8');pg([[.22,.66],[.4,.46],[.56,.48],[.6,.66]],'#66bb6a');quad(.48,.26,.58,.54,'#66bb6a');oval(.57,.25,.11,.075,'#66bb6a');
   quad(.38,.62,.44,.73,'#43a047');quad(.52,.62,.58,.73,'#43a047');oval(.56,.22,.022,.022,'#ffffff');oval(.565,.22,.01,.01,'#111111');line(.6,.29,.67,.27,'#1b5e20',1.6);for(let i=0;i<3;i++)pg([[.44-i*.07,.47+i*.05],[.41-i*.07,.38+i*.05],[.37-i*.07,.51+i*.05]],'#fb8c00');
   oval(.71,.5,.06,.06,'#ffffff');oval(.71,.5,.022,.022,'#90a4ae');quad(.7,.5,.77,.68,'#ffffff');T('DINO MUSS MAL','#6a1b6a');
  }
 }
 ctx.globalAlpha=1;
}
// Nachts: Schrift, Türen und Plakate leuchten. out = gezeichnete Flächen des Bauteils; gibt die Mitte des Scheins der Schrift zurück
function night(ctx,out,d,q,lw,sh){
 let g=null;
 for(const t of out){const f=t.n[1]?1:t.n[0]?2:0;if(!f||t.poly.length!==4||d.q!==(f===1?1:0))continue;
  const [A,B,,E]=t.poly,e1=[B[0]-A[0],B[1]-A[1]],e2=[E[0]-A[0],E[1]-A[1]],P=(u,v)=>[A[0]+u*e1[0]+v*e2[0],A[1]+u*e1[1]+v*e2[1]],sign=d.kn.length===1;
  face(ctx,P,A,e1,e2,d,f,0,lw,sh,q*(sign||d.kn==='tuer'?.95:.7));if(sign)g=P(.5,.5)}
 return g;
}
// Riesiger Popcorn-Eimer auf dem Dach. T = Vieleck, C = Kreis (aus sprite)
function popcorn(T,C){
 for(let i=0;i<4;i++){const a=-.44+i*.22,b=-.32+i*.16;T([[a,-.95],[a+.22,-.95],[b+.16,0],[b,0]],i%2?'#fafafa':'#e53935')}
 for(const [x,y,c] of [[-.34,-1.02,0],[-.1,-1.06,1],[.14,-1.03,0],[.35,-1.02,1],[-.22,-1.22,1],[.02,-1.26,0],[.24,-1.2,1],[-.06,-1.42,1],[.12,-1.4,0]])C(x,y,.15,c?'#fff3c4':'#ffe082');
}

// ---------- Besucher ----------
const DIR=[[1,0],[0,1],[-1,0],[0,-1]];
// Eingänge suchen: Feld vor der Tür -> Richtung nach draußen. Der rote Teppich ist ein Weg für die Leute
function plan(B,site,walk){
 const doors=new Map();
 for(const k in B.b){const [id,o]=B.b[k].split(':');if(id!=='kinotuer'&&id!=='teppich')continue;const [x,y,z]=k.split(',').map(Number);
  if(id==='teppich'){if(!B.b[x+','+y+','+(z+1)]&&!(B.f&&B.f[x+','+y+','+(z+1)]))walk.add(k)}
  else if(!z&&!site.cells.has(k)){const [dx,dy]=DIR[+o||0];doors.set((x+dx)+','+(y+dy),+o||0)}}
 return doors;
}
// Leute und Figuren gehen manchmal hinein, sehen einen kurzen Film (m.weg = unsichtbar) und kommen wieder heraus.
// Gibt true zurück, solange der Kinobesuch läuft.
function visit(m,dt,doors){
 if(m.k!=='geh'&&m.k!=='fig')return false;
 let v=m.kino;
 if(v&&!doors.has(m.fx+','+m.fy)){m.kino=null;m.weg=false;return false}   // Kino abgerissen oder Baustelle
 if(!v){
  if(m.satt>0)m.satt-=dt;
  const c=m.tx+','+m.ty;if(m.satt>0||m.p+m.sp*dt<1||!doors.has(c)||Math.random()<.4)return false;
  const o=doors.get(c);m.fx=m.tx;m.fy=m.ty;m.p=0;m.d=(o+2)%4;
  v=m.kino={o,t:0,x0:m.x,y0:m.y,x1:m.fx+.5-DIR[o][0]*.45,y1:m.fy+.5-DIR[o][1]*.45,film:5+Math.random()*7};
 }
 v.t+=dt;const [dx,dy]=DIR[v.o],go=.5/m.sp,xe=m.fx+.5-dy*m.off,ye=m.fy+.5+dx*m.off;
 if(v.t<go){const a=v.t/go;m.x=v.x0+(v.x1-v.x0)*a;m.y=v.y0+(v.y1-v.y0)*a}
 else if(v.t<go+v.film)m.weg=true;
 else if(v.t<2*go+v.film){const a=(v.t-go-v.film)/go;m.weg=false;m.d=v.o;m.x=v.x1+(xe-v.x1)*a;m.y=v.y1+(ye-v.y1)*a}
 else{m.kino=null;m.weg=false;m.satt=20;m.d=v.o;m.tx=m.fx;m.ty=m.fy;m.p=1;m.x=xe;m.y=ye}
 return true;
}
window.Kino={BL,SIGN,GEB,face,night,popcorn,plan,visit};
})();
