// Bausteinfigur: jedes Kind gestaltet seine eigene Spielfigur aus Bausteinen.
// Teile werden mit Sternen freigeschaltet. Die Sterne werden dabei NICHT verbraucht:
// es zählt die höchste Sternzahl, die ein Kind je erreicht hat.
(function(){
const st=document.createElement('style');
st.textContent=`.fbox{display:flex;gap:12px;align-items:center;justify-content:center;background:var(--card);border-radius:18px;padding:10px;margin:10px 0}
.fbox .big svg{display:block;width:150px;height:auto;border-radius:14px}
.flib{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px;margin-top:14px}.flib button{padding:6px;display:flex;flex-direction:column;align-items:center;gap:4px;font-weight:700;font-size:.95rem}
.flib .fl svg{display:block;width:100%;max-width:120px;height:auto;border-radius:10px}
.fstrip{display:flex}.fstrip span{width:38px;height:38px;border-radius:50%;overflow:hidden;border:2px solid var(--card);margin-left:-10px;flex:none}.fstrip svg{width:100%;height:100%;display:block}
.subj .pri{flex:1}
.ftabs{display:flex;gap:6px;overflow-x:auto;padding:4px 0 8px;scrollbar-width:thin}.ftabs button{flex:none;padding:8px 12px;min-height:44px;font-size:.95rem}
.ftabs .on,.fsw .on{border-color:var(--acc);box-shadow:0 0 0 2px var(--acc)}
.fgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:8px}
.fgrid button{padding:4px;min-height:0;display:flex;flex-direction:column;align-items:center;font-size:.8rem;line-height:1.15}
.fgrid button.on{border-color:var(--acc);box-shadow:0 0 0 2px var(--acc)}.fgrid button>div svg{width:70px;height:70px;display:block}
.fgrid.kit{grid-template-columns:repeat(auto-fill,minmax(118px,1fr))}.fgrid.kit button>div svg{width:104px;height:130px;border-radius:10px}.fgrid button:disabled{opacity:.45}.fgrid .lk{color:var(--star);font-weight:700}
.fsw{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 12px}.fsw button{width:40px;height:40px;min-height:0;padding:0;border-radius:50%;font-size:.8rem}
.fsw button:disabled{opacity:.35}.fnew{background:var(--card);border:2px solid var(--star);border-radius:14px;padding:10px 12px;margin:10px 0}`;
document.head.append(st);

const K='#1b1b1b';
// ---------- Farben ----------
const COL=[['#e53935','Rot'],['#fb8c00','Orange'],['#fdd835','Gelb'],['#43a047','Grün'],['#00acc1','Türkis'],['#1e88e5','Blau'],['#3949ab','Dunkelblau'],['#8e24aa','Lila'],['#ec407a','Pink'],['#6d4c41','Braun'],['#fafafa','Weiß'],['#9e9e9e','Grau'],['#263238','Schwarz'],['#90caf9','Eisblau',60],['#c0c9d4','Silber',100],['#e3b23c','Gold',200]];
const SKIN=[['#ffd23f','Baustein-Gelb'],['#f6d1b3','Hell'],['#e0ac69','Mittel'],['#c68642','Gebräunt'],['#8d5524','Dunkel'],['#5c3a21','Sehr dunkel'],['#7ed957','Alien-Grün',150],['#6ec6ff','Alien-Blau',250]];
const HAIRC=[['#5a3a1e','Braun'],['#1d1d1d','Schwarz'],['#f2d16b','Blond'],['#c4532a','Rot'],['#b0b0b0','Grau'],['#2f7de1','Blau',50],['#ff7ac8','Pink',80],['#44c767','Grün',120],['#8e24aa','Lila',60],['#fb8c00','Orange',70],['#fafafa','Weiß',90],['#00bcd4','Türkis',140],['#e3b23c','Gold',300]];

// ---------- Hilfen ----------
function sh(c,f){const n=parseInt(c.slice(1),16);let r=n>>16,g=(n>>8)&255,b=n&255;const m=x=>Math.max(0,Math.min(255,Math.round(f<0?x*(1+f):x+(255-x)*f)));return '#'+((1<<24)|(m(r)<<16)|(m(g)<<8)|m(b)).toString(16).slice(1)}
const lum=c=>{const n=parseInt(c.slice(1),16);return((n>>16)*.3+((n>>8)&255)*.59+(n&255)*.11)/255};
const on=c=>lum(c)>.6?'#263238':'#fafafa'; // gut lesbare Farbe auf c
const lx=y=>44-(y-74)/6,rx=y=>76+(y-74)/6; // Rumpf-Kanten
const tz=(y1,y2,f,a='')=>`<path d="M${lx(y1)} ${y1}L${rx(y1)} ${y1}L${rx(y2)} ${y2}L${lx(y2)} ${y2}Z" fill="${f}" ${a}/>`;
const star=(x,y,r,f,a='')=>{let p='';for(let i=0;i<10;i++){const rr=i%2?r*.45:r,w=Math.PI/5*i-Math.PI/2;p+=(i?'L':'M')+(x+rr*Math.cos(w)).toFixed(1)+' '+(y+rr*Math.sin(w)).toFixed(1)}return `<path d="${p}Z" fill="${f}" ${a}/>`};
const N='stroke="none"';
const rnd=i=>{const x=Math.sin(i*12.9898+7.233)*43758.5453;return x-Math.floor(x)};

// ---------- Teile ----------
// [id, Name, Sterne zum Freischalten]
const FACE=[['smile','Lächeln',0],['grin','Grinsen',0],['wink','Zwinkern',10],['wow','Staunen',20],['freck','Sommersprossen',30],['tongue','Zunge raus',40],['brave','Mutig',60],['beard','Bart',80],['stache','Schnurrbart',100],['vamp','Vampir',200],['robo','Roboter',300],['cheeks','Rote Bäckchen',5],['laugh','Lachen',15],['sleepy','Müde',25],['cool','Cool',45],['fan','Fan-Schminke',90],['clown','Clownsnase',110],['goatee','Spitzbart',120],['cat','Katzengesicht',140],['curlstache','Zwirbelbart',180],['sparkle','Glitzeraugen',220],['wizbeard','Zauberbart',260]];
const HAIR=[['none','Glatze',0],['short','Kurz',0],['side','Seitenscheitel',0],['long','Lang',10],['ponytail','Pferdeschwanz',15],['pigtail','Zöpfe',20],['cap','Kappe',25],['spiky','Stachelig',35],['beanie','Wollmütze',45],['curly','Locken',55],['party','Partyhut',70],['bunny','Hasenohren',90],['chef','Kochmütze',110],['cowboy','Cowboyhut',130],['pirate','Piratenhut',160],['knight','Ritterhelm',190],['viking','Wikingerhelm',230],['wizard','Zauberhut',280],['crown','Krone',350],['astro','Raumhelm',450],['fire','Feuerhaare','streak3'],['grad','Doktorhut','fleiss'],
 ['bob','Bob',5],['messy','Strubbelig',10],['topbun','Dutt',20],['headband','Stirnband',20],['afro','Afro',30],['catears','Katzenohren',30],['braids','Flechtzöpfe',40],['flower','Blumenkranz',40],['buns','Zwei Dutts',45],['mohawk','Irokese',50],['beret','Baskenmütze',50],['hardhat','Bauhelm',60],['wavy','Lange Wellen',60],['headphones','Kopfhörer',90],['vlong','Sehr lang',100],['clown','Clownsperücke',110],['tophat','Zylinder',120],['fireh','Feuerwehrhelm',140],['tiara','Diadem',150],['unicorn','Einhorn-Horn',160],['detective','Detektivmütze',170],['rainbow','Regenbogen-Perücke',200],['ninja','Ninja-Kapuze',200],['antenna','Roboter-Antennen',250],['dragonhelm','Drachenhelm',300],['darkhelm','Raumritter-Helm',380]];
const TOP=[['plain','Einfarbig',0],['stripes','Streifen',0],['star','Stern',5],['heart','Herz',10],['shirt','Hemd',20],['hoodie','Kapuzenpulli',30],['jersey','Trikot',40],['planet','Planet',55],['suit','Anzug',75],['bolt','Superheld',100],['pirate','Pirat',130],['knight','Rüstung',170],['robe','Zaubermantel',220],['space','Raumanzug',300],['rainbow','Regenbogen',400],['medal','Medaille','streak7'],
 ['overall','Latzhose',25],['hawaii','Hawaiihemd',35],['sailor','Matrosenhemd',50],['vest','Warnweste',60],['tux','Smoking',90],['chefj','Kochjacke',90],['doc','Arztkittel',110],['schoolrobe','Zauberschul-Robe',120],['firej','Feuerwehrjacke',150],['rock','Lederjacke',160],['detect','Trenchcoat',170],['skel','Skelett',190],['ninja','Ninja-Anzug',200],['pirate2','Kapitänsjacke',230],['ice','Eiskristall',250],['robot','Roboter-Brust',260],['leather','Drachenreiter-Weste',280],['royal','Königsgewand',330],['darkarmor','Raumritter-Rüstung',400]];
const LEGS=[['plain','Einfarbig',0],['shorts','Kurze Hose',0],['belt','Mit Gürtel',10],['jeans','Flicken',25],['track','Sporthose',40],['two','Zweifarbig',60],['skirt','Rock',80],['knight','Beinschienen',170],['cargo','Cargohose',20],['stripes','Ringelhose',30],['sash','Kampfgürtel',40],['stars','Sternen-Hose',70],['check','Karorock',90],['utility','Heldengürtel',110],['robe','Lange Robe',120],['gown','Langes Kleid',150],['fire','Feuerwehrhose',150],['ninja','Ninja-Hose',200],['robot','Roboter-Beine',260],['space','Raumanzug-Hose',300],['armor','Panzer-Beine',380]];
const SHOE=[['plain','Schuhe',0],['sneak','Turnschuhe',0],['boots','Stiefel',20],['sandal','Sandalen',35],['flip','Schwimmflossen',120],['rocket','Raketenschuhe',400],['bolt','Blitz-Schuhe','inarow'],['studs','Fußballschuhe',30],['slip','Hasen-Puschen',40],['roller','Rollschuhe',90],['clown','Clownsschuhe',110],['skates','Schlittschuhe',150],['firebt','Feuerwehrstiefel',150],['tabi','Ninja-Schuhe',200],['curl','Zauberschuhe',220],['glass','Glitzerschuhe',250],['robot','Roboterfüße',260],['moon','Mondstiefel',300],['armor','Panzerstiefel',380]];
const EYES=[['none','Nichts',0],['glasses','Brille',0],['sun','Sonnenbrille',20],['mask','Heldenmaske',90],['goggle','Taucherbrille',120],['patch','Augenklappe',150],['mono','Monokel',250],['starg','Sternbrille','perfect'],['square','Eckige Brille',10],['round','Nickelbrille',30],['heart','Herzbrille',60],['threed','3D-Brille',80],['medmask','Mundschutz',100],['ski','Skibrille',110],['pilot','Fliegerbrille',140],['ninja','Ninja-Tuch',200],['ball','Ballmaske',240],['visor','Cyber-Visier',330]];
const HAND=[['none','Nichts',0],['book','Buch',0],['pencil','Stift',5],['ice','Eis',15],['magni','Lupe',30],['balloon','Luftballon',45],['racket','Schläger',65],['flag','Fahne',85],['fish','Angel',110],['shield','Schild',140],['sword','Schwert',180],['wand','Zauberstab',240],['cup','Pokal',500],['map','Landkarte','explorer'],
 ['spoon','Kochlöffel',20],['flower','Blumenstrauß',25],['brush','Pinsel',35],['umbrella','Regenschirm',45],['pan','Bratpfanne',60],['hammer','Hammer',60],['mic','Mikrofon',80],['wand2','Holzzauberstab',100],['docbag','Arztkoffer',110],['lantern','Laterne',140],['ext','Feuerlöscher',150],['bow','Bogen',160],['guitar','Gitarre',170],['shuriken','Wurfstern',200],['telescope','Fernrohr',230],['icewand','Eiszepter',250],['torch','Fackel',280],['staff','Zauberstab mit Kugel',300],['scepter','Zepter',330],['esword','Energieschwert',420]];
const BACK=[['none','Nichts',0],['bag','Rucksack',0],['cape','Umhang',50],['quiver','Köcher',150],['wings','Flügel',300],['jet','Raketenrucksack',450],['gold','Goldumhang','streak14'],['starcape','Sternenumhang','level10'],['shell','Schildkrötenpanzer',120],['tank','Atemluftflasche',150],['bat','Fledermausflügel',190],['fairy','Feenflügel',200],['katana','Schwert auf dem Rücken',210],['icecape','Eisumhang',250],['tail','Drachenschwanz',260],['royal','Königsmantel',330],['dragonw','Drachenflügel',360]];
const PET=[['none','Nichts',0],['ball','Fußball',10],['bball','Basketball',25],['cat','Katze',50],['dog','Hund',75],['mouse','Maus',100],['turtle','Schildkröte',150],['owl','Eule',220],['dino','Dino',320],['frog','Frosch',35],['bunny','Hase',60],['hamster','Hamster',80],['parrot','Papagei',130],['fox','Fuchs',170],['bat','Fledermaus',190],['penguin','Pinguin',200],['snowman','Schneemann',240],['robodog','Roboterhund',280],['dragon','Drache',350],['unicorn','Einhorn',400],['alien','Mini-Alien',450]];
const BG=[['plain','Einfarbig',0],['dots','Punkte',0],['stars','Sterne',40],['meadow','Wiese',100],['rainbow','Regenbogen',200],['space','Weltall',300],['pitch','Fußballplatz',60],['forest','Wald',90],['sea','Meer',130],['castle','Burg',150],['city','Stadt bei Nacht',180],['snow','Schneelandschaft',220],['stage','Bühne',260],['volcano','Vulkan',320]];
const NECK=[['none','Nichts',0],['tie','Krawatte',10],['bow','Fliege',15],['scarf','Ringelschal',20],['kerchief','Halstuch',30],['whistle','Trillerpfeife',50],['lei','Blumenkette',70],['pearls','Perlenkette',90],['cam','Kamera',120],['ruff','Rüschenkragen',150],['chain','Goldkette',200]];
const GLOVE=[['none','Nichts',0],['gloves','Handschuhe',10],['mitts','Fäustlinge',20],['oven','Ofenhandschuhe',60],['boxing','Boxhandschuhe',80],['hero','Heldenhandschuhe',100],['paws','Tatzen',150],['robot','Roboterklauen',260],['armor','Panzerhandschuhe',300]];

// ---------- Länder-Trikots: eigene Trikots in Landesfarben mit kleiner Flagge (keine Wappen, Logos oder Hersteller-Designs) ----------
const FLx=(u,y)=>lx(y)+(rx(y)-lx(y))*u; // Punkt auf dem Rumpf: u=0 links, u=1 rechts
const FLAG={
 h:(...c)=>(x,y,w,hh)=>c.map((f,i)=>`<rect x="${x}" y="${(y+hh*i/c.length).toFixed(2)}" width="${w}" height="${(hh/c.length+.05).toFixed(2)}" fill="${f}"/>`).join(''),
 v:(...c)=>(x,y,w,hh)=>c.map((f,i)=>`<rect x="${(x+w*i/c.length).toFixed(2)}" y="${y}" width="${(w/c.length+.05).toFixed(2)}" height="${hh}" fill="${f}"/>`).join(''),
 nord:(b,f,i)=>(x,y,w,hh)=>`<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="${b}"/><rect x="${x+w*.28}" y="${y}" width="${w*.16}" height="${hh}" fill="${f}"/><rect x="${x}" y="${y+hh*.38}" width="${w}" height="${hh*.24}" fill="${f}"/>`+(i?`<rect x="${x+w*.32}" y="${y}" width="${w*.08}" height="${hh}" fill="${i}"/><rect x="${x}" y="${y+hh*.44}" width="${w}" height="${hh*.12}" fill="${i}"/>`:''),
 cross:(b,f)=>(x,y,w,hh)=>`<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="${b}"/><rect x="${x+w*.42}" y="${y}" width="${w*.16}" height="${hh}" fill="${f}"/><rect x="${x}" y="${y+hh*.38}" width="${w}" height="${hh*.24}" fill="${f}"/>`,
 swiss:(x,y,w,hh)=>`<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="#d52b1e"/><rect x="${x+w/2-.9}" y="${y+hh/2-2.6}" width="1.8" height="5.2" fill="#fff"/><rect x="${x+w/2-2.6}" y="${y+hh/2-.9}" width="5.2" height="1.8" fill="#fff"/>`,
 es:(x,y,w,hh)=>`<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="#c60b1e"/><rect x="${x}" y="${y+hh/4}" width="${w}" height="${hh/2}" fill="#ffc400"/>`,
 pt:(x,y,w,hh)=>`<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="#da291c"/><rect x="${x}" y="${y}" width="${w*.4}" height="${hh}" fill="#046a38"/><circle cx="${x+w*.4}" cy="${y+hh/2}" r="${hh*.22}" fill="#ffe900"/>`,
 jp:(x,y,w,hh)=>`<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="#fff"/><circle cx="${x+w/2}" cy="${y+hh/2}" r="${hh*.3}" fill="#bc002d"/>`,
 br:(x,y,w,hh)=>`<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="#009b3a"/><path d="M${x+w/2} ${y+.7}L${x+w-.8} ${y+hh/2}L${x+w/2} ${y+hh-.7}L${x+.8} ${y+hh/2}Z" fill="#fedf00"/><circle cx="${x+w/2}" cy="${y+hh/2}" r="${hh*.24}" fill="#002776"/>`,
 ar:(x,y,w,hh)=>FLAG.h('#74acdf','#fff','#74acdf')(x,y,w,hh)+`<circle cx="${x+w/2}" cy="${y+hh/2}" r="${hh*.12}" fill="#f6b40e"/>`,
 us:(x,y,w,hh)=>FLAG.h('#b22234','#fff','#b22234','#fff','#b22234','#fff','#b22234')(x,y,w,hh)+`<rect x="${x}" y="${y}" width="${w*.42}" height="${hh*.54}" fill="#3c3b6e"/>`,
 tr:(x,y,w,hh)=>`<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="#e30a17"/><circle cx="${x+w*.38}" cy="${y+hh/2}" r="${hh*.27}" fill="#fff"/><circle cx="${x+w*.44}" cy="${y+hh/2}" r="${hh*.22}" fill="#e30a17"/>`+star(x+w*.63,y+hh/2,hh*.15,'#fff'),
 ma:(x,y,w,hh)=>`<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="#c1272d"/>`+star(x+w/2,y+hh/2+.2,hh*.3,'none','stroke="#006233" stroke-width=".7"'),
 hr:(x,y,w,hh)=>FLAG.h('#ff0000','#fff','#171796')(x,y,w,hh)+`<rect x="${x+w*.4}" y="${y+hh*.25}" width="${w*.2}" height="${hh*.4}" fill="#fff" stroke="#ff0000" stroke-width=".4"/>`,
 au:(x,y,w,hh)=>`<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="#012169"/>`+FLAG.cross('#012169','#c8102e')(x,y,w*.45,hh*.5)+star(x+w*.25,y+hh*.77,hh*.12,'#fff')+star(x+w*.75,y+hh*.3,hh*.1,'#fff')+star(x+w*.7,y+hh*.75,hh*.1,'#fff'),
 gb:(x,y,w,hh)=>FLAG.cross('#fff','#ce1124')(x,y,w,hh)
};
// [Kürzel, Land, Sterne, Trikotfarbe, Ärmel, Kragen/Bündchen, Nummernfarbe, Nummer, Muster, Flagge]
const NATL=[
 ['de','Deutschland',45,'#fafafa','#fafafa','#263238','#263238',13,{band:['#263238','#e53935','#fdd835']},FLAG.h('#000','#dd0000','#ffce00')],
 ['at','Österreich',50,'#e53935','#e53935','#fafafa','#fafafa',8,{},FLAG.h('#ed2939','#fff','#ed2939')],
 ['ch','Schweiz',55,'#d32f2f','#d32f2f','#fafafa','#fafafa',10,{},FLAG.swiss],
 ['br','Brasilien',60,'#fdd835','#fdd835','#2e7d32','#1a237e',10,{},FLAG.br],
 ['ar','Argentinien',70,'#fafafa','#8ec5ef','#263238','#263238',10,{vs:'#8ec5ef'},FLAG.ar],
 ['fr','Frankreich',80,'#1a237e','#1a237e','#e53935','#fafafa',10,{},FLAG.v('#002395','#fff','#ed2939')],
 ['it','Italien',90,'#1e6fd9','#1e6fd9','#fafafa','#fafafa',10,{},FLAG.v('#009246','#fff','#ce2b37')],
 ['es','Spanien',100,'#c62828','#c62828','#fdd835','#fdd835',9,{},FLAG.es],
 ['en','England',110,'#fafafa','#fafafa','#1a237e','#1a237e',9,{},FLAG.gb],
 ['nl','Niederlande',120,'#fb8c00','#fb8c00','#263238','#263238',4,{},FLAG.h('#ae1c28','#fff','#21468b')],
 ['pt','Portugal',130,'#b71c1c','#b71c1c','#1b5e20','#fdd835',7,{},FLAG.pt],
 ['hr','Kroatien',150,'#fafafa','#e53935','#1a237e','#1a237e',10,{check:'#e53935'},FLAG.hr],
 ['jp','Japan',160,'#1a3a8c','#1a3a8c','#fafafa','#fafafa',11,{},FLAG.jp],
 ['us','USA',170,'#fafafa','#fafafa','#1a237e','#1a237e',10,{band:['#1a237e','#c62828']},FLAG.us],
 ['mx','Mexiko',180,'#1b7a3a','#1b7a3a','#fafafa','#fafafa',14,{},FLAG.v('#006847','#fff','#ce1126')],
 ['be','Belgien',190,'#c62828','#c62828','#263238','#fdd835',7,{},FLAG.v('#000','#fdda24','#ef3340')],
 ['dk','Dänemark',200,'#c8102e','#c8102e','#fafafa','#fafafa',10,{},FLAG.nord('#c8102e','#fff')],
 ['se','Schweden',210,'#fdd835','#fdd835','#1565c0','#1565c0',9,{},FLAG.nord('#006aa7','#fecc00')],
 ['no','Norwegen',220,'#c62828','#c62828','#fafafa','#fafafa',9,{},FLAG.nord('#ba0c2f','#fff','#00205b')],
 ['pl','Polen',230,'#fafafa','#fafafa','#e53935','#e53935',9,{},FLAG.h('#fff','#dc143c')],
 ['tr','Türkei',240,'#e53935','#e53935','#fafafa','#fafafa',10,{},FLAG.tr],
 ['ma','Marokko',250,'#c62828','#c62828','#1b7a3a','#fafafa',7,{},FLAG.ma],
 ['ua','Ukraine',260,'#fdd835','#fdd835','#1565c0','#1565c0',7,{},FLAG.h('#0057b7','#ffd700')],
 ['pe','Peru',280,'#fafafa','#fafafa','#e53935','#263238',10,{sash:'#e53935'},FLAG.v('#d91023','#fff','#d91023')],
 ['au','Australien',300,'#fdd835','#fdd835','#1b7a3a','#1b7a3a',10,{},FLAG.au]];
const NAT={};for(const [id,name,s,c,sl,tr,nc,no,pat,fl] of NATL)NAT['nt_'+id]={name,s,c,sl,tr,nc,no,pat,fl};
const natOf=t=>NAT[t]||null;
function natTop(J){
 const P=pts=>`<path d="M${pts.map(([u,y])=>FLx(u,y).toFixed(1)+' '+y).join('L')}Z" `;
 let s='',p=J.pat;
 if(p.vs)for(let i=1;i<6;i+=2)s+=P([[i/6,74],[(i+1)/6,74],[(i+1)/6,122],[i/6,122]])+`fill="${p.vs}" ${N}/>`;
 if(p.check)for(let r=0;r<6;r++)for(let k=0;k<6;k++)if((r+k)%2===0){const y1=74+r*8,y2=y1+8;s+=P([[k/6,y1],[(k+1)/6,y1],[(k+1)/6,y2],[k/6,y2]])+`fill="${p.check}" ${N}/>`}
 if(p.sash)s+=P([[0,74],[.3,74],[1,108],[1,122],[.72,122],[0,86]])+`fill="${p.sash}" ${N}/>`;
 if(p.band)p.band.forEach((f,i)=>{s+=tz(88+i*3,91+i*3,f,N)});
 // Kragen, Saum, Flagge auf der Brust, Nummer
 s+=`<path d="M52 74L60 82L68 74" fill="none" stroke="${J.tr}" stroke-width="2.6"/>`+tz(118,122,J.tr,N);
 s+=`<g>${J.fl(64.5,79,10,6.6)}<rect x="64.5" y="79" width="10" height="6.6" fill="none" stroke="${K}" stroke-width=".6"/></g>`;
 const ny=p.band?112:110,big=J.no>9?16:18;
 s+=`<text x="60" y="${ny}" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="800" font-size="${big}" fill="${J.nc}" stroke="${lum(J.nc)>.6?'#263238':'#fafafa'}" stroke-width=".6" paint-order="stroke">${J.no}</text>`;
 return s;
}
TOP.push(...NATL.map(([id,name,st])=>['nt_'+id,'Trikot '+name,st]));

const CATS=[
 {id:'kit',name:'🎭 Kostüme',kit:true,crop:'-20 -8 160 200'},
 {id:'face',name:'🙂 Gesicht',items:FACE,col:'skin',pal:SKIN,cname:'Hautfarbe',crop:'26 22 68 56'},
 {id:'hair',name:'💇 Haare & Hut',items:HAIR,col:'hairC',pal:HAIRC,cname:'Haarfarbe',crop:'14 -6 92 90'},
 {id:'eyes',name:'👓 Brille',items:EYES,crop:'26 22 68 56'},
 {id:'top',name:'👕 Oberteil',items:TOP,col:'topC',pal:COL,cname:'Farbe',crop:'14 60 92 74'},
 {id:'legs',name:'👖 Hose',items:LEGS,col:'legsC',pal:COL,cname:'Farbe',crop:'20 112 80 72'},
 {id:'shoes',name:'👟 Schuhe',items:SHOE,col:'shoesC',pal:COL,cname:'Farbe',crop:'20 140 80 56'},
 {id:'neck',name:'🧣 Hals',items:NECK,col:'neckC',pal:COL,cname:'Farbe',crop:'26 50 68 64'},
 {id:'gloves',name:'🧤 Handschuhe',items:GLOVE,col:'glovesC',pal:COL,cname:'Farbe',crop:'10 90 100 46'},
 {id:'hand',name:'🗡 In der Hand',items:HAND,crop:'4 20 120 150'},
 {id:'back',name:'🎒 Rücken',items:BACK,col:'backC',pal:COL,cname:'Farbe',crop:'0 30 120 160'},
 {id:'pet',name:'🐾 Begleiter',items:PET,crop:'60 120 90 80'},
 {id:'bg',name:'🖼 Hintergrund',items:BG,col:'bgC',pal:COL,cname:'Farbe',crop:'0 0 120 120'}];

const DEF={
 Johannes:{face:'grin',skin:'#ffd23f',hair:'side',hairC:'#5a3a1e',eyes:'none',top:'jersey',topC:'#1e88e5',legs:'plain',legsC:'#263238',shoes:'sneak',shoesC:'#e53935',hand:'none',back:'none',backC:'#e53935',pet:'none',bg:'plain',bgC:'#fdd835',neck:'none',neckC:'#e53935',gloves:'none',glovesC:'#fafafa'},
 Alexander:{face:'smile',skin:'#ffd23f',hair:'short',hairC:'#f2d16b',eyes:'none',top:'star',topC:'#43a047',legs:'plain',legsC:'#1e88e5',shoes:'plain',shoesC:'#263238',hand:'none',back:'none',backC:'#8e24aa',pet:'none',bg:'plain',bgC:'#00acc1',neck:'none',neckC:'#fdd835',gloves:'none',glovesC:'#fafafa'}};

// ---------- Zeichnen ----------
// Gesicht (Kopf: x 38–82, y 32–70)
function face0(f,c){
 const e='<ellipse cx="52" cy="48" rx="2.6" ry="3.2" fill="#1b1b1b"/><ellipse cx="68" cy="48" rx="2.6" ry="3.2" fill="#1b1b1b"/>';
 const sm='<path d="M51 57Q60 65 69 57" fill="none" stroke="#1b1b1b" stroke-width="2" stroke-linecap="round"/>';
 switch(f){
 case 'grin':return e+'<path d="M50 56Q60 69 70 56Z" fill="#fff" stroke="#1b1b1b" stroke-width="1.6" stroke-linejoin="round"/>';
 case 'wink':return '<path d="M49 49Q52 45 55 49" fill="none" stroke="#1b1b1b" stroke-width="2" stroke-linecap="round"/><ellipse cx="68" cy="48" rx="2.6" ry="3.2" fill="#1b1b1b"/>'+sm;
 case 'wow':return '<circle cx="52" cy="47" r="3.8" fill="#fff" stroke="#1b1b1b" stroke-width="1.4"/><circle cx="68" cy="47" r="3.8" fill="#fff" stroke="#1b1b1b" stroke-width="1.4"/><circle cx="52" cy="47.5" r="1.8" fill="#1b1b1b"/><circle cx="68" cy="47.5" r="1.8" fill="#1b1b1b"/><ellipse cx="60" cy="60" rx="3.5" ry="4.2" fill="#1b1b1b"/>';
 case 'freck':return e+sm+[[46,54],[49,56],[44,57],[74,54],[71,56],[76,57]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1" fill="${sh(c,-.35)}"/>`).join('');
 case 'tongue':return e+'<path d="M51 57Q60 63 69 57" fill="none" stroke="#1b1b1b" stroke-width="2" stroke-linecap="round"/><path d="M56 60Q56 67 60 67Q64 67 64 60Z" fill="#ef5b7a" stroke="#1b1b1b" stroke-width="1.2"/>';
 case 'brave':return e+sm+'<path d="M47 42L56 44M73 42L64 44" stroke="#1b1b1b" stroke-width="2.2" stroke-linecap="round"/>';
 case 'beard':return e+`<path d="M38.5 52Q39 71 60 71Q81 71 81.5 52L77 55Q74 62 60 62Q46 62 43 55Z" fill="${c}" stroke="#1b1b1b" stroke-width="1.2"/><path d="M53 58Q60 62 67 58" fill="none" stroke="#1b1b1b" stroke-width="1.8" stroke-linecap="round"/>`;
 case 'stache':return e+`<path d="M60 55Q52 52 47 57Q52 62 60 58Q68 62 73 57Q68 52 60 55Z" fill="${c}" stroke="#1b1b1b" stroke-width="1.2"/><path d="M55 62Q60 64 65 62" fill="none" stroke="#1b1b1b" stroke-width="1.6" stroke-linecap="round"/>`;
 case 'vamp':return e+'<path d="M50 56Q60 64 70 56" fill="none" stroke="#1b1b1b" stroke-width="2" stroke-linecap="round"/><path d="M54 58.4L55.5 63L57 59.6M63 59.6L64.5 63L66 58.4" fill="#fff" stroke="#1b1b1b" stroke-width="1"/><path d="M47 42L55 45M73 42L65 45" stroke="#1b1b1b" stroke-width="2" stroke-linecap="round"/>';
 case 'robo':return '<rect x="46" y="43" width="11" height="8" rx="2" fill="#29e6ff" stroke="#1b1b1b" stroke-width="1.4"/><rect x="63" y="43" width="11" height="8" rx="2" fill="#29e6ff" stroke="#1b1b1b" stroke-width="1.4"/><rect x="50" y="57" width="20" height="6" rx="1.5" fill="#cfd8dc" stroke="#1b1b1b" stroke-width="1.4"/><path d="M55 57v6M60 57v6M65 57v6" stroke="#1b1b1b" stroke-width="1"/>';
 }
 return e+sm;
}
function eyes0(e){
 switch(e){
 case 'glasses':return '<g fill="rgba(255,255,255,.25)" stroke="#1b1b1b" stroke-width="1.8"><circle cx="52" cy="48" r="5.6"/><circle cx="68" cy="48" r="5.6"/></g><path d="M57.6 47.5Q60 46 62.4 47.5M38.5 46L46.4 47M81.5 46L73.6 47" fill="none" stroke="#1b1b1b" stroke-width="1.8"/>';
 case 'sun':return '<g fill="#1b1b1b"><path d="M44 43H58V49Q58 54 51 54Q44 54 44 49Z"/><path d="M62 43H76V49Q76 54 69 54Q62 54 62 49Z"/><rect x="38.5" y="43" width="43" height="2.4"/></g><path d="M47 45.5L50 45.5M65 45.5L68 45.5" stroke="#fff" stroke-width="1.2" opacity=".7"/>';
 case 'mask':return '<path d="M39 44Q50 38 60 43Q70 38 81 44L80 52Q70 56 60 51Q50 56 40 52Z" fill="#c62828" stroke="#1b1b1b" stroke-width="1.2"/><ellipse cx="52" cy="47.5" rx="4" ry="3" fill="#fff"/><ellipse cx="68" cy="47.5" rx="4" ry="3" fill="#fff"/><circle cx="52" cy="47.8" r="1.8" fill="#1b1b1b"/><circle cx="68" cy="47.8" r="1.8" fill="#1b1b1b"/>';
 case 'goggle':return '<rect x="38.5" y="44" width="43" height="4" fill="#26a69a" stroke="#1b1b1b" stroke-width="1"/><rect x="43" y="40" width="34" height="15" rx="6" fill="rgba(128,222,234,.55)" stroke="#1b1b1b" stroke-width="2"/><path d="M47 43L51 43" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>';
 case 'patch':return '<path d="M38.5 38L81.5 52" stroke="#1b1b1b" stroke-width="1.6"/><path d="M63 43H74V49Q74 54 68.5 54Q63 54 63 49Z" fill="#1b1b1b"/>';
 case 'starg':return star(52,48,7.5,'#fdd835','stroke="#1b1b1b" stroke-width="1.3"')+star(68,48,7.5,'#fdd835','stroke="#1b1b1b" stroke-width="1.3"')+'<path d="M57 47.5H63" stroke="#1b1b1b" stroke-width="1.6"/>';
 case 'mono':return '<circle cx="68" cy="48" r="6" fill="rgba(255,255,255,.3)" stroke="#e3b23c" stroke-width="2"/><path d="M74 49Q79 58 77 68" fill="none" stroke="#e3b23c" stroke-width="1" stroke-dasharray="1.5 1.5"/>';
 }
 return '';
}
// Haare/Hut: [hinter dem Kopf, vor dem Kopf]
function hair0(t,c){
 const d=sh(c,-.3),g=`stroke="${K}" stroke-width="1.3" stroke-linejoin="round"`;
 const cap=`<path d="M37 46Q35 26 60 26Q85 26 83 46Q79 37 70 38Q60 34 50 38Q41 37 37 46Z" fill="${c}" ${g}/>`;
 switch(t){
 case 'short':return ['',cap];
 case 'side':return ['',`<path d="M37 48Q34 25 60 25Q86 25 83 46Q81 36 72 36Q58 40 44 37Q39 41 37 48Z" fill="${c}" ${g}/><path d="M46 32Q55 35 66 30" fill="none" stroke="${d}" stroke-width="1.4"/>`];
 case 'long':return [`<path d="M34 42Q34 26 60 26Q86 26 86 42L88 86Q60 92 32 86Z" fill="${c}" ${g}/>`,`<path d="M36 50Q34 26 60 26Q86 26 84 50Q80 38 70 37Q60 33 50 37Q40 38 36 50Z" fill="${c}" ${g}/>`];
 case 'ponytail':return [`<path d="M78 34Q96 40 93 70Q92 80 86 84Q88 66 80 50Z" fill="${c}" ${g}/>`,cap+`<rect x="80" y="37" width="6" height="5" rx="2" fill="#ec407a" ${g}/>`];
 case 'pigtail':return [`<circle cx="31" cy="50" r="8" fill="${c}" ${g}/><circle cx="89" cy="50" r="8" fill="${c}" ${g}/>`,cap+`<circle cx="37" cy="46" r="2.6" fill="#ec407a" ${g}/><circle cx="83" cy="46" r="2.6" fill="#ec407a" ${g}/>`];
 case 'spiky':return ['',`<path d="M37 46L36 30L44 33L46 20L54 29L60 16L66 29L74 20L76 33L84 30L83 46Q78 37 60 36Q42 37 37 46Z" fill="${c}" ${g}/>`];
 case 'curly':{let s='';for(const [x,y,r] of [[40,40,7],[46,31,7],[55,27,7.5],[65,27,7.5],[74,31,7],[80,40,7],[36,50,5.5],[84,50,5.5]])s+=`<circle cx="${x}" cy="${y}" r="${r}"/>`;return [`<g fill="${c}" ${g}>${s}</g>`,`<path d="M40 41Q48 34 60 35Q72 34 80 41" fill="none" stroke="${d}" stroke-width="1.4"/>`]}
 case 'cap':return ['',`<path d="M37 42Q37 23 60 23Q83 23 83 42Z" fill="${c}" ${g}/><path d="M35 41Q60 47 85 41L87 45Q60 53 33 45Z" fill="${d}" ${g}/><circle cx="60" cy="23.5" r="2.4" fill="${d}" ${g}/>`];
 case 'beanie':return ['',`<path d="M37 42Q37 20 60 20Q83 20 83 42Z" fill="${c}" ${g}/><rect x="35.5" y="36" width="49" height="9" rx="3" fill="${d}" ${g}/><circle cx="60" cy="17" r="6" fill="#fafafa" ${g}/>`];
 case 'party':return ['',`<path d="M48 36L60 4L72 36Z" fill="${c}" ${g}/><path d="M52.5 24L67.5 24M50.5 30L69.5 30M55 16L65 16" stroke="#fafafa" stroke-width="2.2"/><circle cx="60" cy="5" r="4" fill="#fdd835" ${g}/><path d="M50 37Q60 41 70 37" fill="none" stroke="${K}" stroke-width="1"/>`];
 case 'bunny':return ['',`<g ${g}><ellipse cx="49" cy="14" rx="6" ry="17" fill="#fafafa" transform="rotate(-10 49 14)"/><ellipse cx="71" cy="14" rx="6" ry="17" fill="#fafafa" transform="rotate(10 71 14)"/></g><ellipse cx="49" cy="14" rx="2.8" ry="12" fill="#f8a5c2" transform="rotate(-10 49 14)"/><ellipse cx="71" cy="14" rx="2.8" ry="12" fill="#f8a5c2" transform="rotate(10 71 14)"/><path d="M38 38Q60 22 82 38" fill="none" stroke="${c}" stroke-width="5"/>`+cap];
 case 'chef':return ['',`<g fill="#fafafa" ${g}><circle cx="46" cy="22" r="10"/><circle cx="74" cy="22" r="10"/><circle cx="60" cy="16" r="12"/><rect x="40" y="22" width="40" height="18" rx="3"/></g><path d="M48 30v8M60 30v8M72 30v8" stroke="#cfd8dc" stroke-width="1.4"/>`];
 case 'cowboy':return ['',`<g ${g}><path d="M44 36L46 16Q53 20 60 16Q67 20 74 16L76 36Z" fill="#8d5524"/><path d="M26 34Q60 46 94 34Q96 40 88 42Q60 50 32 42Q24 40 26 34Z" fill="#a0652c"/></g><rect x="44.5" y="30" width="31" height="4" fill="#5c3a21"/>`];
 case 'pirate':return ['',`<g ${g}><path d="M30 38Q40 6 60 14Q80 6 90 38Q60 30 30 38Z" fill="#263238"/></g><path d="M32 35Q60 28 88 35" fill="none" stroke="#e3b23c" stroke-width="1.8"/><circle cx="60" cy="23" r="4" fill="#fafafa"/><path d="M55 30L65 26M55 26L65 30" stroke="#fafafa" stroke-width="1.6"/>`];
 case 'knight':return ['',`<g ${g}><path d="M34 71L34 42Q34 21 60 21Q86 21 86 42L86 71L79 71L79 44Q60 39 41 44L41 71Z" fill="#b0bec5"/><rect x="57.5" y="40" width="5" height="17" rx="1" fill="#90a4ae"/></g><path d="M60 21Q66 6 78 10Q70 14 68 22" fill="#e53935" stroke="${K}" stroke-width="1.2"/><path d="M38 50h3M79 50h3M38 58h3M79 58h3" stroke="${K}" stroke-width="1"/>`];
 case 'viking':return ['',`<g ${g}><path d="M37 42Q37 20 60 20Q83 20 83 42Z" fill="#90a4ae"/><path d="M38 34Q26 30 24 14Q32 26 42 27Z" fill="#fafafa"/><path d="M82 34Q94 30 96 14Q88 26 78 27Z" fill="#fafafa"/><rect x="35.5" y="38" width="49" height="6" rx="2" fill="#6d4c41"/></g><path d="M60 20v18" stroke="#6d4c41" stroke-width="3"/>`];
 case 'wizard':return ['',`<g ${g}><path d="M40 37L58 -2Q62 -4 63 2L80 37Z" fill="#3949ab"/><ellipse cx="60" cy="37" rx="28" ry="5" fill="#303f9f"/></g>`+star(56,22,4,'#fdd835')+star(66,12,2.6,'#fdd835')+star(70,28,2.2,'#fdd835')];
 case 'crown':return ['',`<path d="M40 36L40 16L48 24L54 10L60 21L66 10L72 24L80 16L80 36Z" fill="#e3b23c" ${g}/><rect x="40" y="30" width="40" height="6" fill="#c99a1e" ${g}/><circle cx="60" cy="33" r="2.4" fill="#e53935"/><circle cx="49" cy="33" r="2" fill="#1e88e5"/><circle cx="71" cy="33" r="2" fill="#43a047"/>`];
 case 'fire':return ['',`<path d="M37 46L35 28Q42 34 43 20Q50 30 52 12Q57 26 60 6Q64 24 68 12Q72 28 77 18Q78 32 85 26L83 46Q60 36 37 46Z" fill="#ff7043" ${g}/><path d="M42 40Q45 32 47 26Q51 33 55 22Q59 32 62 18Q65 30 70 24Q72 33 77 32L78 40Q60 34 42 40Z" fill="#fdd835"/>`];
 case 'grad':return ['',`<g ${g}><rect x="40" y="27" width="40" height="11" fill="#263238"/><path d="M28 27L60 16L92 27L60 36Z" fill="#37474f"/></g><path d="M60 26L86 30V42" fill="none" stroke="#fdd835" stroke-width="1.8"/><circle cx="86" cy="43" r="2.4" fill="#fdd835"/>`];
 case 'astro':return ['',`<circle cx="60" cy="49" r="29" fill="rgba(178,235,255,.28)" stroke="#eceff1" stroke-width="3"/><circle cx="60" cy="49" r="29" fill="none" stroke="${K}" stroke-width="1"/><path d="M42 34Q48 27 56 26" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".9"/>`];
 }
 return ['',''];
}
function top0(t,c){
 const d=sh(c,-.25),o=on(c);
 switch(t){
 case 'stripes':return tz(82,88,o,N)+tz(96,102,o,N)+tz(110,116,o,N);
 case 'star':return star(60,97,12,o==='#fafafa'?'#fdd835':'#fafafa','stroke="'+K+'" stroke-width="1"');
 case 'heart':return '<path d="M60 108Q46 98 48 90Q51 83 60 89Q69 83 72 90Q74 98 60 108Z" fill="#ef3b5d" stroke="#1b1b1b" stroke-width="1"/>';
 case 'shirt':return `<path d="M52 74L60 84L68 74Z" fill="#fafafa" stroke="${K}" stroke-width="1"/><path d="M60 84V121" stroke="${d}" stroke-width="1.2"/>`+[92,102,112].map(y=>`<circle cx="62.5" cy="${y}" r="1.4" fill="${o}"/>`).join('')+`<rect x="66" y="86" width="9" height="7" fill="none" stroke="${d}" stroke-width="1.2"/>`;
 case 'hoodie':return `<path d="M47 74Q60 86 73 74" fill="${d}" stroke="${K}" stroke-width="1"/><path d="M56 80V92M64 80V92" stroke="#fafafa" stroke-width="1.4"/><path d="M48 106H72L75 118H45Z" fill="${d}" stroke="${K}" stroke-width="1"/>`;
 case 'jersey':return `<path d="M53 74L60 81L67 74" fill="none" stroke="${o}" stroke-width="2.4"/>${tz(116,121,o,N)}<text x="60" y="106" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="800" font-size="19" fill="${o}">10</text>`;
 case 'planet':return '<circle cx="60" cy="97" r="9" fill="#ffb74d" stroke="#1b1b1b" stroke-width="1"/><ellipse cx="60" cy="98" rx="16" ry="4.5" fill="none" stroke="#fafafa" stroke-width="2" transform="rotate(-15 60 98)"/>'+star(48,84,2.4,'#fafafa')+star(73,111,2,'#fafafa');
 case 'suit':return `<path d="M51 74L60 102L69 74Z" fill="#fafafa" stroke="${K}" stroke-width="1"/><path d="M58 77L62 77L63.5 96L60 101L56.5 96Z" fill="#c62828" stroke="${K}" stroke-width=".8"/><path d="M51 74L56 92L48 86Z M69 74L64 92L72 86Z" fill="${d}" stroke="${K}" stroke-width=".8"/>`;
 case 'bolt':return `<circle cx="60" cy="96" r="14" fill="#fdd835" stroke="${K}" stroke-width="1"/><path d="M63 84L53 98H60L56 109L67 93H60Z" fill="#e53935" stroke="${K}" stroke-width="1"/>`;
 case 'pirate':return `<path d="M50 74L58 84H62L70 74Z" fill="#fafafa"/>`+tz(108,114,'#4e342e',N)+'<rect x="56" y="107" width="8" height="8" fill="none" stroke="#e3b23c" stroke-width="2"/>'+`<path d="M${lx(76)} 76L53 76L55 108L${lx(108)} 108Z M${rx(76)} 76L67 76L65 108L${rx(108)} 108Z" fill="#263238" stroke="${K}" stroke-width=".8"/>`;
 case 'knight':return `<path d="M46 76H74L77 104Q60 118 43 104Z" fill="#cfd8dc" stroke="${K}" stroke-width="1"/><path d="M60 80V108M50 92H70" stroke="${c}" stroke-width="5"/>`;
 case 'robe':return tz(104,109,'#e3b23c',N)+'<rect x="57" y="103" width="6" height="7" fill="#c99a1e"/>'+star(51,88,3.5,'#fdd835')+star(69,94,2.6,'#fdd835')+star(57,117,2.4,'#fdd835')+star(72,115,2.2,'#fdd835')+`<path d="M60 74V104" stroke="${d}" stroke-width="1.2"/>`;
 case 'space':return '<rect x="50" y="86" width="20" height="16" rx="2" fill="#eceff1" stroke="#1b1b1b" stroke-width="1"/><circle cx="55" cy="91" r="2" fill="#e53935"/><circle cx="61" cy="91" r="2" fill="#43a047"/><circle cx="67" cy="91" r="2" fill="#fdd835"/><rect x="53" y="96" width="14" height="3" rx="1" fill="#1e88e5"/>'+tz(108,113,'#eceff1',N);
 case 'medal':return '<path d="M50 74L60 97M70 74L60 97" stroke="#e53935" stroke-width="4.5"/><path d="M55 74L60 90L65 74" fill="none" stroke="#1e88e5" stroke-width="3"/><circle cx="60" cy="102" r="8" fill="#e3b23c" stroke="#1b1b1b" stroke-width="1"/>'+star(60,102,4.6,'#fff3c4');
 case 'rainbow':return ['#e53935','#fb8c00','#fdd835','#43a047','#1e88e5','#8e24aa'].map((f,i)=>`<path d="M${42+i*3} 108A${18-i*3} ${18-i*3} 0 0 1 ${78-i*3} 108" fill="none" stroke="${f}" stroke-width="3"/>`).join('');
 }
 return '';
}
function legs0(t,c,skin){
 const d=sh(c,-.25),g=`stroke="${K}" stroke-width="1.2"`;
 switch(t){
 case 'shorts':return `<rect x="37" y="150" width="21" height="20" fill="${skin}" ${g}/><rect x="62" y="150" width="21" height="20" fill="${skin}" ${g}/>`;
 case 'belt':return `<rect x="36" y="122" width="48" height="5" fill="#5d4037" ${g}/><rect x="56" y="121" width="8" height="7" rx="1" fill="none" stroke="#e3b23c" stroke-width="2"/>`;
 case 'jeans':return `<rect x="40" y="148" width="13" height="10" rx="2" fill="${sh(c,.3)}" ${g} stroke-dasharray="2 1.5"/><rect x="67" y="144" width="13" height="10" rx="2" fill="${d}" ${g} stroke-dasharray="2 1.5"/>`;
 case 'track':return '<path d="M38 131V168M82 131V168" stroke="#fafafa" stroke-width="3"/>';
 case 'two':return `<rect x="61" y="131" width="23" height="40" fill="${on(c)==='#fafafa'?'#fafafa':'#263238'}" ${g}/>`;
 case 'skirt':return `<rect x="37" y="150" width="21" height="20" fill="${skin}" ${g}/><rect x="62" y="150" width="21" height="20" fill="${skin}" ${g}/><path d="M36 121H84L90 152H30Z" fill="${c}" ${g}/><path d="M46 124L43 151M60 124V151M74 124L77 151" stroke="${d}" stroke-width="1.2"/>`;
 case 'knight':return `<g fill="#cfd8dc" ${g}><rect x="38" y="140" width="19" height="26" rx="3"/><rect x="63" y="140" width="19" height="26" rx="3"/></g><path d="M41 149H54M66 149H79" stroke="#90a4ae" stroke-width="1.6"/>`;
 }
 return '';
}
function shoes0(t,c){
 const g=`stroke="${K}" stroke-width="1.2" stroke-linejoin="round"`,d=sh(c,-.3);
 const pair=f=>f(35)+f(60);
 switch(t){
 case 'sneak':return pair(x=>`<rect x="${x}" y="167" width="25" height="11" rx="3" fill="${c}" ${g}/><rect x="${x}" y="175" width="25" height="4" rx="1.5" fill="#fafafa" ${g}/><path d="M${x+6} 170h8M${x+6} 173h8" stroke="${on(c)}" stroke-width="1.2"/>`);
 case 'boots':return pair(x=>`<rect x="${x}" y="157" width="25" height="22" rx="3" fill="${c}" ${g}/><rect x="${x}" y="157" width="25" height="5" fill="${d}" ${g}/>`);
 case 'sandal':return pair(x=>`<rect x="${x+1}" y="167" width="23" height="10" rx="3" fill="#f6d1b3" ${g}/><rect x="${x}" y="176" width="25" height="3.5" rx="1.5" fill="${c}" ${g}/><path d="M${x+3} 171h19" stroke="${c}" stroke-width="2.6"/>`);
 case 'flip':return pair(x=>`<rect x="${x}" y="167" width="25" height="10" rx="3" fill="${c}" ${g}/><path d="M${x-3} 186L${x+2} 176H${x+23}L${x+28} 186Z" fill="${d}" ${g}/>`);
 case 'bolt':return pair(x=>`<rect x="${x}" y="166" width="25" height="12" rx="3" fill="#fdd835" ${g}/><path d="M${x+14} 167L${x+8} 173H${x+13}L${x+10} 178L${x+18} 171H${x+13}Z" fill="#1e88e5"/>`);
 case 'rocket':return pair(x=>`<path d="M${x+5} 180L${x+12.5} 194L${x+20} 180Z" fill="#ff9800"/><path d="M${x+9} 180L${x+12.5} 189L${x+16} 180Z" fill="#fdd835"/><rect x="${x}" y="164" width="25" height="16" rx="4" fill="#cfd8dc" ${g}/><rect x="${x+4}" y="168" width="17" height="4" rx="2" fill="${c}"/>`);
 }
 return pair(x=>`<rect x="${x}" y="168" width="25" height="10" rx="3" fill="${c}" ${g}/>`);
}
function backB0(t,c){ // hinter dem Körper
 const d=sh(c,-.25),g=`stroke="${K}" stroke-width="1.2" stroke-linejoin="round"`;
 switch(t){
 case 'bag':return `<rect x="27" y="68" width="66" height="50" rx="9" fill="${c}" ${g}/>`;
 case 'cape':return `<path d="M44 74L76 74L98 178Q60 186 22 178Z" fill="${c}" ${g}/><path d="M36 150L32 178M84 150L88 178" stroke="${d}" stroke-width="1.2"/>`;
 case 'quiver':return `<g ${g}><path d="M78 56L84 50L88 54L82 60Z M84 52L92 44M80 54L86 44" fill="#e53935"/><rect x="70" y="58" width="12" height="44" rx="3" fill="#8d5524" transform="rotate(30 76 80)"/></g>`;
 case 'gold':return backB('cape','#e3b23c');
 case 'starcape':return backB('cape','#1a237e')+star(30,160,3,'#fdd835')+star(90,164,3.4,'#fdd835')+star(26,138,2.2,'#fdd835')+star(94,140,2.6,'#fdd835')+star(40,176,2.2,'#fdd835');
 case 'wings':return `<g fill="#fafafa" ${g}><path d="M46 82Q20 50 4 66Q14 72 8 82Q20 84 14 96Q30 98 30 110Q40 100 46 96Z"/><path d="M74 82Q100 50 116 66Q106 72 112 82Q100 84 106 96Q90 98 90 110Q80 100 74 96Z"/></g>`;
 case 'jet':return `<path d="M16 112L23 150L30 112Z M90 112L97 150L104 112Z" fill="#ff9800"/><path d="M19 112L23 134L27 112Z M93 112L97 134L101 112Z" fill="#fdd835"/><g ${g}><rect x="14" y="66" width="18" height="46" rx="8" fill="#b0bec5"/><rect x="88" y="66" width="18" height="46" rx="8" fill="#b0bec5"/><rect x="30" y="76" width="60" height="30" rx="5" fill="#90a4ae"/></g><rect x="14" y="74" width="18" height="6" fill="${c}"/><rect x="88" y="74" width="18" height="6" fill="${c}"/>`;
 }
 return '';
}
function backF0(t,c){ // Träger vorne
 if(t==='bag'||t==='jet')return `<path d="M49 74L47 110M71 74L73 110" stroke="${sh(c,-.35)}" stroke-width="3.4"/>`;
 if(t==='quiver')return '<path d="M74 74L46 120" stroke="#5d4037" stroke-width="3"/>';
 if(t==='cape'||t==='gold'||t==='starcape')return `<path d="M44 74Q60 82 76 74" fill="none" stroke="#e3b23c" stroke-width="2.4"/><circle cx="50" cy="77" r="2.2" fill="#e3b23c"/><circle cx="70" cy="77" r="2.2" fill="#e3b23c"/>`;
 return '';
}
// Gegenstand in der rechten Hand (Hand bei 90,116); Schild in der linken (30,116)
function hand0(t){
 const g=`stroke="${K}" stroke-width="1.2" stroke-linejoin="round"`;
 switch(t){
 case 'book':return `<g ${g}><rect x="82" y="104" width="18" height="22" rx="1.5" fill="#1e88e5"/><rect x="84" y="104" width="2.5" height="22" fill="#1565c0"/></g><path d="M89 110h8M89 114h6" stroke="#fafafa" stroke-width="1.4"/>`;
 case 'pencil':return `<g ${g}><rect x="88" y="88" width="5" height="30" fill="#fdd835" transform="rotate(12 90 116)"/><path d="M88 88L90.5 80L93 88Z" fill="#f6d1b3" transform="rotate(12 90 116)"/></g>`;
 case 'ice':return `<g ${g}><path d="M84 106L90 124L96 106Z" fill="#d7a35e"/><circle cx="87" cy="101" r="6" fill="#f8bbd0"/><circle cx="94" cy="100" r="6" fill="#fff3c4"/><circle cx="90" cy="93" r="5.5" fill="#8d5524"/></g>`;
 case 'magni':return `<g ${g}><rect x="88" y="100" width="5" height="20" rx="2" fill="#6d4c41" transform="rotate(-20 90 116)"/><circle cx="96" cy="94" r="10" fill="rgba(178,235,255,.45)" stroke-width="3" stroke="#455a64"/></g><path d="M91 90Q94 87 98 88" fill="none" stroke="#fff" stroke-width="1.6"/>`;
 case 'balloon':return '<path d="M90 116Q96 90 100 60" fill="none" stroke="#9e9e9e" stroke-width="1"/><ellipse cx="101" cy="46" rx="11" ry="14" fill="#e53935" stroke="#1b1b1b" stroke-width="1.2"/><path d="M98 61l3-1.5 3 1.5Z" fill="#c62828"/><ellipse cx="97" cy="40" rx="3" ry="5" fill="#fff" opacity=".5"/>';
 case 'racket':return `<g ${g}><rect x="88" y="98" width="4.5" height="22" rx="1.5" fill="#455a64"/><ellipse cx="90" cy="86" rx="10" ry="13" fill="rgba(255,255,255,.2)" stroke-width="3" stroke="#e53935"/></g><path d="M84 80h12M82 86h16M84 92h12M86 76v20M90 74v24M94 76v20" stroke="#cfd8dc" stroke-width=".7"/>`;
 case 'flag':return `<path d="M90 124V60" stroke="#6d4c41" stroke-width="3"/><path d="M91 61H114L108 70L114 79H91Z" fill="#43a047" stroke="${K}" stroke-width="1.2"/>`+star(101,70,4,'#fdd835');
 case 'fish':return '<path d="M90 120L116 56" stroke="#6d4c41" stroke-width="2.4"/><path d="M116 56Q120 80 118 96" fill="none" stroke="#9e9e9e" stroke-width=".8"/><path d="M118 96Q112 100 118 104Q122 100 118 96Z M118 104L114 109H122Z" fill="#00acc1" stroke="#1b1b1b" stroke-width=".8"/>';
 case 'shield':return `<path d="M18 102H42V118Q42 130 30 136Q18 130 18 118Z" fill="#1e88e5" stroke="${K}" stroke-width="1.4"/><path d="M30 104V134M20 115H40" stroke="#fdd835" stroke-width="3"/>`;
 case 'sword':return `<g ${g}><path d="M87 104L88 64L91 58L94 64L95 104Z" fill="#cfd8dc"/><rect x="83" y="104" width="16" height="4" rx="1.5" fill="#e3b23c"/><rect x="88.5" y="108" width="5" height="12" fill="#6d4c41"/></g>`;
 case 'wand':return '<path d="M90 120L100 78" stroke="#4e342e" stroke-width="3" stroke-linecap="round"/>'+star(101,74,8,'#fdd835','stroke="#1b1b1b" stroke-width="1"')+'<circle cx="112" cy="66" r="1.4" fill="#fdd835"/><circle cx="91" cy="66" r="1" fill="#fdd835"/>';
 case 'map':return `<g ${g}><path d="M78 96L86 92L94 96L102 92V114L94 118L86 114L78 118Z" fill="#fff3c4"/></g><path d="M86 92V114M94 96V118" stroke="#d7c48a" stroke-width="1"/><path d="M81 112Q86 104 92 108T99 100" fill="none" stroke="#e53935" stroke-width="1.2" stroke-dasharray="2 1.5"/><path d="M97 97l4 4M101 97l-4 4" stroke="#e53935" stroke-width="1.4"/>`;
 case 'cup':return `<g ${g}><path d="M78 84H102Q102 104 90 106Q78 104 78 84Z" fill="#e3b23c"/><path d="M78 88Q70 88 72 95Q74 100 80 99M102 88Q110 88 108 95Q106 100 100 99" fill="none" stroke="#c99a1e" stroke-width="2.4"/><rect x="87" y="106" width="6" height="8" fill="#c99a1e"/><rect x="82" y="113" width="16" height="6" rx="1" fill="#6d4c41"/></g>`+star(90,93,4.5,'#fff3c4');
 }
 return '';
}
function pet0(t){
 const g=`stroke="${K}" stroke-width="1.2" stroke-linejoin="round"`;
 switch(t){
 case 'ball':return `<circle cx="112" cy="171" r="11" fill="#fafafa" ${g}/><path d="M112 166L116.5 169L115 174H109L107.5 169Z" fill="#1b1b1b"/><path d="M112 166V160M116.5 169L122 167M115 174L118 180M109 174L106 180M107.5 169L102 167" stroke="#1b1b1b" stroke-width="1"/>`;
 case 'bball':return `<circle cx="112" cy="171" r="11" fill="#fb8c00" ${g}/><path d="M101 171H123M112 160V182M104 163Q109 171 104 179M120 163Q115 171 120 179" fill="none" stroke="#1b1b1b" stroke-width="1"/>`;
 case 'cat':return `<g ${g}><path d="M128 176Q140 170 134 158" fill="none" stroke-width="4" stroke="#fb8c00"/><rect x="104" y="164" width="26" height="16" rx="6" fill="#fb8c00"/><rect x="98" y="150" width="20" height="17" rx="5" fill="#fb8c00"/><path d="M99 153L100 143L106 150Z M117 153L116 143L110 150Z" fill="#fb8c00"/></g><circle cx="104" cy="158" r="1.5" fill="#1b1b1b"/><circle cx="112" cy="158" r="1.5" fill="#1b1b1b"/><path d="M106.5 162Q108 163.5 109.5 162" fill="none" stroke="#1b1b1b" stroke-width="1"/><path d="M108 170v9M116 170v9" stroke="#e65100" stroke-width="1"/>`;
 case 'dog':return `<g ${g}><rect x="104" y="162" width="28" height="15" rx="5" fill="#a1887f"/><rect x="106" y="174" width="6" height="8" fill="#a1887f"/><rect x="124" y="174" width="6" height="8" fill="#a1887f"/><path d="M131 165L138 158" stroke-width="3.5" stroke="#a1887f"/><rect x="96" y="148" width="20" height="18" rx="6" fill="#a1887f"/><path d="M96 151Q90 156 94 164L99 154Z" fill="#6d4c41"/></g><circle cx="104" cy="155" r="1.6" fill="#1b1b1b"/><circle cx="111" cy="155" r="1.6" fill="#1b1b1b"/><ellipse cx="114" cy="161" rx="2.4" ry="1.8" fill="#1b1b1b"/><path d="M103 165Q99 169 103 172" fill="none" stroke="#e53935" stroke-width="2.4"/>`;
 case 'mouse':return `<path d="M128 176Q140 178 138 166" fill="none" stroke="#f48fb1" stroke-width="1.8"/><g ${g}><ellipse cx="116" cy="172" rx="13" ry="9" fill="#b0bec5"/><circle cx="104" cy="168" r="7" fill="#b0bec5"/><circle cx="103" cy="159" r="5" fill="#b0bec5"/></g><circle cx="103" cy="159" r="2.6" fill="#f8bbd0"/><circle cx="102" cy="167" r="1.4" fill="#1b1b1b"/><circle cx="97.5" cy="169.5" r="1.6" fill="#ec407a"/>`;
 case 'turtle':return `<g ${g}><ellipse cx="102" cy="174" rx="6" ry="5" fill="#8bc34a"/><rect x="108" y="176" width="6" height="6" rx="2" fill="#8bc34a"/><rect x="124" y="176" width="6" height="6" rx="2" fill="#8bc34a"/><path d="M104 178Q106 158 119 158Q132 158 134 178Z" fill="#43a047"/></g><path d="M112 162L119 168L126 162M114 178L119 168L124 178" fill="none" stroke="#2e7d32" stroke-width="1.4"/><circle cx="100" cy="172" r="1.2" fill="#1b1b1b"/>`;
 case 'owl':return `<g ${g}><path d="M100 150L104 144L108 150Z M118 150L122 144L126 150Z" fill="#8d6e63"/><rect x="100" y="148" width="26" height="32" rx="11" fill="#8d6e63"/><ellipse cx="113" cy="170" rx="8" ry="8" fill="#d7ccc8"/></g><circle cx="107" cy="157" r="5" fill="#fff" stroke="#1b1b1b" stroke-width="1"/><circle cx="119" cy="157" r="5" fill="#fff" stroke="#1b1b1b" stroke-width="1"/><circle cx="107" cy="157" r="2.2" fill="#1b1b1b"/><circle cx="119" cy="157" r="2.2" fill="#1b1b1b"/><path d="M111 161L113 165L115 161Z" fill="#fb8c00"/>`;
 case 'dino':return `<g ${g}><path d="M114 168Q130 168 142 178L120 180Z" fill="#66bb6a"/><rect x="104" y="160" width="20" height="18" rx="7" fill="#66bb6a"/><rect x="106" y="176" width="6" height="6" fill="#66bb6a"/><rect x="116" y="176" width="6" height="6" fill="#66bb6a"/><rect x="96" y="140" width="22" height="16" rx="6" fill="#66bb6a"/><rect x="104" y="152" width="9" height="12" fill="#66bb6a"/></g><path d="M111 140L114 135L117 141M118 146L122 142L121 150" fill="#fdd835" stroke="#1b1b1b" stroke-width="1"/><circle cx="104" cy="146" r="1.8" fill="#1b1b1b"/><path d="M98 151h8" stroke="#1b1b1b" stroke-width="1"/>`;
 }
 return '';
}
function bg0(t,c,x,y,w,hh){
 const r=`<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="${c}"/>`;
 let s='';
 switch(t){
 case 'dots':for(let i=0;i<60;i++){const px=x+rnd(i)*w,py=y+rnd(i+99)*hh;s+=`<circle cx="${px}" cy="${py}" r="2.4" fill="${sh(c,lum(c)>.5?-.18:.25)}"/>`}return r+s;
 case 'stars':for(let i=0;i<22;i++){s+=star(x+rnd(i)*w,y+rnd(i+99)*hh,i%3?2.6:4,sh(c,lum(c)>.5?-.2:.45))}return r+s;
 case 'meadow':return `<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="#8fd3ff"/><circle cx="${x+w-14}" cy="${y+16}" r="9" fill="#ffe066"/><rect x="${x}" y="150" width="${w}" height="${Math.max(0,y+hh-150)}" fill="#66bb6a"/><path d="M${x} 150Q${x+30} 140 ${x+60} 150T${x+w} 150" fill="#66bb6a"/>`;
 case 'rainbow':return `<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="#bfe8ff"/>`+['#e53935','#fb8c00','#fdd835','#43a047','#1e88e5','#8e24aa'].map((f,i)=>`<circle cx="60" cy="120" r="${100-i*9}" fill="none" stroke="${f}" stroke-width="9"/>`).join('');
 case 'space':for(let i=0;i<40;i++)s+=`<circle cx="${x+rnd(i)*w}" cy="${y+rnd(i+99)*hh}" r="${i%4?0.9:1.6}" fill="#fff"/>`;return `<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="#141a3a"/>`+s+`<circle cx="${x+18}" cy="${y+22}" r="9" fill="#ffb74d"/><ellipse cx="${x+18}" cy="${y+23}" rx="15" ry="3.5" fill="none" stroke="#fafafa" stroke-width="1.4" transform="rotate(-15 ${x+18} ${y+23})"/>`;
 }
 return r;
}
// ---------- Erweiterung: mehr Perücken, Kleidung und Zubehör ----------
const SW=`stroke="${K}" stroke-width="1.2" stroke-linejoin="round"`;
const BEARD=['beard','stache','goatee','curlstache','wizbeard'];
const flw=(x,y,r,f)=>[0,1,2,3,4].map(i=>{const w=i*1.2566-1.57;return `<circle cx="${(x+r*Math.cos(w)).toFixed(1)}" cy="${(y+r*Math.sin(w)).toFixed(1)}" r="${r*.75}" fill="${f}"/>`}).join('')+`<circle cx="${x}" cy="${y}" r="${r*.6}" fill="#fdd835"/>`;
const flake=(x,y,r,f='#fafafa',w=1.6)=>{let p='';for(let i=0;i<6;i++){const a=Math.PI/3*i,cx=Math.cos(a),sy=Math.sin(a),mx=x+cx*r*.6,my=y+sy*r*.6;p+=`M${x} ${y}L${(x+cx*r).toFixed(1)} ${(y+sy*r).toFixed(1)}M${mx.toFixed(1)} ${my.toFixed(1)}L${(mx+Math.cos(a+.7)*r*.3).toFixed(1)} ${(my+Math.sin(a+.7)*r*.3).toFixed(1)}M${mx.toFixed(1)} ${my.toFixed(1)}L${(mx+Math.cos(a-.7)*r*.3).toFixed(1)} ${(my+Math.sin(a-.7)*r*.3).toFixed(1)}`}return `<path d="${p}" stroke="${f}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`};
const hrt=(x,y,f,a='')=>`<path d="M${x} ${y+6}Q${x-9} ${y} ${x-7} ${y-4}Q${x-4} ${y-8} ${x} ${y-3}Q${x+4} ${y-8} ${x+7} ${y-4}Q${x+9} ${y} ${x} ${y+6}Z" fill="${f}" ${a}/>`;

function face(f,c){
 const e='<ellipse cx="52" cy="48" rx="2.6" ry="3.2" fill="#1b1b1b"/><ellipse cx="68" cy="48" rx="2.6" ry="3.2" fill="#1b1b1b"/>';
 const sm='<path d="M51 57Q60 65 69 57" fill="none" stroke="#1b1b1b" stroke-width="2" stroke-linecap="round"/>';
 switch(f){
 case 'cheeks':return e+sm+'<ellipse cx="45" cy="56" rx="4" ry="2.6" fill="#ff8a80" opacity=".75"/><ellipse cx="75" cy="56" rx="4" ry="2.6" fill="#ff8a80" opacity=".75"/>';
 case 'laugh':return '<path d="M48 49Q52 44 56 49M64 49Q68 44 72 49" fill="none" stroke="#1b1b1b" stroke-width="2" stroke-linecap="round"/><path d="M50 55Q60 70 70 55Z" fill="#7b1f2a" stroke="#1b1b1b" stroke-width="1.5" stroke-linejoin="round"/><path d="M55 62Q60 59 65 62Q60 66 55 62Z" fill="#ef5b7a"/>';
 case 'sleepy':return '<path d="M48 48Q52 51 56 48M64 48Q68 51 72 48" fill="none" stroke="#1b1b1b" stroke-width="2" stroke-linecap="round"/><ellipse cx="60" cy="60" rx="2.6" ry="3" fill="#1b1b1b"/>';
 case 'cool':return e+'<path d="M48 46H56.5M63.5 46H72" stroke="#1b1b1b" stroke-width="2.6" stroke-linecap="round"/><path d="M52 60Q62 63 69 56" fill="none" stroke="#1b1b1b" stroke-width="2" stroke-linecap="round"/>';
 case 'fan':return e+sm+[42,70].map(x=>`<rect x="${x}" y="52" width="8" height="2.4" fill="#1b1b1b"/><rect x="${x}" y="54.4" width="8" height="2.4" fill="#e53935"/><rect x="${x}" y="56.8" width="8" height="2.4" fill="#fdd835"/>`).join('');
 case 'clown':return e+'<path d="M46 56Q60 74 74 56Q60 62 46 56Z" fill="#fafafa"/><path d="M49 57Q60 69 71 57" fill="none" stroke="#e53935" stroke-width="3" stroke-linecap="round"/><circle cx="60" cy="53" r="4.6" fill="#e53935" stroke="#1b1b1b" stroke-width="1"/><circle cx="58.6" cy="51.6" r="1.3" fill="#fff" opacity=".8"/>';
 case 'goatee':return e+'<path d="M52 57Q60 62 68 57" fill="none" stroke="#1b1b1b" stroke-width="2" stroke-linecap="round"/>'+`<path d="M55 64Q60 76 65 64Q60 66.5 55 64Z" fill="${c}" ${SW}/><path d="M53 55Q60 52 67 55" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/>`;
 case 'cat':return e+'<path d="M57.5 53H62.5L60 56Z" fill="#f48fb1" stroke="#1b1b1b" stroke-width=".8"/><path d="M55 58Q57.5 61 60 57.5Q62.5 61 65 58" fill="none" stroke="#1b1b1b" stroke-width="1.5" stroke-linecap="round"/><path d="M50 54L40 52M50 56.5L40 58M70 54L80 52M70 56.5L80 58" stroke="#1b1b1b" stroke-width="1"/>';
 case 'curlstache':return e+`<path d="M60 56Q54 53 48 57Q45 60 43 56Q43 62 49 62Q55 61 60 58.5Q65 61 71 62Q77 62 77 56Q75 60 72 57Q66 53 60 56Z" fill="${c}" ${SW}/><path d="M56 63Q60 65 64 63" fill="none" stroke="#1b1b1b" stroke-width="1.6" stroke-linecap="round"/>`;
 case 'sparkle':return '<ellipse cx="52" cy="48" rx="3.6" ry="4.3" fill="#1b1b1b"/><ellipse cx="68" cy="48" rx="3.6" ry="4.3" fill="#1b1b1b"/><circle cx="53.2" cy="46.4" r="1.4" fill="#fff"/><circle cx="69.2" cy="46.4" r="1.4" fill="#fff"/><path d="M48 44.5L46 42.5M56 44.5L58 42.5M64 44.5L62 42.5M72 44.5L74 42.5" stroke="#1b1b1b" stroke-width="1.3" stroke-linecap="round"/>'+sm+star(44,57,3,'#ffd54f')+star(76,57,3,'#ffd54f');
 case 'wizbeard':return e+`<path d="M39 53Q39 70 47 84Q53 98 60 108Q67 98 73 84Q81 70 81 53Q76 63 60 63Q44 63 39 53Z" fill="${c}" ${SW}/><path d="M50 74Q54 88 60 100M70 74Q66 88 60 100M60 66V98" fill="none" stroke="${sh(c,-.25)}" stroke-width="1.1"/><path d="M60 56Q52 53 46 59Q53 63 60 59Q67 63 74 59Q68 53 60 56Z" fill="${c}" ${SW}/>`;
 }
 return face0(f,c);
}
function eyes(e){
 const br='<path d="M57.6 47.5Q60 46 62.4 47.5" fill="none" stroke="#1b1b1b" stroke-width="1.6"/>';
 switch(e){
 case 'square':return '<g fill="rgba(255,255,255,.25)" stroke="#1b1b1b" stroke-width="2"><rect x="45" y="43" width="13" height="10" rx="1.5"/><rect x="62" y="43" width="13" height="10" rx="1.5"/></g><path d="M58 47H62M38.5 46L45 46.5M81.5 46L75 46.5" stroke="#1b1b1b" stroke-width="1.8"/>';
 case 'round':return '<g fill="rgba(255,255,255,.2)" stroke="#b8860b" stroke-width="1.3"><circle cx="52" cy="48" r="6.2"/><circle cx="68" cy="48" r="6.2"/></g><path d="M58.2 47.5Q60 45.8 61.8 47.5M38.5 46L45.8 47M81.5 46L74.2 47" fill="none" stroke="#b8860b" stroke-width="1.3"/>';
 case 'heart':return hrt(52,48,'#ec407a','stroke="#1b1b1b" stroke-width="1.3"')+hrt(68,48,'#ec407a','stroke="#1b1b1b" stroke-width="1.3"')+br+'<path d="M38.5 45L44 45.5M81.5 45L76 45.5" stroke="#1b1b1b" stroke-width="1.6"/>';
 case 'threed':return '<rect x="40" y="42" width="40" height="12" rx="2" fill="#fafafa" stroke="#1b1b1b" stroke-width="1.3"/><rect x="44" y="44" width="13" height="8" fill="#e53935" opacity=".85"/><rect x="63" y="44" width="13" height="8" fill="#00bcd4" opacity=".85"/><path d="M38.5 46H40M80 46H81.5" stroke="#1b1b1b" stroke-width="1.6"/>';
 case 'medmask':return '<path d="M38.5 52L44 54M81.5 52L76 54" stroke="#90a4ae" stroke-width="1.4"/><path d="M43 53Q60 50 77 53L76 64Q60 72 44 64Z" fill="#b3e5fc" stroke="#1b1b1b" stroke-width="1.2" stroke-linejoin="round"/><path d="M46 57.5Q60 55 74 57.5M46 61.5Q60 59 74 61.5" fill="none" stroke="#81d4fa" stroke-width="1.2"/>';
 case 'ski':return '<rect x="36.5" y="43" width="47" height="6" fill="#263238"/><rect x="42" y="39" width="36" height="17" rx="7" fill="#ff9800" stroke="#1b1b1b" stroke-width="1.8"/><path d="M45 43Q52 40 60 42" fill="none" stroke="#fff3c4" stroke-width="2" stroke-linecap="round"/><path d="M60 52Q68 54 74 50" fill="none" stroke="#e65100" stroke-width="1.6"/>';
 case 'pilot':return '<rect x="36.5" y="44" width="47" height="5" fill="#6d4c41"/><g stroke="#1b1b1b" stroke-width="1"><circle cx="51" cy="47" r="7" fill="#b8860b"/><circle cx="69" cy="47" r="7" fill="#b8860b"/></g><circle cx="51" cy="47" r="5" fill="#a5d6f7"/><circle cx="69" cy="47" r="5" fill="#a5d6f7"/><path d="M48 45L50 43.5M66 45L68 43.5" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/><rect x="57" y="45" width="6" height="3" fill="#6d4c41"/>';
 case 'ninja':return '<path d="M38.5 52H81.5V62Q81.5 70 72 70H48Q38.5 70 38.5 62Z" fill="#263238" stroke="#1b1b1b" stroke-width="1.2"/><path d="M44 58Q60 62 76 58M48 64Q60 67 72 64" fill="none" stroke="#455a64" stroke-width="1.2"/>';
 case 'ball':return '<path d="M80 40Q88 26 86 18Q80 28 78 38Z" fill="#ab47bc" stroke="#1b1b1b" stroke-width="1"/><path d="M82 42Q94 34 96 24Q86 32 80 40Z" fill="#fdd835" stroke="#1b1b1b" stroke-width="1"/><path d="M40 45Q50 38 60 43Q70 38 81 44L80 51Q70 56 60 50Q50 56 41 52Z" fill="#8e24aa" stroke="#e3b23c" stroke-width="1.6"/><ellipse cx="52" cy="47.5" rx="4" ry="2.8" fill="#fff"/><ellipse cx="68" cy="47.5" rx="4" ry="2.8" fill="#fff"/><circle cx="52" cy="47.8" r="1.7" fill="#1b1b1b"/><circle cx="68" cy="47.8" r="1.7" fill="#1b1b1b"/>';
 case 'visor':return '<rect x="35" y="43" width="6" height="9" rx="2" fill="#90a4ae" stroke="#1b1b1b" stroke-width="1"/><rect x="79" y="43" width="6" height="9" rx="2" fill="#90a4ae" stroke="#1b1b1b" stroke-width="1"/><path d="M39 42H81L79 53H41Z" fill="#00e5ff" opacity=".85" stroke="#1b1b1b" stroke-width="1.4" stroke-linejoin="round"/><path d="M44 45H66" stroke="#e0f7fa" stroke-width="1.8" stroke-linecap="round"/><path d="M44 49.5H76" stroke="#18ffff" stroke-width="1" opacity=".8"/>';
 }
 return eyes0(e);
}
function hair(t,c){
 const d=sh(c,-.3),g=`stroke="${K}" stroke-width="1.3" stroke-linejoin="round"`;
 const cap=`<path d="M37 46Q35 26 60 26Q85 26 83 46Q79 37 70 38Q60 34 50 38Q41 37 37 46Z" fill="${c}" ${g}/>`;
 const lf=`<path d="M36 50Q34 26 60 26Q86 26 84 50Q80 38 70 37Q60 33 50 37Q40 38 36 50Z" fill="${c}" ${g}/>`;
 switch(t){
 case 'bob':return [`<path d="M33 46Q33 23 60 23Q87 23 87 46L87 66Q84 70 79 67L80 46H40L41 67Q36 70 33 66Z" fill="${c}" ${g}/>`,`<path d="M36 47Q34 25 60 25Q86 25 84 47Q78 41 60 41Q42 41 36 47Z" fill="${c}" ${g}/><path d="M46 30Q54 27 62 28" fill="none" stroke="${sh(c,.35)}" stroke-width="2" stroke-linecap="round"/>`];
 case 'messy':return ['',`<path d="M37 46L32 35L39 36L36 24L45 30L46 19L53 27L58 16L62 26L68 17L70 28L78 21L77 32L86 31L83 46Q78 38 60 37Q42 38 37 46Z" fill="${c}" ${g}/>`];
 case 'topbun':return [`<circle cx="60" cy="19" r="10" fill="${c}" ${g}/>`,cap+`<path d="M52 27Q60 24 68 27" fill="none" stroke="#ec407a" stroke-width="2.6"/>`];
 case 'headband':return ['',cap+`<rect x="36" y="35" width="48" height="6.5" rx="2" fill="#fafafa" ${g}/><rect x="37" y="37" width="46" height="2.2" fill="#e53935"/>`];
 case 'afro':{let s='';for(let i=0;i<14;i++){const a=Math.PI*2*i/14;s+=`<circle cx="${(60+29*Math.cos(a)).toFixed(1)}" cy="${(36+25*Math.sin(a)).toFixed(1)}" r="8"/>`}return [`<g fill="${c}" ${g}>${s}</g><ellipse cx="60" cy="36" rx="30" ry="26" fill="${c}"/>`,`<path d="M38 46Q38 34 50 33Q60 30 70 33Q82 34 82 46Q76 38 60 38Q44 38 38 46Z" fill="${c}" ${g}/>`]}
 case 'catears':return ['',`<g ${g}><path d="M38 38L39 13L55 28Z" fill="${c}"/><path d="M82 38L81 13L65 28Z" fill="${c}"/></g><path d="M41 30L42 18L50 27Z M79 30L78 18L70 27Z" fill="#f8a5c2"/>`+cap];
 case 'braids':{const br=x=>[54,62,70,78,86,94].map(y=>`<ellipse cx="${x}" cy="${y}" rx="4.6" ry="5"/>`).join('');return ['',`<g fill="${c}" ${g}>${br(35)}${br(85)}</g><circle cx="35" cy="100" r="2.6" fill="#ec407a" ${g}/><circle cx="85" cy="100" r="2.6" fill="#ec407a" ${g}/>`+cap]}
 case 'flower':return ['',cap+[[40,40,'#f48fb1'],[47,33,'#fafafa'],[55,29,'#ce93d8'],[65,29,'#f48fb1'],[73,33,'#fafafa'],[80,40,'#ce93d8']].map(([x,y,f])=>flw(x,y,3.2,f)).join('')];
 case 'buns':return [`<g fill="${c}" ${g}><circle cx="41" cy="24" r="9"/><circle cx="79" cy="24" r="9"/></g>`,cap];
 case 'mohawk':return ['',`<path d="M38 44Q37 28 60 28Q83 28 82 44Q76 36 60 36Q44 36 38 44Z" fill="${d}" opacity=".35"/><path d="M53 36L50 22L55 25L54 12L59 17L60 4L64 15L68 9L68 23L72 20L68 36Z" fill="${c}" ${g}/>`];
 case 'beret':return ['',cap+`<g ${g}><ellipse cx="56" cy="29" rx="25" ry="8.5" fill="#c62828"/><path d="M58 21V16" stroke="#c62828" stroke-width="3"/></g>`];
 case 'hardhat':return ['',`<g ${g}><path d="M38 39Q38 18 60 18Q82 18 82 39Z" fill="#fdd835"/><rect x="32" y="36" width="56" height="6" rx="2.5" fill="#fbc02d"/><path d="M54 19Q60 16 66 19V37H54Z" fill="#fbc02d"/></g>`];
 case 'wavy':return [`<path d="M34 42Q34 26 60 26Q86 26 86 42Q91 51 86 60Q91 69 86 78Q91 87 84 93Q60 97 36 93Q29 87 34 78Q29 69 34 60Q29 51 34 42Z" fill="${c}" ${g}/>`,lf];
 case 'headphones':return ['',cap+`<path d="M35 47Q35 18 60 18Q85 18 85 47" fill="none" stroke="#37474f" stroke-width="4"/><g ${g}><rect x="30" y="40" width="10" height="17" rx="4" fill="${c===('#e53935')?'#1e88e5':'#e53935'}"/><rect x="80" y="40" width="10" height="17" rx="4" fill="${c===('#e53935')?'#1e88e5':'#e53935'}"/></g>`];
 case 'vlong':return [`<path d="M34 42Q34 26 60 26Q86 26 86 42L93 122Q60 128 27 122Z" fill="${c}" ${g}/>`,lf];
 case 'clown':return [`<g fill="${c}" ${g}><circle cx="33" cy="38" r="11"/><circle cx="29" cy="53" r="9"/><circle cx="87" cy="38" r="11"/><circle cx="91" cy="53" r="9"/></g>`,''];
 case 'tophat':return ['',cap+`<g ${g}><rect x="44" y="1" width="32" height="33" rx="2" fill="#263238"/><ellipse cx="60" cy="34" rx="26" ry="5" fill="#263238"/></g><rect x="44.6" y="24" width="30.8" height="6" fill="#c62828"/>`];
 case 'fireh':return ['',`<g ${g}><path d="M36 40Q36 15 60 15Q84 15 84 40Z" fill="#c62828"/><path d="M27 40Q60 33 93 40L95 46Q60 39 25 46Z" fill="#b71c1c"/></g><path d="M60 15V35" stroke="#e3b23c" stroke-width="3"/><path d="M53 22H67V31Q60 37 53 31Z" fill="#e3b23c" ${g}/>`];
 case 'tiara':return [`<path d="M34 42Q34 26 60 26Q86 26 86 42L89 90Q60 96 31 90Z" fill="${c}" ${g}/>`,lf+`<path d="M44 33L48 24L52 30L56 19L60 27L64 19L68 30L72 24L76 33Q60 28 44 33Z" fill="#cfd8dc" ${g}/><circle cx="60" cy="27.5" r="2.4" fill="#29b6f6"/><circle cx="51.5" cy="29.5" r="1.6" fill="#81d4fa"/><circle cx="68.5" cy="29.5" r="1.6" fill="#81d4fa"/>`];
 case 'unicorn':return ['',cap+`<path d="M53 29L60 2L67 29Z" fill="#ffd54f" ${g}/><path d="M55 22L64 19M56.5 15L63 13M58 9L62 7.5" stroke="#e3b23c" stroke-width="1.4"/>`];
 case 'detective':return ['',cap+`<g ${g}><path d="M37 41Q37 19 60 19Q83 19 83 41Z" fill="#a1887f"/><path d="M40 39Q60 46 80 39L82 44Q60 52 38 44Z" fill="#8d6e63"/></g><path d="M44 26L46 40M52 21L53 40M60 19V40M68 21L67 40M76 26L74 40M39 33H81M41 27H79" stroke="#6d4c41" stroke-width=".9" opacity=".8"/><path d="M54 19Q60 13 60 19Q60 13 66 19" fill="none" stroke="#6d4c41" stroke-width="1.6"/>`];
 case 'rainbow':{const R=['#e53935','#fb8c00','#fdd835','#43a047','#1e88e5','#8e24aa'];let s='';[[40,40,7],[46,31,7],[55,27,7.5],[65,27,7.5],[74,31,7],[80,40,7],[36,50,5.5],[84,50,5.5]].forEach(([x,y,r],i)=>s+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${R[i%6]}"/>`);return [`<g ${g}>${s}</g>`,`<path d="M40 41Q48 34 60 35Q72 34 80 41" fill="none" stroke="#fafafa" stroke-width="1.4"/>`]}
 case 'ninja':return [`<path d="M82 36L98 30L93 41Z M83 40L99 47L90 48Z" fill="${c}" ${g}/>`,`<path fill-rule="evenodd" d="M34 46Q34 24 60 24Q86 24 86 46L86 66Q86 75 76 75H44Q34 75 34 66Z M45 41H75Q78 41 78 44V52Q78 55 75 55H45Q42 55 42 52V44Q42 41 45 41Z" fill="${c}" ${g}/><path d="M38 60Q60 66 82 60" fill="none" stroke="${sh(c,c==='#1d1d1d'?.25:-.25)}" stroke-width="1.2"/>`];
 case 'antenna':return ['',`<path d="M60 26V9" stroke="#78909c" stroke-width="2.4"/><circle cx="60" cy="8" r="4" fill="#ff1744" ${g}/><g ${g}><path d="M38 41Q38 26 60 26Q82 26 82 41Z" fill="#b0bec5"/><rect x="32" y="42" width="7" height="13" rx="2" fill="#90a4ae"/><rect x="81" y="42" width="7" height="13" rx="2" fill="#90a4ae"/></g><circle cx="46" cy="36" r="1.4" fill="#546e7a"/><circle cx="74" cy="36" r="1.4" fill="#546e7a"/><circle cx="60" cy="31" r="1.4" fill="#546e7a"/>`];
 case 'dragonhelm':return ['',`<g ${g}><path d="M39 30Q22 22 24 4Q30 20 44 24Z" fill="#fff8e1"/><path d="M81 30Q98 22 96 4Q90 20 76 24Z" fill="#fff8e1"/><path d="M50 22L54 10L58 20L62 8L66 20L70 12L72 24Z" fill="#e3b23c"/><path d="M34 52Q33 20 60 20Q87 20 86 52L80 52Q80 36 60 36Q40 36 40 52Z" fill="#2e7d32"/></g><path d="M44 30Q48 27 52 30M56 27Q60 24 64 27M68 30Q72 27 76 30M40 40Q43 37 46 40M74 40Q77 37 80 40" fill="none" stroke="#66bb6a" stroke-width="1.4"/><path d="M46 37L60 43L74 37" fill="none" stroke="#1b5e20" stroke-width="2.4" stroke-linejoin="round"/>`];
 case 'darkhelm':return ['',`<g ${g}><path d="M33 73L33 46Q33 17 60 17Q87 17 87 46L87 73Z" fill="#263238"/><path d="M57 18Q60 6 63 18Z" fill="#455a64"/><circle cx="36" cy="54" r="5" fill="#78909c"/><circle cx="84" cy="54" r="5" fill="#78909c"/></g><path d="M40 43L60 50L80 43L80 53L60 60L40 53Z" fill="#ff1744" opacity=".35"/><path d="M42 45L60 51L78 45L78 50L60 56L42 50Z" fill="#ff1744" stroke="#b71c1c" stroke-width="1"/><path d="M46 47.5L58 51.5" stroke="#ffcdd2" stroke-width="1.2" stroke-linecap="round"/><path d="M50 64H70M52 68H68" stroke="#78909c" stroke-width="2" stroke-linecap="round"/><path d="M40 30Q46 22 56 21" fill="none" stroke="#546e7a" stroke-width="2.4" stroke-linecap="round"/>`];
 }
 return hair0(t,c);
}
function top(t,c){
 if(NAT[t])return natTop(NAT[t]);
 const d=sh(c,-.25),o=on(c),w='#fafafa';
 const lap=f=>`<path d="M51 74L57 96L48 88Z M69 74L63 96L72 88Z" fill="${f}" stroke="${K}" stroke-width=".8"/>`;
 switch(t){
 case 'overall':return `<path d="M48 74L49 86M72 74L71 86" stroke="#3f6fb5" stroke-width="4"/><path d="M48 86H72L74 122H46Z" fill="#3f6fb5" stroke="${K}" stroke-width="1"/><rect x="54" y="94" width="12" height="9" rx="1.5" fill="none" stroke="#2c5592" stroke-width="1.2"/><circle cx="50.5" cy="89" r="1.8" fill="#fdd835"/><circle cx="69.5" cy="89" r="1.8" fill="#fdd835"/>`;
 case 'hawaii':return `<path d="M52 74L60 84L68 74Z" fill="${w}" stroke="${K}" stroke-width=".8"/>`+[[49,90,'#fdd835'],[70,96,'#ff7043'],[56,110,w],[73,113,'#fdd835'],[46,108,'#ff7043'],[63,95,w]].map(([x,y,f])=>`<path d="M${x-5} ${y+4}Q${x-2} ${y+1} ${x} ${y+5}" fill="#43a047"/>`+flw(x,y,2.6,f)).join('');
 case 'sailor':return `<path d="M45 74L60 92L75 74L80 90L60 100L40 90Z" fill="#1a237e" stroke="${K}" stroke-width="1"/><path d="M43 79L41 88M77 79L79 88" stroke="${w}" stroke-width="1.4"/><path d="M54 92H66L60 104Z" fill="#e53935" stroke="${K}" stroke-width=".8"/>`;
 case 'vest':{const L=y=>lx(y),R=y=>rx(y);return `<path d="M${L(74)} 74L53 74L53 122L${L(122)} 122Z M${R(74)} 74L67 74L67 122L${R(122)} 122Z" fill="#ff9800" stroke="${K}" stroke-width="1"/>`+[98,110].map(y=>`<path d="M${L(y)} ${y}H53V${y+4}H${L(y+4)}Z M${R(y)} ${y}H67V${y+4}H${R(y+4)}Z" fill="#e0e0e0"/>`).join('')}
 case 'tux':return `<path d="M51 74L60 104L69 74Z" fill="${w}" stroke="${K}" stroke-width="1"/>`+lap(sh(c,-.4))+`<path d="M60 78L53 74.5V81.5Z M60 78L67 74.5V81.5Z" fill="#1b1b1b"/><circle cx="60" cy="78" r="1.8" fill="#1b1b1b"/><circle cx="60" cy="88" r="1.2" fill="#1b1b1b"/><circle cx="60" cy="95" r="1.2" fill="#1b1b1b"/>`;
 case 'chefj':return `<path d="M50 74H70L68 80H52Z" fill="${sh(c,-.12)}" stroke="${K}" stroke-width=".8"/><path d="M64 80Q56 96 58 122" fill="none" stroke="${sh(c,-.3)}" stroke-width="1.2"/>`+[88,98,108].map(y=>`<circle cx="53" cy="${y}" r="1.7" fill="${sh(c,-.4)}"/><circle cx="67" cy="${y}" r="1.7" fill="${sh(c,-.4)}"/>`).join('');
 case 'doc':return lap(sh(c,-.12))+`<path d="M60 96V122" stroke="${sh(c,-.3)}" stroke-width="1.2"/><rect x="65" y="104" width="10" height="8" fill="none" stroke="${sh(c,-.3)}" stroke-width="1.2"/><path d="M67 101V107" stroke="#1e88e5" stroke-width="2"/><path d="M50 75Q45 99 60 102Q75 99 70 75" fill="none" stroke="#546e7a" stroke-width="2.2"/><path d="M60 102V107" stroke="#546e7a" stroke-width="2.2"/><circle cx="60" cy="110" r="3.6" fill="#cfd8dc" stroke="${K}" stroke-width="1"/>`;
 case 'schoolrobe':return `<path d="M53 76H67L69 122H51Z" fill="#9e9e9e" stroke="${K}" stroke-width=".8"/><path d="M52 74L60 86L68 74Z" fill="${w}" stroke="${K}" stroke-width=".8"/><path d="M58 78H62L63.5 100L60 104L56.5 100Z" fill="#283593" stroke="${K}" stroke-width=".8"/><path d="M57.5 84L62.5 81M57 90L63 87M56.8 96L63.2 93" stroke="#b0bec5" stroke-width="1.4"/><path d="M53 76L51 122M67 76L69 122" stroke="${sh(c,c==='#263238'?.3:-.4)}" stroke-width="1.4"/>`+star(74,90,3.4,'#cfd8dc');
 case 'firej':return `<path d="M60 74V122" stroke="${sh(c,.3)}" stroke-width="1.4"/>`+tz(100,105,'#fdd835',N)+tz(105,108,'#cfd8dc',N)+`<path d="M50 74L60 80L70 74" fill="none" stroke="#fdd835" stroke-width="2"/>`;
 case 'rock':return lap(sh(c,c==='#263238'?.18:-.35))+`<path d="M60 76L66 122" stroke="#cfd8dc" stroke-width="1.6"/>`+[[50,80],[52,86],[70,80],[68,86]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.1" fill="#cfd8dc"/>`).join('');
 case 'detect':return lap(sh(c,.2))+tz(108,113,sh(c,-.35),N)+`<rect x="56" y="107" width="8" height="7" fill="none" stroke="#e3b23c" stroke-width="1.6"/>`+[88,98].map(y=>`<circle cx="54" cy="${y}" r="1.6" fill="${sh(c,-.45)}"/><circle cx="66" cy="${y}" r="1.6" fill="${sh(c,-.45)}"/>`).join('');
 case 'skel':return `<path d="M60 76V120" stroke="${w}" stroke-width="3" stroke-linecap="round"/><path d="M50 84Q60 80 70 84M48 92Q60 88 72 92M47 100Q60 96 73 100" fill="none" stroke="${w}" stroke-width="2.2" stroke-linecap="round"/><path d="M52 112Q60 106 68 112Q60 118 52 112Z" fill="${w}"/>`;
 case 'ninja':return `<path d="M48 74L66 104" stroke="${sh(c,.22)}" stroke-width="3"/><path d="M72 74L60 92" stroke="${sh(c,.22)}" stroke-width="3"/>`+tz(111,117,sh(c,.3),N)+`<path d="M66 114L70 124M66 114L63 125" stroke="${sh(c,.3)}" stroke-width="2.6"/>`;
 case 'pirate2':return `<path d="M52 74L60 88L68 74Z" fill="${w}"/><path d="M57 80Q60 84 63 80Q60 90 57 80Z" fill="${w}" stroke="#bdbdbd" stroke-width=".8"/>`+lap(sh(c,-.3))+[90,100,110].map(y=>`<circle cx="53" cy="${y}" r="1.8" fill="#e3b23c"/><circle cx="67" cy="${y}" r="1.8" fill="#e3b23c"/>`).join('')+`<g fill="#e3b23c" stroke="${K}" stroke-width=".8"><ellipse cx="45" cy="76" rx="7" ry="3.4"/><ellipse cx="75" cy="76" rx="7" ry="3.4"/></g><path d="M40 79v4M43 79v4M46 79v4M49 79v4M71 79v4M74 79v4M77 79v4M80 79v4" stroke="#e3b23c" stroke-width="1.2"/>`;
 case 'ice':return tz(74,79,'#e3f2fd',N)+flake(60,98,11,'#fafafa',2)+star(47,86,2.4,'#fafafa')+star(73,110,2.2,'#fafafa')+star(72,86,1.8,'#e3f2fd')+star(48,112,1.8,'#e3f2fd');
 case 'robot':return `<rect x="48" y="83" width="24" height="20" rx="2" fill="#455a64" stroke="${K}" stroke-width="1"/><circle cx="54" cy="89" r="2.4" fill="#ff1744"/><circle cx="60" cy="89" r="2.4" fill="#76ff03"/><circle cx="66" cy="89" r="2.4" fill="#ffea00"/><rect x="52" y="95" width="16" height="4" rx="1" fill="#18ffff"/><path d="M50 109H70M50 113H70M50 117H70" stroke="${sh(c,-.4)}" stroke-width="1.4"/><circle cx="46" cy="78" r="1.4" fill="#546e7a"/><circle cx="74" cy="78" r="1.4" fill="#546e7a"/>`;
 case 'leather':return `<path d="M46 76L74 116M74 76L46 116" stroke="#4e342e" stroke-width="4"/><circle cx="60" cy="96" r="5" fill="#e3b23c" stroke="${K}" stroke-width="1"/><path d="M60 92Q63 96 60 100Q57 96 60 92Z" fill="#c62828"/>`+tz(116,121,'#4e342e',N);
 case 'royal':return `<path d="M42 74Q60 90 78 74L81 82Q60 99 39 82Z" fill="${w}" stroke="${K}" stroke-width="1"/>`+[[46,82],[54,87],[60,89],[66,87],[74,82]].map(([x,y])=>`<path d="M${x} ${y-1.5}V${y+1.5}M${x-1.2} ${y+.5}H${x+1.2}" stroke="#1b1b1b" stroke-width="1"/>`).join('')+`<path d="M46 92Q60 104 74 92" fill="none" stroke="#e3b23c" stroke-width="2" stroke-dasharray="2.4 1.2"/><circle cx="60" cy="101" r="3.6" fill="#e53935" stroke="#e3b23c" stroke-width="1.6"/>`;
 case 'darkarmor':return `<g fill="#37474f" stroke="${K}" stroke-width="1"><ellipse cx="45" cy="78" rx="8" ry="5"/><ellipse cx="75" cy="78" rx="8" ry="5"/><path d="M48 80H72L74 102Q60 108 46 102Z"/></g><circle cx="60" cy="91" r="7" fill="#ff1744" opacity=".3"/><circle cx="60" cy="91" r="4.2" fill="#ff1744" stroke="#b71c1c" stroke-width="1"/><circle cx="59" cy="90" r="1.4" fill="#ffcdd2"/><path d="M50 98H56M64 98H70" stroke="#78909c" stroke-width="1.4"/>`+tz(113,119,'#1b1b1b',N)+`<rect x="55" y="112.5" width="10" height="7" rx="1" fill="#90a4ae"/>`;
 }
 return top0(t,c);
}
function legs(t,c,skin){
 const d=sh(c,-.25),g=SW,o=on(c);
 const both=f=>f(36)+f(61);
 switch(t){
 case 'cargo':return both(x=>`<rect x="${x+2}" y="142" width="9" height="11" rx="1" fill="${d}" ${g}/>`);
 case 'stripes':return both(x=>[136,146,156,166].map(y=>`<rect x="${x}" y="${y}" width="23" height="4.5" fill="#fafafa"/>`).join(''));
 case 'sash':return `<rect x="36" y="121" width="48" height="7" fill="#263238" ${g}/><path d="M64 127L61 142M66 127L70 141" stroke="#263238" stroke-width="3.4"/><rect x="61" y="121" width="7" height="7" fill="#37474f"/>`;
 case 'stars':return [[42,138],[52,150],[44,162],[68,142],[78,154],[70,164]].map(([x,y])=>star(x,y,3,'#fdd835')).join('');
 case 'check':{let l='';for(let i=0;i<6;i++)l+=`<path d="M${38+i*9} 122L${34+i*10.5} 150" stroke="${o}" stroke-width="1.3" opacity=".5"/>`;return `<rect x="37" y="150" width="21" height="20" fill="${skin}" ${g}/><rect x="62" y="150" width="21" height="20" fill="${skin}" ${g}/><path d="M36 121H84L89 151H31Z" fill="${c}" ${g}/>`+l+`<path d="M34 131H86M32.5 141H87.5" stroke="${o}" stroke-width="1.3" opacity=".5"/>`}
 case 'utility':return `<rect x="35" y="120" width="50" height="8" rx="1.5" fill="#fdd835" ${g}/><g fill="#fbc02d" ${g}><rect x="39" y="121" width="7" height="9" rx="1"/><rect x="74" y="121" width="7" height="9" rx="1"/></g><circle cx="60" cy="124" r="4.6" fill="#fbc02d" ${g}/>`;
 case 'robe':return `<path d="M35 121H85L88 172H32Z" fill="${c}" ${g}/><path d="M60 128V172M46 128L42 172M74 128L78 172" stroke="${sh(c,c==='#263238'?.25:-.3)}" stroke-width="1.2"/>`;
 case 'gown':return `<path d="M36 121H84L97 175Q60 181 23 175Z" fill="${c}" ${g}/><path d="M48 124L40 176M60 124V178M72 124L80 176" stroke="${d}" stroke-width="1.1"/>`+[[30,170],[44,174],[60,175],[76,174],[90,170]].map(([x,y])=>star(x,y,2.2,'#fafafa')).join('');
 case 'fire':return both(x=>`<rect x="${x}" y="150" width="23" height="4" fill="#fdd835"/><rect x="${x}" y="154" width="23" height="2.5" fill="#cfd8dc"/>`);
 case 'ninja':return both(x=>[150,156,162].map(y=>`<path d="M${x} ${y+4}L${x+23} ${y}" stroke="${sh(c,.3)}" stroke-width="2"/>`).join(''));
 case 'robot':return both(x=>`<rect x="${x}" y="131" width="23" height="15" fill="${sh(c,.15)}" ${g}/><circle cx="${x+11.5}" cy="152" r="5" fill="#78909c" ${g}/><circle cx="${x+4}" cy="136" r="1.2" fill="#546e7a"/><circle cx="${x+19}" cy="136" r="1.2" fill="#546e7a"/>`);
 case 'space':return both(x=>`<rect x="${x+3}" y="146" width="17" height="10" rx="3" fill="#b0bec5" ${g}/>`)+`<rect x="40" y="134" width="9" height="7" rx="1" fill="none" stroke="#90a4ae" stroke-width="1.2"/>`;
 case 'armor':return both(x=>`<rect x="${x+2}" y="134" width="19" height="12" rx="2" fill="#37474f" ${g}/><rect x="${x+2}" y="149" width="19" height="16" rx="2" fill="#37474f" ${g}/><path d="M${x+11.5} 136V144M${x+11.5} 151V163" stroke="#ff1744" stroke-width="1.4" opacity=".85"/>`);
 }
 return legs0(t,c,skin);
}
function shoes(t,c){
 const g=`stroke="${K}" stroke-width="1.2" stroke-linejoin="round"`,d=sh(c,-.3);
 const pair=f=>f(35)+f(60);
 switch(t){
 case 'studs':return pair(x=>`<rect x="${x+3}" y="177" width="3" height="3.5" fill="#9e9e9e"/><rect x="${x+11}" y="177" width="3" height="3.5" fill="#9e9e9e"/><rect x="${x+19}" y="177" width="3" height="3.5" fill="#9e9e9e"/><rect x="${x}" y="167" width="25" height="11" rx="3" fill="${c}" ${g}/><path d="M${x+5} 173L${x+20} 169" stroke="${on(c)}" stroke-width="2"/>`);
 case 'slip':return pair(x=>`<ellipse cx="${x+6}" cy="163" rx="2.6" ry="6" fill="#fafafa" ${g}/><ellipse cx="${x+13}" cy="163" rx="2.6" ry="6" fill="#fafafa" ${g}/><rect x="${x-1}" y="166" width="27" height="13" rx="6.5" fill="#fafafa" ${g}/><circle cx="${x+7}" cy="171" r="1.2" fill="#1b1b1b"/><circle cx="${x+13}" cy="171" r="1.2" fill="#1b1b1b"/><circle cx="${x+10}" cy="174" r="1.3" fill="#f48fb1"/>`);
 case 'roller':return pair(x=>`<rect x="${x}" y="158" width="25" height="19" rx="3" fill="${c}" ${g}/><rect x="${x}" y="176" width="25" height="3" fill="#fafafa" ${g}/><circle cx="${x+5}" cy="183" r="3.6" fill="#ff9800" ${g}/><circle cx="${x+20}" cy="183" r="3.6" fill="#ff9800" ${g}/>`);
 case 'clown':return `<ellipse cx="38" cy="173" rx="17" ry="7.5" fill="${c}" ${g}/><ellipse cx="82" cy="173" rx="17" ry="7.5" fill="${c}" ${g}/><ellipse cx="32" cy="170" rx="5" ry="2.4" fill="#fff" opacity=".5"/><ellipse cx="88" cy="170" rx="5" ry="2.4" fill="#fff" opacity=".5"/>`;
 case 'skates':return pair(x=>`<path d="M${x+4} 178V184M${x+20} 178V184" stroke="#90a4ae" stroke-width="2"/><path d="M${x-2} 184H${x+27}Q${x+29} 184 ${x+28} 181" fill="none" stroke="#cfd8dc" stroke-width="2.4" stroke-linecap="round"/><rect x="${x}" y="156" width="25" height="22" rx="3" fill="${c}" ${g}/><path d="M${x+8} 160h9M${x+8} 165h9" stroke="${on(c)}" stroke-width="1.2"/>`);
 case 'firebt':return pair(x=>`<rect x="${x}" y="156" width="25" height="23" rx="3" fill="#263238" ${g}/><rect x="${x}" y="168" width="25" height="3.5" fill="#fdd835"/>`);
 case 'tabi':return pair(x=>`<rect x="${x}" y="166" width="25" height="12" rx="3" fill="${c}" ${g}/><path d="M${x+18} 172V178M${x+2} 168L${x+14} 172M${x+14} 168L${x+2} 172" stroke="${sh(c,.3)}" stroke-width="1.2"/>`);
 case 'curl':return pair(x=>`<path d="M${x} 168H${x+20}Q${x+30} 168 ${x+31} 160Q${x+35} 167 ${x+30} 174Q${x+24} 179 ${x} 178Z" fill="${c}" ${g}/><circle cx="${x+31}" cy="160" r="1.8" fill="#fdd835"/>`);
 case 'glass':return pair(x=>`<rect x="${x}" y="167" width="25" height="11" rx="4" fill="#b3e5fc" opacity=".9" ${g}/><rect x="${x+19}" y="176" width="4" height="5" fill="#81d4fa" ${g}/>`+star(x+8,172,2.6,'#fafafa'));
 case 'robot':return pair(x=>`<rect x="${x-1}" y="164" width="27" height="15" rx="2" fill="#b0bec5" ${g}/><rect x="${x-1}" y="176" width="27" height="3.5" fill="#455a64"/><circle cx="${x+4}" cy="169" r="1.3" fill="#546e7a"/><circle cx="${x+21}" cy="169" r="1.3" fill="#546e7a"/>`);
 case 'moon':return pair(x=>`<rect x="${x-1}" y="155" width="27" height="25" rx="5" fill="#eceff1" ${g}/><rect x="${x-1}" y="162" width="27" height="4" fill="${c}"/><rect x="${x-1}" y="176" width="27" height="4" rx="2" fill="#90a4ae"/>`);
 case 'armor':return pair(x=>`<rect x="${x}" y="154" width="25" height="25" rx="3" fill="#37474f" ${g}/><path d="M${x} 161H${x+25}M${x} 168H${x+25}" stroke="#546e7a" stroke-width="1.4"/><path d="M${x+12.5} 156V165" stroke="#ff1744" stroke-width="1.2" opacity=".8"/>`);
 }
 return shoes0(t,c);
}
function gloves(t,c){
 const g=SW,d=sh(c,-.25);
 const both=f=>f(30)+f(90);
 switch(t){
 case 'gloves':return both(x=>`<circle cx="${x}" cy="116" r="7" fill="${c}" ${g}/><path d="M${x-6} 110.5H${x+6}" stroke="${d}" stroke-width="2.4"/>`);
 case 'mitts':return both(x=>`<circle cx="${x}" cy="117" r="7.6" fill="${c}" ${g}/><ellipse cx="${x+(x<60?6:-6)}" cy="114" rx="3" ry="3.6" fill="${c}" ${g}/><rect x="${x-7}" y="107" width="14" height="5" rx="2.4" fill="#fafafa" ${g}/>`);
 case 'oven':return both(x=>`<rect x="${x-8}" y="107" width="16" height="19" rx="7" fill="${c}" ${g}/><circle cx="${x-3}" cy="114" r="1.2" fill="#fafafa"/><circle cx="${x+3}" cy="119" r="1.2" fill="#fafafa"/><circle cx="${x-2}" cy="122" r="1.2" fill="#fafafa"/>`);
 case 'boxing':return both(x=>`<rect x="${x-6}" y="104" width="12" height="7" rx="1.5" fill="#fafafa" ${g}/><circle cx="${x}" cy="117" r="10" fill="${c}" ${g}/><ellipse cx="${x-3}" cy="113" rx="3.4" ry="2.2" fill="#fff" opacity=".45"/>`);
 case 'hero':return both(x=>`<path d="M${x-8} 103L${x+8} 103L${x+6} 112L${x-6} 112Z" fill="${c}" ${g}/><circle cx="${x}" cy="116" r="7" fill="${c}" ${g}/>`);
 case 'paws':return both(x=>`<circle cx="${x}" cy="116" r="7.6" fill="${c}" ${g}/><circle cx="${x}" cy="118" r="2.6" fill="#f8bbd0"/><circle cx="${x-3.6}" cy="113" r="1.4" fill="#f8bbd0"/><circle cx="${x}" cy="111.6" r="1.4" fill="#f8bbd0"/><circle cx="${x+3.6}" cy="113" r="1.4" fill="#f8bbd0"/>`);
 case 'robot':return both(x=>`<path d="M${x-5} 120L${x-7} 128M${x} 121V130M${x+5} 120L${x+7} 128" stroke="#78909c" stroke-width="2.4" stroke-linecap="round"/><circle cx="${x}" cy="116" r="7" fill="#b0bec5" ${g}/><circle cx="${x}" cy="116" r="2.4" fill="#546e7a"/>`);
 case 'armor':return both(x=>`<rect x="${x-7.5}" y="108" width="15" height="16" rx="4" fill="#90a4ae" ${g}/><path d="M${x-7} 113H${x+7}M${x-7} 118H${x+7}" stroke="#607d8b" stroke-width="1.4"/>`);
 }
 return '';
}
function neck(t,c){
 const g=SW,o=on(c);
 switch(t){
 case 'tie':return `<path d="M57 73H63L62 78H58Z" fill="${sh(c,-.2)}" ${g}/><path d="M58 78L56 100L60 105L64 100L62 78Z" fill="${c}" ${g}/>`;
 case 'bow':return `<path d="M60 76L51 71V81Z M60 76L69 71V81Z" fill="${c}" ${g}/><circle cx="60" cy="76" r="2.4" fill="${sh(c,-.25)}" ${g}/>`;
 case 'scarf':{const st=lum(c)>.8?'#90a4ae':'#eceff1';return `<path d="M65 74L73 74L75 102L66 102Z" fill="${c}" ${g}/><path d="M66 80H73.4M66 86H73.8M66 92H74.2" stroke="${st}" stroke-width="2.6"/><path d="M67 102v4M70 102v4M73 102v4" stroke="${c}" stroke-width="1.4"/><rect x="45" y="67" width="30" height="10" rx="5" fill="${c}" ${g}/><path d="M51 67.5V76.5M57 67.5V76.5M63 67.5V76.5M69 67.5V76.5" stroke="${st}" stroke-width="2.6"/>`}
 case 'kerchief':return `<path d="M46 72H74L60 90Z" fill="${c}" ${g}/>`+[[54,76],[66,76],[60,82]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.3" fill="${o}"/>`).join('');
 case 'whistle':return `<path d="M52 71L60 92L68 71" fill="none" stroke="${c}" stroke-width="1.8"/><rect x="55" y="92" width="11" height="6" rx="3" fill="#cfd8dc" ${g}/><rect x="52" y="93" width="4" height="3" fill="#cfd8dc" ${g}/>`;
 case 'lei':return [[47,74],[49,81],[53,87],[60,90],[67,87],[71,81],[73,74]].map(([x,y],i)=>flw(x,y,2.6,i%2?'#f48fb1':'#ffb74d')).join('');
 case 'pearls':return [[48,74],[50,79],[53,84],[56.5,87],[60,88],[63.5,87],[67,84],[70,79],[72,74]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.1" fill="#fafafa" stroke="#bdbdbd" stroke-width=".7"/>`).join('');
 case 'cam':return `<path d="M50 72Q46 96 52 98M70 72Q74 96 68 98" fill="none" stroke="${c}" stroke-width="2"/><rect x="47" y="92" width="26" height="16" rx="3" fill="#37474f" ${g}/><circle cx="60" cy="100" r="5.4" fill="#78909c" ${g}/><circle cx="60" cy="100" r="2.6" fill="#263238"/><rect x="66" y="94" width="4" height="2.4" fill="#fdd835"/>`;
 case 'ruff':return `<ellipse cx="60" cy="74" rx="23" ry="6.5" fill="#fafafa" ${g}/><path d="M42 72L45 79M48 69.5L50 80M54 68.5L55 80.5M60 68V81M66 68.5L65 80.5M72 69.5L70 80M78 72L75 79" stroke="#bdbdbd" stroke-width="1"/>`;
 case 'chain':return `<path d="M48 73Q50 94 60 96Q70 94 72 73" fill="none" stroke="#e3b23c" stroke-width="2.6" stroke-dasharray="3 1.4"/>`+star(60,100,5,'#e3b23c','stroke="#1b1b1b" stroke-width="1"');
 }
 return '';
}
function backB(t,c){
 const g=SW;
 switch(t){
 case 'shell':{let s='';for(const [x,y] of [[44,84],[60,80],[76,84],[40,100],[80,100],[52,96],[68,96],[60,112],[44,114],[76,114]])s+=`<circle cx="${x}" cy="${y}" r="6" fill="none" stroke="#2e7d32" stroke-width="1.6"/>`;return `<rect x="26" y="66" width="68" height="58" rx="26" fill="#43a047" ${g}/>`+s}
 case 'tank':return `<g ${g}><rect x="80" y="58" width="17" height="54" rx="7" fill="#cfd8dc"/><rect x="85" y="52" width="7" height="8" fill="#90a4ae"/></g><rect x="80" y="70" width="17" height="4" fill="#e53935"/>`;
 case 'bat':return `<g fill="#4a148c" ${g}><path d="M46 84Q30 58 6 62Q14 70 10 80Q19 78 18 88Q27 84 28 96Q37 88 46 96Z"/><path d="M74 84Q90 58 114 62Q106 70 110 80Q101 78 102 88Q93 84 92 96Q83 88 74 96Z"/></g>`;
 case 'fairy':return `<g fill="rgba(179,229,252,.75)" stroke="#4fc3f7" stroke-width="1.4"><ellipse cx="30" cy="72" rx="20" ry="12" transform="rotate(-30 30 72)"/><ellipse cx="90" cy="72" rx="20" ry="12" transform="rotate(30 90 72)"/><ellipse cx="32" cy="100" rx="14" ry="8" transform="rotate(25 32 100)"/><ellipse cx="88" cy="100" rx="14" ry="8" transform="rotate(-25 88 100)"/></g>`+star(22,66,2.4,'#fff')+star(98,66,2.4,'#fff');
 case 'katana':return `<g transform="rotate(-40 60 96)" ${g}><rect x="56" y="36" width="8" height="92" rx="2" fill="#263238"/><rect x="56.5" y="20" width="7" height="17" fill="#8d6e63"/><rect x="51" y="36" width="18" height="3.5" rx="1" fill="#e3b23c"/></g>`;
 case 'icecape':return `<path d="M44 74L76 74L98 178Q60 186 22 178Z" fill="#b3e5fc" opacity=".92" ${g}/>`+flake(34,160,6,'#fafafa',1.4)+flake(86,150,7,'#fafafa',1.4)+flake(60,176,4,'#fafafa',1.2)+star(28,130,2.4,'#fff')+star(94,170,2.4,'#fff');
 case 'tail':return `<path d="M72 128Q100 146 106 172Q110 186 124 180Q112 176 110 160Q104 136 80 120Z" fill="#43a047" ${g}/><path d="M92 136L98 130L99 140M102 150L110 147L106 156M108 166L116 166L110 172" fill="#fdd835" ${g}/>`;
 case 'royal':return backB0('cape',c)+`<path d="M22 178Q60 186 98 178L96 169Q60 177 24 169Z" fill="#fafafa" ${g}/>`+[30,42,54,66,78,90].map(x=>`<path d="M${x} 173V177M${x-1.2} 175H${x+1.2}" stroke="#1b1b1b" stroke-width="1"/>`).join('');
 case 'dragonw':return `<g ${g}><path d="M46 82Q24 40 0 46Q8 58 2 70Q14 70 10 84Q22 82 22 96Q34 90 46 98Z" fill="#43a047"/><path d="M74 82Q96 40 120 46Q112 58 118 70Q106 70 110 84Q98 82 98 96Q86 90 74 98Z" fill="#43a047"/></g><path d="M46 84L4 50M46 88L8 74M46 92L20 92M74 84L116 50M74 88L112 74M74 92L100 92" stroke="#2e7d32" stroke-width="1.4"/>`;
 }
 return backB0(t,c);
}
function backF(t,c){
 if(t==='tank')return `<path d="M49 74L47 110M71 74L73 110" stroke="#455a64" stroke-width="3.4"/>`;
 if(t==='katana')return '<path d="M74 74L46 120" stroke="#5d4037" stroke-width="3"/>';
 if(t==='icecape'||t==='royal')return backF0('cape',c);
 if(t==='shell')return `<path d="M49 74L47 110M71 74L73 110" stroke="#2e7d32" stroke-width="3"/>`;
 return backF0(t,c);
}
function hand(t){
 const g=SW;
 switch(t){
 case 'spoon':return `<path d="M90 120L98 88" stroke="#a1887f" stroke-width="3.4" stroke-linecap="round"/><ellipse cx="99.5" cy="82" rx="5" ry="7.5" fill="#bcaaa4" ${g} transform="rotate(14 99.5 82)"/>`;
 case 'flower':return `<path d="M90 118L86 92M90 118L93 88M90 118L99 93" stroke="#43a047" stroke-width="1.8"/>`+flw(86,90,3.6,'#ec407a')+flw(93,85,3.6,'#ffb74d')+flw(100,91,3.6,'#ab47bc');
 case 'brush':return `<path d="M90 122L100 90" stroke="#ffb74d" stroke-width="3.4" stroke-linecap="round"/><rect x="98" y="83" width="5" height="6" fill="#cfd8dc" transform="rotate(18 100 86)"/><path d="M99 84Q101 74 104 82Z" fill="#1e88e5" ${g}/>`;
 case 'umbrella':return `<path d="M90 124V62" stroke="#455a64" stroke-width="2.4"/><path d="M90 124Q90 130 85 130" fill="none" stroke="#455a64" stroke-width="2.4"/><path d="M64 66Q90 34 116 66Q109.5 61 103 66Q96.5 61 90 66Q83.5 61 77 66Q70.5 61 64 66Z" fill="#e53935" ${g}/><path d="M90 40Q84 52 77 66M90 40Q96 52 103 66" fill="none" stroke="#b71c1c" stroke-width="1"/>`;
 case 'pan':return `<path d="M90 116L100 102" stroke="#212121" stroke-width="4" stroke-linecap="round"/><ellipse cx="106" cy="94" rx="13" ry="11" fill="#37474f" ${g}/><ellipse cx="106" cy="93" rx="8" ry="6.5" fill="#ffcc80" ${g}/>`;
 case 'hammer':return `<path d="M90 122L97 90" stroke="#8d6e63" stroke-width="4" stroke-linecap="round"/><rect x="88" y="82" width="20" height="9" rx="1.5" fill="#78909c" ${g} transform="rotate(12 98 86)"/>`;
 case 'mic':return `<path d="M90 120L95 100" stroke="#212121" stroke-width="4" stroke-linecap="round"/><circle cx="96.5" cy="95" r="6.5" fill="#b0bec5" ${g}/><path d="M92 93h9M92 97h9" stroke="#78909c" stroke-width="1"/>`;
 case 'wand2':return `<path d="M90 120L105 80" stroke="#6d4c41" stroke-width="3.2" stroke-linecap="round"/><path d="M90 120L93 112" stroke="#3e2723" stroke-width="4.4" stroke-linecap="round"/><circle cx="108" cy="74" r="1.6" fill="#fff59d"/><circle cx="112" cy="80" r="1.1" fill="#fff59d"/><circle cx="103" cy="71" r="1" fill="#fff59d"/>`;
 case 'docbag':return `<path d="M84 120Q92 108 100 120" fill="none" stroke="#3e2723" stroke-width="2.4"/><rect x="80" y="119" width="30" height="19" rx="3" fill="#43a047" ${g}/><path d="M95 123V134M89.5 128.5H100.5" stroke="#fafafa" stroke-width="3"/>`;
 case 'lantern':return `<path d="M90 116V104" stroke="#455a64" stroke-width="1.6"/><path d="M84 104Q90 98 96 104" fill="none" stroke="#455a64" stroke-width="1.6"/><g ${g}><rect x="82" y="104" width="16" height="4" fill="#455a64"/><rect x="83" y="108" width="14" height="18" fill="#fff59d"/><rect x="82" y="126" width="16" height="4" fill="#455a64"/></g><path d="M90 112Q93 117 90 121Q87 117 90 112Z" fill="#ff9800"/>`;
 case 'ext':return `<g ${g}><rect x="84" y="98" width="13" height="28" rx="5" fill="#e53935"/><rect x="87" y="93" width="7" height="6" fill="#212121"/></g><path d="M94 95Q104 92 104 104" fill="none" stroke="#212121" stroke-width="2.4"/><rect x="86.5" y="106" width="8" height="8" fill="#fafafa"/>`;
 case 'bow':return `<path d="M98 72Q122 116 98 160" fill="none" stroke="#6d4c41" stroke-width="3.4" stroke-linecap="round"/><path d="M98 72V160" stroke="#eceff1" stroke-width="1"/>`;
 case 'guitar':return `<path d="M98 104L114 68" stroke="#5d4037" stroke-width="4"/><rect x="110" y="60" width="8" height="10" rx="1.5" fill="#3e2723" transform="rotate(24 114 65)"/><g ${g}><circle cx="94" cy="122" r="11" fill="#d84315"/><circle cx="99" cy="108" r="8" fill="#d84315"/></g><circle cx="96" cy="114" r="3.4" fill="#3e2723"/><path d="M90 128L96 126" stroke="#3e2723" stroke-width="2"/>`;
 case 'shuriken':return `<path d="M101 82L104 93L115 96L104 99L101 110L98 99L87 96L98 93Z" fill="#b0bec5" ${g}/><circle cx="101" cy="96" r="2.4" fill="#455a64"/>`;
 case 'telescope':return `<g ${g} transform="rotate(40 90 116)"><rect x="86" y="84" width="8" height="34" rx="1" fill="#6d4c41"/><rect x="85" y="74" width="10" height="12" rx="1" fill="#e3b23c"/><rect x="84" y="66" width="12" height="9" rx="1" fill="#c99a1e"/></g>`;
 case 'icewand':return `<path d="M90 122L102 76" stroke="#90caf9" stroke-width="3.2" stroke-linecap="round"/>`+flake(104,70,9,'#4fc3f7',2.2)+`<circle cx="104" cy="70" r="2.6" fill="#e1f5fe" stroke="#4fc3f7"/>`;
 case 'torch':return `<path d="M90 122L98 92" stroke="#6d4c41" stroke-width="4.4" stroke-linecap="round"/><rect x="94" y="88" width="9" height="6" fill="#455a64" transform="rotate(15 98 91)"/><path d="M100 88Q88 76 98 62Q100 72 104 70Q110 80 100 88Z" fill="#ff7043" ${g}/><path d="M100 86Q95 79 100 72Q102 78 104 78Q104 84 100 86Z" fill="#fdd835"/>`;
 case 'staff':return `<path d="M86 150L102 62" stroke="#5d4037" stroke-width="3.6" stroke-linecap="round"/><path d="M97 64Q96 54 103 50M108 64Q111 54 104 50" fill="none" stroke="#5d4037" stroke-width="2"/><circle cx="103" cy="56" r="10" fill="#b388ff" opacity=".35"/><circle cx="103" cy="56" r="6.6" fill="#7c4dff" ${g}/><circle cx="101" cy="54" r="2" fill="#fff" opacity=".8"/>`;
 case 'scepter':return `<path d="M90 126L100 76" stroke="#e3b23c" stroke-width="3.6" stroke-linecap="round"/><path d="M92 78L94 66L98 72L101 63L104 72L108 67L107 79Z" fill="#e3b23c" ${g}/><circle cx="100" cy="76" r="5" fill="#e53935" ${g}/><circle cx="98.6" cy="74.6" r="1.4" fill="#fff" opacity=".8"/>`;
 case 'esword':return `<path d="M86 104L88 54L91 44L94 54L96 104Z" fill="#ff1744" opacity=".3"/><path d="M88 104L89.4 56L91 49L92.6 56L94 104Z" fill="#ff5252" stroke="#d50000" stroke-width=".8"/><path d="M91 100V58" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".9"/><g ${g}><rect x="84" y="104" width="14" height="4" rx="1.5" fill="#90a4ae"/><rect x="87.5" y="108" width="7" height="14" rx="1.5" fill="#37474f"/></g><path d="M88 112h6M88 116h6" stroke="#78909c" stroke-width="1"/>`;
 }
 return hand0(t);
}
function pet(t){
 const g=SW;
 switch(t){
 case 'frog':return `<g ${g}><ellipse cx="114" cy="174" rx="13" ry="8" fill="#66bb6a"/><circle cx="107" cy="165" r="5" fill="#66bb6a"/><circle cx="121" cy="165" r="5" fill="#66bb6a"/></g><circle cx="107" cy="165" r="2.8" fill="#fff"/><circle cx="121" cy="165" r="2.8" fill="#fff"/><circle cx="107.5" cy="165.5" r="1.4" fill="#1b1b1b"/><circle cx="121.5" cy="165.5" r="1.4" fill="#1b1b1b"/><path d="M107 175Q114 180 121 175" fill="none" stroke="#1b1b1b" stroke-width="1.2"/>`;
 case 'bunny':return `<g ${g}><ellipse cx="101" cy="149" rx="2.8" ry="9" fill="#eeeeee"/><ellipse cx="107" cy="148" rx="2.8" ry="9" fill="#eeeeee"/><ellipse cx="118" cy="173" rx="12" ry="9" fill="#eeeeee"/><circle cx="104" cy="164" r="7.5" fill="#eeeeee"/><circle cx="130" cy="171" r="3.6" fill="#fafafa"/></g><ellipse cx="101" cy="149" rx="1.2" ry="6" fill="#f8bbd0"/><ellipse cx="107" cy="148" rx="1.2" ry="6" fill="#f8bbd0"/><circle cx="102" cy="162" r="1.4" fill="#1b1b1b"/><circle cx="98" cy="165.5" r="1.4" fill="#f48fb1"/>`;
 case 'hamster':return `<g ${g}><circle cx="104" cy="160" r="3.4" fill="#ffb74d"/><circle cx="122" cy="160" r="3.4" fill="#ffb74d"/><ellipse cx="113" cy="172" rx="14" ry="11" fill="#ffb74d"/></g><ellipse cx="113" cy="176" rx="8" ry="6" fill="#fff3e0"/><circle cx="108" cy="167" r="1.5" fill="#1b1b1b"/><circle cx="118" cy="167" r="1.5" fill="#1b1b1b"/><circle cx="113" cy="170" r="1.2" fill="#f48fb1"/><ellipse cx="104" cy="172" rx="2.6" ry="1.8" fill="#ff8a80" opacity=".7"/><ellipse cx="122" cy="172" rx="2.6" ry="1.8" fill="#ff8a80" opacity=".7"/>`;
 case 'parrot':return `<g ${g}><path d="M114 172L120 190L110 188Z" fill="#1e88e5"/><ellipse cx="113" cy="166" rx="8" ry="12" fill="#e53935"/><circle cx="108" cy="152" r="7" fill="#e53935"/><path d="M116 160Q124 170 116 180Q112 170 116 160Z" fill="#43a047"/><path d="M102 150Q96 152 99 158Q101 155 103 155Z" fill="#fdd835"/></g><circle cx="106.5" cy="150" r="1.5" fill="#1b1b1b"/><path d="M110 178v4M115 178v4" stroke="#424242" stroke-width="1.6"/>`;
 case 'fox':return `<g ${g}><path d="M128 172Q146 168 140 150Q136 164 126 166Z" fill="#fb8c00"/><rect x="104" y="162" width="26" height="14" rx="6" fill="#fb8c00"/><rect x="106" y="174" width="5" height="8" fill="#fb8c00"/><rect x="122" y="174" width="5" height="8" fill="#fb8c00"/><path d="M96 158L101 142L106 152L112 142L116 158L106 166Z" fill="#fb8c00"/></g><path d="M139 152Q141 158 137 160Q136 155 139 152Z" fill="#fafafa"/><path d="M99 159L106 166L113 159L106 162Z" fill="#fafafa"/><circle cx="102" cy="154" r="1.4" fill="#1b1b1b"/><circle cx="110" cy="154" r="1.4" fill="#1b1b1b"/><circle cx="106" cy="164.5" r="1.4" fill="#1b1b1b"/>`;
 case 'bat':return `<g fill="#5e35b1" ${g}><path d="M112 140Q100 128 90 134Q96 138 94 144Q100 142 102 148Q106 142 112 146Z"/><path d="M112 140Q124 128 134 134Q128 138 130 144Q124 142 122 148Q118 142 112 146Z"/><ellipse cx="112" cy="142" rx="5" ry="6.5"/><path d="M108 137L108.5 132L111 135.5M116 137L115.5 132L113 135.5"/></g><circle cx="110" cy="141" r="1.2" fill="#fff"/><circle cx="114" cy="141" r="1.2" fill="#fff"/>`;
 case 'penguin':return `<g ${g}><path d="M106 182L104 186H112ZM118 182L116 186H124Z" fill="#fb8c00"/><ellipse cx="114" cy="166" rx="11" ry="16" fill="#263238"/></g><ellipse cx="114" cy="170" rx="7" ry="11" fill="#fafafa"/><circle cx="110.5" cy="157" r="1.6" fill="#fff"/><circle cx="117.5" cy="157" r="1.6" fill="#fff"/><circle cx="110.8" cy="157.2" r=".8" fill="#1b1b1b"/><circle cx="117.8" cy="157.2" r=".8" fill="#1b1b1b"/><path d="M111 161H117L114 165Z" fill="#fb8c00"/>`;
 case 'snowman':return `<g fill="#fafafa" ${g}><circle cx="114" cy="172" r="10"/><circle cx="114" cy="154" r="7.5"/></g><g ${g}><rect x="107" y="144" width="14" height="3" fill="#263238"/><rect x="109.5" y="136" width="9" height="9" fill="#263238"/></g><path d="M114 155L122 157L114 157.5Z" fill="#ff9800"/><circle cx="111.5" cy="152" r="1.1" fill="#1b1b1b"/><circle cx="116.5" cy="152" r="1.1" fill="#1b1b1b"/><circle cx="114" cy="168" r="1.3" fill="#1b1b1b"/><circle cx="114" cy="174" r="1.3" fill="#1b1b1b"/><path d="M107 162L119 162" stroke="#e53935" stroke-width="2.6"/>`;
 case 'robodog':return `<path d="M100 146V140" stroke="#78909c" stroke-width="1.6"/><circle cx="100" cy="139" r="2" fill="#ff1744"/><g ${g}><rect x="104" y="162" width="28" height="14" rx="3" fill="#b0bec5"/><rect x="106" y="175" width="6" height="8" fill="#90a4ae"/><rect x="124" y="175" width="6" height="8" fill="#90a4ae"/><rect x="94" y="146" width="20" height="17" rx="3" fill="#b0bec5"/><path d="M131 165L138 159" stroke-width="3" stroke="#90a4ae"/></g><rect x="98" y="151" width="12" height="4" rx="2" fill="#18ffff"/><path d="M98 159h8" stroke="#546e7a" stroke-width="1.4"/>`;
 case 'dragon':return `<g ${g}><path d="M124 170Q140 170 144 182L126 178Z" fill="#43a047"/><path d="M112 162L120 142L128 162Z" fill="#81c784"/><ellipse cx="116" cy="170" rx="13" ry="9" fill="#43a047"/><rect x="106" y="176" width="6" height="7" fill="#43a047"/><rect x="120" y="176" width="6" height="7" fill="#43a047"/><rect x="92" y="148" width="18" height="13" rx="5" fill="#43a047"/><path d="M98 149L96 141L101 147M104 149L104 141L107 148" fill="#fdd835"/></g><ellipse cx="116" cy="173" rx="7" ry="4.6" fill="#fff59d"/><circle cx="99" cy="153" r="1.6" fill="#1b1b1b"/><path d="M92 157Q88 156 86 158" stroke="#ff7043" stroke-width="2" stroke-linecap="round"/>`;
 case 'unicorn':return `<g ${g}><rect x="106" y="160" width="28" height="15" rx="7" fill="#fafafa"/><rect x="108" y="173" width="5" height="10" fill="#fafafa"/><rect x="126" y="173" width="5" height="10" fill="#fafafa"/><path d="M106 166L100 148L110 146L114 162Z" fill="#fafafa"/><rect x="94" y="142" width="18" height="11" rx="5" fill="#fafafa"/><path d="M104 143L108 128L110 144Z" fill="#ffd54f"/></g><path d="M111 144Q118 148 116 160" fill="none" stroke="#f48fb1" stroke-width="3"/><path d="M113 146Q121 150 119 162" fill="none" stroke="#81d4fa" stroke-width="2.4"/><path d="M134 164Q142 168 138 178" fill="none" stroke="#ce93d8" stroke-width="3"/><circle cx="101" cy="146" r="1.4" fill="#1b1b1b"/>`;
 case 'alien':return `<path d="M106 150L102 140M120 150L124 140" stroke="#7cb342" stroke-width="1.6"/><circle cx="102" cy="139" r="2.2" fill="#c6ff00"/><circle cx="124" cy="139" r="2.2" fill="#c6ff00"/><g fill="#8bc34a" ${g}><ellipse cx="113" cy="157" rx="12" ry="10"/><rect x="106" y="165" width="14" height="14" rx="5"/><rect x="106" y="177" width="5" height="6"/><rect x="115" y="177" width="5" height="6"/></g><ellipse cx="108" cy="157" rx="3.6" ry="4.6" fill="#1b1b1b" transform="rotate(-20 108 157)"/><ellipse cx="118" cy="157" rx="3.6" ry="4.6" fill="#1b1b1b" transform="rotate(20 118 157)"/><circle cx="107" cy="155" r="1" fill="#fff"/><circle cx="117" cy="155" r="1" fill="#fff"/>`;
 }
 return pet0(t);
}
function bg(t,c,x,y,w,hh){
 const R=(f,yy=y,hgt=hh)=>`<rect x="${x}" y="${yy}" width="${w}" height="${Math.max(0,hgt)}" fill="${f}"/>`,G=150,gh=y+hh-G;
 let s='';
 switch(t){
 case 'pitch':for(let i=0;i<8;i++)s+=`<rect x="${x+i*w/8}" y="${y}" width="${w/16}" height="${hh}" fill="#5aa95e"/>`;return R('#66bb6a')+s+`<path d="M${x+w/2-34} ${y+60}V${y+24}H${x+w/2+34}V${y+60}" fill="none" stroke="#fafafa" stroke-width="3"/><path d="M${x+w/2-30} ${y+28}H${x+w/2+30}M${x+w/2-30} ${y+36}H${x+w/2+30}M${x+w/2-30} ${y+44}H${x+w/2+30}M${x+w/2-30} ${y+52}H${x+w/2+30}" stroke="#fafafa" stroke-width=".7" opacity=".7"/><path d="M${x} ${y+62}H${x+w}" stroke="#fafafa" stroke-width="2"/>`;
 case 'forest':for(let i=0;i<9;i++){const tx=x+i*w/8+(rnd(i)*10-5),ty=G-30-rnd(i+5)*30;s+=`<rect x="${tx-2.5}" y="${G-20}" width="5" height="20" fill="#6d4c41"/><path d="M${tx-14} ${G-14}L${tx} ${ty}L${tx+14} ${G-14}Z" fill="${i%2?'#2e7d32':'#388e3c'}"/>`}return R('#b3e5fc')+s+R('#7cb342',G,gh);
 case 'sea':return R('#81d4fa')+`<circle cx="${x+w-22}" cy="${y+22}" r="11" fill="#ffe066"/>`+R('#1e88e5',120,y+hh-120)+[128,140,156,172].map((yy,i)=>`<path d="M${x} ${yy}q8 -4 16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0" fill="none" stroke="#90caf9" stroke-width="1.4" transform="translate(${i%2?-8:0} 0)"/>`).join('')+`<path d="M${x+18} 114H${x+44}L${x+40} 121H${x+22}Z" fill="#6d4c41"/><path d="M${x+31} 113V92L${x+42} 112Z" fill="#fafafa"/>`;
 case 'castle':{const cx=x+w/2;let cr='';for(let i=0;i<9;i++)cr+=`<rect x="${cx-46+i*10.4}" y="62" width="6" height="6" fill="#9e9e9e"/>`;return R('#90caf9')+`<g fill="#9e9e9e"><rect x="${cx-46}" y="68" width="92" height="90"/><rect x="${cx-62}" y="40" width="22" height="118"/><rect x="${cx+40}" y="40" width="22" height="118"/></g>${cr}<path d="M${cx-65} 41L${cx-51} 18L${cx-37} 41ZM${cx+37} 41L${cx+51} 18L${cx+65} 41Z" fill="#c62828"/><path d="M${cx-51} 18V8M${cx+51} 18V8" stroke="#5d4037" stroke-width="1.4"/><path d="M${cx-51} 8H${cx-43}L${cx-51} 13ZM${cx+51} 8H${cx+59}L${cx+51} 13Z" fill="#fdd835"/><rect x="${cx-55}" y="60" width="8" height="12" rx="4" fill="#424242"/><rect x="${cx+47}" y="60" width="8" height="12" rx="4" fill="#424242"/>`+R('#66bb6a',G,gh)}
 case 'city':for(let i=0;i<8;i++){const bw=w/8,bx=x+i*bw,bh=50+rnd(i+3)*60,by=G-bh+20;s+=`<rect x="${bx+1}" y="${by}" width="${bw-2}" height="${y+hh-by}" fill="${i%2?'#283593':'#303f9f'}"/>`;for(let j=0;j<6;j++)if(rnd(i*7+j)>.45)s+=`<rect x="${bx+4+(j%2)*(bw/2-2)}" y="${by+6+Math.floor(j/2)*12}" width="4" height="5" fill="#ffe082"/>`}return R('#1a237e')+`<circle cx="${x+20}" cy="${y+20}" r="9" fill="#fff9c4"/><circle cx="${x+24}" cy="${y+17}" r="8" fill="#1a237e"/>`+s;
 case 'snow':for(let i=0;i<30;i++)s+=`<circle cx="${x+rnd(i)*w}" cy="${y+rnd(i+50)*(G-y)}" r="${i%3?1.2:2}" fill="#fff"/>`;return R('#e3f2fd')+`<path d="M${x} ${G}L${x+40} ${y+40}L${x+80} ${G}Z" fill="#bbdefb"/><path d="M${x+60} ${G}L${x+110} ${y+30}L${x+w} ${G}Z" fill="#90caf9"/><path d="M${x+30} ${y+58}L${x+40} ${y+40}L${x+50} ${y+58}Q${x+40} ${y+54} ${x+30} ${y+58}Z M${x+97} ${y+52}L${x+110} ${y+30}L${x+123} ${y+52}Q${x+110} ${y+48} ${x+97} ${y+52}Z" fill="#fafafa"/>`+R('#fafafa',G,gh)+s;
 case 'stage':return R('#311b92')+`<path d="M${x+w/2-30} ${y}L${x+w/2-60} ${G+10}H${x+w/2-10}Z" fill="#fff59d" opacity=".25"/><path d="M${x+w/2+30} ${y}L${x+w/2+10} ${G+10}H${x+w/2+60}Z" fill="#fff59d" opacity=".25"/>`+R('#8d6e63',158,y+hh-158)+`<path d="M${x} ${y}H${x+28}Q${x+18} 90 ${x+26} 170H${x}Z M${x+w} ${y}H${x+w-28}Q${x+w-18} 90 ${x+w-26} 170H${x+w}Z" fill="#c62828"/><rect x="${x}" y="${y}" width="${w}" height="12" fill="#b71c1c"/>`;
 case 'volcano':return R('#ffccbc')+`<circle cx="${x+w/2+4}" cy="${y+12}" r="10" fill="#9e9e9e" opacity=".6"/><circle cx="${x+w/2+16}" cy="${y+4}" r="8" fill="#9e9e9e" opacity=".5"/><path d="M${x+w/2-70} ${G}L${x+w/2-12} ${y+34}H${x+w/2+12}L${x+w/2+70} ${G}Z" fill="#6d4c41"/><path d="M${x+w/2-12} ${y+34}H${x+w/2+12}L${x+w/2+8} ${y+50}L${x+w/2+2} ${y+44}L${x+w/2-4} ${y+56}L${x+w/2-8} ${y+44}Z" fill="#ff5722"/>`+R('#5d4037',G,gh);
 }
 return bg0(t,c,x,y,w,hh);
}
// ---------- Kostüme: ein Tipp zieht ein ganzes Kostüm an (eigene Figuren, keine Film-Figuren) ----------
const KBASE={eyes:'none',neck:'none',gloves:'none',hand:'none',back:'none',pet:'none'};
const KITS=[
 ['spaceknight','Dunkler Raumritter',{hair:'darkhelm',top:'darkarmor',topC:'#263238',legs:'armor',legsC:'#263238',shoes:'armor',shoesC:'#263238',gloves:'armor',glovesC:'#263238',hand:'esword',back:'cape',backC:'#263238',bg:'space',bgC:'#263238'}],
 ['wizkid','Zauberschüler',{hair:'wizard',eyes:'round',face:'smile',top:'schoolrobe',topC:'#263238',legs:'robe',legsC:'#263238',shoes:'curl',shoesC:'#263238',neck:'scarf',neckC:'#3949ab',hand:'wand2',pet:'owl',bg:'castle',bgC:'#3949ab'}],
 ['pirate','Pirat',{hair:'pirate',eyes:'patch',face:'stache',hairC:'#1d1d1d',top:'pirate2',topC:'#3949ab',legs:'stripes',legsC:'#e53935',shoes:'boots',shoesC:'#263238',hand:'telescope',pet:'parrot',bg:'sea',bgC:'#1e88e5'}],
 ['astro','Astronaut',{hair:'astro',top:'space',topC:'#fafafa',legs:'space',legsC:'#fafafa',shoes:'moon',shoesC:'#1e88e5',gloves:'gloves',glovesC:'#fafafa',hand:'flag',back:'jet',backC:'#e53935',bg:'space',bgC:'#263238'}],
 ['knight','Ritter',{hair:'knight',top:'knight',topC:'#e53935',legs:'knight',legsC:'#9e9e9e',shoes:'boots',shoesC:'#9e9e9e',gloves:'gloves',glovesC:'#9e9e9e',hand:'sword',back:'cape',backC:'#e53935',bg:'castle',bgC:'#43a047'}],
 ['ninja','Ninja',{hair:'ninja',hairC:'#1d1d1d',face:'brave',top:'ninja',topC:'#263238',legs:'ninja',legsC:'#263238',shoes:'tabi',shoesC:'#263238',gloves:'gloves',glovesC:'#263238',hand:'shuriken',back:'katana',bg:'forest',bgC:'#43a047'}],
 ['hero','Superheld',{hair:'short',eyes:'mask',face:'brave',top:'bolt',topC:'#1e88e5',legs:'utility',legsC:'#1e88e5',shoes:'boots',shoesC:'#e53935',gloves:'hero',glovesC:'#e53935',back:'cape',backC:'#e53935',bg:'city',bgC:'#3949ab'}],
 ['robot','Roboter',{face:'robo',hair:'antenna',top:'robot',topC:'#9e9e9e',legs:'robot',legsC:'#9e9e9e',shoes:'robot',shoesC:'#9e9e9e',gloves:'robot',glovesC:'#9e9e9e',pet:'robodog',bg:'stars',bgC:'#263238'}],
 ['royal','König / Königin',{hair:'crown',face:'smile',top:'royal',topC:'#8e24aa',legs:'gown',legsC:'#8e24aa',shoes:'plain',shoesC:'#e53935',neck:'pearls',neckC:'#fafafa',hand:'scepter',back:'royal',backC:'#e53935',bg:'castle',bgC:'#8e24aa'}],
 ['dragonrider','Drachenreiter',{hair:'dragonhelm',top:'leather',topC:'#6d4c41',legs:'belt',legsC:'#6d4c41',shoes:'boots',shoesC:'#6d4c41',gloves:'gloves',glovesC:'#6d4c41',hand:'torch',back:'dragonw',backC:'#43a047',pet:'dragon',bg:'volcano',bgC:'#e53935'}],
 ['detective','Detektiv',{hair:'detective',face:'stache',top:'detect',topC:'#6d4c41',legs:'plain',legsC:'#263238',shoes:'plain',shoesC:'#6d4c41',hand:'magni',pet:'dog',bg:'city',bgC:'#3949ab'}],
 ['chef','Koch / Köchin',{hair:'chef',face:'grin',top:'chefj',topC:'#fafafa',legs:'plain',legsC:'#263238',shoes:'plain',shoesC:'#263238',neck:'kerchief',neckC:'#e53935',hand:'pan',bg:'dots',bgC:'#fdd835'}],
 ['fire','Feuerwehr',{hair:'fireh',face:'brave',top:'firej',topC:'#263238',legs:'fire',legsC:'#263238',shoes:'firebt',shoesC:'#263238',gloves:'gloves',glovesC:'#fdd835',hand:'ext',back:'tank',backC:'#e53935',pet:'dog',bg:'city',bgC:'#3949ab'}],
 ['doc','Ärztin / Arzt',{eyes:'glasses',top:'doc',topC:'#fafafa',legs:'plain',legsC:'#00acc1',shoes:'sneak',shoesC:'#fafafa',hand:'docbag',pet:'mouse',bg:'plain',bgC:'#00acc1'}],
 ['football','Fußballstar',{hair:'headband',face:'grin',top:'jersey',topC:'#e53935',legs:'shorts',legsC:'#fafafa',shoes:'studs',shoesC:'#263238',pet:'ball',bg:'pitch',bgC:'#43a047'}],
 ['ice','Eisprinzessin / Eisprinz',{hair:'tiara',hairC:'#fafafa',face:'sparkle',top:'ice',topC:'#90caf9',legs:'gown',legsC:'#90caf9',shoes:'glass',shoesC:'#90caf9',back:'icecape',backC:'#90caf9',hand:'icewand',pet:'penguin',bg:'snow',bgC:'#90caf9'}],
 ['rock','Rockstar',{hair:'mohawk',hairC:'#ff7ac8',eyes:'sun',face:'cool',top:'rock',topC:'#263238',legs:'jeans',legsC:'#1e88e5',shoes:'boots',shoesC:'#263238',neck:'chain',neckC:'#e3b23c',hand:'guitar',bg:'stage',bgC:'#8e24aa'}],
 ['builder','Bauarbeiter/in',{hair:'hardhat',top:'vest',topC:'#1e88e5',legs:'cargo',legsC:'#1e88e5',shoes:'boots',shoesC:'#6d4c41',gloves:'gloves',glovesC:'#fdd835',hand:'hammer',bg:'meadow',bgC:'#43a047'}],
 ['vamp','Vampir',{face:'vamp',hair:'side',hairC:'#1d1d1d',top:'tux',topC:'#263238',legs:'plain',legsC:'#263238',shoes:'plain',shoesC:'#263238',back:'cape',backC:'#e53935',neck:'ruff',neckC:'#fafafa',pet:'bat',bg:'stars',bgC:'#263238'}],
 ['clown','Clown',{face:'clown',hair:'clown',hairC:'#fb8c00',top:'stripes',topC:'#fdd835',legs:'two',legsC:'#1e88e5',shoes:'clown',shoesC:'#e53935',neck:'bow',neckC:'#e53935',gloves:'gloves',glovesC:'#fafafa',hand:'balloon',bg:'stage',bgC:'#8e24aa'}],
 ['cowboy','Cowboy / Cowgirl',{hair:'cowboy',top:'shirt',topC:'#e53935',legs:'belt',legsC:'#1e88e5',shoes:'boots',shoesC:'#6d4c41',neck:'kerchief',neckC:'#e53935',pet:'dog',bg:'meadow',bgC:'#43a047'}],
 ['natstar','Nationalspieler/in',{hair:'headband',hairC:'#5a3a1e',face:'fan',top:'nt_de',legs:'shorts',legsC:'#263238',shoes:'studs',shoesC:'#263238',neck:'none',pet:'ball',bg:'pitch',bgC:'#43a047'}],
 ['skeleton','Gruselskelett',{face:'grin',top:'skel',topC:'#263238',legs:'plain',legsC:'#263238',shoes:'plain',shoesC:'#263238',gloves:'gloves',glovesC:'#fafafa',hand:'lantern',pet:'bat',bg:'stars',bgC:'#263238'}]];
CATS.find(c=>c.kit).items=KITS.map(([id,name])=>[id,name,null]);
// Teile nach Sternen sortieren, Abzeichen-Teile ans Ende
for(const c of CATS)if(!c.kit)c.items.sort((a,b)=>(typeof a[2]==='string'?1e9:a[2])-(typeof b[2]==='string'?1e9:b[2]));
// Sterne, die ein Kostüm braucht: das teuerste Teil bzw. die teuerste Farbe darin
function kitNeed(set){let need=0;for(const k in set){const c=CATS.find(c=>c.id===k&&!c.kit);if(c){const it=c.items.find(i=>i[0]===set[k]);if(it&&typeof it[2]==='number')need=Math.max(need,it[2])}const cc=CATS.find(c=>c.col===k);if(cc){const it=cc.pal.find(i=>i[0]===set[k]);if(it)need=Math.max(need,it[2]||0)}}return need}
// Ganze Figur als SVG. vb = Ausschnitt, back = Hintergrund zeichnen
// step 1/2: Laufbild (ein Bein angehoben, für die Figuren, die durch die Stadt laufen)
function figSvg(f,vb='0 -8 120 200',withBg=false,step=0){
 f=Object.assign({neck:'none',neckC:'#e53935',gloves:'none',glovesC:'#fafafa'},f);
 const g=`stroke="${K}" stroke-width="1.3" stroke-linejoin="round"`,v=vb.split(' ').map(Number);
 const J=natOf(f.top),tc=J?J.c:f.topC,td=J?sh(J.sl,-.12):sh(tc,-.18),pc=f.legsC,skin=f.skin,[hb,hf]=hair(f.hair,f.hairC);
 let s=withBg?bg(f.bg,f.bgC,v[0]-2,v[1]-2,v[2]+4,v[3]+4):'';
 s+=backB(f.back,f.backC)+hb;
 // Beine, Hüfte
 const lg=`<g ${g}><rect x="36" y="131" width="23" height="42" fill="${pc}"/><rect x="61" y="131" width="23" height="42" fill="${pc}"/><rect x="36" y="121" width="48" height="11" rx="1.5" fill="${sh(pc,-.15)}"/></g>`+legs(f.legs,pc,skin)+shoes(f.shoes,f.shoesC);
 if(step){const id='st'+step,L=step===1?-7:0,R=step===1?0:-7,hip=`<g clip-path="url(#${id}t)">${lg}</g>`;
  s+=`<defs><clipPath id="${id}l"><rect x="-40" y="128" width="100" height="130"/></clipPath><clipPath id="${id}r"><rect x="60" y="128" width="100" height="130"/></clipPath><clipPath id="${id}t"><rect x="-40" y="-60" width="200" height="188"/></clipPath></defs>`+
   `<g clip-path="url(#${id}l)"><g transform="translate(0 ${L})">${lg}</g></g><g clip-path="url(#${id}r)"><g transform="translate(0 ${R})">${lg}</g></g>${hip}`}
 else s+=lg;
 // Arme und Hände
 s+=`<g ${g}><rect x="-6" y="-2" width="12" height="38" rx="5.5" fill="${td}" transform="translate(42 78) rotate(18)"/><rect x="-6" y="-2" width="12" height="38" rx="5.5" fill="${td}" transform="translate(78 78) rotate(-18)"/>`+(J?`<rect x="-6" y="28" width="12" height="4" fill="${J.tr}" transform="translate(42 78) rotate(18)"/><rect x="-6" y="28" width="12" height="4" fill="${J.tr}" transform="translate(78 78) rotate(-18)"/>`:'');
 s+=`<circle cx="30" cy="116" r="6.5" fill="${skin}"/><circle cx="90" cy="116" r="6.5" fill="${skin}"/></g>`;
 s+=gloves(f.gloves,f.glovesC);
 // Rumpf
 s+=`<path d="M44 74L76 74L84 122L36 122Z" fill="${tc}" ${g}/>`+top(f.top,tc)+backF(f.back,f.backC);
 // Kopf
 s+=`<g ${g}><rect x="53" y="68" width="14" height="7" fill="${skin}"/><rect x="51" y="26" width="18" height="8" rx="2" fill="${skin}"/><rect x="38" y="32" width="44" height="38" rx="10" fill="${skin}"/></g>`;
 s+=`<path d="M42 38Q42 34 46 34" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".55"/>`;
 s+=neck(f.neck,f.neckC)+face(f.face,BEARD.includes(f.face)?f.hairC:skin)+eyes(f.eyes)+hf+hand(f.hand)+pet(f.pet);
 return `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${s}</svg>`;
}

// ---------- Speicher: Bibliothek mit Figuren je Kind ----------
const FK='lernstern-figur',MAXF=24;
let FS={};try{FS=JSON.parse(localStorage.getItem(FK))||{}}catch(e){}
FS.lib=FS.lib||{};FS.peak=FS.peak||{};FS.del=FS.del||{};FS.neu=FS.neu||{};   // del/neu: siehe Abgleich
const saveF=()=>{try{localStorage.setItem(FK,JSON.stringify(FS))}catch(e){}};
const kidOf=n=>KIDS.find(k=>k.name===n);
const lib=n=>FS.lib[n]=FS.lib[n]||[];
function totalStars(n){const k=kidOf(n);if(!k)return 0;let t=0;for(const [id] of SUB[k.cl])t+=stars[k.cl+id]||0;return t}
// Freischalten nach der höchsten je erreichten Sternzahl (Zurücksetzen nimmt nichts weg)
function peak(n){const t=totalStars(n);if(t>(FS.peak[n]||0)){FS.peak[n]=t;saveF()}return FS.peak[n]||0}
window.figStars=totalStars;window.figPeak=peak;

// ---------- Abgleich der Figuren zwischen den Geräten ----------
// Je Kind ein eigener Stand im Worker (/stadt mit dem Kürzel fig<kind>, dafür reicht der Worker ab v1.24):
// lib = [{id,name,fig,t}] und gelöschte Figuren als {id,t,del:1}, t = zuletzt geändert, coin = Höchststand der Sterne (siehe figPull).
// Zusammengeführt wird je Figur, die neuere Änderung gilt. Fehlt eine Figur im Cloud-Stand ohne Löschvermerk, bleibt sie erhalten.
// FS.del[kind]{id:t} = Löschvermerke, FS.neu[kind] = 1: es gibt Änderungen, die noch nicht in der Cloud sind.
const MAXDEL=200;
// Fehlende Teile kommen aus der Standardfigur. Die Namen sind sortiert, damit gleiche Figuren auch als Text gleich sind
const figClean=v=>{const a=Object.assign({},DEF.Alexander),o={};if(v&&typeof v==='object')for(const k of Object.keys(v).slice(0,40))if(/^[a-zA-Z]{1,12}$/.test(k)&&typeof v[k]==='string'&&/^[#a-zA-Z0-9_]{1,24}$/.test(v[k]))a[k]=v[k];for(const k of Object.keys(a).sort())o[k]=a[k];return o};
// Ein Stand in fester Form: jede Figur einmal, nach id sortiert (die id beginnt mit der Zeit, das ist also die Reihenfolge des Bauens)
function figNorm(L){
 const M=new Map(),js=JSON.stringify;
 for(const x of L){if(!x||typeof x.id!=='string'||!/^f[a-z0-9]{1,30}$/.test(x.id))continue;
  const t=+x.t||0,y=x.del?{id:x.id,t,del:1}:{id:x.id,name:String(x.name||'Figur').slice(0,20),fig:figClean(x.fig),t},o=M.get(x.id);
  if(!o||y.t>o.t||y.t===o.t&&js(y)>js(o))M.set(x.id,y)}
 const all=[...M.values()].sort((a,b)=>a.id<b.id?-1:1),old=new Set(all.filter(x=>x.del).sort((a,b)=>b.t-a.t).slice(MAXDEL));
 return all.filter(x=>!old.has(x));
}
const figState=n=>figNorm([...lib(n),...Object.entries(FS.del[n]||{}).map(([id,t])=>({id,t,del:1}))]);
let figBusy=false,figAgain=false,figTimer=null,figLast=0;
// Eine Figur wurde gebaut, geändert oder gelöscht: speichern und bald hochladen
function figChanged(n){
 FS.neu[n]=1;saveF();
 if(!sync||!SYNC_URL||figTimer)return;
 figTimer=setTimeout(()=>{figTimer=null;figSync()},cloudWait(figLast,1500));
}
// Erst den Cloud-Stand holen und zusammenführen, dann nur hochladen, was dort fehlt
async function figPull(n){
 const kid='fig'+n.toLowerCase(),r=await cityCall({kid,get:1});if(!r)return;
 const st=r.state||{},cloud=figNorm(Array.isArray(st.lib)?st.lib:[]),vor=JSON.stringify(figState(n)),pv=peak(n);
 const all=figNorm([...cloud,...figState(n)]),js=JSON.stringify(all);
 FS.lib[n]=all.filter(x=>!x.del);FS.del[n]={};for(const x of all)if(x.del)FS.del[n][x.id]=x.t;
 // Höchststand der Sterne: er folgt sonst aus den Sternen. Nur nach dem Zurücksetzen von Sternen muss er selbst mit
 const cp=+st.coin||0,p=Math.max(pv,cp),mehr=p>cp&&p>totalStars(n);
 FS.peak[n]=p;
 if(js===JSON.stringify(cloud)&&!mehr)delete FS.neu[n];
 saveF();
 if((js!==vor||p!==pv)&&['class','figlib','bauwelt'].includes(S.view))render();
 if(js===JSON.stringify(cloud)&&!mehr)return;
 const t=Math.max(Date.now(),(+st.t||0)+1);figLast=Date.now();
 const a=await cityCall({kid,put:{t,lib:all,coin:mehr?p:cp}});
 if(a&&a.state&&a.state.t===t){cloudCount();if(JSON.stringify(figState(n))===js){delete FS.neu[n];saveF()}}
}
window.figSync=async function(){
 if(!sync||!SYNC_URL||!window.cityCall)return;if(figBusy){figAgain=true;return}figBusy=true;
 clearTimeout(figTimer);figTimer=null;
 try{for(const k of KIDS)await figPull(k.name)}finally{figBusy=false}
 if(figAgain){figAgain=false;figSync()}
};
window.figFlush=free=>{if(KIDS.some(k=>FS.neu[k.name])&&free(figLast))figSync()};
// Datensicherung (sicherung.js). Zurückgeholte Figuren gelten als gerade geändert, sonst gewinnt ein neuerer Löschvermerk.
// Figuren, die es in der Datei nicht gibt, bleiben erhalten.
window.figSichern=n=>figNorm(lib(n));window.figHolen=figPull;
window.figZurueck=function(n,L){
 const da=new Map(figNorm(lib(n)).map(x=>[x.id,x])),gl=(a,b)=>!!a&&a.name===b.name&&JSON.stringify(a.fig)===JSON.stringify(b.fig);let ch=false;
 for(const x of figNorm(L)){if(x.del||gl(da.get(x.id),x))continue;x.t=Date.now();da.set(x.id,x);if(FS.del[n])delete FS.del[n][x.id];ch=true}
 if(ch){FS.lib[n]=figNorm([...da.values()]);figChanged(n)}
 peak(n);
};
KIDS.forEach(k=>peak(k.name));   // Höchststand merken, bevor ein Abgleich Sterne zurücksetzt

const isLock=(n,s,p)=>typeof s==='string'?!(window.hasBadge&&hasBadge(n,s)):(s||0)>p;
const lockTxt=s=>typeof s==='string'?'🔒 '+(window.badgeName?badgeName(s):s):'🔒 '+s+' ★';window.figSvg=figSvg;
const FULL=()=>'-20 -8 160 200'; // gleiche Größe für alle Figuren, Platz für Begleiter
const figBox=(f,cls)=>{const d=h('div',{className:cls});d.innerHTML=figSvg(f,FULL(f),true);return d};

// Neu freigeschaltete Teile zwischen zwei Sternständen
function unlockedBetween(a,b){const out=[];for(const c of CATS)for(const [id,name,s] of c.items)if(typeof s==='number'&&s>a&&s<=b)out.push(name);for(const p of [COL,SKIN,HAIRC])for(const [,name,s] of p)if(s&&s>a&&s<=b)out.push('Farbe '+name);return out}
function nextUnlock(p){let best=null;for(const c of CATS)for(const [,name,s] of c.items)if(typeof s==='number'&&s>p&&(!best||s<best[1]))best=[name,s];return best}
window.figNew=function(n,before,after){
 const list=unlockedBetween(Math.max(before,FS.peak[n]||0),after);peak(n);
 if(!list.length)return null;
 return h('div',{className:'fnew',role:'status'},h('p',{textContent:'🎁 Neu für deine Bausteinfiguren: '+list.join(', ')+'!'}),btn('🧱 Zu meinen Figuren',()=>go({view:'figlib',cl:S.cl,who:n}),'pri'));
};
// Knopf auf der Kinderseite mit kleiner Vorschau der Bibliothek
window.figRow=function(n){
 const L=lib(n),b=btn('',()=>go({view:'figlib',cl:S.cl,who:n}),'row');
 const strip=h('span',{className:'fstrip'});for(const x of L.slice(-5).reverse()){const d=h('span');d.innerHTML=figSvg(x.fig,'10 4 100 100',true);strip.append(d)}
 b.append(h('span',{},'🧱 Meine Bausteinfiguren',h('br'),h('small',{className:'mut',textContent:L.length?`${L.length} Figur${L.length>1?'en':''} gebaut`:'Baue deine erste Figur!'})),L.length?strip:h('span',{className:'mut',textContent:'▶'}));
 return b;
};
function newFig(n){const L=lib(n),base=Object.assign({},DEF[n]||DEF.Alexander);return {fid:null,name:'Figur '+(L.length+1),fig:base}}

// ---------- Bibliothek ----------
window.figLibRender=function(app){
 const n=S.who||AVCL[S.cl],L=lib(n),p=peak(n),nx=nextUnlock(p);
 const parts=[btn('← Zurück',()=>go({view:'class',cl:S.cl,who:n})),h('h1',{textContent:'🧱 Meine Bausteinfiguren'}),
  h('p',{className:'stars',textContent:`★ ${p} Sterne gesammelt`}),
  h('p',{className:'mut',textContent:'Baue Figuren und sammle sie hier. Mit mehr Sternen bekommst du neue Teile, deine Sterne bleiben dabei erhalten.'+(nx?` Nächstes Teil: ${nx[0]} ab ${nx[1]} ★.`:'')})];
 if(S.msg)parts.push(h('div',{className:'fb ok',role:'status',textContent:S.msg}));
 const add=btn(L.length<MAXF?'＋ Neue Figur bauen':`Bibliothek voll (${MAXF} Figuren)`,()=>go({view:'figur',cl:S.cl,who:n,cat:'face',ed:newFig(n)}),'pri');
 add.disabled=L.length>=MAXF;add.style.width='100%';parts.push(add);
 const grid=h('div',{className:'flib'});
 L.slice().reverse().forEach(x=>{const b=h('button',{type:'button',onclick:()=>go({view:'figur',cl:S.cl,who:n,cat:'face',ed:{fid:x.id,name:x.name,fig:Object.assign({},x.fig)}})});
  b.append(figBox(x.fig,'fl'),h('span',{textContent:x.name}));b.setAttribute('aria-label',x.name+' bearbeiten');grid.append(b)});
 if(L.length)parts.push(grid,h('p',{className:'mut',textContent:`${L.length} von ${MAXF} Plätzen belegt. Tippe auf eine Figur, um sie zu ändern.`}));
 else parts.push(h('p',{className:'mut',style:'text-align:center;margin-top:18px',textContent:'Noch keine Figuren. Leg los! 🎨'}));
 app.append(...parts);
};

// ---------- Baukasten (bearbeitet einen Entwurf, gespeichert wird erst mit „Speichern“) ----------
window.figRender=function(app){
 const n=S.who||AVCL[S.cl],p=peak(n),cat=CATS.find(c=>c.id===S.cat)||CATS[0];
 if(!S.ed)S.ed=newFig(n);
 const ed=S.ed,f=Object.assign({},DEF.Alexander,ed.fig);
 const set=(k,v)=>{ed.fig=Object.assign({},f,{[k]:v});render()};
 const box=h('div',{className:'fbox'},figBox(f,'big'));
 const nm=h('input',{type:'text',maxLength:20,value:ed.name,placeholder:'Name der Figur',oninput:e=>{ed.name=e.target.value},onchange:e=>{if(window.schutzText)schutzText(n,e.target.value,2)}});
 nm.setAttribute('aria-label','Name der Figur');
 const tabs=h('div',{className:'ftabs'},...CATS.map(c=>btn(c.name,()=>{S.cat=c.id;render()},c===cat?'on':'')));
 const grid=h('div',{className:cat.kit?'fgrid kit':'fgrid'});
 if(cat.kit)for(const [id,name,set] of KITS){
  const k=Object.assign({},f,KBASE,set),need=kitNeed(set),lock=need>p;
  const b=h('button',{type:'button',disabled:lock,onclick:()=>{ed.fig=k;render()}});
  const ic=h('div');ic.innerHTML=figSvg(k,cat.crop,true);b.append(ic,h('span',{textContent:name}));
  if(lock)b.append(h('span',{className:'lk',textContent:'🔒 '+need+' ★'}));
  b.setAttribute('aria-label','Kostüm '+name+(lock?', gesperrt: '+need+' ★':''));grid.append(b);
 }
 else for(const [id,name,s] of cat.items){
  const lock=isLock(n,s,p),t=Object.assign({},f,{hand:'none',back:'none',pet:'none'},{[cat.id]:id});
  const b=h('button',{type:'button',className:f[cat.id]===id?'on':'',disabled:lock,onclick:()=>set(cat.id,id)});
  const ic=h('div');ic.innerHTML=figSvg(t,cat.crop,cat.id==='bg');b.append(ic,h('span',{textContent:name}));
  if(lock)b.append(h('span',{className:'lk',textContent:lockTxt(s)}));
  b.setAttribute('aria-label',name+(lock?', gesperrt: '+lockTxt(s).slice(3):''));grid.append(b);
 }
 const save=()=>{const L=lib(n),name=(ed.name||'').trim()||'Figur '+(L.length+1);
  if(window.schutzText&&schutzText(n,name,2))return;
  if(ed.fid){const x=L.find(x=>x.id===ed.fid);if(x){x.name=name;x.fig=f;x.t=Math.max(Date.now(),(x.t||0)+1)}
   else{const t=Math.max(Date.now(),((FS.del[n]||{})[ed.fid]||0)+1);if(FS.del[n])delete FS.del[n][ed.fid];L.push({id:ed.fid,name,fig:f,t})}}   // inzwischen auf einem anderen Gerät gelöscht
  else{if(L.length>=MAXF)return;L.push({id:'f'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),name,fig:f,t:Date.now()})}
  figChanged(n);go({view:'figlib',cl:S.cl,who:n,msg:`✓ „${name}“ ist in deiner Bibliothek.`})};
 const sv=btn('💾 Speichern',save,'pri');
 const parts=[btn('← Abbrechen',()=>go({view:'figlib',cl:S.cl,who:n})),h('h1',{textContent:ed.fid?'🧱 Figur ändern':'🧱 Neue Figur'}),box,nm,
  h('div',{className:'subj'},sv,btn('🎲 Zufall',()=>{const o={},pick=a=>{const ok=a.filter(x=>!isLock(n,x[2],p));return ok[Math.floor(Math.random()*ok.length)]};
   for(const c of CATS){if(c.kit)continue;o[c.id]=pick(c.items)[0];if(c.col)o[c.col]=pick(c.pal)[0]}ed.fig=o;render()})),
  h('div',{style:'margin-top:14px'},tabs),...(cat.kit?[h('p',{className:'mut',textContent:'Tippe auf ein Kostüm, dann ziehst du alles auf einmal an. Danach kannst du jedes Teil einzeln ändern.'})]:[]),grid];
 if(cat.col&&cat.id==='top'&&natOf(f.top))parts.push(h('p',{className:'mut',style:'margin-top:12px',textContent:'⚽ Länder-Trikots haben die Farben ihres Landes und eine kleine Flagge.'}));
 else if(cat.col){
  const sw=h('div',{className:'fsw'});
  for(const [c,name,s] of cat.pal){const lock=(s||0)>p;const b=h('button',{type:'button',className:f[cat.col]===c?'on':'',disabled:lock,onclick:()=>set(cat.col,c),title:name+(lock?' (ab '+s+' ★)':'')});
   b.style.background=c;b.style.borderColor=lum(c)>.85?'#9e9e9e':c;if(lock){b.textContent='🔒';b.style.color=on(c)}b.setAttribute('aria-label',name+(lock?', ab '+s+' Sternen':''));sw.append(b)}
  parts.push(h('p',{style:'margin:14px 0 0;font-weight:700',textContent:cat.cname}),sw);
 }
 if(ed.fid){
  if(S.del){const bx=h('div',{className:'fb no',role:'alert'},h('p',{textContent:`„${ed.name}“ wirklich löschen?`}),h('div',{className:'subj'},btn('Ja, löschen',()=>{const x=lib(n).find(x=>x.id===ed.fid);(FS.del[n]=FS.del[n]||{})[ed.fid]=Math.max(Date.now(),((x||{}).t||0)+1);FS.lib[n]=lib(n).filter(x=>x.id!==ed.fid);figChanged(n);go({view:'figlib',cl:S.cl,who:n,msg:'Figur gelöscht.'})},'pri'),btn('Nein',()=>{S.del=false;render()})));parts.push(bx)}
  else{const d=btn('🗑 Figur löschen',()=>{S.del=true;render()},'no');d.style.width='100%';d.style.marginTop='14px';parts.push(d)}
 }
 const sv2=btn('💾 Speichern',save,'pri');sv2.style.width='100%';sv2.style.marginTop='10px';parts.push(sv2);
 app.append(...parts);
};
})();
