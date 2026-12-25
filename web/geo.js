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
const geoShape6=()=>{const n=pick(Object.keys(SHAPES6)),o=SHAPES6[n];return mc('Welcher Name passt am genauesten zu diesem Viereck?',n,o.w,o.why,figure(o.p,{},'Viereck'))};
const geoVol=()=>{const a=R(2,9),b=R(2,6),c=R(2,7);return num2('Wie groß ist das Volumen des Quaders in cm³?',a*b*c,`V = a · b · c = ${a} · ${b} · ${c} = ${a*b*c} cm³`,cuboid(a,b,c,[`a = ${a} cm`,`b = ${b} cm`,`c = ${c} cm`],'Quader'))};
const geoCube=()=>{const a=R(2,10);return num2('Wie groß ist das Volumen des Würfels in cm³?',a*a*a,`V = a · a · a = ${a} · ${a} · ${a} = ${a*a*a} cm³`,cuboid(a,a,a,[`a = ${a} cm`,'',''],'Würfel'))};
const geoSurf=()=>{const a=R(2,8),b=R(2,5),c=R(2,6),o=2*(a*b+a*c+b*c);return num2('Wie groß ist die Oberfläche des Quaders in cm²?',o,`O = 2 · (a·b + a·c + b·c) = 2 · (${a*b} + ${a*c} + ${b*c}) = ${o} cm²`,cuboid(a,b,c,[`a = ${a} cm`,`b = ${b} cm`,`c = ${c} cm`],'Quader'))};
const geoVolH=()=>{const a=R(2,8),b=R(2,5),c=R(2,7);return num2(`Der Quader hat ein Volumen von ${a*b*c} cm³. Wie hoch ist er (in cm)?`,c,`V = a · b · c, also c = V : (a · b) = ${a*b*c} : ${a*b} = ${c} cm`,cuboid(a,b,c,[`a = ${a} cm`,`b = ${b} cm`,'c = ?'],'Quader'))};

// ---------- Klasse 3 ----------
function ngon(n,r=1,rot=90){return Array.from({length:n},(_,i)=>{const a=(rot+360*i/n)*Math.PI/180;return [r*Math.cos(a),r*Math.sin(a)]})}
const circleSvg=()=>svg(`<circle cx="160" cy="110" r="78" ${ST.fill}/>`,'Kreis');
const SHAPES3={Dreieck:()=>figure([[0,0],[5,0],[2,4]],{},'Figur'),Quadrat:()=>figure(SHAPES6.Quadrat.p,{},'Figur'),Rechteck:()=>figure(SHAPES6.Rechteck.p,{},'Figur'),Kreis:circleSvg,Fünfeck:()=>figure(ngon(5),{},'Figur'),Sechseck:()=>figure(ngon(6),{},'Figur')};
const geoShape3=()=>{const n=pick(Object.keys(SHAPES3)),w=mix(Object.keys(SHAPES3).filter(x=>x!==n)).slice(0,2);
 return mc('Welcher Name passt am genauesten zu dieser Form?',n,w,{Dreieck:'3 Ecken und 3 Seiten.',Quadrat:'4 gleich lange Seiten und 4 rechte Winkel.',Rechteck:'4 rechte Winkel, aber nicht alle Seiten gleich lang.',Kreis:'Rund, ohne Ecken.',Fünfeck:'5 Ecken und 5 Seiten.',Sechseck:'6 Ecken und 6 Seiten.'}[n],SHAPES3[n]())};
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
const geoBody=()=>{const n=pick(Object.keys(BODY)),w=mix(Object.keys(BODY).filter(x=>x!==n)).slice(0,2);return mc('Welcher Name passt am genauesten zu diesem Körper?',n,w,BODYWHY[n],BODY[n]())};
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


// ---------- Ergänzt nach dem Abgleich mit dem Bildungsplan BW ----------
// Säulendiagramm: names und vals gleich lang, jede Linie steht für step
function chart(names,vals,step){
 const x0=46,y0=184,top=Math.max(...vals)/step+1,u=(y0-16)/top,w=(GW-x0-10)/names.length;let b='';
 for(let i=0;i<=top;i++)b+=seg([x0,y0-i*u],[GW-8,y0-i*u],ST.grid)+txt([x0-8,y0-i*u],i*step,'end',13);
 vals.forEach((v,i)=>{const h=v/step*u;b+=`<rect x="${fx(x0+i*w+w*.2)}" y="${fx(y0-h)}" width="${fx(w*.6)}" height="${fx(h)}" ${ST.fill2}/>`+txt([x0+(i+.5)*w,y0+18],names[i],'middle',13)});
 return svg(b+seg([x0,y0],[GW-8,y0]),'Säulendiagramm');
}
const few=(a,n)=>mix(a).slice(0,n);
const distinct=(n,lo,hi)=>{const s=new Set();while(s.size<n)s.add(R(lo,hi));return [...s]};

// Klasse 3
const n3={
 zufall:geoAdd(3,
  ()=>{const [r,b]=distinct(2,2,9),big=r>b?'rot':'blau',sm=r>b?'blau':'rot';return mc(`Im Beutel sind ${r} rote und ${b} blaue Kugeln. Du ziehst eine, ohne hinzusehen. Welche Farbe ist wahrscheinlicher?`,big,[sm,'beide gleich'],`Von ${big} gibt es mehr Kugeln.`)},
  ()=>{const [q,a,why]=pick([['Du würfelst mit einem normalen Würfel eine 7.','unmöglich','Auf dem Würfel stehen nur 1 bis 6.'],['Du würfelst mit einem normalen Würfel eine 4.','möglich','Die 4 kann kommen, muss aber nicht.'],['Du würfelst mit einem normalen Würfel eine Zahl kleiner als 7.','sicher','Alle Zahlen von 1 bis 6 sind kleiner als 7.'],['Im Beutel sind nur rote Kugeln. Du ziehst eine rote.','sicher','Es gibt keine andere Farbe.'],['Im Beutel sind nur rote Kugeln. Du ziehst eine blaue.','unmöglich','Es ist keine blaue Kugel im Beutel.'],['Im Beutel sind rote und blaue Kugeln. Du ziehst eine blaue.','möglich','Es kann auch eine rote kommen.'],['Du wirfst eine Münze und sie zeigt Kopf.','möglich','Es kann auch Zahl kommen.']]);return mc(`${q} Das ist …`,a,['sicher','möglich','unmöglich'].filter(x=>x!==a),why)}),
 daten:geoAdd(3,
  ()=>{const n=few(['Hund','Katze','Vogel','Fisch','Hase'],4),v=distinct(4,1,8),i=R(0,3);return num2(`Welche Tiere mögen die Kinder am liebsten? Wie viele Kinder wählten „${n[i]}“?`,v[i],`Geh von der Säule „${n[i]}“ nach links zur Zahl: ${v[i]}.`,chart(n,v,1))},
  ()=>{const n=['Mo','Di','Mi','Do'],v=distinct(4,1,8),[i,j]=distinct(2,0,3),hi=v[i]>v[j]?i:j,lo=hi===i?j:i;return num2(`So viele Bücher wurden ausgeliehen. Wie viele waren es am ${n[hi]} mehr als am ${n[lo]}?`,v[hi]-v[lo],`${v[hi]} − ${v[lo]} = ${v[hi]-v[lo]}`,chart(n,v,1))}),
 sym:geoAdd(3,
  ()=>{const [p,n,why]=pick([[SHAPES6.Quadrat.p,4,'Das Quadrat hat 4: senkrecht, waagerecht und zwei schräge.'],[SHAPES6.Rechteck.p,2,'Das Rechteck hat 2: senkrecht und waagerecht. Schräg passt es beim Falten nicht aufeinander.'],[[[0,0],[4,0],[2,5]],1,'Nur eine: von der Spitze gerade nach unten.'],[SHAPES6.Drachen.p,1,'Nur eine: von der oberen zur unteren Ecke.'],[ngon(3),3,'Von jeder Ecke geht eine zur Mitte der Seite gegenüber.']]);return num2('Wie viele Spiegelachsen (Faltlinien) hat diese Figur?',n,why,figure(p,{},'Figur'))}),
 gr:mAdd(3,
  ()=>{const l=R(2,9);return num(`${l} l = ? ml`,l*1000,'1 l = 1000 ml')},
  ()=>{const k=R(2,9);return num(`${k} km = ? m`,k*1000,'1 km = 1000 m')},
  ()=>{const c=R(2,30);return num(`${c} cm = ? mm`,c*10,'1 cm = 10 mm')},
  ()=>{const [t,a,w]=pick([['Ein halber Liter = ? ml',500,'1000 ml : 2 = 500 ml'],['Ein halbes Kilogramm = ? g',500,'1000 g : 2 = 500 g'],['Eine Viertelstunde = ? min',15,'60 min : 4 = 15 min'],['Eine halbe Stunde = ? min',30,'60 min : 2 = 30 min'],['Eine Dreiviertelstunde = ? min',45,'3 · 15 min = 45 min'],['Ein Viertelliter = ? ml',250,'1000 ml : 4 = 250 ml'],['Ein halber Meter = ? cm',50,'100 cm : 2 = 50 cm']]);return num(t,a,w)}),
 ub:mAdd(3,
  ()=>{const a=R(11,49)*10+pick([-3,-2,-1,1,2,3]),b=R(11,39)*10+pick([-3,-2,-1,1,2,3]),x=Math.round(a/10)*10,y=Math.round(b/10)*10;return num(`Überschlage: ${a} + ${b}. Runde beide Zahlen zuerst auf Zehner.`,x+y,`${x} + ${y} = ${x+y}`)},
  ()=>{const n=R(101,949),z=Math.round(n/100)*100;return num(`Runde ${n} auf Hunderter.`,z,'Schau auf die Zehner: Ab 5 rundet man auf.')},
  ()=>{const a=R(3,9),b=R(12,49),z=Math.floor(b/10)*10;return num(`${a} · ${b} = ?`,a*b,`Zerlege: ${a} · ${z} = ${a*z} und ${a} · ${b-z} = ${a*(b-z)}. Zusammen ${a*b}.`)},
  ()=>{const [a,b]=distinct(2,2,5);return num(`Du hast ${a} T-Shirts und ${b} Hosen. Wie viele verschiedene Kombinationen gibt es?`,a*b,`Zu jedem T-Shirt passen ${b} Hosen: ${a} · ${b} = ${a*b}`)})};
Object.assign(MT[3],{'Zufall und Wahrscheinlichkeit':n3.zufall,'📊 Diagramme lesen':n3.daten,'📐 Spiegelachsen':n3.sym,'Liter, Kilometer und halbe Größen':n3.gr,'Überschlag, Zerlegen und Kombinieren':n3.ub});

// Klasse 6
const circ=(lab,full)=>svg(`<circle cx="160" cy="110" r="85" ${ST.fill}/><circle cx="160" cy="110" r="3.5" style="fill:var(--ink)"/>`+seg([full?75:160,110],[245,110])+txt([full?160:202,94],lab),'Kreis');
const tri3=(al,be)=>{const r=Math.PI/180,t=Math.sin(be*r)/Math.sin((al+be)*r);return [[0,0],[1,0],[t*Math.cos(al*r),t*Math.sin(al*r)]]};
const n6={
 kreis:geoAdd(6,
  ()=>{const d=R(2,20);return num2('Wie lang ist der Umfang des Kreises in cm? Rechne mit π = 3,14.',rd(d*3.14),`u = π · d = 3,14 · ${d} = ${dz(rd(d*3.14))} cm`,circ(`d = ${d} cm`,true))},
  ()=>{const r=R(2,10);return num2('Wie lang ist der Umfang des Kreises in cm? Rechne mit π = 3,14.',rd(2*r*3.14),`u = 2 · π · r = 2 · 3,14 · ${r} = ${dz(rd(2*r*3.14))} cm`,circ(`r = ${r} cm`))},
  ()=>{const r=R(1,10);return num2('Wie groß ist der Flächeninhalt des Kreises in cm²? Rechne mit π = 3,14.',rd(r*r*3.14),`A = π · r · r = 3,14 · ${r*r} = ${dz(rd(r*r*3.14))} cm²`,circ(`r = ${r} cm`))}),
 koord:geoAdd(6,
  ()=>{const x=R(0,8),y=R(0,6),k=R(0,1),s=24,ox=70,oy=184;let b='';
   for(let i=0;i<=8;i++)b+=seg([ox+i*s,oy],[ox+i*s,oy-6*s],ST.grid)+txt([ox+i*s,oy+14],i,'middle',12);
   for(let j=0;j<=6;j++)b+=seg([ox,oy-j*s],[ox+8*s,oy-j*s],ST.grid)+(j?txt([ox-12,oy-j*s],j,'middle',12):'');
   b+=seg([ox,oy],[ox+8*s+14,oy])+seg([ox,oy],[ox,oy-6*s-14])+txt([ox+8*s+24,oy],'x')+txt([ox,oy-6*s-25],'y')+`<circle cx="${ox+x*s}" cy="${oy-y*s}" r="6" style="fill:var(--acc);stroke:var(--ink);stroke-width:2"/>`+txt([ox+x*s+14,oy-y*s-12],'P');
   return num2(`Welche ${k?'y':'x'}-Koordinate hat der Punkt P?`,k?y:x,`P(${x} | ${y}). Zuerst ${x} nach rechts (x), dann ${y} nach oben (y).`,svg(b,'Koordinatensystem mit Punkt P'))},
  ()=>{const [p,n,w]=pick([[SHAPES6.Quadrat.p,4,'2 durch die Seitenmitten, 2 durch die Ecken.'],[SHAPES6.Rechteck.p,2,'Nur die Geraden durch die Seitenmitten, nicht die Diagonalen.'],[SHAPES6.Raute.p,2,'Die beiden Diagonalen.'],[SHAPES6.Parallelogramm.p,0,'Keine. Es ist nur punktsymmetrisch.'],[SHAPES6.Drachen.p,1,'Nur eine Diagonale.'],[ngon(3),3,'Von jeder Ecke durch die Mitte der Seite gegenüber.'],[ngon(5),5,'Von jeder Ecke eine.'],[ngon(6),6,'3 durch die Ecken, 3 durch die Seitenmitten.']]);return num2('Wie viele Symmetrieachsen hat diese Figur?',n,w,figure(p,{},'Figur'))},
  ()=>{const [n,al,be]=pick([['spitzwinklig',65,50],['spitzwinklig',72,58],['rechtwinklig',90,35],['rechtwinklig',90,50],['stumpfwinklig',120,30],['stumpfwinklig',28,110]]);return mc('Was für ein Dreieck ist das?',n,['spitzwinklig','rechtwinklig','stumpfwinklig'].filter(x=>x!==n),`Die Winkel sind ${al}°, ${be}° und ${180-al-be}°. Der größte Winkel entscheidet.`,figure(tri3(al,be),{},'Dreieck'))}),
 bruch:mAdd(6,
  ()=>{const a=R(1,5),b=R(a+1,7),c=R(1,5),d=R(c+1,7);return num(`${a}/${b} · ${c}/${d} = ?/${b*d} (nicht kürzen)`,a*c,`Zähler mal Zähler, Nenner mal Nenner: ${a} · ${c} = ${a*c}`)},
  ()=>{const a=R(1,5),b=R(a+1,8),c=R(1,5),d=R(c+1,8);return num(`${a}/${b} : ${c}/${d} = ?/${b*c} (nicht kürzen)`,a*d,`Mal den Kehrwert: ${a}/${b} · ${d}/${c}. Zähler: ${a} · ${d} = ${a*d}`)},
  ()=>{const n=R(2,6),b=R(3,9),a=R(1,b-1);return num(`${n} · ${a}/${b} = ?/${b} (nicht kürzen)`,n*a,`Nur der Zähler wird mal ${n} genommen.`)},
  ()=>{const b=R(2,9),g=R(1,6),r=R(1,b-1);return num(`Schreibe als Bruch: ${g} ${r}/${b} = ?/${b}`,g*b+r,`${g} Ganze sind ${g*b}/${b}, dazu ${r}/${b}.`)}),
 mst:mAdd(6,
  ()=>{const c=R(2,12),m=pick([[10000,100,'100 m'],[25000,250,'250 m'],[50000,500,'500 m']]);return num(`Maßstab 1 : ${m[0]}. Auf der Karte sind es ${c} cm. Wie viele Meter sind es in echt?`,c*m[1],`1 cm entspricht ${m[2]}, also ${c} · ${m[1]} m = ${c*m[1]} m`)},
  ()=>{const [p,q]=pick([[2,6],[3,4],[4,6],[2,9],[3,8],[6,4],[5,6],[8,3]]),t=p*q,n=pick([2,3,4,6].filter(x=>t%x===0&&x!==p));return num(`${p} Maler brauchen ${q} Stunden. Wie viele Stunden brauchen ${n} Maler, wenn alle gleich schnell arbeiten?`,t/n,`Antiproportional: 1 Maler braucht ${p} · ${q} = ${t} Stunden, dann : ${n}.`)},
  ()=>{const v=R(4,12)*10,h=R(2,5);return num(`Ein Zug fährt immer gleich schnell: in 1 Stunde ${v} km. Wie weit kommt er in ${h} Stunden (in km)?`,v*h,`Proportional: ${h} · ${v} km = ${v*h} km`)}),
 term:mAdd(6,
  ()=>{const a=R(2,9),b=R(2,12),c=R(2,12);return num(`${a} · (${b} + ${c}) = ?`,a*(b+c),`Klammer zuerst: ${b} + ${c} = ${b+c}`)},
  ()=>{const b=R(2,9),c=R(2,9),a=b*c+R(1,30);return num(`${a} − ${b} · ${c} = ?`,a-b*c,`Punkt vor Strich: ${b} · ${c} = ${b*c}`)},
  ()=>{const [b,e]=pick([[2,3],[2,4],[2,5],[2,6],[3,3],[3,4],[4,3],[5,3],[10,3],[10,4]]);return num(`${b}${'³⁴⁵⁶'[e-3]} = ?`,b**e,`${Array(e).fill(b).join(' · ')} = ${b**e}`)},
  ()=>{const z=R(1010,98990);return num(`Runde ${dz(z/1000)} auf Zehntel.`,Math.floor(z/100+.5)/10,'Schau auf die Hundertstel: Ab 5 rundet man auf.')}),
 daten:geoAdd(6,
  ()=>{const n=['A','B','C','D'],v=distinct(4,1,8).map(x=>5*x),i=R(0,3);return num2(`Wie viele Stimmen bekam Vorschlag ${n[i]}?`,v[i],`Die Säule ${n[i]} endet bei ${v[i]}.`,chart(n,v,5))},
  ()=>{let v;do v=Array.from({length:4},()=>R(1,8));while(v.reduce((a,b)=>a+b)!==20);const n=['Bus','Rad','Fuß','Auto'],i=R(0,3);return num2(`20 Kinder wurden gefragt, wie sie zur Schule kommen. Wie viel Prozent wählten „${n[i]}“?`,v[i]*5,`${v[i]} von 20 = ${v[i]}/20 = ${v[i]*5}/100 = ${v[i]*5} %`,chart(n,v,1))},
  ()=>{const P=[11,13,17,19,23,29,31,37,41,43,47],Z=[15,21,25,27,33,35,39,45,49,51],p=String(pick(P)),w=few(Z,2).map(String);return mc('Welche Zahl ist eine Primzahl?',p,w,`${p} ist nur durch 1 und sich selbst teilbar.`)})};
Object.assign(MT[6],{'📐 Kreis':n6.kreis,'📐 Koordinaten, Symmetrie, Dreiecke':n6.koord,'Brüche mal und geteilt':n6.bruch,'Maßstab, proportional, antiproportional':n6.mst,'Klammern, Potenzen, Runden':n6.term,'📊 Diagramme und Primzahlen':n6.daten});


// Klasse 6: ergänzt nach dem Bildungsplan Sekundarstufe I (Realschule)
const roman=n=>{let s='';for(const [v,r] of [[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']])while(n>=v){s+=r;n-=v}return s};
const r6={
 zahl:mAdd(6,
  ()=>{const n=R(4,399);return num(`Römische Zahl: ${roman(n)} = ?`,n,'I = 1, V = 5, X = 10, L = 50, C = 100. Steht eine kleinere Zahl vor einer größeren, zieht man sie ab.')},
  ()=>{const a=R(12,99),b=R(12,99),z=Math.floor(b/10)*10;return num(`${a} · ${b} = ?`,a*b,b%10?`${a} · ${z} = ${a*z} und ${a} · ${b%10} = ${a*(b%10)}. Zusammen ${a*b}.`:`${a} · ${b/10} = ${a*b/10}, dann mal 10.`)},
  ()=>{const d=R(3,9),c=R(112,989);return num(`${d*c} : ${d} = ?`,c,`Probe: ${c} · ${d} = ${d*c}`)}),
 wort:mAdd(6,
  ()=>{const a=R(3,12),b=R(3,12),[w,v,z]=pick([['Produkt',a*b,'·'],['Summe',a+b,'+']]);return num(`Berechne ${w==='Summe'?'die':'das'} ${w} aus ${a} und ${b}.`,v,`${w}: ${a} ${z} ${b} = ${v}`)},
  ()=>{const b=R(3,12),c=R(3,12);return num(`Berechne den Quotienten aus ${b*c} und ${b}.`,c,`Quotient heißt geteilt: ${b*c} : ${b} = ${c}`)},
  ()=>{const a=R(3,40),b=R(5,60);return num(`Ich denke mir eine Zahl und addiere ${a}. Das Ergebnis ist ${a+b}. Wie heißt die Zahl?`,b,`Rückwärts rechnen: ${a+b} − ${a} = ${b}`)}),
 proz:mAdd(6,
  ()=>{const [z,n]=pick([[1,2],[1,4],[3,4],[1,5],[2,5],[3,5],[4,5],[1,10],[3,10],[7,10],[9,10],[1,20],[3,20],[1,25],[1,50]]);return num(`${z}/${n} = ? %`,z*100/n,`Auf Hundertstel erweitern: ${z}/${n} = ${z*100/n}/100`)},
  ()=>{const p=R(1,99);return num(`Schreibe ${p} % als Dezimalzahl.`,rd(p/100),`${p} % = ${p}/100 = ${dz(rd(p/100))}`)}),
 netz:geoAdd(6,
  ()=>{const [n,a,why]=pick([['Zylinder','2 Kreise und 1 Rechteck','Das Rechteck wird um die Kreise gerollt.'],['Würfel','6 gleich große Quadrate','Alle Flächen eines Würfels sind gleich.'],['Quader','6 Rechtecke, je 2 gleich','Gegenüberliegende Flächen sind gleich groß.'],['Pyramide','1 Viereck und 4 Dreiecke','Die Dreiecke treffen sich oben in der Spitze.']]);
   return mc(`Aus welchen Flächen besteht das Netz? Der Körper ist ein${n==='Pyramide'?'e':''} ${n}.`,a,few(['2 Kreise und 1 Rechteck','6 gleich große Quadrate','1 Viereck und 4 Dreiecke','2 Dreiecke und 3 Rechtecke'].filter(x=>x!==a),2),why,BODY[n]())})};
Object.assign(MT[6],{'Römische Zahlen und schriftlich rechnen':r6.zahl,'Fachwörter und Zahlenrätsel':r6.wort,'Bruch, Dezimalzahl, Prozent':r6.proz,'📐 Körper und Netze':r6.netz});
