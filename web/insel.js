// Insel: die dritte Welt für jedes Kind, neben Stadt und Mondstation. Sie benutzt dieselben Regeln wie der Mond (mond.js):
// B.mo = gelöste Aufgaben beim Start, B.ld = 1 nach der Ankunft, dazu B.ins = 1. Hier stehen Baupläne, Wissen und Zeichnung.
(function(){
const JE=Mond.JE,ist=B=>Mond.ist(B)&&!!B.ins;
const BL=[
 ['inselweg','Sandpiste',{c:'#cfa566',p:'dots',hh:.08,g:'iw'}],['holzweg','Holzweg',{c:'#b9824a',p:'planks',hh:.1,g:'iw'}],['iboden','Sandplatz',{c:'#ecd59b',p:'dots',hh:.06,g:'iw'}],
 ['imauer','Tempelstein',{c:'#98a487',p:'cobble',g:'x'}],['itor','Tempeltor',{c:'#8a6a45',p:'gate',g:'x'}]];
const SP=[
 ['ipalme','Kokospalme','iw',.75,2.5],['iblume','Inselblume','iw',.4,.8],['imuschel','Muschel','iw',.35,.5],['ifackel','Inselfackel','iw',.3,1.4],['iliege','Sonnenplatz','iw',.6,1.5],['ifels','Felsen','iw',.5,.8],
 ['iboot','Segelboot','x',1.2,3.2],['ivulkan','Vulkan','x',2.45,4.4],['ihuette','Strandhütte','x',1.35,2.2],['ifeuer','Lagerfeuer','x',1.2,1.2],['iquelle','Wasserstelle','x',1.35,2.2],
 ['iananas','Ananas','x',.45,.9],['ibanane','Banane','x',.55,1.9],['ibaumhaus','Baumhaus','x',1.45,3.4],['ischild','Schildkröte','x',.5,.6],['inest','Nest','x',.45,.3],['ipapagei','Papageienbaum','x',1.7,3],
 ['iturm','Aussichtsturm','x',1.1,3.6],['iriff','Riffhaus','x',2.35,2.4],['ifall','Wasserfall','x',2.3,3.2],['ischatz','Schatzhöhle','x',2.3,2.6]];
const PREIS={inselweg:2,holzweg:2,iboden:2,ipalme:4,iblume:2,imuschel:2,ifackel:4,iliege:6,ifels:2};
const platz=t=>t.box(0,0,0,t.w-1,t.d-1,0,'iboden');
const GEB=[
 ['in_boot','Segelboot',0,20,'⛵',3,3,t=>{platz(t);t.S(1,1,0,'iboot')},'Fast drei Viertel der Erde sind mit Wasser bedeckt.'],
 ['in_vulkan','Vulkan',0,60,'🌋',5,5,t=>{platz(t);t.S(2,2,0,'ivulkan')},'Viele Inseln sind durch Vulkane entstanden. Die Inseln von Hawaii gehören dazu.'],
 ['in_huette','Strandhütte',0,40,'🏠',3,3,t=>{platz(t);t.S(1,1,0,'ihuette')},'Die größte Insel der Erde ist Grönland.'],
 ['in_feuer','Lagerfeuer',0,20,'🔥',3,3,t=>{platz(t);t.S(1,1,0,'ifeuer')},'Ein Feuer braucht drei Dinge: etwas zum Brennen, Luft und Hitze.'],
 ['in_quelle','Wasserstelle',1,50,'💧',3,3,t=>{platz(t);t.S(1,1,0,'iquelle')},'Meerwasser ist zu salzig zum Trinken. Auf einer Insel braucht man Süßwasser, zum Beispiel aus Regen oder einer Quelle.'],
 ['in_obst','Obstgarten',2,70,'🍍',5,3,t=>{platz(t);for(let x=0;x<5;x++)for(let y=0;y<3;y++)t.S(x,y,0,x<3?'iananas':'ibanane')},'Eine Bananenpflanze sieht aus wie ein Baum. Sie ist aber eine Staude, denn ihr Stamm besteht nicht aus Holz.'],
 ['in_baum','Baumhaus',3,85,'🌳',3,3,t=>{platz(t);t.S(1,1,0,'ibaumhaus')},'Kokosnüsse können im Meer schwimmen. So kommen Kokospalmen auf neue Inseln.'],
 ['in_schild','Schildkröten-Strand',4,80,'🐢',4,3,t=>{platz(t);t.S(0,0,0,'inest');t.S(1,1,0,'ischild');t.S(3,0,0,'ischild');t.S(2,2,0,'ischild');t.S(3,2,0,'inest')},'Meeresschildkröten legen ihre Eier in den warmen Sand. Die Jungen krabbeln danach allein ins Meer.'],
 ['in_papagei','Papageien-Baum',5,85,'🦜',4,4,t=>{platz(t);t.S(1,1,0,'ipapagei');t.S(3,3,0,'iblume');t.S(0,3,0,'iblume')},'Papageien haben an jedem Fuß zwei Zehen nach vorne und zwei nach hinten. So können sie gut klettern und greifen.'],
 ['in_turm','Aussichtsturm',6,95,'🔭',3,3,t=>{platz(t);t.S(1,1,0,'iturm')},'Vom Strand aus siehst du nur etwa fünf Kilometer weit aufs Meer. Die Erde ist rund. Von einem Turm siehst du weiter.'],
 ['in_riff','Riff-Haus',7,120,'🐠',5,5,t=>{platz(t);t.S(2,2,0,'iriff')},'Korallen sehen aus wie Pflanzen. Sie sind aber Tiere.'],
 ['in_tempel','Urwald-Tempel',8,120,'🗿',5,5,t=>{t.box(0,0,0,4,4,0,'imauer');t.box(1,1,1,3,3,1,'imauer');t.S(2,2,2,'imauer');t.S(2,3,1,'itor');t.S(2,4,0,'itor');t.S(0,4,1,'ifackel');t.S(4,4,1,'ifackel')},'Im Regenwald regnet es fast jeden Tag. Dort leben mehr verschiedene Tiere und Pflanzen als in anderen Wäldern.'],
 ['in_fall','Wasserfall',9,130,'💦',5,5,t=>{platz(t);t.S(2,2,0,'ifall')},'Der höchste Wasserfall der Erde heißt Salto Ángel. Er liegt in Venezuela und ist fast 1000 Meter hoch.'],
 ['in_schatz','Schatzhöhle',10,200,'💎',5,5,t=>{platz(t);t.S(2,2,0,'ischatz');t.S(0,4,0,'ifackel');t.S(4,0,0,'ifackel')},'Eine Kompassnadel zeigt nach Norden. So fanden Seeleute ihren Weg, auch wenn kein Land zu sehen war.']];
const NEED=[['🏠','Schlafplatz in der Strandhütte','in_huette'],['🔥','Lagerfeuer','in_feuer'],['💧','Trinkwasser','in_quelle'],['🍍','Essen aus dem Obstgarten','in_obst'],['🐢','Schutz für Schildkröten','in_schild'],['🔭','Guter Ausblick','in_turm']];
const BETT={in_boot:2,in_huette:3,in_baum:4};

// ---------- Form der Insel ----------
// Abstand zur Küste in Feldern (innen positiv). Die Küste hinten und links hängt nicht von n ab. Wird Land dazugekauft, wandert nur
// die vordere und rechte Küste nach außen. So bleibt unter jedem Gebäude immer Land.
const w1=t=>.95+.5*Math.sin(t*.55+1)+.35*Math.sin(t*1.25+2),w2=t=>.95+.5*Math.sin(t*.5+3)+.35*Math.sin(t*1.15+.5),R=4.5;
function kueste(x,y,n){const u=Math.min(x-w1(y),n-x-w2(y+2)),v=Math.min(y-w2(x),n-y-w1(x+4));return u<R&&v<R?R-Math.hypot(R-u,R-v):Math.min(u,v)}
const land=(x,y,n)=>kueste(x+.5,y+.5,n)>.55;
const FORM={};
// Linie im Abstand l zur Küste, von der Mitte aus gesucht
function linie(n,l){
 const k=n+'|'+l;if(FORM[k])return FORM[k];const L=[],m=n/2,A=Math.min(220,60+n*3);
 for(let i=0;i<A;i++){const w=i/A*Math.PI*2,c=Math.cos(w),s=Math.sin(w);let a=0,b=n*1.2;for(let j=0;j<16;j++){const q=(a+b)/2;if(kueste(m+q*c,m+q*s,n)>l)a=q;else b=q}L.push([m+a*c,m+a*s])}
 return FORM[k]=L;
}
const rnd=i=>{const x=Math.sin(i*12.9898+7.233)*43758.5453;return x-Math.floor(x)};
// Das Meer füllt das ganze Bild
function himmel(ctx,W,H){
 ctx.fillStyle='#2b9bcf';ctx.fillRect(0,0,W,H);ctx.strokeStyle='rgba(255,255,255,.28)';ctx.lineWidth=1.6;ctx.lineCap='round';
 ctx.beginPath();for(let i=0;i<70;i++){const x=rnd(i+3)*W,y=rnd(i+91)*H,l=5+rnd(i+7)*7;ctx.moveTo(x-l,y);ctx.quadraticCurveTo(x-l/2,y-4,x,y);ctx.quadraticCurveTo(x+l/2,y-4,x+l,y)}ctx.stroke();
}
// rot = Stelle auf der Insel nach Stelle im gedrehten Bild
function boden(ctx,P,n,rot,dick){
 const weg=(l,c)=>{ctx.beginPath();linie(n,l).forEach(([x,y],i)=>{const p=P(...rot(x,y),0);i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1])});ctx.closePath();ctx.fillStyle=c;ctx.fill()};
 weg(-1.7,'#46b3dc');weg(-.95,'#74d2e6');weg(-.25,'#e9fbff');weg(0,'#e6c98a');weg(.22,'#f2dfaa');weg(1.7,'#8fd06c');
 const feld=(x,y)=>[[x,y],[x+1,y],[x+1,y+1],[x,y+1]].forEach((q,i)=>{const p=P(...rot(...q),0);i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1])});
 ctx.beginPath();for(let x=0;x<n;x++)for(let y=(x+1)%2;y<n;y+=2)if(land(x,y,n)&&kueste(x+.5,y+.5,n)>2.4){feld(x,y);ctx.closePath()}ctx.fillStyle='#84c961';ctx.fill();
 ctx.beginPath();for(let x=0;x<n;x++)for(let y=0;y<n;y++)if(land(x,y,n)){feld(x,y);ctx.closePath()}ctx.strokeStyle='rgba(90,70,20,.2)';ctx.lineWidth=dick;ctx.stroke();
}

// ---------- Körper (Werkzeuge t: siehe koerper in mond.js) ----------
const E=Mond.EXTRA;
function palme(t,x,y,h){
 const {mitte,lin,ctx,F,s,top,a}=t,k=[0,.35,.7,1].map(q=>mitte(h*q,x+.16*q*q,y-.16*q*q));if(!top)for(let i=0;i<3;i++)lin(k[i],k[i+1],i%2?'#a87843':'#96683a',6-i);
 const [u,v]=k[3],r=a*.5;for(const [w,c] of [[-2.7,'#2f8f45'],[-.45,'#2f8f45'],[-1.9,'#3aa552'],[-1.2,'#3aa552'],[2.85,'#4dbb5f'],[.3,'#4dbb5f'],...(top?[[1.4,'#4dbb5f'],[2.1,'#3aa552']]:[])]){
  const e=[u+Math.cos(w)*r*1.35,v+Math.sin(w)*r*.75+r*.42*(top?0:1)],m=[u+Math.cos(w)*r*.8,v+Math.sin(w)*r*.8-r*.25];ctx.beginPath();ctx.moveTo(u,v);ctx.quadraticCurveTo(m[0],m[1]-4*s,e[0],e[1]);ctx.quadraticCurveTo(m[0],m[1]+7*s,u,v+2*s);ctx.closePath();ctx.fillStyle=F(c);ctx.fill()}
 for(const [d,e] of [[-3,3],[3,3.5],[0,5]]){ctx.beginPath();ctx.arc(u+d*s,v+e*s,2.6*s,0,7);ctx.fillStyle=F('#6d4423');ctx.fill()}
}
function kreis(t,p,r,c){t.ctx.beginPath();t.ctx.arc(p[0],p[1],r*t.s,0,7);t.ctx.fillStyle=t.F(c);t.ctx.fill()}
function krone(t,x,y,h,r,c){for(const [d,e,k] of [[-.55,.1,.7],[.55,.12,.7],[0,.35,.85],[-.3,.62,.62],[.32,.6,.6]]){const p=t.mitte(h+e*r*1.1,x,y);kreis(t,[p[0]+d*r*t.a,p[1]],k*r*t.a/t.s,k>.8?c[0]:d<0?c[1]:c[2])}}
function flamme(t,h,g){if(t.top){kreis(t,t.mitte(0),9*g,'#ff8a1f');return}const [x,y]=t.mitte(h),c=t.ctx,s=t.s*g;for(const [w,l,f] of [[11,34,'#ff7a1a'],[7,23,'#ffc02e'],[3.4,12,'#fff3c0']]){c.beginPath();c.moveTo(x-w*s,y);c.quadraticCurveTo(x-w*s,y-l*.5*s,x,y-l*s);c.quadraticCurveTo(x+w*s,y-l*.5*s,x+w*s,y);c.quadraticCurveTo(x,y+4*s,x-w*s,y);c.fillStyle=f;c.fill()}t.licht(x,y-10*s,60*s,.8)}
function segel(t,x,y,k,hoch){   // Boot von der Seite, x, y = Mitte der Wasserlinie
 const c=t.ctx,s=t.s*k,p=(L,f)=>{c.beginPath();L.forEach((q,i)=>i?c.lineTo(x+q[0]*s,y+q[1]*s):c.moveTo(x+q[0]*s,y+q[1]*s));c.closePath();c.fillStyle=t.F(f);c.fill()},m=hoch===undefined?1:hoch;
 p([[-1.5,-6],[1.5,-6],[1.5,-86],[-1.5,-86]],'#7a5230');if(m>.03){p([[4,-14],[38*m,-14],[4,-14-68*m]],'#ffffff');p([[4,-14],[38*m,-14],[4+30*m,-14-11*m],[4,-14-11*m]],'#e53935');p([[-4,-14],[-24*m,-14],[-4,-14-56*m]],'#ffe082')}
 c.beginPath();c.moveTo(x-38*s,y-12*s);c.lineTo(x+42*s,y-12*s);c.quadraticCurveTo(x+32*s,y+7*s,x+14*s,y+8*s);c.lineTo(x-20*s,y+8*s);c.quadraticCurveTo(x-34*s,y+5*s,x-38*s,y-12*s);c.closePath();c.fillStyle=t.F('#b06a35');c.fill();p([[-38,-12],[42,-12],[39,-7],[-36.5,-7]],'#e9edf3');
}
E.ipalme=t=>{palme(t,0,0,1.9)};
E.iblume=t=>{for(const [x,y,c] of [[-.18,.1,'#ec407a'],[.18,-.1,'#ffb300'],[.12,.22,'#ab47bc']]){const p=t.mitte(.38,x,y);t.lin(t.mitte(0,x,y),p,'#3aa552',2);for(let i=0;i<5;i++)kreis(t,[p[0]+Math.cos(i*1.257)*3.4*t.s,p[1]+Math.sin(i*1.257)*3.4*t.s],2.7,c);kreis(t,p,2.2,'#fff3c0')}};
E.imuschel=t=>{const [x,y]=t.mitte(0),c=t.ctx,s=t.s;c.beginPath();c.moveTo(x,y+5*s);c.arc(x,y-1*s,11*s,Math.PI*.9,Math.PI*2.1);c.closePath();c.fillStyle=t.F('#ffb8a0');c.fill();for(let i=-2;i<3;i++)t.lin([x,y+4*s],[x+i*4.6*s,y-(9-Math.abs(i)*1.6)*s],'#e98a78',1.2)};
E.ifackel=t=>{t.lin(t.mitte(0),t.mitte(.85),'#8a5a30',4);t.dreh([[.8,.08],[.95,.13]],'#6d4423');flamme(t,.95,.62)};
E.iliege=t=>{const q=(x,y,h)=>t.mitte(h,x,y);t.flaeche([q(-.35,-.1,.12),q(.4,-.1,.12),q(.4,.35,.12),q(-.35,.35,.12)],'#ff7043');for(const y of [.02,.17])t.lin(q(-.35,y,.12),q(.4,y,.12),'#ffffff',2.5);t.lin(q(-.2,-.25,0),q(-.2,-.25,1.2),'#ffffff',2.4);t.dreh([[1,.62],[1.2,.4],[1.35,.05]],'#29b6f6',-.2,-.25);if(!t.top)for(const w of [.5,1.1])t.lin(t.mitte(1.35,-.2,-.25),t.mitte(1.02,-.2+.6*Math.cos(w),-.25+.6*Math.sin(w)),'#ffffff',3)};
E.ifels=t=>{t.schatten(.42);t.dreh([[0,.42],[.28,.42],[.55,.26],[.68,.06]],'#8f8a80',-.05,0);t.dreh([[0,.2],[.18,.2],[.3,.05]],'#a7a297',.26,.16)};
E.iboot=t=>{t.schatten(1);if(t.top){t.dreh([[0,.62]],'#b06a35');t.scheibe(0,.4,'#ffffff');return}const p=t.mitte(.2);segel(t,p[0],p[1],1.05)};
E.ivulkan=t=>{t.schatten(2.4);t.dreh([[0,2.4],[.35,2.2],[.8,1.85]],'#5fae4c');t.dreh([[.7,1.93],[1.3,1.45],[2.1,1.02],[2.9,.7],[3.1,.62]],'#8c6a55');t.scheibe(3.1,.62,'#5c4033');t.scheibe(3.1,.47,'#ff7a1a');t.scheibe(3.1,.25,'#ffd54f');
 if(!t.top){for(const [w,l] of [[.35,1.5],[.95,1.1],[1.35,1.9]]){const L=[[3.1,.6],[2.6,.82],[2.1,1.02],[1.5,1.34]].filter(q=>q[0]>=l);for(let i=1;i<L.length;i++)t.lin(t.at(L[i-1][1],w,L[i-1][0]),t.at(L[i][1],w+.03*i,L[i][0]),'#ff7a1a',7-i*1.3)}
  const p=t.mitte(3.2);t.licht(p[0],p[1],80*t.s,.8);t.ctx.globalAlpha=.6;for(const [x,y,r] of [[2,-14,10],[10,-30,13],[3,-46,10]])kreis(t,[p[0]+x*t.s,p[1]+y*t.s],r,'#dfe3e8');t.ctx.globalAlpha=1}};
E.ihuette=t=>{t.schatten(1.25);t.dreh([[0,1.22],[.22,1.22]],'#a8743f');t.dreh([[.22,.92],[1.05,.92]],'#e0b676');if(!t.top){t.fenster(.92,.72,8,.2);const w=Math.PI/4,[x,y]=t.at(.92,w,.22);t.ctx.fillStyle=t.F('#7a5230');t.ctx.fillRect(x-7*t.s,y-22*t.s,14*t.s,22*t.s)}
 t.dreh([[.98,1.3],[1.5,.72],[2.05,.06]],'#d3a544');if(!t.top)for(let i=0;i<16;i++){const w=i*Math.PI/8;if(t.at(1,w,0)[1]<t.mitte(0)[1]-t.b*.3)continue;t.lin(t.at(.08,w,2.02),t.at(1.3,w,.98),'#b58a30',1.6)}};
E.ifeuer=t=>{for(let i=0;i<10;i++){const w=i*Math.PI/5;t.dreh([[0,.12],[.1,.12],[.16,.04]],'#9a958b',.52*Math.cos(w),.52*Math.sin(w))}t.scheibe(.02,.42,'#5c4a3a');for(const w of [.3,1.4,2.4])t.lin(t.at(.35,w,.08),t.at(.35,w+Math.PI,.08),'#7a5230',6);flamme(t,.1,1.15);for(const w of [2.6,5.2]){const p=t.at(1.1,w,.14),q=t.at(1.1,w+.8,.14);t.lin(p,q,'#6d4423',10);t.lin([p[0],p[1]-2*t.s],[q[0],q[1]-2*t.s],'#9a6a3a',5)}};
E.iquelle=t=>{t.scheibe(.02,1.25,'#8fd06c');palme(t,-.75,-.75,1.7);for(let i=0;i<14;i++){const w=i*Math.PI/7;t.dreh([[0,.17],[.13,.17],[.2,.06]],i%2?'#9a958b':'#b1aca1',.9*Math.cos(w),.9*Math.sin(w))}t.scheibe(.06,.82,'#3fa9e0');t.scheibe(.06,.5,'#74cdf0');const p=t.mitte(.06,.12,.1);t.ctx.fillStyle='rgba(255,255,255,.7)';t.ctx.fillRect(p[0]-9*t.s,p[1],12*t.s,1.8*t.s)};
E.iananas=t=>{const c=t.mitte(0);for(let i=0;i<7;i++){const w=i*.9;t.lin(c,[c[0]+Math.cos(w)*13*t.s,c[1]-Math.abs(Math.sin(w))*7*t.s-3*t.s],'#5aa83f',3.4)}if(!t.top){t.dreh([[.18,.1],[.3,.17],[.5,.17],[.62,.09]],'#f0a92a');const p=t.mitte(.62);for(const d of [-5,-2,2,5])t.lin(p,[p[0]+d*t.s,p[1]-9*t.s],'#3f9a45',2.4)}else t.scheibe(0,.18,'#f0a92a')};
E.ibanane=t=>{const p=t.mitte(1.05);if(!t.top)t.lin(t.mitte(0),p,'#8fae4f',7);for(const [x,y,c] of [[-19,2,'#3f9a45'],[19,3,'#3f9a45'],[-13,-15,'#58b24c'],[13,-15,'#58b24c'],[0,-20,'#6cc65a']]){t.ctx.beginPath();t.ctx.moveTo(p[0],p[1]);t.ctx.quadraticCurveTo(p[0]+x*.4*t.s,p[1]+(y-14)*t.s,p[0]+x*t.s,p[1]+y*t.s);t.ctx.quadraticCurveTo(p[0]+x*.6*t.s,p[1]+(y+6)*t.s,p[0],p[1]+3*t.s);t.ctx.closePath();t.ctx.fillStyle=t.F(c);t.ctx.fill()}for(const d of [2,5,8])t.lin([p[0]+d*t.s,p[1]+3*t.s],[p[0]+(d+1.5)*t.s,p[1]+12*t.s],'#fdd835',3)};
E.ibaumhaus=t=>{t.schatten(1.1);t.dreh([[0,.42],[.3,.28],[1.5,.24]],'#8a5a30');if(!t.top){for(const w of [.5,1.6,2.9,5]){t.lin(t.mitte(.9),t.at(.95,w,1.4),'#8a5a30',5)}}krone(t,-.35,-.35,2,.85,['#3f9a45','#358a3d','#4bab50']);t.dreh([[1.4,1.05],[1.52,1.05]],'#a8743f');t.dreh([[1.52,.68],[2.15,.68]],'#e0b676');t.fenster(.68,1.88,8,.2);t.dreh([[2.1,.95],[2.75,.05]],'#c0533a');
 if(!t.top){const p=t.at(1.02,Math.PI/4,1.45),q=t.at(1.2,Math.PI/4,0);for(const d of [-5,5])t.lin([p[0]+d*t.s,p[1]],[q[0]+d*t.s,q[1]],'#7a5230',2.4);for(let i=1;i<7;i++){const y=p[1]+(q[1]-p[1])*i/7;t.lin([p[0]-5*t.s,y],[p[0]+5*t.s,y],'#7a5230',2)}const k=t.mitte(2.6);kreis(t,[k[0]-34*t.s,k[1]+10*t.s],13,'#4bab50');kreis(t,[k[0]+34*t.s,k[1]+14*t.s],12,'#3f9a45')}};
E.ischild=t=>{const g='#7fbf5a';for(const [x,y] of [[-.28,-.2],[.28,-.2],[-.28,.24],[.28,.24]])t.dreh([[0,.12],[.06,.08]],g,x,y);t.dreh([[.04,.13],[.16,.13],[.24,.05]],g,.05,.42);t.dreh(t.kugel(.4,.34,.05,6),'#5f9e4a');for(const [x,y] of [[0,0],[-.15,.1],[.15,.1],[0,-.16]])t.scheibe(.31-Math.hypot(x,y)*.5,.07,'#8bc34a',x,y)};
E.inest=t=>{t.dreh([[0,.38],[.1,.32]],'#d8b56e');t.scheibe(.1,.26,'#b9924d');for(const [x,y] of [[-.1,0],[.08,-.08],[.06,.1]])t.dreh([[.1,.08],[.18,.08],[.24,.03]],'#fffaf0',x,y)};
E.ipapagei=t=>{t.schatten(1.2);t.dreh([[0,.4],[.4,.26],[1.4,.22]],'#8a5a30');for(const w of [.2,1.5,3,4.6])if(!t.top)t.lin(t.mitte(1),t.at(1.25,w,1.5),'#8a5a30',5);krone(t,0,0,1.7,1.25,['#3f9a45','#2f8640','#57b658']);
 const [x,y]=t.mitte(1.5),v=(a,b,c,d,k)=>{const X=x+a*t.s,Y=y+b*t.s,q=t.ctx;q.save();q.translate(X,Y);q.scale(k*t.s,t.s);q.beginPath();q.moveTo(-3,2);q.lineTo(-10,20);q.lineTo(-3,17);q.lineTo(3,4);q.closePath();q.fillStyle=t.F(d);q.fill();q.beginPath();q.ellipse(0,0,6,10,.25,0,7);q.fillStyle=t.F(c);q.fill();q.beginPath();q.ellipse(-2,2,3.4,7.5,.35,0,7);q.fillStyle=t.F(d);q.fill();q.beginPath();q.arc(3,-10,5.4,0,7);q.fillStyle=t.F(c);q.fill();q.beginPath();q.arc(4.6,-11,1.9,0,7);q.fillStyle='#fff';q.fill();q.beginPath();q.arc(5,-11,.9,0,7);q.fillStyle='#111';q.fill();q.beginPath();q.moveTo(7.6,-12.5);q.quadraticCurveTo(13.5,-10,8.6,-5.5);q.closePath();q.fillStyle=t.F('#37322e');q.fill();q.restore()};
 v(-34,-4,'#e53935','#1e88e5',-1);v(30,2,'#1e88e5','#fdd835',1);v(-4,-24,'#43a047','#e53935',1);v(16,-46,'#fdd835','#43a047',-1)};
E.iturm=t=>{t.schatten(.95);const B=t.top?[]:[0,1,2,3].map(i=>i*Math.PI/2);for(const w of B)t.lin(t.at(.85,w,0),t.at(.55,w,2.2),'#96683a',5);for(const h of [.7,1.45])for(const w of B){const r=.85-.3*h/2.2;t.lin(t.at(r,w,h),t.at(r,w+Math.PI/2,h),'#b9824a',3)}t.dreh([[2.2,.85],[2.32,.85]],'#a8743f');for(let i=0;i<8;i++)t.lin(t.at(.8,i*Math.PI/4,2.32),t.at(.8,i*Math.PI/4,2.62),'#7a5230',2.4);for(let i=0;i<8;i++)t.lin(t.at(.8,i*Math.PI/4,2.62),t.at(.8,(i+1)*Math.PI/4,2.62),'#7a5230',2.4);if(!t.top)for(const w of [.4,2,3.6,5.2])t.lin(t.at(.6,w,2.3),t.at(.6,w,3),'#96683a',3);t.dreh([[2.95,.95],[3.5,.05]],'#d3a544')};
E.iriff=t=>{t.schatten(2.3);t.ring(2.3,.2,'#ffffff');t.scheibe(.2,2.16,'#1f8fc4');t.scheibe(.2,1.5,'#33a7d8');const L=[],K=['#ff7043','#ec407a','#ffb300','#ab47bc','#26c6a5'];for(let i=0;i<12;i++){const w=i*2.4,r=.45+(i%4)*.4,x=r*Math.cos(w),y=r*Math.sin(w);L.push([x,y,(x,y)=>{const c=K[i%5];if(i%2)t.dreh([[.2,.2],[.5,.26],[.72,.14]],c,x,y);else for(const d of [-.16,0,.16])t.dreh([[.2,.05],[.7+d,.07],[.85+d,.03]],c,x+d,y-d)}])}t.innen(L);
 const m=t.mitte(1.15);for(const [x,y,c,k] of [[-40,8,'#ff9800',1],[22,-6,'#fdd835',-1],[-6,20,'#ff5fa2',1],[48,18,'#ff9800',-1]]){const q=t.ctx,X=m[0]+x*t.s,Y=m[1]+y*t.s,s=t.s;q.beginPath();q.ellipse(X,Y,8*s,5*s,0,0,7);q.moveTo(X-k*6*s,Y);q.lineTo(X-k*14*s,Y-5*s);q.lineTo(X-k*14*s,Y+5*s);q.closePath();q.fillStyle=t.F(c);q.fill();q.beginPath();q.arc(X+k*4*s,Y-1*s,1.2*s,0,7);q.fillStyle='#111';q.fill()}
 t.licht(m[0],m[1],t.a*2.2,.3);t.glas(2.24,2.1,12)};
const FELS=[[0,2.05],[.6,1.9],[1.3,1.55],[2,1.2],[2.5,.9],[2.6,.7]];
E.ifall=t=>{t.schatten(2.1);t.dreh(FELS,'#8f8a80',-.3,-.3);t.scheibe(2.6,.7,'#6fbf5b',-.3,-.3);t.scheibe(.04,1,'#d9cba5',1.05,1.05);t.scheibe(.05,.88,'#3fa9e0',1.05,1.05);
 if(!t.top){const L=[[2.62,-.3+.4],[2.5,.36],[1.3,.8],[.6,1.02],[.05,1.1]],P1=L.map(([h,k])=>t.mitte(h,k,k)),w=[10,12,15,17,20];for(const [q,c] of [[1,'#59bdea'],[.5,'#c9f0ff']]){t.flaeche([...P1.map((p,i)=>[p[0]-w[i]*q*t.s,p[1]]),...P1.map((p,i)=>[p[0]+w[i]*q*t.s,p[1]]).reverse()],c)}const p=P1[4];for(const [x,y,r] of [[-14,0,6],[0,3,8],[13,1,6]])kreis(t,[p[0]+x*t.s,p[1]+y*t.s],r,'#ffffff')}
 for(const [x,y] of [[-1.7,1.2],[1.4,-1.6]])krone(t,x,y,.25,.42,['#3f9a45','#358a3d','#4bab50'])};
E.ischatz=t=>{t.schatten(2.1);t.dreh([[0,2],[.7,1.9],[1.3,1.5],[1.8,.9],[2.05,.3]],'#7f7a86',-.2,-.2);t.dreh([[1.6,1.12],[1.95,.6],[2.1,.2]],'#6fbf5b',-.2,-.2);
 if(!t.top){const p=t.mitte(0,1.05,1.05),c=t.ctx,s=t.s,bog=(w,h,f)=>{c.beginPath();c.moveTo(p[0]-w*s,p[1]);c.lineTo(p[0]-w*s,p[1]-h*s);c.arc(p[0],p[1]-h*s,w*s,Math.PI,0);c.lineTo(p[0]+w*s,p[1]);c.closePath();c.fillStyle=t.F(f);c.fill()};bog(33,18,'#5d5866');bog(27,16,'#1e1b2b');c.beginPath();c.arc(p[0],p[1]-14*s,20*s,0,7);c.fillStyle='rgba(255,205,70,.35)';c.fill();
  const k=t.mitte(0,1.35,1.35),x=k[0],y=k[1],q=(a,b,w,h,f)=>{c.fillStyle=t.F(f);c.fillRect(x+a*s,y+b*s,w*s,h*s)};q(-17,-15,34,15,'#8a5a30');q(-17,-15,34,3,'#fdd835');q(-17,-28,34,9,'#a86c3a');q(-17,-21,34,2.5,'#fdd835');for(const [a,b,f] of [[-11,-16,'#ffd54f'],[-4,-18,'#ffca28'],[4,-18,'#ffd54f'],[11,-16,'#ffca28'],[0,-20,'#4dd0e1'],[-8,-19,'#ef5350'],[8,-19,'#66bb6a']])kreis(t,[x+a*s,y+b*s],4,f);q(-3,-12,6,7,'#fdd835');for(const [a,b] of [[-25,-2],[24,-1],[30,3],[-19,3]])kreis(t,[x+a*s,y+b*s],3,'#ffca28');t.licht(x,y-12*s,60*s,.7)}
 else t.scheibe(0,.5,'#ffca28',1.2,1.2)};

// ---------- Boot und Delfin vor der Küste ----------
function fahrt(sm,B,dt){
 const n=B.n||12;if(!sm.meer)sm.meer=[{k:'meer',a:'b',w:.7,v:.045},{k:'meer',a:'d',w:3.6,v:-.075}];
 for(const m of sm.meer){m.w+=m.v*dt*20/n;const L=linie(n,m.a==='b'?-2.6:-2),i=((m.w/(Math.PI*2))%1+1)%1*L.length,j=Math.floor(i),q=i-j,p=L[j%L.length],o=L[(j+1)%L.length];m.x=p[0]+(o[0]-p[0])*q;m.y=p[1]+(o[1]-p[1])*q;m.t=(m.t||0)+dt;m.d=0;m.z=0}
 return sm.meer;
}
function meer(ctx,P,m,vx,vy,s,night){
 const F=c=>night>.01?misch(c,.55*night):c,[x,y]=P(vx,vy,0),t={ctx,s,F};
 if(m.a==='b'){ctx.fillStyle='rgba(255,255,255,.55)';ctx.beginPath();ctx.ellipse(x,y+3*s,26*s,4*s,0,0,7);ctx.fill();segel(t,x,y+Math.sin(m.t*1.6)*1.2*s,.62)}
 else{const u=m.t%4;if(u>1.3)return;const k=u/1.3,h=Math.sin(k*Math.PI)*30*s,w=(k-.5)*1.7;ctx.save();ctx.translate(x+(k-.5)*46*s,y-h);ctx.rotate(w);ctx.fillStyle=F('#5f7f9a');ctx.beginPath();ctx.moveTo(-15*s,0);ctx.quadraticCurveTo(0,-11*s,15*s,0);ctx.lineTo(20*s,2*s);ctx.quadraticCurveTo(0,8*s,-15*s,1*s);ctx.lineTo(-22*s,5*s);ctx.lineTo(-20*s,-5*s);ctx.closePath();ctx.fill();ctx.beginPath();ctx.moveTo(-3*s,-5*s);ctx.lineTo(-6*s,-12*s);ctx.lineTo(4*s,-5*s);ctx.closePath();ctx.fill();ctx.restore();
  ctx.fillStyle='rgba(255,255,255,.8)';for(const d of [-20,20]){ctx.beginPath();ctx.ellipse(x+d*s,y+2*s,8*s,2.6*s,0,0,7);ctx.fill()}}
}
const misch=(c,t)=>{const a=parseInt(c.slice(1),16),m=(s,b)=>Math.round(((a>>s)&255)*(1-t)+b*t);return '#'+((1<<24)|(m(16,10)<<16)|(m(8,16)<<8)|m(0,52)).toString(16).slice(1)};

// ---------- Bilder: Strand mit Boot, Überfahrt ----------
function see(ctx,W,H,y0,t){
 const g=ctx.createLinearGradient(0,0,0,y0);g.addColorStop(0,'#6cc4f2');g.addColorStop(1,'#d9f3ff');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.beginPath();ctx.arc(W*.84,H*.2,Math.min(W,H)*.075,0,7);ctx.fillStyle='#ffd54f';ctx.fill();
 ctx.fillStyle='rgba(255,255,255,.9)';for(const [a,b,k] of [[.18,.16,1],[.5,.1,.7]]){const x=((a*W+t*6)%(W+160))-60,r=Math.min(W,H)*.045*k;for(const [d,e,q] of [[-1.3,.2,.8],[0,0,1.1],[1.3,.2,.8]]){ctx.beginPath();ctx.arc(x+d*r,b*H+e*r,q*r,0,7);ctx.fill()}}
 const m=ctx.createLinearGradient(0,y0,0,H);m.addColorStop(0,'#2b9bcf');m.addColorStop(1,'#1673a8');ctx.fillStyle=m;ctx.fillRect(0,y0,W,H-y0);
}
const wellen=(ctx,W,y,t,c)=>{ctx.strokeStyle=c;ctx.lineWidth=2.4;ctx.beginPath();for(let x=-40;x<W+40;x+=34){const q=x+(t*22)%34;ctx.moveTo(q,y);ctx.quadraticCurveTo(q+8,y-6,q+17,y)}ctx.stroke()};
function start(ctx,W,H,_a,_b,voll){
 see(ctx,W,H,H*.5,0);wellen(ctx,W,H*.6,0,'rgba(255,255,255,.4)');ctx.fillStyle='#4aa35a';ctx.beginPath();ctx.ellipse(W*.17,H*.505,W*.09,H*.09,0,Math.PI,0);ctx.fill();ctx.fillStyle='#8c6a55';ctx.beginPath();ctx.moveTo(W*.12,H*.44);ctx.lineTo(W*.155,H*.3);ctx.lineTo(W*.175,H*.3);ctx.lineTo(W*.215,H*.44);ctx.closePath();ctx.fill();
 ctx.fillStyle='#e9fbff';ctx.beginPath();ctx.ellipse(W/2,H*1.2,W*.8,H*.47,0,0,7);ctx.fill();ctx.fillStyle='#f2dfaa';ctx.beginPath();ctx.ellipse(W/2,H*1.22,W*.8,H*.47,0,0,7);ctx.fill();
 const s=Math.min(H/125,2.6),v=voll==null?1:voll,t={ctx,s,F:c=>c};segel(t,W/2,H*.88,1,v);
 if(voll!=null){const w=H*.09,hh=H*.42,x=W/2+62*s,y=H*.88-hh;ctx.fillStyle='#fff';ctx.fillRect(x,y,w,hh);ctx.fillStyle='#2f9e57';ctx.fillRect(x+2,y+2+(hh-4)*(1-v),w-4,(hh-4)*v);ctx.strokeStyle='#7a5230';ctx.lineWidth=2;ctx.strokeRect(x,y,w,hh)}
}
function flug(app,fertig){
 const c=document.createElement('canvas');c.className='mondflug';const an=()=>window.animOn&&!animOn(),txt=h('p',{className:'stars',role:'status',style:'text-align:center;font-size:1.3rem',textContent:an()?'Du bist auf der Insel angekommen!':'Leinen los!'}),b=btn(an()?'🏝️ Aussteigen':'Überspringen',fertig,an()?'pri':'');
 app.append(h('h1',{className:'nurlese',textContent:'Fahrt zur Insel'}),c,txt,b);let t0=0;
 const bild=ts=>{
  if(!c.isConnected)return;if(!t0)t0=ts;const t=an()?8.6:(ts-t0)/1000,W=c.clientWidth,H=c.clientHeight,d=Math.min(1.5,window.devicePixelRatio||1);if(c.width!==Math.round(W*d)||c.height!==Math.round(H*d)){c.width=Math.round(W*d);c.height=Math.round(H*d)}
  const x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);const y0=H*.5;see(x,W,H,y0,t);
  const k=Math.min(1,Math.max(0,(t-2)/6)),g=(.12+k*k*.88)*Math.min(W*.42,H*.36),ix=W*.68,F=(L,f)=>{x.beginPath();L.forEach((p,i)=>i?x.lineTo(ix+p[0]*g,y0+p[1]*g):x.moveTo(ix+p[0]*g,y0+p[1]*g));x.closePath();x.fillStyle=f;x.fill()};
  F([[-.5,-.12],[-.12,-.86],[.1,-.86],[.52,-.12]],'#8c6a55');F([[-.12,-.86],[.1,-.86],[.06,-.74],[-.02,-.62],[-.07,-.76]],'#ff7a1a');x.fillStyle='#4aa35a';x.beginPath();x.ellipse(ix,y0,g*.88,g*.3,0,Math.PI,0);x.fill();x.fillStyle='#f2dfaa';x.beginPath();x.ellipse(ix,y0,g,g*.13,0,0,7);x.fill();
  for(const q of [-.62,-.42,.45,.66]){x.strokeStyle='#96683a';x.lineWidth=Math.max(1,g*.03);x.beginPath();x.moveTo(ix+q*g,y0);x.quadraticCurveTo(ix+(q+.02)*g,y0-g*.2,ix+(q+.07)*g,y0-g*.4);x.stroke();x.fillStyle='#3aa552';for(const a of [-2.8,-2.1,-1.1,-.3]){x.beginPath();x.ellipse(ix+(q+.07)*g+Math.cos(a)*g*.1,y0-g*.4+Math.sin(a)*g*.05,g*.12,g*.032,a>-1.5?.45:-.45,0,7);x.fill()}}
  wellen(x,W,H*.58,t,'rgba(255,255,255,.35)');const s=Math.min(W/330,H/330),bx=W*(-.1+Math.min(1,t/7.8)*.46),by=H*.74+Math.sin(t*2.2)*6;x.save();x.translate(bx,by);x.rotate(Math.sin(t*1.7)*.05);segel({ctx:x,s,F:q=>q},0,0,1.25);x.restore();wellen(x,W,H*.77,-t*1.3,'rgba(255,255,255,.6)');wellen(x,W,H*.88,t*1.6,'rgba(255,255,255,.4)');
  const T=t<2?'Leinen los!':t<5.6?'Auf hoher See':t<8?'Land in Sicht!':'Du bist auf der Insel angekommen!';if(txt.textContent!==T)txt.textContent=T;
  if(an())return;if(t>9.2){fertig();return}requestAnimationFrame(bild)};
 requestAnimationFrame(bild);
}
const txt={id:'insel',e:'🏝️',titel:'Insel',name:'Meine Insel',std:'in_huette',weg:'inselweg',cat:'ih',deko:'iw',frei:'einen freien Platz an Land',boden:'🏝️ Land',derBoden:'Das Land',leute:'🛏️',nichts:'🛏️ Das sind die Schlafplätze für Gäste. Auf der Insel gibt es keine Steuern und keine Gehälter.',
 los:`Entdecke deine eigene Insel! Zuerst muss dein Boot fertig werden: Dafür brauchst du ${JE} neue richtige Antworten.`,start:'⛵ Boot bauen',warten:(z,r)=>`🔨 Dein Boot: ${z} von ${JE}. Noch ${r} neue richtige Antworten, dann geht es los.`,voll:'Dein Boot ist fertig. Alles bereit für die Fahrt!',ab:'⛵ Zur Insel fahren',
 kurz:z=>`⛵ Dein Boot für die Insel: ${z} von ${JE} Antworten.`,kurzVoll:'⛵ Dein Boot ist fertig! Fahr zur Insel.',alle:'🧭 Du hast alles entdeckt!'};
function anfang(){
 const b={};for(let x=9;x<17;x++)for(let y=5;y<13;y++){const e=Math.min(x-9,16-x,y-5,12-y);if(e<2)b[x+','+y+',0']=e?'holzweg':'inselweg'}
 for(const k of ['3,9,0','4,12,0','8,3,0','14,14,0','6,15,0'])b[k]='ipalme';return [b,[['in_vulkan',3,3],['in_boot',9,14]]];
}
window.Insel={JE,MAX:Math.max(...GEB.map(g=>g[2])),BL,SP,PREIS,GEB,NEED,BETT,txt,anfang,ist,land,boden,himmel,fahrt,meer,start,flug};
})();
