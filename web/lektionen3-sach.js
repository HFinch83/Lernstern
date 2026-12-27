// Lektionen Klasse 3: Sachunterricht. L(Thema, Film, Mach mit, Merke, Probe [[Nummer der Frage, Tipp]])
(function(){
const {O,B,G,ROT,t,l,k,em,pr,kt,zs,ge,b}=BILD;
const L=(th,f,mm,m,p)=>lekAdd(3,'s3',th,{f,mm,m,p});
const sort=(a,boxes,items,tipp,gut)=>({w:'sortier',a,boxes,items,tipp,gut}),folge=(a,teile,falsch,tipp,gut)=>({w:'folge',a,teile,falsch,tipp,gut}),paare=(a,p,tipp,gut)=>({w:'paare',a,paare:p,tipp,gut});

L('Natur',[
 ['Insekten haben 6 Beine. Spinnen haben 8 Beine. Darum ist eine Spinne kein Insekt.',em([['🐝','6 Beine',G],['🐜','6 Beine',G],['🕷️','8 Beine',ROT]])],
 ['Laubbäume wie die Buche verlieren im Herbst ihre Blätter. Nadelbäume wie die Tanne bleiben grün.',em([['🍂','Buche',O],['🌲','Tanne',G]])],
 ['Viele Zugvögel fliegen im Herbst nach Süden. Dort finden sie Futter.',kt([['🍁','Herbst'],['🐦','Abflug'],['🌴','Süden']])],
 ['Pflanzen brauchen Licht und Wasser, dazu Luft und Nährstoffe. Und ein Jahr hat 12 Monate.',em([['☀️','Licht'],['💧','Wasser'],['💨','Luft'],['🟤','Erde']])]],
 sort('Insekt oder nicht? Denk an die Beine.',['Insekt','kein Insekt'],[['🐝 Biene',0],['🕷️ Spinne',1],['🐜 Ameise',0],['🐦 Vogel',1],['🦋 Falter',0]],'Insekten haben genau 6 Beine.','Richtig gezählt.'),
 ['Insekt: 6 Beine','Pflanzen brauchen Licht, Wasser, Luft und Nährstoffe.'],
 [[0,'Es sind weniger als bei der Spinne.'],[1,'Ein Laubbaum hat breite Blätter, keine Nadeln.']]);

L('Verkehr und Gesundheit',[
 ['Rot heißt stehen bleiben. Bei Grün darfst du gehen. Schau trotzdem, ob alle Autos halten.',em([['🔴','stehen',ROT],['🟢','gehen',G]])],
 ['Ohne Ampel: am Rand anhalten. Dann schaust du links, rechts und noch einmal links.',kt([['🛑','anhalten'],['⬅️','links'],['➡️','rechts'],['⬅️','links']])],
 ['Der Helm schützt deinen Kopf beim Radfahren. Hände waschen schützt vor Krankheiten, zum Beispiel vor dem Essen.',em([['⛑️','Helm',B],['🧼','Hände waschen',G],['🍽️','vor dem Essen']])]],
 folge('Du willst über die Straße. Was machst du nacheinander?',['am Rand anhalten','links schauen','rechts schauen','noch einmal links schauen','gehen, wenn frei ist'],['schnell losrennen'],'Zuerst bleibst du immer stehen.','So kommst du sicher hinüber.'),
 ['links – rechts – links','Rot: stehen. Helm auf. Hände waschen.'],
 [[1,'Die Autos kommen aus zwei Richtungen. Wohin schaust du?'],[3,'Wann kommen Bakterien von den Händen leicht in den Mund?']]);

L('Tiere',[
 ['Der Regenwurm frisst alte Pflanzenteile. So macht er die Erde locker und fruchtbar.',kt([['🍂','alte Blätter'],['🪱','Regenwurm'],['🌱','gute Erde']])],
 ['Bienen tanzen. So zeigen sie den anderen, wo es Futter gibt.',kt([['🌸','Blüte'],['🐝','Tanz'],['🍯','Futter']])],
 ['Die Fledermaus ruft sehr hoch und hört auf das Echo. So findet sie im Dunkeln den Weg.',ge('🦇',['Ruf …','… Echo'])],
 ['Der Wal lebt im Meer, ist aber ein Säugetier. Er atmet Luft mit Lungen. Das Junge vom Rind heißt Kalb.',em([['🐋','Säugetier',B],['🐮','Kalb',O],['🐴','Fohlen',O],['🐷','Ferkel',O]])]],
 paare('Wie heißt das Junge?',[['Rind','Kalb'],['Pferd','Fohlen'],['Schwein','Ferkel'],['Schaf','Lamm']],'Das Fohlen kann schnell rennen. Das Lamm hat Wolle.','Du kennst die Tierkinder.'),
 ['Wal = Säugetier','Bienen tanzen, Fledermäuse hören Echos.'],
 [[1,'Sie bewegen sich dabei auf eine besondere Art.'],[4,'Er atmet Luft und säugt seine Jungen.']]);

L('Körper und Ernährung',[
 ['Mit den Augen sehen wir. Mit der Lunge atmen wir. Das Herz pumpt das Blut.',em([['👀','Augen: sehen',B],['🫁','Lunge: atmen',G],['❤️','Herz: Blut',ROT]])],
 ['Iss jeden Tag viel Obst und Gemüse. Darin sind Vitamine. Süßes gibt es nur wenig.',em([['🥦','viel',G],['🍎','viel',G],['🍞','genug',O],['🍬','wenig',ROT]])],
 ['Brot wird aus Getreide gebacken. Schwarzbrot ist meistens aus Roggen, helle Brötchen sind aus Weizen.',pr([['Roggen','Schwarzbrot'],['Weizen','Brötchen']])]],
 sort('Wie viel soll man davon essen?',['jeden Tag viel','nur wenig'],[['🥕 Karotten',0],['🍬 Bonbons',1],['🍎 Äpfel',0],['🍟 Pommes',1],['🥒 Gurke',0],['🍫 Schokolade',1]],'Wo sind viele Vitamine drin?','Guten Appetit!'),
 ['viel Obst und Gemüse','Die Lunge ist zum Atmen da, der Magen zum Verdauen.'],
 [[1,'Es liegt in der Brust und füllt sich mit Luft.'],[3,'Es ist nicht der Weizen und wächst auch bei uns.']]);

L('Wetter, Feuer, Strom',[
 ['Mit dem Thermometer misst man die Temperatur in Grad Celsius.',ge('🌡️',['Thermometer','°C'])],
 ['Wolken bestehen aus winzigen Wassertröpfchen oder aus Eis.',kt([['💧','Wasser'],['☁️','Wolke'],['🌧️','Regen']])],
 ['Feuer braucht drei Dinge: Brennstoff, Sauerstoff und Wärme. Fehlt eines, geht es aus.',em([['🪵','Brennstoff',O],['💨','Sauerstoff',B],['🔥','Wärme',ROT]])],
 ['Strom und Wasser zusammen sind lebensgefährlich. Kein Elektrogerät in der Badewanne!',em([['🔌','Strom',O],['🛁','Wasser',B],['⛔','niemals!',ROT]])]],
 sort('Ist das sicher oder gefährlich?',['sicher','gefährlich'],[['Föhn in der Badewanne',1],['Thermometer ablesen',0],['allein mit Feuer spielen',1],['Lampe am Schalter ausmachen',0],['in die Steckdose fassen',1]],'Strom und Wasser vertragen sich nicht. Feuer nie ohne Erwachsene.','Gut aufgepasst.'),
 ['Feuer: Brennstoff + Sauerstoff + Wärme','Strom und Wasser nie zusammen.'],
 [[1,'Es sind drei Dinge. Nimm die Antwort, in der alle vorkommen.'],[3,'Was fällt aus der Wolke herunter?']]);

L('Wald',[
 ['Der Wald hat Stockwerke. Unten sind die Wurzeln, dann Moos, Kräuter, Sträucher und oben die Baumkronen.',b([['Baumkronen',G,'🌳'],['Sträucher',G,'🌿'],['Kräuter und Moos',O,'🍄'],['Wurzeln',ROT,'🪱']].map(([s,c,e],i)=>`<g class="f" style="--d:${.3+(3-i)*.9}s"><rect x="60" y="${10+i*46}" width="240" height="42" rx="6" fill="${c}" fill-opacity=".3" stroke="currentColor" stroke-width="1.5"/></g>`+t(195,38+i*46,s,.5+(3-i)*.9,{z:19})+t(82,40+i*46,e,.5+(3-i)*.9,{z:22})).join(''))],
 ['Die Fichte hat Nadeln. Die Eiche hat Blätter, und an ihr wachsen Eicheln.',em([['🌲','Fichte: Nadeln',G],['🌳','Eiche: Eicheln',O]])],
 ['Im Baumstamm kommt jedes Jahr ein Ring dazu. Zählst du die Ringe, weißt du das Alter.',b([14,28,42,56,70].map((r,i)=>`<circle class="pop" style="--d:${.3+i*.6}s" cx="110" cy="100" r="${r}" fill="none" stroke="#a8713a" stroke-width="5"/>`).join('')+t(265,95,'5 Ringe',3.6,{z:26})+t(265,132,'= 5 Jahre',4.2,{z:26,c:G}))],
 ['Der Hirsch hat ein Geweih, der Specht klopft Löcher, der Fuchs wohnt im Bau. Das Eichhörnchen versteckt Vorräte. Den Fliegenpilz nie essen: Er ist giftig!',em([['🦌','Hirsch'],['🐦','Specht'],['🦊','Fuchs: Bau'],['🐿️','Vorräte'],['🍄','giftig!',ROT]],1.2)]],
 folge('Baue den Wald von unten nach oben.',['Wurzeln','Moos','Kräuter','Sträucher','Baumkronen'],[],'Was ist unter der Erde? Was ist ganz oben?','So sind die Stockwerke im Wald.'),
 ['unten Wurzeln, oben Kronen','Im Wald bist du leise und bleibst auf den Wegen.'],
 [[4,'Schau dir die Schnittfläche am Stamm an.'],[2,'Sie liegt unter der Erde.']]);

L('Wasser',[
 ['Wasser gibt es in drei Formen. Unter 0 Grad wird es zu Eis. Bei 100 Grad kocht es und verdampft.',em([['🧊','Eis: unter 0 °C',B],['💧','flüssig',B],['♨️','Dampf: 100 °C',ROT]])],
 ['Der Wasserkreislauf: Wasser verdunstet, bildet Wolken, regnet ab und fließt zurück ins Meer.',kt([['🌊','Meer'],['☁️','Wolke'],['🌧️','Regen'],['🏞️','Fluss']])],
 ['Trinkwasser kommt oft aus dem Grundwasser. Schmutziges Wasser wird in der Kläranlage gereinigt.',kt([['🟤','Grundwasser'],['🚰','Hahn'],['🚽','Abwasser'],['🏭','Kläranlage']])],
 ['Ein Korken schwimmt, ein Stein geht unter. Zucker löst sich im Wasser auf. Duschen spart Wasser.',em([['🍾','Korken schwimmt',G],['🪨','Stein sinkt',ROT],['🍬','Zucker löst sich'],['🚿','Duschen spart',B]])]],
 folge('Ordne den Kreislauf. Beginne beim Meer.',['Wasser verdunstet aus dem Meer','Es bildet Wolken','Es regnet','Der Fluss fließt ins Meer'],[],'Die Sonne wärmt das Meer. Was passiert dann?','Und dann beginnt alles von vorn.'),
 ['Meer → Wolke → Regen → Fluss','0 °C: Wasser gefriert. 100 °C: Wasser kocht.'],
 [[0,'Denk an einen Topf auf dem Herd. Was steigt auf?'],[6,'Dort wird schmutziges Wasser sauber gemacht.']]);

L('Heimat Baden-Württemberg',[
 ['Baden-Württemberg liegt im Südwesten von Deutschland. Im Westen liegt Frankreich, im Süden die Schweiz.',b(`<rect class="f" style="--d:.2s" x="120" y="45" width="120" height="110" rx="18" fill="${O}" fill-opacity=".4" stroke="currentColor" stroke-width="3"/>`+t(180,95,'Baden-',.4,{z:17})+t(180,116,'Württemberg',.4,{z:17})+t(58,105,'Frankreich',1.2,{z:18,c:B})+t(180,182,'Schweiz',2,{z:18,c:ROT})+t(300,105,'Bayern',2.8,{z:18,c:G})+t(180,32,'Hessen',3.4,{z:18}))],
 ['Der Schwarzwald liegt im Westen. Sein höchster Berg ist der Feldberg. Bekannt sind auch die Kuckucksuhren.',em([['🌲','Schwarzwald',G],['⛰️','Feldberg',B],['🕰️','Kuckucksuhr',O]])],
 ['Der Neckar fließt durch Stuttgart. Die Donau entspringt im Schwarzwald. Der größte See ist der Bodensee.',pr([['Neckar','Stuttgart'],['Donau','Schwarzwald'],['größter See','Bodensee']])],
 ['Stuttgart ist die Hauptstadt. Auch Karlsruhe, Mannheim, Freiburg und Ulm liegen in Baden-Württemberg.',em([['🏛️','Stuttgart',ROT],['🏙️','Karlsruhe'],['🏙️','Freiburg'],['⛪','Ulm']])]],
 paare('Was gehört zusammen?',[['Bodensee','größter See'],['Feldberg','höchster Berg'],['Neckar','fließt durch Stuttgart'],['Frankreich','Nachbar im Westen'],['Schweiz','Nachbar im Süden']],'Wo ist Wasser, wo ist ein Land?','Du kennst deine Heimat.'),
 ['Neckar · Bodensee · Feldberg','Westen: Frankreich. Süden: Schweiz.'],
 [[2,'Es ist nicht der Rhein und nicht die Donau.'],[4,'Dort gibt es hohe Berge, Käse und Schokolade.']]);

L('Zeit und Kalender',[
 ['Eine Woche hat 7 Tage: Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag, Sonntag.',b(['Mo','Di','Mi','Do','Fr','Sa','So'].map((s,i)=>k(32+i*49,90,21,i>4?O:B,.2+i*.4)+t(32+i*49,96,s,.3+i*.4,{z:17,c:'#fff'})).join('')+t(180,160,'7 Tage',3.2,{z:28}))],
 ['Ein Jahr hat 12 Monate. Es beginnt mit dem Januar. Der Februar ist der kürzeste Monat.',b(['Jan','Feb','Mär','Apr','Mai','Jun','Jul','Aug','Sep','Okt','Nov','Dez'].map((s,i)=>t(40+i%6*56,70+Math.floor(i/6)*60,s,.2+i*.25,{z:22,c:i===1?ROT:'currentColor'})).join('')+t(180,185,'Februar: 28 oder 29 Tage',3.6,{z:19,c:ROT}))],
 ['Es gibt 4 Jahreszeiten: Frühling, Sommer, Herbst und Winter. Weihnachten ist im Winter.',em([['🌷','Frühling',G],['☀️','Sommer',O],['🍂','Herbst',ROT],['⛄','Winter',B]])],
 ['Ein Tag hat 24 Stunden. Eine Stunde hat 60 Minuten.',pr([['1 Tag','24 Stunden'],['1 Stunde','60 Minuten'],['1 Woche','7 Tage']],{s:'='})]],
 folge('Ordne die Monate.',['Januar','Februar','März','April','Mai'],[],'Das Jahr beginnt mit dem Neujahrsfest.','Dann kommen Juni, Juli und August.'),
 ['24 Stunden · 7 Tage · 12 Monate','60 Minuten sind eine Stunde.'],
 [[2,'Sag die Wochentage der Reihe nach auf.'],[6,'Der kleine Zeiger geht an einem Tag zweimal ganz herum.']]);

L('Sinne',[
 ['Wir haben 5 Sinne: sehen, hören, riechen, schmecken und fühlen.',em([['👁️','sehen'],['👂','hören'],['👃','riechen'],['👅','schmecken'],['✋','fühlen']])],
 ['Mit der Haut fühlen wir, ob etwas warm oder kalt, weich oder rau ist.',em([['🔥','warm',ROT],['❄️','kalt',B],['🧸','weich',G]])],
 ['Schütze deine Sinne. Wimpern und Lider schützen die Augen vor Staub. Zu laute Musik schadet dem Gehör.',em([['👁️','Wimpern, Lider',G],['🎧','zu laut!',ROT]])]],
 paare('Welcher Körperteil gehört zu welchem Sinn?',[['Auge','sehen'],['Ohr','hören'],['Nase','riechen'],['Zunge','schmecken'],['Haut','fühlen']],'Womit merkst du es an dir selbst?','Das sind alle fünf Sinne.'),
 ['Auge, Ohr, Nase, Zunge, Haut','Fünf Sinne zeigen dir die Welt.'],
 [[1,'Es bedeckt deinen ganzen Körper.'],[5,'Womit hörst du die Musik?']]);

L('Bauernhof und Haustiere',[
 ['Die Kuh frisst Gras und Heu und gibt Milch. Aus der Sahne der Milch wird Butter.',kt([['🌱','Gras'],['🐄','Kuh'],['🥛','Milch'],['🧈','Butter']])],
 ['Das männliche Huhn heißt Hahn. Die Henne legt Eier. Das Junge vom Pferd heißt Fohlen.',em([['🐓','Hahn',ROT],['🐔','Henne: Eier',O],['🐴','Fohlen',B]])],
 ['Auf dem Feld wächst Getreide, zum Beispiel Weizen. Daraus macht man Mehl und Brot.',kt([['🌾','Weizen'],['⚪','Mehl'],['🍞','Brot']])],
 ['Ein Kaninchen braucht frisches Heu, Wasser, viel Platz und ein zweites Kaninchen.',em([['🐰','Kaninchen'],['🌿','Heu',G],['💧','Wasser',B],['🏡','Platz',O]])]],
 paare('Was kommt woher?',[['Kuh','Milch'],['Henne','Eier'],['Weizen','Brot'],['Schaf','Wolle']],'Denk an den Bauernhof.','Danke, liebe Tiere!'),
 ['Milch → Sahne → Butter','Tiere brauchen Futter, Wasser, Platz und Freunde.'],
 [[1,'Es ist kein Kalb und kein Ferkel.'],[6,'Es ist der fette Teil der Milch.']]);

L('Müll und Umwelt',[
 ['Müll wird getrennt. Joghurtbecher kommen in den Gelben Sack, Zeitungen in die Papiertonne.',em([['🟡','Becher',O],['📰','Papiertonne',B],['🍾','Glascontainer',G],['🔋','Sammelbox',ROT]])],
 ['Recycling heißt: Aus Altem wird Neues gemacht. Aus altem Papier wird ein neues Heft.',kt([['📰','Altpapier'],['♻️','Recycling'],['📓','neues Heft']])],
 ['Am besten ist, wenn gar kein Müll entsteht. Nimm zum Einkaufen eine Stofftasche mit.',em([['👜','Stofftasche',G],['🛍️','Plastiktüte',ROT]])]],
 sort('Wohin gehört der Müll?',['Gelber Sack','Papier','Glas','Sammelbox'],[['Joghurtbecher',0],['Zeitung',1],['leeres Marmeladenglas',2],['Batterie',3],['Karton',1],['Plastiktüte',0]],'Woraus ist das Ding gemacht?','Super getrennt!'),
 ['vermeiden – trennen – recyceln','Batterien gehören nie in den Restmüll.'],
 [[2,'Aus welchem Material sind sie?'],[3,'Das Zeichen dafür sind Pfeile im Kreis.']]);

const kompass=b(`<circle cx="180" cy="100" r="66" fill="none" stroke="currentColor" stroke-width="3"/>`+`<path class="pop" style="--d:.4s" d="M180 45L192 100H168Z" fill="${ROT}"/><path class="pop" style="--d:.4s" d="M180 155L192 100H168Z" fill="var(--line)" stroke="currentColor"/>`+t(180,27,'N',.9,{c:ROT})+t(264,108,'O',1.7)+t(180,192,'S',2.5)+t(96,108,'W',3.3));
L('Karte und Kompass',[
 ['Es gibt vier Himmelsrichtungen: Norden, Osten, Süden und Westen. Die markierte Spitze der Kompassnadel zeigt nach Norden.',kompass],
 ['Merksatz: Im Osten geht die Sonne auf, im Süden nimmt sie ihren Lauf, im Westen wird sie untergehn, im Norden ist sie nie zu sehn.',kt([['🌅','Osten'],['☀️','Süden'],['🌇','Westen']])],
 ['Eine Karte zeigt alles verkleinert von oben. Norden ist meistens oben. Die Legende erklärt die Zeichen.',em([['🗺️','von oben',B],['⬆️','oben: Norden',ROT],['🔎','Legende',G]])]],
 folge('Geh im Uhrzeigersinn. Beginne mit Norden.',['Norden','Osten','Süden','Westen'],[],'Nie Ohne Seife Waschen!','Nie Ohne Seife Waschen: N, O, S, W.'),
 ['Nie Ohne Seife Waschen','Norden, Osten, Süden, Westen im Uhrzeigersinn.'],
 [[2,'Stell dir den Kompass vor. Osten ist rechts.'],[3,'Im … nimmt sie ihren Lauf.']]);

L('Zusammen leben und mitbestimmen',[
 ['Die Klasse stimmt ab: Zoo oder Museum? Es gilt, was die meisten Stimmen hat. So wählt ihr auch eine Klassensprecherin oder einen Klassensprecher.',b(`<rect x="70" y="55" width="80" height="110" fill="${B}" fill-opacity=".5" stroke="currentColor" stroke-width="2"/><rect x="210" y="95" width="80" height="70" fill="${O}" fill-opacity=".5" stroke="currentColor" stroke-width="2"/>`+t(110,45,'14',.6,{z:26})+t(250,85,'9',1.2,{z:26})+t(110,190,'Zoo',.4,{z:20})+t(250,190,'Museum',.9,{z:20})+t(110,115,'✓',2,{z:34,p:1}))],
 ['Eine Stadt wird von der Bürgermeisterin oder dem Bürgermeister geleitet. Der Gemeinderat entscheidet mit, zum Beispiel über Spielplätze.',em([['🏛️','Rathaus',B],['🧑‍💼','Bürgermeister/in',O],['👥','Gemeinderat',G]])],
 ['Alle Kinder haben Rechte, überall auf der Welt. Zum Beispiel das Recht auf Bildung.',em([['🏫','Bildung',B],['⚽','Spielen',G],['🏥','Gesundheit',ROT]])],
 ['Bei Streit hilft: reden und zuhören.',kt([['😠','Streit'],['💬','reden'],['👂','zuhören'],['🤝','vertragen']])]],
 folge('Ihr wählt eine Klassensprecherin. Was kommt nacheinander?',['Kinder vorschlagen','geheim abstimmen','Stimmen zählen','Ergebnis sagen'],[],'Bevor man wählen kann, braucht man Vorschläge.','So geht eine faire Wahl.'),
 ['Die Mehrheit entscheidet','Kinderrechte gelten für alle Kinder.'],
 [[1,'Welche Zahl ist größer?'],[3,'Das sind gewählte Menschen, die für die Gemeinde beraten.']]);

L('Früher und heute',[
 ['Vor 200 Jahren kochte man über einem Holzfeuer. Kinder schrieben mit dem Griffel auf eine Schiefertafel.',pr([['Holzfeuer','Elektroherd'],['Schiefertafel','Heft, Tablet'],['Kutsche','Auto']])],
 ['Johannes Gutenberg erfand vor über 500 Jahren den Buchdruck mit beweglichen Buchstaben. Danach konnten viel mehr Menschen Bücher lesen.',ge('📚',['Gutenberg','Buchdruck'])],
 ['1888 fuhr Bertha Benz mit einem der ersten Autos von Mannheim nach Pforzheim.',ge('🚗',['Bertha Benz','1888'])],
 ['Im Mittelalter wohnten Ritter auf Burgen. Alte Dinge siehst du im Museum. Oma und Opa können von früher erzählen.',em([['🏰','Burg',B],['🏺','Museum',O],['👵','erzählen',G]])]],
 folge('Was gab es zuerst? Ordne von früher nach heute.',['Ritterburg','Kutsche mit Pferden','erstes Auto','Smartphone'],[],'Ritter lebten im Mittelalter.','Von der Burg bis zum Smartphone.'),
 ['Kutsche → Auto','Museen und ältere Menschen erzählen von früher.'],
 [[2,'Es hat mit Büchern zu tun.'],[7,'Welches Fahrzeug wird von Pferden gezogen?']]);

L('Strom, Magnet und Energie',[
 ['Ein Stromkreis braucht Batterie, Kabel und Lampe. Nur wenn der Kreis geschlossen ist, leuchtet die Lampe.',b(`<rect class="draw" style="--d:.3s" x="80" y="50" width="200" height="100" rx="8" fill="none" stroke="${O}" stroke-width="5"/>`+t(180,64,'💡',1.6,{z:40,p:1})+t(180,166,'🔋',.6,{z:36,p:1})+t(310,105,'zu!',2.2,{c:G}))],
 ['Der Schalter öffnet und schließt den Kreis.',em([['🔛','zu: Licht an',G],['📴','offen: Licht aus',ROT]])],
 ['Kupfer leitet Strom gut. Plastik leitet ihn nicht. Darum schützt die Hülle aus Plastik vor Stromschlägen.',pr([['Kupfer','leitet'],['Plastik','leitet nicht']])],
 ['Bei Magneten ziehen sich Nordpol und Südpol an. Gleiche Pole stoßen sich ab. Strom kommt auch von Sonne und Wind.',b([[60,80,'N',ROT],[110,80,'S',G],[190,80,'N',ROT],[240,80,'S',G]].map(([x,y,s,c],i)=>`<rect class="f" style="--d:${.3+Math.floor(i/2)*.5}s" x="${x}" y="${y-28}" width="50" height="40" fill="${c}"/>`+t(x+25,y,s,.4,{z:22,c:'#fff'})).join('')+t(175,78,'→←',1.4,{z:15,c:O})+t(175,120,'ziehen sich an',1.8,{z:18})+t(110,178,'☀️ Solarzelle',2.8,{z:19})+t(265,178,'🌬️ Windrad',3.4,{z:19}))]],
 sort('Leitet das Material Strom?',['leitet','leitet nicht'],[['Kupferdraht',0],['Plastiklöffel',1],['Eisennagel',0],['Holzstab',1],['Gummi',1],['Alufolie',0]],'Metalle leiten Strom gut.','Metalle leiten, Plastik, Holz und Gummi nicht.'),
 ['Kreis zu → Lampe an','Nordpol und Südpol ziehen sich an. Metalle leiten Strom.'],
 [[1,'Was passiert mit dem Kreis, wenn du das Licht aus- und anmachst?'],[4,'Es sind verschiedene Pole.']]);

L('Fahrrad und Verkehr',[
 ['Am Fahrrad ist vorne ein weißes Licht und hinten ein rotes. Dazu kommen Klingel, Bremsen und Reflektoren.',em([['⚪','vorne: weiß'],['🔴','hinten: rot',ROT],['🔔','Klingel',O]])],
 ['Vor dem Abbiegen schaust du dich um und gibst ein Handzeichen.',kt([['👀','umschauen'],['🫱','Handzeichen'],['↩️','abbiegen']])],
 ['Beim Stoppschild muss man immer anhalten. Ohne Schilder und Ampel gilt meistens rechts vor links.',em([['🛑','anhalten',ROT],['➡️','rechts vor links',B]])],
 ['Im toten Winkel sieht der Lkw-Fahrer dich kaum. Halte Abstand! Trage im Dunkeln helle Kleidung mit Reflektoren.',em([['🚛','toter Winkel',ROT],['🦺','Reflektoren',G]])]],
 folge('Du willst links abbiegen. Was machst du nacheinander?',['umschauen','Handzeichen geben','einordnen','Gegenverkehr durchlassen','abbiegen'],[],'Bevor du etwas anzeigst, schaust du nach hinten.','So biegst du sicher ab.'),
 ['schauen → Zeichen → abbiegen','Hinten rot, vorne weiß. Rechts vor links.'],
 [[0,'Denk an die Bremslichter vom Auto.'],[3,'Wer kommt zuerst dran: links oder rechts?']]);

L('Brücken und Bauen',[
 ['Ein Brett über dem Bach ist eine Balkenbrücke. Eine Hängebrücke hängt an dicken Seilen.',b(`<path class="draw" style="--d:.3s" d="M20 90H150" stroke="${O}" stroke-width="10"/>`+t(85,150,'Balkenbrücke',.8,{z:18})+`<path class="draw" style="--d:1.4s" d="M200 90H345M225 90V40M320 90V40M200 85L225 40Q272 95 320 40L345 85" fill="none" stroke="${B}" stroke-width="5"/>`+t(272,150,'Hängebrücke',2.2,{z:18}))],
 ['Dreiecke sind sehr stabil. Ein Viereck kann sich verschieben, ein Dreieck nicht.',b(`<path class="draw" style="--d:.3s" d="M50 140L85 50H165L130 140Z" fill="none" stroke="${ROT}" stroke-width="6"/>`+t(105,180,'wackelt',1,{c:ROT})+`<path class="draw" style="--d:1.6s" d="M210 140L265 50L320 140Z" fill="none" stroke="${G}" stroke-width="6"/>`+t(265,180,'stabil',2.3,{c:G}))],
 ['Papier wird stabiler, wenn du es wie eine Ziehharmonika faltest.',b(`<path class="draw" style="--d:.4s" d="M40 120L65 80L90 120L115 80L140 120L165 80L190 120L215 80L240 120L265 80L290 120L315 80" fill="none" stroke="${B}" stroke-width="5"/>`+t(180,60,'📕',1.6,{z:34,p:1})+t(180,170,'trägt mehr',2.2,{c:G}))],
 ['Mauersteine legt man versetzt. Dann hält die Mauer besser. Mit der Wasserwaage prüft man, ob etwas gerade ist.',b([0,1,2,3].map(j=>[0,1,2,3].map(i=>`<rect class="f" style="--d:${.3+j*.7+i*.1}s" x="${50+i*60+(j%2)*30}" y="${140-j*32}" width="58" height="30" fill="${ROT}" fill-opacity=".5" stroke="currentColor" stroke-width="2"/>`).join('')).join(''))]],
 sort('Hält das gut oder schlecht?',['stabil','wackelig'],[['Mauer mit versetzten Steinen',0],['Steine genau übereinander',1],['Gerüst aus Dreiecken',0],['ein glattes Blatt als Brücke',1],['gefaltetes Papier',0]],'Denk an die Bilder aus dem Film.','Du baust wie ein Profi.'),
 ['△ Dreiecke sind stabil','Falten und versetzt bauen macht stark.'],
 [[1,'Es ist die Form mit den wenigsten Ecken.'],[3,'Fuge soll nicht über Fuge liegen.']]);

L('Geld, Einkaufen und Medien',[
 ['Bedürfnisse braucht jeder: Essen, Trinken, Schlaf. Wünsche sind schön, aber nicht nötig.',em([['🍞','brauche ich',G],['💧','brauche ich',G],['🎮','wünsche ich',O]])],
 ['Erwachsene bekommen für ihre Arbeit Lohn. Werbung will, dass man etwas kauft.',em([['👷','Arbeit'],['💶','Lohn',G],['📺','Werbung',ROT]])],
 ['Regional heißt: Die Ware kommt aus der Nähe. Äpfel wachsen bei uns, Bananen kommen von weit her.',em([['🍎','aus der Nähe',G],['🍌','von weit her',O]])],
 ['Im Internet: Verrate Fremden nie deine Adresse. Macht dir etwas Angst, erzähle es einem Erwachsenen. Nicht alles dort stimmt.',em([['🏠','Adresse: geheim',ROT],['🧑‍🦱','Hilfe holen',G],['🔍','prüfen',B]])]],
 sort('Brauchst du das oder wünschst du es dir?',['Bedürfnis','Wunsch'],[['Wasser',0],['Spielkonsole',1],['Essen',0],['Glitzersticker',1],['warme Kleidung im Winter',0]],'Kannst du ohne das leben?','Gut überlegt.'),
 ['brauchen ≠ wünschen','Im Internet: nichts verraten, Hilfe holen, prüfen.'],
 [[3,'Die Ware hat keinen weiten Weg.'],[5,'Damit könnte jemand zu dir nach Hause finden.']]);
})();
