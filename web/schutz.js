// Schutz: Sexuelle Wörter gehören nicht in die App. Schreibt ein Kind eines (Name einer Stadt, eines Hauses oder
// einer Figur), wird es nicht gespeichert, das Profil des Kindes ist gesperrt und in der Elterneinstellung steht ein Hinweis.
// Dort geben die Eltern das Profil wieder frei. Mehrdeutige Wörter und Bauwerke geben nur einen Hinweis, keine Sperre.
// Sperre und Hinweise liegen als Schalter in D.pa/D.pe (motSchalter in motiv.js) und gelten auf allen Geräten:
//   sp_<kind> = Profil gesperrt, sh<art>_<kind> = ungelesener Hinweis. Das geschriebene Wort bleibt nur auf diesem Gerät.
// Wird im <head> geladen und darf deshalb beim Laden noch nichts aus app.js benutzen.
(function(){
// ---------- Wörter ----------
// Jeder Buchstabe darf mehrfach stehen („Peeenis“), doppelte müssen mindestens doppelt stehen („Titten“).
const rx=w=>w.replace(/([a-zäöü])\1*/g,(m,c)=>c+(m.length>1?`{${m.length},}`:'+'));
const re=(list,a,b)=>new RegExp(a+'(?:'+list.split(' ').map(rx).join('|')+')'+b);
// Überall im Wort (auch „Riesenpenisstadt“): nur Wörter, die in keinem harmlosen Wort stecken
const ANY=re('vagina vulva porno fuck ficken gefickt fotze pimmel pillermann klitoris masturb orgasm ejakul blowjob dildo prostitu hurensohn geschlechtsverkehr geschlechtsteil nutten','','');
// „penis“ steckt in „Alpenisland“ oder „Lampenisolierung“: dort zählt es nicht
const PEN=new RegExp(rx('penis')),PENOK=/[a-zäöü]p+enis+(?:l+and|ar|ol|ra+el|tan)|^penis(?:ola|tone)/;
// Nur am Wortanfang
const PRE=re('sperma onanie erotik erotisch genital phallus schniedel titten striptease bordell vorhaut analsex analverkehr oralsex oralverkehr','^','');
// Nur als ganzes Wort: Hodenhagen, Analyse, Kondominium, Essex oder Wichsenstein sind harmlos
const ALL=re('penise porn anal fick ficke fickt fickst ficker ficki titte tits boob boobs möse mösen moese moesen hoden hodensack hure huren nutte wichser wichsen wichst bumsen kondom kondome '+
 'cunt whore slut pussy hentai milf kamasutra stripper stripperin puta putas caralho buceta boceta xoxota piroca punheta porra','^','$');
// „sex…“ außer Sextant, Sextett, Sexta, Sexau (Ort bei Freiburg), Sexten (Ort in Südtirol)
const SEX=/^s+e+x+(?!t(?:an|et|a$|e$|en|ak|o|us|il)|au|ag)/,SEXEND=/(?:gruppen|telefon|cyber|baby|kinder)s+e+x+$/;
// Mehrdeutig (Tier, Name, normales Wort): nur Hinweis an die Eltern
const MAY=/^(?:muschis?|schwanz|schwänze|busen|brüste|nackt(?:e|er|es)?|kitzler|scheide|eichel|vibrator|cock|bumst|nudes?|foder)$/;
// Kann auch ein Hilferuf sein: nie sperren, aber die Eltern sollen es wissen
const HELPW=re('vergewaltig missbrauch','','');
const LEET={0:'o',1:'i',3:'e',4:'a',5:'s',7:'t','@':'a',$:'s','€':'e','!':'i','|':'i'};
const leet=t=>/[a-zäöü]/.test(t)?t.replace(/[013457@$€!|]/g,c=>LEET[c]):t;
// Akzente weg (Pênis), Umlaute bleiben
const plain=s=>String(s).normalize('NFD').replace(/([aouAOU])\u0308/g,(m,c)=>({a:'ä',o:'ö',u:'ü',A:'Ä',O:'Ö',U:'Ü'}[c])).replace(/[\u0300-\u036f\u200b-\u200d\u00ad]/g,'').replace(/ß/g,'ss');
function words(s){
 s=plain(s);const out=new Set(),cut=x=>x.split(/[^a-zäöü0-9@$€!|]+/i).filter(Boolean);
 // „P e n i s“ oder „P.e.n.i.s“: einzelne Buchstaben hintereinander sind ein Wort
 const spaced=s.replace(/(^|[^a-zäöü0-9])((?:[a-zäöü0-9][^a-zäöü0-9]+){2,}[a-zäöü0-9])(?![a-zäöü0-9])/gi,(m,a,b)=>a+b.replace(/[^a-zäöü0-9]+/gi,''));
 for(const v of [s,spaced,s.replace(/([a-zäöü])([A-ZÄÖÜ])/g,'$1 $2')])for(const t of cut(v)){const l=t.toLowerCase();
  out.add(leet(l));out.add(leet(l.replace(/^[^a-zäöü]+|[^a-zäöü]+$/g,'')))}
 // „Pe nis“ oder „Va-gina“: der ganze Text ohne Lücken, nur wenn er genau so ein Wort ist
 const all=leet(cut(s).join('').toLowerCase());if(/^(?:p+e+n+i+s+e*|v+a+g+i+n+a+s*|f+i+c+k+e+n+)$/.test(all))out.add(all);
 out.delete('');return [...out];
}
const bad=w=>ANY.test(w)||PRE.test(w)||ALL.test(w)||(PEN.test(w)&&!PENOK.test(w))||SEX.test(w)||SEXEND.test(w);
// 'sperre', 'hinweis' oder null
window.schutzWort=function(s){
 const L=words(s);
 return L.some(w=>HELPW.test(w))?'hinweis':L.some(bad)?'sperre':L.some(w=>MAY.test(w))?'hinweis':null;
};

// ---------- Sperre und Hinweise ----------
const ART={1:'Name in der Bauwelt',2:'Name einer Figur',3:'Form eines Bauwerks',4:'Nachricht an Papa'};
const SK='lernstern-schutz';
// ev = Hinweise dieses Geräts mit Text, sig = schon gemeldete Formen
let L={ev:[],sig:[]};try{L=Object.assign(L,JSON.parse(localStorage.getItem(SK)))}catch(e){}
const save=()=>{try{localStorage.setItem(SK,JSON.stringify(L))}catch(e){}};
const lk=n=>'sp_'+n.toLowerCase(),hk=(n,a)=>'sh'+a+'_'+n.toLowerCase();
const locked=n=>!!n&&!!window.motSchalter&&motSchalter.on(lk(n));
// el = Sperre durch die Eltern (sperre.js)
const el=n=>!!n&&!!window.sperreBis&&!!sperreBis(n);
window.schutzGesperrt=n=>locked(n)||el(n);
function note(n,a,o){L.ev.push(Object.assign({n,a,t:Date.now()},o));L.ev=L.ev.slice(-20);save();motSchalter.set(hk(n,a),true)}
// Prüft einen fertig geschriebenen Text. Gibt true zurück, wenn das Profil jetzt gesperrt ist (Text nicht speichern).
function check(n,txt,a){
 const r=schutzWort(txt);if(!r)return false;
 // Derselbe Text steht schon als ungelesener Hinweis da: nicht doppelt melden
 if(r==='hinweis'&&L.ev.some(e=>e.n===n&&e.a===a&&e.w===txt)&&motSchalter.on(hk(n,a)))return false;
 note(n,a,{w:String(txt).slice(0,40),l:r==='sperre'?1:0});
 if(r!=='sperre')return false;
 motSchalter.set(lk(n),true);return true;
}
const toLock=n=>({view:'class',cl:(KIDS.find(k=>k.name===n)||{}).cl,who:n});
window.schutzText=(n,txt,a)=>{if(rendering||!check(n,txt,a))return false;go(toLock(n));return true};

// Chat mit Papa (chat.js): Ein gesperrtes Wort sperrt das Profil wie überall. Die Nachricht kommt aber an und der Chat bleibt
// offen (Wunsch von Finch), damit das Kind Papa alles erzählen kann. Nur die Sperre durch die Eltern (sperre.js) schließt auch ihn.
window.schutzNachricht=(n,txt)=>{check(n,txt,4)};
window.schutzWortSperre=locked;

// Eingabefeld für einen Namen: geprüft und gespeichert wird erst, wenn das Kind fertig ist (Feld verlassen, Enter,
// andere Seite). Beim Tippen von „Sextant“ steht sonst kurz ein gesperrtes Wort da.
let draft=null,rendering=false,last=null;
const place=()=>S.view+'|'+(S.bid||'')+'|'+(S.who||'');
function finish(){const d=draft;draft=null;if(!d||d.txt===d.old)return false;if(check(d.n,d.txt,d.a))return true;d.set(d.txt);return false}
window.schutzFeld=function(inp,n,a,old,set){
 const at=place();
 if(draft&&draft.at===at){inp.value=draft.txt;draft.set=set}   // Seite wurde beim Tippen neu gezeichnet
 inp.oninput=()=>{draft={at,n,a,old,set,txt:inp.value}};
 inp.onchange=()=>{if(rendering)return;if(finish())go(toLock(n))};
 return inp;
};
// App geht in den Hintergrund: harmlosen Text sichern, halb getippte Wörter sperren nicht
document.addEventListener('visibilitychange',()=>{if(document.hidden&&draft&&!schutzWort(draft.txt)){draft.set(draft.txt);draft.old=draft.txt}});

// ---------- Form eines Bauwerks ----------
// Sucht einen Schaft mit zwei gleichen Rundungen am Ende. Raketen und Türme können genauso aussehen,
// deshalb gibt es dafür nur einen Hinweis mit Bild und nie eine Sperre.
function shape(cells){   // cells = [[x,y],…], ein zusammenhängendes Bild
 const xs=cells.map(c=>c[0]),ys=cells.map(c=>c[1]),x0=Math.min(...xs),y0=Math.min(...ys),w=Math.max(...xs)-x0+1,d=Math.max(...ys)-y0+1;
 if(Math.max(w,d)<4||Math.min(w,d)<3)return false;
 const has=new Set(cells.map(c=>(c[0]-x0)+','+(c[1]-y0)));
 // vier Richtungen: Zeile 0 ist jeweils die Spitze
 return [[w,d,(u,v)=>u+','+v],[w,d,(u,v)=>u+','+(d-1-v)],[d,w,(u,v)=>v+','+u],[d,w,(u,v)=>(w-1-v)+','+u]].some(([W,H,at])=>{
  const row=v=>{let s='';for(let u=0;u<W;u++)s+=has.has(at(u,v))?'#':'.';return s},R=Array.from({length:H},(_,v)=>row(v));
  for(let bh=1;bh<=H/2;bh++){
   const len=H-bh,m=/^(\.+)(#+)(\.+)$/.exec(R[len-1]);if(!m)continue;
   const [,l,s,r]=m,sw=s.length,a=l.length,b=r.length;
   if(Math.abs(a-b)>1||len<Math.max(3,2*sw)||len<=bh||Math.max(a,b)>1.5*bh||bh>Math.min(a,b)+1)continue;
   const mid=R.slice(0,len).every((t,v)=>t===R[len-1]||(v<2&&/^\.*#+\.*$/.test(t)&&Math.abs(t.split('#').length-1-sw)<=2&&t.slice(a,a+sw).includes('#')));
   const base=R.slice(len);
   if(mid&&base.every(t=>t.slice(0,a).includes('#')&&t.slice(a+sw).includes('#')))return true;
  }
  return false});
}
// Zusammenhängende Teile (auch über Eck)
function parts(keys){
 const left=new Set(keys),out=[];
 while(left.size){const k0=left.values().next().value,todo=[k0],c=[];left.delete(k0);
  while(todo.length){const p=todo.pop().split(',').map(Number);c.push(p);
   for(let x=-1;x<2;x++)for(let y=-1;y<2;y++)for(let z=-1;z<2;z++){const k=(p[0]+x)+','+(p[1]+y)+','+(p[2]+z);if(left.delete(k))todo.push(k)}}
  out.push(c)}
 return out;
}
const flat=(c,i,j)=>[...new Set(c.map(p=>p[i]+','+p[j]))].map(k=>k.split(',').map(Number));
// Gibt eine Kennung der auffälligen Form zurück oder null. Eigene Häuser von allen Seiten, in der Stadt nur
// selbst gelegte Felder gleicher Art von oben (fertige Gebäude nicht).
window.schutzForm=function(B){
 const sets={};for(const k in B.b||{}){if(B.city&&B.grp&&B.grp[k])continue;const id=B.city?String(B.b[k]).split(':')[0]:'x';(sets[id]=sets[id]||[]).push(k)}
 for(const id in sets)for(const c of parts(sets[id])){
  if(c.length<5||c.length>400)continue;
  for(const [i,j] of B.city?[[0,1]]:[[0,1],[0,2],[1,2]]){const f=flat(c,i,j);
   if(shape(f)){const x=Math.min(...f.map(p=>p[0])),y=Math.min(...f.map(p=>p[1]));return id+i+j+':'+f.map(p=>(p[0]-x)+'.'+(p[1]-y)).sort().join(' ')}}}
 return null;
};
function checkBuild(n,bid){
 const B=window.bwFind&&bwFind(n,bid);if(!B)return;
 const f=schutzForm(B);if(!f)return;
 const sig=sha256(bid+f).slice(0,16);if(L.sig.includes(sig))return;   // jede Form nur einmal melden
 L.sig=L.sig.concat(sig).slice(-60);note(n,3,{w:B.name,bid});
}

// ---------- Anzeige ----------
const FREE=['home','pw','parent','pwchg','syncset','preise','sicher','papachat'];
const kidNow=()=>FREE.includes(S.view)?null:AV[S.who]?S.who:AVCL[S.cl]||null;
window.schutzKind=kidNow;
// Läuft vor jedem Zeichnen (render in app.js). true = die Sperr-Seite steht da, nichts weiter zeichnen.
window.schutzVor=function(){
 rendering=true;
 try{
  if(draft&&draft.at!==place()){const n=draft.n;if(finish())S=toLock(n)}
  if(last&&(S.view!=='bau'||S.bid!==last.bid)){const l=last;last=null;checkBuild(l.n,l.bid)}
  if(S.view==='bau')last={n:kidNow(),bid:S.bid};
  // Das Feld verschwindet gleich beim Neuzeichnen. Das ist kein „fertig geschrieben“.
  const f=document.activeElement;if(f&&app.contains(f))f.onchange=null;
  const n=kidNow();if(!el(n)&&(!locked(n)||S.view==='chat'))return false;
  last=null;S=toLock(n);
  app.replaceChildren(btn('← Zurück',()=>go({view:'home'})),
   h('h1',{className:'hi'},h('img',{className:'av-s',src:AV[n],alt:'Foto von '+n}),h('span',{textContent:locked(n)?'🔒 Dein Profil ist gesperrt':'🔒 Gerade gesperrt'})),
   h('div',{className:'q',style:'font-size:1.1rem'},
    ...(locked(n)?['Du hast ein Wort geschrieben, das nicht in diese App gehört.','Sprich bitte mit Mama oder Papa. Sie können dein Profil wieder öffnen.']:sperreInfo(n)).map(t=>h('p',{textContent:t})),
    h('p',{textContent:'Deine Sterne und deine Städte bleiben erhalten.'})),
   ...(!el(n)&&window.chatZeile?chatZeile(n):[]),btn('👪 Zur Elterneinstellung',()=>go({view:'pw'})));
  return true;
 }finally{rendering=false}
};
const open=()=>KIDS.flatMap(k=>Object.keys(ART).filter(a=>motSchalter.on(hk(k.name,a))).map(a=>({n:k.name,a:+a})));
window.schutzNeu=()=>!!window.motSchalter&&(open().length>0||KIDS.some(k=>locked(k.name)));
const when=t=>new Date(t).toLocaleString('de-DE',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})+' Uhr';
// Elterneinstellung, ganz oben
window.schutzParent=function(){
 const out=[h('h2',{textContent:'🛡️ Schutz',style:'font-size:1.2rem;margin:22px 0 0'})],N=open();
 for(const k of KIDS){
  const n=k.name,mine=N.filter(x=>x.n===n),lock=locked(n);if(!mine.length&&!lock)continue;
  const box=h('div',{className:'fb '+(lock?'no':''),role:'status',style:lock?'':'border-color:var(--star)'},
   h('p',{className:'hi',style:'font-weight:700'},h('img',{className:'av-s',src:k.img,alt:''}),h('span',{textContent:lock?`🔒 Das Profil von ${n} ist gesperrt.`:`Hinweis zu ${n}`})));
  for(const {a} of mine){
   const ev=L.ev.filter(e=>e.n===n&&e.a===a);
   for(const e of ev){
    box.append(h('p',{textContent:a===3?`${when(e.t)} · Das Bauwerk „${e.w}“ könnte wie ein Geschlechtsteil aussehen. Bitte selbst ansehen, es kann auch ein Turm oder eine Rakete sein.`:`${when(e.t)} · ${ART[a]}: „${e.w}“${e.l?'':' (mehrdeutig, deshalb keine Sperre)'}`}));
    const pic=a===3&&window.bwPic?bwPic(n,e.bid):null;if(pic)box.append(pic)}
   if(!ev.length)box.append(h('p',{textContent:`${when(motSchalter.zeit(hk(n,a)))} · ${ART[a]}. Genaueres steht nur auf dem Gerät, auf dem es passiert ist.`}));
  }
  const b=btn(lock?`🔓 Profil von ${n} freigeben`:'✓ Gelesen',()=>{
   for(const {a} of mine)motSchalter.set(hk(n,a),false);
   L.ev=L.ev.filter(e=>e.n!==n);save();if(lock)motSchalter.set(lk(n),false);
   go({view:'parent',done:lock?`✓ Das Profil von ${n} ist wieder frei.`:'✓ Hinweis gelesen.'})},'pri');
  b.style.cssText='width:100%;margin-top:8px';box.append(b);out.push(box);
 }
 if(out.length===1)out.push(h('p',{className:'mut',textContent:'Keine Hinweise. Schreibt ein Kind ein sexuelles Wort, wird sein Profil gesperrt und hier steht, was passiert ist.'}));
 return out;
};
})();
