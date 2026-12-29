// Chat zwischen einem Kind und Papa. Jedes Kind hat seinen eigenen Chat, die Geschwister schreiben sich hier nicht.
// Das Kind schreibt auf seiner Seite (Ansicht 'chat'), Papa im Elternbereich hinter dem Passwort (Ansicht 'papachat').
// Kein neuer Worker nötig: Ein Chat liegt über /stadt unter dem Kürzel chat<kind>, lib = [verschlüsselter Text].
// Verschlüsselt wird hier im Gerät (AES-GCM). Der Schlüssel entsteht aus dem Familien-Code, den der Server nie sieht
// (er kennt nur einen Hash davon). Lesen und schreiben kann also nur ein Gerät mit dem Familien-Code.
// Inhalt eines Chats: {m:[{i:Kennung, t:Zeit, w:'k' Kind | 'p' Papa, x:Text}], c:gelöscht bis Zeit, r:{k,p: gelesen bis Zeit}}
// Schreiben zwei Geräte gleichzeitig, kann der Server eine Nachricht verlieren. Jedes Gerät behält deshalb alle Nachrichten
// und lädt fehlende beim nächsten Abgleich wieder hoch.
(function(){
const LK='lernstern-chat',MAXM=200,MAXT=300,TAG=100,NAH=5000,FERN=60000;
const slot=n=>'chat'+n.toLowerCase(),leer=()=>({m:[],c:0,r:{k:0,p:0}});
const geht=()=>!!(sync&&SYNC_URL&&window.crypto&&crypto.subtle);

// ---------- Speicher auf dem Gerät ----------
// f = Kennung der Familie: Mit einem anderen Familien-Code beginnt der Chat leer
let L={f:'',k:{},p:{}};try{L=Object.assign(L,JSON.parse(localStorage.getItem(LK)))}catch(e){}   // p{kind:[noch nicht gesendet]}
const save=()=>{try{localStorage.setItem(LK,JSON.stringify(L))}catch(e){}};
let code='',schl=null;
function familie(){
 if(!sync||sync.code===code)return;
 code=sync.code;schl=null;const f=sha256('lernstern-chat-f:'+code).slice(0,16);
 if(L.f!==f){L={f,k:{},p:{}};save()}
}
const chat=n=>{familie();return L.k[n]||leer()};
const offen=n=>L.p[n]||[];

// ---------- Verschlüsseln ----------
function schluessel(){
 familie();
 if(!schl){const x=sha256('lernstern-chat:'+code);schl=crypto.subtle.importKey('raw',new Uint8Array(x.match(/../g).map(b=>parseInt(b,16))),'AES-GCM',false,['encrypt','decrypt'])}
 return schl;
}
const b64=u=>{let s='';for(const b of u)s+=String.fromCharCode(b);return btoa(s)};
const un64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const alg=(n,iv)=>({name:'AES-GCM',iv,additionalData:new TextEncoder().encode(slot(n))});
async function zu(n,o){
 const iv=crypto.getRandomValues(new Uint8Array(12)),d=await crypto.subtle.encrypt(alg(n,iv),await schluessel(),new TextEncoder().encode(JSON.stringify(o)));
 return '1.'+b64(iv)+'.'+b64(new Uint8Array(d));
}
const zahl=v=>Number.isFinite(v)&&v>0?Math.floor(v):0;
function sauber(o){
 const r=(o&&o.r)||{};
 return {m:(o&&Array.isArray(o.m)?o.m:[]).filter(m=>m&&typeof m.i==='string'&&typeof m.x==='string'&&(m.w==='k'||m.w==='p')&&zahl(m.t)).map(m=>({i:m.i.slice(0,12),t:zahl(m.t),w:m.w,x:m.x.slice(0,MAXT)})),c:zahl(o&&o.c),r:{k:zahl(r.k),p:zahl(r.p)}};
}
// Leer, wenn noch nichts da ist oder der Eintrag nicht zu dieser Familie passt
async function auf(n,st){
 const s=st&&Array.isArray(st.lib)&&st.lib[0];if(typeof s!=='string')return leer();
 const [v,iv,d]=s.split('.');if(v!=='1')throw new Error('neuere Version');   // nie überschreiben
 try{return sauber(JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt(alg(n,un64(iv)),await schluessel(),un64(d)))))}catch(e){return leer()}
}

// ---------- Abgleich ----------
const ord=(a,b)=>a.t-b.t||(a.i<b.i?-1:a.i>b.i?1:0);
// wart = Kennungen, die dieses Gerät noch senden muss: Sie überleben auch ein Löschen, das inzwischen kam
function mische(a,b,wart){
 const c=Math.max(a.c,b.c),M={};
 for(const x of [...a.m,...b.m])M[x.i]=M[x.i]&&M[x.i].t>=x.t?M[x.i]:x;
 const m=Object.values(M).map(x=>x.t<=c&&wart.includes(x.i)?Object.assign({},x,{t:c+1}):x).filter(x=>x.t>c).sort(ord).slice(-MAXM);
 return {m,c,r:{k:Math.max(a.r.k,b.r.k),p:Math.max(a.r.p,b.r.p)}};
}
const lauf={},nochmal={},stand={};   // stand[kind]: true = zuletzt geglückt, false = keine Verbindung
async function abgleich(n){
 if(!geht())return;
 if(lauf[n]){nochmal[n]=true;return}lauf[n]=true;
 let ok=false;
 try{
  familie();const c0=code;let a=await cityCall({kid:slot(n)});
  for(let i=0;a&&i<4;i++){
   const st=a.state,fern=await auf(n,st);if(!sync||sync.code!==c0)break;
   const neu=mische(chat(n),fern,offen(n)),js=JSON.stringify(neu);
   L.k[n]=neu;
   if(js===JSON.stringify(fern)){L.p[n]=[];save();ok=true;break}
   save();
   const lib=[await zu(n,neu)];if(!sync||sync.code!==c0)break;
   a=await cityCall({kid:slot(n),put:{t:Math.max(Date.now(),(st?+st.t||0:0)+1),lib}});
  }
 }catch(e){}
 lauf[n]=false;stand[n]=ok;zeigen();
 if(nochmal[n]){nochmal[n]=false;abgleich(n)}
}
function senden(n,w,x){
 const o=chat(n),l=o.m[o.m.length-1],i=Math.random().toString(36).slice(2,10)+Math.random().toString(36).slice(2,4);
 const m={i,t:Math.max(Date.now(),(l?l.t:0)+1,o.c+1),w,x:x.slice(0,MAXT)};
 L.p[n]=[...offen(n),i];
 L.k[n]=mische({m:[...o.m,m],c:o.c,r:Object.assign({},o.r,{[w]:m.t})},leer(),L.p[n]);
 save();abgleich(n);
}
const neue=(n,w)=>{const o=chat(n);return o.m.filter(m=>m.w!==w&&m.t>o.r[w]).length};
function gelesen(n,w){
 const o=chat(n),f=o.m.filter(m=>m.w!==w),t=f.length?f[f.length-1].t:0;
 if(t>o.r[w]){o.r[w]=t;L.k[n]=o;save();abgleich(n)}
}
function loeschen(n){
 const o=chat(n),l=o.m[o.m.length-1];if(!l)return;
 L.p[n]=[];L.k[n]={m:[],c:l.t,r:o.r};save();abgleich(n);
}
const summe=()=>KIDS.reduce((s,k)=>s+neue(k.name,'p'),0);
window.chatNeuPapa=()=>geht()&&summe()>0;

// ---------- Anzeige ----------
const wo=()=>S.view==='chat'?[wer(),'k']:S.view==='papachat'?[S.ck,'p']:null;
let box=null,info=null,entw={};   // entw = angefangene Texte, überstehen ein Neuzeichnen
const tag=t=>{const d=new Date(t),h0=new Date(),g=new Date(h0.getFullYear(),h0.getMonth(),h0.getDate()-1);return d.toDateString()===h0.toDateString()?'Heute':d.toDateString()===g.toDateString()?'Gestern':d.toLocaleDateString('de-DE',{weekday:'long',day:'numeric',month:'long'})};
const uhr=t=>new Date(t).toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'});
const rolle=()=>{const p=box&&box.closest('.popb');if(p)p.scrollTop=p.scrollHeight;else scrollTo(0,document.documentElement.scrollHeight)};
function fuelle(n,w){
 const o=chat(n),P=offen(n),r=o.r[w==='k'?'p':'k'];let d='';box.replaceChildren();
 if(!o.m.length)box.append(h('p',{className:'mut chl',textContent:w==='k'?'Hier kannst du Papa schreiben. Nur Papa und du lesen das.':`Noch keine Nachrichten. Schreib ${n} etwas Nettes!`}));
 for(const m of o.m){
  const g=tag(m.t);if(g!==d){d=g;box.append(h('div',{className:'cht',textContent:g}))}
  const ich=m.w===w,e=h('div',{className:'chm '+(ich?'ich':'du')},h('span',{className:'nurlese',textContent:(ich?'Du':w==='k'?'Papa':n)+': '}),h('div',{textContent:m.x}));
  e.append(h('small',{textContent:uhr(m.t)+(!ich?'':P.includes(m.i)?' · wartet':m.t<=r?' · gelesen':' · gesendet')}));box.append(e);
 }
 if(w==='k'&&window.schutzWortSperre&&schutzWortSperre(n))box.append(h('div',{className:'fb',textContent:'🔒 Dein Profil ist gesperrt. Mit Papa schreiben kannst du weiter. Er kann es wieder öffnen.'}));
 info.textContent=stand[n]===false?'Keine Verbindung. Deine Nachrichten werden später gesendet.':'';
}
let bild='';
const gesamt=()=>KIDS.map(k=>neue(k.name,'k')+'.'+neue(k.name,'p')).join();
// Nach einem Abgleich: nur die Nachrichten neu zeichnen, damit beim Tippen nichts verschwindet
function zeigen(){
 const a=wo();
 if(a&&box&&box.isConnected){const vor=box.childElementCount;fuelle(...a);if(box.childElementCount!==vor)rolle();if(!document.hidden)gelesen(...a);marken2()}
 const g=gesamt();if(g===bild)return;bild=g;
 if(['home','class'].includes(S.view)||S.view==='parent'&&!/^(INPUT|TEXTAREA)$/.test((document.activeElement||{}).tagName))render();
}
function eingabe(n,w){
 const key=w+n,t=h('textarea',{rows:1,maxLength:MAXT,placeholder:w==='k'?'Nachricht an Papa':'Nachricht an '+n,value:entw[key]||''});
 t.setAttribute('aria-label',t.placeholder);
 const hoch=()=>{t.style.height='auto';t.style.height=Math.min(t.scrollHeight+4,150)+'px'};
 const los=()=>{
  const x=t.value.trim();if(!x)return;
  if(w==='k'){
   if(chat(n).m.filter(m=>m.w==='k'&&tag(m.t)==='Heute').length>=TAG){info.textContent='Für heute sind es genug Nachrichten. Morgen geht es weiter.';return}
   if(window.schutzNachricht)schutzNachricht(n,x);
  }
  entw[key]='';t.value='';hoch();senden(n,w,x);fuelle(n,w);rolle();t.focus();
 };
 t.oninput=()=>{entw[key]=t.value;hoch()};
 t.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();los()}};
 const s=h('button',{type:'button',className:'pri chs',onclick:los},sym('send'));s.setAttribute('aria-label','Senden');
 const em=h('div',{className:'che'});
 for(const z of ['❤️','😊','😂','👍','😢','🤗']){const b=h('button',{type:'button',textContent:z,onclick:()=>{if(t.value.length+z.length>MAXT)return;t.value+=z;entw[key]=t.value;hoch();t.focus()}});b.setAttribute('aria-label',z+' einfügen');em.append(b)}
 return h('div',{className:'chat chu'},em,h('div',{className:'chz'},t,s));
}
function verlauf(n,w){
 box=h('div',{className:'chat chv'});box.setAttribute('aria-live','polite');info=h('p',{className:'mut klein',role:'status'});
 fuelle(n,w);setTimeout(()=>{if(wo()&&box.isConnected){rolle();gelesen(n,w);abgleich(n)}},0);
 return [box,info,eingabe(n,w)];
}
const ohne=t=>h('div',{className:'fb no',textContent:t});
const FEHLT='Der Chat funktioniert auf diesem Gerät nicht. Bitte „Android System WebView“ im Play Store aktualisieren.';
window.chatSeite=function(app){
 const n=wer();
 app.append(btn('← Zurück',()=>go({view:'class',cl:S.cl})),h('h1',{textContent:'Chat mit Papa'}),
  ...(geht()?verlauf(n,'k'):[ohne(sync?FEHLT:'Der Chat ist noch nicht eingerichtet. Frag bitte Papa.')]));
};
let tabs=null;
function marken2(){if(tabs)for(const b of tabs.children){const z=neue(b.dataset.n,'p');b.lastChild.textContent=z||'';b.lastChild.hidden=!z}}
window.chatPapa=function(app){
 if(!S.ck)S.ck=(KIDS.find(k=>geht()&&neue(k.name,'p'))||KIDS[0]).name;
 app.append(btn('← Elterneinstellung',()=>go({view:'parent'})),h('h1',{textContent:'Chat'}));
 if(!geht()){app.append(ohne(sync?FEHLT:'Der Geräte-Sync ist aus. Richte ihn auf diesem Gerät und auf den Geräten der Kinder mit demselben Familien-Code ein.'));return}
 const n=S.ck;tabs=h('div',{className:'chk'});
 for(const k of KIDS){const b=h('button',{type:'button',className:k.name===n?'on':'',onclick:()=>go({view:'papachat',ck:k.name})},h('img',{className:'av-s',src:k.img,alt:''}),k.name,h('i',{className:'chn'}));
  b.dataset.n=k.name;if(k.name===n)b.setAttribute('aria-current','true');tabs.append(b)}
 marken2();app.append(tabs,...verlauf(n,'p'));
 const weg=h('div',{className:'chw'});
 if(S.weg)weg.append(h('p',{textContent:`Alle Nachrichten mit ${n} auf allen Geräten löschen? Das kann man nicht rückgängig machen.`}),h('div',{className:'subj'},btn('Ja, löschen',()=>{loeschen(n);go({view:'papachat',ck:n})},'no'),btn('Abbrechen',()=>go({view:'papachat',ck:n}))));
 else weg.append(...meldeTeil(),btn('Verlauf löschen',()=>go({view:'papachat',ck:n,weg:1})));
 app.append(weg);
};
// Zeile auf der Kinderseite
window.chatZeile=function(n){
 if(!sync||!SYNC_URL)return [];
 const z=geht()?neue(n,'k'):0,b=h('button',{type:'button',className:'row chr'+(z?' neu':''),onclick:()=>go({view:'chat',cl:S.cl,who:n})},sym('message-circle'),h('span',{className:'fn',textContent:z?'Papa hat dir geschrieben':'Chat mit Papa'}));
 if(z)b.append(h('i',{className:'chn',textContent:z}));return [b];
};
window.chatStand=()=>geht()&&summe()?'!'+summe()+' neu':'';

// ---------- Benachrichtigung auf Papas Handy (Nachsehen.java) ----------
// Gilt nur für das Gerät, auf dem Papa sie einschaltet. Android sieht dann etwa alle 15 Minuten nach, auch bei geschlossener App.
const melde=()=>window.LernMelde?LernMelde.stand():-1;
const meldeAn=frag=>LernMelde.an(JSON.stringify({url:SYNC_URL,id:sha256('lernstern:'+sync.code),key:sha256('lernstern-chat:'+sync.code),kinder:KIDS.map(k=>({name:k.name,slot:slot(k.name)}))}),frag);
window.meldeFertig=()=>{if(S.view==='papachat')render()};
function meldeTeil(){
 const s=melde();if(s<0)return [];
 const out=[btn(s===2?'Benachrichtigung ausschalten':s?'🔔 Benachrichtigung ist an':'Benachrichtigung auf diesem Handy einschalten',()=>{if(s)LernMelde.aus();else meldeAn(true);render()})];
 if(s===2)out.push(h('p',{className:'klein',textContent:'Android erlaubt Lernstern noch keine Benachrichtigungen.'}),btn('In Android erlauben',()=>LernMelde.einstellung()));
 else out.push(h('p',{className:'mut klein',textContent:s?'Zum Ausschalten antippen. Eine neue Nachricht wird meist nach etwa 15 Minuten gemeldet, manchmal später.':'Nur auf deinem eigenen Gerät einschalten, nicht auf den Tablets der Kinder.'}));
 return out;
}
// Familien-Code geändert oder Sync ausgeschaltet: Die Benachrichtigung zieht mit
let meldeCode;
function meldePflege(){
 const c=sync?sync.code:'';if(c===meldeCode)return;meldeCode=c;
 if(melde()>0){if(c&&SYNC_URL)meldeAn(false);else LernMelde.aus()}
}

// ---------- Regelmäßig nachsehen ----------
// Nur lesen, das kostet keinen Schreibzugriff. Im offenen Chat alle 5 Sekunden, sonst jede Minute
let letzte=0;
setInterval(()=>{
 meldePflege();
 if(document.hidden||!geht())return;
 const a=wo(),jetzt=Date.now();if(jetzt-letzte<(a?NAH:FERN))return;letzte=jetzt;
 if(a&&a[1]==='k')return abgleich(a[0]);
 KIDS.forEach(k=>abgleich(k.name));
},1000);
document.addEventListener('visibilitychange',()=>{letzte=0});
addEventListener('online',()=>{letzte=0});
})();
