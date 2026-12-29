// Kirche, Gefängnis, Fitnessstudio, Restaurants und Parkhaus für die Stadt.
// bauwelt.js holt sich hier die Bauteile (BL, SP), die Gebäude (GEB) und die Zeichnung der Wände (face, night).
(function(){
// Bauteil mit eigener Vorderseite (dir): kn = Bild vorne, die anderen Seiten zeigen nur die Wand
const v=(c,kn,x)=>Object.assign({c,p:'haus',kn,g:'x',dir:1},x),w=(c,kn)=>({c,p:'haus',kn,g:'x'});
const KIR='#f3ead7',GEF='#b4bcc2',FIT='#2f4858',PIZ='#efc48d',EIS='#f8c9dc',GAS='#f3ead6',PAR='#c3c8ca';
const BL=[
 ['kirchwand','Kirchenwand',w(KIR,'wand')],['kirchfenster','Kirchenfenster',w(KIR,'kfenster')],['kirchtuer','Kirchentür',v(KIR,'ktuer')],
 ['kirchuhr','Turmuhr',w(KIR,'uhr')],['kirchglocke','Glockenstube',w(KIR,'glocke')],['kirchspitze','Turmspitze',{c:'#b5432f',p:'spitze',k:'p',hh:1.6,g:'x'}],
 ['gefwand','Gefängniswand',w(GEF,'wand')],['gefgitter','Gitterfenster',w(GEF,'gitter')],['geftuer','Gefängnistür',v(GEF,'gtuer')],['zelle','Zelle',v(GEF,'zelle')],['gefplakat','Hausordnung',v(GEF,'ordnung')],
 ['fitwand','Studiowand',w(FIT,'wand')],['fitfenster','Studiofenster',w(FIT,'fglas')],['fitlauf','Laufband',v(FIT,'lauf')],['fithantel','Hanteln',v(FIT,'hantel')],['fittuer','Studiotür',v(FIT,'gltuer')],
 ['pizwand','Pizzeriawand',w(PIZ,'wand')],['pizfenster','Pizzeriafenster',w(PIZ,'markise')],['piztuer','Pizzeriatür',v(PIZ,'gltuer')],
 ['eiswand','Eisdielenwand',w(EIS,'wand')],['eisfenster','Eisdielenfenster',w(EIS,'markise')],['eistuer','Eisdielentür',v(EIS,'gltuer')],['eistheke','Eistheke',v(EIS,'theke')],
 ['gastfenster','Gasthausfenster',w(GAS,'gfenster')],['gasttuer','Gasthaustür',v(GAS,'htuer')],
 ['parkdeck','Parkdeck',w(PAR,'deck')],['parktor','Parkhauseinfahrt',v(PAR,'tor')],['parkwand','Parkhauswand',w(PAR,'treppe')],['parkp','Parkschild',w('#1e5fbf','P')],
 ['parkdach','Oberstes Parkdeck',v('#8b9398','dach',{hh:.12})],['parkauto','Oberstes Parkdeck mit Auto',v('#8b9398','dach',{hh:.12,auto:1})]];
// Schilder laufen über mehrere Felder: Teil i von n
const SIGN={gef:['GEFÄNGNIS',4,GEF,'#37474f','#ffffff'],fit:['FITNESS',4,FIT,'#c6f432','#22313b'],piz:['PIZZERIA',3,PIZ,'#2e7d32','#ffffff'],eis:['EISDIELE',3,EIS,'#ec5f95','#ffffff'],gast:['GASTHAUS',3,GAS,'#6d4423','#ffe08a']};
for(const id in SIGN){const [t,n,c,bg,fg]=SIGN[id];for(let i=0;i<n;i++)BL.push([id+'schild'+i,'Schild',v(c,'schild',{t,i,n,bg,fg})])}
const SP=[['dachhantel','Riesenhantel'],['dachpizza','Riesenpizza'],['dacheis','Rieseneis'],['tisch','Restauranttisch'],['brezel','Riesenbrezel']];
const TALL=['dachhantel','dachpizza','dacheis','tisch','brezel'];

const sign=(t,id,z,y)=>{for(let i=0;i<SIGN[id][1];i++)t.S(i,y,z,id+'schild'+i+':1')};
const GEB=[
 ['kirche','Kirche',0,135,'⛪',5,3,t=>{
  for(const z of [0,1])t.floor(z,'kirchwand','kirchwand',1,0,4,2);
  for(const x of [2,3])for(const y of [0,2])t.S(x,y,1,'kirchfenster');
  t.S(4,1,1,'kirchfenster');t.gable(2,'dachr','dach','kirchwand',1,0,4,2);
  t.S(0,2,0,'kirchtuer:1');t.S(0,2,1,'kirchfenster');t.S(0,2,2,'kirchwand');t.S(0,2,3,'kirchuhr');t.S(0,2,4,'kirchglocke');t.S(0,2,5,'kirchspitze');
  t.S(0,0,0,'busch');t.S(0,1,0,'rosen')}],
 ['gefaengnis','Gefängnis',0,120,'🔒',4,3,t=>{
  t.floor(0,'gefwand','gefwand');t.floor(1,'gefwand','gefwand');t.S(3,1,0,'gefgitter');t.S(0,1,0,'gefgitter');t.S(3,1,1,'gefgitter');t.S(0,1,1,'gefgitter');
  t.S(0,2,0,'zelle:1');t.S(1,2,0,'geftuer:1');t.S(2,2,0,'gefplakat:1');t.S(3,2,0,'zelle:1');sign(t,'gef',1,2);
  t.flat(2,'flach');t.S(0,0,2,'gefwand');t.S(0,0,3,'gefgitter');t.S(0,0,4,'flach')}],
 ['fitness','Fitnessstudio',0,90,'🏋️',4,3,t=>{
  t.floor(0,'fitwand','fitwand');t.floor(1,'fitwand','fitwand');t.S(3,1,0,'fitfenster');t.S(3,1,1,'fitfenster');t.S(0,1,1,'fitfenster');
  t.S(0,2,0,'fitlauf:1');t.S(1,2,0,'fittuer:1');t.S(2,2,0,'fithantel:1');t.S(3,2,0,'fitlauf:1');sign(t,'fit',1,2);
  t.flat(2,'flach');t.S(1,1,3,'dachhantel')}],
 ['pizzeria','Pizzeria',0,75,'🍕',3,4,t=>{
  t.floor(0,'pizwand','',0,0,2,2);t.floor(1,'pizwand','',0,0,2,2);t.S(2,1,0,'pizfenster');t.S(0,1,0,'pizfenster');
  t.S(0,2,0,'pizfenster');t.S(1,2,0,'piztuer:1');t.S(2,2,0,'pizfenster');sign(t,'piz',1,2);t.flat(2,'flach',0,0,2,2);t.S(1,1,3,'dachpizza');
  t.S(0,3,0,'tisch');t.S(1,3,0,'weg');t.S(2,3,0,'tisch')}],
 ['eisdiele','Eisdiele',0,75,'🍨',3,4,t=>{
  t.floor(0,'eiswand','',0,0,2,2);t.floor(1,'eiswand','',0,0,2,2);t.S(2,1,0,'eisfenster');t.S(0,1,0,'eisfenster');
  t.S(0,2,0,'eistheke:1');t.S(1,2,0,'eistuer:1');t.S(2,2,0,'eisfenster');sign(t,'eis',1,2);t.flat(2,'flach',0,0,2,2);t.S(1,1,3,'dacheis');
  t.S(0,3,0,'tisch');t.S(1,3,0,'weg');t.S(2,3,0,'tisch')}],
 ['gasthaus','Gasthaus',0,75,'🍽️',3,4,t=>{
  t.floor(0,'fachwerk','',0,0,2,2);t.floor(1,'fachwerk','',0,0,2,2);t.S(2,1,0,'gastfenster');t.S(0,1,0,'gastfenster');t.S(2,1,1,'gastfenster');t.S(0,1,1,'gastfenster');
  t.S(0,2,0,'gastfenster');t.S(1,2,0,'gasttuer:1');t.S(2,2,0,'gastfenster');sign(t,'gast',1,2);t.gable(2,'dachh','holz','fachwerk',0,0,2,2);
  t.S(0,3,0,'brezel');t.S(1,3,0,'weg');t.S(2,3,0,'tisch')}],
 ['parkhaus','Parkhaus',0,90,'🅿️',4,3,t=>{
  for(let z=0;z<3;z++)t.floor(z,'parkdeck','');t.S(1,2,0,'parktor:1');
  for(let x=0;x<4;x++)for(let y=0;y<3;y++)t.S(x,y,3,((x+y*2)%3?'parkauto':'parkdach')+(y?':1':':3'));
  for(let z=0;z<3;z++)t.S(3,2,z,'parkwand');t.S(3,2,3,'parkp');t.S(3,2,4,'flach')}]
];

// ---------- Zeichnen ----------
// Zeichenstift für eine Seitenwand: Punkte (u,v) von 0 bis 1, links oben beginnend. k = Helligkeit
function pen(ctx,o,e1,e2,k,lw,sh){
 const P=(u,y)=>[o[0]+u*e1[0]+y*e2[0],o[1]+u*e1[1]+y*e2[1]],c=x=>sh(x,k);
 const pg=(pts,x)=>{ctx.beginPath();pts.forEach(([u,y],i)=>{const a=P(u,y);i?ctx.lineTo(a[0],a[1]):ctx.moveTo(a[0],a[1])});ctx.closePath();ctx.fillStyle=c(x);ctx.fill()};
 const quad=(u0,v0,u1,v1,x)=>pg([[u0,v0],[u1,v0],[u1,v1],[u0,v1]],x);
 const oval=(cu,cv,ru,rv,x)=>{const a=[];for(let i=0;i<20;i++){const t=i*Math.PI/10;a.push([cu+ru*Math.cos(t),cv+rv*Math.sin(t)])}pg(a,x)};
 const line=(u0,v0,u1,v1,x,b)=>{const a=P(u0,v0),e=P(u1,v1);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(e[0],e[1]);ctx.strokeStyle=c(x);ctx.lineWidth=lw*b;ctx.stroke()};
 const txt=(u,y,t,sz,x,mw)=>{ctx.save();ctx.transform(e1[0]/100,e1[1]/100,e2[0]/100,e2[1]/100,o[0],o[1]);ctx.fillStyle=c(x);ctx.font='bold '+sz+'px system-ui,sans-serif';ctx.textAlign='center';ctx.fillText(t,u*100,y*100,mw);ctx.restore()};
 // Spitzbogen von u0 bis u1, oben v0, unten v1
 const bogen=(u0,v0,u1,v1,x)=>{const m=(u0+u1)/2,r=u1-u0,a=[[u0,v1]];for(let i=0;i<=6;i++){const t=i/6*Math.PI/3;a.push([u1-r*Math.cos(t),v0+r*.866-r*Math.sin(t)])}for(let i=6;i>=0;i--){const t=i/6*Math.PI/3;a.push([u0+r*Math.cos(t),v0+r*.866-r*Math.sin(t)])}a.push([u1,v1]);pg(a,x);return m};
 return {P,pg,quad,oval,line,txt,bogen};
}
// Zelle von innen: Bett und Teddy, dazu (rb) der gefangene Räuber. Er winkt und langweilt sich ein bisschen, t = Zeit
function zelle(p,rb,t,lit){
 p.quad(.1,.1,.9,.86,'#6d7a82');p.quad(.15,.15,.85,.81,lit?'#ffe9ad':'#dfe6da');p.quad(.15,.68,.85,.81,'#a98b63');
 if(rb){
  // dieselben Farben und Merkmale wie in raeuber.js
  const y=Math.abs(Math.sin(t/420))*.02,a=Math.sin(t/190)*.06,g=Math.sin(t/900)*.012,[c1,c2,haut]={s:['#2a6fc9','#fafafa','#ffcc99'],l:['#2e9e6b','#fff3d6','#f1c27d'],g:['#2b1b45','#2b1b45','#cfe0b4']}[rb]||[],br=rb==='s'?.2:rb==='l'?.105:.16;
  if(rb==='g')p.pg([[.5-br,.52-y],[.22,.38-y],[.27,.82],[.73,.82],[.78,.38-y],[.5+br,.52-y]],'#7a35ad');
  p.pg([[.5+br-.05,.55-y],[.5+br+.01,.58-y],[.78+a,.32],[.72+a,.3]],c1);p.oval(.755+a,.29,.045,.045,rb==='s'?haut:'#ffffff');
  for(let i=0;i<6;i++)p.quad(.5-br,.5+i*.052-y,.5+br,.552+i*.052-y,i%2?c2:c1);
  if(rb==='g'){p.quad(.44,.52-y,.56,.81,'#e9e3f5');p.pg([[.42,.51-y],[.5,.55-y],[.42,.59-y]],'#e53935');p.pg([[.58,.51-y],[.5,.55-y],[.58,.59-y]],'#e53935')}
  p.oval(.5,.37-y,rb==='s'?.155:rb==='l'?.1:.14,rb==='l'?.16:.14,haut);
  if(rb!=='g')p.quad(rb==='s'?.35:.4,.31-y,rb==='s'?.65:.6,.385-y,rb==='s'?'#1f2b38':'#4a2c6b');
  const ea=rb==='l'?.045:.06;for(const i of [-1,1]){p.oval(.5+i*ea,.348-y,.034,.034,'#ffffff');p.oval(.5+i*ea+g,.35-y,.015,.015,'#111111')}
  if(rb==='s'){p.oval(.5,.415-y,.03,.03,'#f28b6b');p.pg([[.45,.45-y],[.55,.45-y],[.5,.485-y]],'#8c2f39');p.pg([[.34,.29-y],[.37,.2-y],[.5,.16-y],[.63,.2-y],[.66,.29-y]],'#fb8c00');p.quad(.33,.27-y,.67,.31-y,'#ef6c00')}
  else if(rb==='l'){p.pg([[.52,.375-y],[.66,.42-y],[.52,.425-y]],'#e0a45c');p.pg([[.45,.465-y],[.55,.465-y],[.5,.49-y]],'#8c2f39');p.quad(.38,.24-y,.62,.275-y,'#7b4bb0');p.pg([[.41,.245-y],[.6,.245-y],[.58,.17-y],[.42,.18-y]],'#8e5cc4')}
  else{p.oval(.5,.405-y,.036,.036,'#ef7d5a');p.pg([[.34,.4-y],[.5,.44-y],[.66,.4-y],[.6,.465-y],[.5,.455-y],[.4,.465-y]],'#2b1b45');p.quad(.33,.255-y,.67,.285-y,'#22163a');p.quad(.39,.17-y,.61,.26-y,'#22163a');p.quad(.39,.225-y,.61,.255-y,'#e53935')}
  p.quad(.3,.62,.37,.72,'#ef6c57');p.quad(.3,.62,.37,.645,'#5d3a1a');   // Tasse Kakao
 }else{p.quad(.2,.58,.8,.68,'#5c8fc4');p.quad(.2,.53,.36,.6,'#fafafa');p.quad(.18,.68,.23,.78,'#6d4c41');p.quad(.77,.68,.82,.78,'#6d4c41');p.oval(.62,.53,.055,.06,'#a8703c');p.oval(.62,.45,.042,.042,'#a8703c');p.oval(.59,.415,.017,.017,'#8a5a2e');p.oval(.65,.415,.017,.017,'#8a5a2e')}
 for(const u of [.27,.42,.58,.73])p.line(u,.12,u,.84,'#56636b',1.9);p.line(.1,.86,.9,.86,'#56636b',3);
}
function uhr(p,lit,now){
 p.oval(.5,.5,.43,.43,'#8a6a1f');p.oval(.5,.5,.38,.38,lit?'#fff6cf':'#fffdf5');
 for(let i=0;i<12;i++){const t=i*Math.PI/6,r=i%3?.32:.28;p.line(.5+r*Math.sin(t),.5-r*Math.cos(t),.5+.355*Math.sin(t),.5-.355*Math.cos(t),'#263238',i%3?1.3:2.4)}
 const m=now.getMinutes(),h=now.getHours()%12+m/60,z=(t,l,b)=>p.line(.5-.05*Math.sin(t),.5+.05*Math.cos(t),.5+l*Math.sin(t),.5-l*Math.cos(t),'#1b2429',b);
 z(h*Math.PI/6,.2,3.6);z(m*Math.PI/30,.31,2.2);p.oval(.5,.5,.035,.035,'#8a6a1f');
}
// Person im Fitnessstudio
const kopf=(p,u,y,c)=>{p.oval(u,y,.055,.06,'#e0a676');p.pg([[u-.055,y-.01],[u-.04,y-.06],[u+.04,y-.06],[u+.055,y-.01]],c)};
// Eine Wand zeichnen. lit = nur das zeichnen, was nachts leuchtet. f 1 linke, 2 rechte Seite
function face(ctx,o,e1,e2,d,f,k,sh,lit,seed){
 const lw=Math.max(.6,Math.hypot(e1[0],e1[1])/40),p=pen(ctx,o,e1,e2,k,lw,sh),{quad,oval,line,txt,pg,bogen}=p;
 const kn=!f||!d.dir||d.q===(f===1?1:0)?d.kn:'wand',gl=lit?'#ffd866':'#8fcdf2',day=!lit;
 if(day)quad(0,0,1,1,d.c);
 if(!f){if(kn==='dach')for(const a of [0,.95])d.q%2?quad(a,.08,a+.05,.92,'#fafafa'):quad(.08,a,.92,a+.05,'#fafafa');return}
 switch(kn){
 case 'wand':if(day)quad(0,.93,1,1,SOCKEL[d.c]||'#8d8576');break;
 case 'kfenster':{if(day)bogen(.24,.08,.76,.9,'#8d8576');bogen(.29,.14,.71,.86,lit?'#ffe08a':'#3b5ba5');
  const C=['#e53935','#fdd835','#1e88e5','#43a047','#8e24aa','#fb8c00'];for(let i=0;i<3;i++)for(let j=0;j<2;j++)quad(.31+j*.2,.47+i*.13,.49+j*.2,.58+i*.13,C[(i*2+j+i)%6]);
  oval(.5,.35,.085,.085,'#fdd835');oval(.5,.35,.045,.045,'#e53935');break}
 case 'ktuer':if(day){bogen(.14,.06,.86,1,'#8d8576');bogen(.21,.14,.79,1,'#7a4a24');line(.5,.16,.5,1,'#4e2d13',1.8);for(const y of [.55,.8]){line(.23,y,.44,y,'#2f2f2f',2);line(.56,y,.77,y,'#2f2f2f',2)}oval(.45,.68,.025,.025,GOLD);oval(.55,.68,.025,.025,GOLD)}break;
 case 'uhr':if(day){quad(0,0,1,.05,'#8d8576');quad(0,.95,1,1,'#8d8576')}uhr(p,lit,new Date());break;
 case 'glocke':if(day)quad(0,.93,1,1,'#8d8576');bogen(.2,.1,.8,.9,lit?'#c9984a':'#4a4038');pg([[.32,.74],[.38,.62],[.4,.44],[.5,.36],[.6,.44],[.62,.62],[.68,.74]],GOLD);oval(.5,.77,.05,.045,'#8a6a1f');break;
 case 'gitter':if(day)quad(.2,.2,.8,.72,'#6d7a82');quad(.25,.25,.75,.67,gl);for(const u of [.37,.5,.63])line(u,.22,u,.7,'#56636b',1.9);break;
 case 'gtuer':if(day){quad(.14,.1,.86,1,'#56636b');quad(.2,.16,.8,1,'#78909c');for(const y of [.2,.94])for(const u of [.25,.42,.58,.75])oval(u,y,.018,.018,'#455a64');quad(.64,.56,.74,.7,GOLD);oval(.69,.61,.018,.018,'#263238')}quad(.34,.28,.66,.44,gl);for(const u of [.42,.5,.58])line(u,.28,u,.44,'#37474f',1.5);break;
 case 'zelle':zelle(p,0,0,lit);break;
 case 'ordnung':if(day){quad(.2,.14,.8,.84,'#6d4c41');quad(.24,.18,.76,.8,'#fffdf0');txt(.5,.3,'REGELN',11,'#c62828');['Zähne putzen','Kakao um drei','Münzen zurück!'].forEach((t,i)=>txt(.5,.43+i*.13,t,6.6,'#263238'))}break;
 case 'fglas':quad(.06,.1,.94,.9,gl);if(day)line(.14,.2,.34,.2,'#ffffff',1.5);line(.5,.1,.5,.9,'#22313b',2);break;
 case 'lauf':quad(.05,.08,.95,.92,gl);if(day)line(.1,.15,.26,.15,'#ffffff',1.4);
  quad(.18,.8,.8,.86,'#37474f');line(.74,.8,.8,.42,'#37474f',2.6);line(.66,.44,.82,.42,'#37474f',2.4);
  line(.46,.56,.6,.66,'#263238',3.4);line(.6,.66,.56,.79,'#263238',3.4);line(.46,.56,.38,.68,'#263238',3.4);line(.38,.68,.26,.7,'#263238',3.4);
  pg([[.4,.34],[.54,.34],[.53,.58],[.4,.58]],'#ec407a');line(.5,.38,.6,.47,'#e0a676',2.6);line(.6,.47,.68,.4,'#e0a676',2.6);kopf(p,.49,.26,'#5d3a1a');break;
 case 'hantel':quad(.05,.08,.95,.92,gl);if(day)line(.1,.15,.26,.15,'#ffffff',1.4);
  line(.42,.66,.38,.88,'#263238',3.6);line(.58,.66,.62,.88,'#263238',3.6);quad(.39,.42,.61,.67,'#fb8c00');line(.41,.45,.28,.36,'#8d5524',2.8);line(.28,.36,.31,.2,'#8d5524',2.8);line(.59,.45,.72,.36,'#8d5524',2.8);line(.72,.36,.69,.2,'#8d5524',2.8);
  oval(.5,.35,.055,.06,'#8d5524');line(.16,.2,.84,.2,'#546e7a',2.2);for(const u of [.13,.81]){quad(u,.11,u+.06,.29,'#e53935');}break;
 case 'gltuer':if(day)quad(.12,.08,.88,1,'#fafafa');for(const u of [.17,.52]){quad(u,.14,u+.31,.94,gl);if(day)line(u+.05,.24,u+.15,.24,'#ffffff',1.4)}if(day){quad(.43,.5,.46,.66,'#607d8b');quad(.54,.5,.57,.66,'#607d8b')}break;
 case 'markise':case 'theke':{
  const A=d.c===PIZ?['#2e7d32','#fafafa','#d32f2f']:['#ec5f95','#fafafa','#4fc3b5'];
  if(day)quad(.08,.3,.92,kn==='theke'?.62:.88,'#fafafa');quad(.12,.34,.88,kn==='theke'?.6:.84,gl);
  if(kn==='theke'){   // Eisbehälter in der Auslage
   if(day)quad(.06,.62,.94,.94,'#fafafa');quad(.1,.6,.9,.74,lit?'#ffe9ad':'#cfeefa');['#fff3c4','#ec6f9e','#6d4423','#8bd17c','#b388eb'].forEach((c,i)=>oval(.18+i*.16,.63,.065,.05,c));if(day)txt(.5,.88,'1 Kugel Glück',9,'#c2185b');
  }else if(d.c===PIZ){oval(.5,.66,.2,.13,'#d9a441');oval(.5,.655,.165,.1,'#e8512f');for(const [u,y] of [[.42,.63],[.54,.61],[.5,.7],[.6,.68]])oval(u,y,.025,.018,'#fff3c4')}
  else{for(const [u,c] of [[.32,'#8bd17c'],[.5,'#ec6f9e'],[.68,'#6d4423']]){pg([[u-.06,.58],[u+.06,.58],[u,.8]],'#d9a441');oval(u,.55,.07,.07,c)}}
  if(day)for(let i=0;i<6;i++){quad(i/6,.08,(i+1)/6,.26,A[i%3]);pg([[i/6,.26],[(i+1)/6,.26],[(i+.5)/6,.34]],A[i%3])}
  break}
 case 'gfenster':if(day){for(const [a,b,c,e] of [[0,0,1,0],[0,1,1,1],[0,0,0,1],[1,0,1,1]])line(a,b,c,e,'#5d3a1a',3);quad(.08,.16,.26,.68,'#2e7d32');quad(.74,.16,.92,.68,'#2e7d32');quad(.27,.14,.73,.7,'#5d3a1a')}
  quad(.3,.18,.7,.66,gl);line(.5,.18,.5,.66,'#5d3a1a',1.6);line(.3,.42,.7,.42,'#5d3a1a',1.6);
  if(day){quad(.2,.76,.8,.88,'#8d5a2b');['#e53935','#fdd835','#ec407a','#ff7043','#e53935'].forEach((c,i)=>{oval(.26+i*.12,.76,.06,.04,'#43a047');oval(.26+i*.12,.72,.04,.04,c)})}break;
 case 'htuer':if(day){bogen(.16,.04,.84,1,'#5d3a1a');bogen(.23,.13,.77,1,'#a8703c');for(const u of [.37,.5,.63])line(u,.62,u,1,'#6d4423',1.2);oval(.68,.68,.028,.028,GOLD)}bogen(.36,.26,.64,.56,gl);break;
 case 'deck':{   // offenes Parkdeck, dahinter stehen Autos
  quad(0,.12,1,.72,lit?'#ffe3a0':'#4d565b');const c=AUTO[Math.abs(seed||0)%AUTO.length];
  if(c){quad(.16,.44,.84,.74,c);pg([[.26,.46],[.34,.26],[.66,.26],[.74,.46]],c);pg([[.32,.44],[.38,.3],[.62,.3],[.68,.44]],'#9fd3f5');oval(.25,.56,.05,.045,'#fff6cf');oval(.75,.56,.05,.045,'#fff6cf')}
  if(day){quad(0,.68,1,1,d.c);line(0,.68,1,.68,'#8a9296',1.6);quad(0,0,.06,1,'#aab0b3');quad(.94,0,1,1,'#aab0b3')}break}
 case 'tor':if(day)quad(.06,.06,.94,.26,'#1e5fbf');txt(.5,.22,'EINFAHRT',15,'#ffffff');quad(.1,.3,.9,1,lit?'#ffe3a0':'#3b4347');
  if(day)for(let i=0;i<5;i++)quad(.12+i*.15,.36,.12+(i+1)*.15,.42,i%2?'#fafafa':'#e53935');break;
 case 'treppe':quad(.36,.1,.64,.9,gl);if(day)for(const y of [.36,.62])line(.36,y,.64,y,'#eceff1',1.8);break;
 case 'P':if(day)quad(0,0,1,1,'#1e5fbf');quad(.05,.05,.95,.08,'#ffffff');quad(.05,.92,.95,.95,'#ffffff');txt(.5,.76,'P',76,'#ffffff');break;
 case 'schild':{   // jedes Feld zeigt seinen Teil der Schrift
  quad(0,.16,1,.84,d.bg);if(day){line(0,.2,1,.2,d.fg,1.2);line(0,.8,1,.8,d.fg,1.2)}
  const a=[p.P(0,0),p.P(1,0),p.P(1,1),p.P(0,1)];ctx.save();ctx.beginPath();a.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.closePath();ctx.clip();
  txt(d.n/2-d.i,.68,d.t,50,d.fg,d.n*88);ctx.restore();break}
 }
}
const SOCKEL={[KIR]:'#c9bfa8',[GEF]:'#8f999f',[FIT]:'#22363f',[PIZ]:'#c9945a',[EIS]:'#e59dba'};   // Fuß der Wand
const GOLD='#f2c230',AUTO=['#e53935','#1e88e5','','#43a047','#fb8c00','#f4f4f4','','#8e24aa'];
const NACHT=new Set(['kfenster','uhr','glocke','gitter','gtuer','zelle','fglas','lauf','hantel','gltuer','markise','theke','gfenster','htuer','schild','deck','tor','treppe','P']);
const nachts=(d,vd,f)=>NACHT.has(d.kn)&&!(d.dir&&vd!==(f===1?1:0));   // leuchtet diese Seite nachts?
// Nachts leuchten Fenster, Schilder und die Turmuhr. out = gezeichnete Flächen des Bauteils, vd = Blickrichtung, q = wie dunkel es ist
function night(ctx,out,d,vd,q,sh,seed){
 if(!NACHT.has(d.kn))return;
 for(const t of out){const f=t.n[1]?1:t.n[0]?2:0;if(!f||t.poly.length!==4||d.dir&&vd!==(f===1?1:0))continue;
  const [A,B,,E]=t.poly;ctx.save();ctx.globalAlpha=q*.92;face(ctx,A,[B[0]-A[0],B[1]-A[1]],[E[0]-A[0],E[1]-A[1]],Object.assign({},d,{q:vd}),f,0,sh,true,seed);ctx.restore()}
}
// Turmspitze: vier Dachflächen und ein kleines Kreuz. Gibt die sichtbaren Flächen zurück (zum Antippen und Abdunkeln)
function spitze(ctx,P,x,y,z,d,kL,kR,sh){
 const T=P(x+.5,y+.5,z+d.hh),A=P(x-.06,y+1.06,z),B=P(x+1.06,y+1.06,z),C=P(x+1.06,y-.06,z),mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],lw=Math.max(.6,Math.hypot(B[0]-A[0],B[1]-A[1])/40);
 const ln=(a,b,c,w)=>{ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.strokeStyle=c;ctx.lineWidth=lw*w;ctx.stroke()};
 const K=P(x+.5,y+.5,z+d.hh+.34),q=P(x+.5,y+.5,z+d.hh+.22),r=lw*4;ln(T,K,GOLD,2.6);ln([q[0]-r,q[1]],[q[0]+r,q[1]],GOLD,2.6);
 const D=P(x-.06,y-.06,z),top=Math.abs(P(x,y,z+1)[1]-P(x,y,z)[1])<1e-6;   // von oben sieht man alle vier Flächen
 return [...(top?[[C,D,kL*.4,[0,0,1]],[D,A,kR*.4,[0,0,1]]]:[]),[A,B,kL,[0,1,0]],[B,C,kR,[1,0,0]]].map(([a,b,k,n])=>{ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(T[0],T[1]);ctx.closePath();ctx.fillStyle=sh(d.c,k);ctx.fill();
  for(const t of [.2,.4,.6,.8])ln(mix(a,T,t),mix(b,T,t),sh(d.c,k-.18),1.2);
  ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(T[0],T[1]);ctx.closePath();ctx.strokeStyle='rgba(0,0,0,.28)';ctx.lineWidth=lw;ctx.stroke();return {poly:[a,b,T],n}});
}
// Deko: R Rechteck, C Kreis, L Linie, T Vieleck, E Ellipse (aus sprite in bauwelt.js)
function sprite(id,R,C,L,T,E){
 if(id==='dachhantel'){R(-.5,-.12,.12,.12,'#546e7a');R(.38,-.12,.12,.12,'#546e7a');L(-.92,-.6,.92,-.6,'#eceff1',.15);for(const s of [-1,1]){R(s*.66-.12,-1.14,.24,1.08,'#e53935');R(s*.42-.1,-.98,.2,.76,'#c6f432')}}
 else if(id==='dachpizza'){R(-.05,-.3,.1,.3,'#546e7a');C(0,-1.05,.78,'#c98a3a');C(0,-1.05,.66,'#f7c948');for(const [a,b] of [[-.3,-1.3],[.25,-1.4],[.38,-.95],[-.05,-.95],[-.4,-.85],[.1,-.6]])C(a,b,.12,'#d8432b');for(const [a,b] of [[0,-1.55],[-.1,-1.22],[.18,-1.12],[-.2,-.65],[.4,-1.2]])E(a,b,.08,.04,'#388e3c');for(let i=0;i<3;i++){const t=i*Math.PI/3+.3;L(-.66*Math.cos(t),-1.05-.66*Math.sin(t),.66*Math.cos(t),-1.05+.66*Math.sin(t),'#d9a441',.025)}}
 else if(id==='dacheis'){T([[-.36,-.95],[.36,-.95],[0,0]],'#d9a441');for(const [a,b,c,d] of [[-.2,-.95,.12,-.3],[.05,-.95,.2,-.52],[.2,-.95,-.12,-.3],[-.05,-.95,-.2,-.52]])L(a,b,c,d,'#a8703c',.025);C(-.24,-1.12,.29,'#ec6f9e');C(.24,-1.12,.29,'#8bd17c');C(0,-1.45,.29,'#fff3c4');C(.05,-1.78,.09,'#d32f2f')}
 else if(id==='tisch'){R(-.03,-1.45,.06,1.45,'#9e9e9e');for(const s of [-1,1]){R(s*.55-.13,-.34,.26,.07,'#8d5a2b');R(s*.55-.1,-.3,.04,.28,'#6d4423');R(s*.55+.06,-.3,.04,.28,'#6d4423')}R(-.05,-.5,.1,.5,'#6d4423');E(0,-.52,.42,.15,'#fafafa');E(-.17,-.54,.11,.045,'#e8512f');R(.12,-.72,.09,.17,'#fb8c00');T([[-.72,-1.18],[0,-1.62],[.72,-1.18]],'#c62828');T([[-.24,-1.18],[0,-1.62],[.24,-1.18]],'#fafafa')}
 else{R(-.05,-.6,.1,.6,'#6d4423');for(const [w,c] of [[.2,'#8a4a1c'],[.14,'#c0742f']]){L(-.12,-.72,-.52,-1.1,c,w);L(-.52,-1.1,-.42,-1.5,c,w);L(-.42,-1.5,-.12,-1.48,c,w);L(-.12,-1.48,.3,-.82,c,w);L(.12,-.72,.52,-1.1,c,w);L(.52,-1.1,.42,-1.5,c,w);L(.42,-1.5,.12,-1.48,c,w);L(.12,-1.48,-.3,-.82,c,w);L(-.12,-.72,.12,-.72,c,w)}for(const [a,b] of [[-.48,-1.25],[.48,-1.25],[-.3,-.92],[.3,-.92],[0,-.74],[-.28,-1.5],[.28,-1.5]])C(a,b,.025,'#fffdf0')}
}

// ---------- Räuber im Gefängnis ----------
// B.hk = {d: Tag, n: so viele Räuber hat die Polizei an diesem Tag gefangen, w: [welche, siehe raeuber.js]}. Am nächsten Tag sind sie wieder frei.
function fangen(B,tag,site,wer){
 const h=B.hk&&B.hk.d===tag?B.hk:{n:0};B.hk={d:tag,n:Math.min(9,h.n+1),w:[...(h.w||[]),wer||'s'].slice(-9)};
 return zellen(B,site).length?' Jetzt sitzt er im Gefängnis. 🔒':'';
}
const zellen=(B,site)=>Object.keys(B.b).filter(k=>B.b[k].split(':')[0]==='zelle'&&!site.cells.has(k)&&!(B.dmg&&B.dmg[k])).sort();
// Gefangene Räuber für die Zeichnung, je Zelle einer. Gibt es mehr Räuber als Zellen, sitzen dort die zuletzt gefangenen
function haft(B,tag,zs){
 const h=B.hk;if(!h||h.d!==tag)return [];
 const w=(h.w||[]).slice(-zs.length);return zs.slice(0,h.n).map((k,i)=>{const [x,y,z]=k.split(',').map(Number);return {k:'haft',x:x+.5,y:y+.5,z,d:+(B.b[k]||'').split(':')[1]||0,ph:i*700,w:w[i]||'s'}});
}
// Zelle mit Räuber über das leere Zellenfenster zeichnen. vx/vy = Mitte des Felds, vd = Blickrichtung der Zelle
function haftBild(ctx,P,m,vx,vy,vd,t,k,q,sh){
 if(vd>1)return;const x=vx-.5,y=vy-.5,z=m.z+1,o=vd?P(x,y+1,z):P(x+1,y+1,z),a=vd?P(x+1,y+1,z):P(x+1,y,z),b=vd?P(x,y+1,z-1):P(x+1,y+1,z-1),e1=[a[0]-o[0],a[1]-o[1]],e2=[b[0]-o[0],b[1]-o[1]];
 zelle(pen(ctx,o,e1,e2,k*(1-q),Math.max(.6,Math.hypot(e1[0],e1[1])/40),sh),m.w,t+m.ph,q>.4);
}

// ---------- Parkhaus ----------
const DIR=[[1,0],[0,1],[-1,0],[0,-1]];
// Einfahrten: Straßenfeld davor -> Richtung nach draußen
function tore(B,site){
 const m=new Map();for(const k in B.b){const [id,o]=B.b[k].split(':');if(id!=='parktor'||site.cells.has(k))continue;const [x,y,z]=k.split(',').map(Number),[dx,dy]=DIR[+o||0];if(!z&&B.b[(x+dx)+','+(y+dy)+',0']==='strasse')m.set((x+dx)+','+(y+dy),+o||0)}
 return m;
}
// Autos fahren manchmal hinein, parken eine Weile (weit außerhalb des Bilds) und fahren wieder heraus.
// Gibt true zurück, solange das Auto im Parkhaus ist. m.l/m.tl/m.b: Höhe auf Straßenbrücken (nur wer unten fährt, kann hinein).
function parken(m,dt,T){
 if(m.k!=='auto'||!T)return false;
 let p=m.parkt;
 if(p&&!T.has(m.fx+','+m.fy)){m.parkt=null;m.p=0;m.tx=m.fx;m.ty=m.fy;return false}   // abgerissen oder Baustelle
 if(!p){
  if(m.satt>0)m.satt-=dt;
  const c=m.tx+','+m.ty;if(m.satt>0||m.tl||m.p+m.sp*dt<1||!T.has(c)||Math.random()<.4)return false;
  const o=T.get(c);m.fx=m.tx;m.fy=m.ty;m.p=0;m.d=(o+2)%4;if(m.tl===0){m.l=0;m.z=m.b}
  p=m.parkt={o,t:0,x0:m.x,y0:m.y,x1:m.fx+.5-DIR[o][0]*.35,y1:m.fy+.5-DIR[o][1]*.35,dauer:4+Math.random()*8};
 }
 p.t+=dt;const [dx,dy]=DIR[p.o],go=.6/m.sp,xe=m.fx+.5-dy*m.off,ye=m.fy+.5+dx*m.off,end=go+p.dauer;
 if(p.t<go){const a=p.t/go;m.x=p.x0+(p.x1-p.x0)*a;m.y=p.y0+(p.y1-p.y0)*a}
 else if(p.t<end)m.x=m.y=-1e4;
 else if(p.t<end+go){const a=(p.t-end)/go;m.d=p.o;m.x=p.x1+(xe-p.x1)*a;m.y=p.y1+(ye-p.y1)*a}
 else{m.parkt=null;m.satt=15;m.d=p.o;m.tx=m.fx;m.ty=m.fy;m.p=1;m.x=xe;m.y=ye}
 return true;
}
window.Haus={nachts,tore,parken,AUTO:AUTO.filter(Boolean),BL,SP,TALL,GEB,face,night,spitze,sprite,fangen,zellen,haft,haftBild};
})();
