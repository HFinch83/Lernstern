// Datensicherung in der Elterneinstellung: Sterne, Abzeichen, Münzen, Städte und Bausteinfiguren als Datei sichern und zurückholen.
// In der Android-App öffnet window.LernDatei (MainActivity.java) das Fenster zum Speichern und Öffnen, im Browser geht es
// über Herunterladen und Dateiauswahl. Familien-Code und Eltern-Passwort stehen nie in der Datei.
// Datei: {app, v, t: Zeit, D: Sync-Daten (app.js), mot: Tage und Serien (motiv.js), kinder{Name:{stadt, fig}}}
// Zurückholen: D und mot wachsen nur, deshalb gilt wie beim Geräte-Sync der größere Wert. Stadt und Münzen werden je Kind
// durch den Stand der Datei ersetzt (bwZurueck in bauwelt.js), Figuren kommen dazu (figZurueck in figur.js).
(function(){
const APP='lernstern-sicherung',V=1,LK='lernstern-gesichert',MAXB=8e6;
const dt=t=>new Date(t).toLocaleDateString('de-DE',{day:'2-digit',month:'2-digit',year:'numeric'});
const uhr=t=>dt(t)+', '+new Date(t).toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'})+' Uhr';
const warte=ms=>new Promise(r=>setTimeout(r,ms));
const seite=x=>go(Object.assign({view:'sicher'},x));
const obj=x=>!!x&&typeof x==='object'&&!Array.isArray(x);

// Erst den neuesten Stand aus der Cloud holen. false = Sync ist an, aber die Cloud war nicht zu erreichen
async function holen(){
 if(!sync||!SYNC_URL)return true;
 while(syncBusy)await warte(100);
 await syncNow();if(syncMsg.startsWith('Kein'))return false;
 for(const k of KIDS){if(!await bwHolen(k.name))return false;await figHolen(k.name)}
 return true;
}

// ---------- Sichern ----------
const inhalt=()=>({app:APP,v:V,t:Date.now(),D,mot:motSichern(),kinder:Object.fromEntries(KIDS.map(k=>[k.name,{stadt:bwSichern(k.name),fig:figSichern(k.name)}]))});
let offen=null;   // Antwort auf das Datei-Fenster der Android-App
window.dateiFertig=ok=>{const f=offen;offen=null;if(f)f(ok)};   // 1 = fertig, 0 = Fehler, -1 = abgebrochen
const fenster=f=>new Promise(r=>{offen=r;f()});
async function schreiben(name,text){
 if(window.LernDatei)return fenster(()=>LernDatei.speichern(name,text));
 const u=URL.createObjectURL(new Blob([text],{type:'application/json'})),a=h('a',{href:u,download:name});
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);return 1;
}
async function sichern(){
 const zurueck=S.datei?{datei:S.datei}:{};   // aus der Rückfrage beim Zurückholen heraus gesichert
 seite({...zurueck,warten:'… wird vorbereitet'});const st=S,frisch=await holen();if(S!==st)return;
 const o=inhalt(),d=new Date(o.t),p=x=>String(x).padStart(2,'0');
 const r=await schreiben(`Lernstern-Sicherung-${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}.json`,JSON.stringify(o));
 if(r===1)try{localStorage.setItem(LK,String(o.t))}catch(e){}
 if(S!==st)return;
 seite(r===1?{...zurueck,ok:'✓ Gesichert. Bewahre die Datei nicht nur auf diesem Gerät auf.'+(frisch?'':' Achtung: Die Cloud war nicht erreichbar. Die Datei enthält nur den Stand dieses Geräts.')}:r===0?{...zurueck,err:'Die Datei konnte nicht gespeichert werden. Versuche einen anderen Speicherort.'}:zurueck);
}

// ---------- Zurückholen ----------
// Prüft den Text der Datei. Gibt den Inhalt zurück oder wirft einen Fehler mit verständlichem Text
function lesen(text){
 let o=null;try{o=JSON.parse(text)}catch(e){}
 if(!obj(o)||o.app!==APP)throw new Error('Das ist keine Sicherung von Lernstern, oder die Datei ist beschädigt.');
 if(o.v>V)throw new Error('Diese Sicherung kommt aus einer neueren Version. Bitte zuerst die App aktualisieren.');
 if(!obj(o.D)||!obj(o.kinder)||!(o.t>0)||!KIDS.some(k=>obj(o.kinder[k.name])))throw new Error('Die Datei ist beschädigt.');
 const kinder={};
 for(const {name:n} of KIDS){const k=o.kinder[n];if(!obj(k))continue;
  if(!obj(k.stadt)||!Array.isArray(k.stadt.lib)||!Array.isArray(k.fig)||k.stadt.lib.some(B=>!obj(B)||typeof B.id!=='string'||!obj(B.b)))throw new Error('Die Datei ist beschädigt.');
  kinder[n]=k}
 return {t:o.t,D:o.D,mot:obj(o.mot)?o.mot:{},kinder};
}
function waehlen(){
 if(window.LernDatei)return fenster(()=>LernDatei.oeffnen()).then(r=>r===1?LernDatei.inhalt():r===0?Promise.reject(new Error('Die Datei konnte nicht gelesen werden.')):null);
 return new Promise((ja,nein)=>{
  const i=h('input',{type:'file',accept:'.json,application/json'});
  i.onchange=()=>{const f=i.files[0];if(!f)return ja(null);if(f.size>MAXB)return nein(new Error('Das ist keine Sicherung von Lernstern.'));
   const r=new FileReader();r.onload=()=>ja(r.result);r.onerror=()=>nein(new Error('Die Datei konnte nicht gelesen werden.'));r.readAsText(f)};
  i.click()});
}
async function oeffnen(){
 const st=S;
 try{
  const t=await waehlen();if(t===null||S!==st)return;
  const datei=lesen(t);seite({warten:'… wird geladen'});const s2=S;
  const frisch=await holen();if(S!==s2)return;   // damit „Jetzt“ in der Übersicht stimmt
  seite({datei,err:frisch?'':OFF});
 }catch(e){if(S.view==='sicher')seite({err:e.message})}
}
const OFF='Die Cloud ist gerade nicht erreichbar. Zum Zurückholen braucht dieses Gerät Internet, weil der Geräte-Sync an ist.';
async function zurueckholen(datei,namen){
 seite({warten:'… wird zurückgeholt'});const st=S;
 // Ohne den neuesten Cloud-Stand würde der nächste Abgleich alles wieder überschreiben
 if(!await holen()){if(S===st)seite({datei,err:OFF});return}
 if(S!==st)return;
 D=mx(D,datei.D);recompute();motZurueck(datei.mot);
 for(const n of namen){bwZurueck(n,datei.kinder[n].stadt);figZurueck(n,datei.kinder[n].fig)}
 if(window.Preise)Preise.apply();
 bwGifts(false);saveD();syncNow();
 seite({ok:`✓ Zurückgeholt für ${namen.join(' und ')}: Stand vom ${uhr(datei.t)}.`});
}

// ---------- Seite ----------
const sterne=(d,kid)=>SUB[kid.cl].reduce((a,[id])=>{const f=kid.cl+id;let t=0;for(const g in d.e||{})t+=+(d.e[g]||{})[f]||0;return a+Math.max(0,t-(+(d.b||{})[f]||0))},0);
function vergleich(datei){
 const w=h('div',{className:'mcardx'}),st='display:grid;grid-template-columns:1.2fr 1fr 1fr;grid-gap:4px 8px;margin-top:6px';
 for(const k of KIDS){const x=datei.kinder[k.name];if(!x)continue;
  const jetzt=bwSichern(k.name),g=h('div',{style:st}),z=(a,b,c)=>g.append(h('span',{textContent:a}),h('span',{textContent:b,style:'text-align:right'}),h('b',{textContent:c,style:'text-align:right'}));
  z('','Jetzt','Sicherung');
  z('⭐ Sterne',sterne(D,k),sterne(datei.D,k));z('🪙 Münzen',jetzt.coin,Math.floor(+x.stadt.coin)||0);
  z('🏙️ Bauwerke',jetzt.lib.length,x.stadt.lib.length);z('🧱 Figuren',figSichern(k.name).length,x.fig.length);
  w.append(h('p',{style:'font-weight:700;margin-top:10px',textContent:k.name}),g)}
 return w;
}
function page(app){
 const breit=b=>{b.style.width='100%';b.style.marginTop='10px';return b},p=(t,mut)=>h('p',{textContent:t,className:mut?'mut':''}),h2=t=>h('h2',{textContent:t,style:'font-size:1.2rem;margin:22px 0 0'});
 app.append(btn('← Elterneinstellung',()=>go({view:'parent'})),h('h1',{textContent:'💾 Datensicherung'}));
 if(S.ok)app.append(h('div',{className:'fb ok',role:'status',textContent:S.ok}));
 if(S.err)app.append(h('div',{className:'fb no',role:'alert',textContent:S.err}));
 if(S.warten){app.append(h('p',{role:'status',textContent:S.warten}));return}
 const d=S.datei;
 if(d){
  const da=Object.keys(d.kinder);
  app.append(p(`Sicherung vom ${uhr(d.t)}`),vergleich(d));
  if(S.wer){
   const wer=S.wer.join(' und '),r=h('div',{className:'subj'},btn('Ja, zurückholen',()=>zurueckholen(d,S.wer),'pri'),btn('Abbrechen',()=>seite({datei:d})));r.style.marginTop='8px';
   app.append(h('div',{className:'fb no',role:'alert'},
    p(`Städte und Münzen von ${wer} wirklich auf den Stand vom ${dt(d.t)} setzen?`),
    p('Was danach gebaut oder gekauft wurde, ist dann weg'+(sync?', auch auf den anderen Geräten.':'.')),r));
   app.append(breit(btn('💾 Vorher den jetzigen Stand sichern',sichern)));
   return;
  }
  app.append(p('Sterne, Abzeichen und Figuren werden dabei nie weniger. Münzen für Aufgaben, die seit der Sicherung gelöst wurden, kommen dazu.',1),h2('Für wen zurückholen?'));
  const l=h('div',{className:'list'});
  if(da.length>1)l.append(btn('Beide Kinder',()=>seite({datei:d,wer:da})));
  for(const n of da)l.append(btn('Nur '+n,()=>seite({datei:d,wer:[n]})));
  l.append(btn('Abbrechen',()=>seite()));app.append(l);return;
 }
 let last=0;try{last=+localStorage.getItem(LK)||0}catch(e){}
 app.append(h2('Sichern'),p('Speichert Sterne, Abzeichen, Münzen, Städte und Figuren beider Kinder in einer Datei.'),
  p('Lege sie nicht nur auf diesem Gerät ab, sonst ist sie mit ihm weg. Gut ist zum Beispiel dein Handy oder Google Drive.',1),
  p(last?'Auf diesem Gerät zuletzt gesichert: '+uhr(last):'Auf diesem Gerät wurde noch nie gesichert.',1),
  breit(btn('💾 Jetzt sichern',sichern,'pri')),
  h2('Zurückholen'),p('Du siehst zuerst, was in der Datei ist. Erst danach wird etwas geändert.'),
  breit(btn('📂 Sicherung öffnen',oeffnen)));
 if(sync)app.append(p('Neues Tablet? Richte dort zuerst den Geräte-Sync mit eurem Familien-Code ein. Dann kommt der neueste Stand von allein, meist ganz ohne Datei.',1));
}
window.Sicherung={page,parent:()=>[h('h2',{textContent:'💾 Datensicherung',style:'font-size:1.2rem;margin:22px 0 0'}),
 h('p',{className:'mut',textContent:'Fortschritt, Münzen, Städte und Figuren als Datei sichern oder zurückholen.'}),
 h('div',{className:'list'},btn('Sichern oder zurückholen',()=>seite(),'row'))]};
})();
