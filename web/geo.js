// Geometrie mit Bildern. Jedes Bild wird als SVG aus den Zahlen der Aufgabe gezeichnet,
// deshalb passen Bild und Aufgabe immer zusammen. Längen sind maßstabsgetreu (Quader als Schrägbild).
const GW=320,GH=220;
const fx=v=>(Math.round(v*10)/10).toFixed(1);
const pstr=ps=>ps.map(p=>fx(p[0])+','+fx(p[1])).join(' ');
const ST={
 fill:'style="fill:var(--acc);fill-opacity:.18;stroke:var(--ink);stroke-width:2.5;stroke-linejoin:round"',
 fill2:'style="fill:var(--acc);fill-opacity:.32;stroke:var(--ink);stroke-width:2.5;stroke-linejoin:round"',
 line:'style="stroke:var(--ink);stroke-width:2.5;fill:none;stroke-linecap:round"',
 thin:'style="stroke:var(--ink);stroke-width:1.6;fill:none"',
 dash:'style="stroke:var(--mut);stroke-width:2;stroke-dasharray:6 5;fill:none"',
 grid:'style="stroke:var(--line);stroke-width:1.2;fill:none"'};
const svg=(body,label,W=GW,H=GH)=>`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">${body}</svg>`;
const poly=(ps,st=ST.fill)=>`<polygon points="${pstr(ps)}" ${st}/>`;
const seg=(a,b,st=ST.line)=>`<line x1="${fx(a[0])}" y1="${fx(a[1])}" x2="${fx(b[0])}" y2="${fx(b[1])}" ${st}/>`;
const pl=(ps,st=ST.line)=>`<polyline points="${pstr(ps)}" ${st}/>`;
const txt=(p,t,anc='middle',size=15)=>`<text x="${fx(p[0])}" y="${fx(p[1])}" text-anchor="${anc}" dominant-baseline="middle" style="fill:var(--ink);font:700 ${size}px system-ui,sans-serif;paint-order:stroke;stroke:var(--card);stroke-width:5px;stroke-linejoin:round">${t}</text>`;
// Punkte in Einheiten (y nach oben) auf die Zeichenfläche bringen
function fit(pts,px=62,py=34,W=GW,H=GH){
 const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
 const s=Math.min((W-2*px)/((x1-x0)||1),(H-2*py)/((y1-y0)||1)),ox=(W-(x1-x0)*s)/2,oy=(H-(y1-y0)*s)/2;
 return p=>[ox+(p[0]-x0)*s,H-oy-(p[1]-y0)*s];
}
const unit=(a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;return [dx/l,dy/l]};
const add=(p,v,k=1)=>[p[0]+v[0]*k,p[1]+v[1]*k];
const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
// Beschriftung neben einer Kante, außen (Punkte auf dem Bildschirm, Figur gegen den Uhrzeigersinn in Einheiten)
function edgeLbl(a,b,t,k=16){
 const [dx,dy]=unit(a,b),n=[-dy,dx],anc=n[0]>.6?'start':n[0]<-.6?'end':'middle';
 return txt(add(mid(a,b),n,anc==='middle'?k:k-6),t,anc);
}
const rightMark=(c,p1,p2,s=11)=>{const u=unit(c,p1),v=unit(c,p2);return pl([add(c,u,s),add(add(c,u,s),v,s),add(c,v,s)],ST.thin)};
function arc(c,a1,a2,r){const ps=[];for(let i=0;i<=20;i++){const a=(a1+(a2-a1)*i/20)*Math.PI/180;ps.push([c[0]+r*Math.cos(a),c[1]-r*Math.sin(a)])}return pl(ps,ST.thin)}
// Vieleck mit Kantenbeschriftungen: labels = {Kantennummer: Text}
function figure(pts,labels,label,extra){
 const P=fit(pts.concat(extra?.pts||[])),ps=pts.map(P);let b=poly(ps);
 for(const i in labels)b+=edgeLbl(ps[i],ps[(+i+1)%ps.length],labels[i]);
 if(extra)b+=extra.draw(P);
 return svg(b,label);
}
// Quader als Schrägbild (Tiefe unter 45°, halb so lang gezeichnet)
function cuboid(a,b,c,lab,label){
 const k=[b*.5*Math.SQRT1_2,b*.5*Math.SQRT1_2],F=[[0,0],[a,0],[a,c],[0,c]],B=F.map(p=>add(p,k));
 const P=fit(F.concat(B),74,30),f=F.map(P),bk=B.map(P);
 let s=seg(bk[0],bk[1],ST.dash)+seg(bk[0],bk[3],ST.dash)+seg(bk[0],f[0],ST.dash);
 s+=poly([f[3],f[2],bk[2],bk[3]],ST.fill2)+poly([f[1],bk[1],bk[2],f[2]],ST.fill2)+poly(f);
 if(lab){s+=edgeLbl(f[0],f[1],lab[0])+txt(add(mid(f[1],bk[1]),[10,8]),lab[1],'start')+edgeLbl(f[3],f[0],lab[2])}
 return svg(s,label);
}
const num2=(q,a,why,fig)=>Object.assign(num(q,a,why),{fig});
const mc=(q,a,wrong,why,fig)=>({q,a,why,opts:mix([a,...wrong]),fig});
const pick=a=>a[R(0,a.length-1)];

// ---------- Klasse 6 ----------
const geoRect=()=>{const a=R(3,12),b=R(2,8),fig=figure([[0,0],[a,0],[a,b],[0,b]],{0:`${a} cm`,1:`${b} cm`},`Rechteck ${a} cm mal ${b} cm`);
 return R(0,1)?num2('Wie groß ist der Flächeninhalt des Rechtecks in cm²?',a*b,`A = a · b = ${a} · ${b} = ${a*b} cm²`,fig)
 :num2('Wie lang ist der Umfang des Rechtecks in cm?',2*(a+b),`u = 2 · a + 2 · b = 2 · ${a} + 2 · ${b} = ${2*(a+b)} cm`,fig)};
const geoTri=()=>{const g=2*R(2,5),h=R(3,7),t=g*R(25,75)/100,foot=[t,0];
 const fig=figure([[0,0],[g,0],[t,h]],{0:`g = ${g} cm`},`Dreieck mit Grundseite ${g} cm und Höhe ${h} cm`,{draw:P=>seg(P([t,h]),P(foot),ST.dash)+rightMark(P(foot),P([t,h]),P([g,0]),9)+txt(add(P(mid([t,h],foot)),[8,0]),`h = ${h} cm`,'start')});
 return num2('Wie groß ist der Flächeninhalt des Dreiecks in cm²?',g*h/2,`A = g · h : 2 = ${g} · ${h} : 2 = ${g*h/2} cm²`,fig)};
const geoPar=()=>{const g=R(4,9),h=R(3,6),d=R(1,3);
 const fig=figure([[0,0],[g,0],[g+d,h],[d,h]],{0:`g = ${g} cm`},`Parallelogramm mit Grundseite ${g} cm und Höhe ${h} cm`,{draw:P=>seg(P([d,h]),P([d,0]),ST.dash)+rightMark(P([d,0]),P([d,h]),P([g,0]),9)+txt(add(P([d,h/2]),[8,0]),`h = ${h} cm`,'start')});
 return num2('Wie groß ist der Flächeninhalt des Parallelogramms in cm²?',g*h,`A = g · h = ${g} · ${h} = ${g*h} cm². Schneide links das Dreieck ab und setze es rechts an: Es entsteht ein Rechteck.`,fig)};
const geoTrap=()=>{const a=R(5,10),c=R(2,a-2),d=R(0,a-c);let h=R(3,6);if((a+c)*h%2)h++;const x=d+c/2;
 const fig=figure([[0,0],[a,0],[d+c,h],[d,h]],{0:`a = ${a} cm`,2:`c = ${c} cm`},`Trapez mit a = ${a} cm, c = ${c} cm und Höhe ${h} cm`,{draw:P=>seg(P([x,h]),P([x,0]),ST.dash)+rightMark(P([x,0]),P([x,h]),P([a,0]),9)+txt(add(P([x,h/2]),[8,0]),`h = ${h} cm`,'start')});
 return num2('Wie groß ist der Flächeninhalt des Trapezes in cm²?',(a+c)*h/2,`A = (a + c) · h : 2 = (${a} + ${c}) · ${h} : 2 = ${(a+c)*h/2} cm²`,fig)};
const geoL=()=>{const W=R(6,11),H=R(5,9),w=R(2,W-3),h=R(2,H-2);
 const fig=figure([[0,0],[W,0],[W,H-h],[W-w,H-h],[W-w,H],[0,H]],{0:`${W} cm`,2:`${w} cm`,3:`${h} cm`,5:`${H} cm`},`Zusammengesetzte Fläche`);
 return num2('Wie groß ist die Fläche in cm²?',W*H-w*h,`Großes Rechteck: ${W} · ${H} = ${W*H} cm². Davon fehlt oben rechts ${w} · ${h} = ${w*h} cm². ${W*H} − ${w*h} = ${W*H-w*h} cm²`,fig)};
const geoAngle=()=>{const kind=R(0,2),th=[R(25,75),90,R(105,160)][kind],V=[70,165],r=150,e1=[V[0]+r*.95,V[1]],e2=[V[0]+r*Math.cos(th*Math.PI/180),V[1]-r*Math.sin(th*Math.PI/180)];
 let s=seg(V,e1)+seg(V,e2)+(th===90?rightMark(V,e1,e2,22):arc(V,0,th,34))+`<circle cx="${V[0]}" cy="${V[1]}" r="4" style="fill:var(--ink)"/>`;
 const n=['spitzer Winkel','rechter Winkel','stumpfer Winkel'];
 return mc('Was für ein Winkel ist das?',n[kind],n.filter((_,i)=>i!==kind),'Spitz: kleiner als 90°. Recht: genau 90°. Stumpf: zwischen 90° und 180°.',svg(s,'Winkel'))};
const geoNeben=()=>{const a=R(25,155),V=[160,160],r=120,e=[V[0]+r*Math.cos(a*Math.PI/180),V[1]-r*Math.sin(a*Math.PI/180)],bis=(x,rr)=>[V[0]+rr*Math.cos(x*Math.PI/180),V[1]-rr*Math.sin(x*Math.PI/180)];
 const s=seg([15,160],[305,160])+seg(V,e)+arc(V,0,a,30)+arc(V,a,180,40)+txt(bis(a/2,58),`${a}°`)+txt(bis((a+180)/2,64),'?');
 return num2('Wie groß ist der Winkel mit dem Fragezeichen (in Grad)?',180-a,`Nebenwinkel ergeben zusammen 180°: 180° − ${a}° = ${180-a}°`,svg(s,'Nebenwinkel'))};
const geoTriAngle=()=>{const al=R(35,85),be=R(35,Math.min(85,145-al)),rad=Math.PI/180,t=Math.sin(be*rad)/Math.sin((al+be)*rad),C=[t*Math.cos(al*rad),t*Math.sin(al*rad)];
 const fig=figure([[0,0],[1,0],C],{},'Dreieck mit zwei bekannten Winkeln',{draw:P=>{const A=P([0,0]),B=P([1,0]),c=P(C),u=(p,x,k)=>[p[0]+k*Math.cos(x*rad),p[1]-k*Math.sin(x*rad)];
  const ga=Math.atan2(-(A[1]-c[1]),A[0]-c[0])/rad,gb=Math.atan2(-(B[1]-c[1]),B[0]-c[0])/rad;
  return arc(A,0,al,26)+arc(B,180-be,180,26)+txt(u(A,al/2,46),`${al}°`)+txt(u(B,180-be/2,46),`${be}°`)+txt(u(c,(ga+gb)/2,34),'?')}});
 return num2('Wie groß ist der Winkel mit dem Fragezeichen (in Grad)?',180-al-be,`Die Winkelsumme im Dreieck ist 180°: 180° − ${al}° − ${be}° = ${180-al-be}°`,fig)};
const SHAPES6={
 Quadrat:{p:[[0,0],[4,0],[4,4],[0,4]],w:['Rechteck','Raute'],why:'Vier gleich lange Seiten und vier rechte Winkel.'},
 Rechteck:{p:[[0,0],[6.5,0],[6.5,3.5],[0,3.5]],w:['Quadrat','Parallelogramm'],why:'Vier rechte Winkel, gegenüberliegende Seiten gleich lang.'},
 Raute:{p:[[0,0],[4,0],[6,3.46],[2,3.46]],w:['Quadrat','Parallelogramm'],why:'Vier gleich lange Seiten, aber keine rechten Winkel.'},
 Parallelogramm:{p:[[0,0],[5.5,0],[7,3],[1.5,3]],w:['Rechteck','Trapez'],why:'Gegenüberliegende Seiten sind parallel und gleich lang.'},
 Trapez:{p:[[0,0],[7,0],[5,3],[1.5,3]],w:['Parallelogramm','Drachen'],why:'Nur zwei Seiten sind zueinander parallel.'},
 Drachen:{p:[[0,3],[2,0],[4,3],[2,4.3]],w:['Raute','Trapez'],why:'Zwei Paare gleich langer Nachbarseiten, eine Symmetrieachse.'}};
const geoShape6=()=>{const n=pick(Object.keys(SHAPES6)),o=SHAPES6[n];return mc('Wie heißt dieses Viereck?',n,o.w,o.why,figure(o.p,{},'Viereck'))};
const geoVol=()=>{const a=R(2,9),b=R(2,6),c=R(2,7);return num2('Wie groß ist das Volumen des Quaders in cm³?',a*b*c,`V = a · b · c = ${a} · ${b} · ${c} = ${a*b*c} cm³`,cuboid(a,b,c,[`a = ${a} cm`,`b = ${b} cm`,`c = ${c} cm`],'Quader'))};
const geoCube=()=>{const a=R(2,10);return num2('Wie groß ist das Volumen des Würfels in cm³?',a*a*a,`V = a · a · a = ${a} · ${a} · ${a} = ${a*a*a} cm³`,cuboid(a,a,a,[`a = ${a} cm`,'',''],'Würfel'))};
const geoSurf=()=>{const a=R(2,8),b=R(2,5),c=R(2,6),o=2*(a*b+a*c+b*c);return num2('Wie groß ist die Oberfläche des Quaders in cm²?',o,`O = 2 · (a·b + a·c + b·c) = 2 · (${a*b} + ${a*c} + ${b*c}) = ${o} cm²`,cuboid(a,b,c,[`a = ${a} cm`,`b = ${b} cm`,`c = ${c} cm`],'Quader'))};
const geoVolH=()=>{const a=R(2,8),b=R(2,5),c=R(2,7);return num2(`Der Quader hat ein Volumen von ${a*b*c} cm³. Wie hoch ist er (in cm)?`,c,`V = a · b · c, also c = V : (a · b) = ${a*b*c} : ${a*b} = ${c} cm`,cuboid(a,b,c,[`a = ${a} cm`,`b = ${b} cm`,'c = ?'],'Quader'))};

// ---------- Klasse 3 ----------
function ngon(n,r=1,rot=90){return Array.from({length:n},(_,i)=>{const a=(rot+360*i/n)*Math.PI/180;return [r*Math.cos(a),r*Math.sin(a)]})}
const circleSvg=()=>svg(`<circle cx="160" cy="110" r="78" ${ST.fill}/>`,'Kreis');
const SHAPES3={Dreieck:()=>figure([[0,0],[5,0],[2,4]],{},'Figur'),Quadrat:()=>figure(SHAPES6.Quadrat.p,{},'Figur'),Rechteck:()=>figure(SHAPES6.Rechteck.p,{},'Figur'),Kreis:circleSvg,Fünfeck:()=>figure(ngon(5),{},'Figur'),Sechseck:()=>figure(ngon(6),{},'Figur')};
const geoShape3=()=>{const n=pick(Object.keys(SHAPES3)),w=mix(Object.keys(SHAPES3).filter(x=>x!==n)).slice(0,2);
 return mc('Wie heißt diese Form?',n,w,{Dreieck:'3 Ecken und 3 Seiten.',Quadrat:'4 gleich lange Seiten und 4 rechte Winkel.',Rechteck:'4 rechte Winkel, aber nicht alle Seiten gleich lang.',Kreis:'Rund, ohne Ecken.',Fünfeck:'5 Ecken und 5 Seiten.',Sechseck:'6 Ecken und 6 Seiten.'}[n],SHAPES3[n]())};
// Körper
function ellipse(cx,cy,rx,ry,front=true,back=true,stF=ST.line,stB=ST.dash){
 return (back?`<path d="M${cx-rx},${cy} A${rx},${ry} 0 0 1 ${cx+rx},${cy}" ${stB}/>`:'')+(front?`<path d="M${cx-rx},${cy} A${rx},${ry} 0 0 0 ${cx+rx},${cy}" ${stF}/>`:'');
}
const BODY={
 Würfel:()=>cuboid(4,4,4,null,'Körper'),
 Quader:()=>cuboid(7,3,3,null,'Körper'),
 Kugel:()=>svg(`<circle cx="160" cy="110" r="80" ${ST.fill}/>`+ellipse(160,110,80,22),'Körper'),
 Zylinder:()=>svg(`<path d="M105,50 L105,170 A55,16 0 0 0 215,170 L215,50 Z" ${ST.fill}/>`+ellipse(160,170,55,16,false,true)+`<ellipse cx="160" cy="50" rx="55" ry="16" ${ST.fill2}/>`,'Körper'),
 Kegel:()=>svg(`<path d="M160,25 L100,175 A60,17 0 0 0 220,175 Z" ${ST.fill}/>`+ellipse(160,175,60,17,false,true),'Körper'),
 Pyramide:()=>{const b=[[95,185],[205,185],[245,150],[135,150]],t=[170,30];return svg(poly([b[0],b[1],t])+poly([b[1],b[2],t],ST.fill2)+seg(b[3],b[0],ST.dash)+seg(b[3],b[2],ST.dash)+seg(b[3],t,ST.dash),'Körper')}};
const BODYWHY={Würfel:'6 gleich große quadratische Flächen.',Quader:'6 rechteckige Flächen, wie eine Schachtel.',Kugel:'Ganz rund, wie ein Ball.',Zylinder:'2 runde Flächen oben und unten, wie eine Dose.',Kegel:'Unten rund, oben eine Spitze, wie eine Eistüte.',Pyramide:'Unten ein Viereck, die Seiten treffen sich oben in einer Spitze.'};
const geoBody=()=>{const n=pick(Object.keys(BODY)),w=mix(Object.keys(BODY).filter(x=>x!==n)).slice(0,2);return mc('Wie heißt dieser Körper?',n,w,BODYWHY[n],BODY[n]())};
const geoBodyCount=()=>{const n=pick(['Würfel','Quader','Pyramide']),k=R(0,2),d={Würfel:[8,12,6],Quader:[8,12,6],Pyramide:[5,8,5]}[n],w=['Ecken','Kanten','Flächen'][k];
 return num2(`Wie viele ${w} hat dieser ${n}?`,d[k],`Ein ${n} hat ${d[0]} Ecken, ${d[1]} Kanten und ${d[2]} Flächen. Die gestrichelten Linien sind hinten versteckt.`,BODY[n]())};
const geoCorners=()=>{const n=R(3,8),p=ngon(n,1,R(0,60)).map(([x,y])=>{const f=.8+Math.random()*.35;return [x*f,y*f]});
 return num2('Wie viele Ecken hat diese Figur?',n,`Zähle die Ecken einzeln. Es sind ${n}. Eine Figur hat genauso viele Seiten wie Ecken.`,figure(p,{},'Figur mit Ecken'))};
// Kästchenpapier: cells = Liste [x,y] gefärbter Kästchen
function gridSvg(cells){
 const C=10,Rw=6,s=26,ox=(GW-C*s)/2,oy=(GH-Rw*s)/2;let b='';
 for(const [x,y] of cells)b+=`<rect x="${ox+x*s}" y="${oy+y*s}" width="${s}" height="${s}" style="fill:var(--acc);fill-opacity:.45"/>`;
 for(let i=0;i<=C;i++)b+=seg([ox+i*s,oy],[ox+i*s,oy+Rw*s],ST.grid);
 for(let j=0;j<=Rw;j++)b+=seg([ox,oy+j*s],[ox+C*s,oy+j*s],ST.grid);
 return {b,ox,oy,s};
}
const rectCells=(x,y,w,h)=>{const o=[];for(let i=0;i<w;i++)for(let j=0;j<h;j++)o.push([x+i,y+j]);return o};
const geoGridArea=()=>{const w=R(2,6),h=R(2,4),x=R(0,9-w),y=R(0,5-h);let cells=rectCells(x,y,w,h);
 if(R(0,1)&&x+w<10){const w2=R(1,Math.min(3,10-x-w)),h2=R(1,h-1);cells=cells.concat(rectCells(x+w,y+h-h2,w2,h2))}
 const g=gridSvg(cells);
 return num2('Wie viele Kästchen ist die blaue Fläche groß?',cells.length,`Zähle Reihe für Reihe. Es sind ${cells.length} Kästchen.`,svg(g.b,'Fläche auf Kästchenpapier'))};
const geoGridPeri=()=>{const w=R(2,7),h=R(1,4),x=R(0,10-w),y=R(0,6-h),g=gridSvg(rectCells(x,y,w,h));
 const b=g.b+`<rect x="${g.ox+x*g.s}" y="${g.oy+y*g.s}" width="${w*g.s}" height="${h*g.s}" style="fill:none;stroke:var(--ink);stroke-width:3"/>`;
 return num2('Jedes Kästchen ist 1 cm lang. Wie lang ist der Rand (Umfang) der Fläche in cm?',2*(w+h),`Oben und unten je ${w} cm, links und rechts je ${h} cm: ${w} + ${h} + ${w} + ${h} = ${2*(w+h)} cm`,svg(b,'Rechteck auf Kästchenpapier'))};

// Einbauen: Bild-Aufgaben ersetzen die alten Text-Aufgaben zu Fläche und Dreieckswinkeln
const geoAdd=(cl,...fs)=>fs.map(f=>{f.fig=true;return M[cl].push(f)-1});
for(const [i,f] of [[4,geoTriAngle],[6,geoRect],[7,geoTri]]){f.fig=true;M[6][i]=f}
const g6=geoAdd(6,geoPar,geoTrap,geoL,geoShape6,geoAngle,geoNeben,geoVol,geoCube,geoSurf,geoVolH);
delete MT[6]['Flächeninhalt'];
Object.assign(MT[6],{'📐 Vierecke und Winkel':[g6[3],g6[4],g6[5],4],'📐 Fläche und Umfang':[6,7,g6[0],g6[1],g6[2]],'📐 Volumen und Oberfläche':[g6[6],g6[7],g6[8],g6[9]]});
const g3=geoAdd(3,geoShape3,geoBody,geoBodyCount,geoCorners,geoGridArea,geoGridPeri);
Object.assign(MT[3],{'📐 Formen und Körper':[g3[0],g3[1],g3[2],g3[3]],'📐 Kästchen und Umfang':[g3[4],g3[5]]});
