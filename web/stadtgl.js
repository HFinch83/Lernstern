// Stadt beim Drehen, Zoomen und Schieben mit dem Grafikchip zeichnen (WebGL 2). Benutzt von draw() in bauwelt.js.
// Alle Flächen der Stadt liegen einmal fertig im Speicher des Grafikchips (Netz, je Blickrichtung eins), die Muster stehen
// als kleine Kacheln auf einem großen Bild (Atlas). Je Bild ändert sich nur noch der Winkel.
// Kann das Gerät das nicht (alte Web-Ansicht, kein Grafikchip) oder ist es damit zu langsam, bleibt es bei der groben Zeichnung.
(function(){
const A=2048,K=48,RAND=4,F=9;   // Atlas, Kachel, Rand um die Kachel, Zahlen je Ecke
// Ecke: Ort im Bauplatz (x, y, z), Versatz im Bild (dx, dy, mal Zoom), Stelle im Atlas (u, v), Art, Vorrang in der Tiefe
// In den Kacheln der Seiten steckt schon die mittlere Schattierung −.24 (GLATT in bauwelt.js), daher die .76 unten.
// Art: 0 oben, 1 linke Seite, 2 rechte Seite, 3 Bild (Baum, Figur), 4 Licht (nur nachts), 5 fertig gemalt (Bild für Bewegliches)
const VS=`#version 300 es
layout(location=0)in vec3 p;layout(location=1)in vec2 d;layout(location=2)in vec2 t;layout(location=3)in vec2 a;
uniform vec4 w;uniform vec4 k;uniform vec4 g;uniform vec2 h;out vec2 T;flat out float I;out float H;
void main(){vec2 q=p.xy-g.x;float X=q.x*w.x-q.y*w.y,Y=q.x*w.y+q.y*w.x,s=k.z;
vec2 o=vec2(k.x+(X-Y)*g.y*s+d.x*s,k.y+(X+Y+2.*g.x)*g.z*s-p.z*g.w*s+d.y*s);
I=a.x;H=a.x==1.?w.z:a.x==2.?w.w:1.;T=t;gl_Position=vec4(o.x/h.x*2.-1.,1.-o.y/h.y*2.,-(X+Y+a.y)/(g.x*2.+12.),1.);}`;
const FS=`#version 300 es
precision mediump float;in vec2 T;flat in float I;in float H;uniform sampler2D M,N;uniform float q;out vec4 c;
void main(){vec4 a=texture(M,T),b=texture(N,T);
if(I==5.)c=b;else if(I==4.)c=a*q;else if(I==3.)c=vec4(a.rgb*(1.-.6*q),a.a);
else c=vec4(a.rgb*H*(1.-.6*q)+vec3(.039,.063,.204)*.6*q*a.a,a.a);}`;
let G=null,aus=0,verloren=0;
function neu(){
 const cv=document.createElement('canvas'),gl=cv.getContext('webgl2',{alpha:true,antialias:true,depth:true,stencil:false,premultipliedAlpha:true,failIfMajorPerformanceCaveat:true});
 if(!gl||gl.getParameter(gl.MAX_TEXTURE_SIZE)<A)return null;
 const pr=gl.createProgram();for(const [t,s] of [[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);gl.attachShader(pr,x)}
 gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return null;
 gl.useProgram(pr);const U={};for(const n of ['w','k','g','h','q','M','N'])U[n]=gl.getUniformLocation(pr,n);gl.uniform1i(U.M,0);gl.uniform1i(U.N,1);
 gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.clearColor(0,0,0,0);gl.depthFunc(gl.LEQUAL);
 const g={cv,gl,U,netz:[],st:[],tex:{},frei:[],kach:new Map(),neueK:0,zeit:0,viele:0};
 const an=gl.getExtension('EXT_texture_filter_anisotropic');   // flach liegende Muster bleiben schärfer
 const textur=(mip,max)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);if(mip&&an)gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,4);if(max)gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAX_LEVEL,max);return t};
 g.tex={atlas:textur(1,3),boden:[textur(1),textur(1)],dyn:textur(0)};
 const bild=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
 g.atlas=bild(A,A);g.ax=g.atlas.getContext('2d');g.dyn=bild(1024,256);g.dx=g.dyn.getContext('2d');
 // Puffer mit vier Ecken je Fläche, die Reihenfolge der Dreiecke ist immer gleich
 const ib=gl.createBuffer();let ibn=0;
 const ecken=n=>{if(n<=ibn)return;ibn=Math.max(n,ibn*2,4096);const L=new Uint32Array(ibn*6);for(let i=0,j=0;i<ibn;i++){const e=i*4;L[j++]=e;L[j++]=e+1;L[j++]=e+2;L[j++]=e;L[j++]=e+2;L[j++]=e+3}gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,L,gl.STATIC_DRAW)};
 const puffer=()=>{const vao=gl.createVertexArray(),b=gl.createBuffer();gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);
  [[3,0],[2,3],[2,5],[2,7]].forEach(([n,o],i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,F*4,o*4)});return {vao,b}};
 g.fuell=(p,data,art)=>{gl.bindVertexArray(p.vao);gl.bindBuffer(gl.ARRAY_BUFFER,p.b);gl.bufferData(gl.ARRAY_BUFFER,data,art);ecken(data.length/F/4)};
 g.puffer=puffer;g.lose=puffer();
 cv.addEventListener('webglcontextlost',()=>{cv.remove();if(G===g)G=null;if(++verloren>3)aus=1});
 return g;
}
function hol(){if(aus)return null;if(!G){try{G=neu()}catch(e){G=null}if(!G)aus=1}return G}
function wegNetz(g){for(const N of g.netz)if(N&&N.p){g.gl.deleteVertexArray(N.p.vao);g.gl.deleteBuffer(N.p.b)}g.netz=[]}
// Platz auf dem Atlas suchen: Reihen gleicher Höhe
function platz(g,w,h){
 let R=g.frei.find(r=>r.h===h&&r.x+w<=A);
 if(!R){const y=g.frei.reduce((a,r)=>Math.max(a,r.y+r.h),0);if(y+h>A){g.voll=1;return null}g.frei.push(R={y,h,x:0})}
 const o=[R.x,R.y];R.x+=w;return o;
}
// Kachel mit Muster. mal(ctx,x,y) zeichnet K × K Punkte ab x,y; rand = Farbe um die Kachel, damit beim Verkleinern nichts durchscheint
function kachel(g,key,rand,mal){
 let u=g.kach.get(key);if(u)return u;const o=platz(g,K+2*RAND,K+2*RAND);if(!o)return null;
 const x=g.ax,X=o[0]+RAND,Y=o[1]+RAND;x.save();x.beginPath();x.rect(o[0],o[1],K+2*RAND,K+2*RAND);x.clip();if(rand){x.fillStyle=rand;x.fillRect(o[0],o[1],K+2*RAND,K+2*RAND);x.clearRect(X,Y,K,K)}mal(x,X,Y);x.restore();
 g.kach.set(key,u=[X/A,Y/A,(X+K)/A,(Y+K)/A]);g.neueK=1;return u;
}
// Freistehendes Bild (Baum, Figur). mal(ctx) zeichnet mit der linken oberen Ecke bei (0,0)
function bild(g,key,w,h,mal){
 let u=g.kach.get(key);if(u)return u;const hh=h>96?192:96,o=platz(g,w+8,hh+8);if(!o)return null;
 const x=g.ax;x.save();x.beginPath();x.rect(o[0],o[1],w+8,h+8);x.clip();x.translate(o[0]+4,o[1]+4);mal(x);x.restore();
 g.kach.set(key,u=[(o[0]+4)/A,(o[1]+4)/A,(o[0]+4+w)/A,(o[1]+4+h)/A]);g.neueK=1;return u;
}
// Wachsende Liste von Ecken
function liste(){let a=new Float32Array(F*4*512),n=0;return {
 ecke(x,y,z,dx,dy,u,v,art,vor){if(n+F>a.length){const b=new Float32Array(a.length*2);b.set(a);a=b}a[n]=x;a[n+1]=y;a[n+2]=z;a[n+3]=dx;a[n+4]=dy;a[n+5]=u;a[n+6]=v;a[n+7]=art;a[n+8]=vor;n+=F},
 dazu(b){while(n+b.length>a.length){const c=new Float32Array(a.length*2);c.set(a);a=c}a.set(b,n);n+=b.length},
 leer(){n=0},get n(){return n},daten(){return a.subarray(0,n)}}}
// Fläche o + a·u + b·v aus dem Bauplatz, U = Stelle im Atlas, R = Ausschnitt der Fläche
function flaeche(L,o,a,b,U,art,vor,R){
 const [r0,r1,r2,r3]=R||[0,0,1,1],q=(u,v,s,t)=>L.ecke(o[0]+(a[0]-o[0])*u+(b[0]-o[0])*v,o[1]+(a[1]-o[1])*u+(b[1]-o[1])*v,o[2]+(a[2]-o[2])*u+(b[2]-o[2])*v,0,0,s,t,art,vor);
 q(r0,r1,U[0],U[1]);q(r2,r1,U[2],U[1]);q(r2,r3,U[2],U[3]);q(r0,r3,U[0],U[3]);
}
// Aufrechtes Bild am Punkt x,y,z: l, t, w, h in Bildpunkten bei Zoom 1
function steh(L,x,y,z,l,t,w,h,U,art,vor){
 L.ecke(x,y,z,l,t,U[0],U[1],art,vor);L.ecke(x,y,z,l+w,t,U[2],U[1],art,vor);L.ecke(x,y,z,l+w,t+h,U[2],U[3],art,vor);L.ecke(x,y,z,l,t+h,U[0],U[3],art,vor);
}
const lose=liste();
// c: {W,H,dpr,px,py,s,cos,sin,n,k1,k2,night,TW,TH,BH, netz, bo (Bodenbilder), eck (ihre Ecken), misch (sortiert: Ecken), dyn, oben (Schilder), licht (Lichtscheine)}
function zeig(g,c){
 const {gl,U,cv}=g,W=Math.round(c.W*c.dpr),H=Math.round(c.H*c.dpr);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}
 const T=g.tex,laden=(t,b,e,mip)=>{gl.activeTexture(gl.TEXTURE0+e);gl.bindTexture(gl.TEXTURE_2D,t);if(b){gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,b);if(mip)gl.generateMipmap(gl.TEXTURE_2D)}};
 if(g.bo!==c.bo){g.bo=c.bo;c.bo.forEach((b,i)=>laden(T.boden[i],b,0,1))}
 laden(T.dyn,c.dyn?g.dyn:g.dynDa?null:g.dyn,1);g.dynDa=1;
 gl.viewport(0,0,W,H);gl.depthMask(true);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 gl.uniform4f(U.w,c.cos,c.sin,(1+c.k1)/.76,(1+c.k2)/.76);gl.uniform4f(U.k,c.px,c.py,c.s,0);gl.uniform4f(U.g,c.n/2,c.TW/2,c.TH/2,c.BH);gl.uniform2f(U.h,c.W,c.H);gl.uniform1f(U.q,c.night);
 // Lose Flächen dieses Bildes: Boden, Rand, Durchsichtiges und Bewegliches von hinten nach vorne, Lichtscheine
 const L=lose,n=c.n,dz=.4,[e0,e1,e2,e3]=c.eck;L.leer();
 for(const z of [0,.11]){L.ecke(...e0,z,0,0,0,0,0,0);L.ecke(...e1,z,0,0,1,0,0,0);L.ecke(...e2,z,0,0,1,1,0,0);L.ecke(...e3,z,0,0,0,1,0,0)}
 flaeche(L,[0,n,0],[n,n,0],[0,n,-dz],c.erde,1,0);flaeche(L,[n,n,0],[n,0,0],[n,n,-dz],c.erde,2,0);
 for(const m of c.misch)L.dazu(m);const nm=L.n/F/4-4;
 for(const m of c.oben)L.dazu(m);const no=c.oben.length;
 for(const m of c.licht)L.dazu(m);const nl=c.licht.length;
 g.fuell(g.lose,L.daten(),gl.STREAM_DRAW);
 const teil=(von,zahl)=>zahl&&gl.drawElements(gl.TRIANGLES,zahl*6,gl.UNSIGNED_INT,von*24);
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.disable(gl.DEPTH_TEST);
 laden(T.boden[0],null,0);teil(0,1);laden(T.atlas,null,0);teil(2,2);laden(T.boden[1],null,0);teil(1,1);laden(T.atlas,null,0);
 const N=c.netz;gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.bindVertexArray(N.p.vao);teil(0,N.fest);
 gl.enable(gl.BLEND);gl.depthMask(false);if(c.night>.05)teil(N.fest,N.hell);
 gl.bindVertexArray(g.lose.vao);teil(4,nm);
 gl.disable(gl.DEPTH_TEST);if(nl){gl.blendFunc(gl.ONE,gl.ONE);teil(4+nm+no,nl);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)}teil(4+nm,no);
}
// Ebene über der Zeichenfläche c zeigen (true = gerade erst eingeblendet) und wieder ausblenden
function auf(g,c){
 const v=g.cv,q=v.style,k=[c.offsetLeft,c.offsetTop,c.clientWidth,c.clientHeight].join();if(v.parentNode===c.parentNode&&g.ort===k&&!q.display)return false;
 if(v.parentNode!==c.parentNode)c.after(v);g.ort=k;q.cssText=`position:absolute;margin:0;pointer-events:none;left:${c.offsetLeft}px;top:${c.offsetTop}px;width:${c.clientWidth}px;height:${c.clientHeight}px;border-radius:${getComputedStyle(c).borderTopLeftRadius}`;v.setAttribute('aria-hidden','true');return true;
}
function ab(c){if(G&&G.cv.parentNode===c.parentNode&&!G.cv.style.display)G.cv.style.display='none'}
// Netz fertig: Flächen und neue Kacheln an den Grafikchip geben
function fertig(g,r,fest,hell,rest){
 const N=Object.assign({p:g.puffer(),fest:fest.n/F/4,hell:hell.n/F/4},rest);fest.dazu(hell.daten().slice());g.fuell(N.p,fest.daten(),g.gl.STATIC_DRAW);
 if(g.neueK){g.neueK=0;const gl=g.gl;gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,g.tex.atlas);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,g.atlas);gl.generateMipmap(gl.TEXTURE_2D)}
 return g.netz[r]=N;
}
// Gehört das Netz noch zu dieser Stadt? st = alles, wovon ihr Aussehen abhängt
function stand(g,st){
 if(g.st.length===st.length&&st.every((v,i)=>v===g.st[i]))return;
 g.st=st;wegNetz(g);g.bau=null;g.bo=g.boB=null;if(g.voll){g.voll=0;g.frei=[];g.kach.clear();g.ax.clearRect(0,0,A,A)}
}
// false = zu langsam auf diesem Gerät, dann ab jetzt wieder die grobe Zeichnung. ms = Abstand zum letzten Bild beim Drehen
function takt(g,ms){if(ms>400)return true;g.zeit=g.viele?g.zeit*.85+ms*.15:ms;if(++g.viele>20&&g.zeit>130){aus=1;wegNetz(g);g.cv.remove();G=null;return false}return true}
window.StadtGL={hol,stand,kachel,bild,liste,flaeche,steh,zeig,fertig,takt,auf,ab,da:r=>!!(G&&G.netz[r]),neu:()=>{if(G)wegNetz(G)}};
})();
