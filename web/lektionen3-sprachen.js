// Lektionen Klasse 3: Deutsch und Englisch. L(Thema, Film, Mach mit, Merke, Probe [[Nummer der Frage, Tipp]])
// Im Film ist [[...]] Englisch (für die Vorlese-Stimme).
(function(){
const {O,B,G,ROT,em,pr,sz,kt,ge,vk,zeilen,b}=BILD;
let fach='d3';const L=(t,f,mm,m,p)=>lekAdd(3,fach,t,{f,mm,m,p});
const sort=(a,boxes,items,tipp,gut)=>({w:'sortier',a,boxes,items,tipp,gut}),folge=(a,teile,falsch,tipp,gut,quer)=>({w:'folge',a,teile,falsch,tipp,gut,quer}),
 paare=(a,p,tipp,gut,en)=>({w:'paare',a,paare:p,tipp,gut,en}),markier=(a,satz,goal,tipp,gut)=>({w:'markier',a,satz,goal,tipp,gut});

L('Wortarten',[
 ['Nomen sind Namen für Menschen, Tiere, Dinge und Gefühle. Man schreibt sie groß. Oft steht der, die oder das davor.',em([['🐶','der Hund',B],['🌞','die Sonne',B],['🥄','der Löffel',B],['😊','die Freude',B]])],
 ['Verben sagen, was jemand tut. Die Grundform endet auf -en oder -n: er läuft, laufen.',em([['🎨','malen',ROT],['🏃','laufen',ROT],['🎤','singen',ROT]])],
 ['Adjektive sagen, wie etwas ist: Das Kissen ist weich.',sz([['Das'],['weiche',G,'Adjektiv'],['Kissen',B,'Nomen'],['fliegt',ROT,'Verb']])],
 ['Zwei Nomen können zusammen ein neues ergeben. Und Fürwörter ersetzen Nomen: Die Kinder spielen. Sie spielen.',pr([['Haus + Tür','Haustür'],['die Kinder','sie'],['der Hund','er']])]],
 sort('Welche Wortart ist das?',['Nomen','Verb','Adjektiv'],[['Freude',0],['springen',1],['weich',2],['Löffel',0],['malen',1],['bunt',2]],'Passt der, die oder das davor? Kann man es tun? Oder sagt es, wie etwas ist?','Du erkennst die drei wichtigsten Wortarten.'),
 ['<span style="color:#3b8fd9">der, die, das</span> · <span style="color:#e0533d">tun</span> · <span style="color:#27ae60">wie?</span>','Nomen schreibt man groß. Verben und Adjektive schreibt man klein.'],
 [[0,'Setze der, die oder das davor. Wo klingt es richtig?'],[2,'Frage: Wie ist etwas?']]);

L('Rechtschreibung',[
 ['Sprich das Wort und hör auf den Selbstlaut. Ist er kurz, folgt oft ein doppelter Mitlaut: Ball.',pr([['kurz: Ball','ll'],['kurz: Katze','tz'],['kurz: Jacke','ck']])],
 ['Ein langes i schreibt man meistens ie: Biene, Spiel. Man hört „schp“, schreibt aber sp.',em([['🐝','Biene',B],['🎲','Spiel',B]])],
 ['Weißt du nicht, ob g oder k am Ende steht? Verlängere das Wort: der Berg, die Berge.',pr([['Berg','die Berge'],['Hund','die Hunde']])],
 ['Bei äu suchst du ein verwandtes Wort mit au: Häuser kommt von Haus. Nach einem langen Selbstlaut steht oft ß: Straße.',pr([['Haus','Häuser'],['lang: Straße','ß']])]],
 sort('Ist der Selbstlaut kurz oder lang? Sprich das Wort laut.',['kurz','lang'],[['Ball',0],['Biene',1],['Katze',0],['Straße',1],['Jacke',0],['Spiel',1]],'Zieh das Wort beim Sprechen lang. Klingt es komisch? Dann ist der Laut kurz.','Kurz: doppelter Mitlaut, tz oder ck. Lang: oft ie oder ß.'),
 ['kurz → ll, tz, ck<br>lang → ie, ß','Verlängern hilft am Wortende. Bei äu hilft ein Wort mit au.'],
 [[1,'Der Selbstlaut ist kurz. Was folgt dann?'],[4,'Bilde die Mehrzahl und hör genau hin.']]);

L('Zeitformen',[
 ['Gegenwart: Es passiert jetzt. Ich male ein Bild.',ge('🎨',['jetzt','ich male'])],
 ['Vergangenheit: Es ist schon vorbei. Gestern spielte ich im Garten.',pr([['ich spiele','ich spielte'],['ich bin','ich war']])],
 ['Manche Verben ändern sich stark: er kommt, er kam. Diese Formen lernst du auswendig.',pr([['er kommt','er kam'],['sie singt','sie sang'],['er geht','er ging']])],
 ['Zukunft: Es passiert später. Dazu brauchst du das Wort werden: Wir werden singen.',sz([['Morgen'],['werden',O,'werden'],['wir'],['singen',ROT,'Grundform']])]],
 sort('Wann passiert das?',['Vergangenheit','Gegenwart','Zukunft'],[['Ich malte.',0],['Ich male.',1],['Ich werde malen.',2],['Er kam.',0],['Wir werden singen.',2],['Sie spielt.',1]],'Steht „werden“ dabei? Ist es schon vorbei? Oder passiert es gerade?','Du kennst die drei Zeiten.'),
 ['gestern · heute · morgen','ich spielte · ich spiele · ich werde spielen'],
 [[1,'Es ist schon vorbei. Hänge an „spiel“ ein kleines Stück an.'],[3,'Achte auf das Wort „werden“.']]);

L('Satzarten und wörtliche Rede',[
 ['Ein Aussagesatz erzählt etwas. Am Ende steht ein Punkt.',sz([['Es schneit'],['.',ROT,'Punkt']],{z:36})],
 ['Ein Fragesatz fragt etwas. Ein Aufforderungssatz sagt, was jemand tun soll.',pr([['Kommst du','?'],['Räum auf','!']])],
 ['Was jemand sagt, steht in Anführungszeichen. Nach „Lea sagt“ kommt ein Doppelpunkt.',sz([['Lea sagt'],[':',ROT],['„',O],['Ich komme.'],['“',O]],{z:32})],
 ['Mit -chen machst du etwas klein. Aus au wird dabei äu: das Haus, das Häuschen.',pr([['Haus','Häuschen'],['Hund','Hündchen']])]],
 sort('Welche Satzart ist das?',['Aussage','Frage','Aufforderung'],[['Wo wohnst du',1],['Komm her',2],['Der Hund schläft',0],['Hast du Zeit',1],['Mach die Tür zu',2],['Heute ist Montag',0]],'Erzählt der Satz etwas, fragt er etwas oder soll jemand etwas tun?','Dann weißt du auch das richtige Satzzeichen.'),
 ['. &nbsp; ? &nbsp; !','Wörtliche Rede: Lea sagt: „Ich komme.“'],
 [[0,'Soll jemand etwas tun?'],[2,'Nach „sagt“ kommt ein Zeichen aus zwei Punkten.']]);

L('Silben und ABC',[
 ['Klatsche beim Sprechen mit. Jedes Klatschen ist eine Silbe. Ba-na-ne hat 3 Silben.',b(zeilen(['Ba · na · ne','👏 👏 👏','3 Silben'],.3,1.4,{y:60,dy:52,z:32}))],
 ['Schmet-ter-ling hat auch 3 Silben, obwohl das Wort länger ist.',b(zeilen(['Schmet · ter · ling','👏 👏 👏'],.3,1.6,{y:80,dy:60,z:31}))],
 ['Beim ABC zählt zuerst der erste Buchstabe. Ist er gleich, zählt der zweite: Maus kommt vor Mond.',pr([['Apfel vor','Birne'],['M-a-us vor','M-o-nd'],['M-o-nd vor','M-u-nd']],{s:'·'})],
 ['Wörter mit dem gleichen Stamm gehören zu einer Familie: fahren, Fahrer, Fahrrad.',em([['🚲','Fahrrad',G],['🚕','Fahrer',G],['🚌','fahren',G]])]],
 folge('Ordne nach dem ABC.',['Affe','Banane','Maus','Mond','Zebra'],[],'Schau auf den ersten Buchstaben. Ist er gleich, schau auf den zweiten.','M-a kommt vor M-o.'),
 ['klatschen = Silben zählen','ABC: erst der erste Buchstabe, dann der zweite.'],
 [[0,'Sprich langsam und klatsche mit.'],[3,'Alle fangen gleich an. Schau auf den zweiten Buchstaben.']]);

L('Rechtschreibung 2',[
 ['Manchmal zeigt ein h, dass der Selbstlaut lang ist: Fahne, Zahn. Diese Wörter merkst du dir.',em([['🚩','Fahne',B],['🦷','Zahn',B]])],
 ['Vogel schreibt man mit V, obwohl man ein F hört. Bei Stein hört man „scht“, schreibt aber st.',em([['🐦','Vogel',ROT],['🪨','Stein',ROT]])],
 ['Suche verwandte Wörter: Kälte kommt von kalt, Bäume kommt von Baum.',pr([['kalt','Kälte'],['Baum','Bäume']])],
 ['Verlängere am Ende: die Kinder, also Kind mit d. Kurzer Selbstlaut: Wasser, Sonne. Langer Selbstlaut: Fuß.',pr([['die Kinder','Kind'],['kurz: Wasser','ss'],['lang: Fuß','ß']])]],
 paare('Welches Wort hilft dir beim Schreiben?',[['Kälte','kalt'],['Bäume','Baum'],['Kind','Kinder'],['Freund','Freunde']],'Suche ein Wort aus der gleichen Familie.','Verwandte Wörter helfen fast immer.'),
 ['Bäume ← Baum<br>Kind ← Kinder','Verwandte Wörter suchen oder das Wort verlängern.'],
 [[3,'Wie heißt ein einzelner? Aus welchem Laut wird hier äu?'],[4,'Bilde die Mehrzahl. Was hörst du dann?']]);

L('Adjektive steigern',[
 ['Mit Adjektiven kannst du vergleichen: groß, größer, am größten.',em([['🐕','groß',B],['🐎','größer',O],['🐘','am größten',ROT]])],
 ['Die meisten Adjektive bekommen -er und am …sten.',pr([['schnell','schneller'],['','am schnellsten']])],
 ['Einige sind besonders. Lerne sie auswendig: gut, besser, am besten. Viel, mehr, am meisten.',b(zeilen(['gut – besser – am besten','viel – mehr – am meisten'],.4,1.9,{y:85,dy:55,z:25,c:[B,G]}))],
 ['Ist es gleich, sagst du so … wie. Ist es verschieden, sagst du größer als.',pr([['gleich','so alt wie'],['verschieden','größer als']])]],
 folge('Ordne die Steigerung.',['gut','besser','am besten'],['guter','am gutesten'],'Dieses Adjektiv ist besonders. Es heißt nicht „guter“.','gut – besser – am besten.'),
 ['groß – größer – am größten','gleich: so … wie. Verschieden: … als.'],
 [[1,'Das ist ein besonderes Adjektiv. Denk an „am besten“.'],[4,'Beide sind gleich. Dann bleibt das Adjektiv in der Grundform.']]);

L('Satzglieder',[
 ['Das Subjekt sagt, wer etwas tut. Frage: Wer oder was? Wer bellt? Der Hund.',sz([['Der Hund',B,'Subjekt'],['bellt.']],{z:34})],
 ['Das Prädikat sagt, was jemand tut. Frage: Was tut Mia? Sie liest.',sz([['Mia'],['liest',ROT,'Prädikat'],['ein Buch.']],{z:32})],
 ['Mit der Umstellprobe findest du Satzglieder. Was beim Umstellen zusammenbleibt, ist ein Satzglied.',sz([['Ich',B],['esse',ROT],['einen Apfel.',G],['Einen Apfel',G],['esse',ROT],['ich.',B]],{u:'3 Satzglieder'})],
 ['Das Subjekt steht nicht immer vorne: Am Morgen singen die Vögel. Wer singt? Die Vögel.',sz([['Am Morgen'],['singen'],['die Vögel.',B,'Subjekt']],{z:29})]],
 markier('Tippe das Subjekt an.',['Am Abend','spielt','mein Bruder','Klavier.'],[2],'Frage: Wer spielt?','Wer spielt? Mein Bruder.'),
 ['<span style="color:#3b8fd9">Wer oder was?</span><br><span style="color:#e0533d">Was tut er?</span>','Wer oder was: Subjekt. Was tut jemand: Prädikat.'],
 [[2,'Frage: Wer singt?'],[1,'Such das Verb. Was tut Mia?']]);

L('Wortfelder und Wortfamilien',[
 ['Ein Wortfeld sind Wörter mit ähnlicher Bedeutung. Zu gehen passen schlendern, rennen und schleichen.',em([['🚶','schlendern',B],['🏃','rennen',B],['🐾','schleichen',B]])],
 ['Zu sagen passen flüstern, rufen und erzählen.',em([['🤫','flüstern',O],['📢','rufen',O],['💬','erzählen',O]])],
 ['Eine Wortfamilie hat den gleichen Wortstamm. Er sieht fast gleich aus: spielen, Spielzeug, Mitspieler.',sz([['Spiel',G],['zeug,'],['mit'],['spiel',G],['en,'],['Spiel',G],['er']],{z:28})]],
 sort('Wortfeld oder Wortfamilie von „gehen“ und „lesen“?',['Wortfeld gehen','Familie lesen'],[['schlendern',0],['Leser',1],['rennen',0],['vorlesen',1],['schleichen',0],['Lesebuch',1]],'Steckt „les“ im Wort? Dann gehört es zur Familie.','Feld: ähnliche Bedeutung. Familie: gleicher Stamm.'),
 ['Feld = Bedeutung<br>Familie = Stamm','Wortfeld: bedeutet Ähnliches. Wortfamilie: sieht ähnlich aus.'],
 [[1,'Welches Wort sagt, wie jemand spricht?'],[3,'Such den Stamm „les“.']]);

L('Zusammengesetzte Wörter',[
 ['Aus zwei Wörtern wird ein neues: Schnee und Mann ergeben Schneemann.',pr([['Schnee + Mann','Schneemann'],['Apfel + Baum','Apfelbaum'],['Fuß + Ball','Fußball']])],
 ['Der Begleiter kommt vom letzten Wort. Die Tür, also die Haustür.',sz([['das Haus'],['+'],['die',ROT],['Tür'],['='],['die',ROT],['Haustür']],{z:26})],
 ['Manchmal kommt ein n oder s dazwischen: Sonne und Blume ergeben Sonnenblume.',sz([['Sonne'],['n',ROT],['blume']],{z:38})]],
 paare('Was passt zusammen?',[['Schnee','mann'],['Sonnen','blume'],['Fuß','ball'],['Regen','schirm']],'Sprich beide Teile zusammen aus. Gibt es das Wort?','Vier neue Wörter.'),
 ['die Tür → die Haustür','Das letzte Wort bestimmt den Begleiter.'],
 [[1,'Welcher Begleiter gehört zum letzten Wort?'],[5,'Zwischen den Wörtern kommt noch ein Buchstabe dazu.']]);

L('Kleine Wörter',[
 ['Pronomen stehen für ein Nomen: ich, du, er, sie, es, wir, ihr.',pr([['der Hund','er'],['die Katze','sie'],['das Kind','es']])],
 ['Präpositionen sagen, wo etwas ist: auf, unter, neben, in.',em([['📖','auf dem Tisch',O],['🐈','unter dem Bett',O],['🧸','in der Kiste',O]])],
 ['Bindewörter verbinden Sätze: und, oder, weil. Ich bleibe drinnen, weil es regnet.',sz([['Ich bleibe drinnen,'],['weil',ROT,'Bindewort'],['es regnet.']],{z:28})],
 ['Das Verb passt sich an: ich singe, du singst, ihr singt.',pr([['ich','singe'],['du','singst'],['ihr','singt']])]],
 sort('Welches kleine Wort ist das?',['Pronomen','Präposition','Bindewort'],[['wir',0],['unter',1],['und',2],['er',0],['auf',1],['weil',2]],'Steht es für jemanden? Sagt es, wo etwas ist? Oder verbindet es?','Kleine Wörter, große Wirkung.'),
 ['er · unter · weil','Pronomen: für wen. Präposition: wo. Bindewort: verbindet.'],
 [[1,'Der Begleiter ist „der“. Welches Fürwort passt dazu?'],[4,'Der zweite Teil nennt den Grund.']]);

L('Wortbausteine',[
 ['Wörter sind wie Bausteine: Vorsilbe, Stamm und Endung. Ver-käuf-er.',sz([['Ver',B,'Vorsilbe'],['käuf',G,'Stamm'],['er',O,'Endung']],{z:40})],
 ['Vorsilben ändern die Bedeutung: lesen, vorlesen. Laufen, sich verlaufen. Un- heißt nicht: unglücklich.',pr([['lesen','vorlesen'],['laufen','verlaufen'],['glücklich','unglücklich']])],
 ['Mit -ung, -heit und -keit entstehen Nomen. Die schreibt man groß: krank, die Krankheit.',pr([['krank','Krankheit'],['wohnen','Wohnung']])],
 ['Mit -lich und -ig entstehen Adjektive. Die schreibt man klein: Freund, freundlich.',pr([['Freund','freundlich'],['Sonne','sonnig']])]],
 sort('Groß oder klein? Achte auf die Endung.',['groß (Nomen)','klein (Adjektiv)'],[['GESUNDHEIT',0],['FREUNDLICH',1],['ZEITUNG',0],['LUSTIG',1],['HEITERKEIT',0]],'-ung, -heit und -keit: groß. -lich und -ig: klein.','Die Endung verrät es.'),
 ['-ung, -heit, -keit → groß<br>-lich, -ig → klein','Vorsilben wie ver-, vor- und un- ändern die Bedeutung.'],
 [[2,'Setze beide Teile einfach zusammen.'],[4,'Welche Vorsilbe bedeutet „nicht“?']]);

L('Satzzeichen',[
 ['Jeder Satz beginnt groß und endet mit einem Zeichen: Punkt, Fragezeichen oder Ausrufezeichen.',em([['🌞','Aussage .',B],['❓','Frage ?',O],['📢','Befehl !',ROT]])],
 ['Bei einer Aufzählung steht zwischen den Dingen ein Komma. Vor und steht keins.',sz([['Brot'],[',',ROT],['Milch'],['und',G,'kein Komma'],['Käse']],{z:32})],
 ['Der Begleitsatz sagt, wer spricht. Steht er vorne, folgt ein Doppelpunkt.',sz([['Opa ruft:',B,'Begleitsatz'],['„Das Essen ist fertig!“',O,'wörtliche Rede']],{z:24})],
 ['Steht der Begleitsatz hinten, kommt davor ein Komma.',sz([['„Ich habe Hunger“'],[',',ROT],['sagt Mia.',B,'Begleitsatz']],{z:24})]],
 folge('Baue den Satz richtig zusammen.',['Tim fragt',':','„Kommst du mit?“'],[','],'Der Begleitsatz steht vorne. Welches Zeichen folgt?','Tim fragt: „Kommst du mit?“'),
 ['Brot, Milch und Käse','Komma bei Aufzählungen, aber nicht vor „und“.'],
 [[0,'Komma zwischen den Dingen, aber nicht vor „und“.'],[5,'Wer sagt etwas? Dieser Teil steht außerhalb der Anführungszeichen.']]);

L('Texte und Bücher',[
 ['Ein Märchen beginnt oft mit: Es war einmal. Ein Rezept sagt, wie man etwas kocht oder backt.',em([['👑','Märchen',B],['🍰','Rezept',G],['✉️','Brief',O],['📖','Wörterbuch',ROT]])],
 ['Eine Geschichte hat drei Teile: Einleitung, Hauptteil und Schluss.',kt([['🚪','Einleitung'],['🎢','Hauptteil'],['🏁','Schluss']])],
 ['Ein Gedicht hat Strophen. Ein Brief beginnt mit der Anrede: Liebe Oma. Wer ein Buch schreibt, heißt Autorin oder Autor.',pr([['Gedicht','Strophen'],['Brief','Anrede'],['Buch','Autorin, Autor']])],
 ['Lies wie ein Detektiv. Ben zieht Stiefel an und nimmt den Schirm. Wie ist wohl das Wetter?',em([['🥾','Stiefel'],['☂️','Schirm'],['🌧️','Es regnet!',B]])]],
 paare('Was gehört zusammen?',[['Es war einmal','Märchen'],['200 g Mehl','Rezept'],['Liebe Oma','Brief'],['Strophe','Gedicht']],'Wo hast du so etwas schon gelesen?','Du erkennst Texte an ihren Merkmalen.'),
 ['Einleitung → Hauptteil → Schluss','So ist jede gute Geschichte gebaut.'],
 [[3,'So heißen auch die Teile eines Liedes.'],[7,'Wann brauchst du diese beiden Dinge?']]);

L('Nomen: Einzahl und Mehrzahl',[
 ['Einzahl heißt eins, Mehrzahl heißt mehrere. In der Mehrzahl steht immer die.',pr([['das Buch','die Bücher'],['der Apfel','die Äpfel'],['das Auto','die Autos']])],
 ['Manche Nomen bleiben gleich: das Fenster, die Fenster.',em([['🪟','das Fenster',B],['🪟🪟','die Fenster',G]])],
 ['Manche Nomen kann man nicht anfassen: Angst, Glück, Liebe.',em([['😨','die Angst',ROT],['🍀','das Glück',G],['❤️','die Liebe',ROT]])],
 ['Ein Oberbegriff fasst Dinge zusammen. Hose, Pullover und Jacke sind Kleidung.',em([['👖','Hose'],['🧥','Jacke'],['👕','T-Shirt'],['🧺','Kleidung',O]])]],
 paare('Finde die Mehrzahl.',[['Buch','Bücher'],['Hand','Hände'],['Auto','Autos'],['Apfel','Äpfel'],['Fenster','Fenster']],'Sprich: ein …, viele …','In der Mehrzahl steht immer „die“.'),
 ['das Buch → die Bücher','In der Mehrzahl heißt der Begleiter immer „die“.'],
 [[1,'Aus einem Buchstaben wird ein Umlaut.'],[7,'Welches Wort passt für alle drei zusammen?']]);

fach='e3';
L('Tiere und Farben',[
 vk([['🐱','cat','Katze'],['🐶','dog','Hund'],['🐴','horse','Pferd'],['🐦','bird','Vogel'],['🐟','fish','Fisch'],['🐻','bear','Bär']]),
 vk([['🟡','yellow','gelb'],['⚫','black','schwarz'],['🔴','red','rot'],['🔵','blue','blau'],['🟢','green','grün'],['⚪','white','weiß']])],
 paare('Finde die Paare.',[['cat','🐱 Katze'],['horse','🐴 Pferd'],['bird','🐦 Vogel'],['yellow','🟡 gelb'],['black','⚫ schwarz']],'Sprich das Wort laut. Klingt es wie ein deutsches Wort?','Well done! Gut gemacht!',1),
 ['cat · horse · bird · fish','Farben: yellow, black, red, blue, green, white.'],
 [[1,'Es beginnt mit h. „House“ heißt aber Haus.'],[4,'Diese Farbe hat die Sonne auf Bildern.']]);
L('Familie und Körper',[
 vk([['👦','brother','Bruder'],['👧','sister','Schwester'],['👵','grandma','Oma'],['👴','grandpa','Opa'],['👩','mother','Mutter'],['👨','father','Vater']]),
 vk([['🙂','head','Kopf'],['👁️','eye','Auge'],['👃','nose','Nase'],['👂','ear','Ohr'],['✋','hand','Hand'],['🦶','foot','Fuß']])],
 paare('Finde die Paare.',[['brother','Bruder'],['grandma','Oma'],['head','Kopf'],['eye','Auge'],['foot','Fuß']],'Viele Wörter klingen ähnlich wie im Deutschen.','Great!',1),
 ['head · eye · nose · foot','brother = Bruder, sister = Schwester.'],
 [[0,'Das Wort klingt fast wie im Deutschen.'],[5,'Denk an football.']]);
L('Zahlen und Uhrzeit',[
 vk([['3️⃣','three','drei'],['8️⃣','eight','acht'],['9️⃣','nine','neun'],['🔟','ten','zehn'],['🕛','twelve','zwölf'],['💯','one hundred','hundert']]),
 ['Zahlen von 13 bis 19 enden auf teen, das heißt zehn. Fünfzehn: [[fifteen]]. Zwanzig: [[twenty]].',pr([['fifteen','15'],['nineteen','19'],['twenty','20']],{s:'='})],
 ['Du willst wissen, wie spät es ist? Frage: [[What time is it?]] Antwort: [[It\'s eight o\'clock.]]',ge('🕗',['What time is it?',"It's eight o'clock."])]],
 paare('Finde die Paare.',[['three','3'],['nine','9'],['twelve','12'],['fifteen','15'],['twenty','20']],'teen am Ende heißt: Es ist eine Zahl zwischen 13 und 19.','Perfect!',1),
 ["It's eight o'clock.",'-teen: 13 bis 19. -ty: 20, 30, 40 und so weiter.'],
 [[1,'Am Ende steht teen. Es beginnt ähnlich wie five.'],[5,'Du fragst nach der Zeit. Zeit heißt time.']]);
L('Essen und Trinken',[
 vk([['🍞','bread','Brot'],['🥛','milk','Milch'],['💧','water','Wasser'],['🧀','cheese','Käse'],['🥚','egg','Ei'],['🥕','carrot','Karotte']]),
 vk([['🍓','strawberry','Erdbeere'],['🍎','apple','Apfel']]),
 ['Magst du etwas, sagst du: [[I like pizza.]] Hast du Durst, sagst du: [[I\'m thirsty.]] Hast du Hunger: [[I\'m hungry.]]',em([['🍕','I like pizza.',B],['🥤',"I'm thirsty.",G],['🍽️',"I'm hungry.",O]])]],
 paare('Finde die Paare.',[['bread','🍞 Brot'],['cheese','🧀 Käse'],['egg','🥚 Ei'],['strawberry','🍓 Erdbeere'],['carrot','🥕 Karotte']],'Sprich das englische Wort laut.','Yummy!',1),
 ['I like pizza.',"I'm thirsty heißt: Ich habe Durst."],
 [[3,'Es ist gelb und kommt oft aufs Brot.'],[7,'Du möchtest etwas trinken.']]);
L('Schule und Kleidung',[
 vk([['📏','ruler','Lineal'],['✏️','pencil case','Mäppchen'],['✂️','scissors','Schere'],['👩‍🏫','teacher','Lehrer, Lehrerin'],['📚','book','Buch'],['🎒','school bag','Schultasche']]),
 vk([['👖','trousers','Hose'],['👟','shoes','Schuhe'],['🎩','hat','Hut'],['🧥','jacket','Jacke'],['👕','T-shirt','T-Shirt'],['🧦','socks','Socken']])],
 paare('Finde die Paare.',[['ruler','📏 Lineal'],['scissors','✂️ Schere'],['trousers','👖 Hose'],['hat','🎩 Hut'],['jacket','🧥 Jacke']],'Einige Wörter klingen fast wie im Deutschen.','Well done!',1),
 ['ruler · scissors · trousers','Schere und Hose haben im Englischen immer ein s am Ende.'],
 [[0,'Damit ziehst du gerade Linien. Es beginnt mit r.'],[4,'Das Wort endet auf s, denn es sind zwei Hosenbeine.']]);
L('Wetter und Jahr',[
 ['Das Wetter: Es ist sonnig: [[It\'s sunny.]] Es regnet: [[It\'s raining.]] Es ist kalt: [[It\'s cold.]]',em([['☀️',"It's sunny.",O],['🌧️',"It's raining.",B],['🥶',"It's cold.",B]])],
 ['Die Wochentage enden auf day: [[Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.]]',b(zeilen(['Monday · Tuesday','Wednesday · Thursday','Friday','Saturday · Sunday'],.3,1.5,{y:45,dy:42,z:24}))],
 vk([['🌷','spring','Frühling'],['🏖️','summer','Sommer'],['🍂','autumn','Herbst'],['⛄','winter','Winter']]),
 ['Monate schreibt man groß. Mai heißt [[May]], Dezember heißt [[December]].',pr([['Mai','May'],['Dezember','December']])]],
 folge('Ordne die Tage. Beginne mit Montag.',['Monday','Tuesday','Wednesday','Thursday','Friday'],[],'Montag, Dienstag, Mittwoch, Donnerstag, Freitag.','Dann kommen Saturday und Sunday.'),
 ["It's sunny.",'Wochentage und Monate schreibt man im Englischen groß.'],
 [[1,'Regen heißt rain.'],[4,'In dieser Jahreszeit fallen die Blätter.']]);
L('Sätze im Alltag',[
 ['Morgens sagst du: [[Good morning!]] Dann fragst du, wie es geht: [[How are you?]]',em([['🌅','Good morning!',O],['🙂','How are you?',B]])],
 ['So stellst du dich vor: [[I\'m eight years old.]] Und so fragst du, wo jemand wohnt: [[Where do you live?]]',ge('🙋',["I'm eight years old.",'Where do you live?'])],
 ['Höflich sein: Bitte heißt [[please]]. Danke heißt [[Thank you]]. Die Antwort ist: [[You\'re welcome!]] Tut mir leid heißt: [[Sorry!]]',pr([['Thank you!',"You're welcome!"],['please','bitte'],['Sorry!','Entschuldigung!']])],
 ['Dein Lieblingstier: [[My favourite animal is the dog.]]',ge('🐶',['My favourite','animal is the dog.'])]],
 paare('Was passt zusammen?',[['Good morning!','Guten Morgen!'],['How are you?','Wie geht es dir?'],['Where do you live?','Wo wohnst du?'],["You're welcome!",'Gern geschehen!']],'where heißt wo, how heißt wie.','Nice!',1),
 ["Thank you! – You're welcome!",'please = bitte, sorry = Entschuldigung.'],
 [[3,'Where heißt wo.'],[4,'So sagt man: Gern geschehen!']]);
L('Wohnen und Spielzeug',[
 vk([['🍳','kitchen','Küche'],['🛏️','bedroom','Schlafzimmer'],['🪟','window','Fenster'],['🚪','door','Tür'],['🌳','garden','Garten'],['🪑','chair','Stuhl']]),
 vk([['⚽','ball','Ball'],['🪆','doll','Puppe'],['🧸','teddy bear','Teddy'],['🍽️','table','Tisch']])],
 sort('Wohnen oder Spielzeug?',['im Haus','Spielzeug'],[['kitchen',0],['doll',1],['window',0],['ball',1],['bedroom',0],['teddy bear',1]],'bed heißt Bett. room heißt Zimmer.','You know the words!'),
 ['bed + room = bedroom','Im Englischen kann man Wörter auch zusammensetzen.'],
 [[0,'Dort wird gekocht. Es beginnt mit k.'],[1,'bed heißt Bett, room heißt Zimmer.']]);
L('Gegensätze und Adjektive',[
 ['Gegensätze: groß und klein: [[big, small]]. Heiß und kalt: [[hot, cold]]. Jung und alt: [[young, old]].',pr([['big','small'],['hot','cold'],['old','young']],{s:'↔'})],
 ['Laut und leise: [[loud, quiet]]. Schnell und langsam: [[fast, slow]]. Lang und kurz: [[long, short]].',pr([['loud','quiet'],['fast','slow'],['long','short']],{s:'↔'})],
 vk([['😊','happy','glücklich'],['😢','sad','traurig'],['😴','tired','müde'],['🚀','fast','schnell']])],
 paare('Finde das Gegenteil.',[['big','small'],['hot','cold'],['loud','quiet'],['old','young'],['fast','slow']],'big heißt groß, hot heißt heiß.','Super!',1),
 ['big ↔ small','happy = glücklich, tired = müde.'],
 [[0,'Du suchst das Wort für klein.'],[4,'Achtung: Es heißt nicht „fast“ wie im Deutschen. Denk an ein Rennauto.']]);
L('Hobbys und Freizeit',[
 vk([['🏊','swim','schwimmen'],['⚽','play football','Fußball spielen'],['💃','dance','tanzen'],['📖','read','lesen'],['🚲','bike','Fahrrad'],['🎵','music','Musik']]),
 ['Ich kann schwimmen: [[I can swim.]] Ich mag Musik: [[I like music.]]',pr([['I can …','Ich kann …'],['I like …','Ich mag …']])],
 ['Magst du etwas nicht? [[I don\'t like it.]] Lass uns spielen: [[Let\'s play!]]',em([['👎',"I don't like it.",ROT],['🤸',"Let's play!",G]])]],
 paare('Was passt zusammen?',[['I can swim.','Ich kann schwimmen.'],['I like music.','Ich mag Musik.'],["Let's play!",'Lass uns spielen!'],["I don't like it.",'Ich mag es nicht.']],"can heißt können, like heißt mögen, don't heißt nicht.",'Good job!',1),
 ['I can … · I like …',"don't macht den Satz zum Gegenteil: I don't like it."],
 [[0,'can heißt können.'],[6,"Du brauchst das kleine Wort don't."]]);
L('In der Stadt',[
 vk([['🛣️','street','Straße'],['🛒','supermarket','Supermarkt'],['🚌','bus','Bus'],['🌳','park','Park']]),
 ['Den Weg zeigen: links abbiegen heißt [[turn left]], rechts abbiegen heißt [[turn right]]. Halt heißt [[Stop!]]',em([['⬅️','turn left',B],['➡️','turn right',G],['🛑','Stop!',ROT]])],
 ['Im Laden fragst du: [[How much is it?]] In England bezahlt man mit Pfund: [[pounds]].',ge('💷',['How much is it?','pounds'])]],
 paare('Was passt zusammen?',[['turn left','⬅️ links abbiegen'],['turn right','➡️ rechts abbiegen'],['street','Straße'],['How much is it?','Was kostet das?']],'left heißt links.','You found the way!',1),
 ['left ← &nbsp; → right','How much is it? heißt: Was kostet das?'],
 [[2,'turn heißt abbiegen. left ist eine Richtung.'],[6,'much heißt viel. „Wie viel ist es?“']]);
L('Auf dem Bauernhof und im Zoo',[
 vk([['🐷','pig','Schwein'],['🦆','duck','Ente'],['🐰','rabbit','Kaninchen'],['🐮','cow','Kuh'],['🐵','monkey','Affe'],['🐘','elephant','Elefant']]),
 ['Eine Maus heißt [[one mouse]], aber zwei Mäuse heißen [[two mice]]. Der Bauernhof heißt [[farm]].',em([['🐭','one mouse',B],['🐭🐭','two mice',G],['🚜','farm',O]])],
 ['Wo ist die Katze? Auf dem Tisch: [[on the table]]. Unter dem Tisch: [[under the table]].',pr([['on','auf'],['under','unter'],['in','in']])]],
 sort('Farm oder Zoo?',['farm 🚜','zoo 🦁'],[['pig',0],['monkey',1],['cow',0],['elephant',1],['duck',0]],'Welche Tiere leben bei uns auf dem Bauernhof?','Well done!'),
 ['one mouse – two mice','on = auf, under = unter.'],
 [[2,'Es hat lange Ohren. Das Wort beginnt mit r.'],[7,'two heißt zwei. mice ist die Mehrzahl von mouse.']]);
L('Feste und Tageslauf',[
 ['Zum Geburtstag sagst du: [[Happy birthday!]] An Weihnachten: [[Merry Christmas!]] Ein Geschenk heißt [[present]].',em([['🎂','Happy birthday!',ROT],['🎄','Merry Christmas!',G],['🎁','present',B]])],
 ['Halloween feiert man am 31. Oktober. Die Kinder rufen: [[Trick or treat!]]',ge('🎃',['Halloween','31. Oktober'])],
 ['Dein Tag: aufstehen, [[get up]]. Frühstück, [[breakfast]]. Schule, [[school]]. Ins Bett gehen, [[go to bed]].',kt([['⏰','get up'],['🥣','breakfast'],['🏫','school'],['🛏️','go to bed']])],
 ['Abends sagst du: [[Good night!]]',ge('🌙',['Good night!'])]],
 folge('Ordne den Tag.',['get up','breakfast','school','go to bed'],[],'Was machst du zuerst am Morgen?','Good night!'),
 ['get up → breakfast → go to bed','present = Geschenk.'],
 [[2,'Das bekommst du zum Geburtstag.'],[4,'Das machst du morgens, wenn der Wecker klingelt.']]);
})();
