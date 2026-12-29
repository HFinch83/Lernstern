// Aussehen „Klar“: Symbole statt Emojis, Kopfzeile, Menü unten, Fenster (Pop-ups) im Elternbereich.
// Der Inhalt der Seiten entsteht weiter in den anderen Dateien, hier wird er nur geordnet und eingekleidet.
(function(){
// ---------- Symbole ----------
const EMO={'🪙':'muenze','★':'star','⭐':'star','🌟':'star','🔥':'flame','🔒':'lock','🔓':'lock-open','🔊':'volume-2','🔇':'volume-x','⟳':'refresh-cw','↺':'rotate-ccw','🔁':'repeat',
 '✓':'check','✅':'circle-check','⬜':'square','⏸':'pause','⏹':'square','🎬':'clapperboard','🎓':'graduation-cap','🎟':'ticket','🎯':'target','🏅':'medal','⛏':'pickaxe','💰':'hand-coins','🌙':'moon','☀':'sun',
 '👥':'users','👫':'users','👪':'users','😊':'smile','🔧':'wrench','🔗':'link','🗑':'trash-2','💡':'lightbulb','🎁':'gift','📬':'mail','📮':'mail','🔔':'bell','💾':'save','📂':'folder-open','⏱':'timer','⏰':'timer','⌫':'delete',
 '🏙':'building-2','🏰':'building-2','🛠':'hammer','🔨':'hammer','🧱':'blocks','🐢':'turtle','🎧':'headphones','🎵':'music','🌳':'trees','🚧':'construction','🦹':'venetian-mask','🎉':'party-popper','🏆':'trophy','💪':'biceps-flexed','🌱':'sprout',
 '⚡':'zap','🧭':'compass','📚':'library','✨':'sparkles','🗺':'map','🃏':'spade','🧺':'shopping-basket','🔤':'case-sensitive','🎨':'palette','🎲':'dices','🏥':'hospital','🚓':'siren','🚒':'fire-extinguisher','🧹':'brush-cleaning'};
// Diese Zeichen kommen auch in Erklärungen vor („7 → 14“). Sie werden nur auf Knöpfen ersetzt.
const NUR_KNOPF={'←':'arrow-left','→':'arrow-right','▶':'chevron-right','✕':'x','＋':'plus','－':'minus','↶':'undo-2'};
const alle=[...Object.keys(EMO),...Object.keys(NUR_KNOPF)].join('|');
const RE=new RegExp('('+alle+')\uFE0F?','g');
// Sehr alte Web-Ansichten kennen \p{…} nicht. Dort bleiben einzelne Emojis stehen, sonst geht alles.
let PIKTO=/([\u2600-\u27BF]\uFE0F?)/g,ANFANG=/^[^A-Za-zÄÖÜäöü]+/;
try{PIKTO=new RegExp('(\\p{Extended_Pictographic}\\uFE0F?)','gu')}catch(e){}
// Aufgaben, Antworten, Filme, Postkarten und Gefühle bleiben, wie sie sind
const FEST='.ic,.ex,.lkueb,.merk,.pcard,.penv,.pgrid,.pway,.fx,.tiles,.mgrid,.disp,.chat,svg,script,style';
const OHNE='h1,h2,.bwtabs,.ftabs,.fenster h2';   // hier stehen gar keine Emojis
function darf(p){
 if(p.closest(FEST))return false;
 if(p.closest('.say,.hk,.bk,.lkplay,.lktwo,.pri'))return true;
 if(p.closest('.q'))return S.view!=='quiz'&&!GAMEV.includes(S.view);
 // Antworten müssen genau so bleiben, anim.js sucht sie nach ihrem Text
 if(p.closest('.list'))return S.view!=='quiz'&&!GAMEV.includes(S.view);
 return S.view!=='lektion'||!p.closest('button');
}
// Das Zeichen bleibt unsichtbar im Text stehen. So stimmt textContent weiter, wo andere Dateien es vergleichen.
function ersetzen(t){
 const p=t.parentElement;if(!p||!t.data.trim())return;
 const weg=!!p.closest(OHNE),knopf=!!p.closest('button');
 if(!(t.data.search(RE)>=0||weg&&t.data.search(PIKTO)>=0)||!darf(p))return;
 const f=document.createDocumentFragment();
 for(const s of t.data.split(RE)){
  if(!s)continue;
  const z=EMO[s]||(knopf?NUR_KNOPF[s]:'');
  if(z&&(!weg||NUR_KNOPF[s])){const lk=s==='▶'&&p.closest('.lkplay'),e=sym(lk?'play':z);e.append(h('span',{className:'ict',textContent:s}));f.append(e);continue}
  if(z){f.append(h('span',{className:'ic ict',textContent:s}));continue}
  if(weg){for(const x of s.split(PIKTO))if(x)f.append(x.search(PIKTO)>=0?h('span',{className:'ic ict',textContent:x}):x);continue}
  f.append(s);
 }
 // Nichts ersetzt (z. B. „→“ in einem Satz)? Dann nicht anfassen, sonst meldet der Beobachter unten denselben Text endlos neu.
 if(f.firstElementChild)t.replaceWith(f);
}
function symbole(n){
 if(n.nodeType===3){ersetzen(n);return}
 if(n.nodeType!==1||n.matches(FEST))return;
 const w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT),L=[];while(w.nextNode())L.push(w.currentNode);
 L.forEach(ersetzen);
}
// Texte ändern sich auch zwischen zwei Neuzeichnungen (Münzen, Hinweise, Ton an/aus)
const wacht=new MutationObserver(L=>{for(const m of L)if(m.type==='characterData'){if(m.target.isConnected)ersetzen(m.target)}else for(const n of m.addedNodes)if(n.isConnected)symbole(n)});
wacht.observe(app,{childList:true,characterData:true,subtree:true});

// ---------- Fächer auf der Kinderseite ----------
const FACH={m:['calculator','#2f5bea'],d:['book-open','#d63f3a'],e:['languages','#7a42d1'],s:['leaf','#14804f'],g:['landmark','#b35a00'],geo:['earth','#0b7285'],games:['trophy','#121a2f']};
window.fachSym=id=>{const [n,c]=FACH[id]||FACH[id.startsWith('geo')?'geo':id[0]]||['star','#5b657c'],e=sym(n,'fach');e.style.background=c;return e};

// ---------- Kopfzeile: Zurück-Knopf als Symbol, Titel daneben, Foto rechts ----------
function runder(b){const t=b.textContent.slice(1).trim(),x=b.textContent[0]==='✕';b.className='bk';b.setAttribute('aria-label',t);b.title=t;b.replaceChildren(sym(x?'x':'arrow-left'))}
function kopf(){
 if(S.view==='bau'){const b=app.querySelector('.bwob .bk');if(b)runder(b);return}   // hier liegt der Knopf auf dem Bild der Stadt
 const b=app.firstElementChild;if(!b||b.tagName!=='BUTTON'||!/^[←✕]/.test(b.textContent))return;
 runder(b);
 const n=b.nextElementSibling,k=h('div',{className:'kopf'+(app.querySelector('.badge')?' foto':'')});
 b.before(k);k.append(b);
 if(n&&n.tagName==='H1')k.append(n);
 else if(S.view==='quiz'){const p=h('div',{className:'qpb'}),i=h('i');i.style.width=Math.round(100*(S.i+(S.given!==null?1:0))/S.qs.length)+'%';p.append(i);k.append(p)}
}

// ---------- Menü unten ----------
const TABS=[['class','Lernen','graduation-cap'],['bauwelt','Stadt','building-2'],['figlib','Figuren','blocks'],['boerse','Börse','trending-up'],['badges','Abzeichen','medal']];
function menue(){
 if(!TABS.some(t=>t[0]===S.view)||S.view==='boerse'&&S.fa!==undefined||app.querySelector('h1.hi'))return false;   // h1.hi: Profil gesperrt
 const n=S.who||AVCL[S.cl],nav=h('nav',{className:'tabn'});nav.setAttribute('aria-label','Menü');
 for(const [v,t,i] of TABS){
  if(v==='boerse'&&(!window.Boerse||Boerse.aus()))continue;
  const b=h('button',{type:'button',className:S.view===v?'on':'',onclick:()=>{if(S.view!==v){go({view:v,cl:S.cl,who:n});scrollTo(0,0)}}},sym(i),h('span',{textContent:t}));
  if(S.view===v)b.setAttribute('aria-current','page');
  if(v==='bauwelt'&&S.view!==v&&window.bwNeu&&bwNeu(n)){b.append(h('i',{className:'pkt'}));b.setAttribute('aria-label','Stadt, ein Geschenk wartet')}
  nav.append(b)}
 app.append(nav);return true;
}

// ---------- Frage: Auswertung und „Weiter“ als Leiste unten ----------
function blatt(){
 if(S.view!=='quiz'||S.given===null)return null;
 const f=app.querySelector('.fb'),n=f&&f.nextElementSibling;if(!n)return null;
 const s=h('div',{className:'blatt '+(S.ok?'ja':'nein')});f.before(s);s.append(f,n);return s;
}

// ---------- Elternbereich: Liste, jede Einstellung öffnet ein Fenster ----------
// [Überschrift des Abschnitts, Name in der Liste, Symbol, Zustand, eigene Seite]
const an=x=>x?'aus':'an';
const LISTE=[
 ['Kinder',[
  ['Chat','Chat mit den Kindern','message-circle',()=>window.chatStand?chatStand():'','papachat'],
  ['App sperren','App sperren','lock',()=>{const g=window.sperreBis?KIDS.filter(k=>sperreBis(k.name)):[];return g.length===KIDS.length?'beide gesperrt':g.length?g[0].name+' gesperrt':''}],
  ['Lernfortschritt','Lernfortschritt','chart-line'],
  ['Motivation','Motivation und Tagesziel','target'],
  ['Schutz','Schutz','shield-check',()=>window.schutzNeu&&schutzNeu()?'!neu':''],
  ['Sterne zurücksetzen','Sterne zurücksetzen','star'],
  ['Level zurücksetzen','Level zurücksetzen','rotate-ccw']]],
 ['Münzen und Stadt',[
  ['Münzen schenken','Münzen schenken','gift'],
  ['Preise','Preise','tag',null,'preise'],
  ['Stadtkasse','Stadtkasse','wallet'],
  ['Börse','Börse','trending-up',()=>an(Boerse.aus())],
  ['Post zwischen den Städten','Post zwischen den Städten','mail',()=>an(motPost.off())],
  ['Räuber zwischen den Städten','Räuber zwischen den Städten','venetian-mask',()=>an(motRob.off())]]],
 ['App',[
  ['Geräte-Sync','Geräte-Sync','cloud',()=>sync?'verbunden':'aus','syncset'],
  ['Datensicherung','Datensicherung','save',null,'sicher'],
  ['Animationen','Animationen','wand-sparkles'],
  ['Musik und Geräusche in der Stadt','Musik und Geräusche','music'],
  ['Passwort','Passwort','key-round',null,'pwchg']]]];
const SEITEN=['preise','syncset','sicher','pwchg','papachat'];
let offen='',tiefe=0,vorher='';   // offener Abschnitt, Scrollstand im Fenster, zuletzt gezeigtes Fenster
const titel=e=>e.textContent.replace(PIKTO,'').replace(ANFANG,'').trim();
const zu=()=>{if(S.view==='preise'){Preise.raus();return}offen='';go({view:'parent'})};
function liste(extra){
 const out=[];
 for(const [g,L] of [...LISTE,...(extra.length?[['Weitere',extra.map(t=>[t,t,'settings'])]]:[])]){
  const box=h('div',{className:'elg'});
  for(const [key,name,ico,st,seite] of L){
   if(key==='Preise'&&!window.Preise||key==='Börse'&&!window.Boerse||key==='Datensicherung'&&!window.Sicherung)continue;
   const s=st?st():'',b=h('button',{type:'button',onclick:()=>{tiefe=0;if(seite)go({view:seite,m:''});else{offen=key;go({view:'parent'})}}},sym(ico),h('span',{className:'eln',textContent:name}));
   if(s)b.append(h('small',{className:s[0]==='!'?'neu':'',textContent:s.replace('!','')}));
   b.append(sym('chevron-right'));box.append(b)}
  out.push(h('h2',{className:'elt',textContent:g}),box)}
 return out;
}
const elternKopf=()=>h('div',{className:'kopf el'},h('h1',{textContent:'Eltern'}),btn('Fertig',()=>go({view:'home'}),'pri'));
function fenster(name,inhalt){
 const x=h('button',{type:'button',className:'bk',onclick:zu},sym('x'));x.setAttribute('aria-label','Schließen');
 const t=h('h2',{textContent:name}),body=h('div',{className:'popb'},...inhalt),d=h('div',{className:'popf',tabIndex:-1},h('div',{className:'popk'},t,x),body),p=h('div',{className:'fenster',onclick:e=>{if(e.target===p)zu()}},d);
 d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label',name);
 body.onscroll=()=>{tiefe=body.scrollTop};
 return [p,d,body];
}
function eltern(){
 const seite=SEITEN.includes(S.view);if(S.view!=='parent'&&!seite){offen='';vorher='';return}
 const kids=[...app.children],teile={},reste=[];let name='',inhalt=null;
 if(seite){
  // Eigene Seiten (Preise, Sync, Sicherung, Passwort): Zurück-Knopf und Titel kommen vom Fenster
  name=titel(kids[1]);inhalt=kids.slice(2);
 }else{
  let k=null;for(const e of kids.slice(2)){if(e.tagName==='H2'){k=titel(e);teile[k]=[]}else if(k)teile[k].push(e);else reste.push(e)}
  if(offen&&teile[offen]){name=(LISTE.flatMap(g=>g[1]).find(x=>x[0]===offen)||[0,offen])[1];inhalt=[...reste,...teile[offen]]}else offen='';
 }
 // Abschnitte, die hier noch niemand eingetragen hat, sollen nicht verschwinden
 const kenn=new Set(LISTE.flatMap(g=>g[1].map(x=>x[0]))),extra=Object.keys(teile).filter(t=>!kenn.has(t));
 app.replaceChildren(elternKopf(),...(inhalt?[]:reste),...liste(extra));
 if(inhalt){const [p,d,body]=fenster(name,inhalt),neu=vorher!==name;if(neu){tiefe=0;p.classList.add('auf')}app.append(p);body.scrollTop=tiefe;if(neu&&S.view!=='pwchg')d.focus({preventScroll:true})}
 vorher=inhalt?name:'';
}
const zurueck=window.back;
window.back=()=>{if(S.view==='parent'&&offen){zu();return true}return zurueck?zurueck():false};
addEventListener('keydown',e=>{if(e.key==='Escape'&&app.querySelector('.fenster'))zu()});

// ---------- Nach jedem Neuzeichnen ----------
// Als letzte Datei geladen, damit auch früh beendete Seiten (z. B. „gesperrt“) und die Bewegungen aus anim.js schon fertig sind
const davor=window.render;
window.render=function(){
 davor();
 eltern();
 kopf();
 const nav=menue(),s=blatt(),pop=!!app.querySelector('.fenster');
 app.className='v-'+S.view+(nav?' mitnav':'');
 document.body.classList.toggle('fest',pop);if(window.bwGross)bwGross();
 // Platz unter dem Inhalt, damit die Leiste nichts verdeckt (sie wächst noch, wenn Schrift und Bilder da sind)
 app.style.paddingBottom='';if(s){const m=()=>{if(s.isConnected)app.style.paddingBottom=s.offsetHeight+16+'px'};m();requestAnimationFrame(m);setTimeout(m,400)}
 symbole(app);wacht.takeRecords();
};
})();
