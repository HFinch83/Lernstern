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
.fgrid button.on{border-color:var(--acc);box-shadow:0 0 0 2px var(--acc)}.fgrid svg{width:70px;height:70px;display:block}
.fgrid button:disabled{opacity:.45}.fgrid .lk{color:var(--star);font-weight:700}
.fsw{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 12px}.fsw button{width:40px;height:40px;min-height:0;padding:0;border-radius:50%;font-size:.8rem}
.fsw button:disabled{opacity:.35}.fnew{background:var(--card);border:2px solid var(--star);border-radius:14px;padding:10px 12px;margin:10px 0}`;
document.head.append(st);

const K='#1b1b1b';
// ---------- Farben ----------
const COL=[['#e53935','Rot'],['#fb8c00','Orange'],['#fdd835','Gelb'],['#43a047','Grün'],['#00acc1','Türkis'],['#1e88e5','Blau'],['#3949ab','Dunkelblau'],['#8e24aa','Lila'],['#ec407a','Pink'],['#6d4c41','Braun'],['#fafafa','Weiß'],['#9e9e9e','Grau'],['#263238','Schwarz'],['#c0c9d4','Silber',100],['#e3b23c','Gold',200]];
const SKIN=[['#ffd23f','Baustein-Gelb'],['#f6d1b3','Hell'],['#e0ac69','Mittel'],['#c68642','Gebräunt'],['#8d5524','Dunkel'],['#5c3a21','Sehr dunkel'],['#7ed957','Alien-Grün',150],['#6ec6ff','Alien-Blau',250]];
const HAIRC=[['#5a3a1e','Braun'],['#1d1d1d','Schwarz'],['#f2d16b','Blond'],['#c4532a','Rot'],['#b0b0b0','Grau'],['#2f7de1','Blau',50],['#ff7ac8','Pink',80],['#44c767','Grün',120]];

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
const FACE=[['smile','Lächeln',0],['grin','Grinsen',0],['wink','Zwinkern',10],['wow','Staunen',20],['freck','Sommersprossen',30],['tongue','Zunge raus',40],['brave','Mutig',60],['beard','Bart',80],['stache','Schnurrbart',100],['vamp','Vampir',200],['robo','Roboter',300]];
const HAIR=[['none','Glatze',0],['short','Kurz',0],['side','Seitenscheitel',0],['long','Lang',10],['ponytail','Pferdeschwanz',15],['pigtail','Zöpfe',20],['cap','Kappe',25],['spiky','Stachelig',35],['beanie','Wollmütze',45],['curly','Locken',55],['party','Partyhut',70],['bunny','Hasenohren',90],['chef','Kochmütze',110],['cowboy','Cowboyhut',130],['pirate','Piratenhut',160],['knight','Ritterhelm',190],['viking','Wikingerhelm',230],['wizard','Zauberhut',280],['crown','Krone',350],['astro','Raumhelm',450],['fire','Feuerhaare','streak3'],['grad','Doktorhut','fleiss']];
const TOP=[['plain','Einfarbig',0],['stripes','Streifen',0],['star','Stern',5],['heart','Herz',10],['shirt','Hemd',20],['hoodie','Kapuzenpulli',30],['jersey','Trikot',40],['planet','Planet',55],['suit','Anzug',75],['bolt','Superheld',100],['pirate','Pirat',130],['knight','Rüstung',170],['robe','Zaubermantel',220],['space','Raumanzug',300],['rainbow','Regenbogen',400],['medal','Medaille','streak7']];
const LEGS=[['plain','Einfarbig',0],['shorts','Kurze Hose',0],['belt','Mit Gürtel',10],['jeans','Flicken',25],['track','Sporthose',40],['two','Zweifarbig',60],['skirt','Rock',80],['knight','Beinschienen',170]];
const SHOE=[['plain','Schuhe',0],['sneak','Turnschuhe',0],['boots','Stiefel',20],['sandal','Sandalen',35],['flip','Schwimmflossen',120],['rocket','Raketenschuhe',400],['bolt','Blitz-Schuhe','inarow']];
const EYES=[['none','Nichts',0],['glasses','Brille',0],['sun','Sonnenbrille',20],['mask','Heldenmaske',90],['goggle','Taucherbrille',120],['patch','Augenklappe',150],['mono','Monokel',250],['starg','Sternbrille','perfect']];
const HAND=[['none','Nichts',0],['book','Buch',0],['pencil','Stift',5],['ice','Eis',15],['magni','Lupe',30],['balloon','Luftballon',45],['racket','Schläger',65],['flag','Fahne',85],['fish','Angel',110],['shield','Schild',140],['sword','Schwert',180],['wand','Zauberstab',240],['cup','Pokal',500],['map','Landkarte','explorer']];
const BACK=[['none','Nichts',0],['bag','Rucksack',0],['cape','Umhang',50],['quiver','Köcher',150],['wings','Flügel',300],['jet','Raketenrucksack',450],['gold','Goldumhang','streak14'],['starcape','Sternenumhang','level10']];
const PET=[['none','Nichts',0],['ball','Fußball',10],['bball','Basketball',25],['cat','Katze',50],['dog','Hund',75],['mouse','Maus',100],['turtle','Schildkröte',150],['owl','Eule',220],['dino','Dino',320]];
const BG=[['plain','Einfarbig',0],['dots','Punkte',0],['stars','Sterne',40],['meadow','Wiese',100],['rainbow','Regenbogen',200],['space','Weltall',300]];

const CATS=[
 {id:'face',name:'🙂 Gesicht',items:FACE,col:'skin',pal:SKIN,cname:'Hautfarbe',crop:'26 22 68 56'},
 {id:'hair',name:'💇 Haare & Hut',items:HAIR,col:'hairC',pal:HAIRC,cname:'Haarfarbe',crop:'14 -6 92 90'},
 {id:'eyes',name:'👓 Brille',items:EYES,crop:'26 22 68 56'},
 {id:'top',name:'👕 Oberteil',items:TOP,col:'topC',pal:COL,cname:'Farbe',crop:'14 60 92 74'},
 {id:'legs',name:'👖 Hose',items:LEGS,col:'legsC',pal:COL,cname:'Farbe',crop:'20 112 80 72'},
 {id:'shoes',name:'👟 Schuhe',items:SHOE,col:'shoesC',pal:COL,cname:'Farbe',crop:'20 140 80 56'},
 {id:'hand',name:'🗡 In der Hand',items:HAND,crop:'4 20 120 150'},
 {id:'back',name:'🎒 Rücken',items:BACK,col:'backC',pal:COL,cname:'Farbe',crop:'0 30 120 160'},
 {id:'pet',name:'🐾 Begleiter',items:PET,crop:'60 120 90 80'},
 {id:'bg',name:'🖼 Hintergrund',items:BG,col:'bgC',pal:COL,cname:'Farbe',crop:'0 0 120 120'}];

const DEF={
 Johannes:{face:'grin',skin:'#ffd23f',hair:'side',hairC:'#5a3a1e',eyes:'none',top:'jersey',topC:'#1e88e5',legs:'plain',legsC:'#263238',shoes:'sneak',shoesC:'#e53935',hand:'none',back:'none',backC:'#e53935',pet:'none',bg:'plain',bgC:'#fdd835'},
 Alexander:{face:'smile',skin:'#ffd23f',hair:'short',hairC:'#f2d16b',eyes:'none',top:'star',topC:'#43a047',legs:'plain',legsC:'#1e88e5',shoes:'plain',shoesC:'#263238',hand:'none',back:'none',backC:'#8e24aa',pet:'none',bg:'plain',bgC:'#00acc1'}};

// ---------- Zeichnen ----------
// Gesicht (Kopf: x 38–82, y 32–70)
function face(f,c){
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
function eyes(e){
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
function hair(t,c){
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
function top(t,c){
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
function legs(t,c,skin){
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
function shoes(t,c){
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
function backB(t,c){ // hinter dem Körper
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
function backF(t,c){ // Träger vorne
 if(t==='bag'||t==='jet')return `<path d="M49 74L47 110M71 74L73 110" stroke="${sh(c,-.35)}" stroke-width="3.4"/>`;
 if(t==='quiver')return '<path d="M74 74L46 120" stroke="#5d4037" stroke-width="3"/>';
 if(t==='cape'||t==='gold'||t==='starcape')return `<path d="M44 74Q60 82 76 74" fill="none" stroke="#e3b23c" stroke-width="2.4"/><circle cx="50" cy="77" r="2.2" fill="#e3b23c"/><circle cx="70" cy="77" r="2.2" fill="#e3b23c"/>`;
 return '';
}
// Gegenstand in der rechten Hand (Hand bei 90,116); Schild in der linken (30,116)
function hand(t){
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
function pet(t){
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
function bg(t,c,x,y,w,hh){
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
// Ganze Figur als SVG. vb = Ausschnitt, back = Hintergrund zeichnen
function figSvg(f,vb='0 -8 120 200',withBg=false){
 const g=`stroke="${K}" stroke-width="1.3" stroke-linejoin="round"`,v=vb.split(' ').map(Number);
 const tc=f.topC,td=sh(tc,-.18),pc=f.legsC,skin=f.skin,[hb,hf]=hair(f.hair,f.hairC);
 let s=withBg?bg(f.bg,f.bgC,v[0]-2,v[1]-2,v[2]+4,v[3]+4):'';
 s+=backB(f.back,f.backC)+hb;
 // Beine, Hüfte
 s+=`<g ${g}><rect x="36" y="131" width="23" height="42" fill="${pc}"/><rect x="61" y="131" width="23" height="42" fill="${pc}"/><rect x="36" y="121" width="48" height="11" rx="1.5" fill="${sh(pc,-.15)}"/></g>`;
 s+=legs(f.legs,pc,skin)+shoes(f.shoes,f.shoesC);
 // Arme und Hände
 s+=`<g ${g}><rect x="-6" y="-2" width="12" height="38" rx="5.5" fill="${td}" transform="translate(42 78) rotate(18)"/><rect x="-6" y="-2" width="12" height="38" rx="5.5" fill="${td}" transform="translate(78 78) rotate(-18)"/>`;
 s+=`<circle cx="30" cy="116" r="6.5" fill="${skin}"/><circle cx="90" cy="116" r="6.5" fill="${skin}"/></g>`;
 // Rumpf
 s+=`<path d="M44 74L76 74L84 122L36 122Z" fill="${tc}" ${g}/>`+top(f.top,tc)+backF(f.back,f.backC);
 // Kopf
 s+=`<g ${g}><rect x="53" y="68" width="14" height="7" fill="${skin}"/><rect x="51" y="26" width="18" height="8" rx="2" fill="${skin}"/><rect x="38" y="32" width="44" height="38" rx="10" fill="${skin}"/></g>`;
 s+=`<path d="M42 38Q42 34 46 34" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".55"/>`;
 s+=face(f.face,f.face==='beard'||f.face==='stache'?f.hairC:skin)+eyes(f.eyes)+hf+hand(f.hand)+pet(f.pet);
 return `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${s}</svg>`;
}

// ---------- Speicher: Bibliothek mit Figuren je Kind ----------
const FK='lernstern-figur',MAXF=24;
let FS={};try{FS=JSON.parse(localStorage.getItem(FK))||{}}catch(e){}
FS.lib=FS.lib||{};FS.peak=FS.peak||{};
const saveF=()=>{try{localStorage.setItem(FK,JSON.stringify(FS))}catch(e){}};
const kidOf=n=>KIDS.find(k=>k.name===n);
const lib=n=>FS.lib[n]=FS.lib[n]||[];
function totalStars(n){const k=kidOf(n);if(!k)return 0;let t=0;for(const [id] of SUB[k.cl])t+=stars[k.cl+id]||0;return t}
// Freischalten nach der höchsten je erreichten Sternzahl (Zurücksetzen nimmt nichts weg)
function peak(n){const t=totalStars(n);if(t>(FS.peak[n]||0)){FS.peak[n]=t;saveF()}return FS.peak[n]||0}
window.figStars=totalStars;window.figPeak=peak;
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
 const nm=h('input',{type:'text',maxLength:20,value:ed.name,placeholder:'Name der Figur',oninput:e=>{ed.name=e.target.value}});
 nm.setAttribute('aria-label','Name der Figur');
 const tabs=h('div',{className:'ftabs'},...CATS.map(c=>btn(c.name,()=>{S.cat=c.id;render()},c===cat?'on':'')));
 const grid=h('div',{className:'fgrid'});
 for(const [id,name,s] of cat.items){
  const lock=isLock(n,s,p),t=Object.assign({},f,{hand:'none',back:'none',pet:'none'},{[cat.id]:id});
  const b=h('button',{type:'button',className:f[cat.id]===id?'on':'',disabled:lock,onclick:()=>set(cat.id,id)});
  const ic=h('div');ic.innerHTML=figSvg(t,cat.crop,cat.id==='bg');b.append(ic,h('span',{textContent:name}));
  if(lock)b.append(h('span',{className:'lk',textContent:lockTxt(s)}));
  b.setAttribute('aria-label',name+(lock?', gesperrt: '+lockTxt(s).slice(3):''));grid.append(b);
 }
 const save=()=>{const L=lib(n),name=(ed.name||'').trim()||'Figur '+(L.length+1);
  if(ed.fid){const x=L.find(x=>x.id===ed.fid);if(x){x.name=name;x.fig=f}}
  else{if(L.length>=MAXF)return;L.push({id:'f'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),name,fig:f})}
  saveF();go({view:'figlib',cl:S.cl,who:n,msg:`✓ „${name}“ ist in deiner Bibliothek.`})};
 const sv=btn('💾 Speichern',save,'pri');
 const parts=[btn('← Abbrechen',()=>go({view:'figlib',cl:S.cl,who:n})),h('h1',{textContent:ed.fid?'🧱 Figur ändern':'🧱 Neue Figur'}),box,nm,
  h('div',{className:'subj'},sv,btn('🎲 Zufall',()=>{const o={},pick=a=>{const ok=a.filter(x=>!isLock(n,x[2],p));return ok[Math.floor(Math.random()*ok.length)]};
   for(const c of CATS){o[c.id]=pick(c.items)[0];if(c.col)o[c.col]=pick(c.pal)[0]}ed.fig=o;render()})),
  h('div',{style:'margin-top:14px'},tabs),grid];
 if(cat.col){
  const sw=h('div',{className:'fsw'});
  for(const [c,name,s] of cat.pal){const lock=(s||0)>p;const b=h('button',{type:'button',className:f[cat.col]===c?'on':'',disabled:lock,onclick:()=>set(cat.col,c),title:name+(lock?' (ab '+s+' ★)':'')});
   b.style.background=c;b.style.borderColor=lum(c)>.85?'#9e9e9e':c;if(lock){b.textContent='🔒';b.style.color=on(c)}b.setAttribute('aria-label',name+(lock?', ab '+s+' Sternen':''));sw.append(b)}
  parts.push(h('p',{style:'margin:14px 0 0;font-weight:700',textContent:cat.cname}),sw);
 }
 if(ed.fid){
  if(S.del){const bx=h('div',{className:'fb no',role:'alert'},h('p',{textContent:`„${ed.name}“ wirklich löschen?`}),h('div',{className:'subj'},btn('Ja, löschen',()=>{FS.lib[n]=lib(n).filter(x=>x.id!==ed.fid);saveF();go({view:'figlib',cl:S.cl,who:n,msg:'Figur gelöscht.'})},'pri'),btn('Nein',()=>{S.del=false;render()})));parts.push(bx)}
  else{const d=btn('🗑 Figur löschen',()=>{S.del=true;render()},'no');d.style.width='100%';d.style.marginTop='14px';parts.push(d)}
 }
 const sv2=btn('💾 Speichern',save,'pri');sv2.style.width='100%';sv2.style.marginTop='10px';parts.push(sv2);
 app.append(...parts);
};
})();
