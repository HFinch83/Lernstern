// Preise: Eltern ändern sie in der Elterneinstellung, sie gelten auf allen Geräten der Familie.
// Jeder Preis meldet sich hier mit seinem Standardwert an (add, siehe bauwelt.js) und bekommt über set den gültigen Wert.
// Gespeichert wird nur, was geändert wurde: D.mg[Ablage]['p_'+Gruppe+'_'+Schlüssel] = Änderungsnummer * 1000 + Preis (0 = Standard).
// Die Änderungsnummer wächst mit jedem Speichern, deshalb gewinnt beim Max-Merge des Geräte-Syncs die neueste Änderung.
// mg ist der Abschnitt für Einstellungen, den der Sync-Worker schon durchlässt: höchstens 20 Ablagen (sonst Geräte) mit je
// 60 Einträgen bis 1 Million. „a_…“ steht beim Sortieren vor den Geräten („d…“) und fällt deshalb nie heraus.
// Der Schlüssel darf nicht mit g anfangen, das ist das Tagesziel (motGoal in motiv.js).
(()=>{
const MAXP=999,LIST=[],IDX=new Map();
const GRP=[['lohn','a_rest','🎓 Münzen verdienen','So viele Münzen bringt eine neue richtige Antwort.'],
 ['haus','a_haus','🏘️ Gebäude'],
 ['teil','a_teil','🚦 Straßen, Gleise und einzelne Teile','Preis für ein Feld oder ein Teil.'],
 ['tier','a_rest','🦁 Zootiere'],
 ['fahr','a_rest','🚄 Zug und Schiffe'],
 ['land','a_rest','🌳 Land','So viel kostet es, die Stadt auf diese Größe zu erweitern.'],
 ['mehr','a_rest','📮 Porto, Werkstatt und Tagesziel']];
const STORE={};for(const [g,s] of GRP)STORE[g]=s;
const key=x=>'p_'+x.g+'_'+x.k,raw=x=>Math.floor(+((D.mg||{})[STORE[x.g]]||{})[key(x)]||0);
const add=(g,k,name,d,set)=>{const x={g,k,name:name.replace(/\u00AD/g,''),d,set,v:d};LIST.push(x);IDX.set(g+'/'+k,x)};
// Gültige Preise aus den Sync-Daten übernehmen. Gibt true zurück, wenn sich etwas geändert hat.
function apply(){let ch=false;for(const x of LIST){const v=raw(x)%1000||x.d;if(v!==x.v){x.v=v;x.set(v);ch=true}}return ch}
function save(draft){
 D.mg=D.mg||{};
 for(const [x,v] of draft){const s=D.mg[STORE[x.g]]=D.mg[STORE[x.g]]||{};s[key(x)]=Math.min(999,Math.floor(raw(x)/1000)+1)*1000+(v===x.d?0:v)}
 apply();saveD();
}
const clamp=v=>Math.max(1,Math.min(MAXP,Math.round(v)));
const st=document.createElement('style');
st.textContent=`.prg{background:var(--card);border:2px solid var(--line);border-radius:14px;margin-top:10px;padding:0 12px}.prg summary{padding:14px 0;font-weight:700;cursor:pointer}.prr{display:flex;align-items:center;gap:6px;padding:6px 0;border-top:1px solid var(--line)}.prr>span{flex:1;min-width:0;overflow-wrap:anywhere;line-height:1.25}.prr small{display:block;color:var(--mut)}.prr.neu small{color:var(--star);font-weight:700}.prr button{min-width:44px;min-height:44px;padding:0;font-weight:700}.prr input{width:68px;min-height:44px;padding:4px;margin:0;text-align:center;font-weight:700}.prr.neu input{border-color:var(--star)}.prall{display:flex;gap:8px;margin-top:8px}.prall button{flex:1;min-height:44px;padding:6px;font-size:.95rem}.prbar{position:sticky;bottom:0;padding:10px 0;background:var(--bg);margin-top:12px}.prbar .subj button{flex:1}`;
document.head.append(st);
const zurueck=done=>go(done?{view:'parent',done}:{view:'parent'});
function speichern(){
 const n=S.dr.size;save(S.dr);
 zurueck(`✓ ${n>1?n+' Preise':'1 Preis'} gespeichert. `+(sync?'Auf den anderen Geräten gelten die Preise nach dem nächsten Abgleich.':'Der Geräte-Sync ist aus, deshalb gelten die Preise nur auf diesem Gerät.'));
}
// Zurück: ungespeicherte Änderungen nicht einfach verlieren
function raus(){if(!S.dr||!S.dr.size){zurueck();return}S.weg=true;leiste()}
let leiste=()=>{};
function page(app){
 if(!S.dr)scrollTo(0,0);
 const dr=S.dr=S.dr||new Map(),rows=[],bar=h('div',{className:'prbar'});
 leiste=()=>{const n=dr.size;
  if(S.weg&&n){const r=h('div',{className:'subj'},btn('Speichern',speichern,'pri'),btn('Verwerfen',()=>zurueck()));r.style.marginTop='8px';bar.replaceChildren(h('div',{className:'fb no',role:'alert'},h('p',{textContent:n>1?`${n} Änderungen sind noch nicht gespeichert.`:'1 Änderung ist noch nicht gespeichert.'}),r));return}
  S.weg=false;const b=btn(n?`Speichern (${n>1?n+' Änderungen':'1 Änderung'})`:'Noch nichts geändert',speichern,'pri');b.disabled=!n;b.style.width='100%';if(!n)b.style.opacity='.5';bar.replaceChildren(b)};
 const now=x=>dr.has(x)?dr.get(x):x.v;
 const set=(x,v)=>{if(v===x.v)dr.delete(x);else dr.set(x,v)};
 const row=x=>{
  const inp=h('input',{type:'text',inputMode:'numeric',maxLength:3,autocomplete:'off'}),sm=h('small'),r=h('div',{className:'prr'});inp.setAttribute('aria-label',x.name+', Münzen');
  const show=typing=>{const v=now(x);if(!typing)inp.value=v;r.classList.toggle('neu',dr.has(x));sm.textContent=dr.has(x)?`bisher ${x.v}`:v!==x.d?`Standard ${x.d}`:'';sm.style.display=sm.textContent?'':'none'};
  const step=s=>{const v=now(x),w=v<20||v===20&&s<0?1:v<100||v===100&&s<0?5:10;set(x,clamp(v+s*w));show();leiste()};
  inp.oninput=()=>{const t=inp.value.replace(/\D/g,'');if(t!==inp.value)inp.value=t;if(+t>0){set(x,clamp(+t));show(1);leiste()}};
  inp.onfocus=()=>inp.select();inp.onblur=()=>show();   // leer oder 0: der letzte gültige Preis bleibt
  const a=btn('−',()=>step(-1)),b=btn('＋',()=>step(1));a.setAttribute('aria-label',x.name+' billiger');b.setAttribute('aria-label',x.name+' teurer');
  if(x.g==='lohn'||x.g==='mehr'){a.setAttribute('aria-label',x.name+' weniger');b.setAttribute('aria-label',x.name+' mehr')}
  r.append(h('span',{},x.name,sm),a,inp,b);rows.push(show);show();return r};
 const alle=f=>{for(const x of LIST){const v=f(x);if(v)set(x,clamp(v))}rows.forEach(f=>f());leiste()};
 const kauf=x=>x.g!=='lohn'&&x.g!=='mehr';
 app.append(btn('← Elterneinstellung',raus),h('h1',{textContent:'🪙 Preise'}),
  h('p',{className:'mut',textContent:`Die Preise gelten für beide Kinder und auf allen verbundenen Geräten. Möglich sind 1 bis ${MAXP} Münzen. Was die Kinder schon gebaut haben, bleibt stehen. Verkaufen sie ein Gebäude, bekommen sie 30 % von dem, was sie damals bezahlt haben. Bauwerke aus der Haus-Werkstatt, die nicht in der Stadt stehen, bringen 1 Münze je 2 Teile, bis zur Grenze am Tag. Straßen und einzelne Teile geben den vollen Preis zurück.`}),
  h('p',{style:'font-weight:700;margin-top:14px',textContent:'Alles zum Kaufen auf einmal ändern'}),
  h('div',{className:'prall'},btn('Halb so teuer',()=>alle(x=>kauf(x)&&now(x)/2)),btn('Doppelt so teuer',()=>alle(x=>kauf(x)&&now(x)*2))),
  h('div',{className:'prall'},btn('Alle Preise auf Standard',()=>alle(x=>x.d))));
 GRP.forEach(([g,,t,note],i)=>{const d=h('details',{className:'prg',open:!i},h('summary',{textContent:t}));if(note)d.append(h('p',{className:'mut',style:'margin-top:0',textContent:note}));for(const x of LIST)if(x.g===g)d.append(row(x));app.append(d)});
 app.append(bar);leiste();
}
// Knopf in der Elterneinstellung
const parent=()=>{const b=btn('',()=>go({view:'preise'}),'row'),n=LIST.filter(x=>x.v!==x.d).length;
 b.append(h('span',{},'Preise ansehen und ändern',h('br'),h('small',{className:'mut',textContent:n?`${n>1?n+' Preise':'1 Preis'} anders als Standard`:'Alle Preise auf Standard'})),h('span',{className:'mut',textContent:'▶'}));
 return [h('h2',{textContent:'🪙 Preise',style:'font-size:1.2rem;margin:22px 0 0'}),h('p',{className:'mut',textContent:'Lege fest, was Gebäude, Straßen, Tiere und Land kosten und wie viele Münzen eine richtige Antwort bringt.'}),h('div',{className:'list'},b)]};
window.Preise={add,apply,save,page,parent,raus,list:LIST,get:(g,k)=>IDX.get(g+'/'+k)};
})();
