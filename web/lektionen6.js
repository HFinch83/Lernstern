// Lektionen Mathe Klasse 6. Aufbau wie in lektionen3.js
(function(){
const {O,B,G,ROT,t,r,l,k,punkte,zeilen,nl,uhr,b,auf,bar,frac,BRUECHE,FLAECHE}=BILD;
const L=(thema,o)=>lekAdd(6,'m',thema,o),I='currentColor';
const V=(a,c)=>`<g class="f" style="--d:${a}s">${c}</g>`;
const br=(z,n)=>`<span style="display:inline-block;vertical-align:middle;line-height:1.1;margin:0 4px"><span style="display:block;border-bottom:3px solid;padding:0 5px">${z}</span>${n}</span>`;

L('Brüche',{
 f:[BRUECHE[0],BRUECHE[1],
  ['Erweitern heißt: feiner teilen. Aus jedem Drittel werden zwei Sechstel. Aus 2/3 wird 4/6. Es bleibt gleich viel.',b(bar(30,30,210,3,[O,O],[.3,.3],45)+frac(300,45,2,3,'f',.5,24)+V(1.2,bar(30,115,210,3,[O,O],[1.2,1.2],45))+[65,135,205].map(x=>l(x,115,x,160,2,ROT)).join('')+frac(300,130,4,6,'pop',2.8,24))],
  ['3/4 von 12: Teile 12 zuerst durch den Nenner 4. Das sind 3. Nimm dann den Zähler 3 mal. Das sind 9.',b([0,1,2,3].map(i=>punkte(3,1,60+i*42,40,34,i<3?O:'var(--line)',.3+i*.4,.1,13)).join('')+[81,123,165].map(x=>l(x,22,x,128,1.9)).join('')+t(280,55,'12 : 4 = 3',2.2,{z:24,c:B})+t(280,105,'3 · 3 = 9',3.4,{z:24,c:G})+t(180,175,'3/4 von 12 = 9',4.2,{z:28}))]],
 mm:{w:'felder',a:'Färbe 2/3 von 12 Kästchen.',cols:6,rows:2,goal:8,label:n=>`${n} von 12`,tipp:'12 : 3 = 4. Ein Drittel sind also 4 Kästchen. Wie viele sind zwei Drittel?',gut:'12 : 3 = 4 und 4 · 2 = 8.'},
 m:[`${br('Zähler','Nenner')}`,'Erweitern: oben und unten mal die gleiche Zahl. Anteil: durch den Nenner teilen, mal den Zähler nehmen.'],
 p:[[0,'Mit welcher Zahl wurde der Nenner mal genommen? Nimm den Zähler mit derselben Zahl mal.'],[1,'Teile die Zahl zuerst durch den Nenner (unten). Nimm das Ergebnis dann mal den Zähler (oben).']]});

L('Dezimalzahlen und Prozent',{
 f:[['Beim Addieren steht Komma unter Komma. So kommen Zehntel zu Zehnteln und Einer zu Einern.',b(t(195,50,'3,7',.3,{z:38,a:'end'})+t(195,95,'+ 7,9',.9,{z:38,a:'end'})+l(80,110,205,110,1.4)+l(168,15,168,160,1.8,ROT,2)+t(195,152,'11,6',2.8,{z:38,a:'end',c:G})+t(290,95,'7 + 9 = 16',2.2,{z:19,c:O}))],
  ['Prozent heißt: von hundert. Von diesen 100 Kästchen sind 25 gefärbt. Das sind 25 Prozent.',b(Array.from({length:100},(_,i)=>`<rect x="${50+i%10*16}" y="${20+Math.floor(i/10)*16}" width="16" height="16" fill="${i<25?O:'none'}" ${i<25?`class="fill" style="--d:${.4+i*.05}s"`:''} stroke="currentColor" stroke-width="1"/>`).join('')+t(280,90,'25 %',1.9,{z:34,c:O})+t(280,130,'= 25/100',2.6,{z:22}))],
  ['30 % von 80: 1 Prozent ist 80 geteilt durch 100, also 0,8. Mal 30 ergibt 24.',b(zeilen(['80 : 100 = 0,8','0,8 · 30 = 24'],.4,1.8,{y:70,dy:50,z:30,c:[B,G]})+t(180,175,'oder: 10 % sind 8, dreimal sind 24',4,{z:18}))]],
 mm:{w:'regler',a:'Stelle 35 % ein.',min:0,max:100,step:5,start:0,goal:35,draw:v=>b(Array.from({length:100},(_,i)=>`<rect x="${90+i%10*18}" y="${8+Math.floor(i/10)*18}" width="18" height="18" fill="${i<v?O:'none'}" stroke="currentColor" stroke-width="1"/>`).join(''),196),label:v=>`${v} von 100 Kästchen`,tipp:'Prozent heißt: von hundert. Du brauchst 35 Kästchen.',gut:'35 % = 35/100 = 0,35.'},
 m:['1 % = 1/100','Prozentwert: Zahl durch 100 teilen, dann mal die Prozente nehmen. Beim Addieren: Komma unter Komma.'],
 p:[[0,'Schreibe die Zahlen untereinander, Komma unter Komma. Achte auf den Übertrag bei den Zehnteln.'],[1,'50 % ist die Hälfte, 25 % ein Viertel, 10 % ein Zehntel. Oder: durch 100, dann mal die Prozente.']]});

const dreieck=(at=0)=>`<path class="fill" style="--d:${at}s" d="M60 165H300L130 35Z" fill="${B}" opacity=".3"/><path d="M60 165H300L130 35Z" fill="none" stroke="currentColor" stroke-width="3.5"/>`;
L('Winkel und Rechenregeln',{
 f:[['Ein Dreieck hat drei Winkel: Alpha, Beta und Gamma.',b(dreieck(.2)+k(82,152,15,O,.6)+k(262,152,15,G,1.2)+k(135,62,15,ROT,1.8)+t(82,158,'α',.8,{z:18,c:'#1c2340'})+t(262,158,'β',1.4,{z:18,c:'#1c2340'})+t(135,68,'γ',2,{z:18,c:'#1c2340'}))],
  ['Reiße die drei Ecken ab und lege sie aneinander. Sie ergeben immer eine gerade Linie, also 180 Grad.',b(l(40,140,320,140,.3)+[[0,53,O],[53,90,G],[90,180,ROT]].map(([a,z,c],i)=>{const p=g=>`${(180-90*Math.cos(g*Math.PI/180)).toFixed(1)} ${(140-90*Math.sin(g*Math.PI/180)).toFixed(1)}`;return V(.8+i*.8,`<path d="M180 140L${p(a)}A90 90 0 0 1 ${p(z)}Z" fill="${c}" fill-opacity=".6" stroke="currentColor" stroke-width="2"/>`)}).join('')+t(180,185,'α + β + γ = 180°',3.2,{z:26}))],
  ['Kennst du zwei Winkel, ziehst du beide von 180 Grad ab. 180 minus 60 minus 50 ist 70.',b(zeilen(['180° − 60° = 120°','120° − 50° = 70°'],.5,1.8,{y:80,dy:55,z:30,c:[I,G]}))],
  ['Eine wichtige Rechenregel: Punkt vor Strich. Mal und geteilt kommen zuerst, dann plus und minus.',b(t(180,55,'4 + 3 · 5',.3,{z:38})+`<rect class="draw" style="--d:1.2s" x="170" y="20" width="98" height="48" rx="10" fill="none" stroke="${O}" stroke-width="4"/>`+t(180,115,'4 + 15',2.2,{z:34,c:O})+t(180,170,'= 19',3.4,{z:34,c:G}))]],
 mm:{w:'folge',a:'Rechne 6 + 4 · 7. Tippe die Schritte der Reihe nach an.',teile:['4 · 7 = 28','6 + 28 = 34'],falsch:['6 + 4 = 10','10 · 7 = 70'],tipp:'Punkt vor Strich: Wo steht das Malzeichen?',gut:'6 + 4 · 7 = 34, nicht 70.'},
 m:['α + β + γ = 180°<br>Punkt vor Strich','Alle drei Winkel im Dreieck ergeben zusammen immer 180°.'],
 p:[[0,'Alle drei Winkel ergeben 180°. Zieh die beiden bekannten Winkel davon ab.'],[1,'Rechne zuerst die Malaufgabe. Dann kommt das Plus.']]});

L('Dreisatz und Gleichungen',{
 f:[['Dreisatz: 5 Stifte kosten 10 Euro. Was kosten 8 Stifte? Rechne zuerst aus, was ein Stift kostet.',b(t(110,50,'5 Stifte',.3)+t(260,50,'10 €',.6)+t(110,110,'1 Stift',1.8,{c:B})+t(260,110,'2 €',2.6,{c:B})+l(54,60,54,100,1.2,O)+t(16,86,': 5',1.4,{z:17,c:O,a:'start'})+l(325,60,325,100,2.2,O)+t(315,86,': 5',2.4,{z:17,c:O,a:'end'}))],
  ['Dann nimmst du mal 8. 8 Stifte kosten 16 Euro.',b(t(110,40,'5 Stifte',0)+t(260,40,'10 €',0)+t(110,95,'1 Stift',0,{c:B})+t(260,95,'2 €',0,{c:B})+t(180,122,'beide Seiten · 8',.8,{z:17,c:O})+t(110,160,'8 Stifte',1.6,{c:G})+t(260,160,'16 €',2.4,{c:G}))],
  ['Eine Gleichung ist wie eine Waage. Beide Seiten sind gleich schwer. 3 x plus 2 ist 14.',b(l(60,120,300,120,.2,I,5)+`<path d="M180 120L160 170H200Z" fill="currentColor"/>`+[0,1,2].map(i=>r(65+i*32,90,28,28,B,.6+i*.2)+t(79+i*32,111,'x',.7+i*.2,{z:18})).join('')+k(100,78,8,O,1.4)+k(120,78,8,O,1.6)+t(262,110,'14',2,{z:30})+t(180,45,'3 · x + 2 = 14',2.6,{z:28}))],
  ['Mach auf beiden Seiten das Gleiche. Erst minus 2, dann geteilt durch 3. Also ist x gleich 4.',b(zeilen(['3 · x + 2 = 14','3 · x = 12','x = 4'],.3,1.9,{x:140,y:50,dy:58,z:28,c:[I,B,G]})+t(300,80,'− 2',1.4,{c:O})+t(300,138,': 3',3.2,{c:O}))]],
 mm:{w:'folge',a:'Löse 4 · x + 6 = 26. Tippe die Schritte der Reihe nach an.',teile:['beide Seiten − 6','4 · x = 20','beide Seiten : 4','x = 5'],falsch:['beide Seiten + 6'],tipp:'Zuerst muss die 6 weg. Danach die 4 vor dem x.',gut:'Probe: 4 · 5 + 6 = 26.'},
 m:['erst auf 1, dann mal','Dreisatz: erst den Preis für 1 Stück. Gleichung: auf beiden Seiten immer das Gleiche tun.'],
 p:[[0,'Rechne zuerst aus, was 1 Stift kostet. Nimm das dann mal die gesuchte Anzahl.'],[1,'Zieh zuerst die Zahl ohne x ab. Teile dann durch die Zahl vor dem x.']]});

L('Teilbarkeit: ggT und kgV',{
 f:[['Quersumme heißt: alle Ziffern zusammenzählen. Ist sie durch 3 teilbar, dann ist auch die Zahl durch 3 teilbar.',b(zeilen(['471','4 + 7 + 1 = 12','12 : 3 = 4 ✓'],.3,1.6,{y:55,dy:55,z:32,c:[I,O,G]}))],
  ['Der ggT ist der größte gemeinsame Teiler. Schreibe alle Teiler von 12 und von 18 auf. Die größte gemeinsame Zahl ist 6.',b(t(30,60,'12:',.2,{a:'start'})+[1,2,3,4,6,12].map((x,i)=>t(95+i*44,60,x,.4+i*.2,{c:[1,2,3,6].includes(x)?B:I})).join('')+t(30,110,'18:',1.8,{a:'start'})+[1,2,3,6,9,18].map((x,i)=>t(95+i*44,110,x,2+i*.2,{c:[1,2,3,6].includes(x)?B:I})).join('')+k(271,53,20,'none',3.6)+k(227,103,20,'none',3.6)+t(180,175,'ggT = 6',4,{z:30,c:G}))],
  ['Das kgV ist das kleinste gemeinsame Vielfache. Spring in Vierern und in Sechsern. Bei 12 treffen sie sich zum ersten Mal.',b(nl(0,14,{lab:2,hops:[[0,4,'4',.3],[4,8,'4',1],[8,12,'4',1.7]],y:100})+`<g transform="translate(0 200) scale(1 -1)">`+[[0,6,2.4],[6,12,3.1]].map(([a,z,at])=>`<path class="draw" style="--d:${at}s" d="M${20+a/14*320} 62Q${20+(a+z)/28*320} 5 ${20+z/14*320} 62" fill="none" stroke="${B}" stroke-width="4"/>`).join('')+'</g>'+t(180,194,'kgV = 12',4,{z:22,c:G}))]],
 mm:{w:'sortier',a:'Prüfe mit der Quersumme: Ist die Zahl durch 3 teilbar?',boxes:['durch 3 teilbar','nicht teilbar'],items:[['27',0],['41',1],['123',0],['200',1],['315',0]],tipp:'Zähle alle Ziffern zusammen. Ist das Ergebnis in der Dreierreihe?',gut:'Die Quersumme verrät es.'},
 m:['ggT: größter Teiler<br>kgV: kleinstes Vielfaches','Quersumme durch 3 teilbar: Zahl durch 3 teilbar. Bei der 9 geht es genauso.'],
 p:[[0,'Welche Zahlen teilen beide? Fang bei der kleineren Zahl an und such die größte.'],[1,'Sag die Reihe der größeren Zahl auf. Welche Zahl kommt zuerst auch in der anderen Reihe vor?']]});

L('Brüche kürzen und addieren',{
 f:[['Kürzen heißt: Zähler und Nenner durch die gleiche Zahl teilen. Aus 6/8 wird 3/4. Es bleibt gleich viel.',b(bar(30,30,220,8,Array(6).fill(O),Array(6).fill(.3),45)+frac(305,45,6,8,'f',.5,24)+V(1.8,bar(30,115,220,4,[O,O,O],[1.8,2,2.2],45))+frac(305,130,3,4,'pop',2.6,24)+t(140,100,'beide : 2',1.4,{z:18,c:ROT}))],
  BRUECHE[2],BRUECHE[3],BRUECHE[4]],
 mm:{w:'felder',a:'Rechne 1/2 + 1/8. Färbe so viele Achtel, wie herauskommen.',cols:8,rows:1,goal:5,label:n=>`${n}/8`,tipp:'1/2 sind 4/8. Dazu kommt noch 1/8.',gut:'4/8 + 1/8 = 5/8.'},
 m:[`${br(1,2)} + ${br(1,4)} = ${br(2,4)} + ${br(1,4)} = ${br(3,4)}`,'Erst gleiche Nenner machen, dann nur die Zähler zusammenzählen.'],
 p:[[0,'Suche die größte Zahl, die Zähler und Nenner teilt. Teile beide durch diese Zahl.'],[2,'Erweitere beide Brüche auf den gemeinsamen Nenner. Zähle dann die Zähler zusammen.']]});

const komma=(z,v)=>{let s=z.join('');while(s.length<=v)s+='0';const a=s.slice(0,v).replace(/^0+(?=\d)/,''),c=s.slice(v).replace(/0+$/,'');return a+(c?','+c:'')};
L('Dezimalzahlen rechnen',{
 f:[['Mal 10: Das Komma wandert eine Stelle nach rechts. Mal 100: zwei Stellen.',b(zeilen(['3,45 · 10 = 34,5','3,45 · 100 = 345'],.4,1.8,{y:75,dy:60,z:32,c:[O,B]}))],
  ['Geteilt durch 10: Das Komma wandert nach links. Fehlt eine Ziffer, schreibst du eine 0.',b(zeilen(['27 : 10 = 2,7','27 : 100 = 0,27'],.4,1.8,{y:75,dy:60,z:32,c:[O,B]}))],
  ['0,3 mal 4: Rechne erst ohne Komma. 3 mal 4 ist 12. Eine Stelle nach dem Komma, also 1,2.',b([0,1,2,3].map(i=>bar(20+i*82,30,74,10,[O,O,O],[.3+i*.4,.3+i*.4,.3+i*.4],36)).join('')+zeilen(['3 · 4 = 12','0,3 · 4 = 1,2'],2,1.5,{y:115,dy:50,z:30,c:[I,G]}))],
  ['Vom Bruch zur Dezimalzahl: Erweitere auf Zehntel oder Hundertstel. 3/4 sind 75/100, also 0,75.',b(frac(80,75,3,4,'f',.3,36)+t(140,100,'=',.9,{z:32})+frac(205,75,75,100,'f',1.4,36)+t(262,100,'=',2,{z:32})+t(310,100,'0,75',2.6,{z:28,c:G}))]],
 mm:{w:'regler',a:'Rechne 2,475 · 100. Schieb das Komma an die richtige Stelle.',min:1,max:4,start:1,goal:3,draw:v=>b([2,4,7,5].map((x,i)=>`<text x="${80+i*62}" y="105" font-size="58" font-weight="700" text-anchor="middle" fill="currentColor">${x}</text>`).join('')+`<text x="${80+(v-1)*62+31}" y="107" font-size="72" font-weight="700" text-anchor="middle" fill="${ROT}">,</text>`,150),label:v=>komma([2,4,7,5],v),tipp:'100 hat zwei Nullen. Das Komma wandert zwei Stellen nach rechts.',gut:'2,475 · 100 = 247,5.'},
 m:['· 10 → Komma nach rechts<br>: 10 → Komma nach links','So viele Nullen, so viele Stellen wandert das Komma.'],
 p:[[1,'Zähle die Nullen. So viele Stellen wandert das Komma nach rechts.'],[2,'Rechne ohne Komma. Setze dann eine Stelle nach dem Komma ab.']]});

L('Größen umrechnen',{
 f:[['Kilo heißt tausend. 2,5 Kilometer sind 2500 Meter.',b(zeilen(['1 km = 1000 m','2,5 · 1000 = 2500','2,5 km = 2500 m'],.3,1.6,{y:55,dy:55,z:29,c:[B,I,G]}))],
  ['Von klein nach groß teilst du. 3400 Gramm geteilt durch 1000 sind 3,4 Kilogramm.',b(t(90,70,'3400 g',.3,{z:28})+l(150,62,215,62,1,O)+t(182,48,': 1000',1.3,{z:17,c:O})+t(280,70,'3,4 kg',2,{z:28,c:G})+t(90,150,'2 l',2.8,{z:28})+l(130,142,215,142,3.3,B)+t(172,128,'· 1000',3.6,{z:17,c:B})+t(285,150,'2000 ml',4.2,{z:28,c:G}))],
  ['Zeit ist anders: 1 Stunde hat 60 Minuten. 2 Stunden 15 Minuten sind 120 plus 15, also 135 Minuten.',b(uhr(65,70,45,1,0,.3,0,60)+uhr(180,70,45,2,0,1,0,60)+uhr(295,70,45,2,15,1.7,0,15)+t(65,145,'60',.6)+t(180,145,'60',1.3)+t(295,145,'15',2)+t(180,188,'= 135 Minuten',2.8,{z:26,c:G}))],
  ['Bei Flächen: Ein Quadratmeter ist 10 Dezimeter mal 10 Dezimeter. Das sind 100 Quadratdezimeter.',b(Array.from({length:100},(_,i)=>`<rect class="fill" style="--d:${.3+Math.floor(i/10)*.15}s" x="${50+i%10*16}" y="${20+Math.floor(i/10)*16}" width="16" height="16" fill="${B}" stroke="currentColor" stroke-width="1"/>`).join('')+t(285,85,'10 · 10',2.2,{z:26})+t(285,125,'= 100 dm²',3,{z:24,c:G}))]],
 mm:{w:'sortier',a:'Welche Zahl gehört in die Lücke?',boxes:['1000','100','60'],items:[['1 km = ? m',0],['1 h = ? min',2],['1 m² = ? dm²',1],['1 kg = ? g',0],['1 m = ? cm',1],['1 l = ? ml',0]],tipp:'Kilo und Milli gehören zur 1000. Zeit rechnet mit 60. Bei m und cm sind es 100.',gut:'Diese Zahlen brauchst du immer wieder.'},
 m:['groß → klein: mal<br>klein → groß: geteilt','km, kg und l: 1000. Stunden: 60. Quadratmeter in dm²: 100.'],
 p:[[1,'Jede Stunde hat 60 Minuten. Zähle die übrigen Minuten dazu.'],[2,'Von Gramm zu Kilogramm teilst du durch 1000. Das Komma wandert drei Stellen nach links.']]});

L('Negative Zahlen',{
 f:[['Links von der Null stehen die negativen Zahlen. Du kennst sie vom Thermometer: minus 5 Grad ist kälter als 0 Grad.',b(nl(-6,6,{pt:[[0,'#fff',.3],[-5,B,1]]})+t(95,60,'kälter',1.6,{c:B})+t(265,60,'wärmer',2.2,{c:ROT})+l(140,80,40,80,1.8,B)+l(220,80,320,80,2.4,ROT))],
  ['Plus heißt: nach rechts gehen. Von minus 4 gehst du 6 Schritte und landest bei 2.',b(t(180,40,'−4 + 6 = 2',4.4,{z:30})+nl(-6,6,{hops:[-4,-3,-2,-1,0,1].map((x,i)=>[x,x+1,'',.8+i*.5]),pt:[[-4,B,.2],[2,G,3.9]]}))],
  ['Schneller geht es in zwei Teilen: 4 Schritte bis zur Null, dann noch 2.',b(nl(-6,6,{hops:[[-4,0,'4',.5],[0,2,'2',1.8,ROT]],pt:[[-4,B,.2],[2,G,2.8]]}))],
  ['Der Abstand zwischen minus 3 und 5: Von minus 3 bis 0 sind es 3, von 0 bis 5 sind es 5. Zusammen 8.',b(nl(-6,6,{hops:[[-3,0,'3',.5],[0,5,'5',1.6,ROT]],pt:[[-3,B,.2],[5,B,.2]]})+t(180,35,'3 + 5 = 8',3.2,{z:28}))]],
 mm:{w:'strahl',a:'Es sind −5 °C. Es wird 7 Grad wärmer. Zieh den Punkt zur neuen Temperatur.',min:-6,max:6,start:-5,goal:2,tipp:'Von −5 bis 0 sind es 5 Schritte. Wie viele fehlen dann noch bis 7?',gut:'−5 + 7 = 2.'},
 m:['<span style="color:#3b8fd9">← minus</span> &nbsp; 0 &nbsp; <span style="color:#e0533d">plus →</span>','Geh zuerst bis zur 0. Zähle dann den Rest weiter.'],
 p:[[0,'Wie viele Schritte sind es bis zur 0? Zieh sie ab. Der Rest geht nach rechts weiter.'],[2,'Zähle den Weg bis zur 0 und den Weg nach der 0 zusammen.']]});

const saeulen=(vs,v)=>vs.map((x,i)=>`<rect x="${50+i*70}" y="${170-x*17}" width="48" height="${x*17}" fill="${B}" fill-opacity=".6" stroke="currentColor" stroke-width="2"/><text x="${74+i*70}" y="190" font-size="16" font-weight="700" text-anchor="middle" fill="currentColor">${x}</text>`).join('')+(v===undefined?'':`<line x1="30" y1="${170-v*17}" x2="340" y2="${170-v*17}" stroke="${O}" stroke-width="5"/>`);
L('Mittelwert, Prozent, Quadratzahlen',{
 f:[['Mittelwert heißt: Alle bekommen gleich viel. Zähle alles zusammen und teile durch die Anzahl.',b([2,6,4].map((x,i)=>punkte(x,1,70+i*50,150,-24,B,.2+i*.3,.08,10)).join('')+t(265,60,'2 + 6 + 4 = 12',1.6,{z:20})+t(265,105,'12 : 3 = 4',2.8,{z:24,c:G})+l(45,68,195,68,3.6,O))],
  ['Wie viel Prozent sind 12 von 60? Teile 12 durch 60. Das ist 0,2. Mal 100 ergibt 20 Prozent.',b(bar(30,30,300,5,[O],[.4],45)+t(60,60,'12',.6)+t(318,105,'60',.6)+zeilen(['12 : 60 = 0,2','= 20 %'],1.6,1.5,{x:150,y:135,dy:45,z:28,c:[I,G]}))],
  ['Eine Quadratzahl ist eine Zahl mal sich selbst. 5 hoch 2 ist 5 mal 5, also 25. Das sieht aus wie ein Quadrat.',b(punkte(25,5,60,30,34,G,.3,.06,13)+t(285,80,'5² = 5 · 5',2.2,{z:25})+t(285,125,'= 25',3,{z:30,c:G}))],
  ['Schriftlich teilen: 276 geteilt durch 12. Die 12 passt 2 mal in 27, Rest 3. Hole die 6: 36 geteilt durch 12 ist 3. Also 23.',b(t(180,45,'276 : 12 = 23',4.6,{z:30})+zeilen(['27 : 12 = 2 Rest 3','36 : 12 = 3'],.5,2,{y:105,dy:52,z:26,c:[O,B]}))]],
 mm:{w:'regler',a:'Stelle die Linie auf den Mittelwert von 3, 7, 6 und 4.',min:1,max:9,start:1,goal:5,draw:v=>b(saeulen([3,7,6,4],v)),label:v=>`Linie bei ${v}`,tipp:'Zähle 3 + 7 + 6 + 4 zusammen und teile durch 4.',gut:'20 : 4 = 5. Was über der Linie ist, füllt die Lücken darunter.'},
 m:['Summe : Anzahl','Prozent: Teil durch Ganzes, dann mal 100. Quadratzahl: die Zahl mal sich selbst.'],
 p:[[0,'Zähle alle Zahlen zusammen. Teile dann durch 4, denn es sind vier Zahlen.'],[1,'Teile die erste Zahl durch die zweite. Nimm das Ergebnis mal 100.']]});

const winkel=g=>{const w=g*Math.PI/180,x=180+130*Math.cos(w),y=160-130*Math.sin(w);return `<line x1="180" y1="160" x2="330" y2="160" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><line x1="180" y1="160" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><path d="M225 160A45 45 0 0 0 ${(180+45*Math.cos(w)).toFixed(1)} ${(160-45*Math.sin(w)).toFixed(1)}" fill="none" stroke="${O}" stroke-width="5"/>`};
const klein=(g,x,name,wert,at)=>V(at,`<g transform="translate(${x+(g>90?-20:-44)} -10) scale(.55)">${winkel(g)}</g>`)+t(x+62,120,name,at+.3,{z:19})+t(x+62,148,wert,at+.5,{z:15});
L('📐 Vierecke und Winkel',{
 f:[['Ein spitzer Winkel ist kleiner als 90 Grad. Ein rechter Winkel hat genau 90 Grad. Ein stumpfer Winkel ist größer.',b(klein(45,0,'spitz','unter 90°',.3)+klein(90,115,'recht','genau 90°',1.5)+klein(130,235,'stumpf','über 90°',2.7))],
  ['Nebenwinkel liegen nebeneinander auf einer geraden Linie. Zusammen haben sie 180 Grad. 180 minus 125 ist 55.',b(l(20,150,340,150,.1)+l(180,150,250,50,.5)+t(215,138,'?',.9,{c:G})+`<path d="M145 150A35 35 0 0 1 200 121" fill="none" stroke="${O}" stroke-width="4"/>`+t(130,115,'125°',1.1,{c:O})+t(180,190,'180° − 125° = 55°',2.4,{z:25,c:G}))],
  ['Quadrat und Raute haben 4 gleich lange Seiten. Nur das Quadrat hat auch rechte Winkel.',b(r(45,45,95,95,B,.3,.4)+t(92,175,'Quadrat',.6)+V(1.6,`<path d="M265 35L325 92L265 150L205 92Z" fill="${O}" fill-opacity=".4" stroke="currentColor" stroke-width="2.5"/>`)+t(265,178,'Raute',1.9))],
  ['Beim Parallelogramm sind je zwei Seiten parallel und gleich lang. Beim Trapez sind nur zwei Seiten parallel.',b(V(.3,`<path d="M20 140H130L165 55H55Z" fill="${G}" fill-opacity=".4" stroke="currentColor" stroke-width="2.5"/>`)+t(92,175,'Parallelogramm',.6,{z:18})+V(1.8,`<path d="M200 140H345L310 55H240Z" fill="${ROT}" fill-opacity=".4" stroke="currentColor" stroke-width="2.5"/>`)+t(272,175,'Trapez',2.1,{z:18}))]],
 mm:{w:'regler',a:'Stelle einen stumpfen Winkel von 120° ein.',min:10,max:170,step:10,start:40,goal:120,draw:v=>b(winkel(v),175),label:v=>`${v}° (${v<90?'spitz':v===90?'recht':'stumpf'})`,tipp:'Stumpf heißt größer als 90°. Schieb weiter bis 120°.',gut:'120° liegt zwischen 90° und 180°.'},
 m:['spitz &lt; 90° &lt; stumpf','Nebenwinkel und die drei Winkel im Dreieck ergeben zusammen 180°.'],
 p:[[1,'Vergleiche mit der Ecke eines Blattes. Ist der Winkel kleiner, gleich oder größer?'],[2,'Beide Winkel zusammen ergeben eine gerade Linie, also 180°.']]});

L('📐 Fläche und Umfang',{
 f:[FLAECHE[1],FLAECHE[3],
  ['Der Umfang ist der Weg außen herum. 4 plus 3 plus 4 plus 3 sind 14 Zentimeter.',b(r(90,35,176,120,B,0,.2)+l(90,35,266,35,.4,O,6)+l(266,35,266,155,1.3,O,6)+l(266,155,90,155,2.2,O,6)+l(90,155,90,35,3.1,O,6)+t(178,26,'4 cm',.7,{z:17})+t(300,100,'3 cm',1.6,{z:17})+t(180,190,'2 · 4 + 2 · 3 = 14 cm',3.8))],
  ['Ein Dreieck ist halb so groß wie das passende Rechteck. Also: Grundseite mal Höhe, geteilt durch 2.',b(V(.2,`<rect x="80" y="30" width="200" height="110" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="7 5"/>`)+V(.8,`<path d="M80 140H280L150 30Z" fill="${O}" fill-opacity=".6" stroke="currentColor" stroke-width="3"/>`)+l(150,30,150,140,1.8,B)+t(168,100,'h',2,{c:B})+t(180,165,'g',2.2,{c:B})+t(180,194,'A = g · h : 2',2.8,{z:24}))],
  ['Beim Parallelogramm schneidest du links ein Dreieck ab und setzt es rechts an. So wird es ein Rechteck: Grundseite mal Höhe.',b(V(.1,`<path d="M110 140H250L300 40H110Z" fill="${G}" fill-opacity=".45" stroke="currentColor" stroke-width="2.5"/>`)+`<g class="out" style="--d:1.8s"><path d="M60 140H110V40Z" fill="${O}" fill-opacity=".7" stroke="currentColor" stroke-width="2.5"/></g>`+V(2.4,`<path d="M250 140H300V40Z" fill="${O}" fill-opacity=".7" stroke="currentColor" stroke-width="2.5"/>`)+t(180,185,'A = g · h',3,{z:26}))]],
 mm:{w:'regler',a:'Das Rechteck ist 4 cm hoch. Stelle es so ein, dass die Fläche 28 cm² ist.',min:1,max:9,start:2,goal:7,draw:v=>b(Array.from({length:v*4},(_,i)=>`<rect x="${20+i%v*35}" y="${12+Math.floor(i/v)*35}" width="35" height="35" fill="${B}" fill-opacity=".4" stroke="currentColor" stroke-width="1.5"/>`).join(''),165),label:v=>`${v} · 4 = ${v*4} cm²`,tipp:'Welche Zahl mal 4 ergibt 28?',gut:'7 · 4 = 28 cm².'},
 m:['Rechteck: a · b<br>Dreieck: g · h : 2<br>Parallelogramm: g · h','Fläche in cm², Umfang in cm.'],
 p:[[0,'Fläche: Länge mal Breite. Umfang: alle vier Seiten zusammenzählen. Was ist gefragt?'],[1,'Nimm Grundseite mal Höhe. Teile dann durch 2.']]});

// Quader aus kleinen Würfeln (Schrägbild): a breit, b tief, c hoch, von unten aufgebaut
const wuerfel=(a,bb,c,s,x0,y0,at=0,dt=.6)=>{let o='';for(let z=0;z<c;z++)for(let y=bb-1;y>=0;y--)for(let x=0;x<a;x++){const q=s*.45,X=x0+x*s+y*q,Y=y0-z*s-y*q;o+=V((at+z*dt+(bb-1-y)*.12).toFixed(2),`<path d="M${X} ${Y}h${s}v${-s}h${-s}z" fill="#8fc0ea" stroke="#1c2340" stroke-width="1.5"/><path d="M${X} ${Y-s}l${q} ${-q}h${s}l${-q} ${q}z" fill="#c5dff5" stroke="#1c2340" stroke-width="1.5"/><path d="M${X+s} ${Y}l${q} ${-q}v${-s}l${-q} ${q}z" fill="#5a9bd0" stroke="#1c2340" stroke-width="1.5"/>`)}return o};
L('📐 Volumen und Oberfläche',{
 f:[['Das Volumen sagt, wie viele kleine Würfel in den Körper passen. In die unterste Schicht passen 4 mal 2, also 8 Würfel.',b(wuerfel(4,2,1,38,60,150,.3)+t(180,190,'4 · 2 = 8',1.6,{z:26}))],
  ['Mit 3 Schichten übereinander sind es 8 mal 3, also 24 Würfel. Volumen ist Länge mal Breite mal Höhe.',b(wuerfel(4,2,3,34,40,140,.3,.9)+t(284,80,'V = a · b · c',3,{z:19})+t(284,115,'4 · 2 · 3 = 24',3.8,{z:19,c:G})+t(284,150,'cm³',4.3,{z:20}))],
  ['Die Oberfläche ist alles, was du außen anmalen kannst. Ein Quader hat 6 Flächen, immer zwei sind gleich.',b([[130,60,100,50,B],[130,150,100,50,B],[130,20,100,40,O],[130,110,100,40,O],[90,60,40,50,G],[230,60,40,50,G]].map(([x,y,w,hh,c],i)=>r(x,y,w,hh,c,.3+Math.floor(i/2)*1+i%2*.4,.6)).join(''),205)],
  ['Rechne die drei verschiedenen Flächen aus, zähle sie zusammen und nimm sie mal 2.',b(zeilen(['a · b','a · c','b · c'],.3,.8,{x:80,y:55,dy:48,z:28,c:[O,B,G]})+l(135,30,135,165,2.6)+t(180,110,'· 2',3,{z:32,a:'start'}))]],
 mm:{w:'regler',a:'Der Boden ist 3 cm mal 2 cm. Stelle die Höhe so ein, dass das Volumen 24 cm³ ist.',min:1,max:5,start:1,goal:4,draw:v=>b(wuerfel(3,2,v,30,110,182,0,0).replace(/class="f"/g,'')),label:v=>`3 · 2 · ${v} = ${6*v} cm³`,tipp:'In jeder Schicht sind 6 Würfel. Wie viele Schichten brauchst du für 24?',gut:'3 · 2 · 4 = 24 cm³.'},
 m:['V = a · b · c<br>O = 2 · (a·b + a·c + b·c)','Volumen in cm³ (füllen), Oberfläche in cm² (anmalen).'],
 p:[[0,'Nimm Länge mal Breite, das ist eine Schicht. Dann mal die Höhe.'],[1,'Beim Würfel sind alle Kanten gleich lang. Rechne a · a · a.']]});

const kreis=(x,y,q,o='')=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${B}" fill-opacity=".25" stroke="currentColor" stroke-width="3.5"/><circle cx="${x}" cy="${y}" r="4" fill="currentColor"/>${o}`;
L('📐 Kreis',{
 f:[['Der Radius geht von der Mitte bis zum Rand. Der Durchmesser geht ganz durch den Kreis. Er ist doppelt so lang.',b(kreis(120,100,80)+l(120,100,176,43,.5,ROT,5)+t(160,85,'r',1,{c:ROT,a:'start'})+l(40,100,200,100,1.8,G,5)+t(100,125,'d',2.3,{c:G})+t(280,105,'d = 2 · r',3,{z:26}))],
  ['Rolle den Kreis einmal ab. Der Weg ist etwas mehr als dreimal so lang wie der Durchmesser. Diese Zahl heißt Pi, ungefähr 3,14.',b(kreis(50,60,38)+l(12,60,88,60,.4,G,5)+[0,1,2].map(i=>l(30+i*92,130,122+i*92,130,1.2+i*.8,[G,O,G][i],7)+t(76+i*92,120,'d',1.6+i*.8,{z:18})).join('')+l(306,130,319,130,3.6,ROT,7)+t(180,180,'Umfang = 3,14 · d',4.2,{z:25}))],
  ['Der Flächeninhalt: Ein Quadrat über dem Radius passt etwas mehr als dreimal in den Kreis. Fläche ist Pi mal r mal r.',b(kreis(110,100,80)+r(110,20,80,80,O,.8,.55)+t(150,68,'r · r',1.2,{z:19})+t(275,85,'A = 3,14 · r · r',2.4,{z:19})+t(275,125,'r = 2: A = 12,56',3.6,{z:18,c:G}))]],
 mm:{w:'regler',a:'Der Durchmesser soll 10 cm sein. Stelle den richtigen Radius ein.',min:1,max:8,start:2,goal:5,draw:v=>b(kreis(180,100,v*11.5)+`<line x1="180" y1="100" x2="${180+v*11.5}" y2="100" stroke="${ROT}" stroke-width="5"/>`),label:v=>`r = ${v} cm`,tipp:'Der Radius ist die Hälfte vom Durchmesser.',gut:'r = 5 cm, d = 10 cm. Der Umfang ist 3,14 · 10 = 31,4 cm.'},
 m:['u = 3,14 · d<br>A = 3,14 · r · r','d ist doppelt so lang wie r. Schau genau hin, was gegeben ist.'],
 p:[[0,'Hier ist der Durchmesser d gegeben. Rechne 3,14 mal d.'],[2,'Rechne zuerst r mal r. Dann mal 3,14.']]});

const gitter=(s=28,ox=60,oy=170)=>Array.from({length:8},(_,i)=>`<line x1="${ox+i*s}" y1="${oy}" x2="${ox+i*s}" y2="${oy-5*s}" stroke="var(--line)" stroke-width="2"/><text x="${ox+i*s}" y="${oy+18}" font-size="14" text-anchor="middle" fill="currentColor">${i}</text>`).join('')+Array.from({length:6},(_,j)=>`<line x1="${ox}" y1="${oy-j*s}" x2="${ox+7*s}" y2="${oy-j*s}" stroke="var(--line)" stroke-width="2"/>`+(j?`<text x="${ox-14}" y="${oy-j*s+5}" font-size="14" text-anchor="middle" fill="currentColor">${j}</text>`:'')).join('')+`<path d="M${ox} ${oy-5*s-10}V${oy}H${ox+7*s+12}" fill="none" stroke="currentColor" stroke-width="3"/>`;
L('📐 Koordinaten, Symmetrie, Dreiecke',{
 f:[['Ein Punkt hat zwei Zahlen. Die erste heißt x: So weit gehst du nach rechts. Die zweite heißt y: So weit gehst du nach oben.',b(gitter()+l(60,170,172,170,.6,B,6)+l(172,170,172,114,2,O,6)+k(172,114,8,ROT,3.2)+t(300,90,'P(4 | 2)',3.6,{z:22}),195)],
  ['Eine Symmetrieachse ist wie eine Faltlinie. Das Rechteck hat 2, das gleichseitige Dreieck hat 3.',b(r(25,60,135,80,B,0,.3)+l(92,40,92,160,.6,ROT)+l(10,100,175,100,1.2,ROT)+`<path d="M270 40L330 144H210Z" fill="${G}" fill-opacity=".3" stroke="currentColor" stroke-width="3"/>`+l(270,25,270,160,2,ROT)+l(195,153,315,83,2.6,ROT)+l(345,153,225,83,3.2,ROT))],
  ['Beim Dreieck entscheidet der größte Winkel. Unter 90 Grad: spitzwinklig. Genau 90: rechtwinklig. Darüber: stumpfwinklig.',b([['M15 130H105L62 45Z','spitzwinklig',G,60],['M135 130H225L135 50Z','rechtwinklig',B,180],['M275 130H350L240 70Z','stumpfwinklig',O,295]].map(([p,n,c,x],i)=>V(.3+i*1.2,`<path d="${p}" fill="${c}" fill-opacity=".4" stroke="currentColor" stroke-width="3"/>`)+t(x,165,n,.6+i*1.2,{z:16})).join(''))]],
 mm:{w:'punkt',a:'Setze den Punkt P(6 | 3). Tippe ins Gitter.',goal:[6,3],tipp:'Geh zuerst 6 nach rechts, dann 3 nach oben.',gut:'P(6 | 3): 6 nach rechts, 3 nach oben.'},
 m:['P(x | y)','Zuerst nach rechts (x), dann nach oben (y). So steht es auch im Alphabet: x kommt vor y.'],
 p:[[0,'x: Wie weit rechts liegt P? y: Wie weit oben liegt P?'],[2,'Such den größten Winkel. Ist er kleiner, gleich oder größer als 90°?']]});

L('Brüche mal und geteilt',{
 f:[['Eine ganze Zahl mal einen Bruch: Nimm nur den Zähler mal. 3 mal 2/7 sind 6/7.',b([0,1,2].map(i=>V(.3+i*.7,bar(20+i*112,30,98,7,[O,O],[.4+i*.7,.4+i*.7],36))).join('')+bar(60,115,240,7,Array(6).fill(O),[2.4,2.5,2.6,2.7,2.8,2.9],42)+t(180,190,'3 · 2/7 = 6/7',3.4,{z:26}))],
  ['Bruch mal Bruch: 1/2 von 3/4. Färbe 3 von 4 Spalten. Nimm davon die Hälfte. Das sind 3 von 8 Feldern.',b([0,1,2,3].map(i=>[0,1].map(j=>`<rect x="${40+i*42}" y="${30+j*55}" width="42" height="55" fill="${i<3?B:'none'}" fill-opacity=".35" stroke="currentColor" stroke-width="2"/>`).join('')).join('')+[0,1,2].map(i=>r(40+i*42,30,42,55,O,1.2+i*.3,.75)).join('')+frac(245,60,1,2,'f',.3,20)+t(268,72,'·',.3)+frac(290,60,3,4,'f',.3,20)+t(313,72,'=',2.4)+frac(337,60,3,8,'pop',2.8,20)+t(180,180,'oben mal oben, unten mal unten',3.4,{z:18}))],
  ['Geteilt durch einen Bruch: Nimm mal den Kehrwert. Dafür drehst du den zweiten Bruch um.',b(frac(60,60,2,5,'f',.3,30)+t(105,80,':',.3,{z:30})+frac(150,60,3,4,'f',.3,30)+t(195,80,'=',1.4,{z:30})+frac(240,60,2,5,'f',1.6,30)+t(280,80,'·',1.6,{z:30})+frac(320,60,`<tspan fill="${ROT}">4</tspan>`,`<tspan fill="${ROT}">3</tspan>`,'pop',2.2,30)+t(180,175,'= 8/15',3.4,{z:30,c:G}))],
  ['Gemischte Zahl als Bruch: 2 Ganze und 1/4. Ein Ganzes sind 4/4. Zwei Ganze sind 8/4, dazu 1/4. Das sind 9/4.',b([0,1,2].map(i=>V(.2+i*.5,bar(15+i*112,40,102,4,i<2?[O,O,O,O]:[B],[.4+i*.6,.4+i*.6,.4+i*.6,.4+i*.6],46))).join('')+zeilen(['2 · 4 + 1 = 9','2 1/4 = 9/4'],2.2,1.5,{y:130,dy:45,z:27,c:[I,G]}))]],
 mm:{w:'felder',a:'Rechne 2/3 · 3/4. Färbe so viele Zwölftel, wie herauskommen.',cols:4,rows:3,goal:6,label:n=>`${n}/12`,tipp:'Oben mal oben: 2 · 3. Unten mal unten: 3 · 4.',gut:'2/3 · 3/4 = 6/12.'},
 m:[`${br(2,3)} · ${br(3,4)} = ${br('2 · 3','3 · 4')}`,'Mal: oben mal oben, unten mal unten. Geteilt: mal den Kehrwert.'],
 p:[[0,'Nimm die beiden oberen Zahlen mal.'],[1,'Dreh den zweiten Bruch um. Dann nimm die beiden oberen Zahlen mal.']]});

L('Maßstab, proportional, antiproportional',{
 f:[['Maßstab 1 zu 10 000 heißt: 1 Zentimeter auf der Karte sind 10 000 Zentimeter in echt. Das sind 100 Meter.',b(r(40,35,110,75,'#cfe8c9',.2)+l(65,85,125,60,.7,ROT)+t(95,135,'1 cm',1,{z:20})+l(170,75,220,75,1.8,O)+t(280,70,'10 000 cm',2.4,{z:20})+t(280,105,'= 100 m',3.2,{z:26,c:G})+t(180,180,'3 cm sind 300 m',4.2,{z:24}))],
  ['Proportional: je mehr, desto mehr. In doppelter Zeit fährt der Zug doppelt so weit.',b(t(100,50,'1 h',.3)+t(250,50,'80 km',.6)+t(100,110,'2 h',1.6,{c:B})+t(250,110,'160 km',2,{c:B})+t(100,170,'3 h',3,{c:G})+t(250,170,'240 km',3.4,{c:G}))],
  ['Antiproportional: je mehr, desto weniger. 2 Maler brauchen 6 Stunden. 4 Maler brauchen nur 3 Stunden.',b(t(90,60,'👷👷',.3,{z:30})+r(170,40,150,26,O,.8,.7)+t(245,60,'6 h',1,{z:19})+t(90,120,'👷👷👷👷',1.8,{z:30})+r(170,100,75,26,G,2.3,.7)+t(208,120,'3 h',2.5,{z:19}))],
  ['Rechne zuerst aus, wie lange ein Maler allein braucht. 2 mal 6 sind 12 Stunden. Dann teile durch die neue Anzahl.',b(zeilen(['1 Maler: 2 · 6 = 12 h','3 Maler: 12 : 3 = 4 h'],.4,2,{y:80,dy:60,z:27,c:[B,G]}))]],
 mm:{w:'sortier',a:'Je mehr, desto mehr? Oder je mehr, desto weniger?',boxes:['mehr → mehr','mehr → weniger'],items:[['Brötchen und Preis',0],['Helfer und Arbeitszeit',1],['Fahrzeit und Strecke',0],['Kinder und Stück Kuchen für jeden',1],['Eimer Wasser und Gewicht',0]],tipp:'Stell dir vor, die erste Sache wird doppelt so viel. Wird die zweite größer oder kleiner?',gut:'Mehr → mehr heißt proportional, mehr → weniger heißt antiproportional.'},
 m:['proportional: mal<br>antiproportional: teilen','Überlege immer zuerst: Wird es mehr oder weniger?'],
 p:[[1,'Wie viele Stunden bräuchte ein Maler allein? Teile das durch die neue Anzahl.'],[2,'In jeder Stunde kommt gleich viel Strecke dazu. Rechne also mal.']]});

L('Klammern, Potenzen, Runden',{
 f:[['Was in der Klammer steht, rechnest du immer zuerst.',b(t(180,55,'4 · (2 + 3)',.3,{z:36})+`<rect class="draw" style="--d:1s" x="152" y="18" width="116" height="50" rx="10" fill="none" stroke="${O}" stroke-width="4"/>`+t(180,115,'4 · 5',2,{z:34,c:O})+t(180,172,'= 20',3.2,{z:34,c:G}))],
  ['Danach kommt Punkt vor Strich. 20 minus 3 mal 4: Rechne erst 3 mal 4.',b(zeilen(['20 − 3 · 4','20 − 12','= 8'],.3,1.6,{y:55,dy:55,z:34,c:[I,O,G]}))],
  ['Eine Potenz ist eine kurze Schreibweise. 2 hoch 4 heißt: die 2 viermal mit sich selbst mal nehmen. Das ist 16.',b(t(180,60,'2⁴',.3,{z:46})+t(180,115,'2 · 2 · 2 · 2',1.4,{z:32,c:B})+t(180,172,'= 16, nicht 8',3,{z:28,c:G}))],
  ['Runden auf Zehntel: Schau auf die Stelle danach. 4,37 hat 7 Hundertstel. Ab 5 rundest du auf: 4,4.',b(nl(430,440,{lab:10,f:v=>v===430?'4,3':'4,4',z:20,hops:[[437,440,'auf',1.2]],pt:[[437,B,.3],[440,G,2.2]]})+t(244,170,'4,37',.6,{z:18,c:B}))]],
 mm:{w:'folge',a:'Rechne 20 − (3 + 5) · 2. Tippe die Schritte der Reihe nach an.',teile:['3 + 5 = 8','8 · 2 = 16','20 − 16 = 4'],falsch:['20 − 3 = 17','5 · 2 = 10'],tipp:'Reihenfolge: Klammer, dann Punkt, dann Strich.',gut:'20 − (3 + 5) · 2 = 4.'},
 m:['Klammer → Punkt → Strich','Potenz: Die kleine Zahl sagt, wie oft die große mal genommen wird.'],
 p:[[1,'Hier ist keine Klammer. Also zuerst die Malaufgabe, dann das Minus.'],[2,'Schreib die Zahl so oft hin, wie die kleine Hochzahl sagt, und nimm sie mal.']]});

L('📊 Diagramme und Primzahlen',{
 f:[['Achte auf die Zahlen am Rand. Hier geht es in Fünferschritten. Die Säule B endet bei 20.',auf(chart(['A','B','C'],[10,20,15],5),l(178,50,48,50,1,O,5))],
  ['Prozent aus einem Diagramm: 4 von 20 Kindern kommen mit dem Bus. 4 durch 20 ist 0,2. Das sind 20 Prozent.',b(punkte(20,5,50,40,34,B,.2,.03,12)+punkte(4,5,50,40,34,O,1.2,.2,12)+zeilen(['4 : 20 = 0,2','= 20 %'],2.4,1.4,{x:285,y:80,dy:50,z:25,c:[I,G]}))],
  ['Eine Primzahl hat genau zwei Teiler: die 1 und sich selbst. 7 Punkte passen nur in eine einzige Reihe.',b(punkte(7,7,50,60,43,G,.3,.1,15)+t(180,115,'7 = 1 · 7',1.4,{z:26,c:G})+t(180,160,'7 ist eine Primzahl',2.2))],
  ['Aus 6 Punkten kannst du ein Rechteck legen: 2 mal 3. Darum ist 6 keine Primzahl. Auch die 1 ist keine.',b(punkte(6,3,130,50,48,ROT,.3,.1,17)+t(180,150,'6 = 2 · 3',1.6,{z:26,c:ROT})+t(180,188,'keine Primzahl',2.2))]],
 mm:{w:'sortier',a:'Primzahl oder nicht?',boxes:['Primzahl','keine Primzahl'],items:[['7',0],['9',1],['13',0],['15',1],['2',0],['21',1]],tipp:'Findest du eine Malaufgabe ohne die 1? Dann ist es keine Primzahl.',gut:'9 = 3 · 3, 15 = 3 · 5, 21 = 3 · 7. Die anderen sind Primzahlen.'},
 m:['2, 3, 5, 7, 11, 13, 17, 19 …','Primzahlen haben genau zwei Teiler. Bei Diagrammen: erst schauen, in welchen Schritten es geht.'],
 p:[[0,'Geh von der Oberkante der Säule nach links. Achte auf die Fünferschritte.'],[2,'Prüfe: Ist die Zahl durch 2, 3, 5 oder 7 teilbar? Dann ist sie keine Primzahl.']]});

L('Römische Zahlen und schriftlich rechnen',{
 f:[['Die Römer schrieben Zahlen mit Buchstaben.',b([['I',1],['V',5],['X',10],['L',50],['C',100]].map(([z,w],i)=>t(45+i*67,85,z,.3+i*.6,{z:42,c:[B,O,G,ROT,B][i]})+t(45+i*67,130,w,.6+i*.6,{z:22})).join(''))],
  ['Steht das Größere links, zählst du zusammen. LXVI ist 50 plus 10 plus 5 plus 1, also 66.',b(t(180,65,'L X V I',.3,{z:42})+t(180,120,'50 + 10 + 5 + 1',1.4,{z:26,c:O})+t(180,170,'= 66',2.8,{z:32,c:G}))],
  ['Steht das Kleinere vor dem Größeren, ziehst du ab. IV ist 5 minus 1, also 4. IX ist 9. XL ist 40.',b([['IV','5 − 1','4'],['IX','10 − 1','9'],['XL','50 − 10','40']].map(([a,c,d],i)=>t(65+i*115,60,a,.3+i,{z:36})+t(65+i*115,110,c,.7+i,{z:19,c:ROT})+t(65+i*115,160,d,1.1+i,{z:32,c:G})).join(''))],
  ['Große Malaufgaben zerlegst du. 34 mal 26 ist 34 mal 20 plus 34 mal 6.',b(zeilen(['34 · 20 = 680','34 · 6 = 204','680 + 204 = 884'],.4,1.7,{y:55,dy:55,z:30,c:[B,O,G]}))]],
 mm:{w:'folge',quer:true,a:'Schreibe 74 mit römischen Zahlen. Tippe die Teile der Reihe nach an.',teile:['L','X','X','IV'],falsch:['VI','C'],tipp:'74 = 50 + 10 + 10 + 4. Die 4 schreibt man als „eins vor fünf“.',gut:'74 = LXXIV.'},
 m:['I 1 · V 5 · X 10 · L 50 · C 100','Klein nach groß: zusammenzählen. Klein vor groß: abziehen.'],
 p:[[0,'Geh von links nach rechts. Steht ein kleinerer Buchstabe vor einem größeren, zieh ihn ab.'],[1,'Zerlege die zweite Zahl in Zehner und Einer. Nimm beide Teile mal und zähle zusammen.']]});

L('Fachwörter und Zahlenrätsel',{
 f:[['Das Ergebnis von plus heißt Summe. Das Ergebnis von minus heißt Differenz.',b(t(105,70,'7 + 5',.3,{z:32,c:B})+t(255,70,'Summe',1,{z:28,c:B})+t(105,140,'12 − 4',2,{z:32,c:ROT})+t(255,140,'Differenz',2.7,{z:28,c:ROT}))],
  ['Das Ergebnis von mal heißt Produkt. Das Ergebnis von geteilt heißt Quotient.',b(t(105,70,'6 · 3',.3,{z:32,c:O})+t(255,70,'Produkt',1,{z:28,c:O})+t(105,140,'20 : 5',2,{z:32,c:G})+t(255,140,'Quotient',2.7,{z:28,c:G}))],
  ['Zahlenrätsel: Ich denke mir eine Zahl und addiere 8. Das Ergebnis ist 20. Rechne rückwärts: 20 minus 8 ist 12.',b(r(35,45,60,50,'var(--line)',.2)+t(65,79,'?',.3,{z:30})+l(105,70,245,70,.8,O)+t(175,55,'+ 8',1.1,{c:O})+r(255,45,60,50,B,1.5,.4)+t(285,79,'20',1.6,{z:28})+l(285,105,285,140,2.4,G)+l(285,140,65,140,2.9,G)+l(65,140,65,105,3.4,G)+t(175,130,'− 8',3.2,{c:G})+t(180,185,'20 − 8 = 12',4,{z:27}))]],
 mm:{w:'sortier',a:'Welches Fachwort passt zur Rechnung?',boxes:['Summe','Differenz','Produkt','Quotient'],items:[['7 + 5',0],['12 − 4',1],['6 · 3',2],['20 : 5',3],['9 · 9',2],['30 − 8',1]],tipp:'Plus: Summe. Minus: Differenz. Mal: Produkt. Geteilt: Quotient.',gut:'Mit diesen Wörtern verstehst du jede Aufgabe.'},
 m:['+ Summe &nbsp; − Differenz<br>· Produkt &nbsp; : Quotient','Bei Zahlenrätseln rechnest du rückwärts: Aus plus wird minus, aus mal wird geteilt.'],
 p:[[1,'Quotient gehört zu geteilt.'],[2,'Rechne rückwärts: Aus „addiere“ wird minus.']]});

L('Bruch, Dezimalzahl, Prozent',{
 f:[['Ein Viertel, 0,25 und 25 Prozent: Das ist alles gleich viel. Es sind nur drei Schreibweisen.',b(bar(40,30,280,4,[O],[.3],50)+frac(70,125,1,4,'f',.8,28)+t(130,145,'=',1.4,{z:28})+t(190,145,'0,25',1.8,{z:28,c:B})+t(245,145,'=',2.4,{z:28})+t(305,145,'25 %',2.8,{z:28,c:G}))],
  ['Vom Bruch zu Prozent: Erweitere auf Hundertstel. 3/5 mal 20 oben und unten sind 60/100, also 60 Prozent.',b(frac(80,70,3,5,'f',.3,34)+l(110,82,180,82,1,ROT)+t(145,70,'· 20',1.3,{z:20,c:ROT})+frac(225,70,60,100,'f',2,34)+t(310,95,'60 %',3,{z:28,c:G}))],
  ['Von Prozent zur Dezimalzahl: durch 100 teilen. Das Komma wandert zwei Stellen nach links. 7 Prozent sind 0,07.',b(zeilen(['45 % = 0,45','7 % = 0,07'],.5,1.8,{y:80,dy:60,z:34,c:[B,O]}))]],
 mm:{w:'sortier',a:'Was ist gleich viel? Lege jede Karte zum richtigen Bruch.',boxes:['1/2','1/4','1/5','1/10'],items:[['50 %',0],['0,5',0],['25 %',1],['0,25',1],['20 %',2],['0,2',2],['0,1',3]],tipp:'1/2 = 50/100, 1/4 = 25/100, 1/5 = 20/100, 1/10 = 10/100.',gut:'Diese vier Brüche solltest du auswendig kennen.'},
 m:[`${br(1,4)} = 0,25 = 25 %`,'Prozent heißt Hundertstel. Erweitere den Bruch auf 100.'],
 p:[[0,'Mit welcher Zahl musst du den Nenner mal nehmen, damit 100 herauskommt? Nimm den Zähler genauso mal.'],[1,'Teile durch 100: Das Komma wandert zwei Stellen nach links.']]});

const q=(x,y,at,c=B)=>r(x,y,42,42,c,at,.5);
L('📐 Körper und Netze',{
 f:[['Schneide eine Schachtel auf und klappe sie flach. Das ist ein Netz. Beim Würfel sind es 6 gleiche Quadrate.',b([[1,1],[1,0],[0,1],[2,1],[3,1],[1,2]].map(([x,y],i)=>q(96+x*42,30+y*42,.3+i*.5)).join('')+t(180,185,'Würfel: 6 Quadrate',3.6))],
  ['Die Dose ist ein Zylinder. Rolle sie ab: Du bekommst 1 Rechteck und 2 Kreise.',b(r(90,70,180,60,O,.3,.5)+k(180,45,24,G,1.4)+k(180,155,24,G,2))],
  ['Die Pyramide hat unten 1 Viereck und an den Seiten 4 Dreiecke. Beim Hochklappen treffen sie sich in der Spitze.',b(r(150,70,60,60,B,.3,.5)+['M150 70L180 15L210 70Z','M210 70L265 100L210 130Z','M150 130L180 185L210 130Z','M150 70L95 100L150 130Z'].map((p,i)=>V(1+i*.6,`<path d="${p}" fill="${ROT}" fill-opacity=".5" stroke="currentColor" stroke-width="2"/>`)).join(''))],
  ['Beim Quader sind immer zwei Rechtecke gleich: oben und unten, vorne und hinten, links und rechts.',b([[130,60,100,50,B],[130,150,100,50,B],[130,20,100,40,O],[130,110,100,40,O],[90,60,40,50,G],[230,60,40,50,G]].map(([x,y,w,hh,c],i)=>r(x,y,w,hh,c,.3+Math.floor(i/2)*1+i%2*.4,.6)).join(''),205)]],
 mm:{w:'sortier',a:'Zu welchem Körper gehört das?',boxes:['Würfel','Zylinder','Pyramide','Quader'],items:[['6 gleiche Quadrate',0],['2 Kreise und 1 Rechteck',1],['1 Viereck und 4 Dreiecke',2],['6 Rechtecke, je 2 gleich',3],['hat eine Spitze',2],['kann rollen',1]],tipp:'Stell dir vor, du klappst das Netz zusammen. Was kommt heraus?',gut:'Du erkennst jeden Körper an seinem Netz.'},
 m:['Netz = aufgeklappter Körper','Zähle die Flächen und schau, welche gleich sind.'],
 p:[[0,'Welche Flächen siehst du am Körper? Vergiss die Flächen unten und hinten nicht.'],[0,'Klappe den Körper in Gedanken auf. Gibt es Kreise, Dreiecke oder nur Vierecke?']]});
})();
