// Eigene Aufgaben nach Themen. Format: [Frage, richtig, falsch1, falsch2, Erklärung]
const T={
d3:{'Wortarten':[
["Welches Wort ist ein Nomen?","Freude","fröhlich","freuen","Auch Gefühle sind Nomen: die Freude."],
["Welches Wort ist ein Verb?","malen","Farbe","bunt","malen ist eine Tätigkeit."],
["Welches Wort ist ein Adjektiv?","weich","Kissen","liegen","Wie ist das Kissen? Weich."],
["Welcher Begleiter passt: ___ Sonne","die","der","das","die Sonne"],
["Welcher Begleiter passt: ___ Löffel","der","die","das","der Löffel"],
["Was ist ein zusammengesetztes Nomen?","Haustür","schnell","laufen","Haus + Tür = Haustür."],
["Welches Fürwort ersetzt „die Kinder“?","sie","er","es","Die Kinder spielen. Sie spielen."],
["Wie heißt die Grundform von „er läuft“?","laufen","läufen","lauft","Grundform: laufen."]],
'Rechtschreibung':[
["Welches Wort ist richtig?","Biene","Bine","Biehne","Das lange i schreibt man meist ie."],
["Welches Wort ist richtig?","Ball","Bal","Bahl","Nach kurzem a folgt ll."],
["Welches Wort ist richtig?","Katze","Kaze","Kattze","Nach kurzem Vokal steht tz."],
["Welches Wort ist richtig?","Jacke","Jake","Jackke","Nach kurzem Vokal steht ck."],
["Welches Wort ist richtig?","Berg","Berk","Berch","Verlängern: die Berge."],
["Welches Wort ist richtig?","Spiel","Schpiel","Spil","Man spricht „schp“, schreibt aber sp."],
["Welches Wort ist richtig?","Häuser","Heuser","Häußer","Haus – Häuser: aus au wird äu."],
["Welches Wort ist richtig?","Straße","Strasse","Strase","Nach langem a steht hier ß."]]},
e3:{'Tiere und Farben':[
["Was heißt „Katze“?","cat","cow","car","cow = Kuh, car = Auto."],
["Was heißt „Pferd“?","horse","house","mouse","house = Haus, mouse = Maus."],
["Was bedeutet „bird“?","Vogel","Bär","Biene","bear = Bär, bee = Biene."],
["Was bedeutet „fish“?","Fisch","Frosch","Fuchs","frog = Frosch, fox = Fuchs."],
["Was bedeutet „yellow“?","gelb","lila","weiß","purple = lila, white = weiß."],
["Was heißt „schwarz“?","black","blue","brown","blue = blau, brown = braun."]],
'Familie und Körper':[
["Was heißt „Bruder“?","brother","sister","father","sister = Schwester."],
["Was bedeutet „grandma“?","Oma","Tante","Mutter","aunt = Tante."],
["Was heißt „Kopf“?","head","hand","hair","hair = Haare."],
["Was bedeutet „nose“?","Nase","Mund","Ohr","mouth = Mund, ear = Ohr."],
["Was heißt „Auge“?","eye","leg","arm","leg = Bein."],
["Was bedeutet „foot“?","Fuß","Finger","Zahn","tooth = Zahn."]]},
s3:{'Natur':[
["Wie viele Beine hat ein Insekt?","6","8","4","Spinnen haben 8 Beine und sind keine Insekten."],
["Welcher Baum verliert im Herbst seine Blätter?","Buche","Tanne","Fichte","Die Buche ist ein Laubbaum."],
["Was machen viele Zugvögel im Herbst?","Sie fliegen nach Süden.","Sie halten Winterschlaf.","Sie bauen Nester.","Im Süden finden sie Futter."],
["Was braucht eine Pflanze zum Wachsen?","Licht und Wasser","Nur Dunkelheit","Salz","Dazu auch Luft und Nährstoffe."],
["Wie viele Monate hat ein Jahr?","12","10","52","52 sind ungefähr die Wochen."]],
'Verkehr und Gesundheit':[
["Was tust du an einer roten Fußgängerampel?","Stehen bleiben","Schnell rennen","Langsam gehen","Erst bei Grün gehen und trotzdem schauen."],
["Wie überquert man die Straße ohne Ampel?","Links, rechts, links schauen","Nur nach vorn schauen","Zwischen Autos rennen","Nur gehen, wenn frei ist."],
["Was schützt den Kopf beim Radfahren?","Helm","Mütze","Kapuze","Der Helm dämpft Stöße."],
["Wann wäscht man sich die Hände?","Vor dem Essen","Nur abends","Nur am Sonntag","Auch nach der Toilette."]]},
d6:{'das oder dass':[
["Ich hoffe, ___ du kommst.","dass","das","daß","Nicht durch „dieses/welches“ ersetzbar."],
["Das Haus, ___ dort steht, ist alt.","das","dass","daß","„welches“ passt."],
["___ war ein schöner Tag.","Das","Dass","Daß","„Dies war …“ passt."],
["Er sagt, ___ er müde ist.","dass","das","daß","Leitet einen Nebensatz ein."],
["Ich kenne das Spiel, ___ du meinst.","das","dass","daß","„welches“ passt."]],
'Satzglieder':[
["„Die Lehrerin erklärt die Aufgabe.“ Subjekt?","Die Lehrerin","die Aufgabe","erklärt","Wer erklärt?"],
["„Tom schenkt seiner Mutter Blumen.“ Dativobjekt?","seiner Mutter","Blumen","Tom","Wem schenkt Tom Blumen?"],
["„Am Abend lesen wir im Bett.“ Ortsangabe?","im Bett","Am Abend","wir","Frage: Wo?"],
["„Der Hund bellt laut.“ Prädikat?","bellt","Der Hund","laut","Das Prädikat ist das Verb."],
["„Wegen des Regens bleiben wir hier.“ „Wegen des Regens“ ist eine Angabe …","des Grundes","der Zeit","des Ortes","Frage: Warum?"]]},
e6:{'Zeitformen':[
["I ___ my friend yesterday.","saw","see","seen","see – saw – seen."],
["We ___ football right now.","are playing","play","played","right now: present progressive."],
["She has ___ her keys.","lost","lose","losed","lose – lost – lost."],
["___ he like pizza?","Does","Do","Is","he, she, it: does."],
["They ___ in London last year.","were","was","are","they were."],
["Tomorrow I ___ visit my uncle.","am going to","going to","will to","Plan: going to."]],
'Wortschatz':[
["What does „library“ mean?","Bücherei","Buchladen","Labor","bookshop = Buchladen."],
["What is „Frühstück“?","breakfast","lunch","dinner","lunch = Mittagessen."],
["What does „borrow“ mean?","ausleihen (bekommen)","verleihen (geben)","kaufen","lend = verleihen."],
["The opposite of „expensive“ is …","cheap","rich","heavy","cheap = billig."],
["What does „become“ mean?","werden","bekommen","kommen","bekommen = get."]]},
s6:{'Lebewesen':[
["Welches Merkmal haben alle Vögel?","Federn","Sie können fliegen","Sie singen","Pinguine fliegen nicht."],
["Womit atmen Fische?","Kiemen","Lungen","Tracheen","Tracheen haben Insekten."],
["Was schützt Reptilien vor dem Austrocknen?","Hornschuppen","Fell","Federn","Die Haut ist verhornt."]],
'Stoffe und Körper':[
["Welche Aggregatzustände gibt es im Alltag?","fest, flüssig, gasförmig","heiß, warm, kalt","hart, weich, nass","Beispiel: Eis, Wasser, Wasserdampf."],
["Was transportiert im Blut den Sauerstoff?","rote Blutkörperchen","weiße Blutkörperchen","Blutplättchen","Sie enthalten Hämoglobin."],
["Wo beginnt die Verdauung?","im Mund","im Magen","im Darm","Der Speichel spaltet schon Stärke."]]},
g6:{'Ägypten und Griechenland':[
["Wozu dienten die Pyramiden?","als Grabmäler","als Kornspeicher","als Festungen","Dort wurden Pharaonen bestattet."],
["Auf welchem Material schrieben die Ägypter oft?","Papyrus","Porzellan","Pappe","Papyrus wird aus einer Schilfpflanze gemacht."],
["Wie nannten die Griechen einen Stadtstaat?","Polis","Forum","Senat","Zum Beispiel Athen und Sparta."],
["Wer war der höchste Gott der Griechen?","Zeus","Jupiter","Ra","Jupiter ist der römische Name."]],
'Römer':[
["Wie hieß der zentrale Platz in Rom?","Forum Romanum","Akropolis","Agora","Dort trafen sich die Menschen."],
["Wie heißt das große Amphitheater in Rom?","Kolosseum","Pantheon","Parthenon","Dort gab es Gladiatorenkämpfe."],
["Welche Sprache sprachen die Römer?","Latein","Griechisch","Italienisch","Daraus entstanden die romanischen Sprachen."],
["Wer führte Rom in der Republik an?","zwei Konsuln","ein König","ein Pharao","Sie wurden für ein Jahr gewählt."]]}};
// Mathe-Themen: Nummern der Aufgabentypen in app.js
const MT={3:{'Einmaleins und Teilen':[0,1],'Plus und Minus':[2,3],'Längen und Geld':[4,5]},
6:{'Brüche':[0,3],'Dezimalzahlen und Prozent':[1,2],'Winkel und Rechenregeln':[4,5]}};
