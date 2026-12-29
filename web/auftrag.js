// Aufträge der Einwohner: Jeden Tag bitten drei Leute aus der Stadt um Hilfe. Das Kind löst dafür neue Aufgaben zu einem Thema.
// Welche Aufträge es heute gibt und wie weit sie sind, steht nur auf diesem Gerät (lernstern-auftrag).
// Ein erledigter Auftrag steht im Buch der gelösten Aufgaben (bwAuftrag in bauwelt.js), gilt also auf allen Geräten des Kindes und zählt nur einmal.
(function(){
const KEY='lernstern-auftrag',ANZ=3,MENGE={3:5,6:8},MIN=4;   // MIN = so viele neue Aufgaben muss ein Thema noch haben
let A={};try{A=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(A))}catch(e){}};
// Bauplan: [wer, was ist kaputt, Dank dafür, Wunsch, Dank dafür]
const G={
 wohnhaus:['Familie Sommer','Bei uns regnet es durch das Dach.','Das Dach ist wieder dicht.','Wir möchten im Garten ein Fest feiern.','Das Fest war toll.'],
 mehrfam:['Der Hausmeister','Der Aufzug steckt fest.','Der Aufzug fährt wieder.','Die Nachbarn möchten zusammen grillen.','Alle sind satt und zufrieden.'],
 baeckerei:['Die Bäckerin','Mein Ofen ist kaputt.','Der Ofen ist wieder heiß. Es gibt Brezeln!','Ich möchte 100 Brezeln für ein Fest backen.','Alle Brezeln sind fertig.'],
 schule:['Der Schulleiter','Die Schulglocke läutet nicht mehr.','Die Glocke läutet wieder.','Wir planen einen Ausflug für alle Klassen.','Der Ausflug war spannend.'],
 krankenhaus:['Die Ärztin','Im Krankenhaus ist das Licht ausgefallen.','Das Licht geht wieder.','Wir brauchen Hilfe beim Verteilen von Tee.','Alle Kranken haben Tee bekommen.'],
 polizei:['Die Polizistin','Unser Funkgerät rauscht nur noch.','Wir hören wieder alles.','Wir üben heute mit den Kindern Radfahren.','Alle Kinder haben es geschafft.'],
 postamt:['Der Postbote','Die Maschine für die Briefe klemmt.','Die Briefe sind wieder unterwegs.','Heute gibt es besonders viele Pakete.','Alle Pakete sind angekommen.'],
 feuerwache:['Der Feuerwehrmann','Unser Tor geht nicht mehr auf.','Das Tor geht wieder auf.','Wir möchten den Leuten unser Auto zeigen.','Viele Leute waren da.'],
 betriebshof:['Die Müllwerkerin','Das Müllauto springt nicht an.','Das Müllauto fährt wieder.','Wir möchten den Leuten zeigen, wie man Müll trennt.','Jetzt wissen es alle.'],
 park:['Die Gärtnerin','Die Bank im Park ist kaputt.','Man kann wieder auf der Bank sitzen.','Ich möchte neue Blumen pflanzen.','Der Park blüht.'],
 spielplatz:['Die Kinder','Unsere Schaukel ist kaputt.','Die Schaukel schwingt wieder.','Wir möchten eine Sandburg bauen.','Die Sandburg ist riesig.'],
 supermarkt:['Der Verkäufer','Die Kasse rechnet falsch.','Die Kasse rechnet wieder richtig.','Die Regale sind leer. Ich muss neu einräumen.','Alle Regale sind voll.'],
 kindergarten:['Die Erzieherin','Die Heizung ist ausgefallen.','Es ist wieder warm.','Die Kinder wünschen sich ein Theaterstück.','Die Kinder haben laut geklatscht.'],
 eiscafe:['Der Eisverkäufer','Der Sonnenschirm ist umgeknickt.','Der Schirm steht wieder.','Ich suche eine neue Eissorte.','Die neue Sorte schmeckt allen.'],
 fachwerkhaus:['Frau Weber','Ein alter Balken ist morsch.','Der Balken hält wieder.','Ich möchte mein Haus neu streichen.','Das Haus sieht schön aus.'],
 marktplatz:['Die Marktfrau','Der Brunnen läuft nicht mehr.','Der Brunnen plätschert wieder.','Morgen ist Markt und wir bauen die Stände auf.','Alle Stände stehen.'],
 buecherei:['Der Bibliothekar','Ein Regal ist umgefallen.','Das Regal steht wieder.','Ich muss 200 neue Bücher einsortieren.','Alle Bücher sind im Regal.'],
 buerohaus:['Die Chefin','Der Computer ist abgestürzt.','Der Computer läuft wieder.','Wir planen ein neues Projekt für die Stadt.','Der Plan ist fertig.'],
 freibad:['Der Bademeister','Die Pumpe im Becken ist kaputt.','Das Wasser ist wieder sauber.','Heute ist Schwimmwettkampf.','Der Wettkampf war spannend.'],
 kirche:['Die Pfarrerin','Die Turmuhr ist stehen geblieben.','Die Uhr geht wieder.','Der Chor übt für ein Konzert.','Das Konzert war wunderschön.'],
 gefaengnis:['Der Wärter','Ein Schloss klemmt.','Das Schloss geht wieder.','Marvin möchte lesen lernen.','Marvin hat sein erstes Buch gelesen.'],
 fitness:['Die Trainerin','Ein Laufband steht still.','Das Laufband läuft wieder.','Wir planen einen Lauf durch die ganze Stadt.','Alle sind im Ziel.'],
 pizzeria:['Der Pizzabäcker','Der Pizzaofen bleibt kalt.','Der Ofen ist wieder heiß.','Ich habe 30 Pizzas auf einmal zu backen.','Alle Pizzas sind fertig.'],
 eisdiele:['Die Eisverkäuferin','Die Kühltruhe ist ausgefallen.','Das Eis bleibt wieder kalt.','Heute wollen alle Kinder Eis.','Jedes Kind hat ein Eis.'],
 gasthaus:['Die Wirtin','Der Herd ist kaputt.','Es gibt wieder warmes Essen.','Heute kommt eine große Gruppe zum Essen.','Allen hat es geschmeckt.'],
 parkhaus:['Der Parkwächter','Die Schranke geht nicht mehr hoch.','Die Schranke geht wieder.','Ich möchte die Parkplätze neu nummerieren.','Alle finden ihr Auto wieder.'],
 kbahnhof:['Die Schaffnerin','Die Bahnhofsuhr geht falsch.','Die Uhr geht wieder richtig.','Heute wollen viele Leute verreisen.','Alle sitzen im Zug.'],
 bahnhof:['Der Lokführer','Ein Signal ist ausgefallen.','Das Signal leuchtet wieder.','Ich brauche einen neuen Fahrplan.','Der Zug ist pünktlich.'],
 flughafen:['Die Pilotin','Das Radar im Turm ist ausgefallen.','Das Radar läuft wieder.','Wir planen einen Flug in ein fernes Land.','Das Flugzeug ist gut gelandet.'],
 hafen:['Der Kapitän','Der Kran am Hafen klemmt.','Der Kran bewegt sich wieder.','Wir müssen ein Schiff beladen.','Das Schiff ist beladen.'],
 hochhaus:['Der Fensterputzer','Ganz oben ist ein Fenster gesprungen.','Das Fenster ist wieder ganz.','Ich muss heute alle Fenster putzen.','Alle Fenster glänzen.'],
 rathaus:['Die Bürgermeisterin','Im Rathaus ist der Strom ausgefallen.','Der Strom ist wieder da.','Ich plane das große Stadtfest.','Das Stadtfest war ein Erfolg.'],
 kino:['Der Filmvorführer','Der Projektor ist kaputt.','Der Film läuft wieder.','Heute ist Premiere und ich brauche Hilfe.','Die Premiere war ausverkauft.'],
 zoo:['Die Tierpflegerin','Der Zaun an einem Gehege ist kaputt.','Der Zaun ist wieder ganz.','Alle Tiere haben Hunger.','Alle Tiere sind satt.']};
const EIGEN=['Die Leute aus deinem Haus','Bei uns ist die Tür kaputt.','Die Tür geht wieder zu.','Wir möchten die neuen Nachbarn einladen.','Wir haben neue Freunde.'];
const OHNE=[['Ein Wanderer','Ich habe mich verlaufen.','Jetzt kenne ich den Weg.'],['Eine Forscherin','Ich brauche Hilfe bei einem Rätsel.','Das Rätsel ist gelöst.'],['Ein Erfinder','Meine neue Maschine läuft noch nicht.','Die Maschine läuft!']];
const text=o=>{if(!o.w)return OHNE[o.k%OHNE.length];const s=G[o.w]||EIGEN;return o.r?[s[0],s[1],s[2]]:[s[0],s[3],s[4]]};

// ---------- Aufträge für heute aussuchen ----------
// Zufall mit festem Start: Tag und Kind ergeben immer dieselbe Auswahl
const zufall=s=>()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296};
// Wie viel vom Thema t ist neu? [neue Aufgaben, Anteil]. Mathe wird erzeugt, dort entscheidet eine Probe
function neu(alt,cl,id,t){
 if(id==='m'){const q=MT[cl][t].flatMap(i=>Array.from({length:12},()=>M[cl][i]())),n=q.filter(x=>!alt(x)).length;return [n>q.length/3?99:0,n/q.length]}
 const p=pool(id,t);if(p.some(a=>a[5]))return [0,0];   // Hör-Aufgaben brauchen eine Stimme
 const n=p.filter(([q,a])=>!alt({q,a})).length;return [n,n/p.length];
}
function neueListe(n,tag){
 const cl=(KIDS.find(k=>k.name===n)||{}).cl,alt=bwOld(n),r=zufall(tag*7919+cl),echt=Math.random;Math.random=r;
 try{
  const ids=SUB[cl].map(x=>x[0]),H=mix(ids.filter(i=>/^[mde]\d*$/.test(i))),N=mix(ids.filter(i=>!H.includes(i))),wahl=[];
  for(const id of [H[0],N[0],H[1],...H.slice(2),...N.slice(1)]){
   if(!id||wahl.length>=ANZ)continue;let best=null;
   for(const t of topics(cl,id)){const [z,p]=neu(alt,cl,id,t);if(z<MIN)continue;const w=p+r()*.4;if(!best||w>best.w)best={w,t,z}}   // wenig geübte Themen zuerst
   if(best)wahl.push({f:id,t:best.t,z:Math.min(MENGE[cl],best.z),n:0});
  }
  // Wer fragt? Leute aus der zuletzt bebauten Stadt. Der erste Auftrag ist eine Reparatur, dort steht ein Gerüst
  const C=bwAufStadt(n),hs=C?mix(C.hs):[];
  return wahl.map((o,i)=>Object.assign(o,{k:Math.floor(r()*99)},hs[i]?{b:C.id,g:hs[i][0],w:hs[i][1],r:i?0:1}:{}));
 }finally{Math.random=echt}
}
function liste(n){
 const tag=motDay.today();let x=A[n];
 if(!x||x.d!==tag){x=A[n]={d:tag,l:neueListe(n,tag)};save()}
 return x.l;
}
const fertig=(n,i)=>bwAuftragDa(n,motDay.today(),i);
const fachName=(cl,id)=>(SUB[cl].find(x=>x[0]===id)||['',''])[1];

// Neue richtige Antwort im Fach id zum Thema t: zählt für den passenden Auftrag (aufgerufen in app.js)
function antwort(n,id,t){
 if(!t)return;
 liste(n).forEach((o,i)=>{if(o.f!==id||o.t!==t||fertig(n,i))return;o.n++;if(o.n>=o.z){const m=bwAuftrag(n,i);(S.aufF=S.aufF||[]).push([o,m])}save()});
}
// Meldungen nach einer Runde
function ende(n){
 const out=(S.aufF||[]).map(([o,m])=>h('div',{className:'fb ok bwgn',role:'status',textContent:`📋 Auftrag erledigt! ${text(o)[0]}: „${text(o)[2]} Danke!“ 🪙 +${muenzen(m)}`}));
 for(const [i,o] of liste(n).entries())if(o.f===S.id&&o.t===S.t&&!fertig(n,i))out.push(h('p',{className:'mut',textContent:`📋 Dein Auftrag: ${o.n} von ${o.z} geschafft.`}));
 const w=bwWunder(n);
 if(S.neu&&w.jetzt)out.push(h('p',{className:'mut',textContent:`${w.jetzt.e} ${w.jetzt.name}: ${w.jetzt.z} von ${Wunder.ZIEL} Antworten. ${w.jetzt.z>=Wunder.ZIEL?'Fertig! Schau in deine Stadt.':'Sie bringen dein Weltwunder zum Wachsen.'}`}));
 if((S.aufF||[]).length&&w.frei&&!w.jetzt)out.push(h('p',{className:'stars',textContent:'🏛️ Du hast einen Bauplatz für ein Weltwunder!'}));
 if(S.neu)for(const t of bwWeltTexte(n))out.push(h('p',{className:'mut',textContent:t}));
 if(out.length)out.push(btn('📋 Zu den Aufträgen',()=>go({view:'auftrag',cl:S.cl,who:n}),'bwland'));
 return out;
}

// ---------- Ansichten ----------
const zeile=n=>{const L=liste(n),f=L.filter((o,i)=>fertig(n,i)).length,w=bwWunder(n),b=btn('',()=>go({view:'auftrag',cl:S.cl,who:n}),'row aufz');
 b.append(h('span',{},'📋 Aufträge aus der Stadt',h('br'),h('small',{className:'mut',textContent:w.frei&&!w.jetzt&&bwAufStadt(n)?'🏛️ Ein Bauplatz für ein Weltwunder ist frei!':f<L.length?`${f} von ${L.length} heute erledigt`:'Heute alles erledigt. Morgen gibt es neue.'})),h('span',{className:'mut',textContent:'▶'}));return b};
const balken=(v,max)=>h('div',{className:'mbar'+(v>=max?' ok':'')},h('i',{style:`width:${Math.min(100,100*v/max)}%`}));
const los=(n,o)=>{const name=fachName(S.cl,o.f);if(lekDa(S.cl,o.f,o.t)&&!lekFertig(n,S.cl,o.f,o.t))lekStart(S.cl,o.f,name,o.t);else start(S.cl,o.f,name,o.t)};
const zurueck=()=>{const n=S.who||AVCL[S.cl];go(S.von?{view:'bau',cl:S.cl,who:n,bid:S.von}:{view:'class',cl:S.cl,who:n})};
function page(app){
 const n=S.who||AVCL[S.cl],L=liste(n),w=bwWunder(n);
 app.append(btn('← Zurück',zurueck),h('h1',{textContent:'📋 Aufträge'}),h('p',{className:'mut',textContent:`Jeden Tag brauchen Leute deine Hilfe. Es zählen neue richtige Antworten zum Thema. Jeder Auftrag bringt ${muenzen(bwAufM())} extra.`}));
 L.forEach((o,i)=>{const [wer,was,dank]=text(o),da=fertig(n,i),v=da?o.z:o.n,c=h('div',{className:'mcardx auf'}),bild=o.w&&bwAufBild(n,o.w);
  c.append(h('div',{className:'aufk'},...(bild?[bild]:[h('span',{className:'aufe',textContent:'🙋'})]),h('div',{},h('b',{textContent:wer}),h('p',{textContent:da?`„${dank} Danke!“`:`„${was} Hilfst du mir?“`}))),
   h('p',{className:'mut klein',textContent:`${fachName(S.cl,o.f)}: ${o.t}`}),balken(v,o.z),h('div',{className:'mrow'},h('span',{className:'klein',textContent:da?'✓ Erledigt':`${v} von ${o.z} Aufgaben`}),...(da?[]:[btn(v?'Weiter helfen':'Helfen',()=>los(n,o),'pri')])));app.append(c)});
 if(!L.length)app.append(h('p',{textContent:'Heute braucht niemand Hilfe.'}));
 app.append(h('h2',{textContent:'🏛️ Weltwunder',style:'font-size:1.2rem;margin:24px 0 0'}));
 const c=h('div',{className:'mcardx auf'}),stadt=t=>btn(t,()=>bwZumWunder(n),'pri');
 if(w.jetzt)c.append(h('div',{className:'aufk'},bwAufBild(n,'ww_'+w.jetzt.id),h('div',{},h('b',{textContent:w.jetzt.name}),h('p',{textContent:'Jede neue richtige Antwort lässt dein Weltwunder wachsen, in jedem Fach.'}))),balken(w.jetzt.z,Wunder.ZIEL),h('div',{className:'mrow'},h('span',{className:'klein',textContent:`${w.jetzt.z} von ${Wunder.ZIEL} Antworten`}),stadt('Ansehen')));
 else if(w.alle)c.append(h('p',{textContent:'Du hast alle Weltwunder gebaut. Großartig!'}));
 else if(w.frei)c.append(h('p',{style:'font-weight:700',textContent:'Dein Bauplatz ist frei!'}),h('p',{textContent:bwAufStadt(n)?'Such dir ein Weltwunder aus und stelle es in deine Stadt.':'Gründe zuerst eine Stadt.'}),...(bwAufStadt(n)?[stadt('Weltwunder aussuchen')]:[]));
 if(!w.jetzt&&!w.frei&&!w.alle||w.jetzt&&!w.frei&&w.offen)c.append(h('p',{className:w.jetzt?'mut klein':'',style:'margin-top:10px',textContent:`Noch ${w.fehlt} ${w.fehlt>1?'Aufträge':'Auftrag'} bis zum nächsten Bauplatz.`}),...(w.jetzt?[]:[balken(Wunder.PLATZ-w.fehlt,Wunder.PLATZ)]));
 app.append(c);
}
// Für das Bild der Stadt (bauwelt.js): Aufträge in der Stadt B, [Gebäude, erledigt, Reparatur]
const inStadt=(n,B)=>liste(n).map((o,i)=>[o,i]).filter(([o])=>o.b===B.id&&o.g).map(([o,i])=>({g:o.g,da:fertig(n,i),r:!!o.r,wer:text(o)[0]}));
const vor=window.back;window.back=()=>{if(S.view==='auftrag'){zurueck();return true}return vor?vor():false};
document.head.append(h('style',{textContent:`.aufk{display:flex;gap:12px;align-items:center}.aufk canvas{width:64px;height:64px;flex:none}.aufk p{margin:.2em 0}.aufe{font-size:2.4rem;width:64px;text-align:center;flex:none}.auf .mrow{margin-top:8px}.auf .mrow button{min-height:46px;padding:8px 18px}.aufz{width:100%;margin-top:14px}
.bwauf{position:absolute;left:0;top:0;right:0;bottom:0;overflow:hidden;pointer-events:none}.bwcv .bwauf button{position:absolute;left:0;top:0;width:44px;height:44px;margin:-52px 0 0 -22px;padding:0;border-radius:50%;pointer-events:auto;font-size:1.25rem;display:flex;align-items:center;justify-content:center;border:3px solid var(--star)}.bwcv .bwauf .da{border-color:var(--ok);pointer-events:none;opacity:.9}`}));
window.Auftrag={liste,antwort,ende,zeile,page,inStadt};
})();
