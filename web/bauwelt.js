// Bauwelt: jedes Kind hat eigene Bauplätze aus bunten Blöcken (eigenes Design).
// Neue Blöcke werden mit Sternen (höchste je erreichte Zahl, nichts wird verbraucht)
// und mit Abzeichen freigeschaltet. Bauten werden pro Gerät gespeichert (lernstern-bau).
(function(){
const st=document.createElement('style');
st.textContent=`.bwc{display:block;width:100%;height:min(54vh,460px);border-radius:16px;background:linear-gradient(#bfe6ff,#eaf7ff);touch-action:none;margin:8px 0}
@media (prefers-color-scheme:dark){.bwc{background:linear-gradient(#1d2b55,#2c3f73)}}
.mondbild{display:block;width:100%;height:190px;border-radius:12px;margin-bottom:8px}.mondflug{display:block;width:100%;height:70vh;border-radius:16px;margin:8px 0}
.bwbar{display:flex;gap:4px}.bwbar button{flex:1;min-width:0;padding:4px 0;min-height:46px;font-size:1.05rem}
.bwpal .on{border-color:var(--acc);box-shadow:0 0 0 2px var(--acc)}
.bwpal{display:grid;grid-auto-flow:column;grid-template-rows:auto auto;grid-auto-columns:92px;gap:8px;margin:0 -18px;padding:3px 18px 12px;overflow-x:auto;scrollbar-width:thin}.bwpal>p{grid-column:1/span 3}
.bwpal button{padding:6px 4px;min-height:98px;justify-content:center;hyphens:auto;-webkit-hyphens:auto;display:flex;flex-direction:column;align-items:center;font-size:.8rem;line-height:1.1}
.bwpal canvas,.bwpal .fi{width:48px;height:48px;display:block}.bwpal .fi svg{width:100%;height:100%}
.bwpal button:disabled{opacity:.45}.bwpal .lk{color:var(--star);font-weight:700}
.bwlib{display:grid;grid-auto-flow:dense;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:10px;margin-top:14px}
.bwlib button{padding:6px;display:flex;flex-direction:column;align-items:center;gap:4px;font-weight:700;font-size:.95rem}
.bwhs{display:flex;flex-direction:column;gap:6px}.bwhs>button:first-child{flex:1}.bwlib .bwvh{min-height:44px;flex-direction:row;justify-content:center;font-size:.9rem}
.bwlib .fb button{font-size:1rem;padding:10px}.bwlib canvas{width:100%;height:110px;display:block;border-radius:10px;background:linear-gradient(#bfe6ff,#eaf7ff)}
.bwhint{font-size:.9rem;margin:2px 0 6px}.bwraub{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:4px}.bwraub button{padding:6px 2px;min-width:0;display:flex;flex-direction:column;align-items:center;font-size:.9rem;line-height:1.2;overflow-wrap:anywhere}.bwraub .on{border-color:var(--acc);box-shadow:0 0 0 2px var(--acc)}.bwgift{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}.bwgift button{flex:1 1 60px;min-height:44px;font-weight:700;flex-direction:column}.bwgn{font-size:1.1rem;font-weight:700;animation:bwgnPop .7s}@keyframes bwgnPop{0%{transform:scale(.7);opacity:0}60%{transform:scale(1.06)}100%{transform:none}}.bwcv{position:relative}.bwtopv{position:absolute;right:10px;bottom:10px}.bwob{position:absolute;top:18px;left:18px;right:84px;display:flex;gap:8px;align-items:center;pointer-events:none}.bwob>*{pointer-events:auto}
.bwcv button{border:0;background:var(--card);min-height:44px;border-radius:14px;padding:4px 12px;font-size:.9rem;font-weight:700;box-shadow:0 2px 8px rgba(10,18,38,.16)}.bwcv .bk{width:44px;height:44px;padding:0}.bwcv .bwk{display:flex;flex-wrap:wrap;gap:2px 12px;font-size:1rem;align-content:center}.bwk.up{animation:bwcUp .6s}.bwk.down{animation:bwcDn .6s}.bwcv .on{background:var(--acc);color:var(--bg)}
.v-bau .bwcv{margin:-18px -18px 14px}.v-bau .bwcv .bwc{margin:0;border-radius:0}.bwzm{position:absolute;right:18px;top:84px;display:grid;gap:8px}.bwzm button{width:44px;padding:0;font-size:1.15rem}.bwcv .bwtop{position:absolute;left:18px;bottom:14px;margin:0;gap:8px}.bwcv .bwtop .bwtopv{position:static}
.bwseg{display:flex;background:var(--soft);border-radius:16px;padding:4px;margin:12px 0 4px}.bwseg button{flex:1;min-width:0;border:0;background:none;min-height:46px;border-radius:13px;padding:4px;font-size:.95rem}.bwseg .on{background:var(--acc);color:var(--bg)}.bwname{display:block;margin-top:18px}.bwname input{margin-top:4px}
@keyframes bwcUp{40%{transform:scale(1.18);background:#c8f7c5}}@keyframes bwcDn{40%{transform:scale(.9);background:#ffd6d6}}
.bwtabs{display:flex;gap:20px;margin:6px -18px 8px;padding:0 18px;overflow-x:auto;scrollbar-width:none}.bwtabs::-webkit-scrollbar{display:none}.bwtabs button{flex:none;min-height:44px;padding:4px 0;font-size:.98rem;border:0;border-bottom:3px solid transparent;border-radius:0;background:none;color:var(--mut)}
.bwtabs .on{border-color:var(--acc);color:var(--ink)}.bwtop{display:flex;gap:6px;align-items:center;margin:8px 0 0}.bwtop button{min-height:44px;padding:6px 12px}.bwtop .bwk{flex:1;text-align:left;font-weight:700;font-size:.95rem}.bwinfo p{margin:.25em 0;font-size:.95rem}.bwrep{width:100%;margin-top:6px;min-height:44px;padding:6px;font-weight:700;border-color:var(--star)}.bwev{margin-top:6px;padding:8px 12px;border-radius:14px;background:var(--card);border:2px solid var(--star);font-weight:700;font-size:.95rem}.bwev.pop{animation:mPop .35s}.evm{display:flex;align-items:center;gap:8px;cursor:pointer}.evm span:first-child{flex:1;min-width:0}.evm button{flex:none;width:44px;height:44px;min-height:44px;padding:0;margin:-2px -6px -2px 0;border:0;background:none;display:flex;align-items:center;justify-content:center}.bwland{width:100%;margin-top:8px;min-height:44px;padding:6px 10px;font-weight:700;font-size:.95rem;border-color:var(--ok)}.pcard svg,.penv svg{display:block;width:100%;height:auto}.pcard{max-width:420px;margin:8px auto;filter:drop-shadow(0 3px 6px rgba(0,0,0,.25))}.pcard.new{animation:pcIn .6s}@keyframes pcIn{0%{transform:rotateY(90deg) scale(.7)}100%{transform:none}}.penv{display:block;width:80%;max-width:260px;margin:10px auto;padding:10px;background:none;border-color:var(--acc)}.pgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:6px;margin:6px 0 14px}.pgrid button{padding:4px;min-height:44px;font-size:.78rem;line-height:1.2}.pgrid svg{display:block;width:100%;height:auto;border-radius:8px}.pgrid.t{grid-template-columns:repeat(auto-fill,minmax(150px,1fr))}.pgrid.t button{font-size:.92rem;padding:8px}.pgrid.s{grid-template-columns:repeat(auto-fill,minmax(52px,1fr))}.pgrid.s button{font-size:1.5rem}.pgrid .on{border-color:var(--acc);box-shadow:0 0 0 2px var(--acc)}.palb{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:10px}.palb .pcard{margin:0}.palb small{display:block;text-align:center}.pway{position:relative;display:flex;justify-content:space-between;align-items:flex-end;font-size:2rem;height:64px;padding:0 6px 8px;border-bottom:4px dashed var(--line);overflow:hidden}.pway i{position:absolute;bottom:6px;left:15%;font-style:normal;animation:pcGo 3.2s ease-in-out both}@keyframes pcGo{0%{left:12%}100%{left:68%}}.bwzoo{margin:8px 0}.bwzoo p{margin:.3em 0;font-size:.98rem}.bwzoo .zk{display:flex;align-items:center;gap:10px}.bwzoo .zk>:first-child{flex:none}.bwzoo .zk>p:first-child{flex:1}.bwzoo .zk canvas{width:72px;height:72px}.bwzoo .zk b{flex:1;font-size:1.2rem}.bwzoo .say{float:none;margin:0}.bwzoo .zu{min-width:48px;min-height:48px;padding:4px}.bwzoo .zw{background:var(--okbg);border-radius:12px;padding:8px 10px}.zl{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:6px}.zl button{padding:4px;min-height:0;display:flex;flex-direction:column;align-items:center;font-size:.85rem;line-height:1.2}.zl canvas{width:72px;height:72px}.zl .da{border-color:var(--ok)}.zl .lk{color:var(--star);font-weight:700}.zl .da .lk{color:var(--ok)}.bwtabs .dreh{flex:1 1 100%;font-weight:700}
.bwgb{position:absolute;right:18px;top:240px;display:flex;align-items:center;justify-content:center;gap:6px}.bwcv .bwgb{width:44px;padding:0}.bwgb .ic{width:20px;height:20px}.bwgb span:last-child{display:none}.v-besuchbau .bwgb{top:10px;right:10px}
@media (max-height:479px){.bwgb{top:84px;right:70px}}
@media (min-width:600px) and (min-height:480px){.bwcv .bwgb{width:auto;padding:4px 14px}.bwgb span:last-child{display:inline}.v-bau .bwgb,.bwgr .bwgb{top:auto;right:18px;bottom:14px}}
.bwgr{overflow:hidden}.bwgr .bwcv.gross{position:fixed;z-index:25;top:0;left:0;right:0;bottom:0;margin:0;background:var(--bg)}.gross .bwc{height:100%;margin:0;border-radius:0}.bwgr .badge{position:fixed;z-index:26}
.gross .bwtop{right:18px;flex-wrap:wrap;pointer-events:none}.gross .bwtop>*{pointer-events:auto}.gross .bwtop .bwk{flex:none;background:var(--card);border-radius:14px;padding:6px 12px}
.bwmsg{position:absolute;left:18px;right:18px;bottom:68px;max-width:560px;margin:0 auto;pointer-events:none}.bwmsg>*{pointer-events:auto}.bwmsg .bwhint{background:var(--card);color:var(--ink);border-radius:14px;padding:10px 14px;margin:6px 0 0;box-shadow:0 2px 8px rgba(10,18,38,.16)}.bwmsg .bwhint:empty{display:none}.bwmsg .bwzoo{max-height:60vh;overflow-y:auto}
.bwpan{position:fixed;z-index:25;background:var(--bg);overflow-y:auto;padding:0 18px 24px;-webkit-overflow-scrolling:touch}.bwpk{position:sticky;top:0;z-index:2;background:var(--bg);display:flex;align-items:center;justify-content:space-between;margin:0 -18px;padding:10px 18px}.bwpk h2{margin:0;font-size:1.25rem}
@media (orientation:landscape){.bwpan{top:0;right:0;bottom:0;width:380px;width:min(380px,46vw);border-left:1px solid var(--line)}.bwgp .bwcv.gross{right:380px;right:min(380px,46vw)}.bwgp .badge{right:398px;right:calc(min(380px,46vw) + 18px)}}
@media (orientation:portrait){.bwpan{left:0;right:0;bottom:0;height:42vh;border-top:1px solid var(--line)}.bwgp .bwcv.gross{bottom:42vh}}
@media (max-width:599px) and (orientation:portrait){.bwmsg{bottom:120px}}`;
document.head.append(st);

let N=12;const HMAX=12,TW=64,TH=32,BH=34,MAXB=24,CITYN=20;
// Land kaufen: die Stadt wächst Schritt für Schritt von 20×20 bis 64×64. [neue Kantenlänge, Preis in Münzen]
const LAND=[[24,90],[28,135],[32,180],[36,240],[40,300],[44,375],[48,450],[52,525],[56,600],[60,675],[64,750]],LANDMAX=64;
// Alle Städte und Häuser eines Kindes zusammen: mehr Zeichen nimmt der Sync-Server nicht an (MAXW in worker.js und besuch.js)
const FULL=445000;
const landNext=B=>LAND.find(l=>l[0]>(B.n||12));
const landCost=(from,to)=>LAND.reduce((a,[n,p])=>n>from&&n<=to?a+p:a,0);
// ---------- Bauteile: [id, Name, Freischaltung (Sterne oder Abzeichen), Aussehen] ----------
// Aussehen: c Farbe, t Farbe oben, p Muster, a durchsichtig, k Form (c Würfel, s Treppe, r Dachschräge),
// hh Höhe (Platten), g Gruppe (b Blöcke, f Türen & Fenster, d Dach, g Garten)
const BL=[
 ['holz','Holz',0,{c:'#b9824a',p:'planks'}],['stein','Stein',0,{c:'#9aa1a8',p:'cobble'}],['gras','Gras',0,{c:'#8b5a2b',t:'#5cbf4a',p:'grass'}],
 ['putz','Hauswand',0,{c:'#efe3c8',p:'plaster'}],['platteh','Holzplatte',0,{c:'#b9824a',p:'planks',hh:.5}],
 ['rot','Rot',0,{c:'#e53935'}],['blau','Blau',0,{c:'#1e88e5'}],['gelb','Gelb',0,{c:'#fdd835'}],['gruen','Grün',0,{c:'#43a047'}],['weiss','Weiß',0,{c:'#f4f4f4'}],
 ['treppeh','Holztreppe',5,{c:'#b9824a',p:'planks',k:'s'}],['erde','Erde',5,{c:'#8b5a2b',p:'dots'}],['plattes','Steinplatte',10,{c:'#9aa1a8',p:'cobble',hh:.5}],
 ['sand','Sand',10,{c:'#e9d38f',p:'dots'}],['orange','Orange',15,{c:'#fb8c00'}],['lila','Lila',15,{c:'#8e24aa'}],
 ['ziegel','Ziegel',20,{c:'#c0533a',p:'brick'}],['treppes','Steintreppe',25,{c:'#9aa1a8',p:'cobble',k:'s'}],['fachwerk','Fachwerk',35,{c:'#f3ead6',p:'timber'}],
 ['laub','Blätter',40,{c:'#3e9a3a',p:'leaf'}],['stamm','Baumstamm',45,{c:'#7a5230',t:'#c59a63',p:'log'}],['wasser','Wasser',55,{c:'#2f8ee5',p:'water',a:.62}],
 ['saeule','Säule',70,{c:'#e8e4da',t:'#f4f1ea',p:'pillar'}],['schnee','Schnee',90,{c:'#fbfdff',p:'dots'}],
 ['pink','Pink',110,{c:'#ec407a'}],['tuerkis','Türkis',110,{c:'#00acc1'}],['eis','Eis',130,{c:'#a9dcf5',p:'ice',a:.8}],['schwarz','Schwarz',150,{c:'#2b3238'}],
 ['marmor','Marmor',160,{c:'#f1eee9',p:'marble'}],
 ['truhe','Schatztruhe',180,{c:'#8d5a2b',p:'chest'}],['gold','Gold',220,{c:'#f2c230',p:'shine'}],['kristall','Kristall',280,{c:'#6fe3e8',p:'crystal'}],
 ['regenbogen','Regenbogen',350,{c:'#e53935',p:'rainbow'}],
 ['glut','Glutstein','streak3',{c:'#e8621c',p:'glow'}],['ziel','Zielscheibe','perfect',{c:'#fafafa',p:'target'}],['buch','Bücherregal','fleiss',{c:'#8d5a2b',p:'books'}],
 ['kompass','Kompass','explorer',{c:'#2e6f9e',p:'compass'}],['sternblock','Sternblock','level10',{c:'#1a237e',p:'star'}],
 // Türen & Fenster (sitzen als Block in der Wand)
 ['fenster','Fenster',0,{c:'#d9f2ff',p:'window',a:.55,g:'f'}],['tuer','Tür',0,{c:'#a8703c',p:'door',g:'f'}],
 ['wfenster','Wand mit Fenster',0,{c:'#efe3c8',p:'wwin',g:'f'}],['laden','Fenster mit Läden',10,{c:'#efe3c8',p:'shutter',g:'f'}],
 ['glas','Glas',10,{c:'#cfefff',p:'glass',a:.38,g:'f'}],['tuerrot','Rote Haustür',15,{c:'#c62828',p:'door',g:'f'}],
 ['rundf','Rundfenster',20,{c:'#efe3c8',p:'roundwin',g:'f'}],['blumenf','Fenster mit Blumenkasten',30,{c:'#efe3c8',p:'flowerwin',g:'f'}],
 ['glastuer','Glastür',35,{c:'#f4f4f4',p:'glassdoor',g:'f'}],['bogenf','Bogenfenster',45,{c:'#9aa1a8',p:'archwin',g:'f'}],
 ['ziegelf','Ziegelwand mit Fenster',55,{c:'#c0533a',p:'brickwin',g:'f'}],['garage','Garagentor',60,{c:'#cfd8dc',p:'garage',g:'f'}],
 ['buntf','Buntes Fenster',80,{c:'#9aa1a8',p:'stained',g:'f'}],['gitterf','Gitterfenster',100,{c:'#9aa1a8',p:'bars',g:'f'}],
 ['burgtor','Burgtor',120,{c:'#6d4423',p:'gate',g:'f'}],
 // Dach
 ['dachr','Dachschräge rot',0,{c:'#c0392b',p:'roof',k:'r',g:'d'}],['dach','Dachziegel',5,{c:'#9c2f24',p:'roof',g:'d'}],
 ['dachg','Dachschräge grau',10,{c:'#5f6b75',p:'roof',k:'r',g:'d'}],['flach','Flachdach',15,{c:'#78848c',p:'dots',hh:.5,g:'d'}],
 ['dachh','Dachschräge Holz',20,{c:'#9a6a3a',p:'planks',k:'r',g:'d'}],['dachb','Dachschräge blau',40,{c:'#2f5fa8',p:'roof',k:'r',g:'d'}],
 ['kamin','Schornstein',50,{c:'#8e3b2b',p:'chimney',g:'d'}],['dachgr','Dachschräge grün',60,{c:'#3f8f4a',p:'roof',k:'r',g:'d'}],
 ['stroh','Strohdach',90,{c:'#d9b45a',p:'straw',k:'r',g:'d'}],['dachgo','Turmdach gold',200,{c:'#f2c230',p:'roof',k:'r',g:'d'}],
 // Garten (flache Platten und Blöcke)
 ['weg','Gartenweg',0,{c:'#b8b2a6',p:'pavers',hh:.12,g:'g'}],['beet','Blumenbeet',5,{c:'#7a4b25',p:'bed',hh:.3,g:'g'}],
 ['hecke','Hecke',15,{c:'#2e7d32',p:'leaf',g:'g'}],['kies','Kiesweg',20,{c:'#cfc6b4',p:'dots',hh:.12,g:'g'}],
 ['gemuese','Gemüsebeet',30,{c:'#6d4321',p:'veg',hh:.3,g:'g'}],['teich','Teich',40,{c:'#9aa1a8',p:'pond',hh:.2,g:'g'}]];
// Stadt (nur auf Stadt-Bauplätzen, kostet Münzen aus der Stadtkasse)
const CB=[
 ['strasse','Straße',{c:'#4a4f55',p:'road',hh:.1}],['gehweg','Gehweg',{c:'#c9c6bf',p:'sidewalk',hh:.15}],
 ['beton','Betonwand',{c:'#b7b9b6',p:'plaster'}],['wohnung','Wohnung mit Balkon',{c:'#f0c987',p:'apart'}],
 ['buero','Bürofenster',{c:'#8fa4b8',p:'office'}],['laden','Laden',{c:'#efe3c8',p:'shop'}],
 ['krankenhaus','Krankenhaus',{c:'#f7f7f5',p:'hosp'}],['polizei','Polizeiwache',{c:'#e9eef5',p:'police'}],
 ['feuerwehr','Feuerwache',{c:'#c0392b',p:'fire'}],['heli','Hubschrauberplatz',{c:'#5a6670',p:'heli',hh:.2}],
 ['gleis','Gleise',{c:'#a39a8c',p:'rail',hh:.1}],['bahnsteig','Bahnsteig',{c:'#c9c2b4',p:'platform',hh:.3}],
 // Nicht einzeln in der Auswahl (g 'x'): Bahnübergang entsteht aus Straße + Gleis, die anderen gehören zu Flughafen und Postamt
 // Wasser: eine Straße oder ein Gleis darüber wird zur Klappbrücke (br). Steg gehört zum Hafen
 ['see','Wasser',{c:'#3f9be8',p:'see',hh:.01,g:'w'}],['bruecke','Brücke',{c:'#4a4f55',p:'road',hh:.1,g:'x',br:1}],['gbruecke','Eisenbahnbrücke',{c:'#a39a8c',p:'rail',hh:.1,g:'x',br:1}],['steg','Steg',{c:'#a8743f',p:'steg',hh:.1,g:'x',dir:1}],['sandbogen','Bogen aus Sandstein',{c:'#e9d38f',p:'archwin',g:'x'}],['marmorbogen','Bogen aus Marmor',{c:'#f1eee9',p:'archwin',g:'x'}],
 // Brücken über Straßen und Gleise (hb: 1 untere Rampe, 2 obere Rampe, 3 Fahrbahn oben im Feld z=1), Richtung = bergauf
 ['hoch','Straßen\u00ADbrücke',{c:'#4a4f55',p:'road',hh:.7,dir:1,hb:3}],['ghoch','Gleis\u00ADbrücke',{c:'#a39a8c',p:'rail',hh:.7,dir:1,hb:3}],
 ['rampe1','Rampe',{c:'#4a4f55',p:'road',hh:.35,g:'x',dir:1,hb:1}],['rampe2','Rampe',{c:'#4a4f55',p:'road',hh:.7,g:'x',dir:1,hb:2}],
 ['grampe1','Gleisrampe',{c:'#a39a8c',p:'rail',hh:.35,g:'x',dir:1,hb:1}],['grampe2','Gleisrampe',{c:'#a39a8c',p:'rail',hh:.7,g:'x',dir:1,hb:2}],
 ['postamt','Postamt',{c:'#00897b',p:'mail',g:'x'}],['uebergang','Bahnübergang',{c:'#4a4f55',p:'xing',hh:.1,g:'x'}],['rollfeld','Rollfeld',{c:'#aeb4b8',p:'apron',hh:.1,g:'x'}],['piste','Startbahn',{c:'#3f454b',p:'piste',hh:.1,g:'x',dir:1}]];
const CSP=[['ampel','Ampel'],['haltestelle','Bushaltestelle'],['hydrant','Hydrant'],['stadtbaum','Straßenbaum'],['bahnuhr','Bahnhofsuhr'],['windsack','Windsack','x'],['kran','Hafenkran','x'],['postkasten','Stadtbriefkasten','x']];
// Preise in Münzen. Alle Preise hier und in GEB, LAND, TIERE und SHIPS sind Standardwerte, die Eltern ändern können (preise.js).
// Einnahmen (+) und Gehälter (−) pro Tag
const COST={strasse:2,gehweg:2,beton:2,wohnung:9,buero:9,laden:12,krankenhaus:60,polizei:45,feuerwehr:45,heli:36,ampel:6,haltestelle:8,hydrant:4,stadtbaum:4,gleis:2,uebergang:4,bahnsteig:2,bahnuhr:6,see:2,bruecke:4,gbruecke:4,hoch:18,ghoch:18};
// Fester Bezug für bezahlte Teile (siehe „Bezahlte Preise“). Nie ändern, auch wenn COST einmal andere Standardwerte bekommt
const COST0=Object.assign({},COST);
// Preise bis v1.34, nur für Teile, die schon vorher in der Stadt standen (siehe „Bezahlte Preise“)
const COST34={strasse:1,gehweg:1,beton:1,wohnung:3,buero:3,laden:4,krankenhaus:20,polizei:15,feuerwehr:15,heli:12,ampel:3,haltestelle:4,hydrant:2,stadtbaum:2,gleis:1,uebergang:2,bahnsteig:1,bahnuhr:3,see:1,bruecke:2,gbruecke:2,hoch:6,ghoch:6};
// Steuern je Block (abgerundet), Gehalt je Dienst (egal wie groß das Gebäude ist)
const TAX={laden:1,wohnung:.5,buero:.5},WAGE={krankenhaus:5,polizei:3,feuerwehr:3};
const TAXMAX=10;   // mehr Steuern gibt es am Tag nicht, für alle Städte eines Kindes zusammen
CB.push(...Kino.BL);CSP.push(['popcorn','Popcorn','x']);   // Kino: siehe kino.js
CB.push(...Zoo.BL);CSP.push(...Zoo.SP);   // Zoo: siehe zoo.js
// Dekoration (steht in einem Feld, ist kein Würfel) – alles im Garten
const SP=[['blume','Blume',0],['zaun','Zaun',0],['steine','Steine',5],['tulpe','Tulpe',10],['sonnenbl','Sonnenblume',10],['bank','Gartenbank',15],
 ['busch','Busch',20],['wzaun','Weißer Zaun',20],['vogelhaus','Vogelhaus',25],['briefk','Briefkasten',30],['kanne','Gießkanne',35],
 ['apfel','Apfelbaum',45],['fahne','Fahne',50],['kuerbis','Kürbis',50],['tanne','Tanne',60],['laterne','Laterne',70],['brunnen','Brunnen',75],
 ['kaktus','Kaktus',80],['huette','Hundehütte',85],['schaukel','Schaukel',95],['pilz','Pilz',100],['schirm','Sonnenschirm',105],
 ['zwerg','Gartenzwerg',120],['baum','Bäumchen',140],['rosen','Rosenbogen',150],['palme','Palme',170],['schneem','Schneemann',200],['fackel','Fackel','streak7']];
const TALL=new Set(['kran','bahnuhr','windsack','ampel','haltestelle','stadtbaum','fahne','laterne','baum','apfel','tanne','palme','schaukel','rosen','schirm','sonnenbl','vogelhaus']);
const GR=[['h','🏘️ Gebäude'],['v','🏛️ Weltwunder'],['s','🚦 Straßen & Gleise'],['w','🌊 Wasser & Schiffe'],['m','🛠️ Meine Häuser'],['b','🧱 Blöcke'],['f','🚪 Türen & Fenster'],['d','🏠 Dach'],['g','🌷 Garten'],['mh','🚀 Gebäude'],['mw','🛣️ Wege & Deko'],['ih','🏝️ Gebäude'],['iw','🌴 Wege & Deko']];
// In der Stadt: fertige Gebäude, Straßen, eigene Häuser, Garten. Einzelteile gibt es in der Haus-Werkstatt.
const CITYG=new Set(['h','s','w','m','g','v']),SHOPG=new Set(['b','f','d','g']),WELTEN=[Mond,Insel],weltOf=B=>Insel.ist(B)?Insel:Mond.ist(B)?Mond:null,grSet=B=>Mond.ist(B)?new Set([weltOf(B).txt.cat,weltOf(B).txt.deko]):B.city?CITYG:SHOPG;
const DEF={};for(const [id,name,u,s] of BL)DEF[id]=Object.assign({id,name,u,k:'c',g:'b'},s);for(const [id,name,u] of SP)DEF[id]={id,name,u,k:'s2',g:'g'};
for(const [id,name,st] of CB)DEF[id]=Object.assign({id,name,u:0,k:'c',g:'s'},st);for(const [id,name,g] of CSP)DEF[id]={id,name,u:0,k:'s2',g:g||'s'};
for(const [id,name,st] of Haus.BL)DEF[id]=Object.assign({id,name,u:0,k:'c'},st);for(const [id,name] of Haus.SP)DEF[id]={id,name,u:0,k:'s2',g:'x'};Haus.TALL.forEach(id=>TALL.add(id));   // siehe haeuser.js
for(const W of WELTEN){for(const [id,name,st] of W.BL)DEF[id]=Object.assign({id,name,u:0,k:'c'},st);for(const [id,name,g,mr,mh] of W.SP)DEF[id]={id,name,u:0,k:'s2',g,mr,mh,low:1};Object.assign(COST,W.PREIS)}   // Mondstation und Insel: siehe mond.js und insel.js
for(const d of Object.values(DEF)){d.dir=!!d.dir||d.k==='s'||d.k==='r';if(d.k==='s2')d.k='x'}
for(const [id] of Zoo.SP)DEF[id].low=1;   // steht auf der Bodenplatte darunter
Object.assign(DEF,Muell.DEF);   // Müllabfuhr: siehe muell.js
// gespeicherter Wert: "id" oder "id:Richtung" (0 +x, 1 +y, 2 -x, 3 -y, Richtung in die es abwärts geht)
const parseB=v=>{const i=v.indexOf(':');return i<0?[v,0]:[v.slice(0,i),+v.slice(i+1)||0]};

// Höhe, in der man ein Feld in Richtung w verlässt (null = dort geht es nicht weiter). o = Richtung des Bauteils
const HB=[0,[0,.35],[.35,.7]];
const port=(d,o,w)=>!d.hb?0:d.hb===3?(w%2===o%2?.7:null):w===o?HB[d.hb][1]:w===(o+2)%4?HB[d.hb][0]:null;
const midH=d=>!d.hb?0:d.hb===3?.7:(HB[d.hb][0]+HB[d.hb][1])/2;
// ---------- Hilfen ----------
const SHM=new Map();
function sh(c,f){const k=c+f;let v=SHM.get(k);if(!v){if(SHM.size>4000)SHM.clear();SHM.set(k,v=sh0(c,f))}return v}
function sh0(c,f){const n=parseInt(c.slice(1),16);let r=n>>16,g=(n>>8)&255,b=n&255;const m=x=>Math.max(0,Math.min(255,Math.round(f<0?x*(1+f):x+(255-x)*f)));return 'rgb('+m(r)+','+m(g)+','+m(b)+')'}
const rnd=i=>{const x=Math.sin(i*12.9898+7.233)*43758.5453;return x-Math.floor(x)};
const peak=n=>window.figPeak?figPeak(n):0;
const isLock=(n,u,p)=>typeof u==='string'?!(window.hasBadge&&hasBadge(n,u)):u>p;
const lockTxt=u=>typeof u==='string'?'🔒 '+(window.badgeName?badgeName(u):u):'🔒 '+u+' ★';
const kidName=()=>S.who||AVCL[S.cl];
const myFigs=n=>{try{return ((JSON.parse(localStorage.getItem('lernstern-figur'))||{}).lib||{})[n]||[]}catch(e){return []}};

// ---------- Speicher ----------
const BK='lernstern-bau';
let BS={};try{BS=JSON.parse(localStorage.getItem(BK))||{}}catch(e){}
BS.lib=BS.lib||{};
const saveB=()=>{try{localStorage.setItem(BK,JSON.stringify(BS))}catch(e){}if(window.cityKick)cityKick()};
const lib=n=>BS.lib[n]=BS.lib[n]||[];

// ---------- Stadt-Abgleich über die Cloud ----------
// Stadt, Münzen, Startgeld und Geschenk-Stand je Kind liegen als ein Stand im Worker (/stadt).
// BS.tk[n] = Zeit des letzten gemeinsamen Stands, BS.sent[n+'_js'] = dieser Stand selbst.
// Weicht der lokale Stand davon ab, ist er noch nicht hochgeladen. Hat inzwischen ein anderes Gerät etwas
// hochgeladen, werden beide Änderungen zusammengeführt (cityMerge), damit nichts verloren geht.
BS.tk=BS.tk||{};BS.sent=BS.sent||{};BS.mz=BS.mz||{};BS.pd=BS.pd||{};
const withMz=(o,mz)=>{if(mz)o.mz=mz;return o};   // mz = verpasste Tagesziele, siehe dayCheck
// Bis v1.29 wurde der Stand schon vor dem Hochladen gemerkt: dann ist er kein gemeinsamer Stand
for(const k of KIDS)if(BS.sent[k.name]!==BS.tk[k.name])delete BS.sent[k.name+'_js'];
const storeB=()=>{try{localStorage.setItem(BK,JSON.stringify(BS))}catch(e){}};
const withPd=(o,pd)=>{if(pd)o.pd=pd;return o};   // pd = schon bezahlte Aufgaben, siehe bwEarn
const cityState=n=>withPd(withMz({lib:lib(n),coin:coins(n),start:BS.start[n]||0,gseen:((BS.gseen||{})[n])||0,gnote:((BS.gnote||{})[n])||0},BS.mz[n]),BS.pd[n]);
const cityJs=n=>JSON.stringify(cityState(n));
const cityDirty=n=>cityJs(n)!==BS.sent[n+'_js'];
let cityTimer=null,cityDue=0,cityLast=0,cityBusy=false,cityAgain=false;
window.cityKick=()=>{
 if(!sync||!SYNC_URL)return;
 const w=cloudWait(cityLast,1500),due=Date.now()+w;if(cityTimer&&cityDue<=due)return;
 clearTimeout(cityTimer);cityDue=due;cityTimer=setTimeout(()=>{cityTimer=null;citySync()},w);
};
window.cityFlush=free=>{if(KIDS.some(k=>cityDirty(k.name))&&free(cityLast))citySync()};
async function cityCall(body){
 if(!sync||!SYNC_URL)return null;
 const c=new AbortController(),to=setTimeout(()=>c.abort(),10000);
 try{const r=await fetch(SYNC_URL+'/stadt',{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify(Object.assign({id:sha256('lernstern:'+sync.code)},body)),signal:c.signal});
  clearTimeout(to);if(!r.ok)return null;return await r.json()}catch(e){return null}
}
window.cityCall=cityCall;   // auch für die Bausteinfiguren (figur.js)
// Verpasste Tagesziele zusammenführen. Hat beides denselben Tag gebucht (oder zurückgegeben), zählt er nur einmal:
// back = Münzen, die dafür zurück müssen.
function mzMerge(o,l,c){
 if(!l||!c)return {mz:l||c,back:0};
 o=o||{b:{},s:{}};const mz={d:Math.max(l.d,c.d),n:Math.max(l.n,c.n),b:{},s:{}};let back=0;
 for(const i of new Set([...Object.keys(l.b),...Object.keys(c.b)])){
  const ob=o.b[i]||0,la=i in l.b?l.b[i]:ob,ca=i in c.b?c.b[i]:ob,f=la===ob?ca:ca===ob?la:Math.max(la,ca);
  back+=la+ca-ob-f;mz.b[i]=f}
 for(const i of new Set([...Object.keys(l.s),...Object.keys(c.s)])){
  if(i in o.s&&!(i in l.s&&i in c.s))continue;   // auf einem Gerät schon repariert
  if(!mz.b[i])mz.s[i]=c.s[i]||l.s[i]}
 return {mz,back};
}
// Räuber und Hilfe (rs, rv, hs, hv, siehe unten) aus zwei Ständen derselben Stadt zusammenführen.
// Ein gefangener Räuber bleibt gefangen, richtige Antworten beider Geräte zählen zusammen.
function robMerge(ob,lb,cb,B){
 const o={},big=(a,b)=>!a?b:!b?a:a.i>=b.i?a:b,a=lb.rv,b=cb.rv,old=ob.rv;
 o.rs=big(lb.rs,cb.rs);o.rv=big(a,b);
 if(a&&b&&a.i===b.i){const q=a.q+b.q-(old&&old.i===a.i?old.q:0);o.rv={i:a.i,h:Math.max(a.h,b.h),q,e:Math.max(a.e,b.e)||(q>=Raub.art(a.k||b.k).q?2:0),k:a.k||b.k||'s'}}
 if(lb.hs||cb.hs){o.hs={};for(const k of HELP){const x=big((lb.hs||{})[k],(cb.hs||{})[k]);if(x)o.hs[k]=x}}
 if(lb.hv||cb.hv){o.hv={};for(const k of HELP){const x=Math.max((lb.hv||{})[k]||0,(cb.hv||{})[k]||0);if(x)o.hv[k]=x}}
 for(const k of ['po','pi']){const L=mailMerge(ob[k],lb[k],cb[k]);if(L.length||B[k])o[k]=L}
 if(lb.rg||cb.rg)o.rg=(lb.rg||'')>(cb.rg||'')?lb.rg:cb.rg;
 for(const k in o)if(!o[k]||JSON.stringify(o[k])===JSON.stringify(B[k]))delete o[k];
 return Object.keys(o).length?Object.assign({},B,o):B;
}
// Postkarten (po, pi) aus zwei Ständen: jede Karte hat eine eigene Nummer i und kommt nur einmal vor.
// Was ein Gerät seit dem gemeinsamen Stand weggeräumt hat, bleibt weg.
function mailMerge(o,l,c){
 const M=L=>new Map((L||[]).map(x=>[x.i,x])),O=M(o),A=M(l),C=M(c),out=[];
 for(const i of new Set([...A.keys(),...C.keys()]))if(A.has(i)&&C.has(i)||!O.has(i))out.push(A.get(i)||C.get(i));
 return out.sort((a,b)=>a.i-b.i);
}
// Verkäufe aus der Haus-Werkstatt (wv, siehe wvLeft) zusammenführen: Der neuere Tag gilt. Dasselbe Bauwerk auf beiden Geräten
// verkauft zählt nur einmal, back = Münzen, die dafür zurück müssen.
function wvMerge(o,l,c){
 if(!l||!c||l.d!==c.d)return {wv:!l||c&&c.d>l.d?c:l,back:0};
 const old=o&&o.d===l.d?o.h:{},h=Object.assign({},l.h);let back=0;
 for(const id in c.h){if(id in h&&!(id in old))back+=Math.min(h[id],c.h[id]);h[id]=Math.max(h[id]||0,c.h[id])}
 return {wv:{d:l.d,h},back};
}
// Weltwunder aus zwei Ständen derselben Stadt: Begonnene bleiben immer in B.ww. Hat das andere Gerät gerade eines hingestellt und
// ist der Platz noch frei, bleibt es auch stehen. Sonst kann das Kind es kostenlos wieder aufstellen.
function wwMerge(ob,lb,cb,B){
 const ww=Object.assign({},lb.ww);for(const id in cb.ww||{})ww[id]=id in ww?Math.min(ww[id],cb.ww[id]):cb.ww[id];
 if(!Object.keys(ww).length)return B;
 B=Object.assign({},B,{ww});const X=(cb.t||0)>(lb.t||0)?lb:cb,col=k=>k.split(',').slice(0,2).join();
 for(const g in X.gp||{}){const m=X.gp[g];if(!isWW(m)||(ob.gp||{})[g]||Object.values(B.gp||{}).some(x=>x.t===m.t))continue;
  const voll=new Set([...Object.keys(B.b),...Object.keys(B.f||{})].map(col)),ks=Object.keys(X.grp).filter(k=>X.grp[k]===g);if(ks.some(k=>voll.has(col(k))))continue;
  B.b=Object.assign({},B.b);B.grp=Object.assign({},B.grp);B.gp=Object.assign({},B.gp,{[g]:m});for(const k of ks){B.b[k]=X.b[k];B.grp[k]=g}}
 return B;
}
// Drei Stände zusammenführen: o = letzter gemeinsamer Stand, l = dieses Gerät, c = Cloud.
// Münzen: beide Änderungen zählen; was beide schon gebucht haben (Geschenk, Startgeld, Steuern), nur einmal.
function cityMerge(o,l,c){
 let coin=c.coin+l.coin-o.coin-Math.max(0,Math.min(l.gseen,c.gseen)-o.gseen);
 if(l.start&&c.start&&!o.start)coin-=START;
 const by=L=>new Map(L.map(B=>[B.id,B])),O=by(o.lib),L=by(l.lib),C=by(c.lib),out=[],js=x=>x?JSON.stringify(x):'';
 for(const id of new Set([...C.keys(),...L.keys()])){
  const ob=O.get(id),lb=L.get(id),cb=C.get(id),lc=js(lb)!==js(ob),cc=js(cb)!==js(ob);
  let B=lc?lb:cc?cb:lb;
  if(lc&&cc){   // beide Geräte haben denselben Bau geändert: der zuletzt bearbeitete gilt
   B=!lb?cb:!cb?lb:(cb.t||0)>(lb.t||0)?cb:lb;
   // gekauftes Land bleibt immer erhalten; denselben Schritt auf beiden Geräten gekauft: einmal Münzen zurück
   if(lb&&cb&&B.city){const a=(ob||{}).n||CITYN,ln=lb.n||CITYN,cn=cb.n||CITYN;coin+=landCost(a,Math.min(ln,cn));if(B.n!==Math.max(ln,cn))B=Object.assign({},B,{n:Math.max(ln,cn)})}
   // ein gekaufter Schnellzug bleibt erhalten; auf beiden Geräten gekauft: einmal Münzen zurück
   if(lb&&cb&&(lb.sz||cb.sz)){if(lb.sz&&cb.sz&&!(ob||{}).sz)coin+=FAST;if(!B.sz)B=Object.assign({},B,{sz:lb.sz||cb.sz})}
   // ebenso gekaufte Schiffe
   if(lb&&cb&&(lb.sf||cb.sf)){const a=lb.sf||'',b=cb.sf||'',all=Schiff.SHIPS.filter(x=>(a+b).includes(x[0]));for(const [t,,,p] of all)if(a.includes(t)&&b.includes(t)&&!((ob||{}).sf||'').includes(t))coin+=p;
    const f=all.map(x=>x[0]).join('');if(B.sf!==f)B=Object.assign({},B,{sf:f})}
   if(lb&&cb&&B.city)B=robMerge(ob||{},lb,cb,B);
   if(lb&&cb&&B.city){const z=Zoo.merge(ob||{},lb,cb,B);B=z[0];coin+=z[1]}   // gekaufte Zootiere
   if(lb&&cb&&B.city)B=Muell.merge(lb,cb,B);
   if(lb&&cb&&B.city)B=wwMerge(ob||{},lb,cb,B);
   // Mondstation oder Insel auf beiden Geräten gestartet: der frühere Start zählt, wer schon angekommen ist, geht vor
   if(lb&&cb&&Mond.ist(lb)&&Mond.ist(cb)){if(!B.ld&&(lb.ld||cb.ld))B=lb.ld?lb:cb;const mo=Math.min(lb.mo,cb.mo);if(B.mo!==mo)B=Object.assign({},B,{mo})}
   if(lb&&cb&&B.city&&(lb.wv||cb.wv)){const w=wvMerge((ob||{}).wv,lb.wv,cb.wv);coin-=w.back;if(JSON.stringify(w.wv)!==JSON.stringify(B.wv))B=Object.assign({},B,{wv:w.wv})}   // Verkäufe aus der Werkstatt
   if(ob&&lb&&cb&&lb.day===cb.day&&cb.day!==ob.day&&cb.last)coin-=cb.last.inc-cb.last.out;
  }
  if(B)out.push(B);
 }
 const z=mzMerge(o.mz,l.mz,c.mz);coin+=z.back;
 const pd=pdMerge(o.pd,l.pd,c.pd);coin-=pd.back;
 return withPd(withMz({lib:out,coin:Math.max(0,coin),start:l.start||c.start,gseen:Math.max(l.gseen,c.gseen),gnote:l.gnote===o.gnote?c.gnote:c.gnote===o.gnote?l.gnote:Math.max(l.gnote,c.gnote)},z.mz),pd.pd);
}
function cityTake(n,st){
 // Kennt der Cloud-Stand pd noch nicht (alter Worker), gilt das zuletzt gemeinsame Buch. Sonst wäre dieser Stand hier immer
 // „geändert“, und zwei Geräte würden abwechselnd ohne Ende hochladen.
 const old=BS.sent[n+'_js'],pd=st.pd||(old?JSON.parse(old).pd:BS.pd[n]);
 const c=withPd(withMz({lib:st.lib||[],coin:st.coin||0,start:st.start||0,gseen:st.gseen||0,gnote:st.gnote||0},st.mz),pd),cj=JSON.stringify(c);
 const open=S.view==='bau'&&kidName()===n?lib(n).find(B=>B.id===S.bid):null;
 const m=old&&cityDirty(n)?cityMerge(JSON.parse(old),cityState(n),c):c;
 BS.lib[n]=m.lib;BS.coin[n]=m.coin;BS.start[n]=m.start;BS.gseen=BS.gseen||{};BS.gseen[n]=m.gseen;BS.gnote=BS.gnote||{};BS.gnote[n]=m.gnote;if(m.mz)BS.mz[n]=m.mz;else delete BS.mz[n];if(m.pd)BS.pd[n]=m.pd;else delete BS.pd[n];siteSet();
 BS.tk[n]=BS.sent[n]=st.t;BS.sent[n+'_js']=cj;mailKeep(n);
 // Der gerade offene Bau kam neu aus der Cloud: Bauplatz neu zeichnen, sonst baut das Kind am alten weiter
 return !!open&&!m.lib.includes(open);
}
// Abgleich: erst den Cloud-Stand holen, dann nur hochladen, was sich geändert hat
window.citySync=async function(){
 if(!sync||!SYNC_URL)return;if(cityBusy){cityAgain=true;return}cityBusy=true;
 clearTimeout(cityTimer);cityTimer=null;
 try{
  for(const k of KIDS){const n=k.name,kid=n.toLowerCase(),r=await cityCall({kid,get:1});if(!r)continue;
   const st=r.state;
   if(st&&st.t>(BS.tk[n]||0)){const re=cityTake(n,st);storeB();
    if(re)ED=null;
    if(re||['bauwelt','class','home','post','parent','boerse'].includes(S.view))render()}
   // Verpasste Tage erst jetzt buchen: Tagesziele und Stadt sind auf dem Stand der Cloud
   if(dayOld&&BS.mz[n]){delete BS.mz[n];siteSet();storeB()}   // alter Worker: später ab dem Tag des neuen Workers zählen
   if(!dayOld&&syncDay===new Date().toDateString()&&dayCheck(n)){storeB();if(['bau','bauwelt','class','home'].includes(S.view))render()}
   // Nichts zu tun, oder noch gar keine Stadt: einen leeren Stand nicht hochladen
   if(!cityDirty(n)||(!st&&!lib(n).length&&!coins(n)&&!BS.start[n]))continue;
   const js=cityJs(n),t=Math.max(Date.now(),(BS.tk[n]||0)+1);cityLast=Date.now();
   const p=await cityCall({kid,put:Object.assign({t},JSON.parse(js))});
   // Nur merken, wenn genau dieser Stand jetzt in der Cloud liegt
   if(p&&p.state&&p.state.t===t){cloudCount();BS.tk[n]=BS.sent[n]=t;BS.sent[n+'_js']=js;storeB()}
  }
 }finally{cityBusy=false}
 if(cityAgain){cityAgain=false;cityKick()}
};

// ---------- Datensicherung (sicherung.js) ----------
window.bwSichern=n=>JSON.parse(cityJs(n));
// Neuesten Cloud-Stand übernehmen, wie in citySync. false = Cloud nicht erreichbar
window.bwHolen=async function(n){
 const r=await cityCall({kid:n.toLowerCase(),get:1});if(!r)return false;
 if(r.state&&r.state.t>(BS.tk[n]||0)){if(cityTake(n,r.state))ED=null;storeB()}
 return true;
};
// Stadt und Münzen auf den Stand der Sicherung setzen. BS.tk und BS.sent bleiben: Dadurch gilt das als neue Änderung
// dieses Geräts, wird hochgeladen und kommt so auch auf die anderen Geräte.
// Das Buch der gelösten Aufgaben geht nicht zurück (jede zählt nur einmal), die Münzen für seitdem gelöste kommen dazu.
// Die Tage seit der Sicherung kosten nichts: Ohne Sync weiß das Gerät nicht, ob das Tagesziel da geschafft war.
window.bwZurueck=function(n,st){
 const zahl=v=>Math.max(0,Math.floor(+v)||0),alt=pdMap(typeof st.pd==='string'?st.pd:''),pd=pdMap(BS.pd[n]);let coin=zahl(st.coin);
 for(const [k,d] of pd)if(!alt.has(k))coin+=perKey(k,d);
 coin=Math.max(0,coin);
 for(const [k,d] of alt)pd.set(k,Math.max(d,pd.get(k)||0));
 BS.lib[n]=JSON.parse(JSON.stringify(st.lib));BS.coin[n]=coin;BS.start[n]=zahl(st.start);
 (BS.gseen=BS.gseen||{})[n]=zahl(st.gseen);(BS.gnote=BS.gnote||{})[n]=zahl(st.gnote);
 if(pd.size)BS.pd[n]=pdStr(pd);else delete BS.pd[n];
 const z=st.mz;if(z&&z.b&&z.s)BS.mz[n]={d:Math.max(zahl(z.d),motDay.today()-1),n:zahl(z.n),b:Object.assign({},z.b),s:Object.assign({},z.s)};else delete BS.mz[n];
 siteSet();SIM.clear();ED=null;saveB();
};

// ---------- Zeichnen ----------
const rot=(x,y,r)=>r===1?[N-1-y,x]:r===2?[N-1-x,N-1-y]:r===3?[y,N-1-x]:[x,y];
const unrot=(x,y,r)=>rot(x,y,(4-r)%4);
// Stadt-Geste: ein Finger wischt waagerecht = die Stadt dreht sich stufenlos wie ein Drehteller mit dem Finger.
// Beim Loslassen bleibt sie genau in diesem Winkel stehen; Bauen und Tippen gehen in jedem Winkel.
// Zwei Finger = zoomen und schieben. Tippen (ohne Bewegung) ruft onTap auf. onDown läuft bei jedem Fingerdruck.
const CAM_PX=140;   // Wischweg für eine Vierteldrehung
const Q4=Math.PI/2;
function camNorm(cam){cam.a=cam.a||0;while(cam.a>Q4/2){cam.a-=Q4;cam.r=(cam.r+1)%4}while(cam.a<-Q4/2){cam.a+=Q4;cam.r=(cam.r+3)%4}}
// Drehen um den Punkt in der Bildmitte: bei einer verschobenen Ansicht bleibt der Ausschnitt so im Bild
function turn(cam,w){
 const h=(cam.h||0)*cam.s,u=-cam.ox/(TW/2*cam.s),v=-(cam.oy-h)/(TH/2*cam.s),x=(u+v)/2,y=(v-u)/2,c=Math.cos(w),s=Math.sin(w),X=x*c-y*s,Y=x*s+y*c;
 cam.ox=-(X-Y)*TW/2*cam.s;cam.oy=h-(X+Y)*TH/2*cam.s;cam.a=(cam.a||0)+w;camNorm(cam);
}
// Ansicht von oben: ein flacher Plan mit geraden Kästchen (cam.top). Häuser verdecken nichts, die Vorderseiten liegen unten.
// Beim Einschalten ist die ganze Stadt im Bild, beim Ausschalten kommt die alte Ansicht zurück, auf dieselbe Stelle gerichtet.
const TILE=TW*Math.SQRT1_2;   // Kantenlänge eines Feldes im Plan
function topView(cam,on,cv,B){
 if(!!cam.top===on)return;
 if(on){
  const a=cam.a||0,w=(a>0?Q4/2:-Q4/2)-a,s=Math.max(.07,Math.min(cv.clientWidth*.96,cv.clientHeight*.96)/((B.n||12)*TILE));
  cam.bk={s:cam.s,ox:cam.ox,oy:cam.oy,r:cam.r,a,w,s0:s};if(a>0)cam.r=(cam.r+1)%4;
  cam.a=-Q4/2;cam.s=s;cam.ox=cam.oy=0;cam.top=1;
 }else{
  const {s0,w,...old}=cam.bk,k=TW/2*cam.s,u=-cam.ox/k,v=-cam.oy/k,x=(u+v)/2,y=(v-u)/2,same=cam.s===s0&&!cam.ox&&!cam.oy;
  Object.assign(cam,old);cam.top=0;delete cam.bk;if(same)return;
  const c=Math.cos(w),q=Math.sin(w),X=x*c+y*q,Y=y*c-x*q;cam.ox=-(X-Y)*TW/2*cam.s;cam.oy=(cam.h||0)*cam.s-(X+Y)*TH/2*cam.s;
 }
}
// Knopf unten rechts im Bild. E = ED oder VE, merkt sich die Ansicht
function topBtn(E,cv,B,redraw,done){
 const b=btn('',()=>{if(!E.cam)return;E.top=!E.top;topView(E.cam,E.top,cv,B);show();redraw();if(done)done()});
 const show=()=>{b.textContent=E.top?'🏙️ Schräg':'🗺️ Von oben';b.className='bwtopv'+(E.top?' on':'');b.setAttribute('aria-label',E.top?'Stadt wieder schräg ansehen':'Stadt von oben ansehen')};show();return b;
}
// ---------- Große Ansicht: die Stadt füllt den Bildschirm ----------
// on = groß, auf = Leiste mit den Bauteilen offen (rechts, im Hochformat unten), sc = Scrollstand der Leiste.
// Ist die Leiste zu, kann das Kind nur schauen und nichts aus Versehen bauen.
const GROSS={on:0,auf:0,sc:0};
const grBtn=()=>{const t=GROSS.on?'Verkleinern':'Vergrößern',b=h('button',{type:'button',className:'bwgb',onclick:()=>{GROSS.on=GROSS.on?0:1;GROSS.auf=GROSS.sc=0;render()}},sym(GROSS.on?'minimize':'maximize'),h('span',{textContent:t}));b.setAttribute('aria-label',GROSS.on?'Stadtansicht verkleinern':'Stadtansicht vergrößern');return b};
// Nach jedem Neuzeichnen (aussehen.js): Klassen an der Seite, in der App verschwindet dazu die Titelzeile
let grApp=false;
window.bwGross=()=>{
 const an=!!app.querySelector('.bwcv.gross');document.body.classList.toggle('bwgr',an);document.body.classList.toggle('bwgp',an&&!!app.querySelector('.bwpan'));
 if(an!==grApp){grApp=an;if(window.LernInfo&&LernInfo.gross)LernInfo.gross(an)}
};
// Ändert sich die Größe des Bildes (groß, klein, Leiste, Tablet gedreht), bleibt derselbe Ausschnitt zu sehen. E = ED oder VE
function camSize(E,cv){
 const W=cv.clientWidth,H=cv.clientHeight,c=E.cam;if(!W||!H)return;
 if(c&&E.w&&(E.w!==W||E.h!==H)){
  const mul=(o,f)=>{o.s*=f;o.ox*=f;o.oy*=f},schraeg=Math.min(W,2*H)/Math.min(E.w,2*E.h),plan=Math.min(W,H)/Math.min(E.w,E.h);
  mul(c,c.top?plan:schraeg);if(c.bk){mul(c.bk,schraeg);c.bk.s0*=plan}
 }
 E.w=W;E.h=H;
}
// getCam: die Kamera entsteht erst nach dem ersten Zeichnen, deshalb bei jeder Geste frisch holen
function camGesture(cv,getCam,redraw,onTap,onDown){
 const pts=new Map();let start=null,moved=false,pinch=0,mid=null;
 // Höchstens einmal je Bildwechsel zeichnen: entweder hier oder in loop(), wer zuerst dran ist (draw löscht cv._neu).
 // cv._halt = der Finger bewegt die Stadt noch, so lange bleibt es bei der groben Zeichnung
 const neu=()=>{cv._halt=1;if(cv._neu)return;cv._neu=1;requestAnimationFrame(()=>{if(cv._neu&&cv.isConnected)redraw()})};
 const los=()=>{if(!pts.size&&cv._halt){cv._halt=0;setTimeout(()=>{if(cv.isConnected)redraw()},170)}};
 const two=()=>{const [a,b]=[...pts.values()];return [(a[0]+b[0])/2,(a[1]+b[1])/2,Math.hypot(a[0]-b[0],a[1]-b[1])]};
 const zoomBy=f=>{const cam=getCam();const s=Math.max(.07,Math.min(3,cam.s*f));f=s/cam.s;cam.s=s;cam.ox*=f;cam.oy*=f};
 cv.onpointerdown=e=>{if(onDown)onDown();cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.offsetX,e.offsetY]);
  if(pts.size===1){start=[e.offsetX,e.offsetY];moved=false}
  if(pts.size===2){mid=two();pinch=mid[2]}};
 cv.onpointermove=e=>{const o=pts.get(e.pointerId),cam=getCam();if(!o||!cam)return;pts.set(e.pointerId,[e.offsetX,e.offsetY]);
  if(pts.size===2){const [x,y,d]=two();if(pinch){zoomBy(d/pinch);cam.ox+=x-mid[0];cam.oy+=y-mid[1]}mid=[x,y,d];pinch=d;neu();return}
  if(pts.size!==1)return;
  if(!moved){if(Math.hypot(e.offsetX-start[0],e.offsetY-start[1])<9)return;moved=true}
  if(cam.top){const m=N*TILE*cam.s/2,L=v=>Math.max(-m,Math.min(m,v));cam.ox=L(cam.ox+e.offsetX-o[0]);cam.oy=L(cam.oy+e.offsetY-o[1])}   // im Plan schiebt ein Finger
  else turn(cam,(e.offsetX-o[0])/CAM_PX*Q4);neu();
 };
 cv.onpointerup=e=>{
  if(pts.size===1&&!moved&&onTap)onTap(e.offsetX,e.offsetY);
  pts.delete(e.pointerId);if(!pts.size)pinch=0;los()};
 cv.onpointercancel=e=>{pts.delete(e.pointerId);pinch=0;los()};
}
const solid=d=>d&&d.k==='c'&&!d.a&&!d.hh;
// Schattierung der Seitenflächen folgt dem Drehwinkel (SHA), damit beim Drehen nichts springt.
// f=1 linke Seite (Normale +y), f=2 rechte Seite (Normale +x); a/b = Helligkeit ganz links/ganz rechts.
let SHA=0;
// Zeichnung von oben (cam.top): nur die Oberseiten sind zu sehen
let TOP=false;
// Kacheln für den Grafikchip (stadtgl.js) haben eine mittlere Schattierung, den Rest rechnet er selbst dazu
let GLATT=false;
const sideK=(f,a,b)=>{if(GLATT)return (a+b)/2;const c=Math.cos(SHA),s=Math.sin(SHA),d=f===2?c-s:-s-c,t=Math.max(0,Math.min(1,(d+1)/2));return Math.round((a+(b-a)*t)*200)/200};
// Fläche mit Muster: o Ecke, e1/e2 Kanten, f 0 oben, 1 links, 2 rechts
function face(ctx,o,e1,e2,d,f,seed){
 if(d.p==='haus'&&(f===1||f===2||d.kn==='dach')){if(ctx!==NOP)Haus.face(ctx,o,e1,e2,d,f,f?sideK(f,-.16,-.32):0,sh,false,seed);const q=[o,[o[0]+e1[0],o[1]+e1[1]],[o[0]+e1[0]+e2[0],o[1]+e1[1]+e2[1]],[o[0]+e2[0],o[1]+e2[1]]];
  ctx.beginPath();q.forEach((a,i)=>i?ctx.lineTo(a[0],a[1]):ctx.moveTo(a[0],a[1]));ctx.closePath();ctx.strokeStyle='rgba(0,0,0,.28)';ctx.lineWidth=Math.max(.6,Math.hypot(e1[0],e1[1])/40);ctx.stroke();return q}
 const P=(u,v)=>[o[0]+u*e1[0]+v*e2[0],o[1]+u*e1[1]+v*e2[1]];
 const quad=(u0,v0,u1,v1,col)=>{ctx.beginPath();const a=P(u0,v0),b=P(u1,v0),c=P(u1,v1),e=P(u0,v1);ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(c[0],c[1]);ctx.lineTo(e[0],e[1]);ctx.closePath();ctx.fillStyle=col;ctx.fill()};
 const line=(u0,v0,u1,v1,col,w)=>{const a=P(u0,v0),b=P(u1,v1);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.strokeStyle=col;ctx.lineWidth=w||1;ctx.stroke()};
 const k=f===1||f===2?sideK(f,-.16,-.32):[0,-.16,-.32,-.16,-.08,.04,.04][f]||0,base=f===0&&d.t?d.t:d.c,col=sh(base,k),dk=sh(base,k-.22),lt=sh(base,Math.min(.5,k+.35));
 const lw=Math.max(.6,Math.hypot(e1[0],e1[1])/40);
 if(d.p==='see'){   // Wasser ohne Kästchenlinien; Ufer (d.uf: +x, +y, -x, -y) nur dort, wo Land anfängt
  const q=[P(0,0),P(1,0),P(1,1),P(0,1)],K=c=>d.nq?nightC(c,d.nq):c;if(f)return q;
  quad(0,0,1,1,K(d.c));ctx.strokeStyle=K(d.c);ctx.lineWidth=lw;ctx.stroke();if(LOD)return q;
  const u=d.uf||[],W=.1;if(rnd(seed*3)<.45){const a=.15+rnd(seed)*.3,b=.25+rnd(seed*7)*.5;line(a,b,a+.14,b-.05,K('#a9d6fa'),lw*1.2);line(a+.14,b-.05,a+.3,b,K('#a9d6fa'),lw*1.2)}
  if(u[3])quad(0,0,1,W,K('#8b6a42'));if(u[2])quad(0,0,W,1,K('#7d5e39'));if(u[3])quad(u[2]?W:0,W,1,W+.05,K('#8cc8f7'));if(u[2])quad(W,u[3]?W:0,W+.05,1,K('#8cc8f7'));
  if(u[1])quad(0,1-W*.8,1,1,K('#e3cf8f'));if(u[0])quad(1-W*.8,0,1,1,K('#e3cf8f'));
  return q}
 ctx.globalAlpha=d.a||1;quad(0,0,1,1,col);
 if(d.p==='kino'&&(f===1||f===2)){Kino.face(ctx,P,o,e1,e2,d,f,k,lw,sh);quad(0,0,1,1,'rgba(0,0,0,0)');ctx.strokeStyle='rgba(0,0,0,.28)';ctx.lineWidth=lw;ctx.stroke();return [P(0,0),P(1,0),P(1,1),P(0,1)]}
 if(d.p==='zoo'){if(!f)Zoo.top(quad,d,rnd,seed,LOD);else quad(0,0,1,1,sh('#c2b8a6',k));return [P(0,0),P(1,0),P(1,1),P(0,1)]}
 if(LOD){   // grobe Zeichnung während der Bewegung: nur Farbe, Fenster und Rand
  ctx.globalAlpha=1;if(LOD<2){ctx.strokeStyle='rgba(0,0,0,.28)';ctx.lineWidth=lw;ctx.stroke()}
  if(LOD<2&&(f===1||f===2)&&LIT[d.p])for(const q of LIT[d.p])quad(q[0],q[1],q[2],q[3],sh('#8fcdf2',k));
  return [P(0,0),P(1,0),P(1,1),P(0,1)]}
 const pg=(pts,c)=>{ctx.beginPath();pts.forEach((q,i)=>{const a=P(q[0],q[1]);i?ctx.lineTo(a[0],a[1]):ctx.moveTo(a[0],a[1])});ctx.closePath();ctx.fillStyle=c;ctx.fill()};
 const circ=(cu,cv,r)=>{const o=[];for(let i=0;i<20;i++){const w=i*Math.PI/10;o.push([cu+r*Math.cos(w),cv+r*Math.sin(w)])}return o};
 const txt=(u,v,t,sz,c)=>{ctx.save();ctx.transform(e1[0]/100,e1[1]/100,e2[0]/100,e2[1]/100,o[0],o[1]);ctx.fillStyle=c;ctx.font='bold '+sz+'px system-ui,sans-serif';ctx.textAlign='center';ctx.fillText(t,u*100,v*100);ctx.restore()};
 const gl=sh('#8fcdf2',k),wf='#fbfbf8';
 const win=(u0,v0,u1,v1)=>{quad(u0,v0,u1,v1,gl);line(u0+.05,v0+.08,u0+.18,v0+.08,'#fff',lw*1.4);for(const [a,b,c,e] of [[u0,v0,u1,v0],[u0,v1,u1,v1],[u0,v0,u0,v1],[u1,v0,u1,v1],[(u0+u1)/2,v0,(u0+u1)/2,v1],[u0,(v0+v1)/2,u1,(v0+v1)/2]])line(a,b,c,e,wf,lw*1.8)};
 const side=f!==0;
 switch(d.p){
 case 'planks':for(const v of [1/3,2/3])line(0,v,1,v,dk,lw);for(let i=0;i<3;i++){const u=.25+.5*((i+seed)%2);line(u,i/3,u,(i+1)/3,dk,lw)}break;
 case 'cobble':for(let i=0;i<6;i++){const u=rnd(seed*7+i*3+f),v=rnd(seed*5+i*7+f);quad(u*.75,v*.75,u*.75+.22,v*.75+.18,i%2?dk:lt)}break;
 case 'grass':if(f===0){for(let i=0;i<6;i++){const u=rnd(seed+i),v=rnd(seed*3+i);quad(u*.85,v*.85,u*.85+.1,v*.85+.1,sh(d.t,-.25))}}else{quad(0,0,1,.28,sh(d.t,k));for(let i=0;i<5;i++)quad(i*.2+.05,.26,i*.2+.12,.36,sh(d.t,k))}break;
 case 'dots':for(let i=0;i<7;i++){const u=rnd(seed*3+i+f*11),v=rnd(seed*9+i*5+f);quad(u*.88,v*.88,u*.88+.08,v*.88+.08,i%2?dk:lt)}break;
 case 'brick':for(const v of [.25,.5,.75])line(0,v,1,v,lt,lw*1.3);for(let r=0;r<4;r++)for(const u of r%2?[.25,.75]:[.5])line(u,r/4,u,(r+1)/4,lt,lw*1.3);break;
 case 'roof':for(let r=0;r<4;r++){line(0,(r+1)/4,1,(r+1)/4,dk,lw*1.4);for(let i=0;i<4;i++)line((i+(r%2)*.5)/4,r/4,(i+(r%2)*.5)/4,(r+1)/4,dk,lw)}break;
 case 'glass':ctx.globalAlpha=.9;line(.2,.15,.45,.15,'#fff',lw*1.6);line(.2,.3,.3,.3,'#fff',lw*1.6);line(0,0,1,0,'#e8f8ff',lw);line(0,1,1,1,'#e8f8ff',lw);line(0,0,0,1,'#e8f8ff',lw);line(1,0,1,1,'#e8f8ff',lw);break;
 case 'leaf':for(let i=0;i<9;i++){const u=rnd(seed*4+i+f*13),v=rnd(seed*6+i*3+f);quad(u*.85,v*.85,u*.85+.14,v*.85+.12,i%3?dk:lt)}break;
 case 'log':if(f===0){quad(.15,.15,.85,.85,sh(d.t,-.15));quad(.32,.32,.68,.68,sh(d.t,0))}else for(const u of [.18,.45,.72])line(u,0,u+.06,1,dk,lw*1.3);break;
 case 'water':if(f===0)for(const v of [.3,.65]){line(.15,v,.4,v-.08,'#e3f4ff',lw*1.3);line(.4,v-.08,.65,v,'#e3f4ff',lw*1.3)}break;
 case 'door':if(f){quad(.18,.1,.82,1,dk);quad(.24,.16,.76,.52,sh(d.c,k-.1));quad(.62,.56,.7,.64,'#f2c230')}else line(0,.5,1,.5,dk,lw);break;
 case 'window':ctx.globalAlpha=1;for(const [a,b,c,e] of [[0,0,1,0],[0,1,1,1],[0,0,0,1],[1,0,1,1],[.5,0,.5,1],[0,.5,1,.5]])line(a,b,c,e,'#f5f5f5',lw*2.2);break;
 case 'ice':line(.15,.2,.5,.55,'#fff',lw);line(.5,.55,.8,.4,'#fff',lw);break;
 case 'chest':if(f){quad(0,.38,1,.5,'#5d3a1a');quad(.42,.33,.58,.6,'#f2c230')}else{line(0,.5,1,.5,'#5d3a1a',lw*2)}break;
 case 'shine':line(.15,.75,.45,.2,'#fff7c2',lw*2.4);line(.35,.85,.55,.5,'#fff7c2',lw*1.6);break;
 case 'crystal':quad(.2,.2,.5,.5,lt);quad(.5,.5,.8,.8,dk);line(0,1,1,0,lt,lw);break;
 case 'rainbow':{const C=['#e53935','#fb8c00','#fdd835','#43a047','#1e88e5','#8e24aa'];for(let i=0;i<6;i++)quad(0,i/6,1,(i+1)/6,sh(C[i],k));break}
 case 'glow':for(let i=0;i<5;i++){const u=rnd(seed+i*3+f),v=rnd(seed*2+i+f*5);line(u,v,Math.min(1,u+.25),Math.min(1,v+.2),'#ffe14d',lw*1.6)}break;
 case 'target':quad(.1,.1,.9,.9,sh('#e53935',k));quad(.25,.25,.75,.75,col);quad(.4,.4,.6,.6,sh('#e53935',k));break;
 case 'books':if(f){const C=['#e53935','#1e88e5','#43a047','#fdd835','#8e24aa','#fb8c00'];line(0,.5,1,.5,dk,lw*2);for(let r=0;r<2;r++)for(let i=0;i<6;i++)quad(.06+i*.15,r*.5+.08,.06+i*.15+.11,r*.5+.46,sh(C[(i+r*2+seed)%6],k))}break;
 case 'compass':quad(.2,.2,.8,.8,sh('#f4f4f4',k));line(.5,.25,.5,.5,'#e53935',lw*2);line(.5,.5,.5,.75,'#263238',lw*2);break;
 case 'plaster':for(let i=0;i<6;i++){const u=rnd(seed*3+i+f*11),v=rnd(seed*9+i*5+f);quad(u*.9,v*.9,u*.9+.06,v*.9+.06,sh(base,k-.07))}break;
 case 'timber':{const B='#5d3a1a';for(const [a,b,c,e] of [[0,0,1,0],[0,1,1,1],[0,0,0,1],[1,0,1,1]])line(a,b,c,e,B,lw*3);if(side){line(0,.5,1,.5,B,lw*2.6);line(0,1,.5,.5,B,lw*2.2);line(.5,.5,1,0,B,lw*2.2)}break}
 case 'pillar':if(side){quad(0,0,1,.1,dk);quad(0,.9,1,1,dk);for(const u of [.2,.4,.6,.8])line(u,.12,u,.88,dk,lw)}else pg(circ(.5,.5,.38),lt);break;
 case 'marble':line(.1,.2,.5,.45,'#b8b0a4',lw);line(.5,.45,.9,.35,'#b8b0a4',lw);line(.3,.7,.7,.92,'#c9c2b6',lw);break;
 case 'wwin':if(side)win(.22,.18,.78,.72);break;
 case 'shutter':if(side){win(.3,.18,.7,.7);const G=sh('#2e7d32',k);quad(.07,.18,.28,.7,G);quad(.72,.18,.93,.7,G);for(const u of [.175,.825])line(u,.2,u,.68,sh('#1b5e20',k),lw)}break;
 case 'roundwin':if(side){pg(circ(.5,.45,.32),wf);pg(circ(.5,.45,.26),gl);line(.24,.45,.76,.45,wf,lw*1.6);line(.5,.19,.5,.71,wf,lw*1.6)}break;
 case 'flowerwin':if(side){win(.22,.1,.78,.55);quad(.14,.62,.86,.76,sh('#8d5a2b',k));const C=['#e53935','#fdd835','#ec407a','#ff7043'];for(let i=0;i<5;i++){quad(.18+i*.13,.56,.24+i*.13,.63,sh('#43a047',k));quad(.17+i*.13,.5,.25+i*.13,.57,sh(C[(i+seed)%4],k))}}break;
 case 'archwin':if(side){const a=[[.26,.88],[.26,.46]];for(let i=0;i<=10;i++){const w=Math.PI+i*Math.PI/10;a.push([.5+.24*Math.cos(w),.46+.24*Math.sin(w)])}a.push([.74,.88]);pg(a,wf);const b=a.map(([u,v])=>[.5+(u-.5)*.8,v<.6?.46+(v-.46)*.8:v-.04]);pg(b,sh('#3b6ea5',k));line(.5,.26,.5,.84,wf,lw*1.4);line(.31,.55,.69,.55,wf,lw*1.4)}break;
 case 'brickwin':for(const v of [.25,.5,.75])line(0,v,1,v,lt,lw*1.3);for(let r=0;r<4;r++)for(const u of r%2?[.25,.75]:[.5])line(u,r/4,u,(r+1)/4,lt,lw*1.3);if(side)win(.22,.2,.78,.72);break;
 case 'stained':if(side){const C=['#e53935','#fdd835','#1e88e5','#43a047','#8e24aa','#fb8c00'];quad(.18,.12,.82,.86,'#37474f');for(let i=0;i<3;i++)for(let j=0;j<3;j++)quad(.21+i*.205,.15+j*.235,.21+i*.205+.18,.15+j*.235+.205,sh(C[(i+j*2+seed)%6],k+.1))}break;
 case 'bars':if(side){quad(.22,.18,.78,.76,'#263238');for(const u of [.36,.5,.64])line(u,.18,u,.76,'#90a4ae',lw*1.6);line(.22,.47,.78,.47,'#90a4ae',lw*1.4)}break;
 case 'glassdoor':if(side){quad(.16,.06,.84,1,sh('#e0e0e0',k));quad(.24,.12,.76,.9,gl);line(.3,.2,.42,.2,'#fff',lw*1.4);quad(.66,.5,.72,.6,'#9e9e9e')}else line(0,.5,1,.5,dk,lw);break;
 case 'garage':if(side){for(let v=.15;v<.98;v+=.14)line(.04,v,.96,v,dk,lw*1.3);quad(.42,.78,.58,.84,'#607d8b')}break;
 case 'gate':for(const u of [.25,.5,.75])line(u,0,u,1,dk,lw*1.2);if(side){const I='#37474f';quad(0,.18,1,.26,I);quad(0,.7,1,.78,I);for(const u of [.12,.37,.62,.87])for(const v of [.22,.74])quad(u-.025,v-.03,u+.025,v+.03,'#b0bec5')}break;
 case 'chimney':if(side){for(const v of [.25,.5,.75])line(0,v,1,v,lt,lw*1.2);for(let r=0;r<4;r++)for(const u of r%2?[.25,.75]:[.5])line(u,r/4,u,(r+1)/4,lt,lw*1.2)}else{quad(.2,.2,.8,.8,'#212121')}break;
 case 'straw':for(let i=0;i<16;i++){const u=rnd(seed*5+i),v=rnd(seed*7+i*3);line(u*.95,v*.8,u*.95+.03,v*.8+.18,i%2?dk:lt,lw*1.2)}break;
 case 'pavers':if(!side){for(const [a,b] of [[.05,.05],[.52,.05],[.05,.52],[.52,.52]])quad(a,b,a+.43,b+.43,(a+b+seed)%2?lt:sh(base,.12))}break;
 case 'bed':if(!side){quad(.1,.1,.9,.9,sh('#4e2e14',0));const C=['#e53935','#fdd835','#ec407a','#8e24aa','#ffffff','#ff7043'];for(let i=0;i<9;i++){const u=.18+(i%3)*.25,v=.18+Math.floor(i/3)*.25;quad(u,v+.06,u+.12,v+.14,'#43a047');quad(u+.02,v,u+.1,v+.08,C[(i+seed)%6])}}break;
 case 'veg':if(!side){quad(.08,.08,.92,.92,'#4e2e14');for(let r=0;r<3;r++)for(let i=0;i<4;i++){const u=.15+i*.2,v=.2+r*.27;quad(u,v,u+.1,v+.06,'#66bb6a');quad(u+.03,v+.06,u+.08,v+.14,r===1?'#e53935':'#fb8c00')}}break;
 case 'pond':if(!side){quad(.14,.14,.86,.86,'#2f8ee5');line(.25,.4,.45,.34,'#e3f4ff',lw*1.3);line(.45,.34,.62,.42,'#e3f4ff',lw*1.3);pg(circ(.66,.66,.08),'#43a047');quad(.3,.62,.36,.68,'#fdd835')}break;
 case 'road':if(!side){const Y='#f4d03f',W='#f2f2f2';
  if(d.rx&&d.ry){quad(.4,.4,.6,.6,sh(base,.08))}
  else if(d.ry){for(const v of [.08,.58])quad(.47,v,.53,v+.32,Y)}else{for(const u of [.08,.58])quad(u,.47,u+.32,.53,Y)}
  for(const [on,a] of [[d.ex0,[0,0,.05,1]],[d.ex1,[.95,0,1,1]],[d.ey0,[0,0,1,.05]],[d.ey1,[0,.95,1,1]]])if(on)quad(...a,W);
 }break;
 case 'rail':case 'xing':if(!side)Bahn.railTop(quad,line,d.rl||[1,0,1,0],d.p==='xing',lw);break;
 case 'platform':if(!side){quad(0,0,1,1,sh(base,.12));for(const u of [.33,.66])line(u,0,u,1,dk,lw);line(0,.5,1,.5,dk,lw);for(const [a,b,c,e] of [[0,.05,1,.1],[0,.9,1,.95]])quad(a,b,c,e,'#fafafa')}break;
 case 'apron':if(!side){line(.5,0,.5,1,dk,lw);line(0,.5,1,.5,dk,lw)}break;
 case 'piste':if(!side){const b=(a0,b0,a1,b1,c)=>d.q?quad(b0,a0,b1,a1,c):quad(a0,b0,a1,b1,c);b(.2,.46,.8,.54,'#fafafa');b(0,.03,1,.07,'#fafafa');b(0,.93,1,.97,'#fafafa')}break;
 case 'teppich':if(!side){quad(.05,.05,.95,.95,'#d32f2f');for(const u of [.1,.9])line(u,0,u,1,'#f2c230',lw*1.6)}break;
 case 'sidewalk':if(!side){for(const [a,b] of [[.04,.04],[.52,.04],[.04,.52],[.52,.52]])quad(a,b,a+.44,b+.44,(a+b+seed)%2?lt:sh(base,.1))}else quad(0,0,1,.4,sh('#9e9a92',k));break;
 case 'apart':if(side){win(.25,.12,.75,.6);quad(.12,.62,.88,.68,sh('#6d4c41',k));for(let i=0;i<7;i++)quad(.14+i*.12,.68,.17+i*.12,.92,sh('#5d4037',k));quad(.12,.9,.88,.96,sh('#6d4c41',k))}break;
 case 'office':if(side){for(const [a,b,c,e] of [[.1,.12,.45,.45],[.55,.12,.9,.45],[.1,.55,.45,.88],[.55,.55,.9,.88]]){quad(a,b,c,e,sh('#4f7fb0',k));line(a+.04,b+.06,a+.14,b+.06,'#d6ecff',lw*1.3)}}else quad(.1,.1,.9,.9,dk);break;
 case 'shop':if(side){const A=['#e53935','#1e88e5','#43a047','#fb8c00'][seed%4];for(let i=0;i<6;i++)quad(i/6,.08,(i+1)/6,.36,i%2?sh('#fafafa',k):sh(A,k));for(let i=0;i<6;i++)pg([[i/6,.36],[(i+1)/6,.36],[(i+.5)/6,.44]],i%2?sh('#fafafa',k):sh(A,k));win(.1,.48,.62,.94);quad(.68,.48,.9,1,sh('#795548',k))}break;
 case 'hosp':if(side){const R=sh('#e53935',k);quad(.4,.14,.6,.56,R);quad(.29,.25,.71,.45,R);quad(.1,.66,.4,.88,gl);quad(.6,.66,.9,.88,gl)}else{pg(circ(.5,.5,.38),sh('#5f6b75',0));quad(.36,.3,.42,.7,'#fff');quad(.58,.3,.64,.7,'#fff');quad(.36,.47,.64,.53,'#fff')}break;
 case 'heli':if(!side){const Y='#f4d03f',W='#ffffff',b=(a0,b0,a1,b1)=>d.q?quad(b0,a0,b1,a1,W):quad(a0,b0,a1,b1,W);
  pg(circ(.5,.5,.45),Y);pg(circ(.5,.5,.39),sh(base,-.12));b(.32,.27,.41,.73);b(.59,.27,.68,.73);b(.41,.455,.59,.545);
  for(const [u,v] of [[.03,.03],[.89,.03],[.03,.89],[.89,.89]])quad(u,v,u+.08,v+.08,'#ff5252')}break;
 case 'police':if(side){quad(0,.3,1,.48,sh('#1e4fa3',k));txt(.5,.43,'POLIZEI',14,'#fff');win(.2,.58,.8,.88);quad(0,0,1,.08,sh('#1e4fa3',k))}else quad(.15,.15,.85,.85,sh('#1e4fa3',-.2));break;
 case 'mail':if(side){quad(0,0,1,.12,sh('#ff7043',k));quad(.18,.2,.82,.58,sh('#fffdf6',k));line(.18,.2,.5,.42,sh('#00695c',k),lw*2);line(.82,.2,.5,.42,sh('#00695c',k),lw*2);txt(.5,.88,'POST',26,'#fff')}break;
 case 'letter':if(side){quad(.2,.24,.8,.76,sh('#00897b',k));line(.2,.24,.5,.54,'#fffdf6',lw*1.6);line(.8,.24,.5,.54,'#fffdf6',lw*1.6)}break;
 case 'fire':for(const v of [.25,.5,.75])line(0,v,1,v,lt,lw*1.1);if(side){quad(.12,.3,.88,1,sh('#eceff1',k));for(let v=.38;v<.98;v+=.12)line(.14,v,.86,v,sh('#b0bec5',k),lw*1.2);quad(.22,.04,.78,.24,sh('#fafafa',k));txt(.5,.2,'112',16,'#c62828')}break;
 case 'star':{ctx.beginPath();for(let i=0;i<10;i++){const r=i%2?.17:.38,w=Math.PI/5*i-Math.PI/2,p=P(.5+r*Math.cos(w),.5+r*Math.sin(w));i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1])}ctx.closePath();ctx.fillStyle=sh('#fdd835',k);ctx.fill();for(let i=0;i<4;i++)quad(rnd(seed+i)*.9,rnd(seed*3+i)*.9,rnd(seed+i)*.9+.05,rnd(seed*3+i)*.9+.05,'#fff');break}
 }
 ctx.globalAlpha=1;
 ctx.beginPath();const a=P(0,0),b=P(1,0),c=P(1,1),e=P(0,1);ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(c[0],c[1]);ctx.lineTo(e[0],e[1]);ctx.closePath();
 ctx.strokeStyle='rgba(0,0,0,.28)';ctx.lineWidth=lw;ctx.stroke();
 return [a,b,c,e];
}
// Dekoration, x/y = Mitte unten, u = halbe Feldbreite
function sprite(ctx,id,x,y,u){
 const R=(x0,y0,w,hh,c)=>{ctx.fillStyle=c;ctx.fillRect(x+x0*u,y+y0*u,w*u,hh*u)};
 const C=(cx,cy,r,c)=>{ctx.beginPath();ctx.arc(x+cx*u,y+cy*u,r*u,0,7);ctx.fillStyle=c;ctx.fill();ctx.strokeStyle='rgba(0,0,0,.3)';ctx.lineWidth=Math.max(.6,u/30);ctx.stroke()};
 const L=(x0,y0,x1,y1,c,w)=>{ctx.beginPath();ctx.moveTo(x+x0*u,y+y0*u);ctx.lineTo(x+x1*u,y+y1*u);ctx.strokeStyle=c;ctx.lineWidth=w*u;ctx.lineCap='round';ctx.stroke()};
 const T=(pts,c)=>{ctx.beginPath();pts.forEach(([a,b],i)=>i?ctx.lineTo(x+a*u,y+b*u):ctx.moveTo(x+a*u,y+b*u));ctx.closePath();ctx.fillStyle=c;ctx.fill();ctx.strokeStyle='rgba(0,0,0,.3)';ctx.lineWidth=Math.max(.6,u/30);ctx.stroke()};
 const E=(cx,cy,rx,ry,c,a0,a1)=>{ctx.beginPath();ctx.ellipse(x+cx*u,y+cy*u,rx*u,ry*u,0,a0||0,a1||7);ctx.fillStyle=c;ctx.fill();ctx.strokeStyle='rgba(0,0,0,.3)';ctx.lineWidth=Math.max(.6,u/30);ctx.stroke()};
 if(id.startsWith('zoo')){Zoo.sprite(id,T,C,R,E,(t,a,b,sz,c)=>{ctx.fillStyle=c;ctx.font=`900 ${sz*u}px system-ui,sans-serif`;ctx.textAlign='center';ctx.fillText(t,x+a*u,y+b*u)});return}
 if(Haus.SP.some(a=>a[0]===id)){Haus.sprite(id,R,C,L,T,E);return}
 switch(id){
 case 'steine':E(-.25,-.12,.25,.14,'#9aa1a8');E(.22,-.1,.22,.12,'#b0b6bc');E(0,-.24,.18,.12,'#878e95');break;
 case 'sonnenbl':R(-.04,-1.1,.08,1.1,'#2e7d32');E(-.18,-.5,.16,.07,'#43a047');E(.18,-.7,.16,.07,'#43a047');for(let i=0;i<12;i++){const w=i*Math.PI/6;E(Math.cos(w)*.2,-1.15+Math.sin(w)*.2,.09,.09,'#fdd835')}C(0,-1.15,.14,'#6d4c41');break;
 case 'bank':R(-.55,-.32,.08,.32,'#5d4037');R(.47,-.32,.08,.32,'#5d4037');R(-.55,-.8,.08,.45,'#5d4037');R(.47,-.8,.08,.45,'#5d4037');R(-.65,-.4,1.3,.1,'#a8703c');R(-.62,-.74,1.24,.1,'#b9824a');R(-.62,-.58,1.24,.1,'#b9824a');break;
 case 'wzaun':for(const dx of [-.55,0,.55]){T([[dx-.07,0],[dx-.07,-.72],[dx,-.82],[dx+.07,-.72],[dx+.07,0]],'#fafafa')}R(-.65,-.58,1.3,.09,'#eeeeee');R(-.65,-.28,1.3,.09,'#eeeeee');break;
 case 'vogelhaus':R(-.04,-1.05,.08,1.05,'#7a5230');R(-.25,-1.42,.5,.4,'#e57373');T([[-.33,-1.4],[0,-1.66],[.33,-1.4]],'#8d3b2b');C(0,-1.24,.07,'#3e2723');R(-.02,-1.12,.04,.06,'#3e2723');break;
 case 'briefk':R(-.04,-.7,.08,.7,'#546e7a');R(-.26,-1.02,.52,.34,'#1e88e5');R(-.15,-.92,.3,.04,'#0d2a4a');R(.2,-1.12,.04,.14,'#e53935');break;
 case 'kanne':R(-.22,-.45,.44,.45,'#43a047');L(.22,-.35,.48,-.62,'#43a047',.08);E(.5,-.64,.07,.05,'#2e7d32');ctx.beginPath();ctx.arc(x-.02*u,y-.45*u,.17*u,Math.PI,0);ctx.strokeStyle='#2e7d32';ctx.lineWidth=.06*u;ctx.stroke();break;
 case 'apfel':R(-.08,-.6,.16,.6,'#7a5230');C(0,-.9,.4,'#2e7d32');C(-.25,-1.15,.3,'#388e3c');C(.25,-1.15,.3,'#43a047');C(0,-1.4,.27,'#4caf50');for(const [a,b] of [[-.2,-.9],[.18,-1.05],[-.05,-1.3],[.3,-1.35],[-.3,-1.2]])C(a,b,.07,'#e53935');break;
 case 'kuerbis':E(-.18,-.25,.2,.25,'#ef6c00');E(.18,-.25,.2,.25,'#ef6c00');E(0,-.26,.2,.27,'#fb8c00');R(-.03,-.6,.06,.12,'#33691e');break;
 case 'tanne':R(-.07,-.35,.14,.35,'#6d4c41');T([[-.55,-.35],[0,-.95],[.55,-.35]],'#1b5e20');T([[-.45,-.7],[0,-1.25],[.45,-.7]],'#2e7d32');T([[-.33,-1.05],[0,-1.55],[.33,-1.05]],'#388e3c');break;
 case 'brunnen':R(-.62,-.38,1.24,.38,'#9aa1a8');E(0,-.38,.62,.14,'#b0b6bc');E(0,-.38,.5,.1,'#4fa3e8');R(-.06,-.95,.12,.57,'#9aa1a8');E(0,-.95,.25,.07,'#b0b6bc');for(const [a,b] of [[-.3,-.75],[.3,-.75],[-.42,-.55],[.42,-.55],[0,-1.12]])C(a,b,.05,'#bfe3ff');break;
 case 'kaktus':R(-.14,-.95,.28,.95,'#43a047');R(-.42,-.62,.12,.3,'#43a047');R(-.42,-.4,.3,.1,'#43a047');R(.3,-.78,.12,.32,'#43a047');R(.14,-.56,.28,.1,'#43a047');C(0,-.98,.08,'#ec407a');R(-.3,-.12,.6,.12,'#bf6b3a');break;
 case 'huette':R(-.48,-.6,.96,.6,'#a1683a');T([[-.6,-.58],[0,-1.02],[.6,-.58]],'#c62828');E(0,-.24,.2,.24,'#3e2723',Math.PI,0);R(-.2,-.24,.4,.24,'#3e2723');R(-.2,-.75,.4,.1,'#fdd835');break;
 case 'schaukel':L(-.6,0,-.42,-1.5,'#795548',.08);L(-.24,0,-.42,-1.5,'#795548',.08);L(.6,0,.42,-1.5,'#795548',.08);L(.24,0,.42,-1.5,'#795548',.08);L(-.48,-1.48,.48,-1.48,'#6d4c41',.1);L(-.15,-1.45,-.15,-.45,'#9e9e9e',.03);L(.15,-1.45,.15,-.45,'#9e9e9e',.03);R(-.22,-.46,.44,.08,'#e53935');break;
 case 'schirm':R(-.03,-1.3,.06,1.3,'#9e9e9e');for(let i=0;i<6;i++){const a0=Math.PI+i*Math.PI/6;ctx.beginPath();ctx.moveTo(x,y-1.3*u);ctx.ellipse(x,y-1.1*u,.7*u,.32*u,0,a0,a0+Math.PI/6);ctx.closePath();ctx.fillStyle=i%2?'#fafafa':'#e53935';ctx.fill()}R(-.3,-.06,.6,.06,'#757575');break;
 case 'zwerg':R(-.16,-.12,.12,.12,'#5d4037');R(.04,-.12,.12,.12,'#5d4037');T([[-.22,-.12],[-.16,-.5],[.16,-.5],[.22,-.12]],'#1e88e5');C(0,-.6,.14,'#ffcc99');T([[-.13,-.56],[0,-.3],[.13,-.56]],'#fafafa');T([[-.17,-.66],[.05,-1.05],[.17,-.66]],'#e53935');C(-.05,-.63,.025,'#3e2723');C(.05,-.63,.025,'#3e2723');break;
 case 'rosen':ctx.beginPath();ctx.arc(x,y-.95*u,.55*u,Math.PI,0);ctx.lineTo(x+.55*u,y);ctx.moveTo(x-.55*u,y);ctx.lineTo(x-.55*u,y-.95*u);ctx.strokeStyle='#2e7d32';ctx.lineWidth=.12*u;ctx.stroke();for(let i=0;i<9;i++){const w=Math.PI+i*Math.PI/8;C(Math.cos(w)*.55,-.95+Math.sin(w)*.55,.08,i%2?'#e91e63':'#f48fb1')}for(const b of [-.25,-.55])for(const a of [-.55,.55])C(a,b,.07,'#e91e63');break;
 case 'palme':for(let i=0;i<6;i++)R(-.07+i*.03,-.25*(i+1),.14,.26,i%2?'#8d6e63':'#a1887f');for(let i=0;i<5;i++){const w=Math.PI*(1.05+i*.22);ctx.save();ctx.translate(x+.13*u,y-1.5*u);ctx.rotate(w+Math.PI/2);ctx.beginPath();ctx.ellipse(0,-.3*u,.1*u,.32*u,0,0,7);ctx.fillStyle=i%2?'#2e7d32':'#43a047';ctx.fill();ctx.restore()}C(.05,-1.42,.07,'#6d4c41');C(.2,-1.44,.07,'#6d4c41');break;
 case 'schneem':C(0,-.3,.3,'#fafafa');C(0,-.78,.22,'#fafafa');R(-.18,-1.04,.36,.06,'#212121');R(-.12,-1.28,.24,.25,'#212121');T([[0,-.8],[.22,-.76],[0,-.74]],'#fb8c00');C(-.07,-.86,.025,'#212121');C(.07,-.86,.025,'#212121');for(const b of [-.42,-.3,-.18])C(0,b,.03,'#212121');break;
 case 'ampel':{R(-.04,-1.1,.08,1.1,'#455a64');R(-.15,-1.62,.3,.6,'#263238');const ph=Math.floor(CLK/2500)%4,on=[ph===0||ph===1,ph===1||ph===3,ph===2];
  C(0,-1.5,.075,on[0]?'#ff3b30':'#4a2020');C(0,-1.32,.075,on[1]?'#ffcc00':'#4a4020');C(0,-1.14,.075,on[2]?'#34c759':'#1f3a24');break}
 case 'haltestelle':R(-.04,-1.3,.08,1.3,'#78909c');C(0,-1.45,.2,'#fdd835');ctx.fillStyle='#1b5e20';ctx.font='bold '+Math.round(.26*u)+'px system-ui,sans-serif';ctx.textAlign='center';ctx.fillText('H',x,y-1.36*u);R(.12,-.42,.5,.06,'#90a4ae');R(.12,-.82,.04,.4,'#90a4ae');R(.58,-.82,.04,.4,'#90a4ae');R(.12,-.86,.5,.06,'#b3e5fc');break;
 case 'bahnuhr':R(-.05,-1.25,.1,1.25,'#455a64');R(-.34,-.86,.68,.2,'#1e4fa3');R(-.26,-.79,.52,.06,'#fafafa');C(0,-1.42,.24,'#fafafa');L(0,-1.42,0,-1.58,'#263238',.05);L(0,-1.42,.1,-1.36,'#263238',.05);break;
 case 'windsack':R(-.04,-1.5,.08,1.5,'#cfd8dc');for(let i=0;i<4;i++)T([[.04+i*.16,-1.5+i*.03],[.2+i*.16,-1.47+i*.03],[.2+i*.16,-1.23-i*.03],[.04+i*.16,-1.2-i*.03]],i%2?'#fafafa':'#fb8c00');break;
 case 'postkasten':R(-.05,-.55,.1,.55,'#455a64');E(0,-1.1,.32,.15,'#ff7043',Math.PI,Math.PI*2);R(-.32,-1.12,.64,.6,'#00897b');R(-.2,-1.0,.4,.07,'#00332d');R(-.17,-.84,.34,.22,'#fffdf6');L(-.17,-.84,0,-.72,'#00695c',.03);L(.17,-.84,0,-.72,'#00695c',.03);break;
 case 'kran':u*=1.8;L(-.3,0,-.16,-1.45,'#f9a825',.09);L(.3,0,.16,-1.45,'#f9a825',.09);L(-.27,-.35,.2,-.95,'#f57f17',.05);L(.27,-.35,-.2,-.95,'#f57f17',.05);L(-.42,-1.5,1.02,-1.98,'#f9a825',.1);L(0,-1.6,0,-2.08,'#f57f17',.07);L(0,-2.08,1.02,-1.98,'#546e7a',.03);R(-.24,-1.66,.42,.26,'#eceff1');R(-.02,-1.6,.15,.12,'#4f7fb0');R(-.5,-1.56,.2,.2,'#546e7a');L(.95,-1.95,.95,-1.15,'#37474f',.03);R(.76,-1.15,.38,.24,'#e53935');break;
 case 'hydrant':R(-.16,-.52,.32,.5,'#e53935');E(0,-.54,.16,.08,'#c62828');R(-.26,-.38,.52,.1,'#c62828');C(0,-.62,.06,'#ffcdd2');break;
 case 'stadtbaum':R(-.06,-.7,.12,.7,'#6d4c41');E(0,-.06,.3,.08,'#8d6e63');C(0,-1.05,.36,'#43a047');C(-.18,-1.25,.22,'#4caf50');C(.18,-1.22,.22,'#388e3c');break;
 case 'blume':R(-.04,-.6,.08,.6,'#2e7d32');for(let i=0;i<5;i++){const w=i*Math.PI*2/5;C(Math.cos(w)*.16,-.7+Math.sin(w)*.16,.12,'#ec407a')}C(0,-.7,.09,'#fdd835');break;
 case 'tulpe':R(-.04,-.55,.08,.55,'#2e7d32');ctx.beginPath();ctx.moveTo(x-.18*u,y-.8*u);ctx.lineTo(x-.09*u,y-.68*u);ctx.lineTo(x,y-.82*u);ctx.lineTo(x+.09*u,y-.68*u);ctx.lineTo(x+.18*u,y-.8*u);ctx.quadraticCurveTo(x+.2*u,y-.5*u,x,y-.5*u);ctx.quadraticCurveTo(x-.2*u,y-.5*u,x-.18*u,y-.8*u);ctx.fillStyle='#fdd835';ctx.fill();break;
 case 'busch':C(-.3,-.25,.3,'#388e3c');C(.3,-.25,.3,'#388e3c');C(0,-.45,.35,'#43a047');C(.15,-.5,.06,'#e53935');C(-.2,-.3,.06,'#e53935');break;
 case 'zaun':for(const dx of [-.55,0,.55]){R(dx-.07,-.75,.14,.75,'#c9935a')}R(-.65,-.6,1.3,.1,'#a8703c');R(-.65,-.3,1.3,.1,'#a8703c');break;
 case 'tonnen':Muell.bins(R);break;
 case 'fahne':R(-.04,-1.6,.08,1.6,'#9e9e9e');ctx.beginPath();ctx.moveTo(x+.04*u,y-1.6*u);ctx.lineTo(x+.7*u,y-1.42*u);ctx.lineTo(x+.04*u,y-1.2*u);ctx.fillStyle='#e53935';ctx.fill();C(0,-1.62,.07,'#fdd835');break;
 case 'laterne':R(-.05,-1.2,.1,1.2,'#37474f');R(-.18,-1.45,.36,.3,'#fff59d');R(-.22,-1.5,.44,.07,'#37474f');ctx.globalAlpha=.25;C(0,-1.3,.45,'#fff59d');ctx.globalAlpha=1;break;
 case 'pilz':R(-.1,-.35,.2,.35,'#f5f5f5');ctx.beginPath();ctx.ellipse(x,y-.38*u,.38*u,.26*u,0,Math.PI,0);ctx.fillStyle='#e53935';ctx.fill();C(-.15,-.5,.05,'#fff');C(.12,-.55,.05,'#fff');break;
 case 'baum':R(-.08,-.6,.16,.6,'#7a5230');C(0,-.85,.38,'#2e7d32');C(-.2,-1.15,.28,'#388e3c');C(.2,-1.15,.28,'#43a047');C(0,-1.4,.25,'#4caf50');break;
 case 'popcorn':Kino.popcorn(T,C);break;
 case 'fackel':R(-.05,-.8,.1,.8,'#7a5230');C(0,-.92,.16,'#fb8c00');C(0,-.98,.09,'#ffe14d');break;
 }
}
// Zeichnet ein Bauteil (Würfel, Platte, Treppe, Dachschräge) in Feld x,y,z mit Blickrichtung v.
// P projiziert, cov(dx,dy,dz) sagt, ob der Nachbar die Seite verdeckt. Gibt antippbare Flächen zurück.
// Ist NETZ gesetzt, wird nicht gezeichnet: die Flächen gehen mit ihren Ecken im Bauplatz an NETZ (für stadtgl.js).
let NETZ=null;
function part(ctx,P,x,y,z,d,v,seed,cov){
 if(d.p==='kino'&&d.dir)d=Object.assign({},d,{q:v});   // Vorderseite des Kinos
 if(d.p==='zoo')d=Object.assign({},d,{q:v});   // Ränder der Gehege drehen mit
 const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],out=[],lw=Math.max(.6,Math.hypot(...sub(P(1,0,0),P(0,0,0)))/40);
 const F=(o3,a3,b3,f,n)=>{if(NETZ){NETZ.flaeche(o3,a3,b3,f,d,seed,n);return}const o=P(...o3);out.push({poly:face(ctx,o,sub(P(...a3),o),sub(P(...b3),o),d,f,seed),n})};
 if(d.p==='haus'&&d.dir)d=Object.assign({},d,{q:v});   // Vorderseite
 if(d.k==='p')return Haus.spitze(ctx,P,x,y,z,d,sideK(1,-.02,-.3),sideK(2,-.02,-.3),sh);
 const box=(x0,y0,z0,x1,y1,z1)=>{
  if(!(z1===z+1&&cov(0,0,1)))F([x0,y0,z1],[x1,y0,z1],[x0,y1,z1],0,[0,0,1]);
  if(TOP)return;
  if(!(y1===y+1&&z0===z&&z1===z+1&&cov(0,1,0)))F([x0,y1,z1],[x1,y1,z1],[x0,y1,z0],1,[0,1,0]);
  if(!(x1===x+1&&z0===z&&z1===z+1&&cov(1,0,0)))F([x1,y1,z1],[x1,y0,z1],[x1,y1,z0],2,[1,0,0]);
 };
 if(d.hb){   // Rampe oder Fahrbahn einer Brücke
  const Z=z-(d.hb===3?1:0),[lo,hi]=HB[d.hb]||[.7,.7],up=(a,b)=>lo+(hi-lo)*(v===0?a:v===1?b:v===2?1-a:1-b),C=(a,b)=>P(x+a,y+b,Z+up(a,b)),ax=v%2===0;
  const w=(a,b,f,n)=>{const u=d.hb===3?.58:0,q=[C(...a),C(...b),P(x+b[0],y+b[1],Z+u),P(x+a[0],y+a[1],Z+u)];ctx.beginPath();q.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fillStyle=sh('#b7b9b6',sideK(f,-.1,-.28));ctx.fill();ctx.strokeStyle='rgba(0,0,0,.28)';ctx.lineWidth=lw;ctx.stroke();out.push({poly:q,n})};
  if(!TOP){w([0,1],[1,1],1,[0,1,0]);w([1,1],[1,0],2,[1,0,0])}
  const o=C(0,0),dd=Object.assign({},d,{rx:ax,ry:!ax,ex0:!ax,ex1:!ax,ey0:ax,ey1:ax,rl:ax?[1,0,1,0]:[0,1,0,1]});out.push({poly:face(ctx,o,sub(C(1,0),o),sub(C(0,1),o),dd,0,seed),n:[0,0,1]});
  const L=(a,b,c,k)=>{ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.strokeStyle=c;ctx.lineWidth=lw*k;ctx.stroke()},hp=(p,h)=>[p[0],p[1]-h*(P(x,y,0)[1]-P(x,y,1)[1])];
  for(const e of [.03,.97]){const E=t=>ax?C(t,e):C(e,t);for(const t of [.05,.35,.65,.95])L(E(t),hp(E(t),.16),'#607d8b',1.6);L(hp(E(0),.16),hp(E(1),.16),'#78909c',2)}
 }else if(d.k==='s'){
  box(x,y,z,x+1,y+1,z+.5);
  const h=.5;v===0?box(x,y,z+h,x+h,y+1,z+1):v===1?box(x,y,z+h,x+1,y+h,z+1):v===2?box(x+h,y,z+h,x+1,y+1,z+1):box(x,y+h,z+h,x+1,y+1,z+1);
 }else if(d.k==='r'){
  // Höhe der Ecken (00, 10, 01, 11)
  const H=[[1,0,1,0],[1,1,0,0],[0,1,0,1],[0,0,1,1]][v],X=[x,x+1,x,x+1],Y=[y,y,y+1,y+1];
  const S=[[[x,y,z+1],[x,y+1,z+1],[x+1,y,z]],[[x,y,z+1],[x+1,y,z+1],[x,y+1,z]],[[x+1,y,z+1],[x+1,y+1,z+1],[x,y,z]],[[x,y+1,z+1],[x+1,y+1,z+1],[x,y,z]]][v];
  F(S[0],S[1],S[2],3+v,[0,0,1]);
  const wall=(ids,f,n)=>{const pts=[[X[ids[0]],Y[ids[0]],z],[X[ids[1]],Y[ids[1]],z]];for(const i of [ids[1],ids[0]])if(H[i])pts.push([X[i],Y[i],z+1]);if(pts.length<3)return;if(NETZ){NETZ.wand(pts,f,d);return}
   const q=pts.map(p=>P(...p));ctx.beginPath();q.forEach((a,i)=>i?ctx.lineTo(a[0],a[1]):ctx.moveTo(a[0],a[1]));ctx.closePath();ctx.fillStyle=sh(d.c,sideK(f,-.2,-.36));ctx.fill();ctx.strokeStyle='rgba(0,0,0,.28)';ctx.lineWidth=lw;ctx.stroke();out.push({poly:q,n})};
  if(TOP)return out;
  if(!cov(0,1,0))wall([2,3],1,[0,1,0]);if(!cov(1,0,0))wall([3,1],2,[1,0,0]);
 }else box(x,y,z,x+1,y+1,z+(d.hh||1));
 return out;
}
let CLK=0;
const figImg=new Map();
function figPic(f,redraw,step){const k=JSON.stringify(f)+'|'+(step||0);let im=figImg.get(k);if(!im&&window.figSvg){im=new Image();im.onload=()=>redraw&&redraw();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(figSvg(f,'-20 -8 160 200',false,step||0));figImg.set(k,im)}return im}

// Fenster, die nachts leuchten (Bereiche auf der Seitenfläche, u0 v0 u1 v1)
const LIT={wwin:[[.22,.18,.78,.72]],shutter:[[.3,.18,.7,.7]],roundwin:[[.3,.22,.7,.68]],flowerwin:[[.22,.1,.78,.55]],archwin:[[.32,.3,.68,.84]],brickwin:[[.22,.2,.78,.72]],
 stained:[[.21,.15,.79,.84]],glassdoor:[[.24,.12,.76,.9]],window:[[.05,.05,.95,.95]],glass:[[.08,.08,.92,.92]],apart:[[.25,.12,.75,.6]],shop:[[.1,.48,.62,.94]],
 office:[[.1,.12,.45,.45],[.55,.12,.9,.45],[.1,.55,.45,.88],[.55,.55,.9,.88]],hosp:[[.1,.66,.4,.88],[.6,.66,.9,.88]],police:[[.2,.58,.8,.88]]};
const LAMP={laterne:[0,-1.3,.9],ampel:[0,-1.35,.35],fackel:[0,-.95,.7],zootor:[0,-1.2,.9]};
for(const id of Kino.SIGN)LAMP[id]=[0,0,0];   // mehr Platz im Bild für den Schein der Leuchtschrift
const rotc=(x,y,r)=>r===1?[N-y,x]:r===2?[N-x,N-y]:r===3?[y,N-x]:[x,y];
const DIRV=[[1,0],[0,1],[-1,0],[0,-1]];
// Quader mit Mustern (für Fahrzeuge)
function bx(ctx,P,x0,y0,z0,x1,y1,z1,d){const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],F=(o3,a3,b3,f)=>{const o=P(...o3);face(ctx,o,sub(P(...a3),o),sub(P(...b3),o),d,f,1)};
 F([x0,y0,z1],[x1,y0,z1],[x0,y1,z1],0);F([x0,y1,z1],[x1,y1,z1],[x0,y1,z0],1);F([x1,y1,z1],[x1,y0,z1],[x1,y1,z0],2)}
const CARS={post:{l:.6,w:.3,c:'#00897b',s:'#ff7043',van:1},auto:{l:.5,w:.28,c:null},kw:{l:.56,w:.3,c:'#fafafa',s:'#e53935',bl:1},pol:{l:.52,w:.28,c:'#1e4fa3',top:'#fafafa',bl:1},fw:{l:.74,w:.32,c:'#d32f2f',bl:1,lad:1},bus:{l:.86,w:.32,c:'#fdd835'},ma:{l:.76,w:.33,c:'#fb8c00'},mobil:{l:.7,w:.4,c:'#f28c38'},buggy:{l:.7,w:.4,c:'#f28c38'}};
// Aufbau des Postautos: vorne das Fahrerhaus, dahinter ein hoher Kasten mit Umschlag. Was näher am Betrachter ist, kommt zuletzt.
function postBox(ctx,P,vx,vy,z,vd,hl,hw){
 const [fx,fy]=DIRV[vd],q=(a0,a1,z0,z1,d)=>{const x=[vx+fx*a0-fy*hw,vx+fx*a1+fy*hw],y=[vy+fy*a0+fx*hw,vy+fy*a1-fx*hw];bx(ctx,P,Math.min(...x),Math.min(...y),z+z0,Math.max(...x),Math.max(...y),z+z1,d)};
 const cab=()=>{q(.1,hl-.04,.2,.36,{c:'#9fd3f5'});q(.1,hl-.04,.36,.4,{c:'#ff7043'})},back=()=>q(-hl,.1,.2,.5,{c:'#fffdf6',p:'letter'});
 if(fx+fy>0){back();cab()}else{cab();back()}
}
function vehicle(ctx,P,m,vx,vy,z,vd,night,t,s){
 if(m.k==='mobil'||m.k==='buggy'){Mond.auto(ctx,P,bx,m,vx,vy,z,vd,night,s);return}
 if(m.k==='ma'){Muell.truck(ctx,P,bx,m,vx,vy,z,vd,night,t,s);return}
 const T=CARS[m.k],hl=T.l/2,hw=T.w/2,ax=vd%2===0,L=ax?hl:hw,W=ax?hw:hl,x0=vx-L,x1=vx+L,y0=vy-W,y1=vy+W,col=m.c||T.c;
 const dd={c:col},glass={c:'#9fd3f5'};
 bx(ctx,P,x0,y0,z+.04,x1,y1,z+.2,dd);
 if(T.s)bx(ctx,P,x0,y0,z+.1,x1,y1,z+.14,{c:T.s});
 if(T.van)postBox(ctx,P,vx,vy,z,vd,hl,hw);
 // Kabine (beim Feuerwehrauto und Bus vorne bzw. ganz)
 const fx=DIRV[vd][0],fy=DIRV[vd][1],cl=m.k==='bus'?.42:.2,cx=vx+fx*(m.k==='fw'?hl-.14:0),cy=vy+fy*(m.k==='fw'?hl-.14:0);
 const cxl=ax?cl:hw*.85,cyl=ax?hw*.85:cl;
 if(!T.van)bx(ctx,P,cx-cxl,cy-cyl,z+.2,cx+cxl,cy+cyl,z+.34,m.k==='bus'?{c:'#fff59d'}:glass);
 if(!T.van)bx(ctx,P,cx-cxl,cy-cyl,z+.34,cx+cxl,cy+cyl,z+.37,{c:T.top||col});
 if(T.lad){const lx=vx-fx*.12,ly=vy-fy*.12,ll=ax?.24:.05,lw=ax?.05:.24;bx(ctx,P,lx-ll,ly-lw,z+.2,lx+ll,ly+lw,z+.26,{c:'#cfd8dc'})}
 if(T.bl){const on=Math.floor(t/260)%2,bxp=cx,byp=cy,q=.045;bx(ctx,P,bxp-q,byp-q,z+.37,bxp+q,byp+q,z+.43,{c:on?'#2196f3':'#0d47a1'});
  const [gx,gy]=P(bxp,byp,z+.42),gr=(TW/2*s)*(.35+night*.35);if(on){ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(gx,gy,0,gx,gy,gr);g.addColorStop(0,'rgba(80,160,255,.75)');g.addColorStop(1,'rgba(80,160,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(gx,gy,gr,0,7);ctx.fill();ctx.restore()}}
 if(night>.05){const [hx,hy]=P(vx+fx*(hl+.05),vy+fy*(hl+.05),z+.12);ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=night;const hr=TW/2*s*.35,g=ctx.createRadialGradient(hx,hy,0,hx,hy,hr);g.addColorStop(0,'rgba(255,240,170,.9)');g.addColorStop(1,'rgba(255,240,170,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(hx,hy,hr,0,7);ctx.fill();ctx.restore()}
}
// Umschlag, der über dem Briefkasten hüpft, solange dort Post wartet
function mailSign(ctx,P,vx,vy,z,t,u){
 const live=!window.animOn||animOn(),q=live?(t/900)%1:.2,b=live?Math.abs(Math.sin(t/300))*.28*u:0,[x,y]=P(vx,vy,z),cy=y-.95*u-b,w=.5*u,k=.33*u;
 ctx.save();ctx.strokeStyle=`rgba(255,87,34,${(1-q).toFixed(2)})`;ctx.lineWidth=Math.max(1.5,u*.1);ctx.beginPath();ctx.arc(x,cy,u*(.6+q*.3),0,7);ctx.stroke();
 ctx.fillStyle='#fffdf6';ctx.strokeStyle='#00695c';ctx.lineWidth=Math.max(1,u*.06);ctx.lineJoin='round';ctx.beginPath();ctx.rect(x-w,cy-k,w*2,k*2);ctx.fill();ctx.stroke();
 ctx.beginPath();ctx.moveTo(x-w,cy-k);ctx.lineTo(x,cy+k*.25);ctx.lineTo(x+w,cy-k);ctx.stroke();ctx.fillStyle='#ff5722';ctx.beginPath();ctx.arc(x+w,cy-k,u*.17,0,7);ctx.fill();ctx.restore();
}
function walker(ctx,P,m,vx,vy,z,t,u){
 const [x,y]=P(vx,vy,z),sw=Math.sin(t/120+m.ph)*.08*u,k=u/30;
 ctx.fillStyle='#37474f';ctx.fillRect(x-3*k+sw,y-9*k,2.4*k,9*k);ctx.fillRect(x+.6*k-sw,y-9*k,2.4*k,9*k);
 ctx.fillStyle=m.c;ctx.fillRect(x-4*k,y-19*k,8*k,10.5*k);ctx.beginPath();ctx.arc(x,y-22.5*k,3.6*k,0,7);ctx.fillStyle=m.s;ctx.fill();
}
// Eigene Bausteinfigur läuft durch die Stadt: zwei Laufbilder, leichtes Wippen, schaut in Laufrichtung
function walkFig(ctx,P,m,vx,vy,z,t,u,o,redraw,s,night){
 const [x,y]=P(vx,vy,z),st=m.hold?0:1+(Math.floor(t/210+m.ph)%2),im=figPic(m.f,redraw,st);
 if(!im||!im.complete||!im.naturalWidth)return;
 const hh=BH*s*1.8,w=hh*.8,bob=st?Math.abs(Math.sin(t/210*Math.PI+m.ph*Math.PI))*hh*.035:0,flip=DIRV[o][0]-DIRV[o][1]<0;
 ctx.save();ctx.fillStyle='rgba(0,0,0,.18)';ctx.beginPath();ctx.ellipse(x,y,w*.22,w*.08,0,0,7);ctx.fill();
 ctx.translate(x,y-bob);if(flip)ctx.scale(-1,1);ctx.rotate((st===1?1:-1)*.035);if(night)night(im,w,hh);else ctx.drawImage(im,-w/2,-hh*.95,w,hh);ctx.restore();
}
// Räuber (Figuren in raeuber.js), m.w = welcher
function robber(ctx,P,m,vx,vy,z,t,u){const [x,y]=P(vx,vy,z);Raub.draw(ctx,m.w,x,y,u/30,t,m.caught)}
// Anlegesteg auf Pfählen, v = Richtung vom Kai weg
function jetty(ctx,P,x,y,v,q){
 const X=v%2?[.22,.78]:v?[.12,1]:[0,.88],Y=v%2?(v===1?[0,.88]:[.12,1]):[.22,.78],W={c:nightC('#7a5230',q)};
 for(const a of X)for(const b of Y){const u=x+Math.min(.92,Math.max(.03,a)),w=y+Math.min(.92,Math.max(.03,b));bx(ctx,P,u-.04,w-.04,0,u+.04,w+.04,.1,W)}
 bx(ctx,P,x+X[0],y+Y[0],.06,x+X[1],y+Y[1],.1,{c:nightC('#b9824a',q)});ctx.strokeStyle=W.c;ctx.lineWidth=Math.max(.6,Math.hypot(P(1,0,0)[0]-P(0,0,0)[0],P(1,0,0)[1]-P(0,0,0)[1])/45);
 for(let i=1;i<6;i++){const t=i/6,q=v%2?[P(x+X[0],y+Y[0]+t*(Y[1]-Y[0]),.1),P(x+X[1],y+Y[0]+t*(Y[1]-Y[0]),.1)]:[P(x+X[0]+t*(X[1]-X[0]),y+Y[0],.1),P(x+X[0]+t*(X[1]-X[0]),y+Y[1],.1)];ctx.beginPath();ctx.moveTo(...q[0]);ctx.lineTo(...q[1]);ctx.stroke()}
}
// Geländer an den Seiten der Brücke, unter denen Wasser ist. ax = Fahrbahn läuft in x-Richtung
function railing(ctx,P,x,y,ax,isSee){
 for(const e of [0,1]){const sx=ax?0:e*2-1,sy=ax?e*2-1:0;if(!isSee(x+sx,y+sy))continue;const E=t=>ax?[x+t,y+.03+e*.94]:[x+.03+e*.94,y+t],lw=Math.max(.8,Math.hypot(P(1,0,0)[0]-P(0,0,0)[0],P(1,0,0)[1]-P(0,0,0)[1])/18);
  const line=(a,b,c,w)=>{ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke()};
  for(const t of [.04,.35,.65,.96])line(P(...E(t),.1),P(...E(t),.27),'#c62828',lw*.8);line(P(...E(0),.27),P(...E(1),.27),'#e53935',lw)}
}
function flames(ctx,cx,cy,u,t,water,night){
 for(let i=0;i<4;i++){const a=(t/700+i*.37)%1,sx=cx+(i-1.5)*u*.12+Math.sin(t/300+i)*u*.05,sy=cy-u*(.5+a*1.3);ctx.globalAlpha=(1-a)*(water?.8:.55);ctx.beginPath();ctx.arc(sx,sy,u*(.12+a*.2),0,7);ctx.fillStyle=water?'#eceff1':'#78909c';ctx.fill()}
 ctx.globalAlpha=1;
 if(!water||t%1000<700)for(let i=0;i<3;i++){const ox=(i-1)*u*.3,h=u*(.9+.35*Math.sin(t/110+i*2))*(water?.6:1),w=u*.28;
  for(const [f,c] of [[1,'#ff5722'],[.62,'#ffca28']]){ctx.beginPath();ctx.moveTo(cx+ox-w*f,cy);ctx.quadraticCurveTo(cx+ox-w*f,cy-h*f*.6,cx+ox+Math.sin(t/90+i)*w*.4,cy-h*f);ctx.quadraticCurveTo(cx+ox+w*f,cy-h*f*.6,cx+ox+w*f,cy);ctx.closePath();ctx.fillStyle=c;ctx.fill()}}
 if(night>.05||!water){ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(cx,cy-u*.3,0,cx,cy-u*.3,u*1.2);g.addColorStop(0,`rgba(255,140,40,${.35+.4*night})`);g.addColorStop(1,'rgba(255,140,40,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(cx,cy-u*.3,u*1.2,0,7);ctx.fill();ctx.restore()}
 if(water)for(let i=0;i<10;i++){const a=((t/500)+i/10)%1;ctx.fillStyle='#64b5f6';ctx.beginPath();ctx.arc(cx-u*(1.1-a*1.1)+i%3*2,cy-u*(1.4-a*a*1.2)-i%2*3,u*.05,0,7);ctx.fill()}
}
// ---------- Bau zeichnen ----------
// Große Städte haben mehrere tausend Blöcke. Deshalb wird im Bauplatz (fx.live) nicht jedes Bild alles neu gezeichnet:
// Hubschrauber auf seinem Landeplatz: vx/vy = Mitte, z = Oberkante der Platte, vd = Blickrichtung, night dunkelt ab
const nightC=(c,q)=>{const n=parseInt(c.slice(1),16),m=(v,t)=>Math.round(v+(t-v)*.6*q);return '#'+((1<<24)|(m(n>>16,10)<<16)|(m((n>>8)&255,16)<<8)|m(n&255,52)).toString(16).slice(1)};
function heli(ctx,P,vx,vy,z,vd,night){
 const [fx,fy]=DIRV[vd],R='#e53935',W='#fafafa',G='#9fd3f5',K='#455a64',q=Math.round(night*10)/10;
 // [vorne/hinten von, bis, links/rechts von, bis, unten, oben, Farbe]
 const parts=[[-.2,.24,-.17,-.13,.02,.05,K],[-.2,.24,.13,.17,.02,.05,K],[-.18,.16,-.13,.13,.08,.2,R],[-.18,.16,-.13,.13,.2,.25,W],[-.18,.06,-.13,.13,.25,.4,R],
  [.06,.16,-.12,.12,.25,.38,G],[.16,.28,-.1,.1,.1,.28,G],[-.46,-.18,-.035,.035,.26,.33,R],[-.48,-.4,-.03,.03,.33,.5,W],[-.05,.01,-.03,.03,.4,.52,K]]
  .map(([a0,a1,b0,b1,z0,z1,c])=>{b0*=1.35;b1*=1.35;z0*=1.35;z1*=1.35;const X=[vx+fx*a0-fy*b0,vx+fx*a1-fy*b1],Y=[vy+fy*a0+fx*b0,vy+fy*a1+fx*b1];return [Math.min(...X),Math.min(...Y),z+z0,Math.max(...X),Math.max(...Y),z+z1,c]});
 // von hinten nach vorne: a liegt vor b, wenn es in x, y oder z ganz dahinter beginnt
 const e=1e-6,before=(a,b)=>a[3]<=b[0]+e||a[4]<=b[1]+e||a[5]<=b[2]+e;
 while(parts.length){let i=parts.findIndex(a=>parts.every(b=>a===b||before(a,b)||!before(b,a)));if(i<0)i=0;const [a]=parts.splice(i,1);bx(ctx,P,a[0],a[1],a[2],a[3],a[4],a[5],{c:nightC(a[6],q)})}
 const rx=vx-fx*.02,ry=vy-fy*.02,rz=z+.72,poly=(pts,c)=>{ctx.beginPath();pts.forEach((a,i)=>{const p=P(...a);i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1])});ctx.closePath();ctx.fillStyle=c;ctx.fill()};
 for(let i=0;i<4;i++){const w=.5+i*Math.PI/2,c=Math.cos(w),n=Math.sin(w),l=.49,b=.035;poly([[rx-n*b,ry+c*b,rz],[rx+c*l-n*b,ry+n*l+c*b,rz],[rx+c*l+n*b,ry+n*l-c*b,rz],[rx+n*b,ry-c*b,rz]],nightC('#37474f',q))}
}
// Der feste Teil (Boden, Gebäude, Straßen) liegt fertig in einer Zwischenebene. Neu gezeichnet werden nur Autos, Leute,
// Feuer und die Stellen, an denen sich etwas ändert. Beim Drehen und Zoomen lassen langsame Geräte feine Muster weg.
// LOD: 0 alles, 1 ohne feine Muster (sehr klein dargestellt oder in Bewegung), 2 nur Farbflächen (klein und in Bewegung)
let LOD=0;
// Baustelle: blasse Wände mit Gerüst, unten rot-weiße Absperrung
function scaffold(ctx,out,z,s){
 for(const t of out){const q=t.poly;ctx.beginPath();q.forEach((a,i)=>i?ctx.lineTo(a[0],a[1]):ctx.moveTo(a[0],a[1]));ctx.closePath();ctx.fillStyle='rgba(176,168,152,.5)';ctx.fill();
  if(t.n[2]||q.length!==4)continue;
  const [A,Bp,,E]=q,PP=(u,v)=>[A[0]+u*(Bp[0]-A[0])+v*(E[0]-A[0]),A[1]+u*(Bp[1]-A[1])+v*(E[1]-A[1])];
  const line=(w,c,...p)=>{ctx.beginPath();p.forEach(([u,v],i)=>{const a=PP(u,v);i?ctx.lineTo(a[0],a[1]):ctx.moveTo(a[0],a[1])});ctx.strokeStyle=c;ctx.lineWidth=Math.max(.7,w*s);ctx.stroke()};
  line(1.6,'#6d5130',[0,1],[1,0]);line(2.6,'#8d6e43',[.04,0],[.04,1]);line(2.6,'#8d6e43',[.96,0],[.96,1]);line(4,'#d9a441',[0,.08],[1,.08]);
  if(!z)for(let i=0;i<4;i++){ctx.beginPath();[[i/4,.62],[(i+1)/4,.62],[(i+1)/4,.88],[i/4,.88]].forEach(([u,v],j)=>{const a=PP(u,v);j?ctx.lineTo(a[0],a[1]):ctx.moveTo(a[0],a[1])});ctx.closePath();ctx.fillStyle=i%2?'#fff':'#e53935';ctx.fill()}
 }
}
// Warnschild oben auf der Baustelle
function siteSign(ctx,x,y,u){
 ctx.save();ctx.translate(x,y);ctx.lineJoin='round';ctx.strokeStyle='#6d5130';ctx.lineWidth=u*.1;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-u*.5);ctx.stroke();
 ctx.beginPath();ctx.moveTo(0,-u*1.5);ctx.lineTo(u*.62,-u*.45);ctx.lineTo(-u*.62,-u*.45);ctx.closePath();ctx.fillStyle='#ffd54f';ctx.fill();ctx.strokeStyle='#d32f2f';ctx.lineWidth=u*.13;ctx.stroke();
 ctx.fillStyle='#1b1b1b';ctx.fillRect(-u*.06,-u*1.12,u*.12,u*.34);ctx.fillRect(-u*.06,-u*.7,u*.12,u*.12);ctx.restore();
}
// Abgedunkelte Bilder für die Nacht (Deko, Figuren) merken: der Helligkeitsfilter ist auf vielen Geräten sehr langsam.
// fn zeichnet mit dem Fußpunkt bei (0,0); l/t/w/hh = Platz links, oben, Breite, Höhe um diesen Punkt.
const DARK=new Map();
function dark(ctx,key,x,y,l,t,w,hh,dpr,q,fn,f=1){
 key+='|'+q+'|'+dpr;let c=DARK.get(key);
 if(!c){if(DARK.size>250)DARK.clear();const a=document.createElement('canvas');c=document.createElement('canvas');a.width=c.width=Math.max(1,Math.ceil(w*dpr));a.height=c.height=Math.max(1,Math.ceil(hh*dpr));
  const ax=a.getContext('2d');ax.setTransform(dpr,0,0,dpr,l*dpr,t*dpr);fn(ax);const cx=c.getContext('2d');if(q)cx.filter=`brightness(${(1-.6*q).toFixed(2)})`;cx.drawImage(a,0,0);DARK.set(key,c)}
 ctx.drawImage(c,x-l*f,y-t*f,c.width/dpr*f,c.height/dpr*f);
}
// Lichtschein als fertiges Bild, ein Farbverlauf je Lampe und Bild ist teuer
let SCHEIN=null;
const schein=()=>{if(SCHEIN)return SCHEIN;const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,220,120,1)');g.addColorStop(1,'rgba(255,220,120,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return SCHEIN=c};
// Rechtecke [x0,y0,x1,y1], die sich berühren, zusammenfassen
function merge(L){
 const o=[];for(let q of L){for(let i=0;i<o.length;i++)if(cross(o[i],q)){const b=o.splice(i,1)[0];q=[Math.min(b[0],q[0]),Math.min(b[1],q[1]),Math.max(b[2],q[2]),Math.max(b[3],q[3])];i=-1}o.push(q)}
 return o;
}
// Bodenplatten, die in der groben Zeichnung aus dem fertigen Bodenbild kommen (siehe boden in draw)
const platt=a=>{const d=a[3];return !!d&&!a[2]&&!a[6]&&d.k==='c'&&d.hh<=.15&&!d.ml&&!d.hb&&!d.br&&!d.a&&d.p!=='steg'&&d.p!=='heli'};
// Einfache Würfel zeichnet die grobe Zeichnung ohne den Umweg über face()
const EIGEN=new Set(['haus','kino','zoo','heli','see','steg','road','rail','xing']);
// So viele Fassungen eines Musters bekommt der Grafikchip (sonst eine)
const VARI={cobble:4,grass:4,dots:4,leaf:4,plaster:4,straw:4,glow:4,star:4,zoo:4,planks:2,shop:4,flowerwin:4,bed:6,stained:6,books:6};
const wuerfel=d=>!!d&&d.k==='c'&&!d.hb&&!d.a&&!d.auto&&!EIGEN.has(d.p);

const NOP=(()=>{const o={},f=()=>{};for(const k of ['beginPath','moveTo','lineTo','closePath','fill','stroke','save','restore','transform','fillText'])o[k]=f;return o})();
const cross=(a,b)=>a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1];
// Auf einem flachen Dach (halbe Höhe) liegt der Hubschrauberplatz direkt auf, statt darüber zu schweben
const sink=(B,x,y,z)=>{const v=B.b[x+','+y+','+(z-1)],d=v&&DEF[parseB(v)[0]];return d&&d.hh?d.hh-1:0};
// Inhalt eines Baus in Blickrichtung r: V = Belegung, items = [x,y,z,Bauteil,Figur,Richtung,Anheben,Bewegliches,mx,my,Feld]
function scan(B,r){
 const V=new Map(),items=[];
 for(const k in B.b){const [x,y,z]=k.split(',').map(Number),[vx,vy]=rot(x,y,r),[id,o]=parseB(B.b[k]),d=DEF[id];if(!d)continue;V.set(vx+','+vy+','+z,d.hb?Object.assign({},d,{o:(o+r)%4}):d);items.push([vx,vy,z,d,null,(o+r)%4,d.p==='heli'||d.low?sink(B,x,y,z):0,null,0,0,k])}
 for(const k in B.f||{}){const [x,y,z]=k.split(',').map(Number),[vx,vy]=rot(x,y,r);items.push([vx,vy,z,null,B.f[k],0,0,null,0,0,k])}
 // Müll liegt auf der Straße: flach (hh), aber nach der Straße gezeichnet (z knapp über 0)
 for(const m of Muell.list(B)){const [vx,vy]=rot(m.x,m.y,r),[mx,my]=rotc(m.x+m.u,m.y+m.v,r);items.push([vx,vy,.01,{id:'muell',k:'x',hh:.1,ml:m},null,0,0,null,mx,my,m.x+','+m.y+',0,'+m.i])}
 return {V,items};
}
// fx: {night 0..1, mov [Fahrzeuge/Leute], drop {k,t0}, t Zeit in ms, fire {k,water}, live Zwischenebene benutzen}
// Gibt {pick(x,y)} zurück: was liegt unter diesem Punkt?
const MAXPX=2.5e6;   // mehr Bildpunkte zeichnen langsame Tablets in der großen Ansicht nicht flüssig
function draw(cv,B,cam,redraw,fx){
 fx=fx||{};cv._neu=0;N=B.n||12;CLK=fx.t||0;const n=N,night=fx.night||0,dim=night>.01?`rgba(10,16,52,${(.6*night).toFixed(3)})`:null;
 const W=cv.clientWidth||cv.width,Hh=cv.clientHeight||cv.height,dpr=Math.min(window.devicePixelRatio||1,Math.max(1,Math.sqrt(MAXPX/(W*Hh))));
 if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(Hh*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(Hh*dpr);if(cv._c)cv._c.ganz=1}
 const top=!!cam.top,th=top?TW:TH,bh=top?0:BH,s=cam.s,r=cam.r,ox=W/2+cam.ox,oy=Hh/2+cam.oy-n*th*s/2;TOP=top;
 // Stufenlos drehen: cam.r = Viertel (0..3), cam.a = Restwinkel (−45° bis +45°) um die Mitte des Bauplatzes.
 // Bis 45° bleiben dieselben Seitenflächen sichtbar, deshalb stimmt die Zeichnung in jedem Winkel.
 const ga=cam.a||0,gc=Math.cos(ga),gs=Math.sin(ga),gm=n/2;SHA=ga;
 const P=ga?(x,y,z)=>{const dx=x-gm,dy=y-gm,X=gm+dx*gc-dy*gs,Y=gm+dx*gs+dy*gc;return [ox+(X-Y)*TW/2*s,oy+(X+Y)*th/2*s-z*bh*s]}:(x,y,z)=>[ox+(x-y)*TW/2*s,oy+(x+y)*th/2*s-z*bh*s];
 // Bäume, Leute und Tiere stehen auch im Plan aufrecht, aber kleiner und ganz in ihrem Feld: Fußpunkt weiter unten, Größe fs
 const fs=top?s*.68:s,PF=top?(x,y,z)=>{const q=P(x,y,z);return [q[0],q[1]+TILE*.42*s]}:P,PT=top?(x,y,z)=>{const q=P(x,y,z);return [q[0],q[1]+(TILE*.2-z*BH*.6)*s]}:P
 const depth=(x,y)=>{const dx=x+.5-gm,dy=y+.5-gm;return Math.round((dx*(gc+gs)+dy*(gc-gs))*1000)};
 const byDepth=(a,b)=>a[11]-b[11]||a[2]-b[2];
 const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]];
 const path=(ctx,q)=>{q.forEach((a,i)=>i?ctx.lineTo(a[0],a[1]):ctx.moveTo(a[0],a[1]));ctx.closePath()};
 // Platz, den ein Feldinhalt im Bild höchstens braucht (großzügig)
 const insel=Insel.ist(B),mond=Mond.ist(B)&&!insel,box=([x,y,z,d,,,lf])=>{const [cx,cy]=P(x+.5,y+.5,z+lf);if(d&&d.mr){const m=(d.mr*(top?1.1:1.5)*TILE+(night>.05?30:6))*s+2;return [cx-m,cy-(top?m:(d.mh+.3)*BH*s+d.mr*24*s+(night>.05?20*s:0)),cx+m,cy+(top?m:d.mr*28*s+6*s)]}if(top){const m=(d&&d.id==='kran'?1.3:d&&d.k!=='x'?.56:.75)*TILE*s+2;return [cx-m,cy-m,cx+m,cy+m]}if(d&&d.id==='kran')return [cx-62*s-2,cy-122*s-2,cx+66*s+2,cy+18*s+2];if(d&&d.hb)return [cx-36*s-2,cy-58*s-2,cx+36*s+2,cy+42*s+2];const g=night>.05&&d&&LAMP[d.id];return g?[cx-48*s-2,cy-88*s-2,cx+48*s+2,cy+18*s+2]:[cx-36*s-2,cy-68*s-2,cx+36*s+2,cy+18*s+2]};
 const mbox=a=>{if(!a[7])return box(a);const m=a[7],fi=m.k==='feuer',[cx,cy]=fi?P(a[0]+.5,a[1]+.5,a[2]):P(a[8],a[9],m.z);
  if(top&&['fig','geh','rb','mail','tier'].includes(m.k))return [cx-50*s-2,cy-50*s-2,cx+50*s+2,cy+34*s+2];
  if(m.k==='meer')return [cx-52*s-2,cy-62*s-2,cx+52*s+2,cy+16*s+2];
  if(m.k==='schiff')return [cx-66*s-2,cy-66*s-2,cx+66*s+2,cy+36*s+2];
  if(m.k==='klapp'||m.k==='boje')return [cx-42*s-2,cy-46*s-2,cx+42*s+2,cy+24*s+2];
  if(m.k==='tier')return [cx-46*s-2,cy-76*s-2,cx+46*s+2,cy+26*s+2];
  if(m.k==='tor')return [cx-44*s-2,cy-52*s-2,cx+44*s+2,cy+28*s+2];
  if(m.k==='haft')return [cx-36*s-2,cy-40*s-2,cx+36*s+2,cy+20*s+2];
  if(m.k==='zug')return [cx-46*s-2,cy-34*s-2,cx+46*s+2,cy+28*s+2];
  if(m.k==='flug'){const g=(m.z-m.g)*BH*s;return [cx-66*s-2,cy-64*s-2,cx+66*s+2,cy+44*s+2+(g<3*BH*s?g:0)]}
  return fi?[cx-50*s-2,cy-112*s-2,cx+50*s+2,cy+20*s+2]:CARS[m.k]?[cx-36*s-2,cy-40*s-2,cx+36*s+2,cy+20*s+2]:[cx-28*s-2,cy-68*s-2,cx+28*s+2,cy+8*s+2]};
 const screen=[0,0,W,Hh];

 // Himmel in der Nacht, Boden und Rand
 function himmel(ctx){
  ctx.clearRect(0,0,W,Hh);
  if(insel){if(B.city)Insel.himmel(ctx,W,Hh);return}
  if(mond){if(B.city)Mond.himmel(ctx,W,Hh,!top);return}
  if(night>.01){ctx.fillStyle=`rgba(8,12,40,${(.85*night).toFixed(3)})`;ctx.fillRect(0,0,W,Hh);ctx.fillStyle=`rgba(255,255,255,${(.8*night).toFixed(3)})`;for(let i=0;i<40;i++)ctx.fillRect(rnd(i)*W,rnd(i+99)*Hh*.6,1.4,1.4)}
 }
 // Insel: Meer, Strand und Wiese haben eine eigene Form statt der eckigen Platte
 const kuesteBild=ctx=>Insel.boden(ctx,P,n,(x,y)=>rotc(x,y,r),Math.max(.5,TILE*s/50));
 const GF=insel?['#f2dfaa','#ecd59b','rgba(90,70,20,.2)','#d9bd7c']:mond?[Mond.GRUND.a,Mond.GRUND.b,Mond.GRUND.l,Mond.GRUND.s]:['#86d167','#7cc95e','rgba(0,0,0,.42)','#8b5a2b'];
 function ground(ctx){
  himmel(ctx);
  if(insel&&B.city){kuesteBild(ctx);if(dim){ctx.fillStyle=dim;ctx.fillRect(0,0,W,Hh)}return}
  ctx.beginPath();path(ctx,[P(0,0,0),P(n,0,0),P(n,n,0),P(0,n,0)]);ctx.fillStyle=GF[0];ctx.fill();
  ctx.beginPath();for(let x=0;x<n;x++)for(let y=(x+1)%2;y<n;y+=2){const [cx,cy]=P(x+.5,y+.5,0),m=TW*s;if(cx>-m&&cx<W+m&&cy>-m&&cy<Hh+m)path(ctx,[P(x,y,0),P(x+1,y,0),P(x+1,y+1,0),P(x,y+1,0)])}
  ctx.fillStyle=GF[1];ctx.fill();if(mond&&B.city)Mond.kraterBild(ctx,P,n,(x,y)=>rotc(x,y,r));
  ctx.beginPath();for(let i=0;i<=n;i++)for(const [a,b] of [[P(i,0,0),P(i,n,0)],[P(0,i,0),P(n,i,0)]]){ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1])}
  ctx.strokeStyle=GF[2];ctx.lineWidth=Math.max(.6,Math.hypot(...sub(P(1,0,0),P(0,0,0)))/40);ctx.stroke();
  if(top){if(dim){ctx.fillStyle=dim;ctx.beginPath();path(ctx,[P(0,0,0),P(n,0,0),P(n,n,0),P(0,n,0)]);ctx.fill()}ctx.beginPath();path(ctx,[P(0,0,0),P(n,0,0),P(n,n,0),P(0,n,0)]);ctx.strokeStyle=GF[3];ctx.lineWidth=Math.max(2,5*s);ctx.stroke();return}
  const slab={c:GF[3],p:'dots'},dz=.4;
  for(let i=0;i<n;i++){let o=P(i,n,0);face(ctx,o,sub(P(i+1,n,0),o),[0,dz*BH*s],slab,1,i);o=P(n,n-i,0);face(ctx,o,sub(P(n,n-1-i,0),o),[0,dz*BH*s],slab,2,i+5)}
  if(dim){ctx.fillStyle=dim;ctx.beginPath();path(ctx,[P(0,0,0),P(n,0,0),P(n,0,-dz),P(n,n,-dz),P(0,n,-dz),P(0,n,0)]);ctx.fill()}
 }

 let V=null;
 const at=(x,y,z)=>V.get(x+','+y+','+z);
 const cov=(d,x,y,z)=>{const e=at(x,y,z);return solid(e)||(e&&d.a&&e.id===d.id)};
 const isRoad=(x,y,z,w)=>{const e=at(x,y,z);return !!e&&(e.p==='road'||e.p==='xing')&&port(e,e.o,w)===0};   // w = Richtung zurück
 const railAt=(x,y)=>{const u=at(x,y,1),e=u&&u.hb&&u.p==='rail'?u:at(x,y,0);return e&&(e.p==='rail'||e.p==='xing')?e:null};
 const isRail=(x,y)=>!!railAt(x,y);isRail.cut=(x,y,a,b)=>{const w=DIRV.findIndex(([u,v])=>u===a-x&&v===b-y),e=railAt(x,y),f=railAt(a,b);return !e||!f||port(e,e.o,w)===null||port(e,e.o,w)!==port(f,f.o,(w+2)%4)};
 const roadOf=(d,x,y,z)=>{const ex0=!isRoad(x-1,y,z,0),ex1=!isRoad(x+1,y,z,2),ey0=!isRoad(x,y-1,z,1),ey1=!isRoad(x,y+1,z,3),e=Object.assign({},d,{rx:!(ex0&&ex1),ry:!(ey0&&ey1),ex0,ex1,ey0,ey1});if(!e.rx&&!e.ry)e.rx=true;return e};
 // Wasser unter Brücken und Stegen gehört zum selben See; am Stadtrand geht das Wasser ohne Ufer weiter
 const isSee=(x,y)=>{if(x<0||y<0||x>=n||y>=n)return true;const e=at(x,y,0);return !!e&&(e.p==='see'||e.p==='steg'||!!e.br)};
 const seeOf=(x,y)=>Object.assign({},DEF.see,{nq:night>.01?night:0,uf:[[1,0],[0,1],[-1,0],[0,-1]].map(([a,b])=>!isSee(x+a,y+b))});
 const sea=fx.live&&SIM.get(B.id)&&SIM.get(B.id).sea,openS=sea&&sea.open||'',opened=new Set(openS?openS.split(' ').map(k=>k+',0'):[]);
 const dmg=B.dmg||{},site=geruest(B);
 const inval=()=>{if(cv._c)cv._c.ck=null;if(redraw)redraw()};
 const scheine=(ctx,L,wie='lighter')=>{if(!L.length)return;ctx.save();ctx.globalCompositeOperation=wie;for(const [gx,gy,gr,ga=.75] of L){ctx.globalAlpha=ga*night;ctx.drawImage(schein(),gx-gr,gy-gr,gr*2,gr*2)}ctx.restore()};
 // Grobe Zeichnung einfacher Würfel: höchstens drei Farbflächen, Fenster und Rand. Die Farben gelten für das ganze Bild,
 // die Nacht ist schon eingerechnet. Welche Seiten zu sehen sind, steht danach in a[13] (gilt bis zur nächsten Änderung).
 function flott(ctx){
  const O=P(0,0,0),ex=sub(P(1,0,0),O),ey=sub(P(0,1,0),O),k1=sideK(1,-.16,-.32),k2=sideK(2,-.16,-.32),lw=Math.max(.6,Math.hypot(ex[0],ex[1])/40),FC=new Map(),nv=.6*night;
  const mix=(c,al,r,g,b)=>{const q=c.match(/\d+/g);return `rgb(${Math.round(q[0]*(1-al)+r*al)},${Math.round(q[1]*(1-al)+g*al)},${Math.round(q[2]*(1-al)+b*al)})`},nf=c=>dim?mix(c,nv,10,16,52):c;
  const farben=d=>{const w=k=>{const c=nf(sh('#8fcdf2',k));return [c,night>.01?mix(c,night*.92,255,216,102):c]};return [nf(sh(d.t||d.c,0)),nf(sh(d.c,k1)),nf(sh(d.c,k2)),w(k1),w(k2)]};
  const q=(x,y,ax,ay,bx,by)=>{ctx.moveTo(x,y);ctx.lineTo(x+ax,y+ay);ctx.lineTo(x+ax+bx,y+ay+by);ctx.lineTo(x+bx,y+by);ctx.closePath()};
  const f=(x,y,ax,ay,bx,by,c)=>{ctx.beginPath();q(x,y,ax,ay,bx,by);ctx.fillStyle=c;ctx.fill()};
  return a=>{
   const [x,y,z,d]=a,hh=d.hh||1,z0=z+a[6];let m=a[13];
   if(m===undefined){const c=(dx,dy,dz)=>!a[6]&&cov(d,x+dx,y+dy,z+dz);m=a[13]=(hh===1&&c(0,0,1)?0:1)|(hh===1&&c(0,1,0)?0:2)|(hh===1&&c(1,0,0)?0:4)}
   if(top)m&=1;if(!m)return;
   let F=FC.get(d);if(!F)FC.set(d,F=farben(d));
   const p=P(x,y,z0+hh),px=p[0],py=p[1],h=hh*bh*s,L=LOD<2&&LIT[d.p],lx=px+ey[0],ly=py+ey[1],rx=lx+ex[0],ry=ly+ex[1];
   if(m&1)f(px,py,ex[0],ex[1],ey[0],ey[1],F[0]);
   if(m&2)f(lx,ly,ex[0],ex[1],0,h,F[1]);
   if(m&4)f(rx,ry,-ey[0],-ey[1],0,h,F[2]);
   if(L)for(const w of [1,2]){if(!(m&2*w))continue;const X=w>1?rx:lx,Y=w>1?ry:ly,e=w>1?[-ey[0],-ey[1]]:ex;
    for(let i=0;i<L.length;i++){const [u0,v0,u1,v1]=L[i],an=!(d.p==='office'&&rnd(x*7+y*13+z*5+i+(w>1?3:0))<.3);f(X+u0*e[0],Y+u0*e[1]+v0*h,(u1-u0)*e[0],(u1-u0)*e[1],0,(v1-v0)*h,F[2+w][an?1:0])}}
   if(LOD<2){ctx.beginPath();if(m&1)q(px,py,ex[0],ex[1],ey[0],ey[1]);if(m&2)q(lx,ly,ex[0],ex[1],0,h);if(m&4)q(rx,ry,-ey[0],-ey[1],0,h);ctx.strokeStyle='rgba(0,0,0,.28)';ctx.lineWidth=lw;ctx.stroke()}
  };
 }
 // Bauteil mit Umgebung: Straße kennt ihre Ränder, Wasser seine Ufer, Gleise ihre Anschlüsse
 const teil=(d0,x,y,z,o,wk)=>d0.p==='see'||d0.p==='steg'||opened.has(wk)?seeOf(x,y):d0.hb?d0:d0.p==='road'?roadOf(d0,x,y,z):d0.p==='rail'||d0.p==='xing'?Object.assign({},d0,{rl:Bahn.links(isRail,x,y)}):d0.p==='heli'||d0.p==='piste'?Object.assign({},d0,{q:o%2}):d0;
 // Blöcke, Figuren, Fahrzeuge und Leute (nach Tiefe sortiert) zeichnen
 // gl = Sammelstelle für Lichtscheine, wenn sie erst später gezeichnet werden sollen
 function paint(ctx,list,gl){
  const nq=Math.round(night*10)/10,sprF=nq>0&&'filter' in ctx,glows=gl||[],flink=LOD&&!gl?flott(ctx):null;
  for(const a of list){
   const [x,y,z,d0,fg,o,lf,m,mx,my,wk]=a;
   if(m){
    if(m.k==='meer'){Insel.meer(ctx,P,m,mx,my,s,night);continue}
    if(m.k==='zug'){Bahn.car(ctx,P,m,mx,my,m.ang+r*Q4,night,s);continue}
    if(m.k==='schiff'||m.k==='klapp'||m.k==='boje'){Schiff[m.k==='schiff'?'ship':m.k==='klapp'?'flap':'buoy'](ctx,P,m,mx,my,m.ang+r*Q4,night,s);continue}
    if(m.k==='tor'){Bahn.portal(ctx,P,m,mx,my,m.ang+r*Q4,night,s);continue}
    if(m.k==='haft'){if(!top)Haus.haftBild(ctx,P,m,mx,my,o,CLK,sideK(o?1:2,-.16,-.32),night,sh);continue}
    if(m.k==='flug'){Bahn.plane(ctx,P,m,mx,my,m.ang+r*Q4,night,s);continue}
    if(m.k==='tier'){Zoo.draw(ctx,PT,m,mx,my,m.ang+r*Q4,night,TW/2*s);continue}
    if(m.k==='feuer'){const [fxp,fyp]=P(x+.5,y+.5,m.z);flames(ctx,fxp,fyp,TW/2*s,CLK,m.water,night)}
    else if(m.k==='fig')walkFig(ctx,PF,m,mx,my,m.z,CLK,TW/2*fs,o,redraw,fs,sprF?(im,w,hh)=>dark(ctx,'w'+im.src+'|'+w.toFixed(1),0,0,w/2,hh*.95,w,hh,dpr,nq,x=>x.drawImage(im,-w/2,-hh*.95,w,hh)):null);else if(m.k==='mail')mailSign(ctx,PF,mx,my,m.z,CLK,TW/2*fs);else if(m.k==='rb')robber(ctx,PF,m,mx,my,m.z,CLK,TW/2*fs);else if(m.k==='geh'&&mond)Mond.astro(ctx,PF,m,mx,my,m.z,CLK,TW/2*fs,night);else if(m.k==='geh')walker(ctx,PF,m,mx,my,m.z,CLK,TW/2*fs);else vehicle(ctx,P,m,mx,my,m.z,o,night,CLK,s);
    continue}
   if(flink&&wuerfel(d0)&&!(dmg[wk]||site.cells.has(wk)||site.top.has(wk))){flink(a);continue}
   if(d0&&d0.ml){Muell.piece(ctx,d0.ml.k,...P(mx,my,.1),TW/2*s,night);continue}
   if(d0&&d0.mr)Mond.koerper(ctx,P,x+.5,y+.5,z+lf,d0.id,night,s,top);
   else if(d0&&d0.k!=='x'){
    const d=teil(d0,x,y,z,o,wk);
    const out=part(ctx,P,x,y,z+lf,d,o,x*31+y*17+z*7,(dx,dy,dz)=>!lf&&cov(d,x+dx,y+dy,z+dz));
    if(d0.p==='steg')jetty(ctx,P,x,y,o,night);else if(d0.br&&d.br)railing(ctx,P,x,y,d.p==='road'?!d.ry||d.rx:d.rl[0]||d.rl[2],isSee);
    if(dim&&d.p!=='see'){ctx.fillStyle=dim;for(const t of out){ctx.beginPath();path(ctx,t.poly);ctx.fill()}
     const L=LIT[d.p];if(L)for(const t of out){if(t.n[2]||t.poly.length!==4)continue;const [A,Bp,,E]=t.poly,PP=(u,v)=>[A[0]+u*(Bp[0]-A[0])+v*(E[0]-A[0]),A[1]+u*(Bp[1]-A[1])+v*(E[1]-A[1])];
      L.forEach(([u0,v0,u1,v1],i)=>{if(dmg[wk]||d.p==='office'&&rnd(x*7+y*13+z*5+i+t.n[0]*3)<.3)return;ctx.globalAlpha=night*.92;ctx.beginPath();path(ctx,[PP(u0,v0),PP(u1,v0),PP(u1,v1),PP(u0,v1)]);ctx.fillStyle='#ffd866';ctx.fill();ctx.globalAlpha=1})}}
    if(wk&&dmg[wk])for(const t of out){const q=t.poly;ctx.beginPath();path(ctx,q);ctx.fillStyle='rgba(45,35,30,.5)';ctx.fill();
     if(q.length===4){const [A,Bp,,E]=q,PP=(u,v)=>[A[0]+u*(Bp[0]-A[0])+v*(E[0]-A[0]),A[1]+u*(Bp[1]-A[1])+v*(E[1]-A[1])];ctx.beginPath();[[.2,.1],[.45,.35],[.35,.55],[.6,.8],[.55,.95]].forEach(([u,v],i)=>{const a=PP(u,v);i?ctx.lineTo(a[0],a[1]):ctx.moveTo(a[0],a[1])});ctx.strokeStyle='#1b1b1b';ctx.lineWidth=Math.max(1,s*1.5);ctx.stroke()}}
    if(site.cells.has(wk))scaffold(ctx,out,z,s);
    if(d.p==='kino'&&d.dir&&night>.05&&!dmg[wk]&&!site.cells.has(wk)){const g=Kino.night(ctx,out,Object.assign({},d,{q:o}),night,Math.max(.6,s*.9),sh);if(g)glows.push([g[0],g[1],26*s,.25])}
    if(d.p==='heli')heli(ctx,P,x+.5,y+.5,z+lf+d.hh,o,night);
    if(d.p==='haus'&&night>.05&&!dmg[wk]&&!site.cells.has(wk))Haus.night(ctx,out,d,o,night,sh,x*31+y*17+z*7);
    if(d.auto)vehicle(ctx,P,{k:'auto',c:nightC(Haus.AUTO[wk?wk.split(',').reduce((a,b)=>a*5+ +b,0)%Haus.AUTO.length:0],Math.round(night*10)/10)},x+.5,y+.5,z+lf+d.hh,o,0,0,s);
   }else{
    const [cx,cy]=PF(x+.5,y+.5,z+lf),u=TW/2*fs;
    if(d0){const e=u*.9;if(LOD&&d0.id!=='ampel'){const g=Math.pow(1.25,Math.ceil(Math.log(e)/Math.log(1.25)-.01));dark(ctx,'k'+d0.id+g.toFixed(2),cx,cy,...(d0.id==='kran'?[g*2,g*4,g*4,g*4.3]:[g,g*2,g*2,g*2.3]),dpr,sprF?nq:0,x=>sprite(x,d0.id,0,0,g),e/g)}else if(sprF)dark(ctx,d0.id+e.toFixed(2)+(d0.id==='ampel'?Math.floor(CLK/2500)%4:''),cx,cy,...(d0.id==='kran'?[e*2,e*4,e*4,e*4.3]:[e,e*2,e*2,e*2.3]),dpr,nq,x=>sprite(x,d0.id,0,0,e));else sprite(ctx,d0.id,cx,cy,e);const lp=LAMP[d0.id];if(lp&&night>.05)glows.push([cx+lp[0]*u*.9,cy+lp[1]*u*.9,lp[2]*u*1.6])}
    else{const im=figPic(fg,inval),hh=BH*fs*2,w=hh*.8;if(im&&im.complete&&im.naturalWidth){if(sprF)dark(ctx,'f'+im.src+'|'+w.toFixed(1),cx,cy,w/2,hh*.95,w,hh,dpr,nq,x=>x.drawImage(im,-w/2,-hh*.95,w,hh));else ctx.drawImage(im,cx-w/2,cy-hh*.95,w,hh)}}
   }
   if(site.top.has(wk)&&d0){const [cx,cy]=PF(x+.5,y+.5,z+lf+(d0.hh||(d0.k==='x'?0:1)));siteSign(ctx,cx,cy,TW/2*fs)}
  }
  if(!gl)scheine(ctx,glows);
 }
 // Ein Flugzeug am Boden ist breiter als ein Feld: Häuser daneben liegen ganz dahinter oder ganz davor
 const planeDepth=(m,vx,vy,x,y)=>{let K=depth(x,y);if(m.z>1.5)return K;const wx=Math.floor(m.x),wy=Math.floor(m.y);
  for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++){const v=B.b[(wx+dx)+','+(wy+dy)+',0'],d=v&&DEF[parseB(v)[0]];if(!d||d.hh<=.15)continue;
   const a=dx*m.side[0]+dy*m.side[1];if(!a)continue;const [sx,sy]=[m.side[0]*a,m.side[1]*a],[qx,qy]=r===1?[-sy,sx]:r===2?[-sx,-sy]:r===3?[sy,-sx]:[sx,sy],D=depth(...rot(wx+dx,wy+dy,r));
   K=qx*(gc+gs)+qy*(gc-gs)<0?Math.max(K,D+1):Math.min(K,D-1)}
  return K};
 // Bewegliches: Autos und Leute, fallender Block, Feuer
 const dropK=fx.drop&&fx.drop.k,dropL=fx.drop?Math.max(0,1-(CLK-fx.drop.t0)/320):0,lift=dropL?2.2*dropL*dropL:0;
 const dyn=[];
 for(const m of fx.mov||[]){const [vx,vy]=rotc(m.x,m.y,r),x=Math.floor(vx),y=Math.floor(vy);
  if(m.k==='zug'||m.k==='tor'||m.k==='schiff'||m.k==='klapp'||m.k==='boje'){const [cx,cy]=rotc(m.cx,m.cy,r),w=m.ang+r*Q4,a=(m.a0+m.a1)/2,px=cx+Math.cos(w)*a,py=cy+Math.sin(w)*a;dyn.push([x,y,m.z+.5+1e-5*depth(px,py)/1000,null,null,0,0,m,cx,cy,null,depth(x,y)]);continue}
  if(m.k==='tier'){dyn.push([x,y,m.z+.5+1e-5*depth(vx,vy)/1000,null,null,0,0,m,vx,vy,null,depth(x,y)]);continue}
  if(m.k==='flug'){dyn.push([x,y,m.z+.5,null,null,0,0,m,vx,vy,null,top?1e6:planeDepth(m,vx,vy,x,y)]);continue}dyn.push([x,y,m.z+.5,null,null,(m.d+r)%4,0,m,vx,vy,null,depth(x,y)])}
 const fire=fx.fire&&B.b[fx.fire.k];
 if(fire){const [x,y,z]=fx.fire.k.split(',').map(Number),[vx,vy]=rot(x,y,r);dyn.push([vx,vy,z+.01,null,null,0,0,{k:'feuer',z:z+(DEF[parseB(fire)[0]].hh||1),water:fx.fire.water},0,0,null,depth(vx,vy)])}
 const main=cv.getContext('2d');main.setTransform(dpr,0,0,dpr,0,0);
 // Flache Platten am Boden (Straße, Gleis, Weg) zuerst: sie verdecken nichts, was darauf steht oder fährt
 const visible=items=>{const v=items.filter(a=>cross(a[12]=box(a),screen));for(const a of v)a[11]=depth(a[0],a[1])-(!a[2]&&a[3]&&a[3].hh<=.15?1e7:0);return v.sort(byDepth)};

 // Im Plan zeigt ein Schild, welches Gebäude unter dem Dach ist
 function badges(ctx){
  const C=cv._c;if(C.bgB!==B||C.bgT!==B.t){C.bgB=B;C.bgT=B.t;const G={};
   for(const k in B.grp||{}){const m=B.gp[B.grp[k]];if(!m||!m.e&&!GEBD[m.t]||OFFEN.has(m.t))continue;const [x,y]=k.split(',').map(Number),g=G[B.grp[k]]=G[B.grp[k]]||[x,y,x,y,m.e||GEBD[m.t].e];g[0]=Math.min(g[0],x);g[1]=Math.min(g[1],y);g[2]=Math.max(g[2],x);g[3]=Math.max(g[3],y)}
   C.bg=Object.values(G)}
  for(const [x0,y0,x1,y1,e] of C.bg){const [vx,vy]=rotc((x0+x1+1)/2,(y0+y1+1)/2,r),[cx,cy]=P(vx,vy,0),d=Math.round(Math.min(40,Math.min(x1-x0+1,y1-y0+1)*TILE*s*.62));
   if(d<9||cx<-d||cy<-d||cx>W+d||cy>Hh+d)continue;const im=badge(e,d,dpr);ctx.drawImage(im,cx-d/2-1,cy-d/2-1,d+2,d+2)}
 }
 let list;
 if(!fx.live){
  const S0=scan(B,r);V=S0.V;list=visible(S0.items);ground(main);paint(main,list.concat(dyn).sort(byDepth));
 }else{
  // Ebenen: g = Boden, s = fertiges Bild ohne Bewegliches, t = neues scharfes Bild (entsteht in Stücken), m = nur das Bewegliche
  const C=cv._c=cv._c||{},now=performance.now(),ck=[s,ox,oy,r,ga,top,W,Hh,dpr,night,n].join(),ph=Math.floor(CLK/2500)%4,far=s<.22,still=s<.16?1:0,um=Math.floor(Date.now()/6e4);
  const layer=k=>{const c=C[k]=C[k]||document.createElement('canvas');if(c.width!==cv.width||c.height!==cv.height){c.width=cv.width;c.height=cv.height}const x=c.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);return x};
  const kopie=(ctx,c)=>{ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,cv.width,cv.height);ctx.drawImage(c,0,0);ctx.restore()};
  // Ausschnitt q genau neu aufbauen: Boden aus der Zwischenebene, darüber alles, was hineinragt
  const patch=(ctx,q,L)=>{const x0=Math.max(0,Math.floor(q[0]*dpr)),y0=Math.max(0,Math.floor(q[1]*dpr)),w=Math.min(cv.width,Math.ceil(q[2]*dpr))-x0,hh=Math.min(cv.height,Math.ceil(q[3]*dpr))-y0;if(w<=0||hh<=0)return;
   const R=[x0/dpr,y0/dpr,(x0+w)/dpr,(y0+hh)/dpr];ctx.save();ctx.beginPath();ctx.rect(R[0],R[1],R[2]-R[0],R[3]-R[1]);ctx.clip();ctx.clearRect(R[0],R[1],R[2]-R[0],R[3]-R[1]);
   ctx.drawImage(C.g,x0,y0,w,hh,R[0],R[1],R[2]-R[0],R[3]-R[1]);paint(ctx,L.filter(a=>cross(mbox(a),R)));ctx.restore();C.ganz=1};
  // Bodenbild für die grobe Zeichnung: Wiese und Wasser (0), Straßen und Wege (1) flach von oben. Beim Drehen wird nur noch
  // dieses Bild verzerrt, statt jedes Feld einzeln zu zeichnen. Br = Blickrichtung, in der es entstanden ist.
  const boden=()=>{
   const z=Math.max(8,Math.min(48,Math.floor(1536/n))),PB=(x,y)=>[x*z,y*z],L=LOD,T=TOP;C.bo=[0,1].map(()=>{const c=document.createElement('canvas');c.width=c.height=n*z;return c});C.Br=r;LOD=0;TOP=true;
   const [w,st]=C.bo.map(c=>c.getContext('2d'));if(!insel){w.fillStyle=GF[0];w.fillRect(0,0,n*z,n*z);w.fillStyle=GF[1];for(let x=0;x<n;x++)for(let y=(x+1)%2;y<n;y+=2)w.fillRect(x*z,y*z,z,z);
   if(mond)Mond.kraterBild(w,PB,n,(x,y)=>rotc(x,y,r));w.fillStyle=GF[2];for(let i=0;i<=n;i++){w.fillRect(i*z-z/80,0,z/40,n*z);w.fillRect(0,i*z-z/80,n*z,z/40)}}
   for(const a of C.all)if(platt(a)){const [x,y,q,d0,,o,,,,,wk]=a,d=teil(d0,x,y,q,o,wk);if(d.nq)d.nq=0;part(d.p==='see'?w:st,PB,x,y,q,d,o,x*31+y*17+q*7,()=>false)}
   LOD=L;TOP=T};
  const grob=ctx=>{
   if(!C.bo)boden();
   himmel(ctx);const dz=.4,quad=(c,...L)=>{ctx.beginPath();path(ctx,L);ctx.fillStyle=c;ctx.fill()};
   const E=(x,y,z)=>{const [u,v]=rotc(x,y,(4-C.Br)%4);return P(...rotc(u,v,r),z)};
   if(insel)kuesteBild(ctx);
   C.bo.forEach((c,i)=>{const z=i&&!top?.11:0,o=E(0,0,z),u=sub(E(n,0,z),o),v=sub(E(0,n,z),o);ctx.save();ctx.imageSmoothingQuality=TILE*s*dpr*n<c.width*.6?'medium':'low';ctx.transform(u[0]/c.width,u[1]/c.width,v[0]/c.width,v[1]/c.width,o[0],o[1]);ctx.drawImage(c,0,0);ctx.restore()});
   const rand=[P(0,0,0),P(n,0,0),P(n,n,0),P(0,n,0)];
   if(insel){if(dim){ctx.fillStyle=dim;ctx.fillRect(0,0,W,Hh)}paint(ctx,C.list);return}
   if(!top){quad(sh(GF[3],sideK(1,-.16,-.32)),P(0,n,0),P(n,n,0),P(n,n,-dz),P(0,n,-dz));quad(sh(GF[3],sideK(2,-.16,-.32)),P(n,n,0),P(n,0,0),P(n,0,-dz),P(n,n,-dz))}
   if(dim)quad(dim,...(top?rand:[P(0,0,.11),P(n,0,.11),P(n,0,-dz),P(n,n,-dz),P(0,n,-dz),P(0,n,.11)]));
   if(top){ctx.beginPath();path(ctx,rand);ctx.strokeStyle=GF[3];ctx.lineWidth=Math.max(2,5*s);ctx.stroke()}
   paint(ctx,C.list)};
  const seite=r=>{let q=C.sc[r];if(q)return q;const S0=scan(B,r);q=C.sc[r]={V:S0.V,all:S0.items,dropIt:null,
    snap:new Map(S0.items.map(a=>[a[10]+(a[3]?'':'f'),(a[3]?B.b[a[10]]:JSON.stringify(a[4]))+(dmg[a[10]]?'!':'')+(site.cells.has(a[10])?'b':'')+(opened.has(a[10])?'o':'')+(a[10]===dropK?'?':'')]))};
   if(dropK)q.all=q.all.filter(a=>a[10]!==dropK||(q.dropIt=a,false));return q};
  // Netz der Stadt in Blickrichtung w für den Grafikchip bauen, höchstens ms lang am Stück. true = fertig
  const netz=(g,w,ms)=>{
   if(g.netz[w])return true;const X=StadtGL,t0=performance.now(),q=seite(w),V0=V,L0=LOD;let J=g.bau;
   if(!J||J.w!==w)J=g.bau={w,i:0,fest:X.liste(),hell:X.liste(),misch:[],licht:[],extra:[]};
   V=q.V;LOD=0;const kante=48,U0=[0,0,0,0];
   try{while(J.i<q.all.length){
    if(!(J.i%16)&&performance.now()-t0>ms)return false;
    const a=q.all[J.i++],[x,y,z,d0,fg,o,lf,,mx,my,wk]=a;if(platt(a))continue;
    const bild=(U,l,t,b,hh,px=x+.5,py=y+.5,pz=z+lf)=>{const L=X.liste();for(const u of U){if(!u)return;X.steh(L,px,py,pz,l,t,b,hh,u,3,.45)}J.misch.push({x,y,z,v:L.daten().slice()})};
    if(!d0){const im=figPic(fg,()=>{X.neu();inval()});if(im&&im.complete&&im.naturalWidth)bild([X.bild(g,'f'+im.src,77,96,c=>c.drawImage(im,0,0,77,96))],-BH*.8,-BH*1.9,BH*1.6,BH*2);continue}
    if(d0.ml){bild([X.bild(g,'m'+d0.ml.k,96,96,c=>Muell.piece(c,d0.ml.k,48,72,48,0))],-TW/2,-TW*.75,TW,TW,mx,my,.1);continue}
    // Seltene Teile mit eigener Zeichnung malt paint() für jedes Bild neu
    if(d0.hb||d0.br||d0.p==='steg'||d0.p==='heli'||d0.k==='p'||d0.auto||d0.kn==='uhr'||d0.p==='kino'&&d0.dir||opened.has(wk)||dmg[wk]||site.cells.has(wk)||site.top.has(wk)){J.extra.push(a);continue}
    if(d0.k==='x'){
     const e=TW/2*.9,k=d0.id==='kran'?[2,4,4,4.3]:[1,2,2,2.3],m=d0.id==='kran'?44:41,C0=CLK;
     bild((d0.id==='ampel'?[0,1,2,3]:[-1]).map(ph=>X.bild(g,'k'+d0.id+ph,Math.ceil(k[2]*m),Math.ceil(k[3]*m),c=>{if(ph>=0)CLK=ph*2500;sprite(c,d0.id,k[0]*m,k[1]*m,m);CLK=C0})),-k[0]*e,-k[1]*e,k[2]*e,k[3]*e);
     const lp=LAMP[d0.id];if(lp&&lp[2])J.licht.push({x:x+.5,y:y+.5,z:z+lf,l:lp[0]*e,t:lp[1]*e,r:lp[2]*TW*.8});continue}
    const d=teil(d0,x,y,z,o,wk),sd=x*31+y*17+z*7,dicht=!d.a,L=dicht?J.fest:X.liste();
    const hell=dicht?J.hell:L;
    NETZ={flaeche(o3,a3,b3,f,dd,seed,nn){
      const sn=seed%(dd.kn==='deck'?8:VARI[dd.p]||1),kenn=dd.id+'|'+(dd.q||0)+'|'+f+'|'+(dd.p==='road'?[dd.rx,dd.ry,dd.ex0,dd.ex1,dd.ey0,dd.ey1]:dd.rl||'')+'|',grund=f===0&&dd.t?dd.t:dd.c;
      const mal=n=>X.kachel(g,kenn+n,dicht?grund:null,(c,px,py)=>{GLATT=true;face(c,[px,py],[kante,0],[0,kante],dd,f,n);GLATT=false;if(dicht&&dd.p!=='zoo'){c.strokeStyle='rgba(0,0,0,.28)';c.lineWidth=2;c.strokeRect(px,py,kante,kante)}});
      X.flaeche(L,o3,a3,b3,mal(sn)||mal(0)||X.kachel(g,'erde','#8b5a2b',()=>{})||U0,f===1||f===2?f:0,0);
      if(!f||f>2)return;
      if(LIT[dd.p]){const u=X.kachel(g,'hell',null,(c,px,py)=>{c.fillStyle='rgba(255,216,102,.92)';c.fillRect(px-4,py-4,56,56)});
       if(u)LIT[dd.p].forEach((R,i)=>{if(!(dd.p==='office'&&rnd(x*7+y*13+z*5+i+nn[0]*3)<.3))X.flaeche(hell,o3,a3,b3,u,4,.03,R)})}
      if(dd.p==='haus'&&Haus.nachts(dd,o,f)){const u=X.kachel(g,kenn+'n'+sn,null,(c,px,py)=>Haus.night(c,[{n:nn,poly:[[px,py],[px+kante,py],[px+kante,py+kante],[px,py+kante]]}],dd,o,1,sh,sn));if(u)X.flaeche(hell,o3,a3,b3,u,4,.03)}},
     wand(p,f,dd){const u=X.kachel(g,'w'+dd.c,sh(dd.c,-.28),(c,px,py)=>{c.fillStyle=sh(dd.c,-.28);c.fillRect(px,py,kante,kante)})||U0,m=[(u[0]+u[2])/2,(u[1]+u[3])/2];for(const i of [0,1,2,p[3]?3:2])J.fest.ecke(...p[i],0,0,...m,f,0)}};
    try{part(NOP,P,x,y,z+lf,d,o,sd,(dx,dy,dz)=>!lf&&cov(d,x+dx,y+dy,z+dz))}finally{NETZ=null}
    if(!dicht&&L.n)J.misch.push({x,y,z,v:L.daten().slice()});
   }}finally{V=V0;LOD=L0}
   // Farbe des Rands und Lichtschein
   const erde=X.kachel(g,'erde','#8b5a2b',(c,px,py)=>{GLATT=true;face(c,[px,py],[kante,0],[0,kante],{c:'#8b5a2b',p:'dots'},1,1);GLATT=false})||U0,sch=X.bild(g,'schein',96,96,c=>{c.globalAlpha=.75;c.drawImage(schein(),0,0,96,96)});
   g.erde=erde;g.bau=null;X.fertig(g,w,J.fest,J.hell,{misch:J.misch,extra:J.extra,licht:sch?J.licht.map(m=>{const L=X.liste();X.steh(L,m.x,m.y,m.z,m.l-m.r,m.t-m.r,2*m.r,2*m.r,sch,4,0);const v=L.daten().slice();return v}):[]});return true};
  // Alles, was sich bewegt oder selten ist, malt paint() auf ein kleines Bild. Der Grafikchip setzt es an die richtige Stelle und Tiefe.
  const mitChip=g=>{
   const X=StadtGL,N=g.netz[r],M=[],D=g.dyn,x=g.dx,ph=Math.floor(CLK/2500)%4,L0=LOD;const oben=[];let fx0=0,fy=0,fh=0;
   for(const m of N.misch){const [cx,cy]=P(m.x+.5,m.y+.5,m.z);if(cx<-130*s||cx>W+130*s||cy<-60*s||cy>Hh+130*s)continue;M.push([depth(m.x,m.y),m.z,m.v.length===144?m.v.subarray(ph*36,ph*36+36):m.v])}
   // Erst Plätze vergeben, dann malen: das Bild soll nur so hoch sein wie nötig
   const Q=[],leg=(q,a,m)=>{if(!cross(q,screen))return;const b=Math.ceil((q[2]-q[0])*dpr)+2,hh=Math.ceil((q[3]-q[1])*dpr)+2;if(fx0+b>D.width){fx0=0;fy+=fh;fh=0}
    if(b>D.width||fy+hh>2048)return;Q.push([q,a,m,fx0,fy,b,hh]);fx0+=b;fh=Math.max(fh,hh)};
   for(const a of N.extra.map(a=>{const b=a.slice(0,11);b[11]=depth(a[0],a[1]);return b}).concat(dyn))leg(mbox(a),a);
   // Schilder der verbundenen Stadt liegen über allem
   for(const a of dyn)if(a[7]&&a[7].label){const m=a[7],q=P(a[8],a[9],m.z+(m.k==='tor'?.95:.75));leg([q[0]-130,q[1]-28,q[0]+130,q[1]+4],q,m)}
   while(D.height<fy+fh)D.height*=2;
   x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,D.width,D.height);LOD=1;
   for(const [q,a,sm,X0,Y0,b,hh] of Q){
    x.save();x.setTransform(1,0,0,1,0,0);x.beginPath();x.rect(X0,Y0,b,hh);x.clip();x.setTransform(dpr,0,0,dpr,X0+1-q[0]*dpr,Y0+1-q[1]*dpr);if(sm)Bahn.label(x,a,sm.label,s);else paint(x,[a],[]);x.restore();
    const e=sm?[gm,gm]:a[7]?[a[8],a[9]]:[a[0]+.5,a[1]+.5],[cx,cy]=P(e[0],e[1],0),L=X.liste(),dx=e[0]-gm,dy=e[1]-gm;
    // Tiefe wie beim Malen: die des Feldes (a[11]), nicht die des genauen Orts
    X.steh(L,e[0],e[1],0,(q[0]-1/dpr-cx)/s,(q[1]-1/dpr-cy)/s,b/dpr/s,hh/dpr/s,[X0/D.width,Y0/D.height,(X0+b)/D.width,(Y0+hh)/D.height],5,sm?0:a[11]/1000-(dx*(gc+gs)+dy*(gc-gs))+.45);
    if(sm)oben.push(L.daten());else M.push([a[11],a[2],L.daten()])}
   LOD=L0;M.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
   const E=(x,y)=>{const [u,v]=rotc(x,y,(4-C.Br)%4);return rotc(u,v,r)};
   X.zeig(g,{W,H:Hh,dpr,px:ox,py:oy,s,cos:gc,sin:gs,n,k1:sideK(1,-.16,-.32),k2:sideK(2,-.16,-.32),night,TW,TH,BH,netz:N,bo:C.bo,eck:[E(0,0),E(n,0),E(n,n),E(0,n)],erde:g.erde,misch:M.map(m=>m[2]),dyn:Q.length,oben,licht:night>.05?N.licht:[]});
   // Das Bild liegt als eigene Ebene über der Zeichenfläche, darunter bleibt nur der Himmel
   const hk=[W,Hh,dpr,night].join();if(X.auf(g,cv)||C.hk!==hk){C.hk=hk;himmel(main)}};
  // Grafikchip bereit? null = nicht vorhanden, zu langsam oder Ansicht von oben. g.st hängt an der Stadt, nicht an der Zeichenfläche
  const chip=()=>{if(top||dropK||mond||insel||!window.StadtGL)return null;const g=StadtGL.hol();if(!g)return null;StadtGL.stand(g,[B,B.t,ml,n,site.sig,openS,Object.keys(dmg).length]);if(!C.bo&&g.boB){C.bo=g.boB;C.Br=g.boR}else if(C.bo){g.boB=C.bo;g.boR=C.Br}return g};
  const ml=Muell.list(B),anders=C.B!==B||C.bt!==B.t||C.ml!==ml||C.drop!==dropK||C.n!==n||C.site!==site.sig||C.open!==openS;
  let fresh=anders||C.r!==r,old=null;
  if(fresh){
   if(anders){old=C.B===B&&C.r===r&&C.n===n?C.snap:null;C.sc={};C.bo=null;C.frisch=now}
   // Für jede der vier Blickrichtungen nur einmal nachsehen, was in der Stadt steht
   const q=seite(r);
   C.V=q.V;C.all=q.all;C.snap=q.snap;C.dropIt=q.dropIt}
  V=C.V;C.B=B;C.bt=B.t;C.ml=ml;C.site=site.sig;C.open=openS;C.drop=dropK;C.r=r;C.n=n;
  const settled=C.lod&&!cv._halt&&now-C.at>150;
  let full=C.ck!==ck||fresh&&(!!C.lod||!old)||C.lod&&C.gl&&!StadtGL.da(r);
  if(!full&&fresh){
   C.list=visible(C.all);
   const chg=[];for(const [k,v] of C.snap)if(old.get(k)!==v)chg.push(k);for(const k of old.keys())if(!C.snap.has(k))chg.push(k);
   if(chg.length){let q=null;for(const k of chg){const [x,y,z]=k.replace('f','').split(',').map(Number),[vx,vy]=rot(x,y,r),b=box([vx,vy,z,{id:'laterne'},0,0,0]),m=54*s;
     q=q?[Math.min(q[0],b[0]-m),Math.min(q[1],b[1]-m),Math.max(q[2],b[2]+m),Math.max(q[3],b[3]+m)]:[b[0]-m,b[1]-m,b[2]+m,b[3]+m]}
    LOD=still;patch(layer('s'),q,C.list);LOD=0}
  }
  const wieder=()=>{clearTimeout(C.to);C.to=setTimeout(()=>{if(cv.isConnected&&redraw)redraw()},C.job?45:170)};
  if(full){
   C.lod=C.ck&&(C.cost>12||C.lod)?far?2:1:0;C.job=null;C.at=now;C.ck=ck;C.ganz=1;
   const g=C.lod&&chip();C.gl=0;
   if(g){if(!C.bo){boden();chip()}if(netz(g,r,8)&&(!cv._halt||StadtGL.takt(g,now-(C.gt||0)))){C.gl=1;C.gt=now}}
   if(C.gl)wieder();
   else if(C.lod){LOD=C.lod;C.list=visible(C.all.filter(a=>!platt(a)));grob(layer('s'));LOD=0;wieder()}
   else{LOD=still;C.list=visible(C.all);C.ph=ph;C.um=um;ground(layer('g'));const x=layer('s');kopie(x,C.g);paint(x,C.list);LOD=0;C.cost=performance.now()-now}
  }else if(settled){
   // Das scharfe Bild entsteht in kleinen Stücken über mehrere Bilder, damit nach dem Drehen nichts hängt
   let J=C.job;LOD=still;
   if(!J){J=C.job={list:visible(C.all),i:0,gl:[],ms:0,ph,um};ground(layer('g'));kopie(layer('t'),C.g)}
   else{const x=layer('t');do{paint(x,J.list.slice(J.i,J.i+24),J.gl);J.i+=24}while(J.i<J.list.length&&performance.now()-now<12)
    J.ms+=performance.now()-now;
    if(J.i>=J.list.length){scheine(x,J.gl);[C.s,C.t]=[C.t,C.s];C.list=J.list;C.lod=0;C.job=null;C.cost=J.ms;C.ph=J.ph;C.um=J.um;C.ganz=1}}
   LOD=0;if(C.lod)wieder();
  }else if(!C.lod&&C.ph!==ph){C.ph=ph;const x=layer('s');LOD=still;for(const a of C.list)if(a[3]&&a[3].id==='ampel')patch(x,box(a),C.list);LOD=0}
  // Ruhige Zeit nutzen: Bodenbild für das nächste Drehen vorbereiten
  else if(!C.lod&&C.cost>12&&now-C.frisch>600){
   const g=chip();if(!C.bo)boden();else if(g)for(const w of [r,(r+1)%4,(r+3)%4,(r+2)%4])if(!g.netz[w]){netz(g,w,5);break}}
  // Turmuhren zeigen die echte Uhrzeit: jede Minute neu zeichnen, auch wenn die Bewegungen ausgeschaltet sind
  if(!C.lod){const uhren=C.list.filter(a=>a[3]&&a[3].id==='kirchuhr');
   if(uhren.length){if(C.um!==um){const x=layer('s');LOD=still;for(const a of uhren)patch(x,box(a),C.list);LOD=0}
    if(C.um!==um||!C.tu){clearTimeout(C.tu);C.tu=setTimeout(()=>{C.tu=0;if(cv.isConnected&&redraw)redraw()},6e4-Date.now()%6e4+50)}}
   C.um=um}
  if(C.dropIt){const a=C.dropIt.slice(0,11);a[6]+=lift;a[11]=depth(a[0],a[1]);dyn.push(a)}
  // Bewegliches kommt auf eine eigene durchsichtige Ebene. Was davor steht, wird dort wieder ausgeschnitten. So muss von den
  // Gebäuden nichts neu gezeichnet werden, und auf dem Bildschirm ändern sich nur die Stellen, an denen sich etwas bewegt.
  dyn.sort(byDepth);
  const g=C.lod&&C.gl?StadtGL.hol():null;
  if(window.StadtGL&&!g)StadtGL.ab(cv);
  if(g&&g.netz[r]){mitChip(g);C.ganz=1;C.vor=[];C.mw=''}
  else{
  LOD=C.lod||still;
  const mc=layer('m'),px=q=>[Math.max(0,Math.floor(q[0]*dpr)-6),Math.max(0,Math.floor(q[1]*dpr)-6),Math.min(cv.width,Math.ceil(q[2]*dpr)+6),Math.min(cv.height,Math.ceil(q[3]*dpr)+6)];
  const D=[];for(const a of dyn){const q=mbox(a);if(cross(q,screen))D.push([a,q,px(q)])}
  const jetzt=D.map(e=>e[2]),alles=C.ganz||top||dyn.some(a=>a[7]&&a[7].label),R=merge(jetzt.concat(C.vor||[]));
  mc.save();mc.setTransform(1,0,0,1,0,0);if(C.mw!==cv.width+'x'+cv.height)mc.clearRect(0,0,cv.width,cv.height);else for(const q of R)mc.clearRect(q[0],q[1],q[2]-q[0],q[3]-q[1]);mc.restore();C.mw=cv.width+'x'+cv.height;
  const huelle=a=>{const [x,y,z,d]=a,z0=z+a[6],z1=z0+(d.hh||1);mc.beginPath();path(mc,[P(x,y,z1),P(x+1,y,z1),P(x+1,y,z0),P(x+1,y+1,z0),P(x,y+1,z0),P(x,y+1,z1)]);mc.fillStyle='#000';mc.fill()};
  for(const [a,q,p] of D){
   // Ganze große Stadt im Bild: Autos sind nur wenige Punkte groß, da reicht „verdeckt oder nicht“
   if(far&&a[7]&&a[7].k!=='feuer'&&!top){const mx=(q[0]+q[2])/2,my=(q[1]+q[3])/2;if(C.list.some(b=>b[11]>a[11]&&b[3]&&b[3].k!=='x'&&!(b[3].hh<=.15)&&mx>b[12][0]+4*s&&mx<b[12][2]-4*s&&my>b[12][1]+18*s&&my<b[12][3]))continue}
   mc.save();mc.beginPath();mc.rect(p[0]/dpr,p[1]/dpr,(p[2]-p[0])/dpr,(p[3]-p[1])/dpr);mc.clip();paint(mc,[a]);
   if(!far||!a[7]||a[7].k==='feuer'){
    const G=[];if(night>.05)for(const b of C.list)if(b[3]&&LAMP[b[3].id]&&cross(b[12],q)){const lp=LAMP[b[3].id],[cx,cy]=PF(b[0]+.5,b[1]+.5,b[2]+b[6]),u=TW/2*fs;if(lp[2])G.push([cx+lp[0]*u*.9,cy+lp[1]*u*.9,lp[2]*u*1.6])}
    scheine(mc,G,'source-atop');
    mc.globalCompositeOperation='destination-out';const L=LOD;LOD=2;
    for(const b of C.list)if((b[11]>a[11]||b[11]===a[11]&&b[2]>a[2])&&!(b[3]&&b[3].hh<=.15)&&cross(b[12],q)){if(b[3]&&b[3].k==='c'&&!b[3].hb&&!b[3].a)huelle(b);else paint(mc,[b],[])}
    LOD=L}
   mc.restore()}
  main.save();main.setTransform(1,0,0,1,0,0);
  if(alles){main.clearRect(0,0,cv.width,cv.height);main.drawImage(C.s,0,0)}
  for(const q of alles?merge(jetzt):R){const [x,y]=q,w=q[2]-x,hh=q[3]-y;if(w<=0||hh<=0)continue;if(!alles){main.clearRect(x,y,w,hh);main.drawImage(C.s,x,y,w,hh,x,y,w,hh)}main.drawImage(C.m,x,y,w,hh,x,y,w,hh)}
  main.restore();C.vor=jetzt;C.ganz=dyn.some(a=>a[7]&&a[7].label)?1:0;
  }
  LOD=0;
  list=C.lod?null:C.dropIt?C.list.concat([C.dropIt.concat(depth(C.dropIt[0],C.dropIt[1]))]).sort(byDepth):C.list;
 }
 // Schilder der verbundenen Stadt ganz oben, damit man sie immer lesen kann
 for(const a of dyn)if(a[7]&&a[7].label)Bahn.label(main,P(a[8],a[9],a[7].z+(a[7].k==='tor'?.95:.75)),a[7].label,s);
 if(top&&fx.live)badges(main);
 SHA=0;TOP=false;
 const VV=V;
 // Boden: aus dem Punkt das Feld zurückrechnen
 const field=(px,py)=>{const a=(px-ox)/(TW/2*s),b=(py-oy)/(th/2*s),dx=(a+b)/2-gm,dy=(b-a)/2-gm,x=Math.floor(gm+dx*gc+dy*gs),y=Math.floor(gm-dx*gs+dy*gc);return x>=0&&y>=0&&x<n&&y<n?[x,y]:null};
 return {ort:(x,y,z)=>P(...rotc(x,y,r),z),pick(px,py){
  V=VV;if(!list)list=visible(cv._c.dropIt?cv._c.all.concat([cv._c.dropIt]):cv._c.all);   // nach der groben Zeichnung
  if(top){   // Plan: das oberste Teil im angetippten Feld
   for(const a of list)if(a[3]&&a[3].ml){const [cx,cy]=P(a[8],a[9],.1);if(Math.hypot(px-cx,py-cy)<Math.max(10,TILE*s*.4))return {c:[a[0],a[1],0],n:null,ml:a[3].ml}}
   const g=field(px,py);if(!g)return null;let b=null;for(const a of list)if(a[0]===g[0]&&a[1]===g[1]&&!(a[3]&&a[3].ml)&&(!b||a[2]>b[2]))b=a;
   return b?{c:[b[0],b[1],b[2]],n:b[3]&&b[3].k!=='x'?[0,0,1]:null}:{c:[g[0],g[1],-1],n:[0,0,1]}}
  for(let i=list.length-1;i>=0;i--){const [x,y,z0,d,,o,lf]=list[i],z=z0+lf,q=box(list[i]);
   if(d&&d.ml){const [cx,cy]=P(list[i][8],list[i][9],.1);if(Math.hypot(px-cx,py-cy+7*s)<Math.max(15,TW*s*.27))return {c:[x,y,0],n:null,ml:d.ml};continue}
   if(px<q[0]||px>q[2]||py<q[1]||py>q[3])continue;
   if(d&&d.k!=='x'){const out=part(NOP,P,x,y,z,d,o,0,(dx,dy,dz)=>cov(d,x+dx,y+dy,z+dz));for(let j=out.length-1;j>=0;j--)if(inPoly([px,py],out[j].poly))return {c:[x,y,z0],n:out[j].n};
    if(d.p==='heli'){const [cx,cy]=P(x+.5,y+.5,z+d.hh);if(Math.abs(px-cx)<TW*s*.25&&py<cy&&py>cy-BH*s*.75)return {c:[x,y,z0],n:[0,0,1]}}}
   else if(d&&d.mr){const [cx,cy]=P(x+.5,y+.5,z);if(Math.abs(px-cx)<d.mr*40*s&&py>cy-d.mh*BH*s&&py<cy+d.mr*16*s)return {c:[x,y,z0],n:null}}
   else{const [cx,cy]=P(x+.5,y+.5,z),u=TW/2*s,b=d?[cx-u*.6,cy-u*(TALL.has(d.id)?1.6:1),cx+u*.6]:[cx-BH*s*1.6/3,cy-BH*s*1.9,cx+BH*s*1.6/3];if(px>=b[0]&&px<=b[2]&&py>=b[1]&&py<=cy+u*.2)return {c:[x,y,z0],n:null}}}
  const g=field(px,py);return g?{c:[g[0],g[1],-1],n:[0,0,1]}:null;
 }};
}
// Rundes Schild mit dem Zeichen des Gebäudes, fertig gemerkt. Offene Plätze erkennt man auch ohne Schild
const OFFEN=new Set(['hoch','park','spielplatz','marktplatz','freibad','zoo']),BADGE=new Map();
function badge(e,d,dpr){
 const k=e+d+'|'+dpr;let c=BADGE.get(k);if(c)return c;if(BADGE.size>300)BADGE.clear();
 c=document.createElement('canvas');c.width=c.height=Math.ceil((d+2)*dpr);const x=c.getContext('2d');x.scale(c.width/(d+2),c.width/(d+2));x.beginPath();x.arc(d/2+1,d/2+1,d/2,0,7);x.fillStyle='rgba(255,255,255,.92)';x.fill();x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=1;x.stroke();
 x.fillStyle='#1c2340';x.font=`${Math.round(d*.62)}px system-ui,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(e,d/2+1,d/2+1+d*.04);BADGE.set(k,c);return c;
}
function inPoly(p,q){let sgn=0;for(let i=0;i<q.length;i++){const a=q[i],b=q[(i+1)%q.length],c=(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]);if(Math.abs(c)<1e-9)continue;const s=c>0?1:-1;if(sgn&&s!==sgn)return false;sgn=s}return true}
// Startansicht im Bauplatz: näher dran, bei großen Städten auf das Bebaute gerichtet
function startCam(cv,B){
 const c=fit(cv,B);if(!B.city)return c;
 const z=1.7*Math.max(1,Math.min(1.6,N/CITYN),N/30);c.s*=z;c.oy*=z;
 if(N>CITYN){let x0=N,x1=0,y0=N,y1=0;for(const k in B.b){const [x,y]=k.split(',').map(Number);x0=Math.min(x0,x);x1=Math.max(x1,x+1);y0=Math.min(y0,y);y1=Math.max(y1,y+1)}
  if(x1){const dx=(x0+x1-N)/2,dy=(y0+y1-N)/2;c.ox-=(dx-dy)*TW/2*c.s;c.oy-=(dx+dy)*TH/2*c.s}}
 return c;
}
// Kamera so wählen, dass der ganze Bau ins Bild passt
function fit(cv,B){
 N=B.n||12;const W=cv.clientWidth||cv.width,Hh=cv.clientHeight||cv.height;let top=2;
 for(const k in B.b)top=Math.max(top,+k.split(',')[2]+2);for(const k in B.f||{})top=Math.max(top,+k.split(',')[2]+3);
 const s=Math.min(W*.94/(N*TW),Hh*.9/(N*TH+top*BH+BH*.4));
 const h=(top*BH-BH*.4)/2;
 return {s,ox:0,oy:h*s,h,r:0};
}
function icon(d,v){const c=h('canvas');c.width=96;c.height=96;const ctx=c.getContext('2d'),u=20,ox=48,oy=12,P=(x,y,z)=>[ox+(x-y)*u,oy+(x+y)*u/2+(1-z)*u*1.1];
 if(d.mr){const q=Math.min(48,72/(Math.max(1,d.mh)*1.06));Mond.koerper(ctx,(x,y,z)=>[48+(x-y)*q-(d.id==='mflagge'?14:0),82+(x+y)*q/2-z*q*1.06],0,0,0,d.id,0,q/32,false)}else if(d.k!=='x')part(ctx,P,0,0,0,d,v||0,3,()=>false),d.p==='heli'&&heli(ctx,P,.5,.5,d.hh,0,0);
 else sprite(ctx,d.id,48,86,TALL.has(d.id)?44:62);return c}
function shipIcon(t){const c=h('canvas');c.width=c.height=96;const u={s:46,f:38,k:29}[t],l={s:.9,f:1.3,k:1.8}[t];Schiff.ship(c.getContext('2d'),(x,y,z)=>[48+(x-y)*u,(t==='s'?76:62)+(x+y)*u/2-z*u*1.06],{t,l,z:0,a0:-l/2,a1:l/2,alpha:1,go:0,c:{s:'#e53935',f:'#00897b',k:'#3949ab'}[t]},0,0,0,0,u/32);return c}
const icons={};const iconOf=(id,v)=>{const k=DEF[id].dir?id+':'+(v||0):id;return icons[k]=icons[k]||icon(DEF[id],v)};

// ---------- Fertige Gebäude für die Stadt (eigene Entwürfe aus den Bauteilen) ----------
// Vorne ist y=d-1 (links unten im Bild), rechts ist x=w-1. Gebäude werden als Gruppe in die Stadt gesetzt.
function mkT(w,d,f){
 const b={},S=(x,y,z,id)=>{const k=x+','+y+','+z;if(id)b[k]=id;else delete b[k]};
 const box=(x0,y0,z0,x1,y1,z1,id)=>{for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++)for(let z=z0;z<=z1;z++)S(x,y,z,id)};
 // Außenwände eines Stockwerks, Fenster abwechselnd vorne und rechts
 const floor=(z,wall,win,x0=0,y0=0,x1=w-1,y1=d-1)=>{for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++){if(x>x0&&x<x1&&y>y0&&y<y1)continue;
  const fr=(y===y1&&x>x0&&x<x1&&(x-x0)%2===1)||(x===x1&&y>y0&&y<y1&&(y-y0)%2===1);S(x,y,z,fr&&win?win:wall)}};
 const flat=(z,id,x0=0,y0=0,x1=w-1,y1=d-1)=>box(x0,y0,z,x1,y1,z,id);
 // Satteldach: Schrägen nach vorne und hinten, First in der Mitte, Giebelwände an den Seiten
 const gable=(z,id,ridge,wall,x0=0,y0=0,x1=w-1,y1=d-1)=>{const dd=y1-y0+1,hf=Math.floor(dd/2);
  for(let i=0;i<hf;i++)for(let x=x0;x<=x1;x++){S(x,y0+i,z+i,id+':3');S(x,y1-i,z+i,id+':1');for(let j=0;j<i;j++)for(const xx of [x0,x1]){S(xx,y0+i,z+j,wall);S(xx,y1-i,z+j,wall)}}
  if(dd%2){const y=y0+hf;for(let x=x0;x<=x1;x++){S(x,y,z+hf-1,ridge);for(let j=0;j<hf-1;j++)for(const xx of [x0,x1])S(xx,y,z+j,wall)}}};
 f({S,box,floor,flat,gable});return {w,d,b};
}
// [id, Name, Freischaltung ★, Preis 🪙, Zeichen, Breite, Tiefe, Bauplan]
const GEB=[
 ['wohnhaus','Wohnhaus',0,30,'🏠',3,3,t=>{t.floor(0,'putz','wfenster');t.S(1,2,0,'tuer');t.floor(1,'putz','wfenster');t.gable(2,'dachr','dach','putz')}],
 ['mehrfam','Mehrfamilienhaus',0,54,'🏢',3,3,t=>{for(let z=0;z<4;z++)t.floor(z,'beton','wohnung');t.S(1,2,0,'glastuer');t.flat(4,'flach')}],
 ['baeckerei','Bäckerei',0,42,'🥐',3,3,t=>{t.floor(0,'putz','laden');t.S(0,2,0,'laden');t.S(2,1,0,'glastuer');t.floor(1,'putz','blumenf');t.gable(2,'dachh','holz','putz')}],
 ['schule','Schule',0,78,'🏫',5,4,t=>{t.floor(0,'ziegel','wfenster');t.S(2,3,0,'glastuer');t.floor(1,'ziegel','wfenster');t.flat(2,'flach');t.S(0,0,2,'fahne')}],
 ['krankenhaus','Krankenhaus',0,102,'🏥',4,4,t=>{t.floor(0,'weiss','krankenhaus');t.S(2,3,0,'glastuer');t.S(3,1,0,'krankenhaus');t.floor(1,'weiss','wfenster');t.floor(2,'weiss','wfenster');t.flat(3,'flach')}],
 ['polizei','Polizeiwache',0,72,'🚓',3,3,t=>{t.floor(0,'beton','glastuer');t.S(0,2,0,'polizei');t.S(2,2,0,'polizei');t.S(2,1,0,'wfenster');t.floor(1,'beton','wfenster');t.flat(2,'flach')}],
 ['postamt','Postamt',0,75,'📮',4,3,t=>{t.floor(0,'putz','',0,0,3,1);for(const [x,y] of [[0,1],[2,1],[3,1],[3,0]])t.S(x,y,0,'postamt');t.S(1,1,0,'glastuer');t.floor(1,'putz','',0,0,3,1);for(const [x,y] of [[0,1],[1,1],[2,1],[3,0]])t.S(x,y,1,'wfenster');t.gable(2,'dachb','blau','putz',0,0,3,1);
  t.box(0,2,0,3,2,0,'gehweg');t.S(0,2,0,'stadtbaum');t.S(3,2,0,'postkasten')}],
 ['feuerwache','Feuerwache',0,72,'🚒',4,3,t=>{t.floor(0,'ziegel','wfenster');t.box(0,2,0,2,2,0,'feuerwehr');t.S(3,1,0,'tuerrot');t.floor(1,'ziegel','wfenster');t.flat(2,'flach',0,0,2,2);t.box(3,0,2,3,0,3,'ziegel');t.S(3,0,4,'flach');t.flat(2,'flach',3,1,3,2)}],
 Muell.GEB,
 ['park','Park',0,24,'🌳',4,4,t=>{for(let i=0;i<4;i++){t.S(1,i,0,'weg');t.S(i,2,0,'weg')}
  for(const [x,y,id] of [[0,0,'baum'],[2,0,'busch'],[3,0,'apfel'],[0,1,'blume'],[2,1,'bank'],[3,1,'tulpe'],[0,3,'tanne'],[2,3,'brunnen'],[3,3,'sonnenbl']])t.S(x,y,0,id)}],
 ['spielplatz','Spielplatz',5,30,'🛝',4,4,t=>{t.box(0,0,0,1,1,0,'sand');for(let i=0;i<4;i++)t.S(2,i,0,'kies');
  for(const [x,y,id] of [[3,0,'schaukel'],[3,2,'schaukel'],[3,1,'bank'],[3,3,'stadtbaum'],[0,2,'busch'],[1,2,'steine'],[0,3,'baum'],[1,3,'blume']])t.S(x,y,0,id)}],
 ['supermarkt','Supermarkt',10,66,'🛒',5,4,t=>{t.floor(0,'beton','laden');t.S(2,3,0,'glastuer');t.S(4,2,0,'laden');t.floor(1,'beton','');t.flat(2,'flach')}],
 ['kindergarten','Kindergarten',10,48,'🧸',4,3,t=>{t.floor(0,'gelb','rundf');t.S(2,2,0,'tuerrot');t.S(0,2,0,'blau');t.S(3,2,0,'rot');t.gable(1,'dachb','blau','gelb')}],
 ['eiscafe','Eiscafé',15,36,'🍦',3,3,t=>{t.floor(0,'putz','laden',0,0,2,1);t.S(0,1,0,'glastuer');t.S(2,1,0,'laden');t.floor(1,'putz','wfenster',0,0,2,1);t.gable(2,'dachr','dach','putz',0,0,2,1);
  t.S(0,2,0,'schirm');t.S(1,2,0,'weg');t.S(2,2,0,'schirm')}],
 ['fachwerkhaus','Fachwerkhaus',20,36,'🏡',3,3,t=>{t.floor(0,'fachwerk','laden');t.S(1,2,0,'tuerrot');t.floor(1,'fachwerk','laden');t.gable(2,'dachr','dach','fachwerk')}],
 ['marktplatz','Marktplatz',20,36,'⛲',4,4,t=>{t.box(0,0,0,3,3,0,'weg');for(const [x,y,id] of [[1,1,'brunnen'],[0,0,'laterne'],[3,3,'laterne'],[3,0,'stadtbaum'],[0,3,'stadtbaum'],[2,2,'bank']])t.S(x,y,0,id)}],
 ['buecherei','Bücherei',25,54,'📚',4,3,t=>{t.floor(0,'ziegel','bogenf');t.S(2,2,0,'tuer');t.S(3,1,0,'buch');t.floor(1,'ziegel','bogenf');t.gable(2,'dachg','stein','ziegel')}],
 ['buerohaus','Bürohaus',30,66,'🏬',4,3,t=>{t.floor(0,'beton','glas');t.S(2,2,0,'glastuer');for(let z=1;z<4;z++)t.floor(z,'beton','buero');t.flat(4,'flach')}],
 ['freibad','Freibad',30,54,'🏊',5,4,t=>{t.floor(0,'plattes','',0,0,3,3);t.box(1,1,0,2,2,0,'wasser');for(const [y,id] of [[0,'palme'],[1,'blume'],[2,'schirm'],[3,'bank']])t.S(4,y,0,id)}],
 ...Haus.GEB,
 ['kbahnhof','Kleiner Bahnhof',0,45,'🚉',4,2,t=>{t.box(0,1,0,3,1,0,'bahnsteig');t.S(0,0,0,'bahnuhr');t.S(1,0,0,'tuerrot');t.S(2,0,0,'bogenf');t.S(1,0,1,'blumenf');t.S(2,0,1,'ziegelf');t.S(1,0,2,'dachg:1');t.S(2,0,2,'dachg:1');t.S(3,0,0,'bank')}],
 ['flughafen','Flughafen',0,150,'✈️',8,4,t=>{t.floor(0,'weiss','glastuer',0,0,4,1);t.floor(1,'glas','glas',0,0,4,1);t.flat(2,'flach',0,0,4,1);t.box(6,0,0,6,0,2,'weiss');t.S(6,0,0,'glastuer');t.S(6,0,3,'buero');t.S(6,0,4,'flach');
  t.S(5,0,0,'stadtbaum');t.S(7,0,0,'windsack');t.box(5,1,0,7,1,0,'rollfeld');t.box(0,2,0,7,2,0,'rollfeld');t.box(0,3,0,7,3,0,'piste')}],
 ['hafen','Hafen',0,120,'⚓',5,4,t=>{t.floor(0,'ziegel','wfenster',0,0,2,1);t.S(0,1,0,'garage');t.S(1,1,0,'garage');t.S(2,1,0,'tuer');t.flat(1,'flach',0,0,2,1);t.S(3,0,0,'blau');t.S(4,0,0,'orange');t.S(3,0,1,'gruen');t.S(4,1,0,'kran');t.S(3,1,0,'gehweg');
  t.box(0,2,0,4,2,0,'gehweg');for(let x=0;x<5;x++)t.S(x,3,0,x%2?'steg:1':'see')}],
 ['bahnhof','Bahnhof',40,90,'🚉',5,3,t=>{t.floor(0,'ziegel','bogenf');t.S(2,2,0,'glastuer');t.floor(1,'ziegel','rundf');t.gable(2,'dachg','stein','ziegel');t.S(4,0,3,'fahne')}],
 ['hochhaus','Hochhaus',60,96,'🌆',3,3,t=>{t.floor(0,'buero','glastuer');t.S(2,1,0,'glas');for(let z=1;z<8;z++)t.floor(z,'buero','buero');t.flat(8,'flach')}],
 ['rathaus','Rathaus',80,120,'🏛️',5,4,t=>{t.floor(0,'marmor','bogenf',0,0,4,2);t.S(2,2,0,'glastuer');t.floor(1,'marmor','bogenf',0,0,4,2);for(const x of [0,2,4])t.box(x,3,0,x,3,1,'saeule');t.flat(2,'plattes');t.S(2,1,2,'fahne')}],
 Kino.GEB,
 Zoo.GEB
].map(([id,name,u,p,e,w,d,f])=>Object.assign(mkT(w,d,f),{id,name,u,p,e}));
const GEBD={};for(const T of GEB)GEBD[T.id]=T;
// Gebäude der Mondstation (mond.js): fo = frei nach so vielen Forschungen, info = ein Satz Wissen
for(const W of WELTEN){W.T=W.GEB.map(([id,name,fo,p,e,w,d,f,info])=>Object.assign(mkT(w,d,t=>f(Object.assign(t,{w,d}))),{id,name,u:0,fo,p,e,info,welt:W}));for(const T of W.T)GEBD[T.id]=T}
const WGEB=[].concat(...WELTEN.map(W=>W.T));
// ---------- Weltwunder (Baupläne: wunder.js) ----------
// Ein Weltwunder ist eine Gruppe wie ein Gebäude: B.gp[Gruppe] = {t 'ww_'+id, p 0, w0, s Stufe, q Drehung, x, y}. w0 = Zahl der gelösten
// Aufgaben beim Hinstellen. Wie weit es ist, wird daraus berechnet. In B.ww[id] steht w0 noch einmal: Nimmt das Kind das Weltwunder weg,
// kann es damit später woanders weiterbauen. Zuerst liegt überall der Boden, mit jeder Stufe kommen Blöcke dazu.
const WW=Wunder.LISTE.map(([id,name,e,w,d,boden,f,info])=>{const T=mkT(w,d,f),plan=Object.keys(T.b).sort((a,b)=>{const A=a.split(',').map(Number),C=b.split(',').map(Number);return A[2]-C[2]||A[1]-C[1]||A[0]-C[0]});
 return Object.assign(T,{id:'ww_'+id,ww:id,name,e,u:0,p:0,info,plan,boden})}),WWD={};for(const T of WW)WWD[T.id]=T;
const isWW=m=>!!m&&typeof m.t==='string'&&m.t.startsWith('ww_');
// Der Bauplan in Stufe s: unten Boden, darüber die ersten Blöcke
function wwStufe(T,s){const b={};for(let x=0;x<T.w;x++)for(let y=0;y<T.d;y++)b[x+','+y+',0']=T.boden==='sand'?'kies':'weg';
 for(const k of T.plan.slice(0,Math.ceil(T.plan.length*s/Wunder.STUFEN)))b[k]=T.b[k];return {id:T.id,w:T.w,d:T.d,b}}
// eigenes Haus aus der Haus-Werkstatt als Bauplan: zusammengeschoben auf die kleinste Fläche
function houseT(H){
 const ks=[...Object.keys(H.b||{}),...Object.keys(H.f||{})].map(k=>k.split(',').map(Number));if(!ks.length)return null;
 const mx=Math.min(...ks.map(a=>a[0])),my=Math.min(...ks.map(a=>a[1])),mz=Math.min(...ks.map(a=>a[2]));
 const mv=o=>{const r={};for(const k in o||{}){const [x,y,z]=k.split(',').map(Number);r[(x-mx)+','+(y-my)+','+(z-mz)]=o[k]}return r};
 const nb=Object.keys(H.b||{}).length;
 return {id:H.id,name:H.name,e:'🏡',u:0,p:Math.ceil(Math.max(6,nb)*HAUS10/10),w:Math.max(...ks.map(a=>a[0]))-mx+1,d:Math.max(...ks.map(a=>a[1]))-my+1,b:mv(H.b),f:mv(H.f)};
}
// Bauplan um q Vierteldrehungen drehen (auch Dach und Treppe drehen mit)
function rotT(T,q){
 let w=T.w,d=T.d,b=T.b,f=T.f||{};
 for(let i=0;i<q;i++){const nb={},nf={};
  for(const k in b){const [x,y,z]=k.split(',').map(Number),[id,o]=parseB(b[k]);nb[(d-1-y)+','+x+','+z]=DEF[id]&&DEF[id].dir?id+':'+((o+1)%4):b[k]}
  for(const k in f){const [x,y,z]=k.split(',').map(Number);nf[(d-1-y)+','+x+','+z]=f[k]}
  b=nb;f=nf;[w,d]=[d,w]}
 return {w,d,b,f};
}
// Vorschaubild eines Bauplans
const tIcons={};
function tIcon(T,key){key=key||T.id;if(tIcons[key])return tIcons[key];const c=h('canvas');c.width=96;c.height=96;const B={b:T.b,f:T.f||{},n:Math.max(T.w,T.d)};if(T.welt){B.mo=0;if(T.welt===Insel)B.ins=1}draw(c,B,fit(c,B));return tIcons[key]=c}

// ---------- Stadt: Stadtkasse, Fahrzeuge und Leute ----------
BS.coin=BS.coin||{};BS.start=BS.start||{};
// Münzen je richtige Antwort nach Fach (Fach-Kürzel ohne Klasse), Standardwerte. Alles hier außer START können Eltern ändern
const PER={m:4,d:4,e:4,s:2,g:2,geo:2},START=40;
let GARTEN=2,HAUS10=15;   // jedes Gartenteil; eigene Häuser je 10 Teile (mindestens 6 Teile)
let FAST=120;   // FAST = Preis des Schnellzugs (B.sz: 1 gekauft und fährt, 2 gekauft und steht im Depot)
const coins=n=>BS.coin[n]||0;
// Münzen, die das Kind ausgeben kann: ohne die, die ein Räuber gerade versteckt (siehe „Räuber und Hilfe“)
const cash=n=>coins(n)-hidden(n);
const addCoin=(n,v)=>{BS.coin[n]=Math.max(0,coins(n)+v)};
const costOf=v=>{if(!v)return 0;const [id]=parseB(v),d=DEF[id];return d?COST[id]||GARTEN:0};
// ---------- Bezahlte Preise ----------
// Gebäude (auch selbst gebaute Häuser) lassen sich nur verkaufen: dafür gibt es VKP Prozent des Preises aus B.gp.
// Brücken sind auch Gruppen (t 'hoch'), zählen aber wie Straßen: Beim Abbauen gibt es zurück, was das Teil gekostet hat. Für einzelne Teile, die
// nicht den Preis aus COST0 gekostet haben (von Eltern geänderter Preis, vor v1.35 gebaut oder die geschenkten Straßen
// einer neuen Stadt), steht er in B.op: je Teil 4 Zeichen für x, y, z und Preis. Preise über 63 passen dort nicht hinein,
// sie stehen in B.oq = {Feld: Preis}. Fehlt B.op, war die Stadt seit dem Update auf v1.35 noch nicht offen.
const VKP=30,isHaus=m=>m.t!=='hoch',erloes=m=>isHaus(m)?Math.round((m.p||0)*VKP/100):m.p||0;
const P64='0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_';
const opKey=k=>k.split(',').map(c=>P64[c]).join('');
const opAt=(B,k)=>{const s=B.op||'',q=opKey(k);for(let i=0;i<s.length;i+=4)if(s.startsWith(q,i))return i;return -1};
const cost0=v=>COST0[parseB(v)[0]]||2;
const paid=(B,k)=>{if(!B.b[k])return 0;if(B.oq&&B.oq[k])return B.oq[k];const i=opAt(B,k);return i<0?DEF[parseB(B.b[k])[0]]?cost0(B.b[k]):0:P64.indexOf(B.op[i+3])};
// Merken, dass das Teil in Feld k den Preis p gekostet hat (Feld leer: vergessen)
function setPaid(B,k,p){
 const i=opAt(B,k);if(i>=0)B.op=B.op.slice(0,i)+B.op.slice(i+4);
 if(B.oq&&B.oq[k]){delete B.oq[k];if(!Object.keys(B.oq).length)delete B.oq}
 if(!B.b[k]||p===cost0(B.b[k]))return;
 if(p<64)B.op=(B.op||'')+opKey(k)+P64[p];else (B.oq=B.oq||{})[k]=p;
}
function markOld(B){
 if(B.op!=null)return false;
 const g=B.grp||{},o=[],add=(k,v)=>{const [id]=parseB(v);if(DEF[id])o.push(opKey(k)+P64[COST34[id]||1])};
 for(const k in B.b)if(!g[k])add(k,B.b[k]);
 for(const m of Object.values(B.gp||{}))for(const k in m.u||{})if(g[k])add(k,m.u[k]);   // Straßen unter den Rampen einer Brücke
 B.op=o.join('');return true;
}
const dstr=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const hasCity=n=>lib(n).some(B=>B.city);
// ---------- Münz-Geschenke der Eltern ----------
// D.g[kind] = alle bisher geschenkten Münzen (wächst nur, läuft über den Geräte-Sync).
// BS.gseen[name] = davon auf diesem Gerät schon gutgeschrieben; BS.gnote[name] = noch nicht gezeigtes Geschenk.
// Geschenkte Münzen landen in der Stadtkasse dieses Kindes und lassen sich nicht an Geschwister weitergeben.
const gKey=n=>n.toLowerCase().replace(/[^a-z0-9_]/g,'').slice(0,24);
window.bwGifts=function(base){
 const G=(D&&D.g)||{};if(!BS.gseen){BS.gseen={};base=true}
 let ch=false;
 for(const k of KIDS){const tot=Math.floor(+G[gKey(k.name)]||0),seen=BS.gseen[k.name]||0;
  if(tot>seen){if(!base){addCoin(k.name,tot-seen);BS.gnote=BS.gnote||{};BS.gnote[k.name]=(BS.gnote[k.name]||0)+tot-seen}BS.gseen[k.name]=tot;ch=true}}
 if(ch)saveB();
};
bwGifts();
const GIFTS=[5,10,20,50,100];
function giveTaler(n,v){D.g=D.g||{};const k=gKey(n);D.g[k]=(D.g[k]||0)+v;saveD();bwGifts(false)}
// Geschenk einmal zeigen (Bauwelt-Start oder Stadt), dann vergessen
const giftNote=n=>{const v=BS.gnote&&BS.gnote[n];if(!v)return null;delete BS.gnote[n];saveB();return `🎁 Geschenk von deinen Eltern: +${muenzen(v)} für deine Stadtkasse!`};
// Für den Lernfortschritt im Elternbereich (fortschritt.js): alle gelösten Aufgaben des Kindes und der Schlüssel einer Aufgabe
// (ohne die Käufe und Verkäufe der Börse, die mit im Buch stehen)
window.bwDone=n=>new Set([...pdMap(BS.pd[n])].filter(([k,d])=>!isTrade(d)&&!aufK().has(k)).map(x=>x[0]));window.bwKey=q=>taskKey(q);
// ---------- Richtige Antwort: Münzen für die Stadtkasse ----------
// Jede Aufgabe zählt nur einmal. Wiederholen geht immer, bringt aber nichts mehr: keine Münzen, keinen Stern, nichts fürs
// Tagesziel und nichts gegen Räuber (siehe answer in app.js).
// BS.pd[kind] = Buch der gelösten Aufgaben: je Aufgabe 8 Zeichen, 5 für die Aufgabe (Hash aus Frage und Antwort) und
// 3 für den Tag. Liegt mit den Münzen in einem Stand (/stadt), gilt also auf allen Geräten des Kindes.
const p64=(v,l)=>{let s='';while(l--){s=P64[v%64]+s;v=Math.floor(v/64)}return s};
const un64=s=>[...s].reduce((a,c)=>a*64+P64.indexOf(c),0);
const pdMap=s=>{const m=new Map();for(let i=0;i<(s||'').length;i+=8)m.set(s.slice(i,i+5),un64(s.slice(i+5,i+8)));return m};
const pdStr=m=>[...m].map(([k,d])=>k+p64(d,3)).sort().join('');
const isTrade=d=>!!window.Boerse&&Boerse.istHandel(d);   // Kauf oder Verkauf an der Börse (boerse.js), keine Aufgabe
const taskKey=q=>{let x=2166136261;for(const c of q.q+'|'+q.a)x=Math.imul(x^c.codePointAt(0),16777619);x^=x>>>15;x=Math.imul(x,2246822519);x^=x>>>13;return p64((x>>>0)%2**30,5)};   // schneller Hash (FNV), kein sha256: die Themenliste prüft alle Fragen
// Münzen für eine Aufgabe im Fach id ('m', 'd3', 'geo' …)
const fach=id=>id.replace(/\d+$/,''),perOf=id=>PER[fach(id)]||2;
// „4 Münzen in Mathe und Deutsch, 2 Münzen in BNT“ für die Fächer der Klassen cls
function perText(...cls){
 const G=new Map();for(const cl of cls)for(const [id,name] of SUB[cl]){const v=perOf(id);if(!G.has(v))G.set(v,new Set());G.get(v).add(name)}
 return [...G].sort((a,b)=>b[0]-a[0]).map(([v,s])=>{const a=[...s],z=a.pop();return muenzen(v)+' in '+(a.length?a.join(', ')+' und '+z:z)}).join(', ');
}
window.bwPer=perOf;
// Das Buch kennt nur den Hash. Das Fach kommt beim Zusammenführen deshalb aus der Fragenliste. Was dort nicht steht, ist Mathe
let fachK=null;
// Fertige Lektionen (lektion.js) stehen mit im Buch: Jede bringt genau einmal LEKM Münzen, auf allen Geräten zusammen
const LEKM=10;let lekS=null;window.bwLekM=LEKM;
const lekK=()=>lekS||(lekS=new Set(lekKeys()));
window.bwLek=function(n,q){const m=pdMap(BS.pd[n]),key=taskKey(q);if(!n||m.has(key))return 0;m.set(key,motDay.today());BS.pd[n]=pdStr(m);addCoin(n,LEKM);saveB();return LEKM};
// Erledigte Aufträge (auftrag.js) stehen auch im Buch: je Tag und Nummer ein Eintrag, jeder bringt einmal AUFM Münzen
let AUFM=5,aufS=null,aufT=0;const AUF0=2554,aufQ=(d,i)=>taskKey({q:'Auftrag '+d+' '+i,a:''});   // AUF0 = erster Tag mit Aufträgen (29.12.2026)
const aufK=()=>{const T=motDay.today()+2;if(!aufS||aufT!==T){aufS=new Set();aufT=T;for(let d=AUF0;d<=T;d++)for(let i=0;i<3;i++)aufS.add(aufQ(d,i))}return aufS};
window.bwAufM=()=>AUFM;window.bwAuftragDa=(n,d,i)=>pdMap(BS.pd[n]).has(aufQ(d,i));
window.bwAuftrag=function(n,i){const d=motDay.today(),k=aufQ(d,i),m=pdMap(BS.pd[n]);if(m.has(k))return 0;m.set(k,d);BS.pd[n]=pdStr(m);addCoin(n,AUFM);saveB();return AUFM};
const fachMap=()=>{if(!fachK){fachK=new Map();for(const id of Object.keys(T))for(const [q,a] of pool(id))fachK.set(taskKey({q,a}),id)}return fachK};
// Münzen, die der Eintrag k mit dem Wert d gebracht hat (ein Aktienkauf ist negativ)
const perKey=(k,d)=>{if(isTrade(d))return Boerse.wert(k,d);if(lekK().has(k))return LEKM;if(aufK().has(k))return AUFM;return window.Profi&&Profi.werte().get(k)||perOf(fachMap().get(k)||'m')};
// Für die Börse: das ganze Buch, das Fach eines Eintrags (null = Lektion), freie Münzen, Kauf oder Verkauf buchen
window.bwBuch=n=>pdMap(BS.pd[n]);window.bwUn64=un64;window.bwCash=n=>cash(n);
window.bwFach=k=>lekK().has(k)||aufK().has(k)?null:window.Profi&&Profi.faecher().get(k)||fachMap().get(k)||'m';
window.bwHandel=function(n,neu,coin){const m=pdMap(BS.pd[n]);let e;do{e=neu();e[0]=p64(e[0],5)}while(m.has(e[0]));m.set(e[0],e[1]);BS.pd[n]=pdStr(m);addCoin(n,coin);saveB()};
// back = Münzen für Aufgaben, die seit dem gemeinsamen Stand auf beiden Geräten bezahlt wurden: das zweite Mal muss zurück
function pdMerge(o,l,c){
 if(!l||!c||l===c&&l===o)return {pd:l||c,back:0};
 const O=pdMap(o),L=pdMap(l),C=pdMap(c);let back=0;
 for(const [k,d] of C){const e=L.get(k);if(e!==undefined&&e!==O.get(k)&&d!==O.get(k))back+=perKey(k,d);L.set(k,Math.max(d,e||0))}
 if(window.Boerse)back+=Boerse.heilen(L,C);
 return {pd:pdStr(L),back};
}
// Prüfer für das Kind n: hat es die Aufgabe q schon einmal richtig gelöst?
window.bwOld=n=>{const m=pdMap(BS.pd[n]);return q=>m.has(taskKey(q))};
// Neue Aufgabe im Fach id richtig gelöst, mal = so viel mehr Münzen (Profi-Prüfung)
window.bwEarn=function(n,q,id,mal=1){if(!n)return;const m=pdMap(BS.pd[n]);m.set(taskKey(q),motDay.today());BS.pd[n]=pdStr(m);addCoin(n,perOf(id)*mal);robQuiz(n);saveB()};
// neu = in dieser Runde richtig gelöste neue Aufgaben im Fach id
window.bwEndNote=(n,neu,id)=>bwCoinNote(n,neu*perOf(id));
window.bwCoinNote=function(n,v){if(!v||!hasCity(n))return null;return h('p',{className:'stars',textContent:`🪙 +${muenzen(v)} für deine Stadt (jetzt ${cash(n)})`},...robNote(n).map(t=>h('span',{style:'display:block',textContent:t})))};
// ---------- Verpasstes Tagesziel: Münzen weg oder ein Gebäude wird zur Baustelle ----------
// BS.mz[kind] = {d: bis zu diesem Tag geprüft, n: bis zu diesem Tag hat das Kind die Nachricht gelesen,
//   b{tag: abgezogene Münzen}, s{tag: [Stadt, Gebäude-Gruppe]}}. Liegt mit den Münzen in einem Stand (/stadt),
//   deshalb wird jeder Tag nur einmal gebucht. Die Stadt selbst wird nicht verändert.
// Kommt später von einem anderen Gerät, dass das Ziel doch geschafft war, gibt es die Münzen zurück.
let FINE=10;
const MAXRUN=3;   // höchstens 3 verpasste Tage in Folge kosten etwas
const SITE=new Map();     // Stadt -> Gruppen, die gerade Baustelle sind
function siteSet(){SITE.clear();for(const n in BS.mz)for(const [bid,gid] of Object.values(BS.mz[n].s)){if(!SITE.has(bid))SITE.set(bid,new Set());SITE.get(bid).add(gid)}}
siteSet();
// Felder der Baustellen: cells = alle, top = oberstes Feld je Gebäude (dort steht das Schild), sig = erkennt Änderungen
const NOSITE={cells:new Set(),top:new Set(),sig:''},SITEC=new WeakMap();
function siteOf(B){
 if(B.sc)return B.sc;const G=SITE.get(B.id);if(!G||!B.grp)return NOSITE;
 const sig=[...G].join(),old=SITEC.get(B);if(old&&old.sig===sig&&old.t===B.t)return old;
 const cells=new Set(),hi={};for(const k in B.grp){const g=B.grp[k];if(!G.has(g))continue;cells.add(k);const z=+k.split(',')[2];if(!hi[g]||z>hi[g][0])hi[g]=[z,k]}
 const o={cells,top:new Set(Object.values(hi).map(a=>a[1])),sig,t:B.t};SITEC.set(B,o);return o;
}
const siteInfo=([bid,gid])=>{for(const n in BS.lib)for(const B of BS.lib[n])if(B.id===bid&&B.gp&&B.gp[gid])return {B,m:B.gp[gid]};return null};
// Ein Gebäude aussuchen, das noch keine Baustelle ist (je nach Tag ein anderes)
function pickSite(n,i,z){
 const used=new Set(Object.values(z.s).map(a=>a[1])),a=[];
 for(const B of lib(n))if(B.city&&!Mond.ist(B))for(const g in B.gp||{})if(!used.has(g)&&B.gp[g].t!=='hoch'&&!isWW(B.gp[g]))a.push([B.id,g]);
 return a.length?a[Math.floor(rnd(i)*a.length)]:null;
}
// Verpasste Tage bis gestern buchen. Gibt true zurück, wenn sich etwas geändert hat.
function dayCheck(n){
 const MD=window.motDay;if(!MD)return false;
 const T=MD.today();let z=BS.mz[n];
 if(!z){BS.mz[n]={d:T,n:T,b:{},s:{}};return true}   // Tage bis zum Update zählen nicht
 const was=JSON.stringify(z),G=MD.goals(n),goals=[...G];if(z.d>T)z.d=T;
 for(const i in z.b)if(z.b[i]>0&&G.has(+i)){addCoin(n,z.b[i]);z.b[i]=0}
 for(let i=Math.max(z.d+1,T-60);i<T;i++){
  z.d=i;if(G.has(i)||MD.paused(n,i))continue;
  const g=Math.max(0,...goals.filter(x=>x<i));
  if(Object.keys(z.b).filter(x=>+x>g&&+x<i).length>=MAXRUN)continue;
  if(coins(n)>=FINE){addCoin(n,-FINE);z.b[i]=FINE;continue}
  const s=pickSite(n,i,z);
  if(s){z.s[i]=s;z.b[i]=0}else{z.b[i]=coins(n);addCoin(n,-z.b[i])}   // kein Gebäude da: nur die restlichen Münzen
 }
 const last=Math.max(0,...goals);
 for(const i in z.s)if(last>=+i||G.has(T))delete z.s[i];
 for(const i in z.b)if(+i<T-14&&+i<=last)delete z.b[i];
 siteSet();return JSON.stringify(z)!==was;
}
// Ohne Geräte-Sync wird beim Öffnen der App gebucht, mit Sync erst nach dem Abgleich (citySync)
window.bwDays=()=>{if(sync&&SYNC_URL)return;let ch=false;for(const k of KIDS)if(dayCheck(k.name))ch=true;if(ch){storeB();if(['bau','bauwelt','class','home'].includes(S.view))render()}};
window.bwFine=all=>all||!(sync&&dayOld)?FINE:0;
// Tagesziel gerade geschafft: Baustellen sind repariert
window.bwRepair=function(n){
 const z=BS.mz[n],a=z?Object.values(z.s):[];if(!a.length)return null;
 const names=a.map(siteInfo).filter(Boolean).map(x=>`„${x.m.name}“`);z.s={};siteSet();saveB();
 return names.length?`🎉 Repariert! ${names.join(' und ')} ${names.length>1?'sind':'ist'} keine Baustelle mehr.`:null;
};
// Freundliche Erklärung auf der Kinderseite, bis das Kind sie wegtippt
window.bwMissed=function(n){
 const z=BS.mz[n];if(!z)return null;
 const ds=Object.keys(z.b).map(Number).filter(i=>i>z.n&&(z.b[i]>0||z.s[i]));if(!ds.length)return null;
 const T=motDay.today(),sum=ds.reduce((a,i)=>a+z.b[i],0),st=ds.map(i=>z.s[i]&&siteInfo(z.s[i])).filter(Boolean);
 const box=h('div',{className:'mcardx',role:'status',style:'border-color:var(--star)'},
  h('p',{style:'font-weight:700',textContent:ds.length>1?`An ${ds.length} Tagen hast du dein Tagesziel nicht geschafft.`:ds[0]===T-1?'Gestern hast du dein Tagesziel nicht geschafft.':'Du hast dein Tagesziel einmal nicht geschafft.'}));
 if(sum)box.append(h('p',{textContent:`🪙 Das hat ${muenzen(sum)} gekostet.`}));
 for(const {B,m} of st)box.append(h('p',{textContent:`🚧 „${m.name}“ in „${B.name}“ ist jetzt eine Baustelle.`}));
 box.append(h('p',{textContent:st.length?'Nicht schlimm! Schaffe heute dein Tagesziel, dann ist alles wieder repariert.':'Nicht schlimm! Heute klappt es bestimmt.'}));
 const b=btn('Alles klar',()=>{z.n=T;saveB();render()},'pri');b.style.cssText='width:100%;margin-top:6px';box.append(b);return box;
};
function census(B){
 if(Mond.ist(B))return Mond.census(B,weltOf(B).NEED,weltOf(B).BETT);
 const c={},site=siteOf(B).cells;for(const k in B.b){if(B.dmg&&B.dmg[k]||site.has(k))continue;const [id]=parseB(B.b[k]);c[id]=(c[id]||0)+1}
 const g=id=>c[id]||0,inc=Math.floor(Object.keys(TAX).reduce((a,id)=>a+TAX[id]*g(id),0)),out=Object.keys(WAGE).reduce((a,id)=>a+(g(id)?WAGE[id]:0),0);
 const people=g('wohnung')*4+(g('tuer')+g('tuerrot')+g('glastuer'))*3;
 const green=['baum','stadtbaum','apfel','tanne','busch','hecke','blume','tulpe','sonnenbl','palme'].reduce((a,id)=>a+g(id),0);
 const need=[['🏥','Krankenhaus',g('krankenhaus')>0],['🚓','Polizeiwache',g('polizei')>0],['🚒','Feuerwache',g('feuerwehr')>0],['🌳','3 Bäume oder Pflanzen',green>=3],['👥','10 Einwohner',people>=10],['🧹','Saubere Straßen',Muell.tidy(B,siteOf(B))]];
 return {c,inc,out,people,need,happy:need.filter(x=>x[2]).length};
}
// Steuern dieser Stadt am Tag: was die Städte davor in der Liste vom Höchstbetrag übrig lassen
function taxOf(n,B,C){let left=TAXMAX;for(const X of lib(n)){if(X.id===B.id)break;if(X.city)left-=census(X).inc}return Math.max(0,Math.min(left,C.inc))}
// einmal am Tag: Steuern rein, Gehälter raus (höchstens 7 Tage nachgerechnet)
function settle(B,n){
 if(Mond.ist(B))return;
 const t=dstr(new Date());if(!B.day){B.day=t;return}if(B.day===t)return;
 const days=Math.min(7,Math.round((new Date(t)-new Date(B.day))/864e5));B.day=t;if(days<1)return;
 const C=census(B),inc=taxOf(n,B,C),net=days*(inc-C.out);addCoin(n,net);B.last={days,inc:days*inc,out:days*C.out};saveB();
}
const SIM=new Map();
const COLS=['#e53935','#1e88e5','#43a047','#fb8c00','#8e24aa','#00acc1','#f4f4f4','#546e7a','#fdd835'];
// Gleise, Bahnhöfe und Flughäfen einer Stadt. Ist ein Gebäude gerade Baustelle, fährt oder fliegt dort nichts.
function bahnNet(B,site){
 const rail=new Set(),xing=new Set(),hi={},G={};
 for(const k in B.b){const [x,y,z]=k.split(',').map(Number),[id]=parseB(B.b[k]),c=x+','+y;hi[c]=Math.max(hi[c]||0,z+(DEF[id]&&DEF[id].hh<=.15?0:1));
  if(id==='ghoch')rail.add(c);if(z)continue;if(id==='gleis'||id==='gbruecke'||id==='grampe1'||id==='grampe2')rail.add(c);else if(id==='uebergang'){rail.add(c);xing.add(c)}
  const g=(B.grp||{})[k],t=g&&B.gp&&B.gp[g]&&B.gp[g].t;if(t!=='bahnhof'&&t!=='kbahnhof'&&t!=='flughafen')continue;
  const o=G[g]=G[g]||{id:g,t,ok:true,all:[],cells:[],apron:[]};if(site.cells.has(k))o.ok=false;
  o.all.push([x,y]);if(id==='piste')o.cells.push([x,y]);else if(id==='rollfeld')o.apron.push([x,y])}
 const L=Object.values(G).filter(o=>o.ok);
 const el=(x,y)=>{const u=B.b[x+','+y+',1'],[id,o]=parseB(u&&parseB(u)[0]==='ghoch'?u:B.b[x+','+y+',0']||'');return [DEF[id]||{},o]};
 rail.cut=(x,y,a,b)=>{const w=DIRV.findIndex(([u,v])=>u===a-x&&v===b-y),h=port(...el(x,y),w);return h===null||h!==port(...el(a,b),(w+2)%4)};
 rail.hgt=(x,y)=>{const a=Math.floor(x),b=Math.floor(y);if(!rail.has(a+','+b))return 0;const [d,o]=el(a,b);if(!d.hb||d.hb===3)return midH(d);const t=[x-a,y-b,a+1-x,b+1-y][o];return HB[d.hb][0]+.35*t};
 return {rail,xing,fast:B.sz===1,N:B.n||12,top:(x,y)=>hi[x+','+y]||0,stations:L.filter(o=>o.t!=='flughafen').map(o=>o.all),ports:L.filter(o=>o.cells.length&&o.apron.length)};
}
// Wasser, Brücken und Häfen einer Stadt. Ein Hafen, der gerade Baustelle ist, ruht.
function seeNet(B,site){
 const wat=new Map(),G={},id=(x,y)=>{const v=B.b[x+','+y+',0'];return v?parseB(v)[0]:''};
 for(const k in B.b){const [x,y,z]=k.split(',').map(Number);if(z)continue;const [i]=parseB(B.b[k]),c=x+','+y;
  if(i==='see')wat.set(c,0);
  else if(i==='bruecke'||i==='gbruecke'){const way=i==='bruecke'?['strasse','bruecke','uebergang','rampe1']:['gleis','gbruecke','uebergang','grampe1'],on=(a,b)=>way.includes(id(a,b)),h=on(x-1,y)||on(x+1,y),v=on(x,y-1)||on(x,y+1);if(!(h&&v))wat.set(c,v?1:2)}   // Schiffe fahren quer zur Straße
  const g=(B.grp||{})[k];if(!g||!(B.gp&&B.gp[g]&&B.gp[g].t==='hafen'))continue;const o=G[g]=G[g]||{id:g,ok:true,bay:[]};if(i==='see')o.bay.push(c)}
 for(const k of site.cells){const g=(B.grp||{})[k];if(g&&G[g])G[g].ok=false}
 return {wat,N:B.n||12,ports:Object.values(G).filter(o=>o.ok&&o.bay.length),fleet:B.sf||''};
}
// ---------- Städte der Geschwister verbinden ----------
// Beide Kinder müssen zustimmen. Alles steht in der eigenen Stadt und läuft mit ihr über den Stadt-Abgleich:
//   vl = {c: Stadt des anderen Kinds, t: Zeit} = Anfrage,  vl = {c, r: Zeit der Anfrage} = Zusage auf diese Anfrage,
//   vn = Zeit der Anfrage, zu der dieses Kind Nein gesagt oder die es später getrennt hat.
// Jedes Kind ändert nur seine eigene Stadt. Die Fahrten selbst werden nicht gespeichert, Münzen nie übertragen.
const otherKid=n=>(KIDS.find(k=>k.name!==n)||{}).name,KCOL=['#1e88e5','#8e24aa'],kCol=n=>KCOL[Math.max(0,KIDS.findIndex(k=>k.name===n))%2];
const cityOf=(n,id)=>lib(n).find(x=>x.city&&x.id===id);
// Zustand der eigenen Stadt: st = '' | 'wait' | 'on' | 'no', X = andere Stadt
function linkState(n,B){
 const o=otherKid(n),v=B.vl,X=o&&v?cityOf(o,v.c):null;if(!X)return {st:'',o};
 const w=X.vl&&X.vl.c===B.id?X.vl:null;
 if(v.t)return {o,X,st:w&&(w.r===v.t||w.t)?'on':X.vn===v.t?'no':'wait'};
 return w&&w.t&&w.t===v.r?{o,X,st:'on'}:{st:'',o};
}
// Offene Anfragen des anderen Kinds an diese Stadt
const linkAsks=(n,B)=>{const o=otherKid(n);return o?lib(o).filter(X=>X.city&&X.vl&&X.vl.t&&X.vl.c===B.id&&B.vn!==X.vl.t&&!(B.vl&&B.vl.c===X.id&&(B.vl.t||B.vl.r===X.vl.t))):[]};
const READY=new WeakMap();
function linkReady(X){const g=siteOf(X).sig,r=READY.get(X);if(r&&r.t===X.t&&r.g===g)return r.v;const v=Bahn.ready(bahnNet(X,siteOf(X)));v.ship=Schiff.ready(seeNet(X,siteOf(X)));READY.set(X,{t:X.t,g,v});return v}
// Für die Fahrt: Name, Farben und was in der anderen Stadt ankommen kann. Beim Besuch heißt die Stadt "v"+Kennung.
function linkInfo(B){
 if(!B.city)return null;
 for(const k of KIDS){const R=lib(k.name).find(x=>x.id===B.id||'v'+x.id===B.id);if(!R)continue;
  if(!R.vl)return null;const L=linkState(k.name,R);if(L.st!=='on')return null;
  const v=linkReady(L.X);return {name:L.X.name,own:kCol(k.name),col:kCol(L.o),train:v.train,plane:v.plane,ship:v.ship,fleet:L.X.sf||'',fast:L.X.sz===1,sig:[L.X.sz===1,L.X.id,L.X.name,v.train,v.plane,v.ship,L.X.sf||''].join('|')}}
 return null;
}
// Kasten unter der Stadt: anfragen, Ja oder Nein sagen, trennen. done speichert und zeichnet neu.
function linkBox(n,B,done){
 const L=linkState(n,B),o=L.o,out=[];if(!o)return out;
 const card=(...c)=>h('div',{className:'mcardx bwlink'},...c),p=(t,b)=>h('p',{textContent:t,style:b?'font-weight:700':''}),row=(...b)=>{const r=h('div',{className:'subj'},...b);r.style.marginTop='8px';return r};
 for(const X of linkAsks(n,B))out.push(card(p(`🔗 ${o} möchte „${X.name}“ mit deiner Stadt „${B.name}“ verbinden.`,1),p('Dann reisen Züge, Flugzeuge und Schiffe zwischen euren Städten. Möchtest du das?'+(L.st==='on'?` Die Verbindung mit „${L.X.name}“ endet dann.`:'')),
  row(btn('Ja, verbinden',()=>{B.vl={c:X.id,r:X.vl.t};delete B.vn;done()},'pri'),btn('Nein',()=>{B.vn=X.vl.t;done()}))));
 if(L.st==='on'){const a=linkReady(B),b=linkReady(L.X),X=L.X;
  const line=(i,k,go1,own,his)=>p(a[k]&&b[k]?`✅ ${i} ${go1}`:`⬜ ${i} ${a[k]?his:own}`);
  out.push(card(p(`🔗 Verbunden mit „${X.name}“ von ${o}`,1),
   line('🚆','train','Züge fahren hin und her.','Lege Gleise von deinem Bahnhof gerade bis zum Rand deiner Stadt. Dort entsteht ein Tunnel.',`In „${X.name}“ fehlt noch ein Bahnhof mit Gleisen bis zum Rand.`),
   line('✈️','plane','Flugzeuge fliegen hin und her.','Baue einen Flughafen in deiner Stadt.',`In „${X.name}“ fehlt noch ein Flughafen.`),
   line('🚢','ship','Schiffe fahren hin und her.','Baue einen Hafen und lege Wasser von dort bis zum Rand deiner Stadt.',`In „${X.name}“ fehlt noch ein Hafen mit Wasser bis zum Rand.`),
   row(btn('✂️ Verbindung trennen',()=>{if(B.vl.r)B.vn=B.vl.r;else if(X.vl.t)B.vn=X.vl.t;delete B.vl;done()}))),sendBox(n,B,L,done));
 }else if(L.st==='wait')out.push(card(p(`⏳ Du hast ${o} gefragt, ob ihr eure Städte verbindet.`,1),p(`${o} muss noch Ja sagen. Das geht in der Stadt „${L.X.name}“.`),row(btn('Anfrage zurücknehmen',()=>{delete B.vl;done()}))));
 else if(L.st==='no')out.push(card(p(`${o} möchte die Städte gerade nicht verbinden.`,1),row(btn('OK',()=>{delete B.vl;done()}))));
 else if(!out.length){const cs=lib(o).filter(x=>x.city&&!Mond.ist(x));
  if(S.lnk)out.push(card(p(cs.length?`Mit welcher Stadt von ${o} möchtest du „${B.name}“ verbinden?`:`${o} hat noch keine Stadt.`,1),
   ...cs.map(X=>{const b=btn('🏙️ '+X.name,()=>{B.vl={c:X.id,t:Date.now()};S.lnk=false;done()});b.style.cssText='width:100%;margin-top:6px';return b}),row(btn('Abbrechen',()=>{S.lnk=false;render()}))));
  else out.push(btn(`🔗 Mit einer Stadt von ${o} verbinden`,()=>{S.lnk=true;render()},'bwland'))}
 return out;
}
// ---------- Räuber und Hilfe zwischen verbundenen Städten ----------
// Wie bei der Verbindung ändert jedes Kind nur seine eigene Stadt:
//   rs = {i: Zeit, c: Stadt des anderen Kinds, l: Verbindung, d: Tag, g: Stand des Eltern-Schalters, k: welcher (raeuber.js)} = losgeschickter Räuber,
//   rv = {i: welcher Räuber, h: versteckte Münzen, q: richtige Antworten, e: 0 da, 1 gefangen, 2 vertrieben, k: welcher} = Räuber in dieser Stadt,
//   rg = Tag, an dem zuletzt der schlimmste Räuber losgeschickt wurde (höchstens einmal in 7 Tagen),
//   hs = {pol|fw: {i, c, l}} = losgeschickte Hilfe,  hv = {pol|fw: i} = zuletzt verbrauchte Hilfe.
// Versteckte Münzen bleiben in der Stadtkasse (BS.coin) und sind nur gesperrt. Deshalb können sie nie verloren gehen oder
// doppelt zurückkommen: Ist der Räuber gefangen, die Verbindung getrennt oder der Räuber ausgeschaltet, gilt die Sperre nicht mehr.
const HELP=['pol','fw'],HTXT={pol:['🚓','Polizei','den nächsten Räuber'],fw:['🚒','Feuerwehr','das nächste Feuer']};
const linkKey=(B,X)=>Math.max(...[B,X].map(Y=>(Y.vl&&(Y.vl.t||Y.vl.r))||0));
const robOff=()=>!!window.motRob&&motRob.off(),robGen=()=>window.motRob?motRob.gen():0;
// Räuber aus Stadt A, der in der verbundenen Stadt V noch frei ist
const robLive=(A,V)=>{const x=A.rs;return !!x&&!robOff()&&x.c===V.id&&x.l===linkKey(A,V)&&x.g>=robGen()&&!(V.rv&&V.rv.i===x.i&&V.rv.e)};
// Räuber in der eigenen Stadt B: {X, o, rs, rv}; rv fehlt, bis das Kind ihn bemerkt hat
function robIn(n,B){
 if(!B.city||!B.vl)return null;const L=linkState(n,B);if(L.st!=='on'||!robLive(L.X,B))return null;
 const k=L.X.rs.k||'s';return {X:L.X,o:L.o,rs:L.X.rs,k,name:Raub.art(k).name,rv:B.rv&&B.rv.i===L.X.rs.i?B.rv:null};
}
const robAll=n=>lib(n).map(B=>[B,robIn(n,B)]).filter(a=>a[1]);
function hidden(n){return Math.min(coins(n),robAll(n).reduce((a,[,R])=>a+(R.rv?R.rv.h:0),0))}
// Räuber kommt an: Erst wenn das Kind seine Seite oder Stadt öffnet, sind Münzen versteckt (zusammen nie mehr als die Höchstzahl des Räubers)
function robSee(n){
 let ch=false;for(const [B,R] of robAll(n))if(!R.rv){B.rv={i:R.rs.i,h:Math.max(0,Math.min(Raub.art(R.k).max-hidden(n),cash(n))),q:0,e:0,k:R.k};ch=true}
 if(ch)saveB();
}
const ROBMSG={};
const robNote=n=>{const a=ROBMSG[n]||[];delete ROBMSG[n];return a};
const backTxt=h=>h>1?` Alle ${h} versteckten Münzen sind wieder da.`:h?' Die versteckte Münze ist wieder da.':'';
const robHid=(n,R)=>Math.min(R.rv?R.rv.h:0,coins(n));
// Räuber ist weg: e = 1 gefangen, 2 durch richtige Antworten vertrieben. Gibt den Satz zu den Münzen zurück.
function robDone(n,B,R,e){const t=(e===1?Haus.fangen(B,dstr(new Date()),siteOf(B),R.k):'')+backTxt(robHid(n,R));B.rv=Object.assign({},R.rv,{e});return t}
function robQuiz(n){
 for(const [B,R] of robAll(n)){if(!R.rv)continue;B.rv=Object.assign({},R.rv,{q:R.rv.q+1});R.rv=B.rv;
  if(B.rv.q>=Raub.art(R.k).q)(ROBMSG[n]=ROBMSG[n]||[]).push(`🎉 Du hast ${R.name} aus „${B.name}“ vertrieben!`+robDone(n,B,R,2))}
}
// Wartende Hilfe aus der verbundenen Stadt: {i, X, o}
function helpIn(n,B,k){
 if(!B.vl)return null;const L=linkState(n,B);if(L.st!=='on')return null;const x=(L.X.hs||{})[k];
 return x&&x.c===B.id&&x.l===linkKey(B,L.X)&&(B.hv||{})[k]!==x.i?{i:x.i,X:L.X,o:L.o}:null;
}
const useHelp=(B,k,H)=>{B.hv=Object.assign({},B.hv,{[k]:H.i})};
// Hinweis für das Kind auf seiner Seite und in der Bauwelt, in der offenen Stadt (short) nur eine Zeile
window.bwRobbed=function(n,short){
 robSee(n);const out=robNote(n).map(t=>h('div',{className:'fb ok',role:'status',textContent:t}));
 for(const [B,R] of robAll(n)){const c=robHid(n,R),q=Math.max(1,Raub.art(R.k).q-R.rv.q),pol=census(B).c.polizei||helpIn(n,B,'pol');
  if(short){if(short===B)out.push(h('div',{className:'bwev',textContent:`🦹 ${c?`${muenzen(c)} ${c>1?'sind':'ist'} versteckt.`:`${R.name} hat keine Münzen gefunden.`} Löse noch ${q} neue ${q>1?'Fragen':'Frage'} richtig, dann läuft er weg.`}));continue}
  out.push(h('div',{className:'mcardx bwrob',role:'status',style:'border-color:var(--star)'},Raub.bild(R.k,72),
   h('p',{style:'font-weight:700',textContent:`🦹 ${R.name} ist in „${B.name}“!`}),
   h('p',{textContent:`${R.o} hat den Räuber aus „${R.X.name}“ geschickt. `+(c?`Er hat ${muenzen(c)} versteckt.`:'Er hat keine Münzen gefunden.')}),
   h('p',{textContent:`Löse noch ${q} neue ${q>1?'Fragen':'Frage'} richtig, dann läuft er weg${c?' und du bekommst alles zurück':''}.`}),
   h('p',{textContent:pol?'🚓 Die Polizei fängt ihn auch, sobald du deine Stadt öffnest.':`🚓 Auch eine Polizeiwache fängt ihn. Oder ${R.o} schickt dir die Polizei.`})))}
 return out;
};
// Kasten in der eigenen Stadt: Räuber und Hilfe in die verbundene Stadt schicken
function sendBox(n,B,L,done){
 const X=L.X,o=L.o,l=linkKey(B,X),p=(t,b)=>h('p',{textContent:t,style:b?'font-weight:700':''}),row=(...b)=>{const r=h('div',{className:'subj'},...b);r.style.marginTop='8px';for(const x of b)x.style.flex='1';return r};
 const box=h('div',{className:'mcardx bwlink'},p(`📨 In die Stadt von ${o} schicken`,1)),stamp=x=>Math.max(Date.now(),((x&&x.i)||0)+1);
 for(const k of HELP){const x=(B.hs||{})[k],[e,name]=HTXT[k];if(x&&x.c===X.id&&x.l===l)box.append(p((X.hv||{})[k]===x.i?`✅ ${e} Deine ${name} hat in „${X.name}“ geholfen!`:`${e} Deine ${name} wartet in „${X.name}“ auf ${HTXT[k][2]}.`))}
 if(Object.keys(X.dmg||{}).some(k=>X.b[k]))box.append(p(`🔥 In „${X.name}“ ist etwas kaputt. Deine Feuerwehr kann es reparieren.`));
 const free=HELP.filter(k=>{const x=(B.hs||{})[k];return !x||x.c!==X.id||x.l!==l||(X.hv||{})[k]===x.i});
 if(free.length)box.append(row(...free.map(k=>btn(`${HTXT[k][0]} ${HTXT[k][1]} schicken`,()=>{B.hs=Object.assign({},B.hs,{[k]:{i:stamp((B.hs||{})[k]),c:X.id,l}});done()}))));
 if(robOff())return box;
 const t=dstr(new Date()),mine=B.rs&&B.rs.c===X.id&&B.rs.l===l?B.rs:null,out=lib(n).find(A=>{const M=A.vl?linkState(n,A):{};return M.st==='on'&&robLive(A,M.X)}),today=lib(n).some(A=>A.rs&&A.rs.d===t);
 const nm=x=>Raub.art(x.k).name;
 if(out)box.append(p(`🦹 ${nm(out.rs)} ist in „${linkState(n,out).X.name}“ unterwegs.`));
 else if(mine&&X.rv&&X.rv.i===mine.i)box.append(p(X.rv.e===1?`🚓 ${nm(mine)} wurde von der Polizei gefangen.`:`🎉 ${o} hat ${nm(mine)} mit richtigen Antworten vertrieben.`));
 // Räuber aussuchen: antippen zeigt, was er kann
 box.append(h('p',{style:'font-weight:700;margin-top:10px',textContent:'🦹 Räuber'}));
 const pick=h('div',{className:'bwraub'});for(const k of Raub.IDS){const a=Raub.art(k),b=btn('',()=>{S.rcf=S.rcf===k?false:k;render()},S.rcf===k?'on':'');b.append(Raub.bild(k,76),h('b',{textContent:a.name}),h('small',{className:'mut',textContent:`bis ${muenzen(a.max)}`}));b.setAttribute('aria-pressed',S.rcf===k?'true':'false');pick.append(b)}
 box.append(pick);
 const k=S.rcf;if(!k){if(today&&!out)box.append(h('p',{className:'mut',textContent:'Heute hast du schon einen Räuber geschickt. Morgen geht es wieder.'}));return box}
 const a=Raub.art(k),wait=a.week?robWeek(n):0;
 box.append(p(a.txt),p(`Er versteckt bis zu ${muenzen(a.max)}, bis die Polizei ihn fängt oder ${o} ${a.q} neue Fragen richtig löst. Dann bekommt ${o} alle zurück. Du bekommst keine Münzen dafür.`));
 const no=out?'Dein Räuber ist noch unterwegs.':today?'Heute hast du schon einen Räuber geschickt. Morgen geht es wieder.':wait?`${a.name} kommt nur einmal in der Woche. Noch ${wait} Tag${wait>1?'e':''}.`:'';
 if(no)box.append(h('p',{className:'mut',textContent:no}));
 box.append(row(...(no?[]:[btn('Losschicken',()=>{S.rcf=false;B.rs={i:stamp(B.rs),c:X.id,l,d:t,g:robGen(),k};if(a.week)B.rg=t;done()},'pri')]),btn(no?'OK':'Abbrechen',()=>{S.rcf=false;render()})));
 return box;
}
// Tage, bis das Kind den schlimmsten Räuber wieder schicken darf (0 = jetzt)
function robWeek(n){const last=lib(n).reduce((a,A)=>A.rg>a?A.rg:a,'');return last?Math.max(0,Math.min(7,7-Math.round((new Date(dstr(new Date()))-new Date(last))/864e5))):0}
// Fahrzeug aus der anderen Stadt: fährt vom Stadtrand über die Straßen bis zum Ziel. null = keine passende Straße
// src = [x,y]: nicht am Stadtrand losfahren, sondern an der Straße neben diesem Feld
function guestTo(B,kind,tx,ty,label,src){
 const R=simOf(B).road||new Set(),flat=(x,y,z)=>!z&&!partAt(B,x,y,z)[0].hb;   // Start und Ziel nie auf Rampen oder Brücken
 let to=null,bd=1e9;for(const k of R){const c=k.split(',').map(Number),d=Math.abs(c[0]-tx)+Math.abs(c[1]-ty);if(!c[2]&&B.b[k]==='strasse'&&d<bd){bd=d;to=c}}
 if(!to)return null;
 const from=new Map([[to.join(),null]]),q=[[to,0]],n=B.n||CITYN;let best=null,bs=1e9;
 for(const [c,d] of q){const [x,y,z]=c,sc=src?Math.abs(x-src[0])+Math.abs(y-src[1]):3*Math.min(x,y,n-1-x,n-1-y)+Math.abs(d-12);if(d>1&&flat(x,y,z)&&sc<bs){bs=sc;best=c}
  for(let i=0;i<4;i++){const l=hop(B,R,x,y,z,i);if(l===null)continue;const j=[x+DIRV[i][0],y+DIRV[i][1],l];if(!from.has(j.join())){from.set(j.join(),c);q.push([j,d+1])}}}
 if(!best)return null;
 const path=[];for(let c=best;c;c=from.get(c.join()))path.push(c);
 const g={k:kind,path,u:0,v:Math.max(3,path.length/5),label,d:0,x:0,y:0};guestStep(B,g,0,new Set());return simOf(B).guest=g;
}
// Gibt false zurück, wenn das Fahrzeug wieder weggefahren ist
function guestStep(B,g,dt,shut){
 const P=g.path,m=P.length-1,cell=i=>P[Math.max(0,Math.min(m,i))].slice(0,2).join(),i0=Math.round(g.u),nx=i0+(g.back?-1:1);
 if(!(shut.has(cell(nx))&&!shut.has(cell(i0))))g.u=Math.max(0,Math.min(m,g.u+(g.back?-1:1)*g.v*dt));
 if(g.back&&g.u<=0)return false;if(g.u>=m)g.at=1;
 const i=Math.min(m-1,Math.floor(g.u)),f=g.u-i,[ax,ay,al]=P[i],[bx,by,bl]=P[i+1],e=DIRV.findIndex(([a,b])=>a===bx-ax&&b===by-ay);g.d=g.back?(e+2)%4:e;
 g.z=DEF.strasse.hh+climbH(B,{fx:ax,fy:ay,l:al,tx:bx,ty:by,tl:bl,p:f,d:e});
 const [dx,dy]=DIRV[g.d];g.x=ax+.5+(bx-ax)*f-dy*.17;g.y=ay+.5+(by-ay)*f+dx*.17;return true;
}
// ---------- Post zwischen verbundenen Städten ----------
// Aussehen der Karten: post.js. Jedes Kind ändert wieder nur seine eigene Stadt:
//   po = [{i: Nummer (Zeit), c: Stadt des anderen Kinds, d: Tag, k: Code für Bild, Gruß und Sticker}] = verschickte Karten,
//   pi = [{i, c: aus welcher Stadt, k}] = gelesene Karten (Album). Eine Karte ist neu, solange ihre Nummer nicht in pi steht.
// So kommt jede Karte genau einmal an, auch mit mehreren Geräten oder ohne Internet, und es braucht keinen neuen Worker.
let MAILP=1;
const MAILD=5,MAILW=15,MAILA=30;   // Porto, Karten am Tag, höchstens ungelesene Karten beim anderen Kind, Karten im Album
const mailOff=()=>!!window.motPost&&motPost.off();
const hasPost=B=>!!census(B).c.postamt;
const VIA=[['train','🚆','mit dem Zug'],['plane','✈️','mit dem Flugzeug'],['ship','🚢','mit dem Schiff']];   // Schiff: sobald es den Hafen gibt (linkReady().ship)
// Womit reist Karte i? Beide Städte haben dafür immer dieselbe Antwort. Ohne Bahn, Flughafen und Hafen fährt das Postauto durch.
function mailVia(B,X,i){const a=linkReady(B),b=linkReady(X),v=VIA.filter(([k])=>a[k]&&b[k]);return v.length?v[i%v.length]:['','🚚','mit dem Postauto']}
const isRead=(X,i)=>(X.pi||[]).some(q=>q.i===i);
// Neue Karten für Stadt B: {X, o, L: Karten}. null = keine Verbindung
function mailIn(n,B){
 if(!B.city||!B.vl||mailOff())return null;const L=linkState(n,B);if(L.st!=='on')return null;
 return {X:L.X,o:L.o,L:hasPost(B)?(L.X.po||[]).filter(q=>q.c===B.id&&Post.ok(q.k)&&!isRead(B,q.i)):[]};
}
const mailNew=(n,B)=>{const M=mailIn(n,B);return M?M.L.length:0};
const mailToday=n=>{const t=dstr(new Date());return lib(n).reduce((a,B)=>a+(B.po||[]).filter(q=>q.d===t).length,0)};
// Karte öffnen: ins Album legen. Aus dem Album fällt nur, was auch beim Absender schon weggeräumt ist.
function mailOpen(n,B,X,q){
 if(isRead(B,q.i))return;const e={i:q.i,c:X.id,k:q.k},L=[...(B.pi||[]),e],keep=new Set((X.po||[]).map(p=>p.i));
 B.pi=L.filter((p,j)=>j>=L.length-MAILA||keep.has(p.i));mailLog(n,B,'pi',e);saveB();
}
// Warum geht gerade keine Karte? '' = es geht
function mailStop(n,B,L){
 const o=L.o,X=L.X;
 if(mailOff())return 'Die Post macht gerade Pause.';
 if(L.st!=='on')return 'Verbinde deine Stadt zuerst mit der Stadt vom anderen Kind. Das geht unter deiner Stadt.';
 if(!hasPost(B))return 'Deine Stadt braucht ein Postamt, das keine Baustelle ist.';
 if(!hasPost(X))return `In „${X.name}“ fehlt noch ein Postamt. Sag ${o} Bescheid!`;
 if(mailToday(n)>=MAILD)return `Heute hast du schon ${MAILD} Karten verschickt. Morgen geht es weiter.`;
 if((B.po||[]).filter(q=>q.c===X.id&&!isRead(X,q.i)).length>=MAILW)return `Der Briefkasten in „${X.name}“ ist voll. ${o} muss erst Karten lesen.`;
 if(cash(n)<MAILP)return `Das Porto kostet 🪙 ${MAILP}. Beantworte eine Frage, dann hast du wieder Münzen!`;
 return '';
}
// Karte verschicken. Gelesene Karten von früheren Tagen werden dabei weggeräumt, damit die Stadt klein bleibt.
function mailSend(n,B,X,k){
 const t=dstr(new Date()),L=B.po||[],i=Math.max(Date.now(),...L.map(q=>q.i+1)),e={i,c:X.id,d:t,k};
 B.po=[...L.filter(q=>q.d===t||q.c===X.id&&!isRead(X,q.i)),e];
 mailLog(n,B,'po',e);addCoin(n,-MAILP);saveB();return i;
}
// Laden zwei Geräte desselben Kinds im selben Moment hoch, gewinnt ein Stand und die Post des anderen fehlt. Deshalb merkt sich
// jedes Gerät seine eigene Post (BS.mj, bleibt lokal) und trägt sie nach dem Abgleich nach. Das Porto fehlte in dem Stand auch.
const mailLog=(n,B,w,q)=>{const J=BS.mj=BS.mj||{},t=dstr(new Date());J[n]=(J[n]||[]).filter(e=>e.w==='pi'||e.q.d===t).slice(-40);J[n].push({w,b:B.id,q})};
function mailKeep(n){
 const t=dstr(new Date());
 for(const {w,b,q} of (BS.mj||{})[n]||[]){const B=cityOf(n,b);if(!B||(B[w]||[]).some(x=>x.i===q.i))continue;
  if(w==='po'){if(q.d!==t)continue;addCoin(n,-MAILP)}   // Karten von heute räumt niemand weg
  else{const X=cityOf(otherKid(n),q.c);if(!X||!(X.po||[]).some(x=>x.i===q.i))continue}
  B[w]=[...(B[w]||[]),q].sort((x,y)=>x.i-y.i)}
}
const MD={};   // je Stadt: angefangene Karte, gerade geöffnete oder verschickte Karte (nur in dieser Sitzung)
const mdOf=B=>MD[B.id]=MD[B.id]||{p:'stadt',t:'gruss',s:[]};
const openPost=(n,B)=>go({view:'post',cl:S.cl,who:n,bid:B.id});
const cards=c=>c>1?`${c} neue Postkarten`:'eine neue Postkarte';
// Hinweis auf der Kinderseite und in „Meine Bauwelt“
window.bwMail=n=>lib(n).filter(B=>mailNew(n,B)).map(B=>btn(`📬 Du hast ${cards(mailNew(n,B))} in „${B.name}“! Ansehen ▶`,()=>openPost(n,B),'bwland'));
// Knopf unter der offenen Stadt
function mailBox(n,B){
 if(mailOff())return [];const c=mailNew(n,B);if(c)return [btn(`📬 Du hast ${cards(c)}! Ansehen ▶`,()=>openPost(n,B),'bwland')];
 return hasPost(B)?[btn('📮 Zum Postamt',()=>openPost(n,B),'bwland')]:[];
}
// Straßenfahrt des Postautos: bei Zug, Flugzeug oder Schiff zwischen Postamt und Bahnhof, Flughafen oder Hafen, sonst bis zum Stadtrand
function mailCar(B,via,out,label){
 const sm=simOf(B),at=id=>{const k=Object.keys(B.b).find(q=>parseB(B.b[q])[0]===id);return k&&k.split(',').map(Number)},P=at('postkasten')||at('postamt');if(!P||!sm.road||!sm.road.size)return null;
 const net=via&&bahnNet(B,siteOf(B)),H=via==='train'?(net.stations[0]||[])[0]:via==='plane'?(net.ports[0]||{apron:[]}).apron[0]:via==='ship'?at('kran'):null;
 let g=null;if(H)g=out?guestTo(B,'post',H[0],H[1],label,P):guestTo(B,'post',P[0],P[1],label,H);
 if(!g){g=guestTo(B,'post',P[0],P[1],label);if(g&&out){g.u=g.path.length-1;g.back=1}}
 if(g)g.v=Math.max(2,g.path.length/6);return g;
}
// Läuft in der offenen Stadt mit: Umschlag über dem Briefkasten, Postauto bringt neue Karten und holt verschickte ab
function mailTick(n,B,ts,say){
 const D=mdOf(B),sm=simOf(B);if(ts&&ts<D.at)return;D.at=ts+500;
 const M=mailIn(n,B),L=M?M.L:[],k=L.length?Object.keys(B.b).find(q=>B.b[q]==='postkasten'):null;
 if(!k)sm.mail=null;else{const [x,y,z]=k.split(',').map(Number);sm.mail={k:'mail',x:x+.5,y:y+.5,z:z+1,d:0}}
 const top=L.length?L[L.length-1].i:0;
 if(top>(D.seen||0)){D.seen=top;D.car={i:top,X:M.X};say(`📬 Post aus „${M.X.name}“! ${L.length>1?L.length+' Karten liegen':'Eine Karte liegt'} im Briefkasten.`)}
 if(D.van){if(D.van.at&&!D.van.back){D.ta=D.ta||ts;if(ts-D.ta>1200)D.van.back=1}if(sm.guest!==D.van){D.van=null;D.ta=0}return}
 // Polizei und Feuerwehr aus der anderen Stadt haben Vorfahrt
 if(!ts||!sm.road||sm.guest||(ED&&ED.ev&&ED.ev.help))return;
 const j=D.car||D.out;if(!j)return;const out=!D.car;if(out)D.out=null;else D.car=null;
 D.van=mailCar(B,mailVia(B,j.X,j.i)[0],out,(out?'nach ':'aus ')+j.X.name);
}
// Postamt: neue Karten lesen, eine Karte schreiben, Album ansehen
window.bwPostRender=function(app){
 const n=kidName(),get=()=>lib(n).find(x=>x.id===S.bid&&x.city),B=get();if(!B){go({view:'bauwelt',cl:S.cl,who:n});return}
 const D=mdOf(B),L=linkState(n,B),M=mailIn(n,B),p=(t,c)=>h('p',{className:c||'',textContent:t}),h2=t=>h('h2',{textContent:t,style:'font-size:1.2rem;margin:20px 0 4px'});
 const card=(k,c)=>{const d=h('div',{className:'pcard'+(c||'')});d.innerHTML=Post.svg(k);return d};
 app.append(btn('← Zur Stadt',()=>{D.open=D.sent=null;go({view:'bau',cl:S.cl,who:n,bid:B.id})}),h('h1',{textContent:'📮 Postamt'}));
 cityPull();
 if(mailOff()){app.append(p('Die Post macht gerade Pause.','mut'));return}
 // Neue Karten: Umschlag antippen
 const N0=M?M.L:[];
 if(D.open){app.append(h2(`💌 Karte aus „${D.open.from}“`),card(D.open.k,D.open.fresh?' new':''));D.open.fresh=0}
 if(N0.length){const b=h('button',{type:'button',className:'penv',onclick:()=>{const B2=get(),m=B2&&mailIn(n,B2),q=m&&m.L[0];if(!q){render();return}mailOpen(n,B2,m.X,q);D.sent=null;D.open={k:q.k,from:m.X.name,fresh:1};render()}});
  b.innerHTML=Post.envelope();b.setAttribute('aria-label','Umschlag öffnen');app.append(p(`📬 Du hast ${cards(N0.length)} von ${M.o}. Tippe auf den Umschlag!`,'stars'),b)}
 // Gerade verschickt: Reise zeigen
 if(D.sent){const w=h('div',{className:'pway'},h('span',{textContent:'🏙️'}),h('i',{textContent:D.sent.via[1]+'✉️'}),h('span',{textContent:'🏘️'}));w.setAttribute('aria-hidden','true');
  app.append(h('div',{className:'fb ok',role:'status'},p(`✉️ Abgeschickt! Deine Karte reist ${D.sent.via[2]} nach „${D.sent.to}“.`),w))}
 // Schreiben
 app.append(h2('✏️ Postkarte schreiben'));
 const stop=mailStop(n,B,L);
 if(stop)app.append(h('div',{className:'mcardx',role:'status'},p(stop)));
 else{
  const code=()=>Post.code(D.p,D.t,D.s),pv=h('div',{className:'pcard'}),left=MAILD-mailToday(n);
  const grid=(c,O,lab,on,tap)=>{const g=h('div',{className:'pgrid '+c}),bs=[];const up=()=>bs.forEach(([k,b])=>{b.classList.toggle('on',on(k));b.setAttribute('aria-pressed',String(on(k)))});
   for(const k of Object.keys(O)){const b=btn('',()=>{tap(k);up();show()});lab(b,k);bs.push([k,b]);g.append(b)}up();return g};
  const show=()=>{pv.innerHTML=Post.svg(code())};show();
  const send=btn(`✉️ Abschicken · 🪙 ${MAILP}`,()=>{const B2=get(),L2=B2&&linkState(n,B2);if(!B2||mailStop(n,B2,L2)){render();return}
   const i=mailSend(n,B2,L2.X,code());D.sent={via:mailVia(B2,L2.X,i),to:L2.X.name};D.out={i,X:L2.X};D.open=null;D.s=[];render();window.scrollTo(0,0)},'pri');send.style.width='100%';
  app.append(pv,p('1. Bild'),grid('',Post.PICS,(b,k)=>{b.innerHTML=Post.pic(k);b.append(h('span',{textContent:Post.PICS[k][0]}))},k=>D.p===k,k=>{D.p=k}),
   p('2. Gruß'),grid('t',Post.TXT,(b,k)=>{b.textContent=Post.TXT[k]},k=>D.t===k,k=>{D.t=k}),
   p(`3. Sticker (bis zu ${Post.MAXS})`),grid('s',Post.STI,(b,k)=>{b.textContent=Post.STI[k]},k=>D.s.includes(k),k=>{D.s=D.s.includes(k)?D.s.filter(x=>x!==k):[...D.s,k].slice(-Post.MAXS)}),
   send,p(`An ${L.o} in „${L.X.name}“. Du hast 🪙 ${muenzen(cash(n))}. Heute ${left>1?`gehen noch ${left} Karten`:'geht noch eine Karte'}.`,'mut'));
 }
 // Album
 const nameOf=c=>{const X=cityOf(L.o,c);return X?`aus „${X.name}“`:'aus einer alten Stadt'},alb=(t,a)=>{if(a.length)app.append(h2(t),h('div',{className:'palb'},...a.map(([k,s])=>h('div',{},card(k),h('small',{className:'mut',textContent:s})))))};
 alb('📖 Mein Album',(B.pi||[]).slice(-MAILA).reverse().map(q=>[q.k,nameOf(q.c)]));
 if(L.st==='on')alb('📤 Verschickt',(B.po||[]).filter(q=>q.c===L.X.id).slice(-10).reverse().map(q=>[q.k,isRead(L.X,q.i)?'✅ gelesen':'✉️ noch nicht gelesen']));
};
// Hinweis in „Meine Bauwelt“, wenn das andere Kind gefragt hat
const linkNews=n=>lib(n).filter(B=>B.city&&linkAsks(n,B).length);
// Neuigkeiten des anderen Kinds holen: nur lesen, höchstens einmal pro Minute
let pullAt=0;const cityPull=()=>{if(sync&&SYNC_URL&&Date.now()-pullAt>60e3&&!KIDS.some(k=>cityDirty(k.name))){pullAt=Date.now();setTimeout(citySync,200)}};
// Weiter in Richtung d: Ebene (z) des nächsten Felds oder null. Auf Rampen und Brücken muss die Höhe am Übergang passen
const partAt=(B,x,y,z)=>{const [id,o]=parseB(B.b[x+','+y+','+z]||'');return [DEF[id]||{},o]};
const edgeH=(a,z,w)=>a[0].hb?port(a[0],a[1],w):z;
function hop(B,set,x,y,z,d){
 const h=edgeH(partAt(B,x,y,z),z,d),u=x+DIRV[d][0],v=y+DIRV[d][1];if(h===null)return null;
 for(const q of [z,z-1,z+1])if(set.has(u+','+v+','+q)&&edgeH(partAt(B,u,v,q),q,(d+2)%4)===h)return q;
 return null;
}
// Höhe unterwegs zwischen zwei Feldmitten
function climbH(B,m){
 const a=partAt(B,m.fx,m.fy,m.l),b=partAt(B,m.tx,m.ty,m.tl);if(!a[0].hb&&!b[0].hb)return m.l;
 const c=q=>q[0].hb?midH(q[0]):0,e=edgeH(a,m.l,m.d),t=m.p*2;if(m.fx===m.tx&&m.fy===m.ty||e===null)return c(a);
 return t<1?c(a)+(e-c(a))*t:e+(c(b)-e)*(t-1);
}
// Felder für einen Räuber in einer Stadt ohne Straßen und Wege: freie Wiese, in einer ganz vollgebauten Stadt die Dächer
function wiese(B){
 const n=B.n||CITYN,frei=(x,y,z)=>{const k=x+','+y+','+z;return !B.b[k]&&!(B.f&&B.f[k])},gras=new Set(),dach=new Set();
 for(let x=0;x<n;x++)for(let y=0;y<n;y++){if(frei(x,y,0)){gras.add(x+','+y+',0');continue}let z=HMAX;while(frei(x,y,z-1))z--;dach.add(x+','+y+','+z)}
 return gras.size?gras:dach;
}
// figs: eigene Bausteinfiguren (höchstens 6), die auf Gehwegen (sonst am Straßenrand) herumlaufen
function simStep(B,dt,figs){
 let sm=SIM.get(B.id);if(!sm){sm={mov:[],sig:''};SIM.set(B.id,sm)}
 // Straßen und Wege nur neu suchen, wenn sich an der Stadt etwas geändert hat
 const site=siteOf(B),link=linkInfo(B),same=sm.B===B&&sm.bt===B.t&&sm.net&&sm.ssig===site.sig&&sm.lsig===(link?link.sig:''),road=same?sm.net.road:new Set(),walk=same?sm.net.walk:new Set(),C=same?sm.net.C:{};sm.B=B;sm.bt=B.t;sm.ssig=site.sig;sm.lsig=link?link.sig:'';sm.net={road,walk,C};sm.bahn=sm.bahn||{};sm.sea=sm.sea||{};if(!same){Bahn.plan(sm.bahn,Object.assign(bahnNet(B,site),{link}));Schiff.plan(sm.sea,Object.assign(seeNet(B,site),{link}))}
 const ride=Bahn.step(sm.bahn,dt,sm.sea.hold),near=sm.bahn.near,g=sm.guest;
 // Klappbrücke geht erst auf, wenn niemand mehr darauf ist
 ride.push(...Schiff.step(sm.sea,dt,k=>near.has(k)||[...sm.mov,...(sm.rb&&sm.rb.init?[sm.rb]:[]),...(sm.mt?[sm.mt]:[])].some(m=>m.fx+','+m.fy===k||m.p>=.4&&m.tx+','+m.ty===k)||!!g&&Math.floor(g.x)+','+Math.floor(g.y)===k));
 const lift=sm.sea.hold,shut=new Set([...sm.bahn.block,...sm.sea.shut]);
 if(!same)for(const k in B.b){const [x,y,z]=k.split(',').map(Number),[id]=parseB(B.b[k]);C[id]=1;const ob=B.b[x+','+y+','+(z+1)];if(ob&&!(DEF[parseB(ob)[0]]||{}).hb||(B.f&&B.f[x+','+y+','+(z+1)]))continue;if(['strasse','uebergang','bruecke','rampe1','rampe2','hoch','mondweg','inselweg'].includes(id))road.add(k);else if(id==='gehweg'||id==='mondpfad'||id==='holzweg'||id==='weg'||id==='kies')walk.add(k)}
 const kinds=[];if(Mond.ist(B)){if(road.size>=2){let i=Math.min(6,1+(Object.values(B.gp||{}).some(m=>m.t==='mo_garage')||Insel.ist(B)?1+Math.floor(road.size/16):0));while(i--)kinds.push(Insel.ist(B)?'buggy':'mobil')}}
 else if(road.size>=2){if(C.krankenhaus)kinds.push('kw');if(C.polizei)kinds.push('pol');if(C.feuerwehr)kinds.push('fw');if(C.haltestelle)kinds.push('bus');if(C.postamt)kinds.push('post');
  const n=Math.min(Math.round(8*Math.max(1,(B.n||CITYN)/CITYN)),Math.max(1,Math.floor(road.size/5)));for(let i=0;i<n;i++)kinds.push('auto')}
 if(!same)sm.kino=Kino.plan(B,site,walk);
 const nw=walk.size>=2?Math.min(Math.round(10*Math.max(1,(B.n||CITYN)/CITYN)),Math.ceil(walk.size/3)):0;
 const fset=walk.size>=2?walk:road.size>=2?road:null,FG=fset?(figs||[]).slice(-6):[];
 const sig=road.size+'|'+walk.size+'|'+kinds.join()+'|'+nw+'|'+FG.length+':'+(FG.length?JSON.stringify(FG).length:0);
 const spawn=(k,set)=>{const a=[...set],key=a[Math.floor(Math.random()*a.length)],[x,y,z]=key.split(',').map(Number),bd=partAt(B,x,y,z)[0],hb=bd.hb,hh=!bd.id?0:hb?.1:bd.hh||1;   // ohne Bauteil: direkt auf dem Boden
  return {k,fx:x,fy:y,tx:x,ty:y,l:z,tl:z,b:hh,z:(hb?midH(bd):z)+hh,p:1,d:Math.floor(Math.random()*4),sp:k==='rb'?.8:k==='geh'?.55+Math.random()*.25:k==='bus'?1:k==='auto'?1.3+Math.random()*.5:2,c:k==='auto'||k==='mobil'||k==='buggy'?COLS[Math.floor(Math.random()*COLS.length)]:k==='geh'?COLS[Math.floor(Math.random()*COLS.length)]:null,s:['#ffcc99','#e0a676','#8d5524','#f1c27d'][Math.floor(Math.random()*4)],off:k==='rb'?0:k==='geh'?(Math.random()*.5-.25):.17,ph:Math.random()*6,x:x+.5,y:y+.5}};
 if(sig!==sm.sig){sm.sig=sig;sm.mov=[...kinds.map(k=>spawn(k,road)),...Array.from({length:nw},()=>spawn('geh',walk)),
  ...FG.map(f=>Object.assign(spawn('fig',fset),{f,sp:.45+Math.random()*.2,off:fset===road?(Math.random()<.5?-.36:.36):Math.random()*.3-.15}))]}
 if(Insel.ist(B)&&B.ld)ride.push(...Insel.fahrt(sm,B,dt));
 ride.push(...Zoo.step(sm,B,site,dt,!same));
 if(!same){sm.zellen=Haus.zellen(B,site);sm.tore=Haus.tore(B,site)}
 ride.push(...Haus.haft(B,dstr(new Date()),sm.zellen));
 sm.road=road;sm.walk=walk;sm.fset=fset;let both=new Set([...road,...walk]);if(!same)sm.frei=null;if(sm.rb&&!both.size)both=sm.frei=sm.frei||wiese(B);
 if(sm.rb&&!sm.rb.init){Object.assign(sm.rb,spawn('rb',both),{init:1})}
 for(const m of sm.rb?[...sm.mov,sm.rb]:sm.mov){const set=m.k==='geh'?walk:m.k==='fig'?fset:m.k==='rb'?both:road;
  if(!set)continue;
  if(Kino.visit(m,dt,sm.kino))continue;
  if(!set.size||m.hold)continue;
  if(Haus.parken(m,dt,sm.tore))continue;
  if(m.p<.4&&shut.size&&shut.has(m.tx+','+m.ty)&&(!shut.has(m.fx+','+m.fy)||lift.has(m.tx+','+m.ty)))continue;   // Zug oder Schiff kommt: vor Bahnübergang oder Brücke warten
  m.p+=m.sp*dt;
  while(m.p>=1){m.p-=1;m.fx=m.tx;m.fy=m.ty;m.l=m.tl;
   if(!set.has(m.fx+','+m.fy+','+m.l)){Object.assign(m,spawn(m.k,set));break}
   const opts=[],to=d=>hop(B,set,m.fx,m.fy,m.l,d);for(let d=0;d<4;d++){if(d!==(m.d+2)%4&&to(d)!==null)for(let w=d===m.d?3:1;w>0;w--)opts.push(d)}
   if(!opts.length){const b=(m.d+2)%4;if(to(b)!==null)opts.push(b)}
   if(!opts.length){m.tx=m.fx;m.ty=m.fy;m.tl=m.l;m.p=0;break}
   m.d=opts[Math.floor(Math.random()*opts.length)];m.tl=to(m.d);m.tx=m.fx+DIRV[m.d][0];m.ty=m.fy+DIRV[m.d][1];
  }
  const [dx,dy]=DIRV[m.d];m.z=m.b+climbH(B,m);m.x=m.fx+.5+(m.tx-m.fx)*m.p-dy*m.off;m.y=m.fy+.5+(m.ty-m.fy)*m.p+dx*m.off;
 }
 const ma=Muell.step(B,sm,dt,road,site,{hop:(x,y,z,d)=>hop(B,road,x,y,z,d),climb:m=>climbH(B,m),wait:(to,from)=>shut.has(to)&&(!shut.has(from)||lift.has(to))});if(ma)ride.push(ma);
 if(sm.guest&&!guestStep(B,sm.guest,dt,shut))sm.guest=null;
 return [...sm.mov,...(sm.mail?[sm.mail]:[]).filter(m=>!m.weg),...(sm.rb?[sm.rb]:[]),...(sm.guest?[sm.guest]:[]),...ride];
}
// Fahrzeug zu einer Straße neben einem Ziel schicken und dort halten
function park(B,kind,tx,ty){const sm=SIM.get(B.id);if(!sm||!sm.road)return null;const m=sm.mov.find(v=>v.k===kind);if(!m)return null;
 let best=null,bd=1e9;for(const k of sm.road){if(B.b[k]!=='strasse')continue;const [x,y,z]=k.split(',').map(Number),dd=Math.abs(x-tx)+Math.abs(y-ty);if(dd<bd){bd=dd;best=[x,y,z]}}
 if(!best)return null;const [x,y,z]=best;Object.assign(m,{fx:x,fy:y,tx:x,ty:y,l:z,tl:z,b:DEF.strasse.hh,p:0,hold:1,x:x+.5,y:y+.5,z:z+(DEF.strasse.hh)});return m}
const simOf=B=>{let sm=SIM.get(B.id);if(!sm){sm={mov:[],sig:''};SIM.set(B.id,sm)}return sm};
window.bwParent=function(){
 const rob=[h('h2',{textContent:'🦹 Räuber zwischen den Städten',style:'font-size:1.2rem;margin:22px 0 0'}),
  h('p',{className:'mut',textContent:`Sind zwei Städte verbunden, kann jedes Kind einmal am Tag einen Räuber in die andere Stadt schicken. ${Raub.IDS.map(k=>{const a=Raub.art(k);return `${a.name} versteckt bis zu ${muenzen(a.max)}${a.week?' und kommt höchstens einmal in der Woche':''}`}).join(', ')}. Fängt ihn die Polizei oder löst das Kind ${Raub.art('s').q} Fragen richtig (bei ${Raub.art('g').name} ${Raub.art('g').q}), ist er weg. Dann sind alle Münzen wieder da. Das andere Kind bekommt nie Münzen dafür. Beim Ausschalten sind versteckte Münzen sofort zurück. Polizei und Feuerwehr zur Hilfe schicken geht immer.`}),
  h('div',{className:'list',style:'margin-top:4px'},btn(robOff()?'🦹 Räuber: aus':'🦹 Räuber: an',()=>{motRob.set(robOff());render()},'row')),
  h('h2',{textContent:'📮 Post zwischen den Städten',style:'font-size:1.2rem;margin:22px 0 0'}),
  h('p',{className:'mut',textContent:`Sind zwei Städte verbunden und haben beide ein Postamt, können die Kinder sich Postkarten schicken: höchstens ${MAILD} am Tag, jede kostet ${muenzen(MAILP)}. Sie wählen Bild, Gruß und Sticker aus. Eigene Texte und Münzen lassen sich nicht verschicken. Beim Ausschalten warten Karten, die noch unterwegs sind.`}),
  h('div',{className:'list',style:'margin-top:4px'},btn(mailOff()?'📮 Post: aus':'📮 Post: an',()=>{motPost.set(mailOff());render()},'row'))];
 const sec=h('h2',{textContent:'🏙️ Stadtkasse',style:'font-size:1.2rem;margin:22px 0 0'}),out=[sec,h('p',{className:'mut',textContent:`Jede neue richtige Antwort bringt Münzen für die Stadt in der Bauwelt: ${perText(3,6)}. Die Sterne bleiben davon unberührt.`})];
 if(S.bwcf){const n=S.bwcf,box=h('div',{className:'fb no',role:'alert'},h('p',{textContent:`Wirklich die Münzen von ${n} auf 0 setzen?`}));
  const row=h('div',{className:'subj'},btn('Ja, zurücksetzen',()=>{BS.coin[n]=0;saveB();go({view:'parent',done:`✓ Die Münzen von ${n} stehen auf 0.`})},'pri'),btn('Abbrechen',()=>go({view:'parent'})));row.style.marginTop='8px';box.append(row);out.push(box);return out}
 const l=h('div',{className:'list'});
 for(const k of KIDS){const b=btn('',()=>go({view:'parent',bwcf:k.name}),'row');b.append(h('span',{className:'hi'},h('img',{className:'av-s',src:k.img,alt:''}),h('span',{textContent:k.name})),h('span',{className:'stars',textContent:`🪙 ${coins(k.name)} ↺`}));l.append(b)}
 out.push(l);
 // Münzen schenken (nur hier, hinter dem Eltern-Passwort)
 out.push(h('h2',{textContent:'🎁 Münzen schenken',style:'font-size:1.2rem;margin:22px 0 0'}),h('p',{className:'mut',textContent:'Schenke einem Kind Münzen für seine Stadtkasse. Die Münzen gehören dann nur diesem Kind, sie können nicht an Geschwister weitergegeben werden. Die Sterne bleiben unverändert.'}));
 if(S.gift){const {n,v}=S.gift,box=h('div',{className:'fb ok',role:'alert'},h('p',{textContent:`${n} ${muenzen(v)} schenken?`}));
  const row=h('div',{className:'subj'},btn('Ja, schenken',()=>{giveTaler(n,v);
    const where=!sync?'Der Geräte-Sync ist aus, deshalb kommen sie nur auf diesem Gerät an.':giftOld?'Auf den anderen Geräten kommen sie erst an, wenn der Sync-Server aktualisiert ist (siehe Anleitung).':'Auf den anderen Geräten kommen sie beim nächsten Abgleich an.';
    go({view:'parent',done:`✓ ${n} bekommt ${muenzen(v)}. ${where}`})},'pri'),btn('Abbrechen',()=>go({view:'parent'})));
  row.style.marginTop='8px';box.append(row);out.push(box);return out}
 for(const k of KIDS){const r=h('div',{className:'bwgift'});
  for(const v of GIFTS){const b=btn('🪙 '+v,()=>go({view:'parent',gift:{n:k.name,v}}));b.setAttribute('aria-label',`${k.name} ${muenzen(v)} schenken`);r.append(b)}
  const tot=Math.floor(+((D.g||{})[gKey(k.name)])||0);
  out.push(h('p',{className:'hi',style:'margin-top:12px;font-weight:700'},h('img',{className:'av-s',src:k.img,alt:''}),h('span',{textContent:k.name+(tot?` · bisher ${muenzen(tot)} geschenkt`:'')})),r)}
 if(sync&&giftOld)out.push(h('p',{className:'mut',textContent:'Hinweis: Der Sync-Server ist noch die alte Version. Geschenke kommen erst auf den anderen Geräten an, wenn er aktualisiert ist.'}));
 out.push(...rob);
 return out;
};

// ---------- Weltwunder und Aufträge: Stand des Kindes ----------
let wwC={};
// {auf: erledigte Aufträge, geloest: gelöste Aufgaben (ohne Lektionen)}
function wwBuch(n){const s=BS.pd[n]||'',o=wwC[n];if(o&&o.s===s)return o;let auf=0,geloest=0;for(const [k,d] of pdMap(s)){if(aufK().has(k))auf++;else if(!isTrade(d)&&!lekK().has(k))geloest++}return wwC[n]={s,auf,geloest}}
// Begonnene Weltwunder {id: w0} aus allen Städten des Kindes. Sie wachsen nacheinander: Haben zwei Geräte ohne Netz je eines begonnen,
// fängt das zweite erst an, wenn das erste fertig ist. So zählt keine Antwort doppelt.
function wwAlle(n){const o={},add=(id,v)=>{if(WWD['ww_'+id])o[id]=Math.min(o[id]===undefined?Infinity:o[id],+v||0)};for(const C of lib(n)){for(const id in C.ww||{})add(id,C.ww[id]);for(const m of Object.values(C.gp||{}))if(isWW(m))add(m.t.slice(3),m.w0)}
 let bis=0;for(const id of Object.keys(o).sort((a,b)=>o[a]-o[b]||(a<b?-1:1))){o[id]=Math.max(o[id],bis);bis=o[id]+Wunder.ZIEL}return o}
const wwZahl=(n,w0)=>Math.max(0,Math.min(Wunder.ZIEL,wwBuch(n).geloest-w0));
// jetzt = Weltwunder, das gerade wächst; frei = freie Bauplätze; fehlt = Aufträge bis zum nächsten; offen = noch nicht alle begonnen
window.bwWunder=function(n){
 const alle=wwAlle(n),ids=Object.keys(alle),auf=wwBuch(n).auf,id=ids.sort((a,b)=>alle[a]-alle[b]).find(i=>wwZahl(n,alle[i])<Wunder.ZIEL),T=id&&WWD['ww_'+id],offen=ids.length<WW.length;
 return {alle:!offen&&!id,offen,frei:offen?Math.max(0,Math.floor(auf/Wunder.PLATZ)-ids.length):0,fehlt:Math.max(1,Wunder.PLATZ*(ids.length+1)-auf),jetzt:T?{id,name:T.name,e:T.e,z:wwZahl(n,alle[id])}:null};
};
// Fertige Stufen in der Stadt B nachbauen. Gibt das gewachsene Weltwunder zurück: {T, s, k: ein neues Feld}
function wwWachs(n,B){
 let neu=null;const alle=wwAlle(n);
 for(const g in B.gp||{}){const m=B.gp[g];if(!isWW(m)||!WWD[m.t])continue;const T=WWD[m.t],s=Math.floor(wwZahl(n,alle[m.t.slice(3)])/Wunder.JE);if(s<=(m.s||0))continue;
  const R=rotT(wwStufe(T,s),m.q||0);let k0='';for(const k in R.b){const [x,y,z]=k.split(',').map(Number),k1=(x+m.x)+','+(y+m.y)+','+z;if(B.b[k1]!==R.b[k])k0=k1;B.b[k1]=R.b[k];B.grp[k1]=g}
  m.s=s;neu={T,s,k:k0}}
 return neu;
}
// Für auftrag.js: Stadt, in der die Leute wohnen (hs = [Gruppe, Bauplan]), Bild eines Gebäudes, Sprung zum Weltwunder
window.bwAufStadt=n=>{const C=latestCity(n);return C?{id:C.id,hs:Object.keys(C.gp||{}).filter(g=>C.gp[g].t&&isHaus(C.gp[g])&&!isWW(C.gp[g])).sort().map(g=>[g,C.gp[g].t])}:null};
window.bwAufBild=(n,t)=>{let T=GEBD[t]||WWD[t],key=t;if(!T){const H=lib(n).find(x=>x.id===t);T=H&&houseT(H);if(!T)return null;key='h:'+t+':'+(H.t||0)}const src=tIcon(T,key),c=src.cloneNode();c.getContext('2d').drawImage(src,0,0);c.setAttribute('aria-hidden','true');return c};
window.bwZumWunder=n=>{const w=bwWunder(n),C=w.jetzt&&lib(n).find(x=>Object.values(x.gp||{}).some(m=>m.t==='ww_'+w.jetzt.id))||latestCity(n);if(!C)return;PEND={bid:C.id,cat:'v'};go({view:'bau',cl:S.cl,who:n,bid:C.id})};
// Gerüst am Gebäude, das heute repariert wird. Nur im Bild, alles andere in der Stadt läuft weiter
const GER=new WeakMap();
function geruest(B){
 const S0=siteOf(B);if(!B.city||!window.Auftrag)return S0;const k=KIDS.find(k=>(BS.lib[k.name]||[]).includes(B));if(!k)return S0;
 const o=Auftrag.inStadt(k.name,B).find(o=>o.r&&!o.da&&B.gp&&B.gp[o.g]);if(!o)return S0;
 const sig=S0.sig+'|'+o.g,alt=GER.get(B);if(alt&&alt.sig===sig&&alt.t===B.t)return alt;
 const cells=new Set(S0.cells);for(const q in B.grp)if(B.grp[q]===o.g)cells.add(q);
 const r={cells,top:S0.top,sig,t:B.t};GER.set(B,r);return r;
}

// ---------- Kinderseite ----------
window.bwNeu=n=>!!(BS.gnote&&BS.gnote[n]);   // ein Geschenk wartet noch
window.bwRow=function(n){
 const L=lib(n),b=btn('',()=>go({view:'bauwelt',cl:S.cl,who:n}),'row');
 b.append(h('span',{},'🏰 Meine Bauwelt',h('br'),h('small',{className:'mut',textContent:BS.gnote&&BS.gnote[n]?`🎁 Ein Geschenk wartet: ${muenzen(BS.gnote[n])}!`:L.length?`${L.length} Bau${L.length>1?'ten':''} gespeichert`:'Baue Häuser, Türme und Burgen!'})),h('span',{className:'mut',textContent:'▶'}));
 return b;
};
function nextUnlock(n,p){let best=null;for(const d of Object.values(DEF))if(typeof d.u==='number'&&d.u>p&&(!best||d.u<best.u))best=d;return best}

// ---------- Mondstation und Insel (Regeln und Bilder: mond.js, insel.js) ----------
// W = Mond oder Insel. Der Stand zählt alle neuen richtigen Antworten seit dem Start der Reise
const weltVon=(n,W)=>lib(n).find(B=>weltOf(B)===W),weltStand=(n,W)=>{const M=weltVon(n,W);return M?Mond.stand(Math.max(0,wwBuch(n).geloest-M.mo)):null};
// Reise vorbereiten. Die feste id sorgt dafür, dass zwei Geräte dieselbe Welt haben
function weltStart(n,W){if(weltVon(n,W)||!latestCity(n))return;const k=KIDS.find(k=>k.name===n);lib(n).push(Object.assign({id:W.txt.id+(k?k.cl:''),name:W.txt.name,b:{},f:{},grp:{},gp:{},op:'',city:true,n:CITYN,mo:wwBuch(n).geloest,t:Date.now()},W===Insel?{ins:1}:{}));saveB()}
// Angekommen: Die ersten Wege und Gebäude sind geschenkt
function weltDa(n,W){
 const B=weltVon(n,W);if(!B||B.ld||!weltStand(n,W).voll)return;const [b,G]=W.anfang();
 Object.assign(B.b,b);B.op=Object.keys(b).map(k=>opKey(k)+'0').join('');
 G.forEach(([id,x0,y0],i)=>{const T=GEBD[id],g='g'+i;for(const k in T.b){const [x,y,z]=k.split(',').map(Number),q=(x+x0)+','+(y+y0)+','+z;B.b[q]=T.b[k];B.grp[q]=g}B.gp[g]={p:0,name:T.name,e:T.e,t:T.id}});
 B.ld=1;B.t=Date.now();saveB();
}
// Für auftrag.js: was die letzten Antworten für Mond und Insel gebracht haben
const weltText=(n,W)=>{const M=weltVon(n,W),s=weltStand(n,W),X=W.txt;if(!M||s.alle)return '';if(!M.ld)return s.voll?X.kurzVoll:X.kurz(s.tank);const T=W.T.find(T=>T.fo===s.f+1);return `${X.e} ${X.titel}: noch ${s.rest} richtige Antworten bis ${T.e} ${T.name}.`};
window.bwWeltTexte=n=>WELTEN.map(W=>weltText(n,W)).filter(Boolean);
function weltBox(n,W,tile){
 const X=W.txt,M=weltVon(n,W),st=weltStand(n,W),out=[h('h2',{textContent:X.e+' '+X.titel,style:'font-size:1.2rem;margin:22px 0 0'})];
 if(M&&M.ld){out.push(tile(M));const t=weltText(n,W);if(t)out.push(h('p',{className:'mut',textContent:t}));return out}
 const c=h('canvas',{className:'mondbild'}),box=h('div',{className:'mcardx'},c),z=st?st.tank:0;c.setAttribute('aria-hidden','true');
 requestAnimationFrame(()=>{const B=c.clientWidth||300,H=c.clientHeight||170,d=Math.min(2,window.devicePixelRatio||1),x=c.getContext('2d');c.width=B*d;c.height=H*d;x.scale(d,d);W.start(x,B,H,0,0,z/W.JE)});
 const b=(t,f)=>{const x=btn(t,f,'pri');x.style.width='100%';x.style.marginTop='8px';return x};
 if(!M)box.append(h('p',{textContent:X.los}),b(X.start,()=>{weltStart(n,W);render()}));
 else if(!st.voll){const i=h('i');i.style.width=100*z/W.JE+'%';box.append(h('p',{textContent:X.warten(z,W.JE-z)}),h('div',{className:'mbar'},i))}
 else box.append(h('p',{textContent:X.voll}),b(X.ab,()=>go({view:'mondflug',cl:S.cl,who:n,welt:X.id})));
 out.push(box);return out;
}
window.bwFlugRender=function(app){
 const n=kidName(),W=WELTEN.find(W=>W.txt.id===S.welt)||Mond,M=weltVon(n,W),st=weltStand(n,W);if(!M||!st.voll){go({view:'bauwelt',cl:S.cl,who:n});return}
 let zu=0;const da=()=>{if(zu)return;zu=1;weltDa(n,W);go({view:'bau',cl:S.cl,who:n,bid:M.id})};
 W.flug(app,da);
};

// ---------- Bibliothek der Bauten ----------
window.bwLibRender=function(app){
 const n=kidName(),L=lib(n),p=peak(n),nx=nextUnlock(n,p),all=Object.values(DEF).filter(d=>d.g!=='x'&&d.g!=='mw'),free=all.filter(d=>!isLock(n,d.u,p)).length;
 app.append(btn('← Zurück',()=>go({view:'class',cl:S.cl,who:n})),h('h1',{textContent:'🏰 Meine Bauwelt'}),
  h('p',{className:'stars',textContent:`★ ${p} Sterne · ${free} von ${all.length} Bausteinen frei`}),
  h('p',{className:'mut',textContent:'Baue deine eigene Stadt. Mit mehr Sternen und Abzeichen bekommst du neue Bauteile, deine Sterne bleiben dabei erhalten.'+(nx?` Nächstes Bauteil: ${nx.name} ab ${nx.u} ★.`:'')}));
 if(S.msg)app.append(h('div',{className:'fb ok',role:'status',textContent:S.msg}));
 const gn=giftNote(n);if(gn)app.append(h('div',{className:'fb ok bwgn',role:'status',textContent:gn}));
 const belegt=L.filter(B=>!Mond.ist(B)).length,city=btn(belegt<MAXB?'🏙️ Neue Stadt gründen':`Alle ${MAXB} Bauplätze belegt`,()=>{const B={id:'b'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),name:'Stadt '+(L.filter(x=>x.city&&!Mond.ist(x)).length+1),b:{},f:{},city:true,n:CITYN};
  for(let i=4;i<16;i++)for(const [x,y] of [[i,4],[i,15],[4,i],[15,i],[i,10]])B.b[x+','+y+',0']='strasse';
  B.op=Object.keys(B.b).map(k=>opKey(k)+'0').join('');   // geschenkt: gibt beim Abbauen nichts zurück
  if(!BS.start[n]){BS.start[n]=1;addCoin(n,START)}L.push(B);saveB();go({view:'bau',cl:S.cl,who:n,bid:B.id})},'pri');
 city.disabled=belegt>=MAXB;city.style.width='100%';
 app.append(city);
 if(hasCity(n))app.append(h('p',{className:'stars',style:'margin-top:8px',textContent:`🪙 ${muenzen(cash(n))} in deiner Stadtkasse`}));
 app.append(...bwRobbed(n),...bwMail(n));
 if(window.bsBox)app.append(bsBox(n));
 for(const B of linkNews(n)){const b=btn(`🔗 ${otherKid(n)} möchte eine Stadt mit „${B.name}“ verbinden. Ansehen ▶`,()=>go({view:'bau',cl:S.cl,who:n,bid:B.id}),'bwland');app.append(b)}
 cityPull();
 // Städte zuerst; alte Einzelbauten (von früher) bleiben erhalten und können weiter bearbeitet werden
 const cvs=[],tile=(grid,B)=>{const c=h('canvas'),b=h('button',{type:'button',onclick:()=>go({view:'bau',cl:S.cl,who:n,bid:B.id})});b.append(c,h('span',{textContent:B.name}));b.setAttribute('aria-label',B.name+' öffnen');grid.append(b);cvs.push([c,B])};
 const cs=L.filter(B=>B.city&&!Mond.ist(B)).reverse(),old=L.filter(B=>!B.city).reverse();
 if(cs.length){const g=h('div',{className:'bwlib'});cs.forEach(B=>tile(g,B));app.append(g);for(const W of WELTEN)app.append(...weltBox(n,W,B=>{const g=h('div',{className:'bwlib'});tile(g,B);return g}))}
 else app.append(h('p',{className:'mut',style:'text-align:center;margin-top:18px',textContent:'Noch keine Stadt. Gründe deine erste Stadt! 🏙️'}));
 // Eigene Häuser (auch die früheren Einzelbauten) entstehen in der Haus-Werkstatt
 const ws=btn('',()=>go({view:'werkstatt',cl:S.cl,who:n}),'row');ws.style.marginTop='16px';
 ws.append(h('span',{},'🛠️ Haus-Werkstatt',h('br'),h('small',{className:'mut',textContent:old.length?`${old.length} eigene${old.length>1?' Häuser':'s Haus'} · selbst bauen und in die Stadt stellen`:'Baue dein eigenes Haus aus Einzelteilen'})),h('span',{className:'mut',textContent:'▶'}));
 app.append(ws);
 app.append(h('p',{className:'mut',textContent:`${belegt} von ${MAXB} Plätzen belegt (Städte und Häuser). Tippe auf eine Stadt, um weiterzubauen.`}));
 requestAnimationFrame(()=>{for(const [c,B] of cvs){const rd=()=>draw(c,B,fit(c,B));rd();setTimeout(rd,300)}});
};

// ---------- Gebäude in der Stadt B wegnehmen (Stadt und Haus-Werkstatt) ----------
// Nimmt die Gruppe gid aus der Stadt. Münzen bucht der Aufrufer. Gibt Felder und Eintrag für Rückgängig zurück
function grpOut(B,gid){
 const keys={};for(const k in B.grp)if(B.grp[k]===gid){keys[k]=[B.b[k]||null,B.f[k]||null];delete B.b[k];delete B.f[k];delete B.grp[k];if(B.dmg)delete B.dmg[k]}
 const m=B.gp[gid]||{p:0,name:'Gebäude'};delete B.gp[gid];for(const k in m.u||{})if(k in keys||m.v&&B.b[k]===m.v[k])B.b[k]=m.u[k];   // die alte Straße kommt zurück
 return {gid,keys,m};
}
const siteHas=(B,gid)=>{const G=SITE.get(B.id);return !!G&&G.has(gid)};
// Steht auf dem Gebäude ein Hubschrauberplatz?
const padOn=(B,gid)=>Object.keys(B.grp).some(q=>{if(B.grp[q]!==gid)return false;const [x,y,z]=q.split(',').map(Number),v=B.b[x+','+y+','+(z+1)],d=v&&DEF[parseB(v)[0]];return !!d&&d.p==='heli'});
// Wo steht das eigene Haus id in den Städten des Kindes? Verkäufliche zuerst, dann das teuerste. no = warum es gerade nicht geht
const stehen=(n,id)=>lib(n).filter(C=>C.city).flatMap(C=>Object.keys(C.gp||{}).filter(g=>C.gp[g].t===id).map(g=>({C,g,m:C.gp[g],
 no:siteHas(C,g)?'🚧 Es ist gerade eine Baustelle. Schaffe dein Tagesziel, dann kannst du es verkaufen.':padOn(C,g)?'🚁 Auf dem Dach steht ein Hubschrauberplatz. Nimm ihn zuerst in der Stadt weg.':''})))
 .sort((a,b)=>!!a.no-!!b.no||(b.m.p||0)-(a.m.p||0));

// ---------- Eigene Bauwerke verkaufen (Haus-Werkstatt) ----------
// Steht es in einer Stadt, wird es dort verkauft: VKP Prozent vom bezahlten Preis, der Bauplan bleibt.
// Sonst wird der Bauplan selbst verkauft und ist danach weg: 1 Münze je WVTEIL Teile. Bauen kostet nichts, deshalb gibt es
// dafür am Tag zusammen höchstens WVMAX Münzen (Eltern können das ändern). Die Verkäufe des Tages stehen in einer Stadt: B.wv = {d: Tag, h: {Bauwerk: Münzen}}.
let WVMAX=50;const WVTEIL=5;
const wvLeft=n=>{const t=motDay.today();return WVMAX-lib(n).reduce((a,C)=>a+(C.wv&&C.wv.d===t?Object.values(C.wv.h).reduce((x,y)=>x+y,0):0),0)};
// Was bringt das Bauwerk B gerade? {v Münzen, x Platz in der Stadt oder nichts, no Grund, warum es nicht geht}. null = noch leer
function angebot(n,B){
 const x=stehen(n,B.id)[0];if(x)return {v:erloes(x.m),x,no:x.no};
 if(!houseT(B))return null;
 const v=Math.min(WVMAX,Math.floor(Object.keys(B.b||{}).length/WVTEIL)),left=wvLeft(n);
 return {v,no:!v?`🧱 Dein Bauwerk ist noch zu klein. Du brauchst mindestens ${WVTEIL} Teile.`
  :!latestCity(n)?'🏙️ Gründe zuerst eine Stadt. Die Münzen kommen in deine Stadtkasse.'
  :v>left?`🌙 ${left>0?`Heute kannst du nur noch für ${muenzen(left)} verkaufen. ${B.name} bringt ${muenzen(v)}.`:`Für heute hast du genug verkauft (höchstens ${muenzen(WVMAX)} am Tag).`} Morgen geht es wieder.`:''};
}
// Nachfrage zum Verkaufen, offen für das Bauwerk S.vh
function vkFrage(n,B){
 const A=angebot(n,B);if(!A)return null;
 const x=A.x,row=h('div',{className:'subj'}),zu=()=>{S.vh=null;render()};row.style.marginTop='8px';
 if(!A.no)row.append(btn('Ja, verkaufen',()=>{
  const H=lib(n).find(q=>q.id===B.id),y=H&&angebot(n,H);
  if(!y||y.no||y.v!==A.v||(y.x||{}).g!==(x||{}).g){render();return}   // inzwischen vom Abgleich geändert: neu fragen
  addCoin(n,y.v);
  if(y.x){grpOut(y.x.C,y.x.g);y.x.C.t=Date.now()}
  else{const C=latestCity(n),t=motDay.today(),w=C.wv&&C.wv.d===t?C.wv.h:{};C.wv={d:t,h:Object.assign({},w,{[H.id]:(w[H.id]||0)+y.v})};C.t=Date.now();BS.lib[n]=lib(n).filter(q=>q.id!==H.id);ED=null}
  saveB();go({view:'werkstatt',cl:S.cl,who:n,msg:`💰 Verkauft: ${H.name}! +${muenzen(y.v)} für deine Stadtkasse.`})},'pri'));
 row.append(btn(A.no?'OK':'Nein, behalten',zu));
 return h('div',{className:'fb '+(A.no?'no':'ok'),role:'alert'},h('p',{textContent:A.no||(x?`🏡 ${B.name} in „${x.C.name}“ verkaufen? Gekostet hat es ${muenzen(x.m.p||0)}. Du bekommst ${muenzen(A.v)}. Es verschwindet aus der Stadt. Dein Bauplan bleibt hier.`
  :`🏡 ${B.name} verkaufen? Du bekommst ${muenzen(A.v)}. Dann ist es weg, auch hier in der Werkstatt.`)}),row);
}

// ---------- Haus-Werkstatt: eigene Häuser aus Einzelteilen bauen (kostet nichts) ----------
let PEND=null;
const latestCity=n=>lib(n).filter(x=>x.city&&!Mond.ist(x)).sort((a,b)=>(b.t||0)-(a.t||0))[0];
window.bwShopRender=function(app){
 const n=kidName(),L=lib(n),hs=L.filter(B=>!B.city).reverse();
 app.append(btn('← Zurück',()=>go({view:'bauwelt',cl:S.cl,who:n})),h('h1',{textContent:'🛠️ Haus-Werkstatt'}),
  h('p',{className:'mut',textContent:`Hier baust du dein eigenes Haus aus Blöcken, Türen, Fenstern und Dächern. Das kostet nichts. Wenn es fertig ist, stellst du es in deiner Stadt unter „🛠️ Meine Häuser“ auf. Das kostet Münzen, je mehr Teile, desto teurer. Du kannst deine Bauwerke auch verkaufen. Steht eins in der Stadt, bekommst du ${VKP} % vom Preis zurück. Für die anderen bekommst du 1 Münze je ${WVTEIL} Teile, zusammen höchstens ${muenzen(WVMAX)} am Tag.`}));
 if(S.msg)app.append(h('div',{className:'fb ok',role:'status',textContent:S.msg}));
 const nb=btn(L.filter(B=>!Mond.ist(B)).length<MAXB?'🔨 Neues Haus bauen':`Alle ${MAXB} Plätze belegt`,()=>{const B={id:'b'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),name:'Haus '+(hs.length+1),b:{},f:{},n:8};L.push(B);saveB();go({view:'bau',cl:S.cl,who:n,bid:B.id})},'pri');
 nb.disabled=L.filter(B=>!Mond.ist(B)).length>=MAXB;nb.style.width='100%';app.append(nb);
 if(!hs.length){app.append(h('p',{className:'mut',style:'text-align:center;margin-top:18px',textContent:'Noch kein eigenes Haus. Bau dein erstes! 🏡'}));return}
 const g=h('div',{className:'bwlib'}),cvs=[];
 for(const B of hs){const c=h('canvas'),T=houseT(B),b=h('button',{type:'button',onclick:()=>go({view:'bau',cl:S.cl,who:n,bid:B.id})}),W=stehen(n,B.id),A=angebot(n,B),box=h('div',{className:'bwhs'},b);
  b.append(c,h('span',{textContent:B.name}),h('small',{className:'mut',textContent:!T?'noch leer':W.length?`${W.length>1?W.length+'-mal':'steht'} in der Stadt`:`Aufstellen: 🪙 ${T.p}`}));b.setAttribute('aria-label',B.name+' öffnen');g.append(box);cvs.push([c,B]);
  if(!A)continue;
  const v=btn(`Verkaufen 🪙 ${A.v}`,()=>{S.vh=S.vh===B.id?null:B.id;S.msg='';render()},'bwvh');v.setAttribute('aria-label',`${B.name} verkaufen für ${muenzen(A.v)}`);box.append(v);
  if(S.vh===B.id){const f=vkFrage(n,B);f.style.cssText='grid-column:1/-1;margin:0';g.append(f)}}
 app.append(g);
 requestAnimationFrame(()=>{for(const [c,B] of cvs){const rd=()=>draw(c,B,fit(c,B));rd();setTimeout(rd,300)}});
};

// ---------- Zoo: Tiere kaufen und Steckbriefe ----------
// S.zoo = {g: Gebäude, a: Tier oder null (Übersicht), w: welches „Wusstest du“, neu: gerade gekauft}
// m = Eintrag des Zoos (B.gp), geld = verfügbare Münzen, buy(T) kauft ein Tier (fehlt beim Besuch)
function zooBox(m,geld,buy){
 const Z=S.zoo,own=Zoo.ok(m.tz),p=(t,b)=>h('p',{textContent:t,style:b?'font-weight:700':''}),set=o=>{if(window.sayStop)sayStop();S.zoo=o;render()},pic=a=>{const c=Zoo.icon(a);c.setAttribute('aria-hidden','true');return c};
 const T=Zoo.TD[Z.a],box=h('div',{className:'mcardx bwzoo'}),zu=btn('✕',()=>set(null),'zu');zu.setAttribute('aria-label','Schließen');
 if(!T){
  box.append(h('div',{className:'zk'},p('🦁 Zoo: '+(own?'Tippe auf ein Tier.':'Deine Gehege sind noch leer. Welches Tier zieht zuerst ein?'),1),zu));
  const l=h('div',{className:'zl'});
  for(const T of Zoo.TIERE){const da=own.includes(T.id);if(!da&&!buy)continue;const b=h('button',{type:'button',className:da?'da':'',onclick:()=>set({g:Z.g,a:T.id,w:0})},pic(T.id),h('span',{textContent:T.name}),h('span',{className:'lk',textContent:da?'✓ im Zoo':'🪙 '+T.p}));b.setAttribute('aria-label',T.name+(da?', ist im Zoo':`, kostet ${muenzen(T.p)}`));l.append(b)}
  box.append(l);if(!buy&&!own)box.append(p('Hier wohnen noch keine Tiere.'));return box;
 }
 const da=own.includes(T.id),wow=T.wow[Z.w%T.wow.length],say=window.sayBtn&&sayBtn('zoo',T.name+' vorlesen',()=>[T.name,...T.info.map(x=>x[1]),'Wusstest du schon? '+wow].join('. '));
 box.append(h('div',{className:'zk'},pic(T.id),h('b',{textContent:(Z.neu?'🎉 Neu im Zoo: ':'')+T.name}),...(say?[say]:[]),zu),...T.info.map(([i,t])=>p(i+' '+t)),h('p',{className:'zw',textContent:'💡 '+wow}));
 const row=h('div',{className:'subj'});row.style.marginTop='8px';
 if(!da&&buy){if(T.p<=geld)row.append(btn(`Kaufen · 🪙 ${T.p}`,()=>buy(T),'pri'));else box.append(p(`${T.name}: 🪙 ${T.p}. Du hast ${muenzen(geld)}. Beantworte Fragen, dann bekommst du neue Münzen!`,1))}
 else row.append(btn('💡 Noch mehr wissen',()=>set({g:Z.g,a:T.id,w:Z.w+1})));
 row.append(btn('Alle Tiere',()=>set({g:Z.g,a:null,w:0})));for(const b of row.children)b.style.flex='1';box.append(row);return box;
}

// ---------- Bauen ----------
let ED=null;
window.bwRender=function(app){
 const n=kidName(),L=lib(n),B=L.find(x=>x.id===S.bid);
 if(!B){go({view:'bauwelt',cl:S.cl,who:n});return}
 B.f=B.f||{};
 if(!ED||ED.id!==B.id||(PEND&&PEND.bid===B.id))ED={id:B.id,mode:'build',sel:Mond.ist(B)?weltOf(B).txt.weg:B.city?'strasse':'holz',cat:Mond.ist(B)?weltOf(B).txt.cat:B.city?'h':'b',gsel:'wohnhaus',msel:Mond.ist(B)?weltOf(B).txt.std:'',hsel:null,dir:0,fig:0,undo:[],cam:null,nv:0,nt:0,drop:null};
 if(PEND&&PEND.bid===B.id){ED.cat=PEND.cat;ED.hsel=PEND.hsel||null;PEND=null}
 const mond=Mond.ist(B),W=weltOf(B),X=W&&W.txt,FREI=mond?X.frei:'eine freie Wiese',nass=(x,y)=>W===Insel&&!Insel.land(x,y,B.n);   // mond = Mondstation oder Insel, W = welche
 if(!grSet(B).has(ED.cat))ED.cat=mond?X.cat:B.city?'h':'b';
 if(mond){if((DEF[ED.sel]||{}).g!==X.deko)ED.sel=X.weg}
 else if(B.city&&!(DEF[ED.sel]&&['s','g','w'].includes(DEF[ED.sel].g)))ED.sel='strasse';
 if(!S.da){S.da=1;ED.undo=[]}   // Rückgängig gibt den vollen Preis zurück und gilt deshalb nur, bis das Kind die Stadt verlässt
 const schau=GROSS.on&&!GROSS.auf;   // große Ansicht ohne Leiste: nur schauen
 const zeig=()=>{if(GROSS.on){GROSS.auf=1;GROSS.sc=0}render()};   // Fragen und Kästen stehen in der Leiste
 const weg=!schau&&(ED.mode==='del'||ED.mode==='vk');   // Abbauen oder Verkaufen
 B.grp=B.grp||{};B.gp=B.gp||{};
 const houses=()=>lib(n).filter(x=>!x.city&&Object.keys(x.b||{}).length);
 if(B.city&&!houses().some(x=>x.id===ED.hsel))ED.hsel=(houses()[0]||{}).id||null;
 const tplNow=()=>{if(mond)return GEBD[ED.msel];if(ED.cat==='h')return GEBD[ED.gsel];if(ED.cat==='v')return WWD[ED.wsel];const H=houses().find(x=>x.id===ED.hsel);return H?houseT(H):null};
 const placing=()=>B.city&&ED.mode==='build'&&(ED.cat==='h'||ED.cat==='m'||ED.cat==='v'||mond&&ED.cat===X.cat);
 if(B.city){if(markOld(B))saveB();settle(B,n);robSee(n);if(!B.ml&&!mond){B.ml={t:Muell.now(),o:[]};saveB()}}
 const wuchs=B.city?wwWachs(n,B):null;if(wuchs){B.t=Date.now();saveB();ED.undo=[];if(wuchs.k)ED.drop={k:wuchs.k,t0:performance.now()}}
 const p=peak(n),figs=myFigs(n),cv=h('canvas',{className:'bwc'}),mk=h('div',{className:'bwauf'}),MK=[];cv.setAttribute('aria-label','Bauplatz');
 // Sprechblasen über den Häusern, in denen heute jemand Hilfe braucht (auftrag.js)
 if(B.city&&window.Auftrag)for(const o of Auftrag.inStadt(n,B)){if(!B.gp[o.g])continue;let q=null;for(const k in B.grp){if(B.grp[k]!==o.g)continue;const [x,y,z]=k.split(',').map(Number);q=q?[Math.min(q[0],x),Math.min(q[1],y),Math.max(q[2],x),Math.max(q[3],y),Math.max(q[4],z)]:[x,y,x,y,z]}
  if(!q)continue;const b=btn(o.da?'💛':o.r?'🔧':'❗',()=>go({view:'auftrag',cl:S.cl,who:n,von:B.id}),o.da?'da':'');b.setAttribute('aria-label',o.da?o.wer+' ist zufrieden':o.wer+' braucht Hilfe. Auftrag ansehen');mk.append(b);MK.push([b,(q[0]+q[2]+1)/2,(q[1]+q[3]+1)/2,q[4]+1])}
 const marken=()=>{if(hits)for(const [b,x,y,z] of MK){const [a,c]=hits.ort(x,y,z);b.style.transform=`translate(${a.toFixed(1)}px,${c.toFixed(1)}px)`}};
 let hits=null,mov=[];const redraw=()=>{camSize(ED,cv);hits=draw(cv,B,ED.cam,redraw,{live:1,night:ED.nv,mov,drop:ED.drop,t:performance.now(),fire:ED.ev&&ED.ev.type==='fire'?{k:ED.ev.k,water:ED.ev.water}:null});marken()};
 // Teil in Feld k austauschen (v = null: weg) und bezahlen; p = damals bezahlter Preis, wenn Rückgängig ein Teil zurückholt
 const swap=(k,v,p)=>{const was=B.city?paid(B,k):0;if(v)B.b[k]=v;else delete B.b[k];if(!B.city)return;setPaid(B,k,p===undefined?costOf(v):p);addCoin(n,was-paid(B,k))};
 const store=()=>{B.t=Date.now();saveB()};
 const at=(x,y,z)=>x+','+y+','+z;
 const taken=(x,y,z)=>!!(B.b[at(x,y,z)]||B.f[at(x,y,z)]||B.f[at(x,y,z-1)]);
 let tellT=0;const tell=t=>{hint.textContent=t;if(schau){clearTimeout(tellT);tellT=setTimeout(()=>{hint.textContent=''},6000)}};
 const defAt=(x,y,z)=>{const v=B.b[at(x,y,z)];return v?DEF[parseB(v)[0]]:null};
 const isPad=(x,y,z)=>{const d=defAt(x,y,z);return !!d&&d.p==='heli'};
 // Straßen gehören auf den Boden, der Hubschrauberplatz auf ein flaches Dach. Gibt den Grund zurück, wenn es nicht geht.
 const noFit=(id,x,y,z)=>{
  if(['mondweg','mondpfad','mplatte','inselweg','holzweg','iboden'].includes(id)&&z>0)return 'Wege gehören auf den Boden.';
  if(id==='strasse'&&z>0)return 'Straßen gehören auf den Boden, nicht aufs Dach. Aufs Dach passt ein Hubschrauberplatz! 🚁';
  if(id==='see'&&z>0)return '🌊 Wasser gehört auf den Boden. Tippe auf eine freie Wiese.';
  if(id==='gleis'&&z>0)return '🚆 Gleise gehören auf den Boden. Tippe auf eine freie Wiese oder auf eine Straße.';
  if(id==='heli'){const u=z>0&&defAt(x,y,z-1);
   if(!u||u.k!=='c'||u.g==='g'||u.p==='water'||u.p==='road'||u.p==='sidewalk'||u.hh<.5)return '🚁 Der Hubschrauberplatz braucht ein flaches Dach. Tippe oben auf ein flaches Dach.';
   if(B.b[at(x,y,z+1)]||B.f[at(x,y,z+1)])return '🚁 Der Hubschrauber braucht Platz nach oben.'}
  return ''};
 // Gebäude als Gruppe: B.grp[Feld]=Gruppe, B.gp[Gruppe]={p Preis, name, e Zeichen, t Bauplan}
 // v = Münzen, die es dafür gibt bzw. die es kostet (fehlt: der volle Preis)
 function takeGroup(gid,v){const g=grpOut(B,gid);addCoin(n,v===undefined?g.m.p||0:v);return g}
 function putGroup(gid,keys,m,v){for(const k in keys){const [b,f]=keys[k];if(b)B.b[k]=b;if(f)B.f[k]=f;B.grp[k]=gid}Object.assign(B.b,m.v);B.gp[gid]=m;addCoin(n,-(v===undefined?m.p||0:v))}
 const V0=(vx,vy)=>{const [x,y]=unrot(vx,vy,ED.cam.r);return B.b[at(x,y,0)]};
 // Der Hafen dreht sich von selbst zum Wasser und rückt höchstens 3 Felder ans Ufer. Gibt [Drehung, x, y] zurück
 function shore(T0,cx,cy,q0){
  const col=new Set([...Object.keys(B.b),...Object.keys(B.f)].map(k=>k.split(',').slice(0,2).join())),wet=(x,y)=>['see','bruecke','gbruecke'].includes(B.b[at(x,y,0)]);let best=null,bs=0;
  for(let i=0;i<4;i++){const q=(q0+i)%4,T=rotT(T0,q),fs=[...new Set(Object.keys(T.b).map(k=>k.split(',').slice(0,2).join()))].map(k=>k.split(',').map(Number)),bay=Object.keys(T.b).filter(k=>T.b[k]==='see').map(k=>k.split(',').map(Number));
   for(let dx=-3;dx<=3;dx++)for(let dy=-3;dy<=3;dy++){const x0=cx+dx-Math.floor((T.w-1)/2),y0=cy+dy-Math.floor((T.d-1)/2);if(x0<0||y0<0||x0+T.w>N||y0+T.d>N||fs.some(([x,y])=>col.has((x+x0)+','+(y+y0))))continue;
    const c=bay.filter(([x,y])=>DIRV.some(([a,b])=>wet(x+x0+a,y+y0+b))).length;if(!c)continue;const s=10+c*.8-Math.hypot(dx,dy)-(i?.3:0);if(s>bs){bs=s;best=[q,x0,y0]}}}
  return best;
 }
 function placeT(vx,vy,vz){
  const T0=tplNow();if(T0&&T0.ww){const no=wwNein(T0);if(no){tell(no);return}}if(!T0){tell(ED.cat==='v'?'Wähle zuerst ein Weltwunder aus.':ED.cat==='m'?'Du hast noch kein eigenes Haus. Baue eins in der Haus-Werkstatt!':'Wähle zuerst ein Gebäude aus.');return}
  if(T0.id==='hafen'?vz!==-1&&!(vz===0&&V0(vx,vy)==='see'):vz!==-1){tell(`Tippe auf ${FREI}, dann steht das Gebäude dort.`);return}
  const q0=(ED.dir-ED.cam.r+4)%4,[cx,cy]=unrot(vx,vy,ED.cam.r),sh=T0.id==='hafen'?shore(T0,cx,cy,q0):null,w0=T0.ww?wwStart(T0):0,sw=T0.ww?Math.floor(wwZahl(n,w0)/Wunder.JE):0,T=rotT(T0.ww?wwStufe(T0,sw):T0,sh?sh[0]:q0),x0=sh?sh[1]:cx-Math.floor((T.w-1)/2),y0=sh?sh[2]:cy-Math.floor((T.d-1)/2);
  if(x0<0||y0<0||x0+T.w>N||y0+T.d>N){tell(`Hier ist ${mond?X.id==='insel'?'die Insel':'die Mondstation':'die Stadt'} zu Ende. ${T0.name} braucht ${T0.w}×${T0.d} Felder.`);return}
  for(let x=0;x<T.w;x++)for(let y=0;y<T.d;y++)if(nass(x+x0,y+y0)){tell(`🌊 Hier ist das Meer zu nah. ${T0.name} braucht ${T0.w}×${T0.d} Felder an Land.`);return}
  const col=new Set();for(const k of [...Object.keys(B.b),...Object.keys(B.f)]){const [x,y]=k.split(',');col.add(x+','+y)}
  for(const k of [...Object.keys(T.b),...Object.keys(T.f)]){const [x,y,z]=k.split(',').map(Number);if(col.has((x+x0)+','+(y+y0))){tell(`Hier ist nicht genug Platz. ${T0.name} braucht ${T0.w}×${T0.d} freie Felder.`);return}if(z>=HMAX){tell('Das Haus ist zu hoch für die Stadt.');return}}
  if(T0.p>cash(n)){tell(`Dafür reichen die Münzen nicht (${T0.name} kostet 🪙 ${T0.p}, du hast ${cash(n)}). Beantworte Fragen, dann bekommst du neue Münzen!`);return}
  const keys={},mv=k=>{const [x,y,z]=k.split(',').map(Number);return at(x+x0,y+y0,z)};
  for(const k in T.b)keys[mv(k)]=[T.b[k],null];for(const k in T.f)keys[mv(k)]=[(keys[mv(k)]||[])[0]||null,T.f[k]];
  let gid;do gid='g'+Math.random().toString(36).slice(2,6);while(B.gp[gid]);   // kurz, denn er steht an jedem Block des Gebäudes
  const m={p:T0.p,name:T0.name,e:T0.e,t:T0.id};if(T0.ww){Object.assign(m,{w0,s:sw,q:q0,x:x0,y:y0});B.ww=Object.assign({},B.ww,{[T0.ww]:w0})}
  putGroup(gid,keys,m);ED.undo.push({g:gid,put:1,keys,m});if(ED.undo.length>200)ED.undo.shift();
  tell(T0.ww?`${T0.e} Der Bauplatz für ${T0.name} ist fertig. Nach je ${Wunder.JE} neuen richtigen Antworten wächst dein Weltwunder.`:`${T0.e} ${T0.name} gebaut! −🪙 ${T0.p}`+(T0.id==='bahnhof'||T0.id==='kbahnhof'?' Lege Gleise direkt daneben (🚦 Straßen & Gleise), dann fährt ein Zug.':T0.id==='parkhaus'?' Baue eine Straße direkt vor die Einfahrt, dann parken die Autos dort.':T0.id==='postamt'?' Tippe auf das Postamt, um eine Postkarte zu schreiben.':T0.id==='hafen'?(Schiff.sails(seeNet(B,siteOf(B)))?' Dein Fischerboot fährt los.':' Lege Wasser vor die Stege (🌊 Wasser & Schiffe), dann fährt dein Fischerboot los.'):''));store();upd();redraw();
  if(T0.id==='zoo'){S.zoo={g:gid,a:null,w:0};zeig()}
  if(T0.ww){ED.wsel=null;S.wun=gid;zeig()}
  if(mond){S.mg=gid;zeig()}
 }
 // Weltwunder: schon begonnene behalten ihren Stand, ein neues braucht einen freien Bauplatz. wwNein = Grund, warum es nicht geht
 const wwHier=T=>lib(n).some(C=>Object.values(C.gp||{}).some(m=>m.t===T.id));
 function wwStart(T){const a=wwAlle(n)[T.ww];return a===undefined?wwBuch(n).geloest:a}
 function wwNein(T){const w=bwWunder(n);return wwHier(T)?`${T.e} ${T.name} steht schon in deiner Stadt.`:wwAlle(n)[T.ww]!==undefined?'':w.jetzt?`Zuerst wird ${w.jetzt.e} ${w.jetzt.name} fertig gebaut.`:w.frei?'':`📋 Dafür brauchst du einen Bauplatz. Erledige noch ${w.fehlt} ${w.fehlt>1?'Aufträge':'Auftrag'}.`}
 // Brücke über die angetippte Straße (oder das Gleis): 2 Rampen, Fahrbahn, 2 Rampen. Straßen unter den Rampen werden ersetzt
 // und kommen beim Abreißen zurück (m.u = vorher, m.v = Straße oder Gleis unter der Brücke, wenn dort ein Bahnübergang war).
 function buildOver(vx,vy,vz){
  const g=ED.sel==='ghoch',nm=g?'Gleisbrücke':'Straßenbrücke',own=g?'gleis':'strasse',[x,y]=unrot(vx,vy,ED.cam.r),k0=at(x,y,0),was=B.b[k0],id=(a,b)=>parseB(B.b[at(a,b,0)]||'')[0];
  if(vz||B.grp[k0]||!(g?['strasse','uebergang']:['strasse','gleis','uebergang']).includes(was)||taken(x,y,1)){tell(g?'🌉 Tippe auf eine Straße, dann führt eine Gleisbrücke darüber.':'🌉 Tippe auf eine Straße oder ein Gleis, dann führt eine Straßenbrücke darüber.');return}
  const low=was==='uebergang'?(g?'strasse':'gleis'):was,like=i=>(low==='gleis'?['gleis','uebergang','gbruecke','grampe1']:['strasse','uebergang','bruecke','rampe1']).includes(i);
  const nb=DIRV.map(([a,b])=>like(id(x+a,y+b))),tx=nb[0]+nb[2],ty=nb[1]+nb[3],axes=tx>ty?[1]:ty>tx?[0]:[1,0];   // quer zur Straße unten
  for(const a of axes){const [dx,dy]=DIRV[a],keys={},u={};let ok=1;
   for(const [i,p] of [[-2,'rampe1'],[-1,'rampe2'],[1,'rampe2'],[2,'rampe1']]){const cx=x+dx*i,cy=y+dy*i,k=at(cx,cy,0);
    if(cx<0||cy<0||cx>=N||cy>=N||taken(cx,cy,1)||B.b[at(cx,cy,2)]||B.f[k]||B.b[k]&&(B.b[k]!==own||B.grp[k])){ok=0;break}
    if(B.b[k])u[k]=B.b[k];keys[k]=[(g?'g':'')+p+':'+(i<0?a:a+2),null]}
   if(!ok)continue;const p=costOf(ED.sel);
   if(p>cash(n)){tell(`Dafür reichen die Münzen nicht (kostet 🪙 ${p}). Beantworte Fragen, dann bekommst du neue Münzen!`);return}
   keys[at(x,y,1)]=[ED.sel+':'+a,null];const v={};if(low!==was){u[k0]=was;v[k0]=low}
   const gid='g'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),m={p,name:nm,e:'🌉',t:'hoch',u,v};
   putGroup(gid,keys,m);ED.undo.push({g:gid,put:1,keys,m});if(ED.undo.length>200)ED.undo.shift();
   tell(`🌉 ${nm} gebaut! −🪙 ${p} Schließe an beiden Enden ${g?'Gleise':'Straßen'} an.`);store();upd();redraw();return}
  tell(`🌉 Hier ist zu wenig Platz. Die ${nm} braucht auf beiden Seiten 2 freie Felder oder gerade ${g?'Gleise':'Straßen'}.`);
 }
 const PADTXT='🚁 Hier steht ein Hubschrauberplatz drauf. Nimm ihn zuerst weg.';
 // Gebäude oder Brücke wegnehmen, Münzen gutschreiben und für Rückgängig merken
 const takeOut=gid=>{const v=erloes(B.gp[gid]||{}),g=takeGroup(gid,v);ED.undo.push({g:gid,put:0,keys:g.keys,m:g.m,v});if(ED.undo.length>200)ED.undo.shift();store();return v};
 const SITETXT='🚧 Hier ist gerade eine Baustelle. Schaffe dein Tagesziel, dann ist das Gebäude wieder repariert.';
 const isSite=gid=>siteHas(B,gid);
 // Speicher voll? Dann nur noch abreißen
 const full=()=>{if(weg||!B.city||cityJs(n).length<=FULL)return false;tell('Deine Städte sind randvoll, mehr passt nicht in den Speicher. Verkaufe ein Gebäude oder lösche eine alte Stadt, dann kannst du weiterbauen.');return true};
 function act(px,py){
  N=B.n||12;const t=hits&&hits.pick(px,py);if(!t)return;
  if(t.ml){Muell.take(B,t.ml.i);saveB();trash();upd();redraw();const m=Muell.list(B).length;tell(m?`🧹 Weg damit! Noch ${m} ${m>1?'Müllstücke':'Müllstück'}.`:'✨ Super, die ganze Stadt ist sauber!');return}
  const [vx,vy,vz]=t.c;
  if(vz>=0&&!weg){const [x,y]=unrot(vx,vy,ED.cam.r),g=B.gp[B.grp[at(x,y,vz)]];if(g&&g.t==='postamt'){openPost(n,B);return}}   // Postamt antippen
  if(vz>=0){const [x,y]=unrot(vx,vy,ED.cam.r);if(siteOf(B).cells.has(at(x,y,vz))){tell(SITETXT);return}}
  if(!weg&&B.city){const m=Zoo.hit(mov,px,py),k=vz>=0?at(...unrot(vx,vy,ED.cam.r),vz):'',g=m?m.g:B.grp[k];if(g&&(B.gp[g]||{}).t==='zoo'){S.zoo={g,a:m?m.a:null,w:0};zeig();return}}
  if(!weg&&vz>=0){const g=B.grp[at(...unrot(vx,vy,ED.cam.r),vz)];if(isWW(B.gp[g])){S.wun=g;zeig();return}}   // Weltwunder antippen: Stand und Wissen
  if(mond&&!weg&&vz>=0){const g=B.grp[at(...unrot(vx,vy,ED.cam.r),vz)];if(g&&B.gp[g]){S.mg=g;zeig();return}}   // Mondgebäude antippen: Wissen
  if(schau){tell('🔨 Zum Bauen tippe unten auf „Bauen“.');return}
  if(weg){
   if(vz<0)return;const [x,y]=unrot(vx,vy,ED.cam.r),k=at(x,y,vz);
   const gid=B.grp[k],m=gid&&(B.gp[gid]||{p:0,name:'Gebäude'});
   if(ED.mode==='vk'&&!(m&&isHaus(m))){tell('💰 Verkaufen kannst du nur ganze Gebäude. Straßen und einzelne Teile nimmst du mit „Abbauen“ weg.');return}
   if(gid?padOn(B,gid):isPad(x,y,vz+1)){tell(PADTXT);return}
   if(gid&&isHaus(m)){S.vk=gid;zeig();return}   // ein ganzes Gebäude: erst fragen, dann verkaufen (siehe vkBox)
   if(gid){takeOut(gid);tell(`${m.e||'🌉'} ${m.name} abgerissen.`+(m.p?` 🪙 ${m.p} zurück in die Stadtkasse.`:''));upd();redraw();return}
   ED.undo.push([k,B.b[k]||null,B.f[k]||null,paid(B,k)]);swap(k,null);if(B.dmg)delete B.dmg[k];delete B.f[k];store();upd();redraw();return;
  }
  if(placing()){placeT(vx,vy,vz);return}
  if(nass(...unrot(vx,vy,ED.cam.r))){tell('🌊 Das ist das Meer. Tippe auf einen freien Platz an Land.');return}
  if(vz>=0){const [x,y]=unrot(vx,vy,ED.cam.r),d=defAt(x,y,vz);if(d&&d.hb){tell('🌉 Das ist eine Brücke, da kann nichts stehen.');return}}
  if(ED.mode==='build'&&B.city&&(ED.sel==='hoch'||ED.sel==='ghoch')){buildOver(vx,vy,vz);return}
  if(!t.n){tell('Hier ist schon etwas. Tippe auf einen Block, um daneben zu bauen.');return}
  const tx=vx+t.n[0],ty=vy+t.n[1],tz=vz+t.n[2];
  if(tx<0||ty<0||tx>=N||ty>=N||tz>=HMAX){tell('Hier ist der Bauplatz zu Ende.');return}
  const [x,y]=unrot(tx,ty,ED.cam.r),k=at(x,y,tz);
  if(taken(x,y,tz)){tell('Hier ist kein Platz.');return}
  if(isWW(B.gp[B.grp[at(x,y,0)]])){tell('🏛️ Hier wächst dein Weltwunder. Der Platz bleibt frei.');return}
  // Straße und Gleis kreuzen sich: daraus wird ein Bahnübergang
  if(ED.mode==='build'&&tz===1){const g=at(x,y,0),was=B.b[g];
   if(!B.grp[g]&&(was==='strasse'&&ED.sel==='gleis'||was==='gleis'&&ED.sel==='strasse')){const c=costOf('uebergang')-paid(B,g);
    if(c>cash(n)){tell(`Dafür reichen die Münzen nicht (kostet 🪙 ${c}). Beantworte Fragen, dann bekommst du neue Münzen!`);return}
    ED.undo.push([g,was,null,paid(B,g)]);if(ED.undo.length>200)ED.undo.shift();swap(g,'uebergang');tell('🚦 Ein Bahnübergang! Die Autos warten, wenn der Zug kommt.');store();upd();redraw();return}}
  // Straße oder Gleis über Wasser: daraus wird eine Klappbrücke
  if(ED.mode==='build'&&tz===1){const g=at(x,y,0),was=B.b[g],pr=[was,ED.sel],to=!B.grp[g]&&pr.includes('see')?pr.includes('strasse')?'bruecke':pr.includes('gleis')?'gbruecke':'':'';
   if(to){const c=costOf(to)-paid(B,g);if(c>cash(n)){tell(`Dafür reichen die Münzen nicht (kostet 🪙 ${c}). Beantworte Fragen, dann bekommst du neue Münzen!`);return}
    ED.undo.push([g,was,null,paid(B,g)]);if(ED.undo.length>200)ED.undo.shift();swap(g,to);tell('🌉 Eine Klappbrücke! Kommt ein Schiff, geht sie auf.');store();upd();redraw();return}}
  {const u=defAt(x,y,tz-1);if(u&&(u.p==='see'||u.p==='steg')){tell('🌊 Auf dem Wasser kann nichts stehen. Nur Straßen und Gleise gehen darüber, dann entsteht eine Brücke.');return}if(u&&u.br){tell('🌉 Das ist eine Klappbrücke, da kann nichts stehen.');return}if(u&&(u.p==='rail'||u.p==='xing')){tell('🚆 Hier fährt der Zug, da kann nichts stehen.');return}if(u&&(u.p==='piste'||u.p==='apron')){tell('✈️ Hier rollen Flugzeuge, da kann nichts stehen.');return}}
  {const o=defAt(x,y,tz+1);if(o&&o.hb&&!(ED.mode==='build'&&(ED.sel==='strasse'||ED.sel==='gleis'&&o.id==='hoch'))){tell('🌉 Unter die Brücke passen nur Straßen'+(o.id==='hoch'?' und Gleise.':'.'));return}}
  if(isPad(x,y,tz-1)){tell('🚁 Hier steht schon ein Hubschrauber.');return}
  if(ED.mode==='build'){const no=noFit(ED.sel,x,y,tz);if(no){tell(no);return}}
  if(ED.mode==='fig'){
   const F=figs[ED.fig];if(!F)return;if(tz+1>=HMAX||B.b[at(x,y,tz+1)]||B.f[at(x,y,tz+1)]){tell('Die Figur braucht zwei Blöcke Platz nach oben.');return}
   ED.undo.push([k,null,null]);B.f[k]=F.fig;
  }else{const c=B.city?costOf(ED.sel):0;if(c>cash(n)){tell(`Dafür reichen die Münzen nicht (kostet 🪙 ${c}). Beantworte Fragen, dann bekommst du neue Münzen!`);return}
   ED.undo.push([k,null,null]);swap(k,DEF[ED.sel].dir?ED.sel+':'+((ED.dir-ED.cam.r+4)%4):ED.sel)}
  ED.drop={k,t0:performance.now()};kick();
  if(ED.undo.length>200)ED.undo.shift();
  store();upd();redraw();tell(ED.mode==='build'&&ED.sel==='gleis'?railTip():ED.mode==='build'&&ED.sel==='see'?seaTip():'');
 }
 // Was fehlt noch, damit ein Schiff fährt?
 function seaTip(){if(siteOf(B).cells.size)return '';const t=seeNet(B,NOSITE);return !t.ports.length?'⚓ Baue einen Hafen ans Wasser (🏘️ Gebäude), dann fährt ein Fischerboot.':Schiff.sails(t)?'':'🌊 Lege mehr Wasser direkt vor die Stege im Hafen, dann fährt dein Fischerboot los.'}
 // Was fehlt noch, damit ein Zug fährt?
 function railTip(){if(siteOf(B).cells.size)return '';const t=bahnNet(B,siteOf(B));return !t.stations.length?'🚆 Stelle einen Bahnhof neben die Gleise, dann fährt ein Zug.':simOf(B).bahn&&(Bahn.plan(simOf(B).bahn,Object.assign(t,{link:linkInfo(B)})),simOf(B).bahn.trains.length)?'':'🚆 Baue mindestens 4 Gleise hintereinander, direkt am Bahnhof vorbei.'}
 // Ein Finger waagerecht wischen = drehen, zwei Finger = zoomen und schieben, Tippen = bauen
 camGesture(cv,()=>ED&&ED.cam,redraw,(x,y)=>!schau&&full()||act(x,y),()=>{if(B.city&&window.cityTone)cityTone.tap()});
 cv.onwheel=e=>{e.preventDefault();zoom(e.deltaY<0?1.12:1/1.12)};
 const zoom=f=>{const c=ED.cam,s=Math.max(.07,Math.min(3,c.s*f));f=s/c.s;c.s=s;c.ox*=f;c.oy*=f;redraw()};
 // Werkzeuge
 const tool=(t,m,lab)=>{const on=ED.mode===m&&S.vh!==B.id,b=btn(t,()=>{ED.mode=m;S.vh=null;render()},on?'on':'');b.setAttribute('aria-label',lab);b.setAttribute('aria-pressed',String(on));return b};
 const bar=h('div',{className:'bwseg'},tool('Bauen','build','Bauen'),tool('Abbauen','del','Abbauen'),B.city?tool('Verkaufen','vk','Gebäude verkaufen'):btn('Verkaufen',()=>{if(!angebot(n,B)){tell('Hier ist noch nichts gebaut. Baue zuerst etwas, dann kannst du es verkaufen.');return}S.vh=S.vh===B.id?null:B.id;render()},S.vh===B.id?'on':''),tool('Figuren','fig','Figur hinstellen')),zm=h('div',{className:'bwzm'},
  btn('↶',()=>{const u=ED.undo.pop();if(!u)return;
   if(u.g&&u.put&&isSite(u.g)){ED.undo.push(u);tell(SITETXT);return}
   if(u.g){if(u.put)takeGroup(u.g);else{if(u.v>cash(n)){ED.undo.push(u);tell(`Zum Wiederaufbauen fehlen Münzen (🪙 ${u.v}).`);return}putGroup(u.g,u.keys,u.m,u.v);if(isHaus(u.m))say(`↶ ${u.m.name} steht wieder da.`+(u.v?` −${muenzen(u.v)}`:''))}store();upd();redraw();if(S.vk)render();return}
   const [k,b,f,p]=u;swap(k,b,p);delete B.f[k];if(f)B.f[k]=f;store();upd();redraw()}),
  btn('＋',()=>zoom(1.25)),btn('－',()=>zoom(.8)));
 [...zm.children].forEach((b,i)=>b.setAttribute('aria-label',['Rückgängig','Größer','Kleiner'][i]));if(schau)zm.firstElementChild.style.display='none';
 const pal=h('div',{className:'bwpal'});
 const shipTile=([t,name,e,c])=>{const has=(B.sf||'').includes(t),b=h('button',{type:'button',disabled:has,onclick:()=>{if(!seeNet(B,NOSITE).ports.length){tell(`⚓ Zuerst brauchst du einen Hafen (🏘️ Gebäude, 🪙 ${GEBD.hafen.p}).`);return}S.sf=t;render()}},shipIcon(t),h('span',{textContent:t==='k'?'Kreuz\u00ADfahrt\u00ADschiff':name}),h('span',{className:'lk',textContent:has?'✓ gekauft':'🪙 '+c}));
  b.setAttribute('aria-label',name+(has?', schon gekauft':', kostet '+muenzen(c)));pal.append(b)};
 if(ED.mode==='fig'){
  if(!figs.length)pal.append(h('p',{className:'mut',textContent:'Du hast noch keine Bausteinfiguren. Baue zuerst eine Figur, dann kannst du sie hier hinstellen.'}));
  figs.forEach((F,i)=>{const b=h('button',{type:'button',className:ED.fig===i?'on':'',onclick:()=>{ED.fig=i;render()}}),d=h('div',{className:'fi'});d.innerHTML=window.figSvg?figSvg(F.fig,'-20 -8 160 200',false):'';b.append(d,h('span',{textContent:F.name}));pal.append(b)});
 }else if(placing()&&ED.cat==='h'){
  for(const T of GEB){const lk=isLock(n,T.u,p),b=h('button',{type:'button',className:ED.gsel===T.id?'on':'',disabled:lk,onclick:()=>{ED.gsel=T.id;tell(`${T.e} ${T.name} (${T.w}×${T.d} Felder, 🪙 ${T.p}): tippe auf eine freie Wiese.`)
    ;[...pal.children].forEach(x=>x.classList.toggle('on',x===b))}});
   const src=tIcon(T),ic=src.cloneNode();ic.getContext('2d').drawImage(src,0,0);b.append(ic,h('span',{textContent:T.name}),h('span',{className:'lk',textContent:lk?lockTxt(T.u):'🪙 '+T.p}));
   b.setAttribute('aria-label',T.name+(lk?', gesperrt':', kostet '+muenzen(T.p)));pal.append(b)}
 }else if(placing()&&mond){
  const st=weltStand(n,W);
  for(const T of W.T){const lk=T.fo>st.f,b=h('button',{type:'button',className:ED.msel===T.id?'on':'',disabled:lk,onclick:()=>{ED.msel=T.id;tell(`${T.e} ${T.name} (${T.w}×${T.d} Felder, 🪙 ${T.p}): tippe auf ${FREI}.`);[...pal.children].forEach(x=>x.classList.toggle('on',x===b))}});
   const src=tIcon(T),ic=src.cloneNode(),x=T.fo-st.f;ic.getContext('2d').drawImage(src,0,0);b.append(ic,h('span',{textContent:T.name.replace('Sauerstoff-','Sauer\u00ADstoff-').replace('Raketen-','Raketen-\u200B').replace('Mondauto-','Mondauto-\u200B').replace('Schildkröten-','Schild\u00ADkröten-').replace('Aussichts','Aussichts\u00AD')}),h('span',{className:'lk',textContent:lk?'🔒 '+(x>1?`noch ${st.rest+(x-1)*Mond.JE}`:`noch ${st.rest}`):'🪙 '+T.p}));
   b.setAttribute('aria-label',T.name+(lk?`, noch ${st.rest+(x-1)*Mond.JE} richtige Antworten`:', kostet '+muenzen(T.p)));pal.append(b)}
 }else if(placing()&&ED.cat==='v'){
  for(const T of WW){const no=wwNein(T),st=wwHier(T),b=h('button',{type:'button',className:ED.wsel===T.id?'on':'',onclick:()=>{if(no){tell(no);return}ED.wsel=T.id;tell(`${T.e} ${T.name} (${T.w}×${T.d} Felder): tippe auf eine freie Wiese.`);[...pal.children].forEach(x=>x.classList.toggle('on',x===b))}});
   b.append(bwAufBild(n,T.id),h('span',{textContent:T.name.replace('Leuchtturm','Leucht\u00ADturm')}),h('span',{className:'lk',textContent:st?'✓ steht':no?'🔒':'Bauplatz frei'}));if(no&&!st)b.style.opacity='.55';b.setAttribute('aria-label',T.name+(st?', steht schon':no?', gesperrt':', Bauplatz frei'));pal.append(b)}
 }else if(placing()&&ED.cat==='m'){
  const hs=houses();
  if(!hs.length)pal.append(h('p',{className:'mut',textContent:'Du hast noch kein eigenes Haus. In der Haus-Werkstatt kannst du eins aus Einzelteilen bauen.'}));
  for(const H of hs){const T=houseT(H),b=h('button',{type:'button',className:ED.hsel===H.id?'on':'',onclick:()=>{ED.hsel=H.id;tell(`🏡 ${T.name} (${T.w}×${T.d} Felder, 🪙 ${T.p}): tippe auf eine freie Wiese.`);[...pal.children].forEach(x=>x.classList.toggle('on',x===b))}});
   const src=tIcon(T,'h:'+H.id+':'+(H.t||0)),ic=src.cloneNode();ic.getContext('2d').drawImage(src,0,0);b.append(ic,h('span',{textContent:H.name}),h('span',{className:'lk',textContent:'🪙 '+T.p}));
   b.setAttribute('aria-label',H.name+', kostet '+muenzen(T.p));pal.append(b)}
  const wb=btn('🛠️ Zur Haus-Werkstatt',()=>go({view:'werkstatt',cl:S.cl,who:n}));pal.append(wb);
 }else if(ED.mode==='build'){
  const ord=d=>typeof d.u==='number'?d.u:1e4;
  for(const d of Object.values(DEF).filter(d=>d.g===ED.cat).sort((a,b)=>ord(a)-ord(b))){const lk=isLock(n,d.u,p),b=h('button',{type:'button',className:ED.sel===d.id?'on':'',disabled:lk,onclick:()=>{ED.sel=d.id;render()}});
   const src=iconOf(d.id,ED.dir),ic=src.cloneNode();b.append(ic,h('span',{textContent:d.id==='heli'?'Hub\u00ADschrauber\u00ADplatz':d.name}));if(B.city&&!lk)b.append(h('span',{className:'lk',textContent:'🪙 '+costOf(d.id)}));ic.getContext('2d').drawImage(src,0,0);
   if(lk)b.append(h('span',{className:'lk',textContent:lockTxt(d.u)}));b.setAttribute('aria-label',d.name+(lk?', gesperrt':''));pal.append(b)}
  if(ED.cat==='w')for(const T of Schiff.SHIPS)shipTile(T);
 }else if(ED.mode==='del')pal.append(h('p',{className:'mut',textContent:'Tippe auf einen Block oder eine Figur, um sie wegzunehmen.'}));
 const top=h('div',{className:'bwtop'}),kasse=h('button',{type:'button',className:'bwk',onclick:()=>{S.kasse=schau||!S.kasse;zeig()}});
 // Münzen immer sichtbar: Anzeige oben auf dem Bauplatz, ändert sich sofort beim Bauen und Abbauen. Antippen zeigt die Stadtkasse.
 let lastC=null;
 function upd(){if(!B.city)return;const C=census(B),c=cash(n);kasse.replaceChildren(...[`🪙 ${c}`,`${mond?X.leute:'👥'} ${C.people}`,`😊 ${C.happy}/${C.need.length}`].map(t=>h('span',{textContent:t})));
  kasse.setAttribute('aria-label',`Stadtkasse anzeigen: ${muenzen(c)}, ${C.people} ${mond?'Betten':'Einwohner'}, Zufriedenheit ${C.happy} von ${C.need.length}`);
  if(lastC!==null&&lastC!==c){kasse.classList.remove('up','down');void kasse.offsetWidth;kasse.classList.add(c>lastC?'up':'down')}lastC=c}
 if(B.city)upd();
 const nb=btn(ED.nt?'☀️ Tag':'🌙 Nacht',()=>{ED.nt=ED.nt?0:1;nb.textContent=ED.nt?'☀️ Tag':'🌙 Nacht';kick()});nb.setAttribute('aria-label','Tag oder Nacht');top.append(nb);
 // Musik und Stadtgeräusche (startet beim ersten Tippen)
 if(B.city&&window.cityTone){const tb=cityTone.button();if(tb)top.append(tb);cityTone.attach(()=>cv.isConnected&&S.view==='bau',()=>ED.nv,X?X.id:'')}
 // Müll: antippen räumt ihn weg, mit Betriebshof fährt das Müllauto. Kostet nie Münzen.
 const mbx=h('div',{className:'bwev',role:'status'});let mL=null,mD=simOf(B).mdone;
 function trash(){
  if(!B.city)return;mL=Muell.list(B);const m=mL.length,hof=Muell.depot(B,siteOf(B));mbx.style.display=m?'':'none';
  const t=!m?'':hof?'🚛 Das Müllauto räumt gerade die Straßen auf.':`🗑️ Auf den Straßen ${m>1?`liegen ${m} Müllstücke`:'liegt 1 Müllstück'}. Tippe den Müll an, dann ist er weg.`+(Object.values(B.gp).some(g=>g.t==='betriebshof')?' Der Betriebshof ist gerade eine Baustelle.':m>=4?' Mit einem Betriebshof macht das ein Müllauto.':'');
  if(mbx.textContent!==t)mbx.textContent=t}
 // Ohne Bewegungen räumt die Müllabfuhr sofort auf
 if(B.city&&window.animOn&&!animOn()&&Muell.depot(B,siteOf(B))&&Muell.list(B).length){Muell.take(B);saveB();upd()}
 trash();
 // Ereignisse: Feuer und Räuber (nur solange das Kind in der Stadt ist)
 // Die Meldung steht unter der Stadt. Antippen schließt sie, sonst geht sie nach 15 Sekunden von selbst weg.
 const evt=h('span',{role:'status'}),evx=h('button',{type:'button'},sym('x')),evb=h('div',{className:'bwev evm',onclick:()=>evZu()},evt,evx);evx.setAttribute('aria-label','Meldung schließen');
 const evZu=()=>{ED.evMsg='';evb.style.display='none'};
 if(ED.evMsg)evt.textContent=ED.evMsg;else evb.style.display='none';
 ED.evZu=evZu;
 const say=t=>{const e=ED;e.evMsg=t;evt.textContent=t;evb.style.display='';evb.classList.remove('pop');void evb.offsetWidth;evb.classList.add('pop');
  clearTimeout(e.evT);e.evT=setTimeout(()=>{if(ED===e)e.evZu()},15000)};
 if(B.city){const gn=giftNote(n);if(gn)say(gn)}
 if(wuchs)say(wuchs.s>=Wunder.STUFEN?`🎉 Dein Weltwunder ist fertig: ${wuchs.T.name}!`:`🏛️ ${wuchs.T.name} ist gewachsen! Stufe ${wuchs.s} von ${Wunder.STUFEN}. Tippe das Weltwunder an.`)
 const dmgN=()=>Object.keys(B.dmg||{}).filter(k=>B.b[k]).length,repCost=()=>Object.keys(B.dmg||{}).filter(k=>B.b[k]).reduce((a,k)=>a+Math.max(2,costOf(B.b[k])),0);
 const rep=btn('',()=>{const c=repCost();if(c>cash(n)){say(`🔧 Die Reparatur kostet 🪙 ${c}, du hast ${cash(n)}. Beantworte Fragen, dann bekommst du Münzen!`);return}addCoin(n,-c);B.dmg={};store();say(`🔧 Alles repariert für 🪙 ${c}. Die Stadt sieht wieder schön aus!`);render()},'bwrep');
 if(B.city&&dmgN()){rep.textContent=`🔧 ${dmgN()} reparieren · 🪙 ${repCost()}`}
 const bigs=()=>Object.keys(B.b).filter(k=>{const d=DEF[parseB(B.b[k])[0]];if(!d||d.k==='x'||d.p==='road'||d.p==='sidewalk'||d.hh)return false;const [x,y,z]=k.split(',').map(Number);return !isWW(B.gp[B.grp[k]])&&!B.b[x+','+y+','+(z+1)]&&!(B.dmg&&B.dmg[k])&&!siteOf(B).cells.has(k)});
 const pickOne=a=>a[Math.floor(Math.random()*a.length)];
 if(ED.evNext===undefined)ED.evNext=performance.now()+25000+Math.random()*20000;
 const own=k=>!!census(B).c[k==='pol'?'polizei':'feuerwehr'],from=H=>`aus „${H.X.name}“`;
 const send=(E,k,x,y)=>{E.g=guestTo(B,k,x,y,'aus '+E.help.X.name)||{at:1};if(window.cityTone)cityTone.siren(k)};
 // Hilfe ist fertig: verbrauchen, das Fahrzeug fährt zurück
 const sent=(E,k)=>{useHelp(B,k,E.help);E.g.back=1};
 function startFire(k){const fw=own('fw'),H=fw?null:helpIn(n,B,'fw');ED.ev={type:'fire',k,t0:performance.now(),fw,help:H};say(fw?'🔥 Feuer! Die Feuerwehr ist schon unterwegs …':H?`🔥 Feuer! Die Feuerwehr ${from(H)} kommt zu Hilfe …`:'🔥 Feuer! Oh nein, die Stadt hat noch keine Feuerwache …')}
 function startRob(){const pol=own('pol'),H=pol?null:helpIn(n,B,'pol'),w=Math.random()<.5?'s':'l',nm=Raub.art(w).name;simOf(B).rb={k:'rb',w};ED.ev={type:'rob',w,nm,t0:performance.now(),pol,help:H};say(`🦹 ${nm} schleicht durch die Stadt! `+(pol?'Die Polizei sucht den Räuber schon …':H?`Die Polizei ${from(H)} kommt zu Hilfe …`:'Es gibt keine Polizei, die den Räuber fängt …'))}
 window.bwEvent=t=>{if(S.view!=='bau'||!B.city)return;ED.ev=null;const a=bigs();if(t==='fire'&&a.length)startFire(pickOne(a));else startRob();kick()};
 // Räuber aus der anderen Stadt: bleibt, bis ihn die Polizei fängt oder das Kind genug Fragen gelöst hat
 function kidRob(E,R,ts){
  const sm=simOf(B);
  if(!R||R.rs.i!==E.i){sm.rb=null;if(E.g)E.g.back=1;end(`🦹 ${E.nm} ist weg. Alle deine Münzen sind wieder da.`,1);return}
  if(!sm.rb)sm.rb={k:'rb',w:R.k};
  if(!E.pol&&!E.help&&!(ts<E.chk)){E.chk=ts+1000;E.pol=own('pol');E.help=E.pol?null:helpIn(n,B,'pol');E.t0=ts;if(E.pol)say(`🚓 Deine Polizei sucht ${E.nm} schon …`);else if(E.help)say(`🚓 Die Polizei ${from(E.help)} kommt zu Hilfe …`)}
  if(caught(E,sm,ts)){const t=robDone(n,B,R,1),w=E.help?`Die Polizei ${from(E.help)}`:'Deine Polizei';saveB();end(`🚓 ${w} hat ${E.nm} gefangen!${t}`,1)}
 }
 // Polizei fährt zum Räuber und schnappt ihn. true = fertig
 function caught(E,sm,ts){
  const el=ts-E.t0,r=sm.rb;if(!r.init)return false;
  if(E.help){if(el>1500&&!E.g){r.hold=1;send(E,'pol',Math.floor(r.x),Math.floor(r.y))}
   if(!E.g||!E.g.at)return false;E.ta=E.ta||ts;r.caught=1;if(ts-E.ta<3000)return false;sent(E,'pol');sm.rb=null;return true}
  if(!E.pol)return false;
  if(el>2000&&!E.car){E.car=park(B,'pol',Math.floor(r.x),Math.floor(r.y))||1;if(window.cityTone)cityTone.siren('pol')}if(el>3500)r.caught=r.hold=1;
  if(el<=6500)return false;if(E.car&&E.car.hold)E.car.hold=0;sm.rb=null;return true;
 }
 function evTick(ts){
  const E=ED.ev,R=robIn(n,B);
  if(E&&E.kid){kidRob(E,R,ts);return}
  if(!E){
   if(R&&R.rv){ED.ev={type:'rob',kid:1,i:R.rs.i,nm:R.name,t0:ts};simOf(B).rb={k:'rb',w:R.k};say(`🦹 ${R.name} aus „${R.X.name}“ schleicht durch die Stadt!`);return}
   if(ts>(ED.fixAt||0)){ED.fixAt=ts+1000;const H=dmgN()?helpIn(n,B,'fw'):null;   // Hilfe repariert, was schon kaputt ist
    if(H){ED.ev={type:'fire',fix:1,k:Object.keys(B.dmg).find(k=>B.b[k]),t0:ts,help:H};say(`🚒 Die Feuerwehr ${from(H)} kommt und repariert alles …`);return}}
   if(ts>ED.evNext&&bigs().length>=8){Math.random()<.5?startFire(pickOne(bigs())):startRob()}return}
  const el=ts-E.t0,sm=simOf(B);
  if(E.type==='fire'){const [fx,fy]=E.k.split(',').map(Number);
   if(!B.b[E.k]){if(E.g)E.g.back=1;ED.ev=null;return}
   if(E.help){if(el>1000&&!E.g)send(E,'fw',fx,fy);
    if(E.g&&E.g.at){E.ta=E.ta||ts;E.water=1;if(ts-E.ta>4500){sent(E,'fw');if(E.fix){B.dmg={};store()}else saveB();end(`🚒 Die Feuerwehr ${from(E.help)} hat ${E.fix?'alles repariert':'das Feuer gelöscht'}. Danke, ${E.help.o}!`,1)}}}
   else if(E.fw){if(el>1500&&!E.truck){E.truck=park(B,'fw',fx,fy)||1;if(window.cityTone)cityTone.siren('fw')}if(el>3000)E.water=1;
    if(el>8000){if(E.truck&&E.truck.hold)E.truck.hold=0;end('🚒 Die Feuerwehr hat das Feuer gelöscht. Gut, dass du eine Feuerwache hast!')}}
   else if(el>11000){B.dmg=B.dmg||{};B.dmg[E.k]=1;store();end(`🔥 Das Feuer hat einen Block kaputt gemacht. Mit 🔧 kannst du ihn reparieren. Eine Feuerwache (🪙 ${COST.feuerwehr}) löscht Feuer sofort!`,1)}
  }else{if(!sm.rb){ED.ev=null;return}
   if(E.pol||E.help){if(caught(E,sm,ts)){addCoin(n,5);const t=Haus.fangen(B,dstr(new Date()),siteOf(B),E.w);saveB();end(`🚓 Die Polizei ${E.help?from(E.help)+' ':''}hat ${E.nm} geschnappt!${t} Er zahlt 5 Münzen Strafe in deine Stadtkasse.`,1)}}
   else if(el>10000){sm.rb=null;const w=Math.floor(Math.random()*3),a=bigs();
    if(w===0||!a.length){const st=Math.min(cash(n),8);addCoin(n,-st);saveB();end(`🦹 ${E.nm} hat ${muenzen(st)} geklaut und ist weggerannt! Eine Polizeiwache (🪙 ${COST.polizei}) fängt Räuber.`,1)}
    else if(w===1){const k=pickOne(a);B.dmg=B.dmg||{};B.dmg[k]=1;store();end(`🦹 ${E.nm} hat etwas kaputt gemacht und ist weggerannt! Mit 🔧 kannst du es reparieren. Eine Polizeiwache (🪙 ${COST.polizei}) fängt Räuber.`,1)}
    else{startFire(pickOne(a));say(`🦹🔥 ${E.nm} hat ein Feuer gelegt und ist weggerannt!`+(ED.ev.fw||ED.ev.help?' Die Feuerwehr kommt!':''))}}
  }
 }
 // Sind die Bewegungen ausgeschaltet, wirken Polizei und Feuerwehr sofort
 if(B.city&&window.animOn&&!animOn()){
  const R=robIn(n,B),H=R&&!own('pol')?helpIn(n,B,'pol'):null;
  if(R&&(H||own('pol'))){if(H)useHelp(B,'pol',H);const t=robDone(n,B,R,1);saveB();say(`🚓 ${H?`Die Polizei ${from(H)}`:'Deine Polizei'} hat ${R.name} gefangen!${t}`)}
  const F=dmgN()?helpIn(n,B,'fw'):null;if(F){useHelp(B,'fw',F);B.dmg={};store();say(`🚒 Die Feuerwehr ${from(F)} hat alles repariert. Danke, ${F.o}!`)}
 }
 if(B.city&&!mond)mailTick(n,B,0,say);
 function end(t,re){ED.ev=null;ED.evNext=performance.now()+50000+Math.random()*50000;say(t);if(re)setTimeout(()=>{if(S.view==='bau')render()},50)}
 let info=null;
 if(B.city&&S.kasse){const C=census(B);info=h('div',{className:'mcardx bwinfo'},
   h('p',{style:'font-weight:700',textContent:`🪙 ${muenzen(cash(n))} in der Stadtkasse`}),
   ...(hidden(n)?[h('p',{textContent:`🦹 Dazu ${muenzen(hidden(n))}, die der Räuber versteckt hat. Du bekommst sie zurück.`})]:[]),
   h('p',{textContent:`Jede richtige Antwort bringt Münzen: ${perText(S.cl)}. Jede Aufgabe zählt nur einmal. Bauen kostet Münzen. Für ein verkauftes Gebäude bekommst du ${VKP} % vom Kaufpreis. Bei Straßen und einzelnen Teilen bekommst du zurück, was du bezahlt hast.`}),
   ...(mond?[h('p',{textContent:`${C.people} × `+X.nichts})]:[h('p',{textContent:`Jeden Tag: +${taxOf(n,B,C)} Steuern von Läden, Büros und Wohnungen, −${C.out} Gehalt für Krankenhaus, Polizei und Feuerwehr. Alle deine Städte zusammen bringen höchstens ${muenzen(TAXMAX)} Steuern am Tag.`})]),
   ...(B.last?[h('p',{className:'mut',textContent:`Seit deinem letzten Besuch (${B.last.days} Tag${B.last.days>1?'e':''}): +${B.last.inc} Steuern, −${B.last.out} Gehälter.`})]:[]),
   h('p',{style:'font-weight:700;margin-top:6px',textContent:mond?`😊 Das braucht deine ${X.titel}: ${C.happy} von ${C.need.length}`:`😊 Zufriedenheit ${C.happy} von ${C.need.length}`}),
   ...C.need.map(([i,t,ok])=>h('p',{className:ok?'':'mut',textContent:(ok?'✅ ':'⬜ ')+i+' '+t})))}
 const nm=h('input',{type:'text',maxLength:24,value:B.name,placeholder:mond?'Name der '+X.titel:B.city?'Name der Stadt':'Name des Hauses',oninput:e=>{B.name=e.target.value.trim()||B.name;store()}});nm.setAttribute('aria-label','Name des Baus');
 const hint=h('p',{className:'mut bwhint',role:'status',textContent:schau?'':placing()?`Wähle ein Gebäude und tippe auf ${FREI}. `+(ED.top?'Die Vorderseite zeigt nach unten. ':'')+'Ein Finger '+(ED.top?'schiebt den Plan':'wischt waagerecht und dreht die Darstellung')+', zwei Finger zoomen.':ED.mode==='build'&&B.city&&ED.sel==='heli'?'🚁 Tippe oben auf ein flaches Dach, dann landet dort ein Hubschrauber.':ED.mode==='build'&&B.city&&ED.sel==='gleis'?'🚆 Tippe auf die Wiese, um Gleise zu legen. Tippst du auf eine Straße, entsteht ein Bahnübergang. Ein Bahnhof daneben bringt den Zug.':ED.mode==='build'&&B.city&&(ED.sel==='hoch'||ED.sel==='ghoch')?(ED.sel==='hoch'?'🌉 Tippe auf eine Straße oder ein Gleis':'🌉 Tippe auf eine Straße')+'. Die Brücke führt mit Rampen darüber und braucht auf beiden Seiten 2 Felder Platz.':ED.mode==='build'&&B.city&&ED.sel==='see'?'🌊 Tippe auf die Wiese und lege einen Fluss oder See an. Straßen und Gleise darüber werden zur Klappbrücke. Schiffe brauchen einen Hafen (🏘️ Gebäude).':ED.mode==='build'?'Tippe auf den Boden oder einen Block. Ein Finger '+(ED.top?'schiebt den Plan':'wischt waagerecht und dreht die Darstellung')+', zwei Finger zoomen.':ED.mode==='vk'?`Tippe auf ein Gebäude, um es zu verkaufen. Auch deine selbst gebauten Häuser gehen. Du bekommst ${VKP} % vom Kaufpreis.`:B.city&&ED.mode==='del'?`Tippe auf etwas, um es abzureißen. Bei Straßen und einzelnen Teilen bekommst du den Preis zurück, für ganze Gebäude ${VKP} %.`:''});
 let tabs=null;
 if(ED.mode==='build'){
  tabs=h('div',{className:'bwtabs'});
  for(const [g,t] of GR){if(!grSet(B).has(g))continue;const b=btn(t,()=>{ED.cat=g;if(g==='w')ED.sel='see';else if(ED.sel==='see')ED.sel='strasse';render()},ED.cat===g?'on':'');tabs.append(b)}
 }
 // Land kaufen: neues Land kommt an den vorderen Rändern dazu, alles Gebaute bleibt auf seinem Feld
 const land=[],nx=B.city&&ED.mode==='build'?landNext(B):null;
 if(nx&&S.land){const [m,c]=nx,row=h('div',{className:'subj'}),ok=c<=cash(n),zu=()=>{S.land=false;render()};
  if(ok)row.append(btn('Ja, kaufen',()=>{if(c>cash(n)){render();return}
   addCoin(n,-c);B.n=m;S.land=false;store();ED.cam=null;ED.all=1;say(`${mond?X.e+' Mehr Platz! Deine '+X.titel:'🌳 Neues Land! Deine Stadt'} ist jetzt ${m} × ${m} Felder groß.`);render()},'pri'));
  row.append(btn(ok?'Nein':'OK',zu));row.style.marginTop='8px';
  land.push(h('div',{className:'fb '+(ok?'ok':'no'),role:'alert'},h('p',{textContent:ok?`${mond?X.boden:'Land'} für 🪙 ${muenzen(c)} kaufen? Deine ${mond?X.titel:'Stadt'} wächst von ${B.n} × ${B.n} auf ${m} × ${m} Felder.`:`Dafür reichen die Münzen noch nicht. ${mond?X.derBoden:'Das Land'} kostet 🪙 ${c}, du hast ${cash(n)}. Beantworte Fragen, dann bekommst du neue Münzen!`}),row))}
 else if(nx){const b=btn(`${mond?X.boden:'🌳 Land'} kaufen: ${nx[0]} × ${nx[0]} Felder · 🪙 ${nx[1]}`,()=>{S.land=true;render()},'bwland');land.push(b)}
 // Schnellzug kaufen, sobald ein Bahnhof steht; danach zwischen beiden Zügen wechseln
 const zug=[];
 if(B.city&&ED.mode==='build'&&(B.sz||bahnNet(B,NOSITE).stations.length)){
  if(B.sz)zug.push(btn(B.sz===1?'🚄 Schnellzug fährt · zum normalen Zug wechseln':'🚆 Normaler Zug fährt · zum Schnellzug wechseln',()=>{B.sz=B.sz===1?2:1;store();render()},'bwland'));
  else if(S.sz){const ok=FAST<=cash(n),row=h('div',{className:'subj'}),zu=()=>{S.sz=false;render()};
   if(ok)row.append(btn('Ja, kaufen',()=>{if(FAST>cash(n)){render();return}addCoin(n,-FAST);B.sz=1;S.sz=false;store();say('🚄 Dein Schnellzug ist da! Er ist fast doppelt so schnell.');render()},'pri'));
   row.append(btn(ok?'Nein':'OK',zu));row.style.marginTop='8px';
   zug.push(h('div',{className:'fb '+(ok?'ok':'no'),role:'alert'},h('p',{textContent:ok?`Schnellzug für 🪙 ${muenzen(FAST)} kaufen? Er fährt dann auf deinen Gleisen.`:`Dafür reichen die Münzen noch nicht. Der Schnellzug kostet 🪙 ${FAST}, du hast ${cash(n)}. Beantworte Fragen, dann bekommst du neue Münzen!`}),row))}
  else zug.push(btn(`🚄 Schnellzug kaufen · 🪙 ${FAST}`,()=>{S.sz=true;render()},'bwland'));
 }
 // Schiffe kaufen: braucht einen Hafen, jedes Schiff gibt es einmal je Stadt
 const sfBox=[],sfT=B.city&&ED.mode==='build'&&ED.cat==='w'&&S.sf?Schiff.SHIPS.find(x=>x[0]===S.sf):null;
 if(sfT){const [t,name,e,c]=sfT,ok=c<=cash(n),row=h('div',{className:'subj'}),zu=()=>{S.sf='';render()};
  if(ok)row.append(btn('Ja, kaufen',()=>{if(c>cash(n)||(B.sf||'').includes(t)){zu();return}addCoin(n,-c);B.sf=Schiff.SHIPS.map(x=>x[0]).filter(x=>x===t||(B.sf||'').includes(x)).join('');S.sf='';store();
   say(`${e} Gekauft: ${name}! `+(siteOf(B).cells.size&&!seeNet(B,siteOf(B)).ports.length?'Der Hafen ist noch eine Baustelle. Danach geht es los.':Schiff.sails(seeNet(B,siteOf(B)))?'Schau mal in deinen Hafen.':'Lege noch mehr Wasser vor den Hafen, dann geht es los.'));render()},'pri'));
  row.append(btn(ok?'Nein':'OK',zu));row.style.marginTop='8px';
  sfBox.push(h('div',{className:'fb '+(ok?'ok':'no'),role:'alert'},h('p',{textContent:ok?`${e} ${name} für 🪙 ${muenzen(c)} kaufen?`:`Dafür reichen die Münzen noch nicht. ${name}: 🪙 ${c}, du hast ${cash(n)}. Beantworte Fragen, dann bekommst du neue Münzen!`}),row))}
 // Zoo angetippt: Tiere kaufen und Steckbriefe lesen
 const zoo=[];
 if(S.zoo&&B.city&&B.gp[S.zoo.g]&&!weg)zoo.push(zooBox(B.gp[S.zoo.g],cash(n),T=>{
  const g=S.zoo.g,m=B.gp[g];if(!m||T.p>cash(n)||Zoo.ok(m.tz).includes(T.id)){render();return}
  addCoin(n,-T.p);B.gp[g]=Object.assign({},m,{p:(m.p||0)+T.p,tz:Zoo.ok((m.tz||'')+T.id)});store();S.zoo={g,a:T.id,w:0,neu:1};render()}));else S.zoo=null;
 // Weltwunder angetippt: Stand und Wissen, je Stufe ein Satz
 const wun=[];
 if(S.wun&&B.city&&!weg&&isWW(B.gp[S.wun])&&WWD[B.gp[S.wun].t]){
  const m=B.gp[S.wun],T=WWD[m.t],z=wwZahl(n,wwAlle(n)[T.ww]),s=m.s||0,x=btn('✕',()=>{if(window.sayStop)sayStop();S.wun=null;render()},'zu');x.setAttribute('aria-label','Schließen');
  const i=h('i');i.style.width=100*z/Wunder.ZIEL+'%';
  wun.push(h('div',{className:'mcardx bwzoo'},h('div',{className:'zk'},h('b',{textContent:`${T.e} ${T.name}`}),...(s&&window.sayBtn?[sayBtn('wun',T.name+' vorlesen',()=>[T.name,...T.info.slice(0,s)].join('. '))]:[]),x),
   h('div',{className:'mbar'+(z>=Wunder.ZIEL?' ok':'')},i),h('p',{textContent:z>=Wunder.ZIEL?'🎉 Fertig gebaut!':`${z} von ${Wunder.ZIEL} richtigen Antworten. Noch ${Wunder.JE-z%Wunder.JE} bis zur nächsten Stufe.`}),
   ...T.info.slice(0,s).map(t=>h('p',{className:'zw',textContent:'💡 '+t})),...(s<Wunder.STUFEN?[h('p',{className:'mut',textContent:'Mit jeder Stufe erfährst du etwas Neues.'})]:[])));
 }else S.wun=null;
 // Stand der Forschung und das angetippte Mondgebäude mit einem Satz Wissen
 const mo=[];
 if(mond){const st=weltStand(n,W),i=h('i');i.style.width=(st.alle?100:100*(Mond.JE-st.rest)/Mond.JE)+'%';const nx=W.T.find(T=>T.fo===st.f+1);
  if(S.mg&&B.gp[S.mg]&&GEBD[B.gp[S.mg].t]&&!weg){const T=GEBD[B.gp[S.mg].t],x=btn('✕',()=>{if(window.sayStop)sayStop();S.mg=null;render()},'zu');x.setAttribute('aria-label','Schließen');
   mo.push(h('div',{className:'mcardx bwzoo'},h('div',{className:'zk'},h('b',{textContent:`${T.e} ${T.name}`}),...(window.sayBtn?[sayBtn('welt',T.name+' vorlesen',()=>T.name+'. '+T.info)]:[]),x),h('p',{className:'zw',textContent:'💡 '+T.info})))}
  else S.mg=null;
  if(ED.mode==='build'&&ED.cat===X.cat)mo.push(h('div',{className:'mcardx bwzoo'},h('p',{textContent:nx?`🔎 Noch ${st.rest} neue richtige Antworten, dann gibt es: ${nx.e} ${nx.name}.`:X.alle}),h('div',{className:'mbar'+(nx?'':' ok')},i)));
 }
 // Gebäude mit ⛏️ oder 💰 angetippt: erst fragen, dann verkaufen
 const vkBox=[];
 if(S.vk&&B.city&&weg&&B.gp[S.vk]){
  const g=S.vk,m=B.gp[g],row=h('div',{className:'subj'});
  row.append(btn(isWW(m)?'Ja, wegnehmen':'Ja, verkaufen',()=>{S.vk=null;if(!B.gp[g]){render();return}
   const no=isSite(g)?SITETXT:padOn(B,g)?PADTXT:'';if(no){say(no);render();return}
   const v=takeOut(g);say(isWW(m)?`${m.e} ${m.name} ist weg. Unter „🏛️ Weltwunder“ kannst du es wieder aufstellen.`:`💰 Verkauft: ${m.name}! +${muenzen(v)} für deine Stadtkasse.`);render()},'pri'),btn('Nein, behalten',()=>{S.vk=null;render()}));
  row.style.marginTop='8px';
  vkBox.push(h('div',{className:'fb ok',role:'alert'},h('p',{textContent:isWW(m)?`${m.e} ${m.name} wegnehmen? Dein Fortschritt bleibt. Du kannst es kostenlos woanders wieder aufstellen.`:`${m.e||'🏠'} ${m.name} verkaufen? Gekostet hat es ${muenzen(m.p||0)}${m.t==='zoo'&&m.tz?' (mit allen Tieren)':''}. Du bekommst ${muenzen(erloes(m))}.`}),row));
 }else S.vk=null;
 if(!B.city&&S.vh===B.id){const f=vkFrage(n,B);if(f)vkBox.push(f)}
 const home=B.city?'bauwelt':'werkstatt';
 const zu=btn('← Fertig',()=>go({view:home,cl:S.cl,who:n,msg:`✓ „${B.name}“ ist gespeichert.`}),'bk');zu.setAttribute('aria-label','Fertig');
 if(B.city)top.append(topBtn(ED,cv,B,redraw,()=>render()));
 if(schau)top.append(btn('🔨 Bauen',()=>zeig()));
 // Bild oben mit den Knöpfen darauf, darunter Meldungen, dann Werkzeuge und Bauteile. Seltenes (Land, Verbinden, Name) steht unten.
 const parts=[h('h1',{className:'nurlese',textContent:mond?'Meine '+X.titel:B.city?'Meine Stadt':'Haus-Werkstatt'}),h('div',{className:'bwcv'+(GROSS.on?' gross':'')},cv,mk,h('div',{className:'bwob'},zu,...(B.city?[kasse]:[])),zm,top,grBtn()),
  ...(B.city&&dmgN()?[rep]:[]),...(siteOf(B).top.size?[h('div',{className:'bwev',textContent:`🚧 ${siteOf(B).top.size>1?siteOf(B).top.size+' Baustellen':'1 Baustelle'}: Schaffe dein Tagesziel, dann ist alles wieder repariert.`})]:[]),...(B.city?[mbx]:[]),evb,...(B.city?bwRobbed(n,B):[]),...(B.city?mailBox(n,B):[]),...(info?[info]:[]),
  ...zoo,...wun,...mo,...vkBox,bar,hint,...(tabs?[tabs]:[]),...sfBox,pal,...land,...zug,...(B.city&&!mond?linkBox(n,B,()=>{store();render()}):[]),h('label',{className:'bwname'},h('span',{className:'mut klein',textContent:mond?'Name der '+X.titel:B.city?'Name der Stadt':'Name des Hauses'}),nm)];
 if(S.del)parts.push(h('div',{className:'fb no',role:'alert'},h('p',{textContent:`„${B.name}“ wirklich abreißen und löschen?`}),h('div',{className:'subj'},btn('Ja, löschen',()=>{BS.lib[n]=lib(n).filter(x=>x.id!==B.id);saveB();ED=null;go({view:home,cl:S.cl,who:n,msg:'Bau gelöscht.'})},'pri'),btn('Nein',()=>{S.del=false;render()}))));
 else{
  // Fertiges eigenes Haus direkt in die (zuletzt bebaute) Stadt bringen
  const C=!B.city&&latestCity(n),T=C&&houseT(B);
  if(T){const g=btn(`🏙️ In „${C.name}“ hinstellen · 🪙 ${T.p}`,()=>{B.t=Date.now();saveB();PEND={bid:C.id,cat:'m',hsel:B.id};go({view:'bau',cl:S.cl,who:n,bid:C.id})},'pri');g.style.width='100%';g.style.marginTop='14px';parts.push(g)}
  else if(!B.city&&!latestCity(n))parts.push(h('p',{className:'mut',style:'margin-top:12px',textContent:'Gründe zuerst eine Stadt, dann kannst du dein Haus dort hinstellen.'}));
  if(!mond){const d=btn(B.city?'🗑 Stadt löschen':'🗑 Haus löschen',()=>{S.del=true;render()},'no');d.style.width='100%';d.style.marginTop='14px';parts.push(d)}}
 // Name erst speichern, wenn er fertig geschrieben und geprüft ist (ersetzt oninput, siehe schutz.js)
 schutzFeld(nm,n,1,B.name,v=>{B.name=v.trim()||B.name;store()});
 if(GROSS.on){
  // Alles unter dem Bild kommt in die Leiste. Ist sie zu, liegen nur die Meldungen auf dem Bild
  const rest=parts.splice(2);
  if(schau)parts[1].append(h('div',{className:'bwmsg'},...(B.city?[mbx]:[]),evb,hint));
  else{const x=h('button',{type:'button',className:'bk',onclick:()=>{GROSS.auf=0;render()}},sym('x')),pan=h('div',{className:'bwpan'},h('div',{className:'bwpk'},h('h2',{textContent:'Bauen'}),x),...rest);x.setAttribute('aria-label','Leiste schließen');
   parts.push(pan);pan.onscroll=()=>{GROSS.sc=pan.scrollTop};requestAnimationFrame(()=>{pan.scrollTop=GROSS.sc})}
 }
 app.append(...parts);
 // Beim Neuzeichnen bleibt die Reihe der Bauteile dort stehen, wo das Kind hingewischt hat
 const px=ED.mode+ED.cat;pal.scrollLeft=(ED.px||{})[px]||0;pal.onscroll=()=>{(ED.px=ED.px||{})[px]=pal.scrollLeft};
 curRedraw=redraw;requestAnimationFrame(()=>{camSize(ED,cv);if(!ED.cam)ED.cam=ED.all?fit(cv,B):startCam(cv,B);ED.all=0;if(ED.top)topView(ED.cam,true,cv,B);redraw();kick()});
 // Bewegung: Fahrzeuge, Leute, Ampeln, Tag/Nacht und fallende Blöcke
 let last=0,lastDraw=0,running=false,lastPull=0;
 function kick(){if(running)return;running=true;last=performance.now();requestAnimationFrame(loop)}
 function loop(ts){
  if(!cv.isConnected||S.view!=='bau'){running=false;return}
  const dt=Math.max(0,Math.min(.1,(ts-last)/1000));last=ts;const moving=!window.animOn||animOn();
  if(ED.nv!==ED.nt)ED.nv=moving?(ED.nt>ED.nv?Math.min(ED.nt,ED.nv+dt/1.2):Math.max(ED.nt,ED.nv-dt/1.2)):ED.nt;
  if(B.city)mov=moving||!mov.length?simStep(B,moving?dt:0,figs.map(x=>x.fig)):mov;
  if(B.city&&Muell.list(B)!==mL){trash();upd()}
  if(mD!==simOf(B).mdone){mD=simOf(B).mdone;saveB();if(!Muell.list(B).length)tell('✨ Das Müllauto ist fertig. Die Straßen sind sauber!')}
  if(B.vl&&ts-lastPull>5000){lastPull=ts;cityPull()}   // Räuber und Hilfe kommen auch an, während die Stadt offen ist
  if(B.city&&!mond&&moving){evTick(ts);mailTick(n,B,ts,say)}
  if(ED.drop&&(!moving||ts-ED.drop.t0>340))ED.drop=null;
  const busy=(B.city&&moving)||ED.nv!==ED.nt||ED.drop;
  if(cv._neu||ts-lastDraw>=33||!busy){lastDraw=ts;redraw()}
  if(busy)requestAnimationFrame(loop);else running=false;
 }
};
// ---------- Besuch: Welt des Geschwisterkinds nur ansehen (Daten kommen aus besuch.js) ----------
// Städte nehmen die eigenen Figuren mit (wf), damit sie auch beim Besuch herumlaufen
window.bwMine=n=>{const F=myFigs(n).slice(-6).map(x=>x.fig);return lib(n).filter(B=>!Mond.ist(B)||B.ld).map(B=>{const s=siteOf(B),x=Object.assign({},B.city&&F.length?{wf:F}:{},s.cells.size?{bs:[[...s.cells],[...s.top]]}:{});return Object.keys(x).length?Object.assign({},B,x):B})};
const figOk=v=>{if(!v||typeof v!=='object'||Array.isArray(v))return null;const o={};for(const k of Object.keys(v).slice(0,40))if(/^[a-zA-Z]{1,12}$/.test(k)&&typeof v[k]==='string'&&/^[#a-zA-Z0-9_]{1,24}$/.test(v[k]))o[k]=v[k];return o};
// Fremde Daten prüfen: nur bekannte Bauteile, gültige Felder, Figuren als Objekt
window.bwClean=function(L){
 if(!Array.isArray(L))return [];const out=[],KK=/^\d{1,2},\d{1,2},\d{1,2}$/;
 for(const B of L.slice(0,MAXB+WELTEN.length)){if(!B||typeof B!=='object')continue;
  const o={id:'v'+String(B.id||'').replace(/[^a-z0-9]/gi,'').slice(0,20),name:String(B.name||'Bau').slice(0,24),b:{},f:{},city:!!B.city,n:Math.max(4,Math.min(LANDMAX,+B.n||12)),t:+B.t||0,dmg:{}};
  for(const k in B.b||{}){const v=B.b[k];if(KK.test(k)&&typeof v==='string'&&DEF[parseB(v)[0]])o.b[k]=v}
  for(const k in B.f||{}){const v=B.f[k];if(KK.test(k)&&v&&typeof v==='object'&&!Array.isArray(v))o.f[k]=v}
  for(const k in B.dmg||{})if(o.b[k])o.dmg[k]=1;
  if(B.sz===1)o.sz=1;
  if(o.city&&Mond.ist(B)){o.mo=0;o.ld=1;if(B.ins)o.ins=1}
  const ml=Muell.clean(B.ml);if(ml)o.ml=ml;
  if(typeof B.sf==='string'&&/^[sfk]{1,3}$/.test(B.sf))o.sf=B.sf;
  // Bahnhöfe und Flughäfen wiedererkennen, damit auch beim Besuch Züge fahren und Flugzeuge fliegen
  o.grp={};o.gp={};for(const g in B.gp||{}){const t=(B.gp[g]||{}).t;if(/^[a-z0-9]{1,24}$/.test(g)&&['bahnhof','kbahnhof','flughafen','hafen','zoo'].concat(o.ld?WGEB.map(T=>T.id):[]).includes(t))o.gp[g]=t==='zoo'?{t,tz:Zoo.ok(B.gp[g].tz)}:{t}}
  for(const k in B.grp||{})if(o.b[k]&&o.gp[B.grp[k]])o.grp[k]=B.grp[k];
  if(Array.isArray(B.bs)&&B.bs.length===2&&B.bs.every(Array.isArray)){const [c,t]=B.bs.map(a=>new Set(a.filter(k=>o.b[k])));o.sc={cells:c,top:t,sig:'v'+c.size}}
  if(o.city&&Array.isArray(B.wf)){const F=B.wf.slice(0,6).map(figOk).filter(Boolean);if(F.length)o.wf=F}
  if(B.hk&&/^\d{4}-\d\d-\d\d$/.test(B.hk.d)&&+B.hk.n>0)o.hk={d:B.hk.d,n:Math.min(9,+B.hk.n),w:(Array.isArray(B.hk.w)?B.hk.w:[]).slice(-9).filter(k=>Raub.IDS.includes(k))};   // Räuber im Gefängnis
  out.push(o)}
 return out;
};
// Bibliothek des Geschwisterkinds als Kacheln
window.bwVisitGrid=function(L,open){
 const grid=h('div',{className:'bwlib'}),cvs=[];
 L.slice().reverse().forEach(B=>{const c=h('canvas'),b=h('button',{type:'button',onclick:()=>open(B)});b.append(c,h('span',{textContent:(Mond.ist(B)?weltOf(B).txt.e+' ':B.city?'🏙️ ':'')+B.name}));b.setAttribute('aria-label',B.name+' ansehen');grid.append(b);cvs.push([c,B])});
 requestAnimationFrame(()=>{for(const [c,B] of cvs){const rd=()=>draw(c,B,fit(c,B));rd();setTimeout(rd,300)}});
 return grid;
};
// Ein Bau zum Ansehen: drehen, zoomen, schieben, Tag und Nacht, Autos fahren. Nichts wird verändert.
let VE=null;
window.bwVisitView=function(B,head){
 if(!VE||VE.id!==B.id)VE={id:B.id,cam:null,nv:0,nt:0};
 const cv=h('canvas',{className:'bwc'});cv.setAttribute('aria-label','Bau ansehen');
 // Der eigene Räuber läuft auch beim Besuch durch die Stadt
 let rob=null;for(const k of KIDS)for(const x of lib(k.name))if('v'+x.id===B.id)rob=rob||robIn(k.name,x);if(B.city)simOf(B).rb=rob?{k:'rb',w:rob.k}:null;
 let mov=[];const redraw=()=>{camSize(VE,cv);draw(cv,B,VE.cam,redraw,{live:1,night:VE.nv,mov,t:performance.now()})};
 // Im Zoo ein Tier antippen: Steckbrief lesen (kaufen geht beim Besuch nicht)
 const zoo=S.zoo&&(B.gp||{})[S.zoo.g]&&S.zoo.v===B.id?zooBox(B.gp[S.zoo.g],0,null):null,look=(x,y)=>{const m=Zoo.hit(mov,x,y);if(m){S.zoo={g:m.g,a:m.a,w:0,v:B.id};render()}};
 camGesture(cv,()=>VE.cam,redraw,look,()=>{if(B.city&&window.cityTone)cityTone.tap()});
 cv.onwheel=e=>{e.preventDefault();zoom(e.deltaY<0?1.12:1/1.12)};
 const zoom=f=>{const c=VE.cam,s=Math.max(.07,Math.min(3,c.s*f));f=s/c.s;c.s=s;c.ox*=f;c.oy*=f;redraw()};
 const bar=h('div',{className:GROSS.on?'bwzm':'bwbar'},btn('＋',()=>zoom(1.25)),btn('－',()=>zoom(.8)));
 [...bar.children].forEach((b,i)=>b.setAttribute('aria-label',['Größer','Kleiner'][i]));
 const top=h('div',{className:'bwtop'},head||h('span',{style:'flex:1'}));
 const nb=btn(VE.nt?'☀️ Tag':'🌙 Nacht',()=>{VE.nt=VE.nt?0:1;nb.textContent=VE.nt?'☀️ Tag':'🌙 Nacht';kick()});nb.setAttribute('aria-label','Tag oder Nacht');top.append(nb);
 const view=S.view;
 if(B.city&&window.cityTone){const tb=cityTone.button();if(tb)top.append(tb);cityTone.attach(()=>cv.isConnected&&S.view===view,()=>VE.nv,weltOf(B)?weltOf(B).txt.id:'')}
 requestAnimationFrame(()=>{camSize(VE,cv);if(!VE.cam)VE.cam=startCam(cv,B);if(VE.top)topView(VE.cam,true,cv,B);redraw();kick()});
 let last=0,lastDraw=0,running=false;
 function kick(){if(running)return;running=true;last=performance.now();requestAnimationFrame(loop)}
 function loop(ts){
  if(!cv.isConnected||S.view!==view){running=false;return}
  const dt=Math.max(0,Math.min(.1,(ts-last)/1000));last=ts;const moving=!window.animOn||animOn();
  if(VE.nv!==VE.nt)VE.nv=moving?(VE.nt>VE.nv?Math.min(VE.nt,VE.nv+dt/1.2):Math.max(VE.nt,VE.nv-dt/1.2)):VE.nt;
  if(B.city)mov=moving||!mov.length?simStep(B,moving?dt:0,B.wf):mov;
  const busy=(B.city&&moving)||VE.nv!==VE.nt;
  if(cv._neu||ts-lastDraw>=33||!busy){lastDraw=ts;redraw()}
  if(busy)requestAnimationFrame(loop);else running=false;
 }
 const tv=B.city?[topBtn(VE,cv,B,redraw)]:[];
 if(GROSS.on){top.append(...tv);return [h('div',{className:'bwcv gross'},cv,bar,top,grBtn(),h('div',{className:'bwmsg'},...(zoo?[zoo]:[])))]}
 return [top,h('div',{className:'bwcv'},cv,...tv,grBtn()),...(zoo?[zoo]:[]),h('p',{className:'mut bwhint',textContent:'Ein Finger wischt waagerecht und dreht, zwei Finger zoomen und schieben. Hier kannst du nur schauen, nicht bauen.'}),bar];
};
// ---------- Preise, die Eltern ändern können (preise.js) ----------
for(const [k,name] of [['m','Mathe'],['d','Deutsch'],['e','Englisch'],['s','Sachunterricht und BNT'],['g','Geschichte'],['geo','Geografie']])Preise.add('lohn',k,name,PER[k],v=>{PER[k]=v});
for(const T of GEB.concat(WGEB))Preise.add('haus',T.id,T.e+' '+T.name,T.p,v=>{T.p=v});
Preise.add('haus','eigen','🏡 Eigenes Haus, je 10 Bauteile',HAUS10,v=>{HAUS10=v});
for(const id of Object.keys(COST))Preise.add('teil',id,{bruecke:'Klappbrücke für Straßen',gbruecke:'Klappbrücke für Gleise'}[id]||DEF[id].name,COST[id],v=>{COST[id]=v});
Preise.add('teil','garten','Alles im Garten, je Teil',GARTEN,v=>{GARTEN=v});
for(const T of Zoo.TIERE)Preise.add('tier',T.id,T.name,T.p,v=>{T.p=v});
Preise.add('fahr','schnellzug','🚄 Schnellzug',FAST,v=>{FAST=v});
for(const s of Schiff.SHIPS)Preise.add('fahr',s[0],s[2]+' '+s[1],s[3],v=>{s[3]=v});
for(const l of LAND)Preise.add('land','l'+l[0],`${l[0]} × ${l[0]} Felder`,l[1],v=>{l[1]=v});
Preise.add('mehr','porto','Porto für eine Postkarte',MAILP,v=>{MAILP=v});
Preise.add('mehr','werkstatt','Verkaufen in der Haus-Werkstatt, höchstens am Tag',WVMAX,v=>{WVMAX=v});
Preise.add('mehr','auftrag','Ein erledigter Auftrag aus der Stadt',AUFM,v=>{AUFM=v});
Preise.add('mehr','ziel','Verpasstes Tagesziel',FINE,v=>{FINE=v});
Preise.apply();
bwDays();
// Für die Hinweise in der Elterneinstellung (schutz.js)
window.bwFind=(n,id)=>lib(n).find(B=>B.id===id)||null;
window.bwPic=(n,id)=>{const B=bwFind(n,id);if(!B)return null;const c=h('canvas',{className:'bwc'});c.setAttribute('aria-label','Bild von '+B.name);requestAnimationFrame(()=>{const rd=()=>{if(c.isConnected)draw(c,B,fit(c,B))};rd();setTimeout(rd,300)});return c};
let curRedraw=null;window.addEventListener('resize',()=>{if(S.view==='bau'&&curRedraw&&ED&&ED.cam)curRedraw()});
// Zurück-Taste in der Android-App
const ob=window.back;
window.back=()=>{if(GROSS.on&&(S.view==='bau'||S.view==='besuchbau')){if(GROSS.auf)GROSS.auf=0;else GROSS.on=0;render();return true}if(S.view==='post'){go({view:'bau',cl:S.cl,who:S.who,bid:S.bid});return true}if(S.view==='bau'){const B=lib(kidName()).find(x=>x.id===S.bid);go({view:B&&!B.city?'werkstatt':'bauwelt',cl:S.cl});return true}if(S.view==='werkstatt'){go({view:'bauwelt',cl:S.cl});return true}if(S.view==='bauwelt'){go({view:'class',cl:S.cl});return true}return ob?ob():false};
})();
