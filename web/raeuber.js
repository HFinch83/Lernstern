// Die Räuber der Stadt: drei lustige Figuren, selbst entworfen, ohne Ähnlichkeit zu Filmfiguren.
// bauwelt.js holt sich hier Werte, Namen und Zeichnung. id: s Marvin (klein), l Harri (lang und dünn), g Valdmort (der schlimmste).
(function(){
// max = so viele Münzen versteckt er höchstens, q = so viele richtige Antworten vertreiben ihn, week = nur einmal in 7 Tagen
const ART={
 s:{name:'Marvin',max:5,q:3,txt:'Klein und tollpatschig. Er stolpert über seine eigenen Füße.'},
 l:{name:'Harri',max:5,q:3,txt:'Lang und dünn. Er schleicht auf Zehenspitzen.'},
 g:{name:'Valdmort',max:10,q:5,week:1,txt:'Der schlimmste von allen! Seine Fledermaus heißt Flatterfritz.'}};
const art=k=>ART[k]||ART.s;

// ---------- Zeichnen ----------
// x/y = Füße, k = Größe (die Figur ist 25 bis 42 k hoch), t = Zeit, caught = gefangen
function draw(ctx,id,x,y,k,t,caught){
 ctx.save();ctx.translate(x,y);ctx.scale(k,k);
 const R=(a,b,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(a,b,w,h)},C=(a,b,r,c)=>{ctx.beginPath();ctx.arc(a,b,r,0,7);ctx.fillStyle=c;ctx.fill()};
 const G=(pts,c)=>{ctx.beginPath();pts.forEach(([a,b],i)=>i?ctx.lineTo(a,b):ctx.moveTo(a,b));ctx.closePath();ctx.fillStyle=c;ctx.fill()};
 const L=(a,b,c,d,w,s)=>{ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.lineWidth=w;ctx.lineCap='round';ctx.strokeStyle=s;ctx.stroke()};
 const eyes=(a,b,r,d)=>{for(const i of [-1,1]){C(a+i*d,b,r,'#fff');C(a+i*d+r*.25,b+r*.1,r*.5,'#111')}};
 const sack=(a,b,r)=>{C(a,b,r,'#a1683a');G([[a-r*.45,b-r*1.35],[a+r*.45,b-r*1.35],[a+r*.2,b-r*.7],[a-r*.2,b-r*.7]],'#8a5630');C(a,b+r*.1,r*.42,'#ffd54f')};
 const go=caught?0:1;let top=30;
 if(id==='l'){   // lang und dünn: schleicht mit großen, langsamen Schritten
  const w=Math.sin(t/230)*3*go,v=Math.abs(Math.cos(t/230))*.8*go;top=43;
  L(-1.2,-15,-1.2+w,-.8,2,'#4e342e');L(1.2,-15,1.2-w,-.8,2,'#4e342e');R(-2.4+w,-1.6,4.4,1.6,'#3e2723');R(0-w,-1.6,4.4,1.6,'#3e2723');
  ctx.translate(0,-v);
  for(let i=0;i<7;i++)R(-3,-29.5+i*2.1,6,2.15,i%2?'#fff3d6':'#2e9e6b');
  L(2.4,-27.5,8,-23,1.7,'#2e9e6b');L(8,-23,7,-29+w*.3,1.7,'#2e9e6b');C(7,-30+w*.3,1.6,'#fff');   // Hand mit Handschuh horcht
  L(-2.4,-27.5,-6.5,-21,1.7,'#2e9e6b');sack(-7.5,-17,3.3);
  R(-1,-31.5,2,2.4,'#f1c27d');ctx.beginPath();ctx.ellipse(0,-34.4,2.9,3.9,0,0,7);ctx.fillStyle='#f1c27d';ctx.fill();
  R(-3.1,-36.6,6.2,2.2,'#4a2c6b');eyes(0,-35.5,.8,1.35);L(1,-33.6,4.4,-32.9,1.2,'#e0a45c');   // lange Nase
  R(-3.6,-39,7.2,1.3,'#7b4bb0');G([[-2.7,-39],[2.7,-39],[2,-41.6],[-2.6,-41.2]],'#8e5cc4');L(-2,-41,-4.6,-44,.7,'#ffd54f');
 }else if(id==='g'){   // groß, mit Umhang, Zylinder und Fledermaus; mehr albern als gruselig
  const w=Math.sin(t/170)*1.6*go,s=Math.sin(t/260)*1.4;top=48;
  G([[-5,-25],[5,-25],[10+s,-1.5],[6.5+s,-3],[3.5,-1],[0,-3],[-3.5,-1],[-6.5+s,-3],[-10+s,-1.5]],'#4a1f6e');
  R(-3.4+w,-5,2.8,5,'#1f1530');R(.6-w,-5,2.8,5,'#1f1530');G([[-3+w,0],[-5.6+w,-1.6],[-2+w,-2]],'#c62828');G([[3.4-w,0],[6.6-w,-1.6],[2-w,-2]],'#c62828');
  G([[-4.6,-25],[4.6,-25],[4.2,-4.5],[-4.2,-4.5]],'#2b1b45');R(-1.9,-24,3.8,14,'#e9e3f5');for(const b of [-20,-16.5,-13])C(0,b,.65,'#ffb300');
  G([[-3,-24.6],[0,-22.6],[-3,-20.8]],'#e53935');G([[3,-24.6],[0,-22.6],[3,-20.8]],'#e53935');   // Fliege
  G([[-5,-24],[-8.4,-32],[-3,-27]],'#7a35ad');G([[5,-24],[8.4,-32],[3,-27]],'#7a35ad');
  L(4.6,-21,9.5,-17,2,'#2b1b45');C(9.8,-16.6,1.5,'#fff');sack(10.5,-11.5,4.4);
  C(0,-30,4.9,'#cfe0b4');C(-4.9,-30,1.2,'#cfe0b4');C(4.9,-30,1.2,'#cfe0b4');
  eyes(0,-31,1.35,2);ctx.beginPath();ctx.arc(2,-31,2,0,7);ctx.strokeStyle='#ffc107';ctx.lineWidth=.6;ctx.stroke();L(4,-31,5.6,-25,.4,'#ffc107');
  L(-3.6,-34,-1,-32.9,.9,'#2b1b45');L(3.6,-34,1,-32.9,.9,'#2b1b45');C(0,-28.9,1.5,'#ef7d5a');   // dicke Knollennase
  ctx.beginPath();ctx.arc(0,-28,2.6,.35,Math.PI-.35);ctx.closePath();ctx.fillStyle='#7b1e3a';ctx.fill();R(.5,-27.2,1.1,1.2,'#fff');
  ctx.beginPath();ctx.moveTo(0,-27.7);ctx.quadraticCurveTo(-3.5,-26.3,-5.4,-28.8);ctx.moveTo(0,-27.7);ctx.quadraticCurveTo(3.5,-26.3,5.4,-28.8);ctx.lineWidth=.9;ctx.strokeStyle='#2b1b45';ctx.stroke();
  R(-6.2,-35.2,12.4,1.3,'#22163a');G([[-3.8,-35],[3.8,-35],[4.4,-42.5],[-4.4,-42.5]],'#22163a');R(-3.9,-37,7.8,1.7,'#e53935');
  if(!caught){const a=t/700,bx=Math.cos(a)*9-2,by=-43+Math.sin(a*2)*2,f=Math.sin(t/70)*2;G([[bx,by],[bx-4.5,by-1.5-f],[bx-3.4,by+1.2]],'#5b3a80');G([[bx,by],[bx+4.5,by-1.5-f],[bx+3.4,by+1.2]],'#5b3a80');C(bx,by,1.5,'#6d4a94');C(bx-.6,by-.2,.4,'#fff');C(bx+.6,by-.2,.4,'#fff')}
 }else{   // klein und rund, stolpert dauernd
  const w=Math.sin(t/80)*2.6*go,trip=go*Math.max(0,Math.sin(t/900)-.8)*5;top=27;ctx.rotate(Math.sin(t/160)*.07*go+trip*.28);
  R(-4.2+w,-4.6,3,3.4,'#37598c');R(1.2-w,-4.6,3,3.4,'#37598c');R(-5+w,-1.8,4.6,1.8,'#e53935');R(.8-w,-1.8,4.6,1.8,'#fdd835');   // zwei verschiedene Schuhe
  ctx.save();ctx.beginPath();ctx.ellipse(0,-9.4,6.6,6,0,0,7);ctx.clip();for(let i=0;i<6;i++)R(-7,-15.5+i*2.1,14,2.15,i%2?'#fafafa':'#2a6fc9');ctx.restore();
  sack(7.4,-8.5,3.8);if(go){const f=t/600%1;C(9.5+f*2,-4.5+f*f*4,1.1,'#ffd54f')}   // Münze fällt aus dem Sack
  L(-5,-11.5,-8.4,-13.5-w*.6,2,'#2a6fc9');C(-8.8,-14-w*.6,1.4,'#ffcc99');
  C(0,-18.4,4.8,'#ffcc99');R(-4.9,-20.3,9.8,2.9,'#1f2b38');eyes(0,-18.9,1.25,1.9);C(0,-16.6,1.1,'#f28b6b');
  ctx.beginPath();ctx.arc(.4,-15.4,1.3,0,Math.PI);ctx.fillStyle='#8c2f39';ctx.fill();
  ctx.beginPath();ctx.arc(0,-20.4,5,Math.PI,0);ctx.closePath();ctx.fillStyle='#fb8c00';ctx.fill();R(-5.3,-21.3,10.6,1.7,'#ef6c00');C(3.4,-25.4,1.6,'#fff3e0');   // zu große Mütze
 }
 if(caught)for(let i=0;i<3;i++){const a=t/300+i*2.1;ctx.fillStyle='#ffd54f';ctx.font='6px sans-serif';ctx.fillText('★',Math.cos(a)*7-2,-top-2+Math.sin(a)*2)}
 ctx.restore();
}
// Bild für die Auswahl, z = Breite und Höhe in Punkten
function bild(id,z){const c=document.createElement('canvas'),d=2;c.width=c.height=z*d;c.style.cssText=`width:${z}px;height:${z}px;display:block;margin:0 auto`;draw(c.getContext('2d'),id,z*d/2,z*d*.97,z*d/52,400);return c}
window.Raub={IDS:['s','l','g'],art,draw,bild};
})();
