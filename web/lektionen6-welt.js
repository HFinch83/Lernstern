// Lektionen Klasse 6: Geschichte und Geografie. L(Thema, Film, Mach mit, Merke, Probe [[Nummer der Frage, Tipp]])
(function(){
const {O,B,G,ROT,t,l,k,em,pr,kt,zs,ge,zeilen,b}=BILD;
let fach='g6';const L=(th,f,mm,m,p)=>lekAdd(6,fach,th,{f,mm,m,p});
const sort=(a,boxes,items,tipp,gut)=>({w:'sortier',a,boxes,items,tipp,gut}),folge=(a,teile,falsch,tipp,gut)=>({w:'folge',a,teile,falsch,tipp,gut}),paare=(a,p,tipp,gut)=>({w:'paare',a,paare:p,tipp,gut});

L('Ägypten und Griechenland',[
 ['In Ägypten herrschte der Pharao. Die Pyramiden waren seine Grabmäler.',ge('🔺',['Pyramide','= Grabmal'])],
 ['Die Ägypter schrieben mit Hieroglyphen, oft auf Papyrus. Das ist ein Schreibmaterial aus einer Schilfpflanze.',kt([['🌾','Papyruspflanze'],['📜','Papyrus'],['✍️','Hieroglyphen']])],
 ['In Griechenland gab es viele Stadtstaaten. Ein Stadtstaat heißt Polis, zum Beispiel Athen oder Sparta.',em([['🏛️','Athen: Polis',B],['🛡️','Sparta: Polis',ROT]])],
 ['Die Griechen glaubten an viele Götter. Zeus war der höchste Gott. Er wohnte auf dem Olymp.',ge('⚡',['Zeus','auf dem Olymp'])]],
 sort('Ägypten oder Griechenland?',['Ägypten','Griechenland'],[['Pharao',0],['Polis',1],['Pyramide',0],['Zeus',1],['Papyrus',0],['Olymp',1]],'Wo liegt der Nil, wo Athen?','Zwei alte Hochkulturen.'),
 ['Pharao · Pyramide · Papyrus<br>Polis · Zeus · Olymp','Pyramiden sind Gräber.'],
 [[1,'Das Wort „Papier“ kommt davon.'],[2,'Athen war einer. In „Politik“ steckt das Wort.']]);

L('Römer',[
 ['Rom begann als kleine Stadt am Tiber. Der wichtigste Platz war das Forum Romanum.',ge('🏛️',['Forum','Romanum'])],
 ['Im Kolosseum kämpften Gladiatoren. Es ist ein riesiges Amphitheater.',ge('🏟️',['Kolosseum','Gladiatoren'])],
 ['In der Republik führten zwei Konsuln den Staat. Sie wurden für ein Jahr gewählt und kontrollierten sich gegenseitig.',em([['🧑‍⚖️','Konsul 1',B],['🧑‍⚖️','Konsul 2',O]])],
 ['Die Römer sprachen Latein. Daraus entstanden Italienisch, Spanisch und Französisch.',kt([['🗣️','Latein'],['🇮🇹','Italienisch'],['🇪🇸','Spanisch'],['🇫🇷','Französisch']])]],
 paare('Was gehört zusammen?',[['Forum Romanum','zentraler Platz'],['Kolosseum','Amphitheater'],['Latein','Sprache'],['Konsul','gewählter Anführer']],'Wo kämpften Gladiatoren?','Willkommen in Rom!'),
 ['2 Konsuln · 1 Jahr','Forum = Platz, Kolosseum = Amphitheater.'],
 [[3,'Einer allein sollte nicht zu mächtig werden.'],[0,'Es ist ein Platz, keine Arena.']]);

L('Zeit und Quellen',[
 ['Woher wissen wir etwas über früher? Aus Quellen. Sachquelle: ein Gegenstand. Schriftquelle: ein Text.',em([['🏺','Sachquelle',O],['📜','Schriftquelle',B]])],
 ['Archäologen graben Überreste im Boden aus.',kt([['⛏️','graben'],['🏺','finden'],['🔍','erforschen']])],
 ['Der Zeitstrahl ordnet Ereignisse. Vor Christus zählt man rückwärts: 300 vor Christus ist früher als 200 vor Christus.',b(l(20,100,340,100,.2,'currentColor')+[[50,'300 v.'],[125,'200 v.'],[200,'Chr.'],[295,'200 n.']].map(([x,s],i)=>l(x,88,x,112,.5+i*.6,'currentColor',3)+t(x,75,s,.6+i*.6,{z:19,c:i===2?ROT:'currentColor'})).join('')+t(80,150,'früher',3.4,{z:20,c:O})+t(285,150,'später',3.9,{z:20,c:O}))],
 ['Es gibt kein Jahr null. Von 1 vor bis 1 nach Christus ist es nur ein Jahr. Darum rechnest du: 10 plus 10 minus 1.',b(zeilen(['10 v. Chr. bis 10 n. Chr.','10 + 10 − 1 = 19 Jahre'],.4,2,{y:80,dy:58,z:26,c:['currentColor',G]}))],
 ['Das 1. Jahrhundert geht vom Jahr 1 bis 100. Das 19. Jahrhundert geht von 1801 bis 1900.',pr([['1 bis 100','1. Jahrhundert'],['1801 bis 1900','19. Jahrhundert']])]],
 folge('Ordne vom Frühesten zum Spätesten.',['500 v. Chr.','100 v. Chr.','50 n. Chr.','800 n. Chr.'],[],'Vor Christus: Die größere Zahl ist früher.','Der Zeitstrahl stimmt.'),
 ['v. Chr.: große Zahl = früher','Es gibt kein Jahr null.'],
 [[3,'1801 bis 1900 war das 19. Jahrhundert. Und danach?'],[5,'Rechne wie im Film und denk an das fehlende Jahr null.']]);

L('Steinzeit',[
 ['In der Altsteinzeit zogen die Menschen umher. Sie jagten und sammelten. Der Faustkeil war ihr Werkzeug für alles.',em([['🏹','jagen',ROT],['🫐','sammeln',B],['🪨','Faustkeil',O]])],
 ['In der Jungsteinzeit wurden die Menschen sesshaft. Sie bauten Häuser, Felder und hielten Tiere.',kt([['🏃','umherziehen'],['🏠','sesshaft'],['🌾','Ackerbau']])],
 ['In Höhlen malten sie Pferde, Bisons und Mammuts. Auf der Schwäbischen Alb fand man die Venus vom Hohle Fels aus Mammut-Elfenbein.',em([['🐎','Höhlenbild',O],['🦬','Höhlenbild',O],['🦣','Höhlenbild',O]])],
 ['Pfahlbauten standen auf Pfählen am Seeufer. Ötzi fand man in den Ötztaler Alpen. Nach der Steinzeit kam die Bronzezeit.',zs([['Altsteinzeit','Jäger'],['Jungsteinzeit','Bauern'],['Bronzezeit','Metall']])]],
 sort('Altsteinzeit oder Jungsteinzeit?',['Altsteinzeit','Jungsteinzeit'],[['Jäger und Sammler',0],['Ackerbau',1],['umherziehen',0],['feste Häuser',1],['Mammutjagd',0],['Viehzucht',1]],'Wer Felder hat, muss an einem Ort bleiben.','Das war eine große Veränderung.'),
 ['Jäger → Bauern → Bronze','Sesshaft heißt: an einem Ort wohnen.'],
 [[2,'Er passt in die Hand und kann schneiden, schaben und schlagen.'],[6,'Das erste harte Metall gab ihr den Namen.']]);

L('Ägypten 2',[
 ['Jedes Jahr trat der Nil über die Ufer. Er brachte fruchtbaren Schlamm auf die Felder.',kt([['🌊','Nilflut'],['🟤','Schlamm'],['🌾','gute Ernte']])],
 ['Die Ägypter glaubten an ein Leben nach dem Tod. Darum mumifizierten sie Tote: Der Körper sollte erhalten bleiben.',ge('⚱️',['Mumie','für das Jenseits'])],
 ['1922 entdeckte Howard Carter das Grab des Tutanchamun. Die bekanntesten Pyramiden stehen in Gizeh.',em([['👑','Tutanchamun',O],['🔺','Gizeh',B]])],
 ['Lesen und schreiben konnten vor allem die Schreiber. Der Stein von Rosette half, die Hieroglyphen zu entziffern. Der Sonnengott hieß Re.',em([['✍️','Schreiber',B],['🪨','Stein von Rosette',O],['☀️','Re',ROT]])]],
 paare('Was gehört zusammen?',[['Nilflut','fruchtbarer Schlamm'],['Mumie','Leben nach dem Tod'],['Gizeh','Pyramiden'],['Re','Sonnengott'],['Stein von Rosette','Hieroglyphen']],'Welches Wort ist ein Ort, welches ein Gott?','Du kennst das alte Ägypten.'),
 ['Nil → Schlamm → Ernte','Mumien: Der Körper soll für das Jenseits bleiben.'],
 [[0,'Was blieb auf den Feldern liegen, als das Wasser ging?'],[2,'Es war ein sehr junger Pharao mit goldener Maske.']]);

L('Griechenland 2',[
 ['Sparta erzog seine Jungen streng zu Kriegern. In Athen entstand die Demokratie. Abstimmen durften aber nur freie Männer mit Bürgerrecht.',em([['🛡️','Sparta: Krieger',ROT],['🗳️','Athen: Demokratie',B]])],
 ['Beim Scherbengericht schrieben die Bürger einen Namen auf eine Scherbe. So konnte jemand verbannt werden.',kt([['🏺','Scherbe'],['✍️','Name'],['🚶','verbannt']])],
 ['Der Parthenon auf der Akropolis war der Göttin Athene geweiht. Homer soll die Ilias und die Odyssee gedichtet haben.',em([['🏛️','Parthenon: Athene',O],['📖','Homer: Odyssee',B]])],
 ['776 vor Christus: Olympische Spiele. Weil das fruchtbare Land knapp war, gründeten Griechen Kolonien. Alexander der Große eroberte ein Reich bis nach Indien.',zs([['776 v. Chr.','Olympia'],['um 750','Kolonien'],['334–323','Alexander']])]],
 sort('Athen oder Sparta?',['Athen','Sparta'],[['Volksversammlung',0],['Erziehung zu Kriegern',1],['Scherbengericht',0],['Parthenon',0],['Leben wie im Militär',1]],'Wo steht die Akropolis?','Zwei sehr verschiedene Städte.'),
 ['Athen: Demokratie<br>Sparta: Krieger','776 v. Chr.: erste Olympische Spiele.'],
 [[1,'Der Name auf der Scherbe musste vielleicht die Stadt verlassen.'],[7,'Frauen, Sklaven und Fremde durften es nicht.']]);

L('Römisches Reich 2',[
 ['Die vornehmen Familien hießen Patrizier. Das einfache Volk waren die Plebejer.',em([['👑','Patrizier',ROT],['🧑‍🌾','Plebejer',B]])],
 ['Hannibal aus Karthago zog mit Elefanten über die Alpen gegen Rom.',kt([['🐘','Hannibal'],['🏔️','Alpen'],['🏛️','Rom']])],
 ['Eine große Einheit im Heer war die Legion mit etwa 5000 Soldaten. In den Thermen badete man öffentlich. Ein Gutshof auf dem Land hieß Villa rustica.',em([['🛡️','Legion',ROT],['🛁','Thermen',B],['🏡','Villa rustica',G]])],
 ['79 nach Christus verschüttete der Vesuv Pompeji. Später wurde das Christentum Staatsreligion. 476 endete das Weströmische Reich.',zs([['79','Pompeji'],['380','Christentum'],['476','Ende im Westen']])]],
 paare('Was gehört zusammen?',[['Patrizier','vornehme Familien'],['Legion','Heer'],['Thermen','Baden'],['Vesuv','Pompeji'],['Hannibal','Elefanten']],'Thermalbad kennst du vielleicht.','Du kennst das Römische Reich.'),
 ['79 Pompeji · 476 Ende im Westen','Patrizier: reich. Plebejer: Volk.'],
 [[4,'Das Wort hat mit warm zu tun, wie Thermometer.'],[7,'rustica heißt ländlich.']]);

L('Römer in Germanien',[
 ['Im Jahr 9 nach Christus besiegte Arminius die Römer unter Varus. Rom eroberte danach nicht ganz Germanien.',zs([['9 n. Chr.','Varusschlacht'],['ab 85','Limes'],['um 260','Limes fällt']])],
 ['Der Limes war die Grenze. Dort standen Wachtürme und Kastelle. Ein Kastell war ein befestigtes Lager für Soldaten.',em([['🗼','Wachturm',O],['🏰','Kastell',ROT]])],
 ['Am Limes wurde auch gehandelt: Wein und Schmuck gegen Felle und Bernstein. Heute ist er UNESCO-Welterbe.',pr([['Römer','Wein, Schmuck'],['Germanen','Felle, Bernstein']])],
 ['Die Römer gründeten Trier. Baden-Baden nannten sie Aquae, das heißt Wasser. Viele Wörter kommen aus dem Lateinischen: Fenster von fenestra, Mauer von murus.',pr([['fenestra','Fenster'],['murus','Mauer'],['strata','Straße']])]],
 sort('Wer brachte was zum Tauschen mit?',['Römer','Germanen'],[['Wein',0],['Felle',1],['Glas',0],['Bernstein',1],['Schmuck',0]],'Bernstein kommt von der Ostsee.','Am Limes trafen sich zwei Welten.'),
 ['9 n. Chr.: Arminius besiegt Varus','Limes = Grenze, Kastell = Soldatenlager.'],
 [[1,'Dort wohnten Soldaten.'],[6,'Es ist das lateinische Wort für Wasser.']]);

L('Christentum und Spätantike',[
 ['Monotheismus heißt: Man glaubt an nur einen Gott. Die Römer glaubten an viele Götter.',pr([['ein Gott','Monotheismus'],['viele Götter','Polytheismus']])],
 ['Jesus lebte in Palästina und war Jude. Aus dem Judentum ging das Christentum hervor.',kt([['✡️','Judentum'],['🧔','Jesus'],['✝️','Christentum']])],
 ['Christen wollten den Kaiser nicht als Gott verehren. Darum wurden sie zeitweise verfolgt. 313 erlaubte Kaiser Konstantin das Christentum.',zs([['um 30','Tod Jesu'],['313','erlaubt'],['380','Staatsreligion']])],
 ['Konstantin machte Konstantinopel zur neuen Hauptstadt. 395 wurde das Reich in Westreich und Ostreich geteilt. In der Völkerwanderung zogen germanische Gruppen ins Reich.',em([['🌇','Westreich: Rom',ROT],['🌅','Ostreich: Konstantinopel',B]])]],
 folge('Ordne von früher nach später.',['Jesus lebt in Palästina','Konstantin erlaubt das Christentum','Das Reich wird geteilt','Das Weströmische Reich endet'],[],'313, 395, 476 …','Vier wichtige Ereignisse.'),
 ['313 erlaubt · 395 geteilt','mono = ein, poly = viele.'],
 [[5,'Der Name der Stadt verrät den Kaiser.'],[3,'Was verlangte der Kaiser von allen?']]);

L('Frankenreich und Karl der Große',[
 ['Der Frankenkönig Chlodwig ließ sich um 500 taufen. Missionare verbreiteten den christlichen Glauben.',em([['👑','Chlodwig',O],['💧','Taufe',B],['✝️','Missionare',ROT]])],
 ['Im Jahr 800 krönte der Papst Karl den Großen zum Kaiser. Damit gab es im Westen wieder einen Kaiser wie in Rom.',zs([['um 500','Chlodwig'],['800','Kaiser Karl'],['843','Teilung']])],
 ['Der König hatte keine feste Hauptstadt. Er reiste, regierte und sprach vor Ort Recht. Unterwegs wohnte er in einer Pfalz. Am liebsten war Karl in Aachen.',kt([['🐎','reisen'],['🏰','Pfalz'],['⚖️','Recht sprechen']])],
 ['843 teilten Karls Enkel das Reich im Vertrag von Verdun. Aus dem Westteil entstand später Frankreich, aus dem Ostteil Deutschland.',em([['⬅️','West: Frankreich',B],['↕️','Mitte',O],['➡️','Ost: Deutschland',G]])]],
 folge('Ordne von früher nach später.',['Chlodwig wird getauft','Karl wird Kaiser','Karls Enkel teilen das Reich'],[],'Die Enkel kommen nach dem Großvater.','500, 800, 843.'),
 ['500 – 800 – 843','Pfalz = Königshof für die Reise.'],
 [[3,'Dort schlief und regierte der König unterwegs.'],[4,'Es gab kein Telefon und keine Zeitung. Was musste er selbst tun?']]);

L('Islam und Byzanz',[
 ['Mohammed wurde in Mekka geboren. Im 7. Jahrhundert verkündete er den Islam. Das heilige Buch heißt Koran.',em([['🕋','Mekka',O],['📗','Koran',G]])],
 ['622 zog Mohammed von Mekka nach Medina. Damit beginnt der islamische Kalender.',kt([['🕋','Mekka'],['🐪','622'],['🕌','Medina']])],
 ['Spanien war lange zum Teil muslimisch. Arabische Gelehrte brachten unsere Ziffern nach Europa. Sie kommen aus Indien. Auch das Wort Zucker kam über das Arabische zu uns.',pr([['Ziffern','1, 2, 3, 4'],['sukkar','Zucker'],['Spanien','muslimische Baukunst']])],
 ['Das Oströmische Reich heißt auch Byzanz. Kaiser Justinian ließ in Konstantinopel die Hagia Sophia bauen.',ge('🕌',['Hagia Sophia','Justinian'])]],
 paare('Was gehört zusammen?',[['Mekka','Geburtsort Mohammeds'],['Koran','heiliges Buch'],['622','Beginn des Kalenders'],['Justinian','Hagia Sophia'],['Medina','Ziel des Auszugs']],'Medina kommt nach Mekka.','Gut gemerkt.'),
 ['622: Mekka → Medina','Hagia Sophia: Konstantinopel, Kaiser Justinian.'],
 [[1,'Dort steht die Kaaba. Er zog 622 von dort weg.'],[6,'Schau auf deine Tastatur. Es sind nicht die römischen mit I, V und X.']]);

L('China und Rom',[
 ['221 vor Christus einigte Qin Shi Huangdi China. Er war der erste Kaiser. Tausende Tonkrieger bewachen sein Grab.',em([['👑','erster Kaiser',O],['🗿','Tonkrieger',ROT]])],
 ['Die Große Mauer sollte vor Reitervölkern aus dem Norden schützen.',b([0,1,2,3,4].map(i=>`<path class="f" style="--d:${.3+i*.3}s" d="M${20+i*64} 140V90H${36+i*64}V102H${52+i*64}V90H${68+i*64}V102H${84+i*64}V140Z" fill="${O}" fill-opacity=".6" stroke="currentColor"/>`).join('')+t(180,60,'🐎 🐎 🐎',2,{z:32,p:1})+t(180,178,'Schutz vor dem Norden',2.6,{z:20}))],
 ['Über die Seidenstraße kam Seide aus China bis nach Rom. Seide macht man aus den Fäden der Seidenraupe.',kt([['🐛','Raupe'],['🧵','Faden'],['🐪','Seidenstraße'],['🏛️','Rom']])],
 ['Auch das Papier wurde in China erfunden. China und Rom wurden beide von Kaisern regiert, und beide bauten Straßen und Grenzmauern.',em([['📄','Papier: China',B],['👑','Kaiser: beide',O],['🧱','Mauern: beide',ROT]])]],
 sort('China, Rom oder beide?',['China','Rom','beide'],[['Seide herstellen',0],['Kolosseum',1],['Kaiser',2],['Tonkrieger',0],['Latein',1],['Papier erfinden',0],['Grenzanlagen',2]],'Der Limes war auch eine Grenzanlage.','Zwei große Reiche zur gleichen Zeit.'),
 ['China → Seidenstraße → Rom','Seide, Papier und Tonkrieger: China.'],
 [[2,'Wer konnte schnell über die Steppe angreifen?'],[7,'Sie macht daraus ihren Kokon.']]);

fach='geo';
const erde=b(k(180,100,80,B,.2)+l(100,100,260,100,1,ROT,4)+t(310,106,'Äquator',1.4,{z:19,c:ROT})+t(180,62,'Nord',2,{z:22,c:'#fff'})+t(180,152,'Süd',2.5,{z:22,c:'#fff'}));
L('Erde und Karte',[
 ['Der Äquator teilt die Erde in Nordhalbkugel und Südhalbkugel.',erde],
 ['Die Erde dreht sich in etwa 24 Stunden einmal um sich selbst. So entstehen Tag und Nacht.',kt([['🌍','drehen'],['☀️','Tag'],['🌙','Nacht']])],
 ['Der Maßstab 1 zu 50 000 heißt: 1 Zentimeter auf der Karte sind 50 000 Zentimeter in echt, also 500 Meter.',b(zeilen(['1 : 50 000','1 cm → 50 000 cm','= 500 m'],.4,1.5,{y:55,dy:52,z:28,c:[B,'currentColor',G]}))],
 ['Man zählt meistens 7 Kontinente: Europa, Asien, Afrika, Nordamerika, Südamerika, Australien und Antarktika.',b(['Europa','Asien','Afrika','Australien','Nordamerika','Südamerika','Antarktika'].map((s,i)=>t(i<4?95:265,42+(i<4?i:i-4)*42,s,.3+i*.5,{z:22,c:[O,B,G,ROT][i%4]})).join(''))]],
 paare('Wie weit ist 1 cm in echt?',[['1 : 1 000','10 m'],['1 : 10 000','100 m'],['1 : 50 000','500 m'],['1 : 200 000','2 km']],'100 cm sind 1 m. Streiche zwei Nullen.','Mit dem Maßstab kannst du jede Strecke berechnen.'),
 ['Streiche 2 Nullen: cm → m','Äquator: teilt Nord und Süd.'],
 [[2,'Streiche zwei Nullen, dann hast du Meter. Wie viele Kilometer sind das?'],[0,'Sie ist gleich weit von beiden Polen entfernt.']]);

L('Europa',[
 ['Wichtige Hauptstädte: Frankreich hat Paris, Italien hat Rom, Spanien hat Madrid.',em([['🗼','Paris',B],['🏛️','Rom',ROT],['💃','Madrid',O]])],
 ['Südlich von Europa liegt das Mittelmeer. Auf der anderen Seite liegt Afrika.',b(t(180,45,'Europa',.3,{z:28})+`<rect class="f" style="--d:1s" x="30" y="70" width="300" height="50" rx="24" fill="${B}" fill-opacity=".5"/>`+t(180,103,'Mittelmeer',1.4,{z:24})+t(180,160,'Afrika',2.2,{z:28,c:O}))],
 ['Die Alpen sind ein Hochgebirge. Sie liegen im Süden Deutschlands und in mehreren anderen Ländern, zum Beispiel in Österreich und der Schweiz.',em([['🏔️','Alpen',B],['🇩🇪','im Süden'],['🇦🇹','Österreich'],['🇨🇭','Schweiz']])]],
 paare('Welche Hauptstadt gehört zum Land?',[['Frankreich','Paris'],['Italien','Rom'],['Spanien','Madrid'],['Großbritannien','London'],['Deutschland','Berlin']],'Der Eiffelturm steht in Frankreich, das Kolosseum in Italien.','Eine Reise durch Europa.'),
 ['Paris · Rom · Madrid','Süden: Mittelmeer und Alpen.'],
 [[2,'Es liegt mitten zwischen Europa und Afrika.'],[4,'Denk an einen berühmten Fußballverein in Weiß.']]);

L('Deutschland: Länder und Städte',[
 ['Deutschland hat 16 Bundesländer. Die Hauptstadt ist Berlin.',ge('🇩🇪',['16 Länder','Berlin'])],
 ['Bayern hat die größte Fläche. In Nordrhein-Westfalen wohnen die meisten Menschen.',em([['🗺️','Bayern: Fläche',B],['👥','NRW: Einwohner',O]])],
 ['Bayern: München. Hessen: Wiesbaden, nicht Frankfurt. Rheinland-Pfalz: Mainz. Nordrhein-Westfalen: Düsseldorf, nicht Köln.',pr([['Bayern','München'],['Hessen','Wiesbaden'],['Rheinland-Pfalz','Mainz'],['NRW','Düsseldorf']])],
 ['Niedersachsen: Hannover. Sachsen: Dresden, nicht Leipzig. Schleswig-Holstein: Kiel.',pr([['Niedersachsen','Hannover'],['Sachsen','Dresden'],['Schleswig-Holstein','Kiel']])],
 ['Baden-Württemberg hat drei Nachbarländer in Deutschland: Bayern, Hessen und Rheinland-Pfalz.',b(`<rect class="f" style="--d:.2s" x="115" y="75" width="130" height="80" rx="16" fill="${O}" fill-opacity=".45" stroke="currentColor" stroke-width="3"/>`+t(180,124,'BW',.4,{z:30})+t(180,55,'Hessen',1.2,{z:20,c:G})+t(302,120,'Bayern',2,{z:20,c:B})+t(56,92,'Rheinland-',2.8,{z:18,c:ROT})+t(56,114,'Pfalz',2.8,{z:18,c:ROT}))]],
 paare('Welche Landeshauptstadt passt?',[['Bayern','München'],['Hessen','Wiesbaden'],['Rheinland-Pfalz','Mainz'],['Sachsen','Dresden'],['Niedersachsen','Hannover'],['Schleswig-Holstein','Kiel']],'Mainz liegt am Rhein, Kiel an der Ostsee.','Sechs Hauptstädte gemerkt!'),
 ['Hessen: Wiesbaden · NRW: Düsseldorf','Die größte Stadt ist nicht immer die Hauptstadt.'],
 [[2,'Es ist nicht Frankfurt.'],[9,'Es ist nicht das größte nach Fläche.']]);

L('Gebirge, Flüsse und Meere',[
 ['Von Norden nach Süden: Tiefland, Mittelgebirge, Alpenvorland und Alpen. Ganz im Norden liegt das Norddeutsche Tiefland.',b(`<path class="draw" style="--d:.3s" d="M10 150H110L135 120L160 138L190 112L215 145L255 135L285 70L305 95L325 45L350 100" fill="none" stroke="${B}" stroke-width="5"/>`+t(58,178,'Tiefland',.9,{z:16})+t(175,178,'Mittelgebirge',1.7,{z:16})+t(305,178,'Alpen',2.5,{z:16})+t(30,40,'Nord',.5,{z:17,c:O})+t(325,30,'Süd',2.8,{z:17,c:O}))],
 ['Die Zugspitze ist mit 2962 Metern der höchste Berg Deutschlands. Der Harz ist ein Mittelgebirge. Zwischen Schwarzwald und Vogesen liegt das Oberrheinische Tiefland.',em([['🏔️','Zugspitze: 2962 m',B],['⛰️','Harz',G]])],
 ['Der Rhein fließt in die Nordsee. Er hat in Deutschland die längste Strecke. Die Donau fließt nach Osten ins Schwarze Meer.',pr([['Rhein','Nordsee'],['Donau','Schwarzes Meer'],['Oder','Ostsee']])],
 ['Ebbe und Flut heißen zusammen Gezeiten. Das Wattenmeer fällt bei Ebbe trocken. Die größte Insel ist Rügen. Die Müritz ist der größte See, der ganz in Deutschland liegt.',em([['🌊','Gezeiten',B],['🦀','Wattenmeer',O],['🏝️','Rügen',G],['🚣','Müritz',B]])]],
 paare('Was gehört zusammen?',[['Zugspitze','höchster Berg'],['Rhein','Nordsee'],['Donau','Schwarzes Meer'],['Rügen','größte Insel'],['Harz','Mittelgebirge']],'Die Donau fließt nach Osten.','Du findest dich in Deutschland zurecht.'),
 ['Rhein → Nordsee<br>Donau → Schwarzes Meer','Ebbe + Flut = Gezeiten'],
 [[5,'Was passiert dort, wenn das Wasser weggeht?'],[10,'Der Bodensee gehört auch zu anderen Ländern.']]);

L('Baden-Württemberg',[
 ['Der Feldberg im Schwarzwald ist der höchste Berg im Land. Die Schwäbische Alb besteht aus Kalkstein und hat viele Höhlen.',em([['⛰️','Feldberg: 1493 m',B],['🕳️','Alb: Kalk, Höhlen',O]])],
 ['Am Oberrhein liegt der Kaiserstuhl. Er war einmal ein Vulkan. Der Neckar mündet bei Mannheim in den Rhein.',em([['🌋','Kaiserstuhl',ROT],['🏞️','Neckar → Rhein',B]])],
 ['Am Bodensee liegen drei Länder: Deutschland, Österreich und die Schweiz.',em([['🇩🇪','Deutschland'],['🇦🇹','Österreich'],['🇨🇭','Schweiz']])],
 ['Heidelberg hat die älteste Universität. In Karlsruhe sitzt das Bundesverfassungsgericht. Die Region Stuttgart ist für Autos bekannt. Es gibt 4 Regierungsbezirke: Stuttgart, Karlsruhe, Freiburg und Tübingen.',em([['🎓','Heidelberg',O],['⚖️','Karlsruhe',B],['🚗','Stuttgart',ROT],['4️⃣','Bezirke',G]])]],
 paare('Wofür ist der Ort bekannt?',[['Heidelberg','älteste Universität'],['Karlsruhe','Verfassungsgericht'],['Stuttgart','Autoindustrie'],['Kaiserstuhl','alter Vulkan'],['Schwäbische Alb','Höhlen im Kalk']],'Kalk wird vom Wasser gelöst. So entstehen Höhlen.','Du kennst dein Bundesland.'),
 ['Feldberg · Alb · Kaiserstuhl','4 Regierungsbezirke, Neckar → Rhein.'],
 [[2,'Es ist nicht der Schwarzwald. Kalkstein ist heller Stein.'],[5,'Er fließt weiter bis in die Nordsee.']]);

L('Gradnetz und Karten',[
 ['Breitenkreise liegen parallel zum Äquator. Der Äquator hat 0 Grad, die Pole haben 90 Grad.',b(k(150,100,80,B,.2)+[60,100,140].map((y,i)=>{const w=Math.sqrt(6400-(y-100)**2);return l(150-w,y,150+w,y,.8+i*.6,i===1?ROT:'#fff',3)}).join('')+t(290,107,'0° Äquator',1.8,{z:19,c:ROT})+t(280,34,'90° Nord',2.6,{z:19})+t(280,180,'90° Süd',3.2,{z:19}))],
 ['Längenhalbkreise heißen auch Meridiane. Sie laufen von Pol zu Pol. Der Nullmeridian geht durch Greenwich in London.',b(k(150,100,80,B,.2)+[75,38,0].map((r,i)=>`<path class="draw" style="--d:${.8+i*.6}s" d="M150 20A${r||.1} 80 0 0 0 150 180" fill="none" stroke="${i===2?ROT:'#fff'}" stroke-width="3"/>`).join('')+[38,75].map((r,i)=>`<path class="draw" style="--d:${2.2+i*.4}s" d="M150 20A${r} 80 0 0 1 150 180" fill="none" stroke="#fff" stroke-width="3"/>`).join('')+t(292,95,'0° Greenwich',3.2,{z:18,c:ROT})+t(292,120,'(London)',3.4,{z:18}))],
 ['Der Äquator ist etwa 40 000 Kilometer lang. Die Erde dreht sich in 24 Stunden um 360 Grad. 360 geteilt durch 24 ergibt die Drehung pro Stunde.',b(zeilen(['Äquator: 40 000 km','360° : 24 = 15°'],.4,2,{y:80,dy:60,z:28,c:[ROT,G]}))],
 ['Höhenlinien verbinden Punkte gleicher Höhe. Liegen sie eng, ist es steil. Die physische Karte zeigt Gebirge, Flüsse und Höhen. Der Globus ist ein verkleinertes Modell der Erde.',b([70,48,26].map((r,i)=>`<ellipse class="draw" style="--d:${.3+i*.8}s" cx="${120+i*14}" cy="100" rx="${r*1.4}" ry="${r}" fill="none" stroke="${O}" stroke-width="3"/>`).join('')+t(148,107,'300 m',2.8,{z:17})+t(290,90,'eng = steil',3.2,{z:19})+t(290,125,'weit = flach',3.8,{z:19}))]],
 sort('Breitenkreis oder Längenhalbkreis?',['Breite','Länge'],[['Äquator',0],['Nullmeridian',1],['parallel zum Äquator',0],['von Pol zu Pol',1],['90° Nord',0],['geht durch Greenwich',1]],'Breitenkreise liegen waagerecht wie Ringe.','Mit beiden findest du jeden Ort.'),
 ['Breite: 0° bis 90°<br>Länge: 0° bis 180°','Höhenlinien eng = steil.'],
 [[5,'Rechne zuerst: 1 cm sind 250 m.'],[3,'Er ist am weitesten vom Äquator entfernt.']]);

L('Kontinente und Ozeane',[
 ['Der größte Ozean ist der Pazifik. Zwischen Europa und Amerika liegt der Atlantik. Dazu kommt der Indische Ozean.',b([['Pazifik',80,B,62],['Atlantik',205,B,48],['Indischer',308,B,44]].map(([s,x,c,r],i)=>k(x,95,r,c,.3+i*.9)+t(x,101,s,.6+i*.9,{z:i>1?15:18,c:'#fff'})).join('')+t(180,185,'groß, kleiner, noch kleiner',3,{z:18}))],
 ['Asien ist der größte Kontinent. Das Gebirge Ural trennt Europa und Asien.',b(t(85,105,'Europa',.3,{z:27,c:O})+`<path class="draw" style="--d:1s" d="M170 30L185 60L170 90L188 120L172 170" fill="none" stroke="${ROT}" stroke-width="7"/>`+t(215,40,'Ural',1.5,{z:20,c:ROT})+t(270,105,'Asien',2.2,{z:36,c:B}))],
 ['Rekorde: Der Mount Everest ist der höchste Berg. Der Nil gilt meist als längster Fluss. Die Sahara liegt im Norden Afrikas. Antarktika ist fast ganz von Eis bedeckt.',em([['🏔️','Mount Everest',B],['🏞️','Nil',G],['🏜️','Sahara',O],['🐧','Antarktika',B]])],
 ['Brasilien liegt in Südamerika. Hauptstädte bei uns in der Nähe: Österreich hat Wien, Polen hat Warschau, die Schweiz hat Bern.',pr([['Österreich','Wien'],['Polen','Warschau'],['Schweiz','Bern']])]],
 paare('Was gehört zusammen?',[['Pazifik','größter Ozean'],['Asien','größter Kontinent'],['Ural','trennt Europa und Asien'],['Sahara','Wüste in Afrika'],['Antarktika','Kontinent aus Eis']],'Pinguine leben im Eis.','Einmal um die Welt!'),
 ['Pazifik > Atlantik > Indischer Ozean','Schweiz: Bern, nicht Zürich.'],
 [[8,'Es verläuft in Russland von Nord nach Süd.'],[2,'Schiffe von Hamburg nach New York fahren darüber.']]);

L('Klima und Wetter',[
 ['Wetter ist heute und morgen. Klima ist das durchschnittliche Wetter über viele Jahre, meistens 30.',em([['🌦️','Wetter: heute',B],['📅','Klima: 30 Jahre',O]])],
 ['Messgeräte: Das Thermometer misst die Temperatur, das Barometer den Luftdruck. Niederschlag misst man in Millimetern.',pr([['Thermometer','Temperatur'],['Barometer','Luftdruck'],['Regenmesser','Millimeter']])],
 ['Ein Wind heißt nach der Richtung, aus der er kommt. Nordwind kommt aus Norden. Auf Bergen ist es kälter, denn mit der Höhe sinkt die Temperatur.',em([['🌬️','Nordwind: aus Norden',B],['🏔️','oben kälter',B]])],
 ['Deutschland liegt in der gemäßigten Zone. Im tropischen Regenwald ist es das ganze Jahr heiß und feucht. Ein Klimadiagramm zeigt Temperatur und Niederschlag für jeden Monat.',b([22,30,38,50,60,66,62,56,46,36,28,24].map((v,i)=>`<rect class="f" style="--d:${.2+i*.15}s" x="${40+i*24}" y="${160-v}" width="16" height="${v}" fill="${B}" fill-opacity=".6"/>`).join('')+`<path class="draw" style="--d:2.4s" d="M48 135L72 130L96 115L120 98L144 80L168 66L192 58L216 62L240 80L264 100L288 120L312 132" fill="none" stroke="${ROT}" stroke-width="4"/>`+t(180,190,'Jan bis Dez',2,{z:16})+t(75,35,'Temperatur',3,{z:17,c:ROT})+t(270,35,'Niederschlag',1.5,{z:17,c:B}))]],
 sort('Wetter oder Klima?',['Wetter','Klima'],[['Heute regnet es.',0],['Die Sommer sind hier meist warm.',1],['Morgen kommt ein Gewitter.',0],['In der Wüste fällt selten Regen.',1],['Gerade weht starker Wind.',0]],'Ist es nur jetzt so oder seit vielen Jahren?','Kurz: Wetter. Lange: Klima.'),
 ['Wetter: jetzt · Klima: 30 Jahre','Der Wind heißt nach seiner Herkunft.'],
 [[2,'Es ist nicht das Thermometer.'],[3,'Nordwind kommt aus Norden. Und Westwind?']]);

L('Landwirtschaft und Wirtschaft',[
 ['Drei Bereiche: Der primäre gewinnt Rohstoffe, der sekundäre verarbeitet sie, der tertiäre bietet Dienstleistungen an.',kt([['🌾','primär'],['🏭','sekundär'],['🏪','tertiär']])],
 ['Börden sind Gebiete mit sehr fruchtbarem Lössboden. Wein, Obst und Hopfen sind Sonderkulturen: Sie machen viel Arbeit und brauchen besondere Bedingungen.',em([['🌾','Börde: Löss',O],['🍇','Sonderkultur',ROT],['🍎','Sonderkultur',ROT]])],
 ['Im Allgäu gibt es viel Gras, Kühe und Käse. Ökologische Höfe nutzen kaum chemische Spritzmittel und geben Tieren mehr Platz.',em([['🐄','Allgäu: Milch',G],['🧀','Käse',O],['🌱','öko: mehr Platz',G]])],
 ['Das Ruhrgebiet lebte früher von Steinkohle und Stahl. Heute gibt es dort viele Dienstleistungen. So eine große Änderung heißt Strukturwandel.',kt([['⛏️','Kohle'],['🏭','Stahl'],['🎓','Dienste, Unis']])]],
 sort('Zu welchem Bereich gehört das?',['primär','sekundär','tertiär'],[['Fischerei',0],['Autofabrik',1],['Friseur',2],['Bergbau',0],['Möbelfabrik',1],['Krankenhaus',2]],'Rohstoff gewinnen, verarbeiten oder einen Dienst leisten?','Alle drei Bereiche erkannt.'),
 ['Rohstoff → Fabrik → Dienst','Strukturwandel: Die Wirtschaft ändert sich stark.'],
 [[5,'Stellt sie etwas her, oder hilft sie Kunden?'],[0,'Dort wachsen Weizen und Zuckerrüben besonders gut.']]);

L('Alpen, Küste und Naturereignisse',[
 ['In den Alpen gibt es Höhenstufen: unten Laubwald, dann Nadelwald, Almwiesen, Fels und ganz oben Schnee und Eis.',b(['Schnee und Eis','Fels','Almwiesen','Nadelwald','Laubwald'].map((s,i)=>`<path class="f" style="--d:${.3+(4-i)*.7}s" d="M${180-(i*30+18)} ${12+i*36}H${180+(i*30+18)}L${180+(i*30+48)} ${46+i*36}H${180-(i*30+48)}Z" fill="${['#e8f1fb','#9a9a9a','#8fce6a',G,O][i]}" fill-opacity=".8"/>`+t(180,36+i*36,s,.5+(4-i)*.7,{z:i?17:14,c:'#1a1a1a'})).join(''))],
 ['Ein Gletscher ist eine Eismasse, die langsam fließt. Er hobelt ein Tal wie ein U aus. Ein Fluss schneidet ein V.',b(`<path class="draw" style="--d:.4s" d="M30 45Q35 140 90 140Q145 140 150 45" fill="none" stroke="${B}" stroke-width="7"/><path class="draw" style="--d:1.8s" d="M210 45L270 140L330 45" fill="none" stroke="${G}" stroke-width="7"/>`+t(90,178,'Gletscher',1,{z:20})+t(270,178,'Fluss',2.4,{z:20}))],
 ['Der Bannwald schützt Bergdörfer vor Lawinen. An der Küste schützt der Deich vor Sturmfluten.',em([['🌲','Bannwald: Lawinen',G],['🌊','Deich: Sturmflut',B]])],
 ['Die Erdkruste besteht aus Platten. Bewegen sie sich, bebt oft die Erde. Aus Vulkanen wie dem Ätna auf Sizilien tritt flüssiges Gestein aus: Lava. Im Inneren heißt es Magma.',em([['🧩','Platten: Erdbeben',O],['🌋','Ätna: Lava',ROT]])]],
 folge('Klettere von unten nach oben.',['Laubwald','Nadelwald','Almwiesen','Fels','Schnee und Eis'],[],'Je höher, desto kälter.','Du bist auf dem Gipfel!'),
 ['Gletscher: U · Fluss: V','Bannwald gegen Lawinen, Deich gegen Sturmflut.'],
 [[2,'Welcher Buchstabe war es beim Gletscher?'],[7,'Im Berg heißt es Magma. Und draußen?']]);

L('Klima und Vegetation in Europa',[
 ['Am Meer sind die Winter mild und die Sommer kühl. Das ist Seeklima. Weit weg vom Meer ist der Unterschied groß, wie in Moskau: Kontinentalklima.',em([['🌊','Seeklima: mild',B],['🏙️','Moskau: großer Unterschied',ROT]])],
 ['Am Mittelmeer sind die Sommer heiß und trocken, die Winter mild und feucht. Dort wachsen Olivenbäume. In Südspanien muss man Felder im Sommer bewässern.',em([['☀️','Sommer: trocken',O],['🌧️','Winter: feucht',B],['🫒','Olivenbaum',G]])],
 ['Ganz im Norden liegt die Tundra mit Moosen, Flechten und niedrigen Sträuchern. Südlich davon kommt die Taiga, der große Nadelwald. Dann folgt der Laubwald.',b(zeilen(['Tundra: Moose, Flechten','Taiga: Nadelwald','Laub- und Mischwald','Mittelmeer: Oliven'],.3,1.3,{y:42,dy:44,z:22,c:[B,G,O,ROT]}))],
 ['Steigungsregen: Feuchte Luft steigt am Gebirge auf, kühlt ab und es regnet.',b(`<path class="draw" style="--d:.2s" d="M20 165H120L230 60L340 165Z" fill="none" stroke="currentColor" stroke-width="4"/>`+l(60,135,118,88,1,ROT,5)+t(62,155,'feuchte Luft',1.2,{z:16})+t(150,48,'☁️',2,{z:42,p:1})+t(135,92,'🌧️',2.8,{z:28,p:1})+t(290,60,'kühlt ab',2.2,{z:19,c:B}))]],
 folge('Reise von Norden nach Süden.',['Tundra','Taiga (Nadelwald)','Laub- und Mischwald','Olivenbäume am Mittelmeer'],[],'Im Norden ist es am kältesten.','Je wärmer, desto andere Pflanzen.'),
 ['Seeklima: mild<br>Kontinental: große Unterschiede','Luft steigt → kühlt ab → Regen'],
 [[4,'Das Meer gleicht die Temperaturen aus.'],[6,'Denk an die drei Schritte am Berg.']]);

L('Stadt, Land und Wirtschaft',[
 ['In der City liegen vor allem Geschäfte und Büros. Am Stadtrand wohnen viele Menschen und es gibt Gewerbegebiete.',b(k(180,95,84,G,.2)+k(180,95,54,O,1.2)+k(180,95,26,ROT,2.2)+t(180,101,'City',2.5,{z:18,c:'#fff'})+t(180,59,'Wohnen',1.6,{z:15,c:'#1a1a1a'})+t(180,31,'Stadtrand',.7,{z:15,c:'#fff'})+t(315,185,'Umland',3,{z:17}))],
 ['Pendler fahren täglich zwischen Wohnort und Arbeitsort. Auf dem Land gibt es mehr Ruhe und Natur, in der Stadt mehr Angebote.',kt([['🏡','Wohnort'],['🚆','pendeln'],['🏢','Arbeit']])],
 ['Eine Fabrik braucht einen guten Standort: Verkehrswege und Arbeitskräfte. Hamburg hat den größten Seehafen Deutschlands.',em([['🛣️','Verkehr',B],['👷','Arbeitskräfte',O],['🚢','Hamburg',G]])],
 ['Nachhaltig heißt: Auch die Menschen nach uns sollen gut leben können. Sanfter Tourismus schont Natur und Menschen. Löss ist feiner Staub, aus dem fruchtbarer Boden entsteht.',em([['🌍','nachhaltig',G],['🥾','sanfter Tourismus',G],['🟤','Löss: Staub',O]])]],
 sort('Eher Stadt oder eher Land?',['Stadt','Land'],[['viele Büros',0],['viel Ruhe',1],['U-Bahn',0],['große Felder',1],['Kaufhäuser',0],['Bauernhöfe',1]],'Wo ist viel Platz, wo wohnen viele Menschen?','Beides hat Vorteile.'),
 ['City: Geschäfte und Büros','Nachhaltig: heute an morgen denken.'],
 [[1,'Denk an das Pendel, das hin und her schwingt.'],[5,'Wer soll in 50 Jahren auch noch gut leben?']]);
})();
