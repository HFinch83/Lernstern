// Weitere eigene Aufgaben (Themenauswahl orientiert an üblichem Stoff Klasse 6)
Object.assign(T.d6,{'Zeichensetzung':[
["Welcher Satz ist richtig?","Ich kaufe Äpfel, Birnen und Nüsse.","Ich kaufe Äpfel, Birnen, und Nüsse.","Ich kaufe Äpfel Birnen und Nüsse.","Komma in der Aufzählung, keines vor „und“."],
["Welcher Satz ist richtig?","Mama ruft: „Essen ist fertig!“","Mama ruft, „Essen ist fertig!“","Mama ruft „Essen ist fertig“!","Nach dem Begleitsatz folgt ein Doppelpunkt."],
["Welcher Satz ist richtig?","Als er kam, waren wir weg.","Als er kam waren wir weg.","Als, er kam waren wir weg.","Nebensatz und Hauptsatz trennt ein Komma."],
["Welcher Satz ist richtig?","Ich wollte gehen, aber es regnete.","Ich wollte gehen aber, es regnete.","Ich wollte gehen aber es, regnete.","Vor „aber“ steht ein Komma."],
["Welches Zeichen fehlt am Ende: „Pass auf___“","!",",",":","Ein Ausruf endet mit Ausrufezeichen."]]});
Object.assign(T.e6,{'If-Sätze und Relativsätze':[
["If it rains, we ___ at home.","will stay","stayed","would stayed","If-Satz Typ 1: if + present, will."],
["If you ___ hard, you will pass.","study","will study","studied","Im if-Teil kein will."],
["The man ___ lives there is a doctor.","who","which","whose","who für Personen."],
["The book ___ I read was great.","which","who","whose","which für Dinge."],
["The girl ___ bike is red is Anna.","whose","who","which","whose = dessen, deren."]],
'Unregelmäßige Verben':[
["Past tense of „write“?","wrote","writed","written","write – wrote – written."],
["Past tense of „take“?","took","taked","taken","take – took – taken."],
["Past participle of „eat“?","eaten","ate","eated","eat – ate – eaten."],
["Past tense of „think“?","thought","thinked","taught","taught kommt von teach."],
["Past tense of „bring“?","brought","bought","bringed","bought kommt von buy."],
["Past participle of „drive“?","driven","drove","drived","drive – drove – driven."]]});
Object.assign(T.s6,{'Physik: Magnet, Strom, Licht':[
["Was passiert bei zwei gleichen Magnetpolen?","Sie stoßen sich ab.","Sie ziehen sich an.","Nichts","Ungleiche Pole ziehen sich an."],
["Wann leuchtet eine Lampe?","bei geschlossenem Stromkreis","bei offenem Stromkreis","ohne Stromquelle","Der Strom braucht einen geschlossenen Weg."],
["Wie breitet sich Licht aus?","geradlinig","nur im Kreis","nur nach unten","Darum entstehen Schatten."],
["Was braucht Schall, um sich auszubreiten?","einen Stoff wie Luft","Vakuum","Licht","Im Vakuum gibt es keinen Schall."]]});
T.geo={'Erde und Karte':[
["Wie heißt die Linie, die die Erde in Nord und Süd teilt?","Äquator","Nullmeridian","Wendekreis","Der Äquator ist der 0. Breitenkreis."],
["Wie lange braucht die Erde für eine Drehung um sich selbst?","etwa 24 Stunden","etwa 365 Tage","etwa 30 Tage","365 Tage dauert der Umlauf um die Sonne."],
["Maßstab 1 : 100 000 – wie weit ist 1 cm in echt?","1 km","100 m","10 km","100 000 cm = 1000 m."],
["Wie viele Kontinente zählt man meistens?","7","5","10","Europa, Asien, Afrika, Nord- und Südamerika, Australien, Antarktika."]],
'Europa':[
["Hauptstadt von Frankreich?","Paris","Lyon","Brüssel","Brüssel ist die Hauptstadt Belgiens."],
["Hauptstadt von Italien?","Rom","Mailand","Venedig","Rom liegt am Tiber."],
["Welches Meer liegt südlich von Europa?","Mittelmeer","Nordsee","Ostsee","Es trennt Europa von Afrika."],
["Welches Gebirge liegt im Süden Deutschlands?","Alpen","Pyrenäen","Karpaten","Die Pyrenäen liegen zwischen Spanien und Frankreich."],
["Hauptstadt von Spanien?","Madrid","Barcelona","Lissabon","Lissabon gehört zu Portugal."]]};
Q.geo=[];
SUB[6].push(['geo','Geografie']);
M[6].push(
 ()=>{const a=R(3,15),b=R(3,15);return num(`Rechteck: ${a} cm × ${b} cm. Flächeninhalt in cm²?`,a*b,`A = a · b = ${a*b} cm²`)},
 ()=>{const g=2*R(2,9),h=R(3,12);return num(`Dreieck: Grundseite ${g} cm, Höhe ${h} cm. Flächeninhalt in cm²?`,g*h/2,`A = g · h : 2 = ${g*h/2} cm²`)},
 ()=>{const n=R(2,6),p=R(2,9),m=R(7,12);return num(`${n} Stifte kosten ${n*p} €. Wie viel Euro kosten ${m} Stifte?`,m*p,`1 Stift: ${p} €, dann · ${m}`)},
 ()=>{const x=R(3,15),a=R(2,8),b=R(2,30);return num(`Löse: ${a} · x + ${b} = ${a*x+b}. x = ?`,x,`Erst − ${b}, dann : ${a}.`)});
Object.assign(MT[6],{'Flächeninhalt':[6,7],'Dreisatz und Gleichungen':[8,9]});
