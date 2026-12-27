// Lektionen Mathe Klasse 3. Aufbau: f = Film [[Text, Bild]], mm = Mach mit (Übungen in lektion.js),
// m = Merke [groß, Text], p = Probe [[Nummer des Aufgabentyps im Thema, Tipp]]
(function(){
const {O,B,G,ROT,t,r,l,k,punkte,zeilen,nl,stell,uhr,b,auf}=BILD;
const L=(thema,o)=>lekAdd(3,'m',thema,o);
const V=(a,c)=>`<g class="f" style="--d:${a}s">${c}</g>`;

L('Einmaleins und Teilen',{
 f:[['Hier liegen 3 Reihen mit je 4 Äpfeln.',b([0,1,2].map(i=>punkte(4,4,110,45+i*48,46,ROT,.3+i*.8,.12,15)).join('')+[0,1,2].map(i=>t(290,52+i*48,'4',.8+i*.8,{c:B,z:26})).join(''))],
  ['3 mal 4 heißt: dreimal die 4. Also 4 plus 4 plus 4. Das sind 12.',b(zeilen(['3 · 4','4 + 4 + 4','= 12'],.3,1.5,{z:34,y:55,dy:52,c:[B,'currentColor',G]}))],
  ['Teilen ist die Umkehrung. Du hast 12 Äpfel und legst immer 4 in eine Reihe. Es werden 3 Reihen.',b(punkte(12,4,40,50,42,ROT,.3,.1,14)+t(275,85,'12 : 4 = 3',2.2,{z:28})+t(275,125,'weil 3 · 4 = 12',3,{z:18,c:G}))]],
 mm:{w:'felder',a:'Färbe 3 Reihen mit je 6 Kästchen. So siehst du 3 · 6.',cols:6,rows:4,goal:18,label:n=>`${n} Kästchen`,tipp:'Färbe drei ganze Reihen. In jeder Reihe sind 6 Kästchen.',gut:'3 · 6 = 18. Und umgekehrt: 18 : 6 = 3.'},
 m:['3 · 4 = 12<br>12 : 4 = 3','Mal und geteilt gehören zusammen. Mit der Malaufgabe kannst du das Teilen prüfen.'],
 p:[[0,'Fang mit einer Aufgabe an, die du sicher kannst. Zähle dann eine Reihe dazu oder weg.'],[1,'Frage dich: Wie oft passt die zweite Zahl in die erste?']]});

L('Plus und Minus',{
 f:[['243 plus 125: Blau sind die Hunderter, orange die Zehner, grün die Einer.',b(t(40,60,'243',.2)+stell(2,4,3,90,35,.4)+t(40,135,'125',1.8)+stell(1,2,5,90,110,2))],
  ['Rechne jede Stelle für sich. 2 und 1 Hunderter sind 3. 4 und 2 Zehner sind 6. 3 und 5 Einer sind 8.',b(zeilen(['200 + 100 = 300','40 + 20 = 60','3 + 5 = 8','zusammen 368'],.3,1.4,{y:40,dy:44,c:[B,O,G,'currentColor']}))],
  ['Manchmal reicht eine Stelle nicht. 7 plus 5 Einer sind 12. Das ist 1 Zehner und 2 Einer. Der Zehner wandert zu den Zehnern.',b(t(180,45,'47 + 35',.2,{z:32})+zeilen(['7 + 5 = 12','40 + 30 + 10 = 80','= 82'],1,1.7,{y:95,dy:40,c:[G,O,'currentColor']}))],
  ['Bei Minus gehst du zurück. 362 minus 45: erst 40 zurück, dann noch 5.',b(t(180,35,'362 − 45 = 317',3.2,{z:26})+nl(310,370,{st:10,hops:[[362,322,'− 40',.5],[322,317,'− 5',2,ROT]],pt:[[362,B,.1],[317,G,2.9]]}))]],
 mm:{w:'sammel',a:'Du hast 234. Lege genau 130 dazu.',start:234,goal:364,werte:[100,10,1],tipp:'130 sind 1 Hunderter und 3 Zehner.',gut:'234 + 130 = 364. Die Einer sind gleich geblieben.'},
 m:['<span style="color:#3b8fd9">H</span> &nbsp; <span style="color:#f39c12">Z</span> &nbsp; <span style="color:#27ae60">E</span>','Rechne Hunderter, Zehner und Einer einzeln. Ab 10 wandert einer zur nächsten Stelle.'],
 p:[[0,'Rechne in Schritten: zuerst die Hunderter dazu, dann die Zehner, dann die Einer.'],[1,'Geh in Schritten zurück: zuerst die Hunderter weg, dann die Zehner, dann die Einer.']]});

L('Längen und Geld',{
 f:[['Ein Meter ist so lang wie 100 Zentimeter.',b(r(30,70,300,34,O,.3,.6)+Array.from({length:9},(_,i)=>l(60+i*30,70,60+i*30,84,.8+i*.08,'currentColor',2)).join('')+t(180,50,'1 m',.6,{z:28})+t(180,140,'100 cm',1.6,{z:28,c:B}))],
  ['4 Meter sind also viermal 100 Zentimeter. Das sind 400 Zentimeter.',b([0,1,2,3].map(i=>r(20+i*80,70,78,28,O,.3+i*.6,.6)+t(59+i*80,122,'100 cm',.5+i*.6,{z:17})).join('')+t(180,170,'4 m = 400 cm',3,{z:28,c:B}))],
  ['Beim Einkaufen rechnest du in zwei Schritten. 3 Bücher zu je 5 Euro kosten zusammen 15 Euro.',b([0,1,2].map(i=>r(60+i*85,40,60,78,[B,G,ROT][i],.3+i*.5,.8)+t(90+i*85,86,'5 €',.5+i*.5)).join('')+t(180,165,'3 · 5 € = 15 €',2.4,{z:28}))],
  ['Du bezahlst mit 50 Euro. 50 minus 15 ist 35. Du bekommst 35 Euro zurück.',b(r(40,45,100,52,G,.3,.6)+t(90,79,'50 €',.4)+zeilen(['50 € − 15 €','= 35 € zurück'],1.2,1.5,{x:240,y:70,dy:45,z:25}))]],
 mm:{w:'sammel',a:'Ein Kind bekommt 35 € zurück. Lege das Geld hin.',goal:35,werte:[20,10,5,2,1],fmt:x=>x+' €',tipp:'Fang mit dem größten Schein an, der passt.',gut:'35 € liegen da. Es gibt mehrere richtige Wege.'},
 m:['1 m = 100 cm','Beim Einkaufen: Rechne zuerst den ganzen Preis aus. Ziehe ihn dann vom Geld ab.'],
 p:[[0,'Jeder Meter hat 100 cm.'],[1,'Schritt 1: Was kosten alle Bücher zusammen? Schritt 2: Zieh das von 50 € ab.']]});

const kekse=(n,x,y,at)=>Array.from({length:n},(_,i)=>`<text class="pop" style="--d:${at+i*.15}s" x="${x+[-15,15,0][i%3]}" y="${y+[0,0,24][i%3]}" font-size="25" text-anchor="middle">🍪</text>`).join('');
const teller=(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="40" ry="35" fill="none" stroke="currentColor" stroke-width="3"/>`;
L('Division mit Rest',{
 f:[['13 Kekse sollen gerecht auf 4 Teller verteilt werden.',b([48,136,224,312].map(x=>teller(x,130)).join('')+Array.from({length:13},(_,i)=>`<text class="pop" style="--d:${.2+i*.08}s" x="${36+i*24}" y="55" font-size="22" text-anchor="middle">🍪</text>`).join(''))],
  ['Jeder Teller bekommt 3 Kekse. Ein Keks bleibt übrig. Das ist der Rest.',b([48,136,224,312].map((x,i)=>teller(x,65)+kekse(3,x,60,.3+i*.6)).join('')+`<text class="pop" style="--d:3.2s" x="130" y="160" font-size="32" text-anchor="middle">🍪</text>`+t(160,158,'bleibt übrig',3.5,{a:'start',c:ROT}))],
  ['So rechnest du: 4 mal 3 ist 12. Von 12 bis 13 fehlt noch 1. Also ist der Rest 1.',b(zeilen(['4 · 3 = 12','13 − 12 = 1','13 : 4 = 3 Rest 1'],.3,1.7,{y:50,dy:52,z:29,c:['currentColor',ROT,G]}))]],
 mm:{w:'teller',a:'Verteile 11 Kekse gerecht auf 3 Teller. Zieh die Kekse oder tippe sie an.',n:11,k:3,tipp:'Lege reihum immer einen Keks auf jeden Teller. Was nicht mehr für alle reicht, bleibt unten liegen.',gut:'11 : 3 = 3 Rest 2.'},
 m:['11 : 3 = 3 <span style="color:#e0533d">Rest 2</span>','Der Rest ist immer kleiner als die Zahl, durch die du teilst.'],
 p:[[0,'Rechne zuerst die Malaufgabe mit dem Ergebnis. Wie viel fehlt dann noch bis zur ersten Zahl?'],[0,'Rechne: zweite Zahl mal Ergebnis. Der Unterschied zur ersten Zahl ist der Rest.']]});

L('Zahlen bis 1000',{
 f:[['Der Nachfolger ist die nächste Zahl: immer plus 1. Nach 399 kommt 400.',b(nl(396,402,{hops:[[399,400,'+ 1',.8]],pt:[[399,B,.2],[400,G,1.6]]}))],
  ['Runden auf Zehner: 734 liegt zwischen 730 und 740. Es ist näher an 730. Also runden wir ab.',b(nl(730,740,{lab:5,hops:[[734,730,'ab',1.2]],pt:[[734,B,.3],[730,G,2.2]]}))],
  ['Ab der Einerzahl 5 runden wir auf. Aus 735 wird 740.',b(nl(730,740,{lab:5,hops:[[735,740,'auf',1]],pt:[[735,B,.3],[740,G,2]]}))],
  ['Bei Zahlenfolgen suchst du den Sprung. 12, 19, 26: Es sind immer plus 7. Dann kommt 33.',b([12,19,26,33].map((x,i)=>t(50+i*87,120,i<3?x:'33',i<3?.2+i*.3:3.4,{z:32,c:i<3?'currentColor':G})).join('')+[0,1,2].map(i=>`<path class="draw" style="--d:${1.2+i*.6}s" d="M${55+i*87} 85Q${93+i*87} 45 ${130+i*87} 85" fill="none" stroke="${O}" stroke-width="4"/>`+t(93+i*87,48,'+ 7',1.5+i*.6,{z:18,c:O})).join(''))]],
 mm:{w:'strahl',a:'Runde 437 auf Zehner. Zieh den Punkt zur richtigen Zahl.',min:430,max:440,lab:5,start:437,goal:440,tipp:'Runden auf Zehner heißt: Am Ende steht 430 oder 440. Welche Zahl ist näher?',gut:'437 hat 7 Einer. Ab 5 runden wir auf: 440.'},
 m:['0 1 2 3 4 ↓ &nbsp; 5 6 7 8 9 ↑','Beim Runden auf Zehner schaust du auf die Einer: bis 4 abrunden, ab 5 aufrunden.'],
 p:[[1,'Schau nur auf die letzte Ziffer. Bis 4 geht es nach unten, ab 5 nach oben. Am Ende steht eine 0.'],[2,'Wie groß ist der Sprung von der ersten zur zweiten Zahl? Mach den gleichen Sprung noch einmal.']]});

L('Zeit und Gewichte',{
 f:[['Geht der große Zeiger einmal ganz herum, ist eine Stunde vorbei. Das sind 60 Minuten.',b(uhr(110,100,78,3,0,.6,0,60)+t(265,90,'1 Stunde',1.2,{z:26})+t(272,130,'= 60 Minuten',2,{z:21,c:O}))],
  ['3 Stunden sind dreimal 60 Minuten. 60, 120, 180 Minuten.',b([0,1,2].map(i=>uhr(65+i*115,70,45,i+1,0,.4+i*.9,0,60)+t(65+i*115,150,60*(i+1),.9+i*.9,{z:26,c:O})).join('')+t(180,188,'3 Stunden = 180 Minuten',3.4))],
  ['Ein Kilogramm sind 1000 Gramm. So viel wiegt eine Packung Mehl.',b(r(60,50,80,105,'#d9b98a',.3)+t(100,108,'Mehl',.5,{z:20,c:'#1c2340'})+t(245,85,'1 kg',.9,{z:32})+t(245,130,'= 1000 g',1.7,{z:28,c:B}))]],
 mm:{w:'sammel',a:'Lege 3 kg auf die Waage. Die Gewichte sind in Gramm.',goal:3000,werte:[1000,500],fmt:x=>x+' g',tipp:'1 kg sind 1000 g. Du brauchst also dreimal 1000 g.',gut:'3 kg = 3000 g.'},
 m:['1 h = 60 min<br>1 kg = 1000 g','h heißt Stunde, min heißt Minute, kg heißt Kilogramm, g heißt Gramm.'],
 p:[[0,'Jede Stunde hat 60 Minuten. Zähle 60 so oft zusammen, wie es Stunden sind.'],[1,'Jedes Kilogramm hat 1000 Gramm.']]});

L('Verdoppeln und Halbieren',{
 f:[['Verdoppeln heißt: die gleiche Zahl noch einmal dazu. Aus 34 wird 34 plus 34.',b(stell(0,3,4,70,40,.2)+t(40,66,'34',.2)+stell(0,3,4,70,110,1.4)+t(40,136,'34',1.4)+t(250,105,'34 + 34',2.6,{z:28}))],
  ['Verdopple zuerst die Zehner, dann die Einer. 30 und 30 sind 60. 4 und 4 sind 8. Zusammen 68.',b(zeilen(['30 + 30 = 60','4 + 4 = 8','68'],.3,1.5,{y:55,dy:50,z:30,c:[O,G,'currentColor']}))],
  ['Halbieren heißt: in zwei gleiche Teile teilen. Die Hälfte von 50 ist 25, die Hälfte von 2 ist 1. Also ist die Hälfte von 52 die 26.',b(t(180,45,'52',.2,{z:36})+l(165,58,110,85,.8)+l(195,58,250,85,.8)+t(100,115,'50 : 2 = 25',1.3,{c:O})+t(265,115,'2 : 2 = 1',2.2,{c:G})+t(180,170,'25 + 1 = 26',3.4,{z:30}))]],
 mm:{w:'sammel',a:'Verdopple 43. Du hast schon 43. Lege noch einmal gleich viel dazu.',start:43,goal:86,werte:[10,1],tipp:'43 sind 4 Zehner und 3 Einer. Lege genau das noch einmal dazu.',gut:'43 + 43 = 86.'},
 m:['doppelt: · 2<br>halb: : 2','Rechne jede Stelle einzeln und zähle am Ende zusammen.'],
 p:[[0,'Verdopple zuerst die Hunderter, dann die Zehner, dann die Einer.'],[1,'Zerlege die Zahl in Hunderter, Zehner und Einer. Halbiere jeden Teil und zähle zusammen.']]});

L('Stellenwerte und Ergänzen',{
 f:[['Eine blaue Platte ist 100, eine orange Stange ist 10, ein grüner Würfel ist 1.',b(r(40,55,70,70,B,.3)+t(75,160,'100',.6,{c:B})+r(175,55,12,70,O,1.1)+t(181,160,'10',1.4,{c:O})+r(280,110,14,14,G,1.9)+t(287,160,'1',2.2,{c:G}))],
  ['3 Platten, 5 Stangen und 2 Würfel sind 300 plus 50 plus 2. Das ist die Zahl 352.',b(stell(3,5,2,95,35,.3)+t(180,125,'300 + 50 + 2',2,{z:26})+t(180,170,'352',3,{z:34,c:G}))],
  ['In 352 steht die 3 an der Hunderterstelle, die 5 an der Zehnerstelle und die 2 an der Einerstelle.',b([['3','H',B],['5','Z',O],['2','E',G]].map(([z,s,c],i)=>t(100+i*80,60,s,.3+i*.6,{z:24,c})+t(100+i*80,125,z,.5+i*.6,{z:52,c})).join(''))],
  ['Bis 1000 ergänzen geht in Schritten. Von 640 bis 700 sind es 60. Von 700 bis 1000 sind es 300. Zusammen 360.',b(nl(600,1000,{st:100,hops:[[640,700,'+ 60',.6],[700,1000,'+ 300',2]],pt:[[640,B,.2],[1000,G,3]]})+t(180,190,'640 + 360 = 1000',3.6))]],
 mm:{w:'sammel',a:'Baue die Zahl 427.',goal:427,werte:[100,10,1],tipp:'4 Hunderter, 2 Zehner, 7 Einer.',gut:'427 = 400 + 20 + 7.'},
 m:['352 = <span style="color:#3b8fd9">300</span> + <span style="color:#f39c12">50</span> + <span style="color:#27ae60">2</span>','Von links: Hunderter, Zehner, Einer. Die Stelle sagt, wie viel eine Ziffer wert ist.'],
 p:[[0,'Hunderter kommen nach links, Zehner in die Mitte, Einer nach rechts.'],[2,'Geh in Schritten: zuerst bis zum nächsten Zehner, dann bis zum nächsten Hunderter, dann bis 1000.']]});

const zeit=m=>Math.floor(m/60)+':'+String(m%60).padStart(2,'0');
L('Uhrzeit und Geld',{
 f:[['Wie lange dauert es von 9 Uhr 35 bis 10 Uhr 20? Geh zuerst bis zur vollen Stunde. Das sind 25 Minuten.',b(uhr(100,100,75,9,35,.8,35,60)+t(260,90,'9:35 bis 10:00',.4,{z:20})+t(260,130,'25 min',1.6,{z:28,c:O}))],
  ['Dann geht es weiter bis 10 Uhr 20. Das sind noch 20 Minuten.',b(uhr(100,100,75,10,20,.6,0,20)+t(260,90,'10:00 bis 10:20',.4,{z:20})+t(260,130,'20 min',1.4,{z:28,c:O}))],
  ['25 plus 20 sind 45 Minuten.',b(nl(570,625,{st:5,lab:15,z:14,f:zeit,hops:[[575,600,'25 min',.4],[600,620,'20 min',1.6,B]],pt:[[575,B,.1],[620,G,2.6]]})+t(180,40,'25 + 20 = 45 min',3))],
  ['Beim Geld gilt: 1 Euro sind 100 Cent. 3 Euro 40 sind also 340 Cent.',b([0,1,2].map(i=>k(50+i*52,70,23,'#e8c55a',.3+i*.4)+t(50+i*52,77,'1 €',.4+i*.4,{z:16,c:'#1c2340'})).join('')+[0,1].map(i=>k(222+i*44,70,18,'#d9a05b',1.7+i*.3)+t(222+i*44,76,'20',1.8+i*.3,{z:15,c:'#1c2340'})).join('')+t(180,150,'300 ct + 40 ct = 340 ct',2.8,{z:24}))]],
 mm:{w:'sammel',a:'Es ist 8:40 Uhr. Spring mit der Uhr bis 9:15 Uhr.',start:520,goal:555,werte:[20,10,5],fmt:x=>x+' min',label:s=>`🕘 ${zeit(s)} Uhr`,tipp:'Von 8:40 bis 9:00 sind es 20 Minuten. Dann fehlen noch 15.',gut:'20 + 15 = 35 Minuten.'},
 m:['erst bis zur vollen Stunde,<br>dann weiter','Und beim Geld: 1 € = 100 ct.'],
 p:[[0,'Wie viele Minuten sind es bis zur vollen Stunde? Zähle dann den Rest dazu.'],[1,'Jeder Euro sind 100 Cent. Zähle die Cent dazu.']]});

L('Zehnereinmaleins und Sachaufgaben',{
 f:[['3 mal 4 Einer sind 12 Einer.',b([0,1,2].map(i=>punkte(4,4,110,50+i*42,42,G,.3+i*.5,.1,12)).join('')+t(300,98,'= 12',2.2,{z:28}))],
  ['3 mal 4 Zehner sind 12 Zehner. Das sind 120. Also: 3 mal 40 ist 120.',b([0,1,2].map(i=>[0,1,2,3].map(j=>r(60+j*30,25+i*55,14,44,O,.3+i*.5+j*.1)).join('')).join('')+t(265,85,'3 · 40',2.2,{z:30})+t(265,130,'= 120',3,{z:30,c:O}))],
  ['Beim Teilen genauso: 12 geteilt durch 4 ist 3, also ist 120 geteilt durch 4 gleich 30.',b(zeilen(['12 : 4 = 3','120 : 4 = 30'],.5,1.7,{y:75,dy:60,z:34,c:['currentColor',O]}))],
  ['Bei Sachaufgaben überlegst du: Gleiche Gruppen zusammenzählen ist mal. In gleiche Gruppen aufteilen ist geteilt.',b(t(90,40,'mal ·',.3,{c:B,z:26})+[0,1,2].map(i=>punkte(2,1,50+i*40,80,30,B,.6+i*.2,.1,11)).join('')+t(270,40,'geteilt :',2,{c:O,z:26})+punkte(6,3,235,80,34,O,2.2,.1,11)+l(252,65,252,130,3.2)+l(286,65,286,130,3.4))]],
 mm:{w:'sortier',a:'Mal oder geteilt? Lege jede Geschichte in die richtige Kiste.',boxes:['mal ·','geteilt :'],items:[['5 Tische mit je 4 Kindern',0],['20 Kinder in 4 Gruppen',1],['3 Tüten mit je 6 Äpfeln',0],['18 Äpfel gerecht an 3 Kinder',1]],tipp:'Weißt du schon, wie viele es insgesamt sind? Dann wird geteilt.',gut:'Du erkennst, welche Rechnung passt.'},
 m:['3 · 4 = 12<br>3 · 40 = 120','Rechne zuerst die kleine Aufgabe. Hänge dann die Null wieder an.'],
 p:[[0,'Lass die Null erst weg, rechne die kleine Malaufgabe und hänge die Null wieder an.'],[3,'Alle Kinder werden aufgeteilt. Wie oft passt die Gruppe hinein?']]});

const form=n=>SHAPES3[n]();
L('📐 Formen und Körper',{
 f:[['Eine Form hat Ecken und Seiten. Ein Dreieck hat 3 Ecken und 3 Seiten.',auf(form('Dreieck'),[[62,186],[258,186],[140,34]].map(([x,y],i)=>k(x,y,9,O,.6+i*.7)).join(''))],
  ['Das Quadrat hat 4 gleich lange Seiten und 4 rechte Winkel. Beim Rechteck sind nur die gegenüberliegenden Seiten gleich lang.',b(r(30,50,100,100,B,.3,.4)+t(80,180,'Quadrat',.6)+r(170,65,165,85,O,1.8,.4)+t(252,180,'Rechteck',2.1))],
  ['Körper kann man anfassen. Ein Würfel hat 6 gleiche Flächen, 8 Ecken und 12 Kanten.',auf(BODY.Würfel(),t(316,196,'12 Kanten',2.6,{z:14,c:G,a:'end'})+t(316,30,'6 Flächen',.6,{z:14,c:B,a:'end'})+t(4,30,'8 Ecken',1.6,{z:14,c:O,a:'start'}))],
  ['Kugel, Zylinder, Kegel und Pyramide findest du überall: Ball, Dose, Eistüte und Zelt.',b([['Kugel','⚽'],['Zylinder','🥫'],['Kegel','🍦'],['Pyramide','⛺']].map(([n,e],i)=>t(50+i*87,95,e,.3+i*.7,{z:46,p:1})+t(50+i*87,140,n,.5+i*.7,{z:16})).join(''))]],
 mm:{w:'sortier',a:'Welcher Körper ist das? Lege die Dinge in die richtige Kiste.',boxes:['Würfel','Kugel','Zylinder','Quader'],items:[['🎲 Spielwürfel',0],['⚽ Fußball',1],['🥫 Dose',2],['📦 Schuhkarton',3],['🌍 Globus',1],['🕯️ dicke Kerze',2]],tipp:'Ganz rund ist eine Kugel. Zwei runde Flächen hat ein Zylinder. Alle Flächen gleich: Würfel.',gut:'Du kennst die Körper.'},
 m:['Würfel: 6 Flächen, 8 Ecken, 12 Kanten','Formen sind flach. Körper kann man in die Hand nehmen.'],
 p:[[0,'Zähle die Ecken. Bei 4 Ecken: Sind alle Seiten gleich lang?'],[1,'Hat der Körper runde Flächen? Eine Spitze? Sind alle Flächen gleich groß?']]});

L('📐 Kästchen und Umfang',{
 f:[['Wie groß ist die Fläche? Zähle die Kästchen Reihe für Reihe: 5, 10, 15.',b([0,1,2].map(j=>[0,1,2,3,4].map(i=>r(50+i*36,40+j*36,36,36,B,.3+j*1.1+i*.1,.5)).join('')+t(265,66+j*36,5*(j+1),1+j*1.1,{c:B})).join(''))],
  ['Der Umfang ist der Weg einmal außen herum. Stell dir vor, eine Ameise läuft am Rand entlang.',b([0,1,2].map(j=>[0,1,2,3,4].map(i=>r(90+i*36,30+j*36,36,36,B,0,.2)).join('')).join('')+l(90,30,270,30,.4,O,7)+l(270,30,270,138,1.4,O,7)+l(270,138,90,138,2.4,O,7)+l(90,138,90,30,3.4,O,7)+`<text class="pop" style="--d:.2s" x="90" y="28" font-size="24" text-anchor="middle">🐜</text>`)],
  ['Oben 5, rechts 3, unten 5, links 3. Zusammen sind das 16 Zentimeter.',b(r(100,45,160,96,B,0,.25)+t(180,35,'5',.4,{c:O})+t(280,100,'3',1,{c:O})+t(180,166,'5',1.6,{c:O})+t(80,100,'3',2.2,{c:O})+t(180,195,'5 + 3 + 5 + 3 = 16 cm',3))]],
 mm:{w:'regler',a:'Das Rechteck ist 3 cm hoch. Stelle es so ein, dass der Umfang 14 cm ist.',min:1,max:8,start:1,goal:4,draw:v=>b(Array.from({length:v*3},(_,i)=>`<rect x="${20+i%v*40}" y="${35+Math.floor(i/v)*40}" width="40" height="40" fill="${B}" fill-opacity=".35" stroke="currentColor" stroke-width="1.5"/>`).join('')+`<rect x="20" y="35" width="${v*40}" height="120" fill="none" stroke="${O}" stroke-width="6"/>`,175),label:v=>`${v} + 3 + ${v} + 3 = ${2*v+6} cm`,tipp:'Zähle oben, rechts, unten und links zusammen. Schieb weiter, bis 14 herauskommt.',gut:'4 + 3 + 4 + 3 = 14 cm.'},
 m:['<span style="color:#3b8fd9">Fläche: Kästchen innen</span><br><span style="color:#f39c12">Umfang: Rand außen</span>','Verwechsle die beiden nicht: Die Fläche zählst du, am Umfang läufst du entlang.'],
 p:[[0,'Zähle, wie viele Kästchen in jeder Reihe liegen, und zähle die Reihen zusammen.'],[1,'Geh einmal außen herum: oben, rechts, unten, links. Zähle alle vier Seiten zusammen.']]});

const beutel=`<path d="M110 60Q90 185 130 185H230Q270 185 250 60Q180 85 110 60Z" fill="var(--line)" stroke="currentColor" stroke-width="3"/>`;
L('Zufall und Wahrscheinlichkeit',{
 f:[['Im Beutel sind 6 rote und 2 blaue Kugeln. Du ziehst eine, ohne hinzusehen.',b(beutel+punkte(4,4,144,112,24,ROT,.4,.1,10)+punkte(2,2,144,138,24,ROT,.8,.1,10)+punkte(2,2,192,138,24,B,1.4,.2,10)+t(180,40,'?',2,{z:36,p:1}))],
  ['Rot ist wahrscheinlicher, denn es gibt mehr rote Kugeln. Blau ist trotzdem möglich.',b(punkte(6,6,60,60,48,ROT,.3,.1,18)+punkte(2,2,60,125,48,B,1.4,.2,18)+t(250,132,'seltener',2,{c:B})+t(180,180,'6 ist mehr als 2',2.6))],
  ['Sicher heißt: Es passiert immer. Möglich heißt: Es kann passieren. Unmöglich heißt: Es passiert nie.',b(zeilen(['sicher: immer','möglich: vielleicht','unmöglich: nie'],.3,1.7,{y:55,dy:52,z:28,c:[G,O,ROT]}))]],
 mm:{w:'sortier',a:'Du wirfst einen normalen Würfel. Sicher, möglich oder unmöglich?',boxes:['sicher','möglich','unmöglich'],items:[['Du würfelst eine 6.',1],['Du würfelst eine 8.',2],['Die Zahl ist kleiner als 10.',0],['Du würfelst eine gerade Zahl.',1],['Du würfelst eine 0.',2]],tipp:'Auf dem Würfel stehen 1, 2, 3, 4, 5 und 6. Klappt es immer, manchmal oder nie?',gut:'Genau so geht man mit dem Zufall um.'},
 m:['sicher · möglich · unmöglich','Was öfter vorkommt, ist wahrscheinlicher. Sicher ist es deshalb aber nicht.'],
 p:[[0,'Von welcher Farbe gibt es mehr Kugeln?'],[1,'Passiert es immer (sicher), vielleicht (möglich) oder nie (unmöglich)?']]});

L('📊 Diagramme lesen',{
 f:[['In diesem Bild steht jede Säule für ein Tier. Je höher die Säule, desto mehr Kinder mögen es.',auf(chart(['Hund','Katze','Fisch'],[6,4,2],1),'')],
  ['Wie viele Kinder mögen Katzen? Geh von der Säule nach links zur Zahl. Es sind 4.',auf(chart(['Hund','Katze','Fisch'],[6,4,2],1),l(178,88,48,88,.8,O,5)+k(36,88,15,'none',2))],
  ['Wie viele mehr mögen Hunde als Fische? Lies beide Zahlen ab und rechne minus: 6 minus 2 ist 4.',auf(chart(['Hund','Katze','Fisch'],[6,4,2],1),l(88,40,250,40,.6,O,4)+l(250,40,250,136,1.6,O,4)+t(285,92,'4 mehr',2.6,{z:17,c:O}))]],
 mm:{w:'regler',a:'5 Kinder mögen Vögel. Stelle die Säule richtig ein.',min:0,max:6,start:1,goal:5,draw:v=>chart(['Hund','Vogel','Fisch'],[6,v,2],1),label:()=>'Säule Vogel',tipp:'Die Oberkante der Säule muss auf der Linie mit der 5 liegen.',gut:'Die Säule endet genau bei 5.'},
 m:['oben an der Säule<br>← nach links zur Zahl','Bei „wie viele mehr“ liest du beide Zahlen ab und rechnest minus.'],
 p:[[0,'Such die richtige Säule. Geh von ihrer Oberkante gerade nach links zur Zahl.'],[1,'Lies beide Säulen ab. Rechne dann: größere Zahl minus kleinere Zahl.']]});

L('📐 Spiegelachsen',{
 f:[['Eine Spiegelachse ist eine Faltlinie. Faltest du dort, passen beide Hälften genau aufeinander.',b(`<path d="M180 40C140 10 90 30 100 80C110 130 160 150 180 180" fill="${ROT}" fill-opacity=".6" stroke="currentColor" stroke-width="3"/>`+V(1,`<path d="M180 40C220 10 270 30 260 80C250 130 200 150 180 180" fill="${ROT}" fill-opacity=".6" stroke="currentColor" stroke-width="3"/>`)+l(180,15,180,195,2,B,5))],
  ['Das Rechteck hat 2 Spiegelachsen: eine senkrechte und eine waagerechte.',b(r(80,50,200,100,O,0,.3)+l(180,25,180,175,.6,B,5)+l(55,100,305,100,1.8,B,5))],
  ['Schräg klappt es beim Rechteck nicht. Beim Falten stehen die Ecken über.',b(`<path d="M80 50V150H280Z" fill="${O}" fill-opacity=".3" stroke="currentColor" stroke-width="3"/>`+l(80,50,280,150,.5,ROT,5)+V(1.5,`<path d="M80 50L200 210L280 150Z" fill="${ROT}" fill-opacity=".3" stroke="${ROT}" stroke-width="3"/>`)+t(290,60,'passt nicht',2.4,{z:19,c:ROT}),220)],
  ['Das Quadrat hat 4 Spiegelachsen, denn hier passen auch die schrägen.',b(r(120,40,120,120,G,0,.3)+l(180,20,180,180,.5,B,5)+l(100,100,260,100,1.3,B,5)+l(105,25,255,175,2.1,B,5)+l(255,25,105,175,2.9,B,5))]],
 mm:{w:'linien',a:'Tippe alle Spiegelachsen des Rechtecks an.',bild:`<rect x="70" y="45" width="220" height="110" fill="${B}" fill-opacity=".3" stroke="currentColor" stroke-width="3"/>`,linien:[[180,15,180,185],[35,100,325,100],[50,35,310,165],[50,165,310,35]],goal:[0,1],tipp:'Stell dir vor, du faltest an der Linie. Liegen dann alle Ecken genau aufeinander?',gut:'Senkrecht und waagerecht. Die schrägen Linien passen beim Rechteck nicht.'},
 m:['falten → passt genau','Prüfe jede Linie einzeln: senkrecht, waagerecht und schräg.'],
 p:[[0,'Falte in Gedanken: Passt es senkrecht? Waagerecht? Schräg?'],[0,'Zähle nur die Linien, an denen beide Hälften genau aufeinander passen.']]});

const becher=(x,voll,at,txt)=>`<path d="M${x} 45V150H${x+70}V45" fill="none" stroke="currentColor" stroke-width="4"/>`+V(at,`<rect x="${x+3}" y="${148-100*voll}" width="64" height="${100*voll}" fill="${B}" fill-opacity=".6"/>`)+t(x+35,180,txt,at+.4,{z:18});
L('Liter, Kilometer und halbe Größen',{
 f:[['Ein Liter sind 1000 Milliliter. Ein halber Liter sind 500, ein Viertelliter 250 Milliliter.',b(becher(25,1,.4,'1000 ml')+becher(145,.5,1.6,'500 ml')+becher(265,.25,2.8,'250 ml'))],
  ['Kilo heißt tausend. 1 Kilometer sind 1000 Meter, 1 Kilogramm sind 1000 Gramm.',b(zeilen(['1 km = 1000 m','1 kg = 1000 g'],.4,1.6,{y:80,dy:60,z:32,c:[O,G]}))],
  ['Ein Zentimeter hat 10 Millimeter. Das sind die kleinen Striche auf dem Lineal.',b(r(30,60,300,60,O,0,.35)+Array.from({length:11},(_,i)=>l(50+i*26,60,50+i*26,i%5?82:95,.3+i*.2,'currentColor',2.5)).join('')+t(180,155,'1 cm = 10 mm',2.8,{z:28}))],
  ['Eine Viertelstunde sind 15 Minuten, eine halbe Stunde 30 und eine Dreiviertelstunde 45 Minuten.',b([[15,'15 min'],[30,'30 min'],[45,'45 min']].map(([m,s],i)=>uhr(65+i*115,80,48,12,m,.4+i*1.1,0,m)+t(65+i*115,165,s,.8+i*1.1)).join(''))]],
 mm:{w:'sammel',a:'Fülle eineinhalb Liter in den Eimer.',goal:1500,werte:[1000,500,250],fmt:x=>x+' ml',tipp:'1 Liter sind 1000 ml. Ein halber Liter sind 500 ml.',gut:'1000 ml + 500 ml = 1500 ml.'},
 m:['1 l = 1000 ml<br>1 km = 1000 m<br>1 cm = 10 mm','Halb heißt durch 2 teilen, ein Viertel heißt durch 4 teilen.'],
 p:[[0,'Jeder Liter hat 1000 Milliliter.'],[3,'Wie groß ist das Ganze? Teile bei „halb“ durch 2 und bei „Viertel“ durch 4.']]});

L('Überschlag, Zerlegen und Kombinieren',{
 f:[['Beim Überschlag rundest du zuerst. Dann ist das Rechnen leicht. Aus 198 wird 200, aus 403 wird 400.',b(zeilen(['198 + 403','200 + 400','ungefähr 600'],.3,1.6,{y:55,dy:52,z:32,c:['currentColor',O,G]}))],
  ['Große Malaufgaben zerlegst du. 6 mal 23 ist 6 mal 20 plus 6 mal 3.',b(r(40,45,200,80,B,.4,.45)+t(140,92,'6 · 20 = 120',.9)+r(240,45,80,80,O,1.8,.45)+t(280,92,'18',2.3)+t(280,150,'6 · 3',2.3,{z:18,c:O})+t(140,185,'120 + 18 = 138',3.3,{z:26}))],
  ['2 T-Shirts und 3 Hosen: Jedes T-Shirt passt zu jeder Hose. Das sind 2 mal 3, also 6 Möglichkeiten.',b([0,1].map(i=>t(110+i*140,50,'👕',.2+i*.2,{z:36})).join('')+[0,1,2].map(j=>t(80+j*100,165,'👖',.6+j*.2,{z:36})).join('')+[0,1].map(i=>[0,1,2].map(j=>l(110+i*140,58,80+j*100,130,1.4+(i*3+j)*.4,i?O:B)).join('')).join('')+t(180,197,'2 · 3 = 6',4.2,{z:20}))]],
 mm:{w:'folge',a:'Rechne 7 · 24. Tippe die Schritte in der richtigen Reihenfolge an.',teile:['7 · 20 = 140','7 · 4 = 28','140 + 28 = 168'],falsch:['7 + 24 = 31'],tipp:'Zuerst die Zehner mal 7, dann die Einer mal 7, dann zusammenzählen.',gut:'7 · 24 = 168.'},
 m:['6 · 23 = 6 · 20 + 6 · 3','Überschlag: erst runden, dann rechnen. Kombinieren: mal rechnen.'],
 p:[[2,'Zerlege die große Zahl in Zehner und Einer. Nimm beide Teile mal und zähle zusammen.'],[3,'Zu jedem T-Shirt passt jede Hose. Rechne also mal.']]});
})();
