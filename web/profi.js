// Profi-Prüfung: schwerere Aufgaben gegen die Zeit (früher „Spiele“). Ablauf und Ansicht stehen in app.js, hier stehen Aufgaben und Regeln.
// Jede neue richtige Antwort bringt FAKTOR-mal so viele Münzen wie im Fach. Sterne gibt es keine, sonst würde sich die Prüfung ihre Marken selbst verdienen.
(function(){
const FAKTOR=2;
// t = Sekunden, n = Aufgaben je Prüfung, err = erlaubte Fehler, zug = höchstens so viele Züge
const REGEL={mem:{t:120,n:8,zug:24},blitz:{t:180,n:10,err:2},sort:{t:75,n:16,err:2},word:{t:150,n:6,err:1,extra:2}};
const TXT={
 mem:'Finde alle 8 Paare in 2 Minuten, höchstens 24 Züge.',
 blitz:'Löse 10 schwere Aufgaben in 3 Minuten, höchstens 2 Fehler.',
 sort:'Sortiere etwa 16 Wörter in 75 Sekunden, höchstens 2 Fehler.',
 word:'Löse 6 Wörter in 150 Sekunden, höchstens 1 Fehler. Zwei Buchstaben sind zu viel!'};
// [Art, Titel, Inhalt, Fach]; bei word steht das Fach bei jedem Wort
const LISTE={
 3:[['mem','🃏 Englisch-Memory','en3','e3'],['mem','🃏 Rechen-Memory','mal3','m'],['blitz','⚡ Rechenblitz','','m'],['sort','🧺 Wortarten sortieren','wa3','d3'],['sort','🧺 Tiere sortieren','tier3','s3'],['word','🔤 Buchstabensalat','','']],
 6:[['mem','🃏 Verben-Memory','vb6','e6'],['mem','🃏 Brüche-Memory','br6','m'],['mem','🃏 Hauptstädte-Memory','hs6','geo'],['blitz','⚡ Rechenblitz','','m'],['sort','🧺 Wortarten sortieren','wa6','d6'],['sort','🧺 Geschichte sortieren','ant6','g6'],['sort','🧺 Tiere sortieren','tier6','s6'],['word','🔤 Buchstabensalat','','']]};
const paare=s=>s.split(';').map(x=>x.split('=')),liste=s=>s.split(',');
const MEM={
 en3:paare('breakfast=Frühstück;kitchen=Küche;window=Fenster;chair=Stuhl;teacher=Lehrer;Tuesday=Dienstag;Thursday=Donnerstag;twelve=zwölf;twenty=zwanzig;rabbit=Kaninchen;cheese=Käse;bread=Brot;spring=Frühling;autumn=Herbst;rain=Regen;snow=Schnee;shoes=Schuhe;trousers=Hose;ruler=Lineal;pencil=Bleistift;brother=Bruder;sister=Schwester;hungry=hungrig;tired=müde;purple=lila;knee=Knie;mouth=Mund;nose=Nase;bird=Vogel;horse=Pferd;sheep=Schaf'),
 vb6:paare('gehen=went;sehen=saw;nehmen=took;essen=ate;schreiben=wrote;kaufen=bought;bringen=brought;denken=thought;fahren=drove;rennen=ran;sprechen=spoke;wissen=knew;beginnen=began;trinken=drank;singen=sang;fliegen=flew;fangen=caught;finden=found;vergessen=forgot;verlieren=lost;schlafen=slept;treffen=met;geben=gave;werfen=threw;brechen=broke;schwimmen=swam;verkaufen=sold;bezahlen=paid;bauen=built;stehen=stood'),
 br6:paare('1/2=50 %;1/4=0,25;3/4=75 %;1/5=0,2;2/5=40 %;3/5=0,6;4/5=80 %;1/10=0,1;3/10=30 %;7/10=0,7;9/10=90 %;1/20=5 %;3/20=0,15;1/25=4 %;1/8=0,125;3/8=37,5 %;5/8=0,625;7/8=87,5 %;1/100=0,01;3/25=12 %;7/20=35 %;9/20=0,45;11/20=55 %;6/25=0,24'),
 hs6:paare('Polen=Warschau;Österreich=Wien;Spanien=Madrid;Portugal=Lissabon;Italien=Rom;Schweden=Stockholm;Norwegen=Oslo;Finnland=Helsinki;Dänemark=Kopenhagen;Ungarn=Budapest;Tschechien=Prag;Belgien=Brüssel;Irland=Dublin;Griechenland=Athen;Kroatien=Zagreb;Rumänien=Bukarest;Bulgarien=Sofia;Schweiz=Bern;Slowakei=Bratislava;Slowenien=Ljubljana;Estland=Tallinn;Lettland=Riga;Litauen=Vilnius;Island=Reykjavik')};
// Wortarten der 3. Klasse in Großbuchstaben, sonst verrät der große Anfangsbuchstabe das Nomen
const SORT={
 wa3:{Nomen:liste('FREUDE,MUT,ANGST,KÄLTE,KRANKHEIT,FREIHEIT,HUNGER,GLÜCK,LÄRM,IDEE,GESCHENK,HOFFNUNG'),
  Verb:liste('BRINGEN,GEWINNEN,ERKLÄREN,VERLIEREN,FRIEREN,DENKEN,ZITTERN,WACHSEN,RECHNEN,FLÜSTERN,KLETTERN,VERSTEHEN'),
  Adjektiv:liste('MUTIG,ÄNGSTLICH,FREUNDLICH,GEFÄHRLICH,DURSTIG,EHRLICH,NEUGIERIG,FRÖHLICH,GEDULDIG,SALZIG,WINDIG,GLÜCKLICH')},
 tier3:{Säugetier:liste('Fledermaus,Delfin,Igel,Maulwurf,Wal,Eichhörnchen,Robbe,Biber,Hase,Reh'),Vogel:liste('Pinguin,Strauß,Specht,Eule,Storch,Amsel,Schwan,Huhn,Meise,Kuckuck'),
  Insekt:liste('Libelle,Ameise,Marienkäfer,Grille,Wespe,Hummel,Mücke,Floh,Heuschrecke,Schmetterling'),Fisch:liste('Hai,Forelle,Seepferdchen,Karpfen,Lachs,Aal,Hecht,Hering,Thunfisch,Barsch')},
 wa6:{Präposition:liste('unter,zwischen,gegen,ohne,neben,hinter,durch,bei,aus,mit'),Konjunktion:liste('und,oder,weil,dass,wenn,obwohl,denn,sondern,falls,nachdem'),
  Pronomen:liste('ich,mein,dieser,niemand,jemand,uns,euer,ihn,mich,dir'),Adverb:liste('gestern,heute,dort,oft,manchmal,hier,bald,überall,nie,leider')},
 ant6:{Steinzeit:liste('Faustkeil,Höhlenmalerei,Mammutjagd,Feuerstein,Jäger und Sammler,Speerschleuder,erste Bauern'),Ägypten:liste('Pharao,Pyramiden von Gizeh,Nil,Hieroglyphen,Mumie,Papyrus,Tutanchamun,Cheops,Tal der Könige'),
  Griechenland:liste('Zeus,Olympia,Athen,Polis,Sparta,Akropolis,Homer,Orakel von Delphi,Alexander der Große'),Rom:liste('Kolosseum,Limes,Forum Romanum,Caesar,Gladiatoren,Augustus,Legion,Aquädukt,Konsul,Thermen')},
 tier6:{Säugetier:liste('Delfin,Fledermaus,Schnabeltier,Robbe,Wal,Igel,Otter,Känguru'),Vogel:liste('Pinguin,Strauß,Kiwi,Eule,Adler,Specht,Kranich,Falke'),Fisch:liste('Seepferdchen,Aal,Rochen,Hai,Hecht,Lachs,Forelle,Karpfen'),
  Reptil:liste('Blindschleiche,Schildkröte,Krokodil,Zauneidechse,Kreuzotter,Ringelnatter,Gecko,Chamäleon'),Amphibie:liste('Feuersalamander,Laubfrosch,Erdkröte,Teichmolch,Grasfrosch,Axolotl,Bergmolch,Gelbbauchunke')}};
const WORT={
 3:[['THERMOMETER','Damit misst man die Temperatur.','s3'],['KOMPASS','Er zeigt dir, wo Norden ist.','s3'],['FEUERWEHR','Sie löscht Brände.','s3'],['LANDKARTE','Sie zeigt Städte, Flüsse und Straßen von oben.','s3'],['MAGNET','Er zieht Eisen an.','s3'],['SKELETT','Alle Knochen zusammen.','s3'],['RATHAUS','Dort arbeitet die Bürgermeisterin oder der Bürgermeister.','s3'],
  ['ADJEKTIV','Es sagt, wie etwas ist.','d3'],['MEHRZAHL','„Bäume“ ist die … von „Baum“.','d3'],['SATZZEICHEN','Punkt, Komma und Fragezeichen.','d3'],['GEGENTEIL','„Groß“ ist das … von „klein“.','d3'],['FRÜHLING','Die Jahreszeit nach dem Winter.','d3'],['BIBLIOTHEK','Dort leihst du Bücher aus.','d3'],['WÖRTERBUCH','Dort schlägst du nach, wie man etwas schreibt.','d3'],['GEWITTER','Es blitzt und donnert.','d3'],
  ['BREAKFAST','Englisch: Frühstück','e3'],['KITCHEN','Englisch: Küche','e3'],['TEACHER','Englisch: Lehrerin oder Lehrer','e3'],['BUTTERFLY','Englisch: Schmetterling','e3'],['BIRTHDAY','Englisch: Geburtstag','e3'],['SATURDAY','Englisch: Samstag','e3'],['WINDOW','Englisch: Fenster','e3'],['BROTHER','Englisch: Bruder','e3'],['ELEVEN','Englisch: elf','e3']],
 6:[['FOTOSYNTHESE','Pflanzen stellen damit Traubenzucker her.','s6'],['WIRBELSÄULE','Sie stützt den Körper und schützt das Rückenmark.','s6'],['BESTÄUBUNG','Pollen gelangt auf die Narbe einer Blüte.','s6'],['MIKROSKOP','Damit sieht man Zellen.','s6'],['AMPHIBIEN','Frösche, Kröten und Molche.','s6'],['STROMKREIS','Nur wenn er geschlossen ist, leuchtet die Lampe.','s6'],
  ['HIEROGLYPHEN','Schrift der alten Ägypter.','g6'],['DEMOKRATIE','Herrschaft des Volkes.','g6'],['KOLOSSEUM','Dort kämpften in Rom Gladiatoren.','g6'],['ARCHÄOLOGE','Er gräbt Funde aus alter Zeit aus.','g6'],['AQUÄDUKT','Römische Wasserleitung auf Bögen.','g6'],
  ['KONJUNKTION','Wortart: Bindewort.','d6'],['PRÄPOSITION','Wortart: unter, neben, zwischen.','d6'],['SUBJEKT','Satzglied: Wer oder was?','d6'],['PRÄDIKAT','Satzglied, das vom Verb gebildet wird.','d6'],['STEIGERUNG','schnell, schneller, am schnellsten','d6'],['METAPHER','Sprachliches Bild, zum Beispiel „Wüstenschiff“ für Kamel.','d6'],
  ['YESTERDAY','Englisch: gestern','e6'],['BEAUTIFUL','Englisch: schön','e6'],['DANGEROUS','Englisch: gefährlich','e6'],['NEIGHBOUR','Englisch (britisch): Nachbar','e6'],['LANGUAGE','Englisch: Sprache','e6'],['EXPENSIVE','Englisch: teuer','e6'],['VEGETABLE','Englisch: ein Gemüse','e6'],
  ['ÄQUATOR','Er teilt die Erde in Nord- und Südhalbkugel.','geo'],['LÄNGENGRAD','Er verläuft vom Nordpol zum Südpol.','geo'],['KONTINENT','Afrika ist einer.','geo'],['MÜNDUNG','Dort fließt ein Fluss ins Meer.','geo'],
  ['MITTELWERT','Alles addieren, dann durch die Anzahl teilen.','m'],['PRIMZAHL','Nur durch 1 und sich selbst teilbar.','m'],['DURCHMESSER','Er ist doppelt so lang wie der Radius.','m']]};
// Schwere Rechenaufgaben: [Text, Ergebnis]
const RECH={
 3:[()=>{const a=R(6,9),b=R(6,9),c=R(15,99);return [`${a} · ${b} + ${c} = ?`,a*b+c]},
  ()=>{const a=R(6,9),b=R(6,9),c=R(12,35);return [`${a} · ${b} − ${c} = ?`,a*b-c]},
  ()=>{const a=R(3,9),b=R(6,9),c=R(100,400);return [`${c} − ${a} · ${b} = ?`,c-a*b]},
  ()=>{const a=R(3,9),b=R(4,9);return [`? · ${a} = ${a*b*10}`,b*10]},
  ()=>{const a=R(126,389),b=R(117,289),c=R(28,99);return [`${a} + ${b} + ${c} = ?`,a+b+c]},
  ()=>{const a=R(156,389),b=R(127,389);return [`1000 − ${a} − ${b} = ?`,1000-a-b]},
  ()=>{const a=R(3,8),b=R(13,39);return [`${a} · ${b} = ?`,a*b]},
  ()=>{const a=R(4,9),b=R(4,9),c=R(17,68);return [`${a*b} : ${a} + ${c} = ?`,b+c]},
  ()=>{const k=R(3,5),p=R(6,8),s=R(3,9);return [`${k} Kinokarten kosten je ${p} €. Dazu kommt Popcorn für ${s} €. Du bezahlst mit 50 €. Wie viel Euro bekommst du zurück?`,50-k*p-s]},
  ()=>{const a=R(3,6),b=R(5,9),c=R(4,12);return [`${a} Kisten mit je ${b} Äpfeln. ${c} Äpfel sind faul. Wie viele gute Äpfel sind es?`,a*b-c]}],
 6:[()=>{const a=R(4,9),b=R(6,15),c=R(3,9),d=R(11,40);return [`${a} · (${b} + ${c}) − ${d} = ?`,a*(b+c)-d]},
  ()=>{const a=R(3,9),x=R(4,14),b=R(5,29);return [`${a} · x + ${b} = ${a*x+b}. Wie groß ist x?`,x]},
  ()=>{const a=R(12,30),b=R(3,11),c=R(5,15);return [`−${a} + ${b} − ${c} = ?`,b-a-c]},
  ()=>{const p=[15,20,25,30,40][R(0,4)],g=20*R(3,12);return [`Eine Jacke kostet ${g} €. Es gibt ${p} % Rabatt. Wie viel Euro kostet sie jetzt?`,g-g*p/100]},
  ()=>{const [a,b]=[[3,4],[3,5],[4,5],[5,6],[4,7],[3,8]][R(0,5)],x=R(1,a-1),y=R(1,b-1);return [`${x}/${a} + ${y}/${b} = ?/${a*b}`,x*b+y*a]},
  ()=>{const a=R(12,49),b=R(3,9);return [`${(a/10).toFixed(1).replace('.',',')} · 0,${b} = ?`,a*b/100]},
  ()=>{const a=R(7,12),b=R(3,6),c=R(2,5);return [`${a}² − ${b} · ${c}² = ?`,a*a-b*c*c]},
  ()=>{const v=[60,80,100,120][R(0,3)],m=[15,30,45,90][R(0,3)];return [`Ein Zug fährt ${v} km in einer Stunde. Wie viele km schafft er in ${m} Minuten?`,v*m/60]},
  ()=>{const n=[4,5,8,10][R(0,3)],k=R(2,n-1),w=k*R(4,15);return [`${k}/${n} einer Zahl sind ${w}. Wie heißt die Zahl?`,w/k*n]},
  ()=>{const v=[R(8,20),R(8,20),R(8,20)],m=R(12,16),d=4*m-v[0]-v[1]-v[2];return d>0?[`Der Mittelwert von ${v.join(', ')} und x ist ${m}. Wie groß ist x?`,d]:RECH[6][0]()}]};
const zahl=v=>String(Math.round(v*1000)/1000).replace('.',',').replace('-','−');
// 4 Antworten zur Auswahl, die falschen liegen nah an der richtigen
function rechne(cl){
 const [q,v]=RECH[cl][R(0,RECH[cl].length-1)](),a=zahl(v),k=a.includes(',')?10**-a.split(',')[1].length:1,opts=new Set([a]);
 while(opts.size<4){const w=v+[1,2,3,10,20][R(0,4)]*(R(0,1)?k:-k);if(w>0||v<=0)opts.add(zahl(w))}
 return {q,a,opts:mix([...opts])};
}
// Zwei Rechnungen mit demselben Ergebnis, alle Ergebnisse verschieden
function malPaar(da){
 for(;;){const a=R(4,9),b=R(6,9),e=a*b;if(da.has(e))continue;da.add(e);const s=R(11,e-6);return [`${a} · ${b}`,R(0,1)?`${e-s} + ${s}`:`${e+s} − ${s}`]}
}
// So steht eine Prüfungsaufgabe im Buch der gelösten Aufgaben; das Vorwort trennt sie von den normalen Fragen
const key=(q,a)=>({q:'Profi: '+q,a});
const fest=(kind,id,cl)=>kind==='mem'?MEM[id]&&MEM[id].map(([a,b])=>key(a,b)):kind==='sort'?Object.keys(SORT[id]).flatMap(c=>SORT[id][c].map(w=>key(id+' '+w,c))):kind==='word'?WORT[cl].map(([w,t])=>key(t,w)):null;
const neuZuerst=(list,n,alt,k)=>{const m=mix(list),neu=m.filter(x=>!alt(k(x)));return [...neu,...m.filter(x=>!neu.includes(x))].slice(0,n)};
const neueRechnung=(cl,alt,da)=>{let q;for(let i=0;i<40;i++){q=rechne(cl);if(!da.has(q.q)&&!alt(key(q.q,q.a)))break}da.add(q.q);return q};
let werte=null,faecher=null;
window.Profi={FAKTOR,REGEL,TXT,LISTE,SORT,key,neueRechnung,
 karten(id,alt){const n=REGEL.mem.n;if(id==='mal3'){const da=new Set();return Array.from({length:n},()=>malPaar(da))}return neuZuerst(MEM[id],n,alt,([a,b])=>key(a,b))},
 woerter(id,alt){const cs=Object.keys(SORT[id]),n=Math.round(REGEL.sort.n/cs.length);return mix(cs.flatMap(c=>neuZuerst(SORT[id][c],n,alt,w=>key(id+' '+w,c)).map(w=>({w,c}))))},
 salat:(cl,alt)=>neuZuerst(WORT[cl],REGEL.word.n,alt,([w,t])=>key(t,w)),
 // Buchstaben eines Worts, gemischt und mit zwei falschen dazu
 steine(w){const l=[...w],x=mix([...'ABDEGIKLMNORSTU'].filter(c=>!l.includes(c))).slice(0,REGEL.word.extra);return mix([...l,...x]).map((ch,id)=>({ch,id}))},
 per:id=>FAKTOR*(window.bwPer?bwPer(id):0),
 // Wie viele Aufgaben sind noch neu? null = werden immer neu erzeugt
 offen(kind,id,cl,alt){const f=fest(kind,id,cl);return f?f.filter(q=>!alt(q)).length:null},
 // Hash der festen Prüfungsaufgaben -> Fach (für die Kurse der Börse)
 faecher(){
  if(!faecher){faecher=new Map();for(const cl of [3,6])for(const [kind,,id,fach] of LISTE[cl]){const f=fest(kind,id,cl);if(f)f.forEach((q,i)=>faecher.set(bwKey(q),fach||WORT[cl][i][2]))}}
  return faecher},
 // Hash der festen Prüfungsaufgaben -> Münzen (für den Abgleich und den Lernfortschritt)
 werte(){
  if(!werte){werte=new Map();for(const cl of [3,6])for(const [kind,,id,fach] of LISTE[cl]){const f=fest(kind,id,cl);if(f)f.forEach((q,i)=>werte.set(bwKey(q),FAKTOR*bwPer(fach||WORT[cl][i][2])))}}
  return werte}};
})();
