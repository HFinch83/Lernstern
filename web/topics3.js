// Weitere eigene Aufgaben Klasse 3
Object.assign(T.d3,{'Zeitformen':[
["Welcher Satz steht in der Gegenwart?","Ich male ein Bild.","Ich malte ein Bild.","Ich werde malen.","Gegenwart: Es passiert jetzt."],
["Vergangenheit von „ich spiele“?","ich spielte","ich spielen","ich werde spielen","spielen – spielte."],
["Vergangenheit von „er kommt“?","er kam","er kommte","er käme","kommen – kam."],
["Welcher Satz steht in der Zukunft?","Wir werden singen.","Wir sangen.","Wir singen gerade.","Zukunft: werden + Verb."],
["Was passt: „Gestern ___ ich im Garten.“","war","bin","werde","Gestern ist Vergangenheit."]],
'Satzarten und wörtliche Rede':[
["Was für ein Satz ist „Räum dein Zimmer auf!“?","Aufforderungssatz","Fragesatz","Aussagesatz","Jemand soll etwas tun."],
["Was für ein Satz ist „Es schneit.“?","Aussagesatz","Fragesatz","Aufforderungssatz","Er teilt etwas mit."],
["Welcher Satz ist richtig?","Lea sagt: „Ich komme.“","Lea sagt „Ich komme“.","Lea sagt, „Ich komme.“","Nach „sagt“ folgt ein Doppelpunkt."],
["Wie heißt die Verkleinerung von „Haus“?","Häuschen","Hauschen","Häuslich","au wird zu äu."]],
'Silben und ABC':[
["Wie viele Silben hat „Schmetterling“?","3","2","4","Schmet-ter-ling."],
["Wie viele Silben hat „Banane“?","3","2","4","Ba-na-ne."],
["Welches Wort kommt im ABC zuerst?","Apfel","Birne","Dose","A steht vor B und D."],
["Welches Wort kommt im ABC zuerst?","Maus","Mond","Mund","Bei gleichem Anfang zählt der zweite Buchstabe."],
["Welches Wort gehört zur Wortfamilie „fahren“?","Fahrer","Farbe","Feder","Gleicher Wortstamm: fahr."]]});
Object.assign(T.s3,{'Tiere':[
["Was frisst der Regenwurm?","abgestorbene Pflanzenteile","Vögel","Steine","So lockert und düngt er den Boden."],
["Wie verständigen sich Bienen über Futter?","durch Tanzen","durch Bellen","durch Briefe","Der Schwänzeltanz zeigt die Richtung."],
["Womit orientiert sich die Fledermaus im Dunkeln?","mit Echos","mit Taschenlampen","mit dem Schwanz","Sie ruft und hört auf das Echo."],
["Wie heißt das junge Rind?","Kalb","Fohlen","Ferkel","Fohlen: Pferd, Ferkel: Schwein."],
["Ist der Wal ein Fisch?","Nein, ein Säugetier","Ja","Nein, ein Vogel","Er atmet mit Lungen."]],
'Körper und Ernährung':[
["Womit sehen wir?","mit den Augen","mit den Ohren","mit der Nase","Die Augen sind das Sehorgan."],
["Womit atmen wir?","mit der Lunge","mit dem Magen","mit der Leber","Die Lunge nimmt Sauerstoff auf."],
["Wovon soll man täglich viel essen?","Obst und Gemüse","Süßigkeiten","Chips","Sie liefern Vitamine."],
["Aus welchem Getreide ist typisches Schwarzbrot?","Roggen","Reis","Mais","Roggen macht Brot dunkel und kräftig."]],
'Wetter, Feuer, Strom':[
["Womit misst man die Temperatur?","Thermometer","Lineal","Waage","Angabe in °C."],
["Was braucht Feuer zum Brennen?","Brennstoff, Sauerstoff, Wärme","nur Wasser","nur Sand","Fehlt eines, geht es aus."],
["Darf man ein Elektrogerät in der Badewanne benutzen?","Nein, niemals","Ja, immer","Nur kurz","Strom und Wasser sind lebensgefährlich."],
["Woraus bestehen Wolken?","aus Wassertröpfchen oder Eis","aus Watte","aus Rauch","Verdunstetes Wasser kühlt oben ab."]]});
const zr=()=>R(101,998);
M[3].push(
 ()=>{const b=R(3,9),c=R(2,9),r=R(1,b-1);return num(`${b*c+r} : ${b} = ${c} Rest ?`,r,`${b} · ${c} = ${b*c}, es bleiben ${r}.`)},
 ()=>{const n=zr();return num(`Welche Zahl kommt nach ${n}?`,n+1,'Nachfolger: plus 1.')},
 ()=>{const n=zr(),z=Math.round(n/10)*10;return num(`Runde ${n} auf Zehner.`,z,'Ab Einer 5 rundet man auf.')},
 ()=>{const s=R(2,9),a=R(5,80);return num(`Wie geht es weiter? ${a}, ${a+s}, ${a+2*s}, ?`,a+3*s,`Immer + ${s}.`)},
 ()=>{const h=R(2,5);return num(`Wie viele Minuten sind ${h} Stunden?`,h*60,'1 Stunde = 60 Minuten.')},
 ()=>{const k=R(2,9);return num(`${k} kg = ? g`,k*1000,'1 kg = 1000 g.')});
Object.assign(MT[3],{'Division mit Rest':[6],'Zahlen bis 1000':[7,8,9],'Zeit und Gewichte':[10,11]});
