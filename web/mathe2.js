// Weitere Mathe-Aufgabentypen (werden immer neu erzeugt)
const dz=x=>String(x).replace('.',',');
const rd=x=>Math.round(x*1000)/1000;
const ggT=(a,b)=>b?ggT(b,a%b):a;
const mAdd=(cl,...fs)=>fs.map(f=>M[cl].push(f)-1);

// Klasse 3
const m3={
 dop:mAdd(3,
  ()=>{const n=R(12,450);return num(`Verdopple ${n}.`,2*n,`${n} + ${n} = ${2*n}`)},
  ()=>{const n=2*R(12,450);return num(`Halbiere ${n}.`,n/2,`${n/2} + ${n/2} = ${n}`)}),
 stw:mAdd(3,
  ()=>{const hh=R(1,9),z=R(0,9),e=R(0,9);return num(`${hh} Hunderter, ${z} Zehner, ${e} Einer. Welche Zahl ist das?`,hh*100+z*10+e,`${hh*100} + ${z*10} + ${e}`)},
  ()=>{const n=R(101,999),k=R(0,2),w=['Hunderter','Zehner','Einer'][k],d=String(n)[k];return num(`Welche Ziffer steht in ${n} an der ${w}stelle?`,d,`${n}: ${String(n)[0]} H, ${String(n)[1]} Z, ${String(n)[2]} E`)},
  ()=>{const n=R(101,995);return num(`${n} + ? = 1000`,1000-n,`Probe: ${n} + ${1000-n} = 1000`)}),
 zeit:mAdd(3,
  ()=>{const h=R(7,16),m=5*R(0,11),d=5*R(3,11),t=h*60+m+d;return num(`Von ${h}:${String(m).padStart(2,'0')} Uhr bis ${Math.floor(t/60)}:${String(t%60).padStart(2,'0')} Uhr. Wie viele Minuten sind das?`,d,`Zähle in 5er-Schritten bis zur vollen Stunde und weiter.`)},
  ()=>{const e=R(1,9),c=R(5,95);return num(`${e} € ${c} ct = ? ct`,e*100+c,'1 € = 100 ct')},
  ()=>{const p=R(2,9)*10+5,n=R(2,5);return num(`Ein Brötchen kostet ${p} ct. Du kaufst ${n} Brötchen. Wie viel Cent musst du bezahlen?`,p*n,`${n} · ${p} ct = ${p*n} ct`)}),
 zeh:mAdd(3,
  ()=>{const a=R(2,9),b=R(2,9);return num(`${a} · ${b*10} = ?`,a*b*10,`${a} · ${b} = ${a*b}, also ${a} · ${b*10} = ${a*b*10}`)},
  ()=>{const a=R(2,9),b=R(2,9);return num(`${a*b*10} : ${a} = ?`,b*10,`${a*b} : ${a} = ${b}, also ${b*10}`)},
  ()=>{const t=R(3,8),k=R(3,6);return num(`In einem Speisesaal sitzen je ${k} Kinder an einem Tisch. Es gibt ${t} Tische. Wie viele Kinder sind es?`,t*k,`${t} · ${k} = ${t*k}`)},
  ()=>{const k=R(3,6),t=R(3,8);return num(`${t*k} Kinder sollen in Gruppen zu je ${k} Kindern. Wie viele Gruppen gibt es?`,t,`${t*k} : ${k} = ${t}`)})};
Object.assign(MT[3],{'Verdoppeln und Halbieren':m3.dop,'Stellenwerte und Ergänzen':m3.stw,'Uhrzeit und Geld':m3.zeit,'Zehnereinmaleins und Sachaufgaben':m3.zeh});

// Klasse 6
const m6={
 tb:mAdd(6,
  ()=>{const g=R(2,12),a=R(2,9);let b=R(2,9);while(ggT(a,b)!==1)b=R(2,9);return num(`ggT von ${g*a} und ${g*b}?`,g,`Größte Zahl, die beide teilt: ${g*a} = ${g}·${a}, ${g*b} = ${g}·${b}`)},
  ()=>{const a=R(2,12);let b=R(2,12);while(b===a)b=R(2,12);const k=a*b/ggT(a,b);return num(`kgV von ${a} und ${b}?`,k,`Kleinste Zahl in beiden Reihen: ${k}`)},
  ()=>{const n=R(11,99)*[3,4,6,9][R(0,3)],d=[3,4,6,9].filter(t=>n%t===0);return num(`Durch welche der Zahlen 3, 4, 6 und 9 ist ${n} teilbar? Gib die größte an.`,Math.max(...d),'Prüfe die Teilbarkeitsregeln.')}),
 br:mAdd(6,
  ()=>{const k=R(2,9),x=R(1,8);let y=R(x+1,12);while(ggT(x,y)!==1)y=R(x+1,12);return num(`Kürze ${k*x}/${k*y} vollständig. Wie heißt der neue Zähler?`,x,`Kürzen mit ${k}: ${x}/${y}`)},
  ()=>{const n=R(5,15),a=R(1,n-2),b=R(1,n-1-a);return num(`${a}/${n} + ${b}/${n} = ?/${n}`,a+b,'Gleichnamig: Zähler addieren, Nenner bleibt.')},
  ()=>{const p=[[2,3],[3,4],[2,5],[3,5],[4,5],[2,7],[3,8]][R(0,6)],n=p[0]*p[1];return num(`1/${p[0]} + 1/${p[1]} = ?/${n}`,p[0]+p[1],`1/${p[0]} = ${p[1]}/${n}, 1/${p[1]} = ${p[0]}/${n}`)},
  ()=>{const n=R(5,12),a=R(3,n-1),b=R(1,a-1);return num(`${a}/${n} − ${b}/${n} = ?/${n}`,a-b,'Gleichnamig: Zähler subtrahieren.')}),
 dz:mAdd(6,
  ()=>{const f=[[1,2],[1,4],[3,4],[1,5],[2,5],[3,5],[4,5],[1,10],[7,10],[1,20],[3,20],[1,25]][R(0,11)];return num(`Schreibe ${f[0]}/${f[1]} als Dezimalzahl.`,rd(f[0]/f[1]),`Erweitere auf Zehntel oder Hundertstel.`)},
  ()=>{const a=R(101,999)/100,k=[10,100][R(0,1)];return num(`${dz(a)} · ${k} = ?`,rd(a*k),`Mal ${k}: Komma um ${k===10?1:2} Stelle${k===10?'':'n'} nach rechts.`)},
  ()=>{const a=R(2,9),b=R(2,9);return num(`0,${a} · ${b} = ?`,rd(a*b/10),`${a} · ${b} = ${a*b}, eine Stelle nach dem Komma.`)},
  ()=>{const a=R(12,98),k=[10,100][R(0,1)];return num(`${a} : ${k} = ?`,rd(a/k),`Durch ${k}: Komma nach links.`)}),
 gr:mAdd(6,
  ()=>{const a=R(11,95)/10;return num(`${dz(a)} km = ? m`,rd(a*1000),'1 km = 1000 m')},
  ()=>{const h=R(1,4),m=5*R(1,11);return num(`${h} h ${m} min = ? min`,h*60+m,`${h} · 60 + ${m}`)},
  ()=>{const g=R(11,95)*100;return num(`${g} g = ? kg`,rd(g/1000),'1000 g = 1 kg')},
  ()=>{const l=R(2,9)/2;return num(`${dz(l)} l = ? ml`,rd(l*1000),'1 l = 1000 ml')},
  ()=>{const a=R(2,9);return num(`${a} m² = ? dm²`,a*100,'1 m² = 100 dm²')}),
 neg:mAdd(6,
  ()=>{const a=R(2,15),b=R(a+1,30);return num(`−${a} + ${b} = ?`,b-a,`Von −${a} um ${b} nach rechts.`)},
  ()=>{const t=R(1,9),u=R(t+1,15);return num(`Morgens ist es −${t} °C, mittags ${u-t} °C. Um wie viel Grad ist es wärmer geworden?`,u,`Von −${t} bis 0 sind es ${t}, dann noch ${u-t}.`)},
  ()=>{const a=R(2,20),b=R(2,20);return num(`Wie groß ist der Abstand zwischen −${a} und ${b} auf dem Zahlenstrahl?`,a+b,`${a} + ${b}`)}),
 mw:mAdd(6,
  ()=>{const m=R(3,9),d=[R(0,3),R(0,3)],v=[m+d[0],m-d[0],m+d[1],m-d[1]];return num(`Mittelwert von ${mix(v).join(', ')}?`,m,`Summe ${4*m} : 4 = ${m}`)},
  ()=>{const p=[10,20,25,50,75][R(0,4)],g=20*R(1,10),t=g*p/100;return num(`Wie viel Prozent sind ${t} von ${g}?`,p,`${t} : ${g} = ${dz(t/g)}, also ${p} %`)},
  ()=>{const n=R(11,25);return num(`${n}² = ?`,n*n,`${n} · ${n}`)},
  ()=>{const b=R(11,25),c=R(12,40);return num(`${b*c} : ${b} = ?`,c,`Probe: ${c} · ${b} = ${b*c}`)})};
Object.assign(MT[6],{'Teilbarkeit: ggT und kgV':m6.tb,'Brüche kürzen und addieren':m6.br,'Dezimalzahlen rechnen':m6.dz,'Größen umrechnen':m6.gr,'Negative Zahlen':m6.neg,'Mittelwert, Prozent, Quadratzahlen':m6.mw});
