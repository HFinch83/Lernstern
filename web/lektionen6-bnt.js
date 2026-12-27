// Lektionen Klasse 6: BNT. L(Thema, Film, Mach mit, Merke, Probe [[Nummer der Frage, Tipp]])
(function(){
const {O,B,G,ROT,t,l,k,em,pr,sz,kt,ge,b}=BILD;
const L=(th,f,mm,m,p)=>lekAdd(6,'s6',th,{f,mm,m,p});
const sort=(a,boxes,items,tipp,gut)=>({w:'sortier',a,boxes,items,tipp,gut}),folge=(a,teile,falsch,tipp,gut)=>({w:'folge',a,teile,falsch,tipp,gut}),paare=(a,p,tipp,gut)=>({w:'paare',a,paare:p,tipp,gut});
// Teilchen als Punkte: [x,y] in einem Kasten ab x0
const teil=(x0,p,c,d)=>`<rect class="f" style="--d:${d}s" x="${x0}" y="45" width="96" height="96" rx="8" fill="none" stroke="currentColor" stroke-width="2"/>`+p.map(([x,y])=>k(x0+x,45+y,8,c,d+.3)).join('');

L('Lebewesen',[
 ['Alle Vögel haben Federn. Auch der Pinguin, obwohl er nicht fliegen kann.',em([['🦅','Federn',B],['🐧','Federn',B],['🐔','Federn',B]])],
 ['Fische atmen mit Kiemen. So holen sie Sauerstoff aus dem Wasser. Vögel und Säugetiere atmen mit Lungen.',em([['🐟','Kiemen',B],['🐦','Lunge',O],['🐕','Lunge',O]])],
 ['Reptilien haben eine trockene Haut mit Hornschuppen. Sie trocknen in der Sonne nicht aus. Amphibien haben eine feuchte Haut.',em([['🦎','Hornschuppen',G],['🐸','feuchte Haut',B]])]],
 paare('Was gehört zum Tier?',[['Vogel','Federn'],['Fisch','Kiemen'],['Eidechse','Hornschuppen'],['Frosch','feuchte Haut'],['Hund','Fell']],'Was siehst du außen am Tier?','Jede Tiergruppe hat ihr Merkmal.'),
 ['Federn · Kiemen · Hornschuppen','Am Körperbau erkennst du die Tiergruppe.'],
 [[1,'Sie sitzen am Kopf hinter einem Deckel.'],[2,'Es macht die Haut trocken und fest.']]);

L('Stoffe und Körper',[
 ['Stoffe gibt es fest, flüssig und gasförmig. Fest: Die Teilchen liegen dicht. Gasförmig: Sie fliegen weit auseinander.',b(teil(14,[[20,58],[40,58],[60,58],[78,58],[20,78],[40,78],[60,78],[78,78]],B,.3)+teil(132,[[18,50],[42,58],[70,52],[28,78],[54,80],[80,76]],G,1.8)+teil(250,[[20,20],[70,30],[40,60],[80,78]],O,3.3)+t(62,172,'fest',.6,{z:20})+t(180,172,'flüssig',2.1,{z:20})+t(298,172,'gasförmig',3.6,{z:20}))],
 ['Im Blut bringen die roten Blutkörperchen den Sauerstoff zu allen Organen. Die weißen wehren Krankheiten ab.',em([['🔴','Sauerstoff',ROT],['⚪','Abwehr'],['🩹','Blutplättchen: Wunde zu',O]])],
 ['Die Verdauung beginnt im Mund. Der Speichel fängt schon an, Stärke zu zerlegen. Dann geht es durch Speiseröhre und Magen in den Darm.',kt([['👄','Mund'],['⬇️','Speiseröhre'],['🥣','Magen'],['➰','Darm']])]],
 folge('Welchen Weg nimmt das Brot?',['Mund','Speiseröhre','Magen','Dünndarm','Dickdarm'],['Lunge'],'Erst kauen, dann schlucken. Der dünne Darm kommt vor dem dicken.','Das war der Weg der Nahrung.'),
 ['fest – flüssig – gasförmig','Rote Blutkörperchen tragen Sauerstoff.'],
 [[2,'Was passiert mit dem Brot zuerst?'],[1,'Sie geben dem Blut die Farbe.']]);

L('Physik: Magnet, Strom, Licht',[
 ['Gleiche Magnetpole stoßen sich ab. Verschiedene Pole ziehen sich an.',b([[50,55,['S','N','N','S']],[50,135,['S','N','S','N']]].map(([x,y,p],j)=>p.map((s,i)=>`<rect class="f" style="--d:${.3+j*2}s" x="${x+i*50+(i>1?60:0)}" y="${y-22}" width="50" height="36" fill="${s==='N'?ROT:G}"/>`+t(x+25+i*50+(i>1?60:0),y+3,s,.4+j*2,{z:20,c:'#fff'})).join('')+t(180,y+4,j?'→ ←':'← →',1.2+j*2,{z:20,c:O})).join('')+t(180,90,'abstoßen',1.4,{z:17})+t(180,172,'anziehen',3.4,{z:17}))],
 ['Eine Lampe leuchtet nur, wenn der Stromkreis geschlossen ist.',b(`<rect class="draw" style="--d:.3s" x="80" y="50" width="200" height="100" rx="8" fill="none" stroke="${O}" stroke-width="5"/>`+t(180,64,'💡',1.6,{z:40,p:1})+t(180,166,'🔋',.6,{z:36,p:1}))],
 ['Licht breitet sich gerade aus. Darum entsteht hinter einem Gegenstand ein Schatten.',b(t(40,110,'🔦',.3,{z:44,p:1})+l(75,95,175,70,1,O)+l(75,95,175,130,1,O)+`<rect class="f" style="--d:.6s" x="175" y="70" width="14" height="60" fill="currentColor"/><path class="f" style="--d:2s" d="M189 70L330 35V165L189 130Z" fill="currentColor" fill-opacity=".25"/>`+t(265,107,'Schatten',2.4,{z:20}))],
 ['Schall braucht einen Stoff, zum Beispiel Luft oder Wasser. Im leeren Weltraum hörst du nichts.',em([['💨','Schall geht',G],['🌊','Schall geht',G],['🌌','kein Schall',ROT]])]],
 sort('Ziehen sich die Magnete an oder stoßen sie sich ab?',['anziehen','abstoßen'],[['Nord – Süd',0],['Nord – Nord',1],['Süd – Süd',1],['Süd – Nord',0]],'Sind die Pole gleich oder verschieden?','Verschiedene Pole ziehen sich an.'),
 ['gleich: abstoßen<br>verschieden: anziehen','Licht geht geradeaus. Schall braucht einen Stoff.'],
 [[3,'Warum ist es im Weltraum still?'],[1,'Der Strom muss im Kreis fließen können.']]);

L('Pflanzen',[
 ['Eine Blütenpflanze hat Wurzel, Sprossachse, Blätter und Blüte. In der Sprossachse leiten Leitbündel das Wasser nach oben.',b(`<path class="draw" style="--d:.6s" d="M110 150V62" stroke="${G}" stroke-width="7"/><path class="draw" style="--d:.2s" d="M110 150Q90 165 75 185M110 150V190M110 150Q130 165 145 185" fill="none" stroke="#a8713a" stroke-width="4"/><path class="pop" style="--d:1.6s" d="M110 115Q145 85 160 100Q145 125 110 115Z" fill="${G}"/>`+t(110,62,'🌼',2.6,{z:50,p:1})+t(260,45,'Blüte',2.8,{z:21})+t(260,92,'Blätter',1.8,{z:21})+t(260,138,'Sprossachse',1,{z:21})+t(260,182,'Wurzel',.4,{z:21}))],
 ['Bestäubung: Pollen gelangt auf die Narbe des Stempels, zum Beispiel durch eine Biene. Nach der Befruchtung wird aus dem Fruchtknoten die Frucht.',kt([['🐝','Pollen'],['🌸','Narbe'],['🍎','Frucht']])],
 ['Samen keimen mit Wasser, Wärme und Sauerstoff. Licht brauchen die meisten erst später.',em([['💧','Wasser',B],['🌡️','Wärme',ROT],['💨','Sauerstoff',G]])],
 ['Durch die Spaltöffnungen im Blatt gehen Gase und Wasserdampf. Schneeglöckchen speichern Nährstoffe in der Zwiebel. Löwenzahn fliegt mit dem Wind.',em([['🍃','Spaltöffnungen',G],['🧅','Zwiebel: Vorrat',O],['🌬️','Löwenzahn',B]])]],
 folge('Von der Blüte zur neuen Pflanze.',['Pollen kommt auf die Narbe','Die Eizelle wird befruchtet','Aus dem Fruchtknoten wird die Frucht','Der Samen fällt auf die Erde','Der Samen keimt'],[],'Die Bestäubung kommt vor der Befruchtung.','So geht es immer weiter.'),
 ['Bestäubung → Befruchtung → Frucht','Keimen: Wasser, Wärme, Sauerstoff.'],
 [[2,'Was trägt die Biene von Blüte zu Blüte, und wohin?'],[5,'Es sind kleine Löcher im Blatt. Was geht dort hinein und hinaus?']]);

L('Wirbeltiere',[
 ['Wirbeltiere haben eine Wirbelsäule. Es gibt fünf Klassen: Fische, Amphibien, Reptilien, Vögel und Säugetiere.',em([['🐟','Fische'],['🐸','Amphibien'],['🦎','Reptilien'],['🐦','Vögel'],['🐕','Säugetiere']],.9)],
 ['Vögel und Säugetiere sind gleichwarm. Die anderen sind wechselwarm: Ihr Körper wird so warm wie die Umgebung. Im Winter fallen Eidechsen in Winterstarre.',em([['🐦','gleichwarm',ROT],['🐕','gleichwarm',ROT],['🦎','wechselwarm',B],['🐸','wechselwarm',B]])],
 ['Achtung, Verwechslung! Die Blindschleiche ist eine Echse ohne Beine. Fledermaus und Wal sind Säugetiere: Sie säugen ihre Jungen.',em([['🪱','Blindschleiche: Echse',G],['🦇','Säugetier',O],['🐋','Säugetier',O]])],
 ['Vögel haben leichte, hohle Knochen. Frösche legen ihren Laich ins Wasser.',em([['🦴','hohl und leicht',B],['🐸','Laich im Wasser',G]])]],
 sort('Zu welcher Klasse gehört das Tier?',['Amphibien','Reptilien','Vögel','Säugetiere'],[['Frosch',0],['Schlange',1],['Pinguin',2],['Delfin',3],['Molch',0],['Schildkröte',1],['Pferd',3]],'Feuchte Haut, Hornschuppen, Federn oder Milch für die Jungen?','Alle richtig eingeordnet.'),
 ['gleichwarm: Vögel, Säugetiere','Fische, Amphibien und Reptilien sind wechselwarm.'],
 [[8,'Denk an die Atmung und an die Jungen.'],[5,'Es heißt nicht Schlaf. Das Tier wird steif und kalt.']]);

L('Wirbellose Tiere',[
 ['Ein Insekt hat drei Körperteile: Kopf, Brust und Hinterleib. An der Brust sitzen 6 Beine.',b(k(80,95,22,O,.3)+`<ellipse class="pop" style="--d:1s" cx="140" cy="95" rx="34" ry="26" fill="${B}"/><ellipse class="pop" style="--d:1.7s" cx="235" cy="95" rx="58" ry="32" fill="${G}"/>`+[120,140,160].map((x,i)=>l(x,118,x-12,150,2.4+i*.3,'currentColor',3)+l(x,72,x-12,42,2.4+i*.3,'currentColor',3)).join('')+t(65,175,'Kopf',.6,{z:20})+t(140,175,'Brust',1.3,{z:20})+t(245,175,'Hinterleib',2,{z:20}))],
 ['Insekten haben keine Knochen. Ein Außenskelett aus Chitin schützt sie. Sie atmen mit Tracheen, das sind feine Röhren.',pr([['Skelett','außen, aus Chitin'],['Atmung','Tracheen']])],
 ['Vollständige Verwandlung, auch Metamorphose: Ei, Raupe, Puppe, Falter.',kt([['🥚','Ei'],['🐛','Raupe'],['🟤','Puppe'],['🦋','Falter']])],
 ['Bienen bestäuben Obstblüten. Der Regenwurm lockert und düngt den Boden. Die Spinne hat 8 Beine und ist kein Insekt.',em([['🐝','bestäubt',O],['🪱','lockert, düngt',G],['🕷️','8 Beine',ROT]])]],
 folge('Wie wird aus dem Ei ein Schmetterling?',['Ei','Raupe','Puppe','Falter'],['Kaulquappe'],'Die Raupe frisst viel, dann ruht sie.','Das ist die vollständige Verwandlung.'),
 ['Kopf – Brust – Hinterleib<br>6 Beine','Ei → Raupe → Puppe → Falter'],
 [[4,'Es sind keine Lungen und keine Kiemen, sondern feine Röhren.'],[7,'Es liegt nicht innen.']]);

L('Haustiere und Nutztiere',[
 ['Der Hund stammt vom Wolf ab. Er lebt gern in der Gruppe und soll nicht den ganzen Tag allein sein.',kt([['🐺','Wolf'],['🧑','Mensch'],['🐕','Hund']])],
 ['Die Katze ist eine Schleichjägerin. Sie lauert, schleicht und springt. Ihr Gebiss hat Fangzähne und Reißzähne.',kt([['👀','lauern'],['🐈','schleichen'],['🐁','springen']])],
 ['Das Rind ist ein Wiederkäuer. Es hat vier Magenteile: Pansen, Netzmagen, Blättermagen und Labmagen.',b(['Pansen','Netzmagen','Blättermagen','Labmagen'].map((s,i)=>t(180,48+i*42,(i+1)+'. '+s,.3+i*.9,{z:26,c:[O,B,G,ROT][i]})).join(''))],
 ['Das Schwein ist ein Allesfresser. Züchtung heißt: Der Mensch vermehrt Tiere mit gewünschten Eigenschaften.',em([['🐖','Allesfresser',O],['🐄','Pflanzen',G],['🐈','Fleisch',ROT]])]],
 sort('Was für ein Fresser ist das Tier?',['Pflanzenfresser','Fleischfresser','Allesfresser'],[['Rind',0],['Katze',1],['Schwein',2],['Pferd',0],['Wolf',1],['Schaf',0]],'Denk an das Gebiss.','Das Gebiss passt zur Nahrung.'),
 ['Wolf → Hund','Rind: 4 Magenteile, es kaut zweimal.'],
 [[2,'Rennt sie lange hinterher, oder ist sie leise?'],[6,'Der Mensch wählt die Elterntiere aus.']]);

L('Körper und Gesundheit',[
 ['Du hast etwa 200 Knochen. Gelenke verbinden sie beweglich.',em([['🦴','etwa 200',B],['🦵','Gelenk: beweglich',G]])],
 ['Muskeln arbeiten als Gegenspieler. Spannt sich der Beuger an, wird der Strecker lang.',em([['💪','Beuger zieht: Arm gebeugt',ROT],['🙋','Strecker zieht: Arm gerade',B]])],
 ['Kohlenhydrate und Fette geben Energie. Eiweiße bauen Muskeln und Zellen auf.',em([['🍞','Kohlenhydrate: Energie',O],['🧈','Fette: Energie',O],['🥚','Eiweiß: Aufbau',B]])],
 ['Zum Einatmen zieht sich das Zwerchfell zusammen. Das Herz hat zwei Kammern und zwei Vorhöfe.',b(t(70,60,'🫁',.3,{z:48,p:1})+t(70,115,'Zwerchfell',.8,{z:20})+t(70,140,'⬇️',1.2,{z:26,p:1})+[['Vorhof',150,30,ROT],['Vorhof',250,30,ROT],['Kammer',150,100,B],['Kammer',250,100,B]].map(([s,x,y,c],i)=>`<rect class="f" style="--d:${2+i*.5}s" x="${x}" y="${y}" width="94" height="64" rx="12" fill="${c}" fill-opacity=".35" stroke="currentColor" stroke-width="2"/>`+t(x+47,y+39,s,2.1+i*.5,{z:19})).join(''))],
 ['Bakterien im Mund machen aus Zucker Säure. Die Säure greift den Zahnschmelz an. Darum putzt du die Zähne.',kt([['🍬','Zucker'],['🦠','Bakterien'],['⚗️','Säure'],['🦷','Loch']])]],
 sort('Wofür braucht der Körper das vor allem?',['Energie','Aufbau'],[['Nudeln (Kohlenhydrate)',0],['Fisch (Eiweiß)',1],['Öl (Fett)',0],['Quark (Eiweiß)',1],['Brot (Kohlenhydrate)',0]],'Schau auf das Wort in der Klammer.','Dein Körper braucht beides.'),
 ['Beuger ↔ Strecker','Herz: 2 Kammern, 2 Vorhöfe.'],
 [[1,'Zieht der eine, wird der andere lang.'],[4,'Er liegt unter der Lunge.']]);

L('Wärme und Energie',[
 ['Metalle leiten Wärme gut, Kupfer besonders gut. Luft leitet sie schlecht. Darum wärmt eine Daunenjacke.',em([['🥄','Metall: gut',ROT],['🪵','Holz: schlecht',B],['🧥','Luft: schlecht',B]])],
 ['Wird ein Stoff warm, bewegen sich seine Teilchen schneller. Die meisten Stoffe dehnen sich aus.',b(teil(50,[[30,40],[50,40],[70,40],[30,60],[50,60],[70,60]],B,.3)+teil(214,[[14,18],[48,14],[82,22],[18,76],[52,80],[84,70]],ROT,1.8)+t(98,172,'kalt: langsam',.8,{z:19})+t(262,172,'warm: schnell',2.3,{z:19}))],
 ['Die Wärme der Sonne kommt durch Strahlung zu uns. Warme Luft ist leichter als kalte und steigt nach oben.',em([['☀️','Strahlung',O],['🎈','warme Luft steigt',ROT]])],
 ['Wind, Sonne und Wasser sind erneuerbare Energien. Kohle und Öl sind irgendwann verbraucht. Eis schmilzt bei null Grad.',em([['🌬️','erneuerbar',G],['☀️','erneuerbar',G],['🪨','Kohle: endlich',ROT],['🧊','schmilzt: 0 °C',B]])]],
 sort('Leitet das Wärme gut oder schlecht?',['gut','schlecht'],[['Kupfertopf',0],['Holzlöffel',1],['Eisenstange',0],['Styropor',1],['Wollpullover',1],['Alufolie',0]],'Metalle werden schnell überall heiß.','Metalle leiten gut. Luft leitet schlecht.'),
 ['warm = schnelle Teilchen','Metalle leiten Wärme gut, Luft schlecht.'],
 [[1,'Was steckt zwischen den Federn?'],[4,'Denk an den Heißluftballon.']]);

L('Stoffe trennen',[
 ['Ein Gemisch besteht aus mehreren Stoffen. Du trennst sie mit ihren Eigenschaften.',em([['🏖️','Sand'],['➕',''],['🔩','Eisen']])],
 ['Eisen zieht der Magnet heraus. Kies und Sand trennt ein Sieb: Der Kies ist zu groß für die Löcher.',pr([['Eisen und Sand','Magnet'],['Kies und Sand','Sieb']])],
 ['Salz löst sich in Wasser. Beim Eindampfen geht das Wasser weg, das Salz bleibt.',kt([['🌊','Salzwasser'],['🔥','erhitzen'],['🧂','Salz']])],
 ['Destillation: verdampfen und wieder abkühlen. So fängst du auch das Wasser auf. Dekantieren heißt: die Flüssigkeit vorsichtig abgießen.',pr([['Destillation','verdampfen, abkühlen'],['Dekantieren','abgießen']])]],
 paare('Wie trennst du das?',[['Eisen und Sand','Magnet'],['Kies und Sand','Sieb'],['Salz aus Salzwasser','Eindampfen'],['Kaffeepulver und Kaffee','Filter']],'Was ist anders: Größe, Löslichkeit, magnetisch?','Jedes Verfahren nutzt eine Eigenschaft.'),
 ['Magnet · Sieb · Filter · Eindampfen','Trennen klappt, weil Stoffe verschiedene Eigenschaften haben.'],
 [[3,'Zwei Schritte: Dampf entsteht und wird wieder flüssig.'],[5,'Der Bodensatz bleibt im Glas.']]);

L('Technik und Werkstatt',[
 ['Beim Bohren trägst du immer eine Schutzbrille. Lange Haare bindest du zusammen.',em([['🥽','Schutzbrille',ROT],['🎀','Haare zusammen',O]])],
 ['Mit der Laubsäge sägst du Kurven in dünnes Holz. Die Zähne zeigen nach unten zum Griff. Sie schneidet beim Ziehen.',b(`<path class="draw" style="--d:.3s" d="M70 40H190M70 40V150H190" fill="none" stroke="${B}" stroke-width="7"/><path class="draw" style="--d:1.2s" d="M190 40V150" stroke="currentColor" stroke-width="3"/>`+[55,75,95,115].map((y,i)=>`<path class="f" style="--d:${2+i*.3}s" d="M191 ${y}L204 ${y+12}H191Z" fill="${ROT}"/>`).join('')+`<rect class="f" style="--d:.8s" x="178" y="152" width="24" height="38" rx="6" fill="${O}"/>`+t(280,95,'Zähne ⬇',2.8,{z:21,c:ROT})+t(265,178,'Griff',1,{z:21}))],
 ['Raue Kanten machst du mit Schleifpapier glatt. PVC ist ein Kunststoff.',pr([['raue Kante','Schleifpapier'],['PVC','Kunststoff']])],
 ['Hebel: Je länger der Hebel, desto weniger Kraft brauchst du.',b(`<path class="pop" style="--d:.3s" d="M110 132L90 165H130Z" fill="${O}"/>`+l(40,128,330,128,.8,B,8)+t(55,118,'🪨',1.3,{z:38,p:1})+t(320,112,'⬇️',2,{z:34,p:1})+t(245,172,'langer Hebel, wenig Kraft',2.6,{z:16}))]],
 folge('Ordne den Arbeitsplan für ein Holzherz.',['Form anzeichnen','Holz festspannen','aussägen','Kanten schleifen','lackieren'],[],'Erst planen, dann sägen. Glatt muss es vor dem Lack sein.','Ein guter Plan hat eine klare Reihenfolge.'),
 ['anzeichnen → sägen → schleifen','Beim Bohren: Schutzbrille auf!'],
 [[4,'Denk an die Wippe: Wo sitzt du, um jemanden leicht anzuheben?'],[3,'Die Säge schneidet, wenn du ziehst.']]);

L('Forschen und Messen',[
 ['Forschen beginnt mit einer Frage und einer Vermutung. Dann kommt der Versuch.',kt([['❓','Frage'],['💭','Vermutung'],['🧪','Versuch'],['👀','Beobachtung']])],
 ['Bei der Beobachtung schreibst du nur auf, was du siehst, hörst oder misst. Die Erklärung kommt später.',pr([['Beobachtung','sehen, hören, messen'],['Auswertung','erklären']])],
 ['Ein Versuch ist fair, wenn du nur eine Sache änderst.',em([['🌱','mit Licht',G],['🌱','ohne Licht',ROT],['💧','Wasser gleich',B]])],
 ['Der Messzylinder misst das Volumen. Das Mikroskop zeigt Zellen. Die rauschende blaue Brennerflamme ist sehr heiß. Alle Lebewesen haben Stoffwechsel.',em([['🧪','Messzylinder',B],['🔬','Zellen',G],['🔥','blau: sehr heiß',ROT]])]],
 folge('Ordne das Forschen.',['Frage stellen','Vermutung aufschreiben','Versuch durchführen','Beobachtung notieren','Ergebnis erklären'],[],'Was denkst du dir schon vor dem Versuch?','So arbeiten echte Forscher.'),
 ['Frage → Vermutung → Versuch → Beobachtung → Erklärung','Fairer Versuch: nur eine Sache ändern.'],
 [[1,'Es ist noch keine Erklärung.'],[2,'Sonst weißt du nicht, was die Wirkung hatte.']]);

L('Wasser: ein besonderer Stoff',[
 ['Wasser kann seinen Zustand ändern. Fest zu flüssig: schmelzen. Flüssig zu gasförmig: verdampfen.',b([['Eis',50,B],['Wasser',180,B],['Dampf',310,O]].map(([s,x,c],i)=>t(x,108,s,.3+i*.6,{z:25,c})).join('')+t(115,72,'schmelzen →',1.8,{z:17})+t(245,72,'verdampfen →',2.6,{z:17})+t(115,148,'← erstarren',3.4,{z:17})+t(245,148,'← kondensieren',4.2,{z:17}))],
 ['Wasser hat bei 4 Grad die größte Dichte. Beim Gefrieren dehnt es sich aus. Eis ist darum leichter als Wasser und schwimmt.',em([['🧊','geringere Dichte',B],['💧','größte Dichte: 4 °C',G]])],
 ['Darum kann eine volle Glasflasche im Gefrierfach platzen.',kt([['🍾','voll'],['❄️','gefriert'],['💥','platzt']])],
 ['Ein Stein hat eine größere Dichte als Wasser und sinkt. Ein Delfin ist stromlinienförmig: Das Wasser bremst ihn kaum. In der Kläranlage hält zuerst ein Rechen den groben Müll zurück.',em([['🪨','sinkt',ROT],['🐬','stromlinienförmig',B],['🏭','zuerst: Rechen',O]])]],
 paare('Wie heißt der Übergang?',[['fest → flüssig','schmelzen'],['flüssig → fest','erstarren'],['flüssig → gasförmig','verdampfen'],['gasförmig → flüssig','kondensieren']],'Denk an Eis, Pfütze und beschlagene Scheibe.','Alle Übergänge sitzen.'),
 ['Eis schwimmt: geringere Dichte','4 °C: Wasser ist am dichtesten.'],
 [[3,'Es passiert, wenn der Spiegel im Bad beschlägt.'],[2,'Was macht das Volumen vom Wasser?']]);

L('Leben im Jahreslauf',[
 ['Der Igel hält Winterschlaf. Das Eichhörnchen hält Winterruhe: Es wacht öfter auf und frisst von seinem Vorrat.',em([['🦔','Winterschlaf',B],['🐿️','Winterruhe',O],['🦎','Winterstarre',G]])],
 ['Der Fuchs bleibt aktiv. Ihn schützt ein dichtes Winterfell. Laubbäume werfen Blätter ab, damit sie im Winter weniger Wasser verlieren.',em([['🦊','Winterfell',O],['🍂','weniger Wasserverlust',B]])],
 ['Die Heuschrecke hat keine Puppe: Ei, Larve, erwachsenes Tier. Das ist eine unvollständige Verwandlung.',kt([['🥚','Ei'],['🐜','Larve'],['🦗','erwachsen']])],
 ['Hecken bieten Nahrung und Verstecke. Krötenzäune und Tunnel schützen Kröten an Straßen. Erdbeeren vermehren sich auch mit Ausläufern.',em([['🌳','Hecke: Versteck',G],['🐸','Krötenzaun',B],['🍓','Ausläufer',ROT]])]],
 sort('Wie kommt das Tier durch den Winter?',['Winterschlaf','Winterruhe','Winterstarre','aktiv'],[['Igel',0],['Eichhörnchen',1],['Eidechse',2],['Fuchs',3],['Dachs',1],['Frosch',2],['Reh',3]],'Wechselwarme Tiere werden starr.','Jedes Tier hat seinen Trick.'),
 ['Schlaf · Ruhe · Starre · aktiv','Wechselwarme Tiere: Winterstarre.'],
 [[1,'Es vergräbt im Herbst Nüsse.'],[2,'Was verdunstet durch Blätter?']]);

L('Holz und Werkstatt',[
 ['Fichte ist weich, Buche und Eiche sind hart. Holz muss trocknen, denn nasses Holz verzieht sich beim Trocknen.',em([['🌲','Fichte: weich',G],['🌳','Eiche: hart',O],['💧','nass: verzieht sich',B]])],
 ['Die Stückliste nennt alle Teile mit Anzahl, Maßen und Material. Rechte Winkel zeichnest du mit dem Anschlagwinkel an.',pr([['Stückliste','Anzahl, Maße, Material'],['Anschlagwinkel','rechter Winkel']])],
 ['Zum Sägen spannst du das Holz mit der Schraubzwinge fest. An der Bohrmaschine sind Handschuhe verboten: Der Bohrer könnte sie erfassen.',em([['🗜️','festspannen',G],['🧤','verboten!',ROT]])],
 ['Nach dem Leimen presst du die Teile zusammen und lässt sie trocknen. Leim hält fest, Schrauben kann man wieder lösen.',pr([['Leim','bleibt fest'],['Schraube','wieder lösbar']])]],
 paare('Wofür braucht man das?',[['Schraubzwinge','festspannen'],['Anschlagwinkel','rechten Winkel anzeichnen'],['Schleifpapier','glätten'],['Laubsäge','Kurven sägen'],['Leim','Teile fest verbinden']],'Der Name verrät oft die Aufgabe.','Du kennst dein Werkzeug.'),
 ['messen → sägen → leimen → pressen','Schrauben sind lösbar, Leim nicht.'],
 [[4,'Was könnte sich im drehenden Bohrer verfangen?'],[5,'Leim braucht Druck und Zeit.']]);

L('Antrieb und bewegte Modelle',[
 ['Ein gespanntes Gummiband speichert Energie. Lässt du los, treibt es das Auto an.',kt([['🔄','aufdrehen'],['⚡','gespeichert'],['🚗','fährt']])],
 ['Ein Elektromotor macht aus elektrischer Energie Bewegung. Vertauschst du Plus und Minus, dreht er andersherum.',kt([['🔋','Strom'],['⚙️','Motor'],['🛞','Bewegung']])],
 ['Die Achse verbindet zwei Räder. Zwei Zahnräder, die ineinandergreifen, drehen sich in entgegengesetzte Richtungen.',b(k(125,95,52,B,.3)+k(231,95,52,O,.9)+t(125,107,'↻',1.5,{z:46,c:'#fff'})+t(231,107,'↺',2.2,{z:46,c:'#fff'})+t(180,182,'entgegengesetzt',2.8,{z:21}))],
 ['Bei der Weihnachtspyramide steigt warme Luft auf und dreht die Flügel. Ein Boot mit spitzem Bug fährt leichter durchs Wasser.',em([['🕯️','warme Luft steigt',O],['⛵','spitzer Bug',B]])]],
 folge('Dein Modell fährt nicht gut. Was machst du?',['testen','Fehler suchen','eine Sache ändern','neu testen'],['sofort wegwerfen'],'Zuerst musst du sehen, was nicht klappt.','So verbessern auch Ingenieurinnen ihre Modelle.'),
 ['Energie → Antrieb → Bewegung','Zahnräder nebeneinander drehen entgegengesetzt.'],
 [[3,'Der Strom fließt dann in die andere Richtung.'],[4,'Was machen die Kerzen mit der Luft?']]);

L('Feuer und Verbrennung',[
 ['Feuer braucht Brennstoff, Sauerstoff und Hitze. Bei der Kerze brennt nicht das feste Wachs, sondern verdampftes.',em([['🕯️','Wachsdampf',O],['💨','Sauerstoff',B],['🔥','Hitze',ROT]])],
 ['Ab der Zündtemperatur beginnt ein Stoff von selbst zu brennen. Ein dünner Span wird schneller so heiß als ein dicker Klotz.',em([['🥢','Span: schnell',ROT],['🪵','Klotz: langsam',B]])],
 ['Löschen heißt: eines der drei wegnehmen. Der Deckel oder die Löschdecke hält den Sauerstoff fern. Brennendes Fett nie mit Wasser löschen!',em([['🍳','Deckel drauf',G],['🧯','Löschdecke',G],['💧','nie auf Fett!',ROT]])],
 ['Beim Verbrennen von Holz entstehen Kohlenstoffdioxid, Wasserdampf und Asche. Bei Feueralarm gehst du ruhig mit der Klasse ins Freie.',kt([['🪵','Holz'],['🔥','Feuer'],['🌫️','CO₂, Dampf'],['⚫','Asche']])]],
 sort('Richtig oder gefährlich?',['richtig','gefährlich'],[['Deckel auf brennendes Fett',0],['Wasser auf brennendes Fett',1],['Löschdecke benutzen',0],['bei Alarm die Tasche holen',1],['ruhig ins Freie gehen',0]],'Wasser verdampft im heißen Fett schlagartig.','Das kann Leben retten.'),
 ['Brennstoff + Sauerstoff + Hitze','Fehlt eines, geht das Feuer aus.'],
 [[3,'Welches der drei Dinge fehlt dem Feuer dann?'],[1,'Der Docht saugt es hoch, und die Flamme macht es heiß.']]);

L('Müll, Recycling und Energie',[
 ['Am besten ist Müll, der gar nicht entsteht. Danach kommen wieder benutzen und recyceln.',kt([['🚫','vermeiden'],['🔁','wieder benutzen'],['♻️','recyceln']])],
 ['Ein Verbundstoff besteht aus mehreren fest verbundenen Stoffen, zum Beispiel der Getränkekarton. Eisendosen holt ein Magnet heraus.',em([['🧃','Verbundstoff',O],['🥫','Magnet',B],['💡','Sammelstelle',ROT]])],
 ['Im Wald gibt es keinen Müll. Pilze, Bakterien und Regenwürmer zersetzen das Laub.',kt([['🍂','Laub'],['🍄','Zersetzer'],['🌱','neue Erde']])],
 ['Unsere Nahrung bekommt ihre Energie am Anfang von der Sonne. Schwarze Kleidung wird in der Sonne schneller warm. Lüfte im Winter kurz mit weit offenem Fenster.',em([['☀️','Energie',O],['🌾','Pflanze',G],['⚫','wird heiß',ROT],['🪟','kurz, weit offen',B]])]],
 sort('Wohin damit?',['Gelber Sack / Wertstoffe','Biomüll','Sammelstelle'],[['Konservendose',0],['Apfelrest',1],['Energiesparlampe',2],['Joghurtbecher',0],['Kartoffelschalen',1],['alte Batterie',2]],'Was verrottet? Was enthält gefährliche Stoffe?','Richtig getrennt.'),
 ['vermeiden > wieder benutzen > recyceln','Lampen und Batterien: Sammelstelle.'],
 [[0,'Denk an den Getränkekarton: Papier, Kunststoff, Aluminium.'],[6,'Lange gekippt kühlt die Wände aus.']]);

L('Bäume und Pflanzenfamilien',[
 ['Die Lärche verliert im Herbst als einziger heimischer Nadelbaum ihre Nadeln. Bei der Tanne stehen die Zapfen aufrecht, bei der Fichte hängen sie.',em([['🍂','Lärche: wird kahl',O],['⬆️','Tanne: Zapfen aufrecht',G],['⬇️','Fichte: Zapfen hängen',B]])],
 ['Bucheckern kommen von der Rotbuche, Eicheln von der Eiche. Die Birke hat eine weiße Rinde.',pr([['Rotbuche','Bucheckern'],['Eiche','Eicheln'],['Birke','weiße Rinde']])],
 ['Kreuzblütler wie der Raps haben 4 Kronblätter über Kreuz. Lippenblütler wie die Taubnessel haben eine Ober- und eine Unterlippe.',b([0,90,180,270].map((a,i)=>`<ellipse class="f" style="--d:${.4+i*.4}s" cx="90" cy="62" rx="16" ry="30" fill="${O}" transform="rotate(${a} 90 95)"/>`).join('')+k(90,95,10,G,2)+t(90,175,'Kreuzblütler: 4',2.2,{z:19})+`<path class="pop" style="--d:2.8s" d="M225 90Q250 35 305 65Q290 85 262 92Z" fill="${ROT}"/><path class="pop" style="--d:3.2s" d="M225 100Q255 150 310 130Q290 105 262 102Z" fill="${ROT}"/>`+t(268,175,'Lippenblütler',3.5,{z:19}))],
 ['Beim Korbblütler sitzen viele kleine Blüten in einem Korb: Löwenzahn, Sonnenblume. Apfel und Kirsche sind Rosengewächse mit 5 Kronblättern.',em([['🌻','Korbblütler',O],['🍎','Rosengewächs',ROT],['🍒','Rosengewächs',ROT]])]],
 paare('Zu welcher Familie gehört die Pflanze?',[['Raps','Kreuzblütler'],['Sonnenblume','Korbblütler'],['Taubnessel','Lippenblütler'],['Kirsche','Rosengewächse']],'Wie sieht die Blüte aus: Kreuz, Korb oder Lippe?','Die Blüte verrät die Familie.'),
 ['Kreuz: 4 · Rose: 5 · Korb: viele','Tanne: Zapfen stehen. Fichte: Zapfen hängen.'],
 [[0,'Sie wird im Herbst goldgelb und dann kahl.'],[5,'Eine „Blüte“ ist dort ein Korb mit vielen kleinen Blüten.']]);
})();
