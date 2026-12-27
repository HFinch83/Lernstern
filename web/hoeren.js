// Englisch hören: Die Stimme des Geräts liest ein Wort oder einen Satz auf Englisch vor, das Kind tippt die richtige Antwort an.
// Format wie in topics.js, dazu am Ende der gesprochene Text: [Frage, richtig, falsch1, falsch2, Erklärung, Gesprochen]
(function(){
const BILD='Was hörst du? Tippe auf das Bild.',ZAHL='Welche Zahl hörst du?',UHR='Wie spät ist es?',TUN='Was sollst du tun?',
 WORT='Which word do you hear?',PASST='Which answer fits?';
const H3={
'🎧 Hören: Wörter':[
[BILD,"🐶","🦆","🐸","dog = Hund, duck = Ente, frog = Frosch.","dog"],
[BILD,"🐭","🏠","👄","mouse = Maus, house = Haus, mouth = Mund.","mouse"],
[BILD,"🐑","🚢","🐟","sheep = Schaf, ship = Schiff, fish = Fisch.","sheep"],
[BILD,"🐝","🐻","🐦","bee = Biene, bear = Bär, bird = Vogel.","bee"],
[BILD,"🌳","3️⃣","🚆","tree = Baum, three = drei, train = Zug.","tree"],
[BILD,"🚗","🐱","🐮","car = Auto, cat = Katze, cow = Kuh.","car"],
[BILD,"🍰","🧀","🐔","cake = Kuchen, cheese = Käse, chicken = Huhn.","cake"],
[BILD,"👟","👕","🎩","shoe = Schuh, shirt = Hemd, hat = Hut.","shoe"],
[BILD,"🥚","👁️","🍎","egg = Ei, eye = Auge, apple = Apfel.","egg"],
[BILD,"⚽","🔔","📖","ball = Ball, bell = Glocke, book = Buch.","ball"],
[BILD,"🌧️","🌈","☀️","rain = Regen, rainbow = Regenbogen, sun = Sonne.","rain"],
[BILD,"🐍","🐌","❄️","snake = Schlange, snail = Schnecke, snow = Schnee.","snake"],
[BILD,"🥄","🌙","⭐","spoon = Löffel, moon = Mond, star = Stern.","spoon"],
[BILD,"✋","❤️","👃","hand = Hand, heart = Herz, nose = Nase.","hand"]],
'🎧 Hören: Zahlen und Uhrzeit':[
[ZAHL,"13","30","3","thirteen = 13, thirty = 30, three = 3.","thirteen"],
[ZAHL,"30","13","33","thirty = 30, thirteen = 13.","thirty"],
[ZAHL,"14","40","4","fourteen = 14, forty = 40, four = 4.","fourteen"],
[ZAHL,"50","15","5","fifty = 50, fifteen = 15, five = 5.","fifty"],
[ZAHL,"16","60","6","sixteen = 16, sixty = 60, six = 6.","sixteen"],
[ZAHL,"70","17","7","seventy = 70, seventeen = 17, seven = 7.","seventy"],
[ZAHL,"11","7","12","eleven = 11, seven = 7, twelve = 12.","eleven"],
[ZAHL,"12","20","2","twelve = 12, twenty = 20, two = 2.","twelve"],
[ZAHL,"21","12","22","twenty-one = 21. Im Englischen kommt der Zehner zuerst.","twenty-one"],
[ZAHL,"46","64","40","forty-six = 46. Im Englischen kommt der Zehner zuerst.","forty-six"],
[UHR,"4 Uhr","5 Uhr","14 Uhr","four o'clock = 4 Uhr.","It's four o'clock."],
[UHR,"9 Uhr","5 Uhr","10 Uhr","nine o'clock = 9 Uhr.","It's nine o'clock."],
[UHR,"halb sieben","halb sechs","6 Uhr","half past six = eine halbe Stunde nach sechs, also halb sieben.","It's half past six."]],
'🎧 Hören: Sätze':[
["Wo ist die Katze?","unter dem Tisch","auf dem Tisch","neben dem Tisch","under = unter, on = auf, next to = neben.","The cat is under the table."],
["Wie viele Brüder hat das Kind?","2","1","3","two brothers = zwei Brüder, one sister = eine Schwester.","I have got two brothers and one sister."],
["Welche Farbe mag das Kind am liebsten?","Grün","Grau","Gelb","green = grün, grey = grau, yellow = gelb.","My favourite colour is green."],
["Was mag das Kind?","Hähnchen","Fisch","Käse","I like = ich mag, I don't like = ich mag nicht.","I don't like fish, but I like chicken."],
["Wie ist das Wetter?","kalt mit Schnee","kalt mit Regen","warm und sonnig","It's snowing = es schneit.","It's cold and it's snowing."],
["Wann hat das Kind Geburtstag?","im März","im Mai","im August","March = März, May = Mai.","My birthday is in March."],
["Wie kommt das Kind zur Schule?","mit dem Bus","zu Fuß","mit dem Fahrrad","by bus = mit dem Bus.","I go to school by bus."],
["Wie alt ist Lucy?","7","10","11","Lucy ist sieben, ihr Bruder ist zehn.","Lucy is seven years old. Her brother is ten."],
["Wann spielen sie Fußball?","am Samstag","am Sonntag","am Donnerstag","Saturday = Samstag, Sunday = Sonntag, Thursday = Donnerstag.","On Saturday we play football in the park."],
["Wie viele Äpfel sind im Korb?","3","5","8","three apples = drei Äpfel, five bananas = fünf Bananen.","There are three apples and five bananas in the basket."]],
'🎧 Hören: Was sollst du tun?':[
[TUN,"das Buch aufmachen","das Buch zumachen","ein Buch holen","open = öffnen, close = schließen.","Open your book, please."],
[TUN,"die Tür zumachen","die Tür aufmachen","das Fenster zumachen","door = Tür, window = Fenster.","Close the door, please."],
[TUN,"aufstehen","hinsetzen","hinlegen","stand up = aufstehen, sit down = hinsetzen.","Stand up, please."],
[TUN,"Hände waschen","Haare waschen","in die Hände klatschen","wash = waschen, hands = Hände, hair = Haare.","Wash your hands, please."],
[TUN,"die Nase berühren","den Mund berühren","die Zehen berühren","nose = Nase, mouth = Mund, toes = Zehen.","Touch your nose."],
[TUN,"ein Haus malen","eine Maus malen","ein Pferd malen","house = Haus, mouse = Maus, horse = Pferd.","Draw a house, please."],
[TUN,"die Jacke anziehen","die Jacke ausziehen","die Schuhe anziehen","put on = anziehen, take off = ausziehen.","Put on your jacket."],
[TUN,"nach links gehen","nach rechts gehen","geradeaus gehen","left = links, right = rechts.","Go left, please."],
[TUN,"leise sein","schnell sein","laut sein","quiet = leise, quick = schnell, loud = laut.","Be quiet, please."],
[TUN,"dreimal springen","dreimal klatschen","zweimal springen","jump = springen, clap = klatschen.","Jump three times."]]};
const H6={
'🎧 Hören: Ähnliche Wörter':[
[WORT,"sheep","ship","shape","sheep = Schaf (langes i), ship = Schiff, shape = Form.","sheep"],
[WORT,"three","tree","free","three = drei, tree = Baum, free = frei.","three"],
[WORT,"thing","think","sing","thing = Ding, think = denken, sing = singen.","thing"],
[WORT,"leave","live","life","leave = verlassen, live = leben, life = das Leben.","leave"],
[WORT,"work","walk","woke","work = arbeiten, walk = gehen, woke = wachte auf.","work"],
[WORT,"bad","bed","bird","bad = schlecht, bed = Bett, bird = Vogel.","bad"],
[WORT,"pan","pen","pin","pan = Pfanne, pen = Stift, pin = Stecknadel.","pan"],
[WORT,"went","want","won't","went = ging, want = wollen, won't = wird nicht.","went"],
[WORT,"quiet","quite","quick","quiet = leise (zwei Silben), quite = ziemlich, quick = schnell.","quiet"],
[WORT,"vet","wet","west","vet = Tierarzt, wet = nass, west = Westen.","vet"],
[WORT,"cheap","chip","jeep","cheap = billig, chip = Pommes-Stück, jeep = Geländewagen.","cheap"],
[WORT,"beach","peach","bench","beach = Strand, peach = Pfirsich, bench = Bank zum Sitzen.","beach"]],
'🎧 Hören: Zahlen, Preise, Zeiten':[
["What time is it?","8.15","7.45","8.45","a quarter past eight = Viertel nach acht.","It's a quarter past eight."],
["What time is it?","4.50","5.10","10.05","ten to five = zehn vor fünf.","It's ten to five."],
["When does the train leave?","6.40","7.20","7.40","twenty to seven = zwanzig vor sieben.","The train leaves at twenty to seven."],
["How much is the ticket?","£15.50","£50.15","£50.50","fifteen = 15, fifty = 50.","The ticket is fifteen pounds and fifty pence."],
["When was the school built?","1984","1948","1994","Jahreszahlen spricht man in zwei Teilen: nineteen | eighty-four.","The school was built in nineteen eighty-four."],
["When is the birthday?","3 May","13 May","30 May","the third = der dritte, the thirteenth = der dreizehnte.","My birthday is on the third of May."],
["Which platform is it?","13","30","3","thirteen = 13, thirty = 30. platform = Bahnsteig.","Your train leaves from platform thirteen."],
["How many pupils are there?","670","617","760","six hundred and seventy = 670.","There are six hundred and seventy pupils at our school."],
["Which number do you hear?","1,205","1,250","1,025","one thousand two hundred and five = 1205. Englische Tausender trennt ein Komma.","one thousand two hundred and five"],
["What is the code?","4492","4292","4429","double four = zweimal die Vier.","The code is double four, nine, two."],
["How do you spell the name?","Reed","Read","Reid","Er buchstabiert: R, E, E, D.","My name is Reed. R, E, E, D."]],
'🎧 Hören: Die passende Antwort':[
[PASST,"It's sunny.","I like summer.","Yes, I do.","What's the weather like? = Wie ist das Wetter?","What's the weather like today?"],
[PASST,"By bus.","At eight o'clock.","In Stuttgart.","how = wie, when = wann, where = wo.","How do you get to school?"],
[PASST,"It's Emma's.","It's Emma.","It's blue.","whose = wessen. Die Antwort braucht das Genitiv-s.","Whose bag is this?"],
[PASST,"Yes, I have.","Yes, I do.","Yes, I am.","Have you …? Die Kurzantwort nimmt have wieder auf.","Have you ever been to London?"],
[PASST,"For two weeks.","Two weeks ago.","Next week.","how long = wie lange. ago = vor.","How long did you stay in Italy?"],
[PASST,"I played tennis.","I'm playing tennis.","I'll play tennis.","did und yesterday: Die Antwort steht im simple past.","What did you do yesterday?"],
[PASST,"Yes, please.","You're welcome.","Yes, I am.","Would you like …? = Möchtest du …?","Would you like some more tea?"],
[PASST,"I'm from Germany.","I'm at school.","I'm going to Germany.","Where are you from? = Woher kommst du?","Where are you from?"],
[PASST,"At half past seven.","For two hours.","At the cinema.","when = wann. at + Uhrzeit.","When does the film start?"],
[PASST,"Sure, here you are.","Thank you very much.","No, I'm not.","borrow = ausleihen. here you are = bitte schön (beim Geben).","Can I borrow your pen, please?"],
[PASST,"Because I missed the bus.","At nine o'clock.","With my friend.","why = warum, because = weil.","Why are you late?"]],
'🎧 Hören: Kurze Texte':[
["How late is the train?","20 minutes","12 minutes","4 minutes","Vier ist der Bahnsteig: platform four.","Attention, please. The train to Oxford is twenty minutes late. It now leaves from platform four."],
["Why can't Tom come to the party?","He is ill.","He is on holiday.","He has a test.","ill = krank.","Hi, it's Tom. I can't come to the party on Friday because I'm ill. See you on Monday!"],
["Where is the museum?","next to the bank","next to the church","behind the station","An der Kirche biegt man nur ab: turn left at the church.","Go straight on, then turn left at the church. The museum is next to the bank."],
["Which page is it?","page 36","page 63","page 2","thirty-six = 36. Zwei ist die Nummer der Übung.","Good morning, everybody. Please open your books at page thirty-six and do exercise two."],
["Where did they go?","to the cinema","to the swimming pool","to the park","Sie wollten schwimmen gehen, aber es regnete.","Yesterday we wanted to go swimming, but it rained, so we went to the cinema."],
["What does Amy play?","the guitar","the drums","the piano","the guitar = Gitarre, the drums = Schlagzeug.","My sister Amy plays the guitar. I play the drums, and my brother sings."],
["What does the person order?","two sandwiches and one juice","one sandwich and two juices","two sandwiches and two juices","I'd like = ich hätte gern.","Excuse me, I'd like two cheese sandwiches and one orange juice, please."],
["What will the weather be like in the afternoon?","sunny","cloudy","rainy","the sun will come out = die Sonne kommt heraus.","In the morning it will be cloudy, but in the afternoon the sun will come out."],
["How much is the red T-shirt?","£9","£12","£19","cheaper = billiger. Zwölf Pfund kostet das blaue.","The blue T-shirt is twelve pounds. The red one is cheaper. It's only nine pounds."],
["How does the child get to school today?","by car","on foot","by bus","usually = normalerweise. Heute fährt der Vater das Kind.","I usually walk to school, but today my dad is driving me because I'm late."]]};
// Hören steht oben in der Themenliste
T.e3={...H3,...T.e3};T.e6={...H6,...T.e6};

// --- Englische Stimme: in der App über LernTTS, im Browser über die Web Speech API ---
const NAT=window.LernTTS&&window.LernTTS.speakEn?window.LernTTS:null,WEB=!window.LernTTS&&'speechSynthesis' in window;
let nr=0,an='',fehlt=false,dran=null;   // nr = laufende Nummer, an = was gerade spricht ('n' normal, 'l' langsam), dran = Aufgabe auf dem Bildschirm
function stimme(){const v=speechSynthesis.getVoices(),f=re=>v.find(x=>re.test(x.lang));return {leer:!v.length,v:f(/^en[-_]GB/i)||f(/^en[-_]US/i)||f(/^en/i)}}
function sprich(text,langsam){
 if(window.sayStop)sayStop();
 stop();const n=++nr;an=langsam?'l':'n';fehlt=false;zeig();
 if(NAT){NAT.speakEn(text,langsam,n);return}
 const s=WEB?stimme():null;
 if(!s||!s.v&&!s.leer){hoerEnde(n,false);return}
 const u=new SpeechSynthesisUtterance(text);u.lang=s.v?s.v.lang:'en-GB';if(s.v)u.voice=s.v;u.rate=langsam?.6:.9;
 u.onend=()=>hoerEnde(n,true);u.onerror=e=>hoerEnde(n,['interrupted','canceled'].includes(e.error));
 speechSynthesis.speak(u);
}
function stop(){if(!an)return;an='';nr++;if(NAT)NAT.stop();else if(WEB)speechSynthesis.cancel()}
// Meldung der Stimme: Satz n ist fertig; ok = false heißt, es gibt keine englische Stimme
window.hoerEnde=(n,ok)=>{if(n!==nr)return;an='';fehlt=!ok;zeig()};

// --- Anzeige in der Aufgabe ---
const knopf=(k,text,label)=>{const b=btn(text,()=>{if(an===k){stop();zeig()}else sprich(S.qs[S.i].say,k==='l')},'hk');b.dataset.k=k;b.dataset.t=text;b.setAttribute('aria-label',label);return b};
function zeig(){
 document.querySelectorAll('.hk').forEach(b=>{const x=an===b.dataset.k;b.classList.toggle('on',x);b.textContent=x?'⏹ Stopp':b.dataset.t});
 const m=document.querySelector('.hm');if(!m)return;
 m.textContent=fehlt?'Auf diesem Gerät fehlt die englische Stimme. Deine Eltern können sie in den Einstellungen des Geräts unter „Sprachausgabe“ nachladen.':'Du hörst nichts? Mach das Gerät lauter.';
 m.className='hm '+(fehlt?'fb no':'mut');m.setAttribute('role',fehlt?'alert':'note');
 // Ohne Stimme soll niemand raten müssen
 if(S.given===null)app.querySelectorAll('.list button').forEach(b=>b.disabled=fehlt);
}
const vorher=window.onRender;
window.onRender=function(){
 if(vorher)vorher();
 const q=S.view==='quiz'?S.qs[S.i]:null,neu=q!==dran;
 if(!q||!q.say){stop();dran=null;return}
 if(neu||S.given!==null)stop();
 dran=q;
 const box=app.querySelector('.q'),list=app.querySelector('.list'),de=box.querySelector('.say');
 if(de)de.remove();   // die deutsche Stimme würde die englischen Antworten falsch vorlesen
 box.append(h('div',{className:'hr'},knopf('n','🔊 Anhören','Auf Englisch anhören'),knopf('l','🐢 Langsam','Langsam anhören')),h('p',{className:'hm'}));
 if(q.q===BILD)list.classList.add('hb');
 if(S.given!==null)app.querySelector('.fb p').after(h('p',{lang:'en',className:'ht',textContent:`🎧 „${q.say}“`}));
 zeig();
 if(neu&&S.given===null)sprich(q.say,false);
};
document.head.append(h('style',{textContent:`
.hr{display:flex;gap:10px;margin-top:14px}.hk{flex:1;font-size:1.15rem;font-weight:700}
.hk.on,.hk[data-k=n]{background:var(--acc);border-color:var(--acc);color:var(--bg)}
.hm{font-size:.9rem}.ht{font-weight:700}
.list.hb{grid-template-columns:repeat(3,1fr)}.list.hb button{font-size:3rem;line-height:1.2;padding:14px 4px}`}));
})();
