// Weltwunder für die Stadt: Baupläne und Wissen. bauwelt.js stellt sie auf und lässt sie wachsen (siehe „Weltwunder“ dort).
// Einen Bauplatz gibt es für je 10 erledigte Aufträge (auftrag.js). Gebaut wird nicht mit Münzen, sondern mit neuen richtigen Antworten.
(function(){
const STUFEN=6,JE=10,PLATZ=10;   // Stufen je Weltwunder, richtige Antworten je Stufe, Aufträge je Bauplatz
// [id, Name, Zeichen, Breite, Tiefe, Boden, Bauplan (wie GEB in bauwelt.js), ein Satz Wissen je Stufe]
const LISTE=[
 ['stein','Stonehenge','🪨',9,9,'gras',t=>{
  for(const [x,y] of [[3,0],[5,0],[7,1],[8,3],[8,5],[7,7],[5,8],[3,8],[1,7],[0,5],[0,3],[1,1]])t.box(x,y,0,x,y,1,'stein');
  t.box(3,0,2,5,0,2,'plattes');t.box(3,8,2,5,8,2,'plattes');t.box(0,3,2,0,5,2,'plattes');t.box(8,3,2,8,5,2,'plattes');
  for(const [x,y] of [[3,3],[5,3],[3,5],[5,5]])t.box(x,y,0,x,y,2,'stein');t.box(3,3,3,5,3,3,'plattes');t.box(3,5,3,5,5,3,'plattes');t.S(4,4,0,'plattes')},
  ['Stonehenge steht in England.','Die Menschen haben vor etwa 5000 Jahren damit angefangen, in der Jungsteinzeit.','Die größten Steine wiegen etwa 25 Tonnen. Das ist so viel wie vier Elefanten.','Die kleineren Steine kommen aus Wales. Das ist mehr als 200 Kilometer entfernt.','Am längsten Tag des Jahres geht die Sonne genau in der Richtung des Eingangs auf.','Wozu Stonehenge gebaut wurde, weiß bis heute niemand ganz genau.']],
 ['pyramide','Pyramide','🔺',9,9,'sand',t=>{for(let z=0;z<5;z++)t.box(z,z,z,8-z,8-z,z,'sand');t.S(4,4,4,'gold');t.S(4,8,0,'schwarz')},
  ['Die Cheops-Pyramide steht bei Gizeh in Ägypten.','Sie ist etwa 4500 Jahre alt.','Sie war das Grab für den Pharao Cheops.','Sie besteht aus ungefähr 2,3 Millionen Steinblöcken.','Früher war sie fast 147 Meter hoch. Fast 4000 Jahre lang war kein Bauwerk höher.','Von den sieben Weltwundern der Antike steht nur noch sie.']],
 ['tempel','Akropolis','🏛️',7,9,'plattes',t=>{
  t.box(0,0,0,6,8,0,'marmor');for(let y=0;y<9;y+=2)for(const x of [0,6])t.box(x,y,1,x,y,3,'saeule');for(const x of [2,4])for(const y of [0,8])t.box(x,y,1,x,y,3,'saeule');
  t.box(2,2,1,4,6,3,'marmor');t.S(3,6,1,'burgtor');t.box(0,0,4,6,8,4,'marmor');
  for(let i=0;i<3;i++)for(let y=0;y<9;y++){t.S(i,y,5+i,'dachr:2');t.S(6-i,y,5+i,'dachr:0');for(let x=i+1;x<6-i;x++)t.S(x,y,5+i,'marmor')}for(let y=0;y<9;y++)t.S(3,y,7,'dach')},
  ['Die Akropolis ist ein Berg mit Tempeln mitten in Athen in Griechenland.','Der große Tempel heißt Parthenon. Er ist fast 2500 Jahre alt.','Er wurde für die Göttin Athene gebaut.','Außen herum stehen 46 Säulen.','Er ist aus Marmor. Früher waren viele Teile bunt bemalt.','Im Jahr 1687 explodierte Schießpulver im Tempel. Deshalb ist er heute eine Ruine.']],
 ['kolosseum','Kolosseum','🏟️',11,9,'sand',t=>{
  const im=(x,y,a,b)=>((x-5)/a)**2+((y-4)/b)**2<=1;
  for(let x=0;x<11;x++)for(let y=0;y<9;y++){if(!im(x,y,5.4,4.4))continue;const aus=!im(x,y,4.4,3.4),mit=!aus&&!im(x,y,3.3,2.3);
   if(aus)for(let z=0;z<(x>6&&y>3?3:4);z++)t.S(x,y,z,z===3||(x===0||x===10)&&y===4&&z?'sand':'sandbogen');else if(mit)t.box(x,y,0,x,y,1,'sand')}},
  ['Das Kolosseum steht in Rom.','Es wurde im Jahr 80 nach Christus eröffnet.','Hier kämpften Gladiatoren vor vielen Zuschauern.','Etwa 50 000 Menschen hatten darin Platz.','Es hatte 80 Eingänge. So kamen alle schnell hinein und wieder hinaus.','Bei Sonne wurden riesige Tücher über die Zuschauer gespannt.']],
 ['leuchtturm','Leuchtturm von Alexandria','🔦',7,7,'plattes',t=>{
  t.box(0,0,0,6,6,0,'stein');t.box(1,1,1,5,5,4,'marmor');for(const [x,y] of [[3,5],[5,3]]){t.S(x,y,2,'marmorbogen');t.S(x,y,4,'marmorbogen')}t.S(3,5,1,'burgtor');
  t.box(2,2,5,4,4,7,'marmor');t.S(3,4,6,'marmorbogen');t.S(4,3,6,'marmorbogen');t.box(3,3,8,3,3,9,'saeule');t.S(3,3,10,'glut');t.S(3,3,11,'dachgo')},
  ['Der Leuchtturm stand auf der Insel Pharos vor Alexandria in Ägypten.','Er gehörte zu den sieben Weltwundern der Antike.','Er war mehr als 100 Meter hoch.','Oben brannte ein Feuer. Es zeigte den Schiffen den Weg.','Er stand mehr als 1000 Jahre. Dann zerstörten ihn Erdbeben.','Auf Französisch heißt Leuchtturm „phare“. Das kommt vom Namen der Insel Pharos.']],
 ['mauer','Chinesische Mauer','🧱',13,4,'gras',t=>{
  t.box(0,1,0,12,2,2,'stein');for(let x=0;x<13;x+=2)for(const y of [1,2])t.S(x,y,3,'plattes');
  for(const a of [0,5,10]){t.box(a,0,0,a+2,3,3,'ziegel');t.S(a+1,3,2,'bogenf');for(const y of [0,3])for(const x of [a,a+2])t.S(x,y,4,'ziegel');t.box(a,1,4,a+2,2,4,'ziegel');for(let x=a;x<a+3;x++){t.S(x,1,5,'dachg:3');t.S(x,2,5,'dachg:1')}}
  t.S(12,2,1,'bogenf')},
  ['Die Große Mauer steht im Norden von China.','Alle Teile zusammen sind mehr als 20 000 Kilometer lang.','An ihr wurde mehr als 2000 Jahre lang gebaut.','Sie sollte China vor Angriffen schützen.','Von den Türmen gaben Soldaten Zeichen mit Rauch und Feuer.','Vom Mond aus kann man sie nicht mit bloßem Auge sehen. Das ist nur ein Märchen.']]
];
window.Wunder={LISTE,STUFEN,JE,PLATZ,ZIEL:STUFEN*JE};
})();
