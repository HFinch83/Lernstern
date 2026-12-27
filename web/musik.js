// Klassische Musik im Hintergrund. Die Werke sind gemeinfrei (alle Komponisten sind seit über 70 Jahren tot).
// Es gibt keine Aufnahmen und keine Audiodateien: Die Noten stehen unten, gespielt werden sie im Gerät (Web Audio)
// mit einem selbst berechneten Klavierklang. Die Bearbeitungen (kurze, leichte Fassungen) sind für Lernstern geschrieben.
// Eltern schalten die Musik in der Elterneinstellung, Kinder auf dem Startbild. Bei Aufgaben, Lektionen und beim Vorlesen ist sie still.
(function(){
const MK='lernstern-musik';
let P={parent:1,kid:1,laut:1};try{Object.assign(P,JSON.parse(localStorage.getItem(MK))||{})}catch(e){}
const saveP=()=>{try{localStorage.setItem(MK,JSON.stringify(P))}catch(e){}};

// ---------- Noten ----------
// „E5:2“ = Ton und Länge in Schritten. Ohne Länge gilt die letzte. „-“ = Pause, „+“ = Akkord, „|“ = Taktstrich (nur zum Lesen).
const mal=(n,s)=>Array(n).fill(s).join(' | ');
// Begleitungen: Walzer (Bass, Akkord, Akkord) und gebrochene Akkorde
const W={D:'D3:1 F#3+A3 F#3+A3',DA:'A2:1 F#3+A3 F#3+A3',A:'A2:1 E3+G3 E3+G3',G:'G2:1 G3+B3 G3+B3',Em:'E3:1 G3+B3 G3+B3',E7:'E3:1 G#3+D4 G#3+D4',Ad:'A2:1 C#4+E4 C#4+E4'};
const walzer=s=>s.split(' ').map(x=>W[x]).join(' | ');
const bach=`C4 E4 G4 C5 E5|C4 D4 A4 D5 F5|B3 D4 G4 D5 F5|C4 E4 G4 C5 E5|C4 E4 A4 E5 A5|C4 D4 F#4 A4 D5|B3 D4 G4 D5 G5|B3 C4 E4 G4 C5|A3 C4 E4 G4 C5|D3 A3 D4 F#4 C5|G3 B3 D4 G4 B4|G3 Bb3 E4 G4 C#5|F3 A3 D4 A4 D5|F3 Ab3 D4 F4 B4|E3 G3 C4 G4 C5|E3 F3 A3 C4 F4|D3 F3 A3 C4 F4|G2 D3 G3 B3 F4|C3 E3 G3 C4 E4|C3 G3 Bb3 C4 E4|F2 F3 A3 C4 E4|F#2 C3 A3 C4 Eb4|Ab2 F3 B3 C4 D4|G2 F3 G3 B3 D4|G2 E3 G3 C4 E4|G2 D3 G3 C4 F4|G2 D3 G3 B3 F4|G2 Eb3 A3 C4 F#4|G2 E3 G3 C4 G4|G2 D3 G3 C4 F4|G2 D3 G3 B3 F4|C2 C3 G3 Bb3 E4`.split('|').map(t=>t.split(' '));
const elA='E5:1 D#5 E5 B4 D5 C5 | A4:2 -:1 C4 E4 A4 | B4:2 -:1 E4 G#4 B4 | C5:2 -:1 E4 E5 D#5 | E5 D#5 E5 B4 D5 C5 | A4:2 -:1 C4 E4 A4 | B4:2 -:1 E4 C5 B4',
 elL='-:6 | A2:1 E3 A3 -:3 | E2:1 E3 G#3 -:3 | A2:1 E3 A3 -:3 | -:6 | A2:1 E3 A3 -:3 | E2:1 E3 G#3 -:3';
const odA='F#4:2 F#4 G4 A4 | A4 G4 F#4 E4 | D4 D4 E4 F#4 | F#4:3 E4:1 E4:4 | F#4:2 F#4 G4 A4 | A4 G4 F#4 E4 | D4 D4 E4 F#4 | E4:3 D4:1 D4:4',
 odB='E4:2 E4 F#4 D4 | E4 F#4:1 G4 F#4:2 D4 | E4 F#4:1 G4 F#4:2 E4 | D4 E4 A3 F#4 | F#4 F#4 G4 A4 | A4 G4 F#4 E4 | D4 D4 E4 F#4 | E4:3 D4:1 D4:4',
 odL1='D3:2 A3 D3 A3 | A2 E3 C#3 E3 | B2 F#3 G2 D3 | A2 E3 A2 E3 | D3 A3 D3 A3 | A2 E3 C#3 E3 | B2 F#3 G2 D3 | A2 A2 D3:4',
 odL2='A2:2 E3 D3 A3 | A2 E3 D3 A3 | A2 E3 A#2 F#3 | B2 E3 A2 A2 | D3 A3 D3 A3 | A2 E3 C#3 E3 | B2 F#3 G2 D3 | A2 A2 D3:4';
const hoch=s=>s.replace(/([A-G][#b]?)(\d)/g,(_,n,o)=>n+(+o+1));
// Donauwalzer: Melodie, dazu als eigene Stimme die hellen Doppelschläge („so blau, so blau“)
const doA='D4 F#4 A4 | A4:3 | - | -:2 D4:1 | D4 F#4 A4 | A4:3 | - | -:2 C#4:1 | C#4 E4 B4 | B4:3 | - | -:2 C#4:1 | C#4 E4 B4 | B4:3 | - | -:2 D4:1 | D4 F#4 A4 | D5:3 | - | -:2 D4:1 | D4 F#4 A4 | D5:3 | - | -:2 E4:1 | E4 G4 B4 | B4:3 | B4:1 G#4 A4 | F#5:3 | F#5:2 D5:1 | F#4:2 E4:1 | B4:2 A4:1',
 hell=(a,b)=>`-:3 | -:2 ${a}:1 | ${a} - ${b} | ${b} -:2`,
 doH=[hell('F#5+A5','D5+F#5'),hell('F#5+A5','E5+G5'),hell('G5+B5','E5+G5'),hell('G5+B5','D5+F#5'),hell('F#5+D6','F#5+A5'),'-:3 | -:2 F#5+D6:1 | G5+D6 - G5+B5 | G5+B5 -:2',mal(7,'-:3')].join(' | '),
 doB='C#6:1 B5 B5 | - B5 A#5 | A#5 B5 B5 | - E5 E5 | F#5:2 E5:1 | - E5 E5 | B5:2 A5:1 | - D6 C#6 | C#6 B5 B5 | - B5 C#6 | E6 D6 D6 | - G#5 B5 | B5:2 A5:1 | G#5:1.5 F#5:.5 D5 B4 | F#5 F#5 F#5:1 E5',
 okt=s=>s.replace(/([A-G]#?)(\d)/g,(_,n,o)=>n+o+'+'+n+(+o+1)),
 doL='D D D D D D A A A A A A A A D D D D D D D D G G Em Em Em DA DA A A',doM='E7 E7 E7 E7 Ad Ad Ad Ad E7 E7 E7 E7 Ad E7 E7';
const meA='D5:2 G4:1 A4 B4 C5 | D5:2 G4 G4 | E5 C5:1 D5 E5 F#5 | G5:2 G4 G4 | C5 D5:1 C5 B4 A4 | B4:2 C5:1 B4 A4 G4',
 meB='B5:2 G5:1 A5 B5 G5 | A5:2 D5:1 E5 F#5 D5 | G5:2 E5:1 F#5 G5 D5 | C#5:2 B4:1 C#5 A4:2 | A4:1 B4 C#5 D5 E5 F#5 | G5:2 F#5 E5 | F#5 A4 C#5 | D5:6 | D5:2 G4:1 F#4 G4:2 | E5 G4:1 F#4 G4:2 | D5 C5 B4 | A4:1 G4 F#4 G4 A4:2 | D4:1 E4 F#4 G4 A4 B4 | C5:2 B4 A4 | B4:1 D5 G4:2 F#4 | G4:6',
 meLA='G3+B3+D4:4 A3:2 | B3:6 | C4 | B3 | A3 | G3 | D4:2 B3 G3 | D4 D3:1 C4 B3 A3 | B3:4 A3:2 | G3 B3 G3 | C4:6 | B3:2 C4:1 B3 A3 G3 | A3:4 F#3:2 | G3:4 B3:2 | C4 D4 D3 | G3:4 G2:2',
 meLB='G3:6 | F#3 | E3:2 G3 E3 | A3:4 A2:2 | A3:6 | B3:2 D4 C#4 | D4 F#3 A3 | D4 D3 C4 | B3:4 B3:2 | C4:4 C4:2 | B3 A3 G3 | D4:4 -:2 | D3:4 F#3:2 | E3 G3 F#3 | G3 B2 D3 | G3 D3 G2',
 meR=meA+' | F#4:2 G4:1 A4 B4 G4 | A4:6 | '+meA+' | A4:2 B4:1 A4 G4 F#4 | G4:6';
const tuA='C5:2 - D5:1 C5 B4 C5 | E5:2 - F5:1 E5 D#5 E5 | B5 A5 G#5 A5 B5 A5 G#5 A5',
 tu1=tuA+' | C6:4 A5:2 C6 | B5 F#5+A5 E5+G5 F#5+A5 | B5 F#5+A5 E5+G5 F#5+A5 | B5 F#5+A5 E5+G5 D#5+F#5',
 tu2='E5+G5:2 E5+G5 A5:1 G5 F5 E5 | B4+D5:4 C5+E5:2 D5+F5 | E5+G5 E5+G5 A5:1 G5 F5 E5 | B4+D5:4 A4+C5:2 B4+D5 | C5+E5 C5+E5 F5:1 E5 D5 C5 | G#4+B4:4 A4+C5:2 B4+D5 | C5+E5 C5+E5 F5:1 E5 D5 C5 | G#4+B4:4 B4:1 A4 G#4 A4 | '+tuA+' | C6:4 A5:2 B5 | C6 B5 A5 G#5 | A5 E5 F5 D5 | C5:4 B4:3 A4:1',
 am='A2:2 C4+E4 C4+E4 C4+E4',em='E3:2 B3+E4 B3+E4 B3+E4',
 tuL1=`${am} | ${am} | A3:2 C4+E4 A3 C4+E4 | ${am} | ${em} | ${em} | E3:2 B3+E4 B2 B3`,
 tuL2=`C3:2 C4 E3 E4 | G3:4 - | C3:2 C4 E3 E4 | G3:4 - | A2:2 A3 C3 C4 | E3:4 - | A2:2 A3 C3 C4 | E3:4 - | ${am} | ${am} | A3:2 C4+E4 A3 C4+E4 | F3 A3+D#4 A3+D#4 A3+D#4 | E3 A3+E4 D3 F3+B3 | C3 E3+A3 D3 F3+B3 | E3 A3+C4 E3 G#3+D4`;
const k1='C5:8 E5:4 G5 | B4:6 C5:1 D5 C5:4 - | A5:8 G5:4 C6',k1L='C4:2 G4 E4 G4 C4 G4 E4 G4 | D4 G4 F4 G4 C4 G4 E4 G4 | C4 A4 F4 A4 C4 G4 E4 G4',
 k2=' | G5:4 F5:2 E5:1 F5 E5:4 - | A4:2 B4:1 C5 D5 E5 F5 G5 A5 G5 F5 E5 D5 C5 B4 A4 | G4:2 A4:1 B4 C5 D5 E5 F5 G5 F5 E5 D5 C5 B4 A4 G4 | F4:2 G4:1 A4 B4 C5 D5 E5 F5 E5 D5 C5 B4 A4 G4 F4 | E4:2 F4:1 G4 A4 B4 C5 D5 E5 D5 C5 B4 A4 G4 F4 E4 | D4:2 E4:1 F4 G4 A4 B4 C#5 D5 A4 B4 C#5 D5 E5 F5 G5 | A5 B5 C6 B5 A5 G5 F5 E5 F5 G5 A5 G5 F5 E5 D5 C5 | B4:2 G5 E5 C5 D5 G5 E5 C5 | D5:4 B4+D5+G5 G4 - | ',
 k2L=' | B3 G4 D4 G4 C4 G4 E4 G4 | F4:4 - - F3+C4 | E3+C4 - - E3+C4 | D3+B3 - - D3+B3 | C3+C4 - - C3+E3 | F3+A3:16 | F3:6 G3:2 A3:6 F#3:2 | G2:1 B2 D3 G3 G2 C3 E3 G3 G2 B2 D3 G3 G2 C3 E3 G3 | G2:4 G3 G2 - | ';
const fr1='G#5:1 G#5 G#5 F#5:.5 E5 B5:3 B5:.5 A5',fr2='B5:1 A5:.5 G#5 A5:1 B5 C#6 B5:2 E5:1';
const kanon='F#5:2 E5 D5 C#5 | B4 A4 B4 C#5 | D5 C#5 B4 A4 | G4 F#4 G4 E4 | D4:1 F#4 A4 G4 F#4 D4 F#4 E4 | D4 B3 D4 A4 G4 B4 A4 G4 | F#4 D4 E4 C#5 D5 F#5 A5 A4 | B4 G4 A4 F#4 D4 D5 D5:1.5 C#5:.5 | D5 C#5 D5 D4 C#4 A4 E4 F#4 D4 D5 C#5 B4 C#5 F#5 A5 B5 | G5 F#5 E5 G5 F#5 E5 D5 C#5 B4 A4 G4 F#4 E4 G4 F#4 E4 | A5:1 F#5:.5 G5 A5:1 F#5:.5 G5 A5 A4 B4 C#5 D5 E5 F#5 G5 | F#5:1 D5:.5 E5 F#5:1 F#4:.5 G4 A4 B4 A4 G4 A4 F#4 G4 A4 | G4:1 B4:.5 A4 G4:1 F#4:.5 E4 F#4 E4 D4 E4 F#4 G4 A4 B4 | G4:1 B4:.5 A4 B4:1 C#5:.5 D5 A4 B4 C#5 D5 E5 F#5 G5 A5 | F#5:2 E5 D5 C#5 | B4 A4 B4 C#5';
const waA='E4:1 G4 | C5:2 B4:3 A4:1 | A4:2 G4 D4:1 E4 | F4:2 D4 D4:1 E4 | F4:4 D4:1 F4 | B4 A4 G4:2 B4 | C5:4 C4:1 C4 | C5:4 A4:1 F4 | G4:4 E4:1 C4 | F4:2 G4 A4 | G4:4 C4:1 C4 | C5:4 A4:1 F4 | G4:4 E4:1 C4 | F4:2 E4 D4 | C4:4',
 waT='E4:1 E4 | G4:3 E4:1 E4:2 | G4:4 '+waA;
const la1='E4:3 G4:1 G4:4 | E4:3 D4:1 C4:4 | ',laM='A4:3 C5:1 C5:4 | B4:2 G4 A4:4 | A4:2 C5 B4 G4 | A4:8',laB='F3:2 C4 A3 C4 | G3 D4 A3 C4 | F3 C4 G3 D4 | A3 E4 C4 E4';

// tp = Schritte pro Minute, takt = Schritte pro Takt, auf = Auftakt, ped = Nachklang in Sekunden, hoch = Halbtöne, st = Stimmen [Lautstärke, Noten]
const STUECKE=[
 {k:'Wolfgang Amadeus Mozart',t:'Sonate C-Dur, KV 545',tp:416,takt:16,ped:.12,st:[[1,k1+k2+k1+' | G5:4 F5:2 E5:1 D5 C5:8'],[.5,k1L+k2L+k1L+' | B3 G4 D4 F4 C4:8']]},
 {k:'Ludwig van Beethoven',t:'Für Elise',tp:330,takt:6,auf:2,ped:.45,st:[[1,`E5:1 D#5 | ${elA} | A4:4 E5:1 D#5 | ${elA} | A4:2 -:1 B4 C5 D5 | E5:3 G4:1 F5 E5 | D5:3 F4:1 E5 D5 | C5:3 E4:1 D5 C5 | B4:2 -:1 E4 E5 - | - E5 E6 - - D#5 | E5 - - D#5 E5 D#5 | ${elA} | A4:6`],
  [.6,`-:2 | ${elL} | A2:1 E3 A3 -:3 | ${elL} | A2:1 E3 A3 -:3 | C3:1 G3 C4 -:3 | G2:1 G3 B3 -:3 | A2:1 E3 A3 -:3 | E2:1 E3 E4 -:3 | -:6 | - | ${elL} | A2:1 E3 A3:4`]]},
 {k:'Johann Strauss (Sohn)',t:'An der schönen blauen Donau',tp:160,takt:3,auf:1,ped:.15,st:[[1.2,`D4:1 | ${doA} | D4 D6 C#6 | ${doB} | A4 D6 C#6 | ${doB} | A4:2 D4+D5:1 | ${okt(doA)} | D4+D5:3`],
  [.65,`-:1 | ${doH} | -:3 | ${mal(32,'-:3')} | ${doH} | -:3`],[.4,`-:1 | ${walzer(doL+' D '+doM+' Ad '+doM+' Ad '+doL)} | D3+F#3+A3:3`]]},
 {k:'Johann Sebastian Bach',t:'Präludium C-Dur, BWV 846',tp:264,takt:16,ped:.5,st:[
  [.85,bach.map(t=>`-:2 ${t.slice(2).join(':1 ')} ${t.slice(2).join(' ')} - - ${t.slice(2).join(' ')} ${t.slice(2).join(' ')}`).join(' | ')+' | -:2 F3:1 A3 C4 F4 C4 A3 C4 A3 F3 A3 F3 D3 F3 D3 | -:2 G4:1 B4 D5 F5 D5 B4 D5 B4 G4 B4 D4 F4 E4 D4 | E4+G4+C5:16'],
  [.7,bach.map(t=>`${t[0]}:8 ${t[0]}`).join(' | ')+' | C2:16 | C2 | C2+C3'],[.6,bach.map(t=>`-:1 ${t[1]}:7 -:1 ${t[1]}:7`).join(' | ')+' | -:1 C3:15 | -:1 B2:15 | -:16']]},
 {k:'Ludwig van Beethoven',t:'Ode an die Freude',tp:232,takt:8,ped:.2,st:[[1,`${odA} | ${odB} | ${hoch(odA)} | ${hoch(odB)}`],[.55,`${odL1} | ${odL2} | ${odL1} | ${odL2}`]]},
 {k:'Johann Pachelbel',t:'Kanon in D-Dur',tp:126,takt:8,ped:.35,st:[[.7,mal(9,'D3:2 A2 B2 F#2 | G2 D2 G2 A2')+' | D2+D3:8'],[.9,mal(2,'-:8')+' | '+kanon+' | D5:8'],[.55,mal(4,'-:8')+' | '+kanon.split(' | ').slice(0,14).join(' | ')+' | F#4:8']]},
 {k:'Wolfgang Amadeus Mozart',t:'Türkischer Marsch',tp:400,takt:8,auf:4,ped:.06,st:[[1,`B4:1 A4 G#4 A4 | ${tu1} | E5:4 B4:1 A4 G#4 A4 | ${tu1} | E5:4 C5+E5:2 D5+F5 | ${tu2} | A4:4 C5+E5:2 D5+F5 | ${tu2} | A4:8`],
  [.5,`-:4 | ${tuL1} | E3:4 - | ${tuL1} | E3:4 - | ${tuL2} | A2:4 - | ${tuL2} | A2+A3:8`]]},
 {k:'Christian Petzold (früher Bach)',t:'Menuett G-Dur',tp:236,takt:6,ped:.12,st:[[1,mal(2,meR)+' | '+mal(2,meB)],[.6,mal(2,meLA)+' | '+mal(2,meLB)]]},
 {k:'Antonio Vivaldi',t:'Der Frühling',tp:200,takt:8,auf:1,ped:.12,st:[[1,'E5:1 | '+[mal(2,`${fr1} | ${fr1} | G#5:1 A5:.5 B5 A5:1 G#5 F#5:3 E5:1`),mal(2,`${fr2} | ${fr2} | C#6:1 B5 A5 G#5 F#5:.5 E5 F#5:2 E5:1`)].join(' | ')+' | E5:8'],
  [.55,'-:1 | '+[mal(2,'E3:1 B3 E4 B3 E3 B3 E4 B3 | E3 B3 E4 B3 E3 B3 E4 B3 | E3 B3 A3 E3 B2 F#3 B3 -'),mal(2,'E3:1 B3 A3 E3 A3 E3 G#3 B3 | E3 B3 A3 E3 A3 E3 G#3 B3 | A3 E3 F#3 G#3 B2 F#3 B3 -')].join(' | ')+' | E3+B3:8']]},
 {k:'Johannes Brahms',t:'Wiegenlied',tp:150,takt:6,auf:2,ped:.6,hoch:3,klang:'uhr',st:[[1,`${waT} ${waT}`],[.5,'-:2 | '+[1,2].map(i=>`${mal(3,'C3:2 G3 C4')} | C3 G3 C4 | ${mal(3,'G2:2 F3 B3')} | C3 G3 C4 | F3 A3 C4 | C3 G3 C4 | G2 F3 B3 | C3 G3 C4 | F3 A3 C4 | C3 G3 C4 | G2 F3 B3 | `+(i<2?'C3 G3 C4':'C3+G3:4')).join(' | ')]]},
 {k:'Antonín Dvořák',t:'Largo aus der Sinfonie „Aus der Neuen Welt“',tp:112,takt:8,ped:.6,hoch:1,st:[[1,`${la1}D4:3 E4:1 G4:3 E4:1 | D4:8 | ${la1}D4:2 E4 D4:3 C4:1 | C4:8 | ${laM} | ${laM} | ${la1}D4:3 E4:1 G4:3 E4:1 | D4:8 | E4:3 G4:1 G4:4 | C5:3 D5:1 E5:4 | D5:2 C5 D5 A4 | C5:8`],
  [.5,`C3:2 G3 E3 G3 | C3 G3 A2 E3 | G2 D3 B2 D3 | G2 D3 B2 G2 | C3 G3 E3 G3 | C3 G3 A2 E3 | G2 D3 G2 F3 | C3 G3 C3:4 | ${laB} | ${laB} | C3:2 G3 E3 G3 | C3 G3 A2 E3 | G2 D3 B2 D3 | G2 D3 B2 G2 | C3 G3 E3 G3 | A2 E3 C3 E3 | F2 C3 F2 C3 | C3+G3+E4:8`]]}];

const HT={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
const midi=n=>{const m=/^([A-G])([#b]?)(\d)$/.exec(n);if(!m)throw Error('Note '+n);return 12*(+m[3]+1)+HT[m[1]]+(m[2]==='#'?1:m[2]?-1:0)};
function lies(s){let l=1,z=0;const out=[];for(const x of s.split(/[\s|]+/)){if(!x)continue;const [n,d]=x.split(':');if(d)l=+d;if(n!=='-')out.push([z,l,n.split('+').map(midi)]);z+=l}return {out,z}}
// Ein Stück als Liste [Beginn, Dauer, Tonhöhe, Lautstärke] in Sekunden. Der Schluss wird etwas langsamer.
function noten(p){
 const L=[],sek=60/p.tp,V=p.st.map(([v,s])=>[v,lies(s)]),z=Math.max(...V.map(x=>x[1].z)),r0=z-p.takt*2;
 const zeit=x=>sek*(x<=r0?x:x+.35*(x-r0)*(x-r0)/(z-r0)*.5);
 for(const [v,q] of V)for(const [a,d,ts] of q.out){
  const eins=((a-(p.auf||0))%p.takt+p.takt)%p.takt===0?1.12:1,b=zeit(a),e=zeit(a+d);
  ts.forEach((n,i)=>L.push([b,e-b+p.ped,n+(p.hoch||0),v*eins*(ts.length>1?.8:1)*(.94+.12*((a*7+i*3)%5)/5)]));
 }
 return {L:L.sort((a,b)=>a[0]-b[0]),ende:zeit(z)+1.5};
}

// ---------- Klang ----------
// Ein Ton wird aus Teiltönen berechnet. Jeder dritte Halbton genügt, die anderen spielt der Browser etwas schneller oder langsamer.
const SR=22050,KLANG={klavier:{len:3.2,teil:f=>{const T=[];for(let k=1;k<=12&&k*f<9500;k++)T.push([k*Math.sqrt(1+.0004*k*k),Math.abs(Math.sin(k*Math.PI/7.5))/Math.pow(k,1.25)*(f<200&&k<2?.8:1),(1.5+f/330)*(1+.35*(k-1))]);return T}},
 uhr:{len:2.6,teil:f=>[[1,1,2.2],[2,.18,3],[4.1,.22,7],[6.8,.07,14]].filter(x=>x[0]*f<9500)}};
function ton(ctx,klang,m){
 const f=440*Math.pow(2,(m-69)/12),K=KLANG[klang],n=Math.round(SR*K.len),b=ctx.createBuffer(1,n,SR),d=b.getChannelData(0);
 for(const [k,a,ab] of K.teil(f))for(const vs of klang==='klavier'?[.9994,1.0006]:[1]){
  // Schwingung ohne Sinus in der Schleife (schnell auch auf Tablets)
  const w=2*Math.PI*f*k*vs/SR,c=2*Math.cos(w);let y1=0,y2=-Math.sin(w)*a,h1=1,h2=.35;const q1=Math.exp(-ab*2.4/SR),q2=Math.exp(-ab*.6/SR);
  for(let i=0;i<n;i++){d[i]+=y1*(h1*.65+h2);const y=c*y1-y2;y2=y1;y1=y;h1*=q1;h2*=q2}
 }
 let mx=0;for(let i=0;i<n;i++){const x=Math.abs(d[i]);if(x>mx)mx=x}
 const an=SR*.004,aus=SR*.3;for(let i=0;i<n;i++)d[i]*=.5/mx*Math.min(1,i/an,(n-i)/aus);
 return b;
}
// Spielt in einen beliebigen AudioContext (auch OfflineAudioContext für Hörproben)
function engine(ctx,out){
 const aus=ctx.createGain(),tief=ctx.createBiquadFilter(),hall=ctx.createConvolver(),hg=ctx.createGain();
 tief.type='lowpass';tief.frequency.value=5200;hg.gain.value=.22;
 const n=Math.round(ctx.sampleRate*1.5),ir=ctx.createBuffer(2,n,ctx.sampleRate);
 for(let c=0;c<2;c++){const d=ir.getChannelData(c);let l=0;for(let i=0;i<n;i++){l+=.35*((Math.random()*2-1)-l);d[i]=l*Math.pow(1-i/n,3)}}
 hall.buffer=ir;tief.connect(aus);tief.connect(hall);hall.connect(hg);hg.connect(aus);aus.connect(out);
 const T={};
 return {aus,note(t,[,dauer,m,v],klang){
  const s=Math.round(m/3)*3,key=klang+s,b=T[key]||(T[key]=ton(ctx,klang,s)),q=ctx.createBufferSource(),g=ctx.createGain(),e=t+Math.min(dauer,2.8);
  q.buffer=b;q.playbackRate.value=Math.pow(2,(m-s)/12);g.gain.setValueAtTime(v*.42,t);g.gain.setValueAtTime(v*.42,e);g.gain.linearRampToValueAtTime(0,e+.16);
  q.connect(g);g.connect(tief);q.start(t);q.stop(e+.2);
 }};
}

// ---------- Live in der App ----------
const LAUT=[.25,.5,.9],LNAME=['leise','mittel','lauter'];
let ctx=null,E=null,timer=null,nr=Math.floor(Math.random()*STUECKE.length),S1=null,pos=0,t0=0,probe=-1;
// Hier wird gelernt oder gesprochen: keine Musik
const STILL=['quiz','lektion','mem','blitz','sort','word','pw'];
const ELTERN=['parent','preise','syncset','sicher','pwchg'];
const an=()=>!!P.parent&&!!P.kid&&snd;
function darf(){
 if(document.hidden||document.querySelector('.say.on'))return false;   // .say.on: die Stimme liest gerade vor
 if(probe>=0)return S.view==='parent';
 return an()&&!STILL.includes(S.view)&&!ELTERN.includes(S.view)&&!((S.view==='bau'||S.view==='besuchbau')&&window.cityTone&&cityTone.stumm());
}
function lade(i){nr=i;S1=noten(STUECKE[i]);pos=0}
function start(){
 if(timer||!ctx||ctx.state!=='running'||!darf())return;
 if(!S1)lade(nr);
 E=E||engine(ctx,ctx.destination);
 const t=ctx.currentTime;E.aus.gain.cancelScheduledValues(t);E.aus.gain.setValueAtTime(0,t);E.aus.gain.linearRampToValueAtTime(LAUT[P.laut],t+.8);
 t0=t+.15-(pos<S1.L.length?S1.L[pos][0]:0);   // nach einer Pause geht es an derselben Stelle weiter
 timer=setInterval(plan,200);plan();
}
function plan(){
 if(!darf()){stop();return}
 const t=ctx.currentTime;if(t-t0>(pos<S1.L.length?S1.L[pos][0]:0)+.5&&pos<S1.L.length)t0=t+.05-S1.L[pos][0];   // Gerät war beschäftigt: nichts überspringen
 while(pos<S1.L.length&&t0+S1.L[pos][0]<t+1.2){const x=S1.L[pos++];E.note(Math.max(t,t0+x[0]),x,STUECKE[nr].klang||'klavier')}
 if(pos>=S1.L.length&&t>t0+S1.ende){if(probe>=0){probe=-1;stop();if(S.view==='parent')render();return}lade((nr+1)%STUECKE.length);t0=t+3}
}
// Schnell ausblenden. Schon geplante Töne (gut eine Sekunde) hängen am alten Ausgang und verstummen mit.
function stop(){
 if(!timer)return;clearInterval(timer);timer=null;
 const t=ctx.currentTime,a=E.aus;a.gain.cancelScheduledValues(t);a.gain.setTargetAtTime(0,t,.09);setTimeout(()=>a.disconnect(),900);E=null;
 while(pos>0&&t0+S1.L[pos-1][0]>t)pos--;   // noch nicht gehörte Töne kommen beim Weiterspielen
}
const pruefen=()=>{if(probe>=0&&S.view!=='parent'){probe=-1;S1=null}darf()?start():stop()};
// Browser erlauben Ton erst nach einem Tippen
function tipp(){
 if(!P.parent&&probe<0)return;
 if(!ctx){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;ctx=new C()}
 if(ctx.state==='running')pruefen();else ctx.resume().then(pruefen,()=>{});
}
document.addEventListener('click',tipp);
document.addEventListener('visibilitychange',pruefen);
setInterval(()=>{if(ctx)pruefen()},400);   // Seitenwechsel und Vorlesen bemerken

window.Musik={
 STUECKE,lies,noten,engine,spielt:()=>timer?STUECKE[nr].t:'',
 an:()=>!!P.parent&&!!P.kid,elternAn:()=>!!P.parent,
 // Knopf für die Kinder auf dem Startbild (null, wenn die Eltern die Musik ausgeschaltet haben)
 knopf(){return P.parent?btn(P.kid?'🎵 Musik an':'🎵 Musik aus',()=>{P.kid=P.kid?0:1;saveP();render()}):null},
 // Teil der Elterneinstellung, steht im Fenster „Musik und Geräusche“
 eltern(){
  const zeile=(t,f)=>btn(t,f,'row');
  const out=[h('p',{style:'margin-top:20px'},h('b',{textContent:'Klassische Musik'})),
   h('p',{className:'mut',textContent:'Leise Klaviermusik in der Stadt und in den Menüs. Bei Aufgaben, Lektionen und beim Vorlesen ist sie still. Die Kinder können sie auf dem Startbild ausschalten.'}),
   h('div',{className:'list'},zeile(P.parent?'Klassische Musik: an':'Klassische Musik: aus',()=>{P.parent=P.parent?0:1;probe=-1;saveP();render()}),
    zeile('Lautstärke: '+LNAME[P.laut],()=>{P.laut=(P.laut+1)%3;saveP();if(timer)E.aus.gain.setTargetAtTime(LAUT[P.laut],ctx.currentTime,.1);render()})),
   h('p',{className:'mut',textContent:'Zum Anhören antippen:',style:'margin-top:16px'})];
  out.push(h('div',{className:'list'},...STUECKE.map((s,i)=>{const b=h('button',{type:'button',className:'row',onclick:()=>{stop();if(probe===i){probe=-1;S1=null}else{probe=i;lade(i)}render()}},h('span',{},h('b',{textContent:s.t}),h('br'),h('span',{className:'mut klein',textContent:s.k})),sym(probe===i?'square':'play'));b.setAttribute('aria-label',(probe===i?'Stopp: ':'Anhören: ')+s.t);return b})));
  return out;
 }
};
})();
