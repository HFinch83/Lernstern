// Lektionen Klasse 6: Deutsch und Englisch. L(Thema, Film, Mach mit, Merke, Probe [[Nummer der Frage, Tipp]])
// Im Film ist [[...]] Englisch (für die Vorlese-Stimme).
(function(){
const {O,B,G,ROT,em,pr,sz,kt,ge,vk,zeilen,b}=BILD;
let fach='d6';const L=(t,f,mm,m,p)=>lekAdd(6,fach,t,{f,mm,m,p});
const sort=(a,boxes,items,tipp,gut)=>({w:'sortier',a,boxes,items,tipp,gut}),folge=(a,teile,falsch,tipp,gut,quer)=>({w:'folge',a,teile,falsch,tipp,gut,quer}),
 paare=(a,p,tipp,gut,en)=>({w:'paare',a,paare:p,tipp,gut,en}),markier=(a,satz,goal,tipp,gut)=>({w:'markier',a,satz,goal,tipp,gut}),Z=(a,c,z=26)=>b(zeilen(a,.3,1.6,{y:112-a.length*24,dy:50,z,c}));

L('das oder dass',[
 ['Mach die Ersatzprobe. Passt „dieses“ oder „welches“? Dann schreibst du das mit einem s.',sz([['Das Haus,'],['das',G,'welches'],['dort steht, ist alt.']])],
 ['Passt keines davon? Dann ist es das Bindewort dass mit zwei s.',sz([['Ich hoffe,'],['dass',ROT,'kein Ersatz'],['du kommst.']])],
 ['Dass steht oft nach Verben wie sagen, hoffen, denken und wissen.',em([['💬','sagen, dass',ROT],['🤞','hoffen, dass',ROT],['💭','denken, dass',ROT]])]],
 sort('Welches Wort passt in die Lücke?',['das','dass'],[['Ich glaube, … es regnet.',1],['… Buch ist gut.',0],['Sie weiß, … er kommt.',1],['Das Rad, … dort steht, gehört mir.',0],['… ist toll!',0]],'Setze „dieses“ oder „welches“ ein. Klingt es richtig, dann nur ein s.','Die Ersatzprobe klappt immer.'),
 ['das = dieses, welches','Kein Ersatz möglich? Dann dass mit zwei s.'],
 [[0,'Setze „welches“ ein. Klingt der Satz noch richtig?'],[4,'Setze „welches“ ein. Klingt der Satz noch richtig?']]);

L('Satzglieder',[
 ['Subjekt: Wer oder was? Prädikat: Was wird getan?',sz([['Die Lehrerin',B,'Wer?'],['erklärt',ROT,'tut was?'],['die Aufgabe.']])],
 ['Dativobjekt: Wem? Akkusativobjekt: Wen oder was?',sz([['Tom'],['schenkt'],['seiner Mutter',O,'Wem?'],['Blumen.',G,'Was?']])],
 ['Adverbiale Bestimmungen sagen Zeit, Ort, Grund und Art: Wann, wo, warum, wie?',sz([['Am Abend',B,'Wann?'],['lesen wir'],['im Bett.',G,'Wo?']])],
 ['Den Grund findest du mit Warum: Wegen des Regens bleiben wir hier.',sz([['Wegen des Regens',ROT,'Warum?'],['bleiben wir hier.']])]],
 markier('Tippe das Dativobjekt an.',['Der Trainer','gibt','dem Torwart','am Montag','den Ball.'],[2],'Frage: Wem gibt der Trainer den Ball?','Wem? Dem Torwart.'),
 ['Wer? Wem? Wen? Wann? Wo? Warum?','Stelle immer zuerst die Frage, dann findest du das Satzglied.'],
 [[1,'Frage: Wem schenkt Tom Blumen?'],[4,'Mit welcher Frage findest du es? Wann, wo oder warum?']]);

L('Zeichensetzung',[
 ['Bei Aufzählungen steht ein Komma, aber nicht vor und.',sz([['Äpfel'],[',',ROT],['Birnen'],['und',G,'kein Komma'],['Nüsse']])],
 ['Vor aber steht immer ein Komma.',sz([['Ich wollte gehen'],[',',ROT],['aber',O],['es regnete.']])],
 ['Haupt- und Nebensatz werden durch ein Komma getrennt.',sz([['Als er kam',B,'Nebensatz'],[',',ROT],['waren wir weg.',G,'Hauptsatz']])],
 ['Wörtliche Rede nach dem Begleitsatz: Doppelpunkt und Anführungszeichen.',sz([['Mama ruft'],[':',ROT],['„Essen ist fertig!“',O]])]],
 folge('Baue den Satz mit den richtigen Zeichen.',['Ich rufe dich an',',','wenn ich da bin','.'],[':'],'Zwischen Haupt- und Nebensatz steht ein Zeichen.','Ich rufe dich an, wenn ich da bin.'),
 ['A, B und C<br>…, aber …','Komma zwischen Hauptsatz und Nebensatz.'],
 [[2,'Wo hört der Nebensatz mit „Als“ auf?'],[3,'Welches Wort braucht immer ein Komma davor?']]);

L('Wortarten',[
 ['Präpositionen zeigen Verhältnisse: unter, auf, wegen. Konjunktionen verbinden: und, weil, aber.',pr([['Präposition','unter, auf'],['Konjunktion','weil, und']])],
 ['Adverbien sagen, wann, wo oder wie: gestern, dort, gern. Man kann sie nicht steigern.',pr([['wann?','gestern'],['wo?','dort'],['wie?','gern']])],
 ['Personalpronomen: ich, du, wir. Possessivpronomen zeigen, wem etwas gehört: mein, unser. Zahlwörter heißen Numerale.',pr([['Personal','ich, du, wir'],['Possessiv','mein, unser'],['Numerale','drei, zehn']])],
 ['Nach wegen steht in der Schriftsprache der Genitiv: wegen des Regens. Schnell bleibt ein Adjektiv, auch wenn es beim Verb steht.',sz([['wegen',O],['des Regens',ROT,'Genitiv']],{z:32})]],
 sort('Welche Wortart ist das?',['Präposition','Konjunktion','Adverb','Pronomen'],[['unter',0],['weil',1],['gestern',2],['unser',3],['neben',0],['dort',2],['wir',3]],'Verhältnis, Verbindung, Umstand oder Stellvertreter?','Auch die kleinen Wörter sitzen.'),
 ['unter · weil · gestern · unser','Präposition, Konjunktion, Adverb, Pronomen'],
 [[1,'Es sagt, wann etwas war. Man kann es nicht steigern.'],[2,'Es zeigt, wem etwas gehört.']]);

L('Groß und klein',[
 ['Verben werden zu Nomen, wenn das, beim oder zum davorsteht: das Schwimmen, beim Lesen.',sz([['das',O],['Schwimmen',B,'groß'],['beim',O],['Lesen',B,'groß']],{z:28})],
 ['Adjektive werden groß nach alles, etwas, nichts und viel: etwas Spannendes, alles Gute.',pr([['etwas','Spannendes'],['alles','Gute'],['nichts','Neues']])],
 ['Tageszeiten nach heute, gestern und morgen schreibt man groß: heute Abend. Wochentage mit am auch: am Montag.',pr([['heute','Abend'],['am','Montag']])]],
 sort('Groß oder klein?',['groß','klein'],[['beim LESEN',0],['wir LESEN',1],['etwas NEUES',0],['ein NEUES Buch',1],['heute ABEND',0]],'Steht ein Signalwort davor: das, beim, etwas, alles, heute?','Signalwörter machen es leicht.'),
 ['das, beim, zum, etwas, alles → groß','Achte immer auf das Wort davor.'],
 [[0,'Nach „beim“ wird aus dem Verb ein Nomen.'],[4,'„etwas“ ist ein Signalwort.']]);

L('s, ss oder ß',[
 ['Nach einem kurzen Selbstlaut steht ss: Fluss, bisschen, gewusst.',em([['🌊','Fluss',B],['🤏','bisschen',B]])],
 ['Nach einem langen Selbstlaut und nach au, ei, eu steht ß: Straße, Grüße, heißen.',em([['🛣️','Straße',ROT],['👋','Grüße',ROT],['🔥','heiß',ROT]])],
 ['Klingt das s beim Verlängern weich, schreibst du einfaches s: Gras, die Gräser. Und die Endung -nis hat nur ein s: Ergebnis.',pr([['Gras','die Gräser'],['Ergebnis','-nis']])]],
 sort('ss oder ß? Sprich das Wort laut.',['ss','ß'],[['Flu…',0],['Stra…e',1],['Ka…e',0],['hei…',1],['mü…en',0],['Fü…e',1]],'Kurzer Selbstlaut: ss. Langer Selbstlaut oder ei: ß.','Dein Ohr hilft dir.'),
 ['kurz → ss<br>lang, ei, au, eu → ß','Wird das s beim Verlängern weich, dann einfaches s.'],
 [[1,'Ist das ü lang oder kurz?'],[2,'Ist das i lang oder kurz?']]);

L('Texte und Gedichte',[
 ['Märchen: Es war einmal und Zauberei. Fabel: Tiere und eine Lehre. Sage: ein wahrer Kern, etwa ein echter Ort.',em([['🧙','Märchen',B],['🦊','Fabel: Lehre',O],['🏰','Sage: wahrer Kern',G]])],
 ['Beim Paarreim reimen sich zwei Zeilen direkt nacheinander: a a b b.',b(zeilen(['Haus – a','Maus – a','Tisch – b','Fisch – b'],.3,.9,{y:45,dy:42,c:[B,B,O,O]}))],
 ['Beim Kreuzreim wechseln sie sich ab: a b a b.',b(zeilen(['Haus – a','Tisch – b','Maus – a','Fisch – b'],.3,.9,{y:45,dy:42,c:[B,O,B,O]}))],
 ['Eine Gedichtzeile heißt Vers. Vergleich: stark wie ein Bär. Personifikation: Dinge handeln wie Menschen, zum Beispiel der Wind singt.',pr([['Vergleich','stark wie ein Bär'],['Personifikation','der Wind singt']])]],
 sort('Vergleich oder Personifikation?',['Vergleich','Personifikation'],[['schnell wie der Blitz',0],['Die Sonne lacht.',1],['kalt wie Eis',0],['Der Nebel schleicht.',1],['Die Bäume flüstern.',1]],'Steht „wie“ im Satz? Oder tut ein Ding etwas Menschliches?','Du liest wie ein Dichter.'),
 ['aabb Paarreim<br>abab Kreuzreim','Vergleich hat „wie“. Personifikation: Dinge handeln wie Menschen.'],
 [[4,'Die Reime wechseln sich ab, wie gekreuzte Linien.'],[6,'Was kann der Wind hier, was sonst nur Menschen können?']]);

L('Wortbildung',[
 ['Ein Präfix steht vor dem Stamm: verlaufen. Ein Suffix steht dahinter: Freiheit.',sz([['ver',B,'Präfix'],['laufen'],['   '],['Frei'],['heit',ROT,'Suffix']],{z:32})],
 ['Mit -ung, -heit und -keit entstehen Nomen. Mit -lich, -ig und -isch entstehen Adjektive.',pr([['-ung, -heit, -keit','Nomen'],['-lich, -ig, -isch','Adjektiv']])],
 ['Bei zusammengesetzten Wörtern ist das letzte Wort das Grundwort: Haustür ist eine Tür. Das Gegenteil heißt Antonym: Anfang, Ende.',sz([['Haus',O,'Bestimmungswort'],['tür',B,'Grundwort']],{z:34})]],
 sort('Nomen oder Adjektiv? Achte auf das Suffix.',['Nomen','Adjektiv'],[['Freiheit',0],['mutig',1],['Hoffnung',0],['ehrlich',1],['Sauberkeit',0],['kindisch',1]],'-ung, -heit, -keit: Nomen. -ig, -lich, -isch: Adjektiv.','Das Suffix bestimmt die Wortart.'),
 ['Präfix + Stamm + Suffix','Das Grundwort steht am Ende.'],
 [[4,'Welcher Teil steht am Ende?'],[1,'Such ein Wort mit einem Baustein vor dem Stamm.']]);

L('Zeitformen der Verben',[
 ['Präteritum ist die Form für schriftliche Erzählungen: ich flog, sie las.',pr([['ich fliege','ich flog'],['sie liest','sie las']])],
 ['Perfekt sagt man oft beim Sprechen. Es braucht haben oder sein: wir haben gesungen, ich bin gereist.',sz([['wir'],['haben',O,'haben/sein'],['gesungen',ROT,'Partizip II']],{z:30})],
 ['Bei Verben der Bewegung nimmt man meistens sein: ich bin gereist, ich bin gelaufen.',em([['✈️','bin gereist',O],['🏃','bin gelaufen',O],['🎤','habe gesungen',B]])],
 ['Plusquamperfekt: Es war noch früher vorbei. Nachdem er gegessen hatte, ging er schlafen. Futur eins: ich werde lernen.',kt([['🍽️','gegessen hatte'],['🛏️','ging schlafen'],['🔮','werde lernen']])]],
 sort('Welche Zeitform ist das?',['Präteritum','Perfekt','Plusquam\u00ADperfekt','Futur I'],[['ich flog',0],['ich bin geflogen',1],['ich war geflogen',2],['ich werde fliegen',3],['sie las',0],['sie hat gelesen',1]],'Achte auf das Hilfsverb: habe/bin, hatte/war oder werde.','Alle Zeiten erkannt.'),
 ['hatte → ging → habe → werde','Plusquamperfekt, Präteritum, Perfekt, Futur I'],
 [[2,'Welches Hilfsverb steht im Satz?'],[5,'Es passierte noch vor dem Schlafengehen.']]);

L('Die vier Fälle',[
 ['Jeder Fall hat seine Frage. Nominativ: Wer oder was? Genitiv: Wessen? Dativ: Wem? Akkusativ: Wen oder was?',b(zeilen(['Nominativ: Wer oder was?','Genitiv: Wessen?','Dativ: Wem?','Akkusativ: Wen oder was?'],.3,1.4,{y:42,dy:44,z:22,c:[B,ROT,O,G]}))],
 ['Der Begleiter ändert sich mit: der Hund, des Hundes, dem Hund, den Hund.',b(zeilen(['der Hund','des Hundes','dem Hund','den Hund'],.3,1.1,{y:42,dy:44,c:[B,ROT,O,G]}))],
 ['Bei in, auf und unter fragst du: Wohin? Dann Akkusativ. Wo? Dann Dativ.',pr([['Wohin? in','den Wald'],['Wo? in','dem Wald']])],
 ['Nach mit, bei, von und zu steht immer der Dativ: mit seinem Freund. Auch nach danken: Ich danke dem Lehrer.',sz([['mit',O],['seinem Freund',B,'Dativ']],{z:30})]],
 paare('Welche Frage gehört zu welchem Fall?',[['Nominativ','Wer oder was?'],['Genitiv','Wessen?'],['Dativ','Wem?'],['Akkusativ','Wen oder was?']],'Setze „der Hund“ ein: Wem gebe ich Futter?','Mit den Fragen findest du jeden Fall.'),
 ['Wer? Wessen? Wem? Wen?','Wo? Dativ. Wohin? Akkusativ.'],
 [[2,'Frage: Wessen Fahrrad ist rot?'],[5,'Wo liegt er? Dann steht der Fall mit „Wem?“.']]);

L('Komma und wörtliche Rede',[
 ['Steht der Begleitsatz hinten, kommt nach den Anführungszeichen ein Komma. Das Fragezeichen bleibt stehen.',sz([['„Kommst du'],['?',O],['“'],[',',ROT],['fragt Ina.',B]],{z:28})],
 ['Vor dass, weil, wenn und ob steht ein Komma.',sz([['Ich weiß'],[',',ROT],['dass',O],['du recht hast.']])],
 ['Ein eingeschobener Nebensatz hat zwei Kommas.',sz([['Der Hund'],[',',ROT],['der dort bellt',B,'Nebensatz'],[',',ROT],['gehört uns.']])],
 ['Im Nebensatz steht das gebeugte Verb am Ende: weil er krank ist. Zwei Hauptsätze zusammen heißen Satzreihe.',sz([['weil'],['er krank'],['ist',ROT,'Verb am Ende']],{z:32})]],
 sort('Hauptsatz oder Nebensatz?',['Hauptsatz','Nebensatz'],[['weil es regnet',1],['Ich bleibe hier',0],['wenn du kommst',1],['Wir spielen drinnen',0],['dass er lacht',1]],'Steht das Verb am Ende? Dann ist es ein Nebensatz.','Das Verb verrät es.'),
 ['Nebensatz: Verb am Ende','Zwischen Haupt- und Nebensatz steht immer ein Komma.'],
 [[5,'Schau dir „weil er krank ist“ an. Wo steht „ist“?'],[1,'Fragezeichen bleibt, danach folgt noch ein Zeichen vor dem Begleitsatz.']]);

L('Sachtexte, Sprache und Medien',[
 ['Ein Bericht ist sachlich und beantwortet die W-Fragen: Wer, was, wann, wo, wie, warum?',b(zeilen(['Wer? Was?','Wann? Wo?','Wie? Warum?'],.4,1.2,{y:60,dy:50,z:30,c:[B,G,O]}))],
 ['Sachlich heißt: genau und ohne Gefühle. Ich krieg das nicht hin ist Umgangssprache.',pr([['sachlich','um 8 Uhr'],['Umgangssprache','ich krieg das nicht']])],
 ['An die Schulleitung schreibst du: Sehr geehrte Frau Maier. An Freunde: Hallo Tim.',em([['🏫','Sehr geehrte …',B],['🧑','Hallo …',O]])],
 ['Eine Tabelle hat Zeilen und Spalten. Bei Referaten nennst du die Quelle. Im Hörspiel hörst du Stimmen, Geräusche und Musik.',em([['📊','Zeilen, Spalten',B],['🔗','Quelle',G],['🎧','Hörspiel',O]])]],
 sort('Passt der Satz in einen Bericht?',['sachlich','nicht sachlich'],[['Der Unfall geschah um 8 Uhr.',0],['Das war voll krass!',1],['Zwei Autos stießen zusammen.',0],['Zum Glück, puh!',1],['Die Polizei kam um 8:15 Uhr.',0]],'Würde das so in der Zeitung stehen?','Berichte sind genau und ohne Gefühle.'),
 ['Wer? Was? Wann? Wo? Wie? Warum?','Ein Ich-Erzähler ist selbst dabei.'],
 [[1,'Welcher Satz nennt nur eine Tatsache?'],[6,'„Ich“ heißt: Diese Person erlebt die Geschichte mit.']]);

L('Satzbau und Satzarten',[
 ['Im Aussagesatz steht das gebeugte Verb an zweiter Stelle. An erster Stelle darf auch heute stehen.',sz([['Heute',B,'1'],['spielt',ROT,'2'],['Ida Fußball.']],{z:30})],
 ['Bei Ja-Nein-Fragen steht das Verb ganz vorne.',sz([['Kommst',ROT,'1'],['du morgen?']],{z:32})],
 ['Das Prädikat kann aus zwei Teilen bestehen: Ich habe gestern Kuchen gegessen.',sz([['Ich'],['habe',ROT],['gestern Kuchen'],['gegessen.',ROT,'Prädikat']])],
 ['Ein Attribut beschreibt ein Nomen genauer: der kleine Hund, das Haus am See.',sz([['der'],['kleine',O,'Attribut'],['Hund'],['das Haus'],['am See',O,'Attribut']],{z:26})]],
 markier('Tippe alle Teile des Prädikats an.',['Wir','haben','gestern','ein Tor','geschossen.'],[1,4],'Das Prädikat hat hier zwei Teile. Einer steht am Ende.','haben … geschossen gehört zusammen.'),
 ['Aussage: Verb an Stelle 2<br>Frage: Verb an Stelle 1','Nebensatz: Verb am Ende.'],
 [[0,'Zähle Satzglieder: „Heute“ ist das erste.'],[3,'Welcher Teil beschreibt das Haus genauer?']]);

L('Wortbedeutung und Bildersprache',[
 ['Redewendungen meinen etwas anderes. Jemandem einen Bären aufbinden heißt: ihn anschwindeln.',pr([['Bären aufbinden','anschwindeln'],['Faden verlieren','nicht weiterwissen']])],
 ['Eine Metapher ist ein Bild ohne wie: Das Kamel ist ein Wüstenschiff.',ge('🐪',['Wüstenschiff','= Metapher'])],
 ['Synonyme bedeuten fast das Gleiche: beginnen, anfangen. Ein Oberbegriff fasst zusammen: Musikinstrument.',pr([['beginnen','anfangen'],['Geige, Flöte','Musikinstrument']])],
 ['Manche Wörter haben zwei Bedeutungen: die Bank zum Sitzen und die Bank für Geld. Modalverben sind: können, dürfen, müssen, sollen, wollen, mögen.',em([['🪑','Bank',B],['🏦','Bank',G]])]],
 paare('Was bedeutet die Redewendung?',[['Schwein haben','Glück haben'],['den Faden verlieren','nicht weiterwissen'],['ins Wasser fallen','nicht stattfinden'],['einen Bären aufbinden','anschwindeln']],'Nimm die Wörter nicht wörtlich.','Du verstehst Bildersprache.'),
 ['Synonym: gleich · Metapher: Bild','Vergleich hat „wie“, die Metapher nicht.'],
 [[2,'Es ist ein Bild, aber ohne das Wort „wie“.'],[6,'Es sagt, ob man etwas kann, soll oder darf.']]);

fach='e6';
const e=x=>`[[${x}]]`;
L('Zeitformen',[
 [`Simple past: Es ist vorbei. Signalwort: ${e('yesterday')}. ${e('I saw my friend yesterday.')}`,sz([['I'],['saw',ROT,'simple past'],['my friend'],['yesterday.',O,'Signal']])],
 [`Present progressive: Es passiert gerade. ${e('We are playing football right now.')}`,sz([['We'],['are playing',G,'be + -ing'],['right now.',O,'Signal']])],
 [`Bei he, she und it fragst du mit does: ${e('Does he like pizza?')}`,sz([['Does',B],['he'],['like',B,'ohne s'],['pizza?']],{z:32})],
 [`Ein Plan für die Zukunft: ${e("I am going to visit my uncle.")}`,sz([['I'],['am going to',O,'Plan'],['visit my uncle.']])]],
 sort('Wann passiert es?',['past','now','future'],[['I saw him.',0],["We're playing.",1],["I'm going to win.",2],['She was here.',0],['He is eating.',1]],'-ing mit am/is/are: jetzt. going to: Zukunft.','Well done!'),
 ['yesterday → saw<br>right now → am/is/are + -ing','he, she, it: does. Plan: going to.'],
 [[0,'yesterday: Du brauchst die Vergangenheit.'],[1,'right now: Es passiert gerade. Du brauchst -ing.']]);
L('Wortschatz',[
 vk([['📚','library','Bücherei'],['🛍️','bookshop','Buchladen'],['🥣','breakfast','Frühstück'],['🥪','lunch','Mittagessen'],['🍲','dinner','Abendessen'],['💎','expensive','teuer']]),
 [`Achtung, falsche Freunde! ${e('become')} heißt werden, nicht bekommen. Bekommen heißt ${e('get')}.`,pr([['become','werden'],['get','bekommen']])],
 [`${e('borrow')}: Du leihst dir etwas aus. ${e('lend')}: Du verleihst etwas an andere.`,pr([['borrow','ich bekomme es'],['lend','ich gebe es']])]],
 paare('Finde die Paare.',[['library','Bücherei'],['borrow','sich ausleihen'],['lend','verleihen'],['become','werden'],['cheap','billig']],'Einige Wörter klingen deutsch, bedeuten aber etwas anderes.','No false friends!',1),
 ['become ≠ bekommen','library = Bücherei, bookshop = Buchladen.'],
 [[2,'Du bekommst es, oder du gibst es weg? Beides ist möglich, nur eines stimmt.'],[4,'Achtung, falscher Freund!']]);
L('If-Sätze und Relativsätze',[
 [`Im if-Satz steht das simple present, im anderen Teil will. ${e('If it rains, we will stay at home.')}`,sz([['If it'],['rains,',B,'simple present'],['we'],['will stay',ROT,'will'],['at home.']])],
 [`Für Menschen nimmst du who: ${e('The man who lives there is a doctor.')}`,sz([['The man'],['who',G,'Mensch'],['lives there is a doctor.']])],
 [`Für Dinge nimmst du which: ${e('The book which I read was great.')} Whose heißt dessen oder deren.`,pr([['who','Menschen'],['which','Dinge'],['whose','dessen, deren']])]],
 sort('who oder which?',['who','which'],[['the girl …',0],['the car …',1],['the teacher …',0],['the film …',1],['my friend …',0]],'Mensch oder Ding?','People: who. Things: which.'),
 ['if + present, will …','who: Menschen. which: Dinge. whose: wessen.'],
 [[0,'Im zweiten Teil steht die Zukunft.'],[4,'Es geht um „ihr“ Fahrrad: deren.']]);
L('Unregelmäßige Verben',[
 [`Unregelmäßige Verben haben eigene Formen. Lerne immer drei: ${e('write, wrote, written.')}`,b(zeilen(['write – wrote – written','take – took – taken'],.4,1.8,{y:80,dy:60,z:27,c:[B,G]}))],
 [`Viele klingen ähnlich: ${e('think, thought, thought.')} ${e('bring, brought, brought.')}`,b(zeilen(['think – thought – thought','bring – brought – brought'],.4,1.8,{y:80,dy:60,z:24,c:[O,ROT]}))],
 [`Noch zwei: ${e('eat, ate, eaten.')} ${e('drive, drove, driven.')}`,b(zeilen(['eat – ate – eaten','drive – drove – driven'],.4,1.8,{y:80,dy:60,z:27,c:[B,G]}))]],
 paare('Wie heißt das simple past?',[['write','wrote'],['take','took'],['think','thought'],['bring','brought'],['eat','ate']],'Sprich die Formen als Reihe: go, went, gone.','Great memory!',1),
 ['go – went – gone','Past tense ist die zweite Form, past participle die dritte.'],
 [[3,'Das Wort endet auf -ought.'],[2,'Du brauchst die dritte Form. Sie endet auf -en.']]);
L('Simple past oder present perfect',[
 [`Simple past: ein fester Zeitpunkt. Signale: ${e('yesterday, last summer, two weeks ago.')}`,sz([['I'],['went',ROT,'simple past'],['to Paris'],['last summer.',O,'Zeitpunkt']])],
 [`Present perfect: wichtig ist das Ergebnis, nicht wann. Es besteht aus have oder has und der dritten Form. ${e('She has already finished.')}`,sz([['She'],['has',B],['already',O,'Signal'],['finished.',B]])],
 [`Signale dafür sind: ${e('already, never, ever, yet, since, for.')}`,b(zeilen(['already · never · ever','since · for · yet'],.4,1.5,{y:85,dy:55,z:28,c:[O,O]}))],
 [`Since nennt den Anfang: ${e('since Monday.')} For nennt die Dauer: ${e('for two hours.')}`,pr([['since','Monday, 2020'],['for','two hours']])]],
 sort('Welche Zeit gehört zum Signalwort?',['simple past','present perfect'],[['yesterday',0],['already',1],['last week',0],['never',1],['in 2015',0],['since May',1]],'Ist es ein fester Zeitpunkt in der Vergangenheit?','Signalwörter helfen immer.'),
 ['ago, last, yesterday → simple past<br>already, never, since → have/has','since + Anfang, for + Dauer'],
 [[5,'„ago“ nennt einen festen Zeitpunkt.'],[8,'„two hours“ ist eine Dauer, kein Anfang.']]);
L('Fragen und Kurzantworten',[
 [`In der Kurzantwort wiederholst du das erste Verb der Frage. ${e('Do you like tea? Yes, I do.')}`,sz([['Do',ROT],['you like tea?'],['Yes, I'],['do.',ROT]],{z:24})],
 [`Bei nein hängst du not an: ${e("Did they win? No, they didn't.")}`,pr([['Is she …?',"No, she isn't."],['Did they …?',"No, they didn't."],['Can you …?','Yes, I can.']])],
 [`Fragewörter: ${e('Who')} heißt wer, ${e('where')} heißt wo, ${e('when')} heißt wann, ${e('how much')} heißt wie viel.`,pr([['who','wer, wem'],['where','wo'],['when','wann'],['how much','wie viel']])]],
 paare('Welche Kurzantwort passt?',[['Do you …?','Yes, I do.'],['Is he …?','Yes, he is.'],['Can you …?','Yes, I can.'],['Did they …?','Yes, they did.']],'Wiederhole das erste Wort der Frage.','Yes, you can!',1),
 ['Do you …? – Yes, I do.','who = wer, where = wo. Nicht verwechseln!'],
 [[3,'Die Frage beginnt mit Did. Die Antwort ist verneint.'],[4,'Du fragst nach einem Zeitpunkt.']]);
L('Adjektiv oder Adverb',[
 [`Ein Adjektiv beschreibt ein Nomen: ${e('He is a careful driver.')}`,sz([['a'],['careful',G,'Adjektiv'],['driver',B,'Nomen']],{z:32})],
 [`Ein Adverb beschreibt ein Verb. Es bekommt ly: ${e('He drives carefully.')}`,sz([['He'],['drives',ROT,'Verb'],['carefully.',O,'Adverb']],{z:32})],
 [`Aus y wird ily: ${e('happy, happily.')} Ausnahmen: ${e('good, well.')} ${e('fast, fast.')}`,pr([['happy','happily'],['good','well'],['fast','fast']])]],
 sort('Adjektiv oder Adverb?',['adjective','adverb'],[['a slow car',0],['She sings beautifully.',1],['a happy child',0],['He runs fast.',1],['They work well.',1]],'Wird ein Nomen beschrieben oder ein Verb?','You did well!'),
 ['slow driver · drives slowly','good → well, fast bleibt fast.'],
 [[1,'Das Wort beschreibt „driver“, ein Nomen.'],[3,'Die Form von good ist eine Ausnahme.']]);
L('some, any, much, many',[
 [`Some steht in bejahten Sätzen und höflichen Bitten. ${e('I have got some friends.')} ${e('Can I have some milk, please?')}`,sz([['I have got'],['some',G,'bejaht'],['friends.']],{z:29})],
 [`Any steht in Fragen und Verneinungen. ${e('Are there any eggs?')} ${e("We didn't buy any bread.")}`,sz([['Are there'],['any',ROT,'Frage'],['eggs?']],{z:29})],
 [`Many für Dinge, die man zählen kann: ${e('many brothers.')} Much für Dinge, die man nicht zählen kann: ${e('much time.')}`,pr([['many','brothers, books'],['much','time, water']])]],
 sort('much oder many?',['much','many'],[['… water',0],['… books',1],['… time',0],['… friends',1],['… money',0]],'Kann man es zählen: one, two, three?','Count on you!'),
 ['some + · any ? −','many: zählbar. much: nicht zählbar.'],
 [[2,'Brüder kann man zählen.'],[5,"didn't: Der Satz ist verneint."]]);
L('Pronomen',[
 [`Subjekt: ${e('I, you, he, she, it, we, they.')} Objekt: ${e('me, you, him, her, it, us, them.')}`,pr([['I','me'],['he','him'],['she','her'],['they','them']])],
 [`Vor einem Nomen: ${e('my, your, our bag.')} Ohne Nomen: ${e('mine, yours, ours.')}`,pr([['my book','mine'],['your bag','yours'],['our team','ours']])],
 [`Selbst heißt self, bei mehreren selves. ${e('The boys hurt themselves.')}`,pr([['he','himself'],['she','herself'],['they','themselves']])]],
 paare('Finde das passende Pronomen.',[['I','me'],['he','him'],['she','her'],['we','us'],['they','them']],'Setze ein: I like …','Perfect for you!',1),
 ['my book → mine','he – him – himself'],
 [[1,'Tom ist ein Junge und hier das Objekt.'],[3,'Danach kommt kein Nomen mehr.']]);
L('Stadt und Reisen',[
 vk([['🚉','train station','Bahnhof'],['🎫','ticket','Fahrkarte'],['🏥','hospital','Krankenhaus'],['✚','crossroads','Kreuzung'],['🗽','sights','Sehenswürdigkeiten'],['↔️','opposite','gegenüber']]),
 [`So fragst du nach dem Weg: ${e('Excuse me, how do I get to the museum?')}`,ge('🗺️',['Excuse me, …','how do I get to …?'])],
 [`Die Antwort: ${e('Turn left.')} ${e('Turn right.')} ${e('Go straight on.')}`,em([['⬅️','Turn left.',B],['➡️','Turn right.',G],['⬆️','Go straight on.',O]])]],
 paare('Finde die Paare.',[['train station','Bahnhof'],['hospital','Krankenhaus'],['crossroads','Kreuzung'],['sights','Sehenswürdigkeiten'],['opposite','gegenüber']],'road heißt Straße, train heißt Zug.','Have a nice trip!',1),
 ['How do I get to …?','left = links, right = rechts, straight on = geradeaus'],
 [[1,'Hier kreuzen sich Straßen: road.'],[5,'Es steht auf der anderen Straßenseite.']]);
L('Simple present oder present progressive',[
 [`Simple present: Es passiert immer wieder. ${e('She usually goes to school by bus.')} Bei he, she, it kommt ein s dazu.`,sz([['She'],['usually',O,'Signal'],['goes',B,'+ s'],['to school.']])],
 [`Es gilt auch für Tatsachen: ${e('Water boils at 100 degrees.')}`,ge('♨️',['Water boils','at 100 °C.'])],
 [`Present progressive: Es passiert gerade jetzt. ${e('Be quiet! The baby is sleeping.')}`,sz([['The baby'],['is sleeping.',G,'am/is/are + -ing']],{z:28})],
 [`Verneinung: ${e("I don't, he doesn't.")} Nach doesn't kommt kein s mehr.`,pr([['I, you, we, they',"don't"],['he, she, it',"doesn't"]])]],
 sort('Welche Zeit gehört zum Signalwort?',['simple present','progressive'],[['usually',0],['now',1],['every day',0],['Look!',1],['at the moment',1],['on Mondays',0]],'Immer wieder oder gerade jetzt?','You are doing great!'),
 ['usually → goes<br>now → is going','he, she, it: das s muss mit!'],
 [[1,'Be quiet! Es passiert gerade.'],[5,'Tom ist „he“. Welche Verneinung passt?']]);
L('Adjektive steigern',[
 [`Kurze Adjektive: ${e('big, bigger, the biggest.')}`,b(zeilen(['big','bigger','the biggest'],.3,1.1,{y:60,dy:52,z:32,c:[B,G,ROT]}))],
 [`Lange Adjektive: ${e('interesting, more interesting, the most interesting.')}`,b(zeilen(['interesting','more interesting','the most interesting'],.3,1.3,{y:60,dy:52,z:28,c:[B,G,ROT]}))],
 [`Ausnahmen: ${e('good, better, best.')} ${e('bad, worse, worst.')} Aus y wird i: ${e('happy, happier.')}`,b(zeilen(['good – better – best','bad – worse – worst','happy – happier'],.3,1.5,{y:55,dy:52,z:26,c:[G,ROT,O]}))],
 [`Vergleichen: größer als heißt ${e('bigger than')}. So groß wie heißt ${e('as big as')}.`,pr([['bigger than','größer als'],['as big as','so groß wie']])]],
 sort('Wie wird das Adjektiv gesteigert?',['-er / -est','more / most'],[['big',0],['interesting',1],['tall',0],['expensive',1],['happy',0],['beautiful',1]],'Kurz oder lang? Zähle die Silben.','The best!'),
 ['big – bigger – biggest<br>more … – most …','than = als, as … as = so … wie'],
 [[1,'Es ist ein langes Adjektiv. Nimm „more“.'],[4,'Das Adjektiv ist lang, und davor steht „the“. Du brauchst die höchste Stufe.']]);
L('Mehrzahl, Genitiv und Artikel',[
 [`Die Mehrzahl hat meistens ein s. Nach x, s, sh und ch kommt es: ${e('boxes.')} Aus y wird ies: ${e('babies.')}`,pr([['box','boxes'],['baby','babies']])],
 [`Besondere Formen: ${e('one child, two children.')} ${e('one woman, two women.')} ${e('one man, two men.')}`,pr([['child','children'],['woman','women'],['man','men']])],
 [`Wem gehört es? Eine Person: ${e("Lisa's bike")}. Mehrere Personen: ${e("my sisters' room")}. Der Strich steht dann nach dem s.`,pr([["eine: Lisa's",'bike'],["zwei: my sisters'",'room']])],
 [`An steht vor einem gesprochenen Selbstlaut: ${e('an orange.')} Sonst steht a. Auch Berufe haben a: ${e('She is a teacher.')}`,em([['🍊','an orange',O],['🍌','a banana',B],['👩‍🏫','a teacher',G]])]],
 paare('Finde die Mehrzahl.',[['child','children'],['woman','women'],['baby','babies'],['box','boxes'],['mouse','mice']],'Einige Wörter ändern sich ganz.','Two thumbs up!',1),
 ['an apple · a banana',"Eine Person: 's. Mehrere: s'."],
 [[2,'Aus y wird ie, dann s.'],[6,'orange beginnt mit einem Selbstlaut.']]);
L('Satzstellung und Zukunft',[
 [`Im Englischen gilt: Subjekt, Verb, Objekt. Dann Ort vor Zeit. ${e('We play football in the park on Sundays.')}`,sz([['We',B,'S'],['play',ROT,'V'],['football',G,'O'],['in the park',O,'Ort'],['on Sundays.',O,'Zeit']])],
 [`Always, often und never stehen vor dem Verb, aber nach am, is, are. ${e('I always do my homework.')} ${e('She is never late.')}`,Z(['I always do my homework.','She is never late.'],[B,G],25)],
 [`Always heißt immer, often heißt oft, sometimes heißt manchmal, never heißt nie.`,pr([['always','immer'],['often','oft'],['sometimes','manchmal'],['never','nie']])],
 [`Zukunft: Siehst du es kommen? ${e('It is going to rain.')} Vermutest du es nur? ${e('Maybe we will win.')}`,pr([['going to','man sieht es'],['will','vielleicht']])]],
 folge('Baue den Satz.',['We','play','football','in the park','on Sundays.'],[],'Wer? Tut was? Was? Wo? Wann?','Ort vor Zeit!'),
 ['S – V – O – Ort – Zeit','always, often, never: vor dem Verb, nach be.'],
 [[2,'Ort kommt vor Zeit.'],[4,'Man sieht die Wolken schon.']]);
L('Großbritannien',[
 [`Zu Großbritannien gehören ${e('England, Scotland and Wales.')} Die Hauptstadt von England ist ${e('London')}.`,em([['🏴󠁧󠁢󠁥󠁮󠁧󠁿','England',ROT],['🏴󠁧󠁢󠁳󠁣󠁴󠁿','Scotland',B],['🏴󠁧󠁢󠁷󠁬󠁳󠁿','Wales',G]])],
 [`Durch London fließt die Themse, ${e('the Thames')}. Die große Glocke am Parlament heißt ${e('Big Ben')}.`,em([['🌊','the Thames',B],['🕰️','Big Ben',O]])],
 [`Man bezahlt mit Pfund und Pence, ${e('pounds and pence')}. Und man fährt auf der linken Straßenseite, ${e('on the left')}.`,em([['💷','pounds, pence',G],['🚗','on the left',ROT]])],
 [`Viele Kinder tragen eine Schuluniform, ${e('a school uniform')}. Der höchste Berg ist ${e('Ben Nevis')} in Schottland.`,em([['👔','school uniform',B],['⛰️','Ben Nevis',G]])]],
 paare('Was gehört zusammen?',[['London','capital of England'],['Thames','river'],['Big Ben','bell'],['Ben Nevis','mountain'],['pounds','money']],'capital = Hauptstadt, bell = Glocke.','Welcome to Britain!',1),
 ['England · Scotland · Wales','Big Ben ist eine Glocke, Ben Nevis ein Berg.'],
 [[1,'Dort liegt auch der Berg Ben Nevis.'],[5,'Es ist anders als bei uns.']]);
L('Alltag, Familie und Einkaufen',[
 vk([['👩','aunt','Tante'],['👨','uncle','Onkel'],['🍳','kitchen','Küche'],['📅','timetable','Stundenplan'],['📝','homework','Hausaufgaben'],['☁️','cloudy','bewölkt']]),
 [`Im Laden hörst du: ${e('Can I help you?')} Du antwortest höflich: ${e("I'd like a T-shirt, please.")}`,ge('🛍️',['Can I help you?',"I'd like …, please."])],
 [`Der Bruder deiner Mutter ist dein Onkel: ${e('uncle')}. Die Schwester ist deine Tante: ${e('aunt')}.`,pr([["mother's brother",'uncle'],["mother's sister",'aunt']])]],
 paare('Finde die Paare.',[['aunt','Tante'],['uncle','Onkel'],['timetable','Stundenplan'],['homework','Hausaufgaben'],['cloudy','bewölkt']],'cloud heißt Wolke. time heißt Zeit.','Well done!',1),
 ["I'd like …, please.",'So bestellst und kaufst du höflich.'],
 [[1,'Es ist ein Mann.'],[4,'time heißt Zeit, table heißt hier Tabelle.']]);
})();
