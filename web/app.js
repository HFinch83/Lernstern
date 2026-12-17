const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const num=(q,a,why)=>({q,a:String(a).replace('.',','),why,type:'num'});
// Mathe wird immer neu erzeugt
const M={
3:[()=>{const a=R(2,10),b=R(2,10);return num(`${a} · ${b} = ?`,a*b,`${a} · ${b} = ${a*b}`)},
 ()=>{const b=R(2,10),c=R(2,10);return num(`${b*c} : ${b} = ?`,c,`Probe: ${c} · ${b} = ${b*c}`)},
 ()=>{const a=R(100,600),b=R(25,399);return num(`${a} + ${b} = ?`,a+b,`Rechne Hunderter, Zehner und Einer einzeln: ${a+b}`)},
 ()=>{const a=R(300,999),b=R(25,299);return num(`${a} − ${b} = ?`,a-b,`Probe: ${a-b} + ${b} = ${a}`)},
 ()=>{const m=R(2,9);return num(`${m} m = ? cm`,m*100,'1 m = 100 cm')},
 ()=>{const p=R(3,9),n=R(2,4);return num(`Ein Heft kostet ${p} €. Du kaufst ${n} Hefte und bezahlst mit 50 €. Wie viel Euro bekommst du zurück?`,50-p*n,`${n} · ${p} € = ${n*p} €, dann 50 € − ${n*p} €`)}],
6:[()=>{const n=R(3,9),a=R(1,n-1),k=R(2,8);return num(`Erweitere: ${a}/${n} = ?/${n*k}`,a*k,`Zähler und Nenner mal ${k}.`)},
 ()=>{const a=R(11,99),b=R(11,99);return num(`${String(a/10).replace('.',',')} + ${String(b/10).replace('.',',')} = ?`,(a+b)/10,'Komma unter Komma schreiben.')},
 ()=>{const p=[10,20,25,50,75][R(0,4)],g=20*R(2,20);return num(`${p} % von ${g} = ?`,g*p/100,`${g} · ${p} : 100 = ${g*p/100}`)},
 ()=>{const n=R(5,12),k=R(2,n-1),g=n*R(3,12);return num(`Wie viel sind ${k}/${n} von ${g}?`,g/n*k,`${g} : ${n} = ${g/n}, dann · ${k}`)},
 ()=>{const a=R(30,90),b=R(30,80);return num(`Ein Dreieck hat die Winkel ${a}° und ${b}°. Wie groß ist der dritte Winkel (in Grad)?`,180-a-b,'Die Winkelsumme im Dreieck ist 180°.')},
 ()=>{const a=R(2,12),b=R(2,12),c=R(2,12);return num(`${a} + ${b} · ${c} = ?`,a+b*c,'Punkt vor Strich.')}]};
const SUB={3:[['m','Mathe'],['d3','Deutsch'],['e3','Englisch'],['s3','Sachunterricht']],
6:[['m','Mathe'],['d6','Deutsch'],['e6','Englisch'],['s6','BNT'],['g6','Geschichte']]};
const N=10,KEY='lernstern-v1';
// Eltern-Passwort (nur als Hash auf dem Gerät gespeichert)
function sha256(msg){
 const b=unescape(encodeURIComponent(msg)),H=[],K=[],l=b.length*8,rr=(x,n)=>(x>>>n)|(x<<(32-n));
 for(let n=2,c=0;c<64;n++){let p=true;for(let d=2;d*d<=n;d++)if(n%d===0){p=false;break}
  if(p){if(c<8)H[c]=Math.floor((Math.sqrt(n)%1)*4294967296)>>>0;K[c]=Math.floor((Math.cbrt(n)%1)*4294967296)>>>0;c++}}
 const w=new Array((((l+64)>>9)<<4)+16).fill(0);
 for(let i=0;i<b.length;i++)w[i>>2]|=b.charCodeAt(i)<<(24-(i%4)*8);
 w[l>>5]|=0x80<<(24-l%32);w[(((l+64)>>9)<<4)+15]=l;
 for(let i=0;i<w.length;i+=16){
  const W=[];let[a,b2,c,d,e,f,g,h]=H;
  for(let t=0;t<64;t++){
   if(t<16)W[t]=w[i+t];
   else{const s0=rr(W[t-15],7)^rr(W[t-15],18)^(W[t-15]>>>3),s1=rr(W[t-2],17)^rr(W[t-2],19)^(W[t-2]>>>10);W[t]=((s1+W[t-7]|0)+(s0+W[t-16]|0))|0}
   const T1=(h+(rr(e,6)^rr(e,11)^rr(e,25))+((e&f)^(~e&g))+K[t]+W[t])|0,T2=((rr(a,2)^rr(a,13)^rr(a,22))+((a&b2)^(a&c)^(b2&c)))|0;
   h=g;g=f;f=e;e=(d+T1)|0;d=c;c=b2;b2=a;a=(T1+T2)|0}
  [a,b2,c,d,e,f,g,h].forEach((x,j)=>H[j]=(H[j]+x)|0)}
 return H.map(x=>(x>>>0).toString(16).padStart(8,'0')).join('');
}
const PWK='lernstern-pw';let pwFail=0,pwLock=0;
function pwGet(){try{return JSON.parse(localStorage.getItem(PWK))}catch(e){return null}}
function pwSet(p){const s=Math.random().toString(36).slice(2)+Date.now();try{localStorage.setItem(PWK,JSON.stringify({s,h:sha256(s+p)}))}catch(e){}}
function pwOk(p){const o=pwGet();return !!o&&sha256(o.s+p)===o.h}
function doReset(){if(S.act==='all')stars={};else delete stars[S.key];try{localStorage.setItem(KEY,JSON.stringify(stars))}catch(e){}}
// Töne (WebAudio, ohne Dateien)
let AC=null,snd=true;try{snd=localStorage.getItem('lernstern-snd')!=='0'}catch(e){}
function sound(ok){
 if(!snd)return;
 try{
  AC=AC||new (window.AudioContext||window.webkitAudioContext)();
  if(AC.state==='suspended')AC.resume();
  const notes=ok?[[660,0,.14,'sine'],[880,.12,.14,'sine'],[1175,.24,.3,'sine']]:[[196,0,.2,'sawtooth'],[147,.18,.35,'sawtooth']];
  for(const [f,t,d,type] of notes){
   const o=AC.createOscillator(),g=AC.createGain(),t0=AC.currentTime+t;
   o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0.0001,t0);
   g.gain.exponentialRampToValueAtTime(ok?.25:.12,t0+.02);g.gain.exponentialRampToValueAtTime(0.0001,t0+d);
   o.connect(g);g.connect(AC.destination);o.start(t0);o.stop(t0+d+.05);
  }
 }catch(e){}
}

let stars={};try{stars=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
let S={view:'home'};
const app=document.getElementById('app');
function h(tag,props={},...kids){const e=Object.assign(document.createElement(tag),props);e.append(...kids);return e}
const btn=(text,fn,cls='')=>h('button',{type:'button',textContent:text,onclick:fn,className:cls});
const go=s=>{if(s.view!=='home'&&!s.who)s.who=S.who;if(tm){clearInterval(tm);tm=null}S=s;render()};
const topics=(cl,id)=>Object.keys(id==='m'?MT[cl]:T[id]);
function start(cl,id,name,t){
 let qs;
 if(id==='m'){const g=mix(t?MT[cl][t].map(i=>M[cl][i]):M[cl]);qs=Array.from({length:N},(_,i)=>g[i%g.length]())}
 else{const pool=t?T[id][t]:Q[id].concat(...Object.values(T[id]));qs=mix(pool).slice(0,N).map(([q,a,x,y,why])=>({q,a,why,opts:mix([a,x,y])}))}
 go({view:'quiz',cl,id,name,t,qs,i:0,right:0,input:'',given:null});
}
function answer(v){
 if(S.given!==null||v==='')return;
 const q=S.qs[S.i];
 const ok=q.type==='num'?Number(v.replace(',','.'))===Number(q.a.replace(',','.')):v===q.a;
 S.given=v;S.ok=ok;sound(ok);
 if(ok){S.right++;const k=S.cl+S.id;stars[k]=(stars[k]||0)+1;try{localStorage.setItem(KEY,JSON.stringify(stars))}catch(e){}}
 render();
}
function next(){S.i++;S.input='';S.given=null;if(S.i>=S.qs.length)S.view='end';render()}
// ===== Spiele =====
let tm=null,tEl=null;
const GAMEV=['mem','blitz','sort','word'];
const sv=()=>{try{localStorage.setItem(KEY,JSON.stringify(stars))}catch(e){}};
const GAMES={
 3:[['mem','🃏 Englisch-Memory','en3'],['mem','🃏 Mal-Memory','mal3'],['blitz','⚡ Rechenblitz',''],['sort','🧺 Wortarten sortieren','wa3'],['sort','🧺 Tiere sortieren','tier'],['word','🔤 Buchstabensalat','']],
 6:[['mem','🃏 Verben-Memory','vb6'],['mem','🃏 Brüche-Memory','br6'],['blitz','⚡ Rechenblitz',''],['sort','🧺 Antike sortieren','ant6'],['sort','🧺 Tiere sortieren','tier6'],['word','🔤 Buchstabensalat','']]};
const MEM={
 en3:[['dog','Hund'],['cat','Katze'],['red','rot'],['book','Buch'],['apple','Apfel'],['school','Schule'],['mother','Mutter'],['seven','sieben'],['house','Haus'],['water','Wasser']],
 vb6:[['go','went'],['see','saw'],['take','took'],['eat','ate'],['write','wrote'],['buy','bought'],['bring','brought'],['think','thought'],['drive','drove'],['run','ran']],
 br6:[['1/2','50 %'],['1/4','25 %'],['3/4','75 %'],['1/5','20 %'],['1/10','10 %'],['2/5','40 %'],['3/10','30 %'],['1/20','5 %']]};
function memDeck(id){
 if(id==='mal3'){const used=new Set(),out=[];while(out.length<6){const a=R(2,10),b=R(2,10);if(used.has(a*b))continue;used.add(a*b);out.push([`${a} · ${b}`,String(a*b)])}return out}
 return mix(MEM[id]).slice(0,6);
}
const SORT={
 wa3:{Nomen:['Baum','Hund','Freude','Schule','Tisch','Sonne'],Verb:['laufen','malen','springen','lesen','singen','schlafen'],Adjektiv:['schnell','klein','laut','warm','bunt','leise']},
 tier:{Säugetier:['Fuchs','Igel','Reh','Katze'],Vogel:['Amsel','Meise','Storch','Ente'],Insekt:['Biene','Ameise','Schmetterling','Marienkäfer']},
 ant6:{Ägypten:['Pharao','Pyramide','Nil','Hieroglyphen'],Griechenland:['Zeus','Olympia','Athen','Polis'],Rom:['Kolosseum','Limes','Forum','Caesar']},
 tier6:{Säugetier:['Delfin','Fledermaus','Kuh','Wal'],Vogel:['Pinguin','Adler','Storch','Eule'],Fisch:['Hai','Forelle','Karpfen','Lachs']}};
const WORDS={
 3:[['SCHULE','Dort lernst du.'],['KATZE','Ein Haustier, das miaut.'],['SONNE','Sie scheint am Himmel.'],['FAHRRAD','Damit fährst du mit Pedalen.'],['GARTEN','Dort wachsen Blumen und Gemüse.'],['WINTER','Die kälteste Jahreszeit.'],['BLUME','Sie blüht und duftet.'],['APPLE','Englisch: Apfel'],['WATER','Englisch: Wasser'],['HOUSE','Englisch: Haus'],['FRIEND','Englisch: Freund']],
 6:[['ÄQUATOR','Linie, die die Erde in Nord und Süd teilt.'],['PYRAMIDE','Grabmal der Pharaonen.'],['KOLOSSEUM','Großes Theater in Rom.'],['DREIECK','Figur mit drei Ecken.'],['PROZENT','25 % ist ein Viertel.'],['ADJEKTIV','Wiewort.'],['LIBRARY','Englisch: Bücherei'],['TOMORROW','Englisch: morgen'],['BREAKFAST','Englisch: Frühstück'],['YESTERDAY','Englisch: gestern'],['FOTOSYNTHESE','Pflanzen stellen damit Zucker her.']]};
function newQ(cl){
 let q;for(let k=0;k<12;k++){q=M[cl][R(0,M[cl].length-1)]();if(q.q.length<=45)break}
 const dec=q.a.includes(','),ans=Number(q.a.replace(',','.')),fmt=v=>dec?String(Math.round(v*10)/10).replace('.',','):String(v);
 const opts=new Set([q.a]),steps=dec?[.1,.2,1]:[1,2,3,10];let guard=0;
 while(opts.size<3&&guard++<80){const v=ans+steps[R(0,steps.length-1)]*(R(0,1)?1:-1);if(v<0)continue;opts.add(fmt(v))}
 return {q:q.q,a:q.a,opts:mix([...opts])};
}
function wnew(w){let l;for(let k=0;k<12;k++){l=mix([...w[0]]);if(l.join('')!==w[0])break}return {tiles:l.map((ch,id)=>({ch,id})),used:[]}}
function gstart(kind,id,title){
 const base={view:kind,cl:S.cl,who:S.who,title,id,score:0};
 if(kind==='mem'){const cards=mix(memDeck(id).flatMap(([a,b],i)=>[{t:a,p:i},{t:b,p:i}]));go({...base,cards,open:[],done:[],moves:0,lock:false})}
 else if(kind==='blitz'){go({...base,end:Date.now()+60000,q:newQ(S.cl)});tm=setInterval(tick,250)}
 else if(kind==='sort'){const cats=Object.keys(SORT[id]),items=mix(cats.flatMap(c=>mix(SORT[id][c]).slice(0,4).map(w=>({w,c}))));go({...base,cats,items,i:0,given:null})}
 else{const ws=mix(WORDS[S.cl]).slice(0,5);go({...base,ws,i:0,...wnew(ws[0]),correct:0,res:null})}
}
function gfinish(text,n){
 const o=S;stars[o.cl+'games']=(stars[o.cl+'games']||0)+n;sv();
 go({view:'gend',cl:o.cl,who:o.who,kind:o.view,id:o.id,title:o.title,text,n});
}
function mclick(i){
 if(S.lock||S.open.includes(i)||S.done.includes(i))return;
 S.open.push(i);
 if(S.open.length===2){
  S.moves++;const [a,b]=S.open;
  if(S.cards[a].p===S.cards[b].p){
   sound(true);S.done.push(a,b);S.open=[];
   if(S.done.length===S.cards.length){const m=S.moves,st=S;render();setTimeout(()=>{if(S===st)gfinish(`Geschafft in ${m} Zügen`,m<=9?3:m<=14?2:1)},700);return}
  }else{sound(false);S.lock=true;const st=S;setTimeout(()=>{if(S===st){S.open=[];S.lock=false;render()}},800)}
 }
 render();
}
function bans(o){if(S.view!=='blitz')return;const ok=o===S.q.a;sound(ok);if(ok)S.score++;S.q=newQ(S.cl);render()}
function tick(){
 if(S.view!=='blitz')return;
 const left=Math.max(0,Math.ceil((S.end-Date.now())/1000));
 if(tEl)tEl.textContent='⏱ '+left+' s';
 if(left<=0){const sc=S.score;gfinish(`${sc} richtig in 60 Sekunden`,sc>=15?3:sc>=10?2:sc>=5?1:0)}
}
function sclick(c){
 if(S.given!==null)return;
 const ok=c===S.items[S.i].c;S.given=c;sound(ok);if(ok)S.score++;render();
 const st=S;setTimeout(()=>{if(S!==st)return;S.i++;S.given=null;
  if(S.i>=S.items.length){const n=S.score;gfinish(`${n} von ${S.items.length} richtig`,n>=11?3:n>=9?2:n>=6?1:0)}else render()},700);
}
function wtile(id){
 if(S.res!==null||S.used.includes(id))return;
 S.used.push(id);
 const word=S.ws[S.i][0];
 if(S.used.length===word.length){
  const built=S.used.map(u=>S.tiles.find(t=>t.id===u).ch).join(''),ok=built===word;
  sound(ok);if(ok)S.correct++;S.res=ok?'ok':'no';render();
  const st=S;setTimeout(()=>{if(S!==st)return;S.i++;
   if(S.i>=S.ws.length){const c=S.correct;gfinish(`${c} von ${S.ws.length} Wörtern richtig`,c>=5?3:c>=4?2:c>=3?1:0)}
   else{Object.assign(S,wnew(S.ws[S.i]),{res:null});render()}},ok?800:1600);
  return;
 }
 render();
}
function wback(){if(S.res!==null)return;S.used.pop();render()}
function render(){
 const list=h('div',{className:'list'});app.replaceChildren();
 if(S.view==='home'){
  const mk=(name,cl,src)=>{const b=h('button',{type:'button',onclick:()=>go({view:'class',cl,who:name})});b.append(h('img',{className:'av',src,alt:'Foto von '+name}),h('span',{textContent:name}));return b};
  const who=h('div',{className:'who'},mk('Johannes',6,'img/johannes.jpg'),mk('Alexander',3,'img/alexander.jpg'));
  list.append(btn(snd?'🔊 Ton an':'🔇 Ton aus',()=>{snd=!snd;try{localStorage.setItem('lernstern-snd',snd?'1':'0')}catch(e){}if(snd)sound(true);render()}));
  list.append(btn('🔒 Alle Sterne zurücksetzen',()=>go({view:'pw',act:'all',back:{view:'home'}})));
  app.append(h('h1',{textContent:'⭐ Hallo und willkommen bei Lernstern!'}),h('p',{textContent:'Wer ist gerade dabei zu lernen?'}),who,list);
 }else if(S.view==='class'){
  for(const [id,name] of [...SUB[S.cl],['games','🎮 Spiele']]){const b=btn('',()=>go(id==='games'?{view:'games',cl:S.cl}:{view:'topics',cl:S.cl,id,name}),'row');b.append(h('span',{textContent:name}),h('span',{className:'stars',textContent:'★ '+(stars[S.cl+id]||0)}));const r=btn('↺',()=>go({view:'pw',act:'one',key:S.cl+id,name,back:{view:'class',cl:S.cl,who:S.who}}));r.setAttribute('aria-label','Sterne zurücksetzen: '+name);r.style.minWidth='54px';list.append(h('div',{className:'subj'},b,r))}
  app.append(btn('← Wechseln',()=>go({view:'home'})),h('h1',{textContent:`Hallo ${S.who||''}!`}),h('p',{className:'mut',textContent:`Klasse ${S.cl} · Was möchtest du üben?`}),list);
 }else if(S.view==='topics'){
  const {cl,id,name}=S;
  list.append(btn('Alles gemischt',()=>start(cl,id,name),'pri'),...topics(cl,id).map(t=>btn(t,()=>start(cl,id,name,t))));
  app.append(btn('← Zurück',()=>go({view:'class',cl})),h('h1',{textContent:name}),list);
 }else if(S.view==='games'){
  for(const [kind,title,id] of GAMES[S.cl]){const b=btn('',()=>gstart(kind,id,title),'row');b.append(h('span',{textContent:title}),h('span',{className:'mut',textContent:'▶'}));list.append(b)}
  app.append(btn('← Zurück',()=>go({view:'class',cl:S.cl})),h('h1',{textContent:'🎮 Spiele'}),h('p',{className:'mut',textContent:'Gewinne Sterne mit jedem Spiel!'}),list);
 }else if(S.view==='mem'){
  const g=h('div',{className:'mgrid'});
  S.cards.forEach((c,i)=>{const done=S.done.includes(i),show=done||S.open.includes(i),b=btn(show?c.t:'❓',()=>mclick(i),done?'mcard ok':'mcard');b.setAttribute('aria-label',show?c.t:'verdeckte Karte');g.append(b)});
  app.append(btn('✕ Beenden',()=>go({view:'games',cl:S.cl})),h('h1',{textContent:S.title}),h('p',{className:'mut',textContent:`Finde die Paare · Züge: ${S.moves}`}),g);
 }else if(S.view==='blitz'){
  tEl=h('span',{className:'stars',textContent:'⏱ '+Math.max(0,Math.ceil((S.end-Date.now())/1000))+' s'});
  for(const o of S.q.opts)list.append(btn(o,()=>bans(o)));
  app.append(btn('✕ Beenden',()=>go({view:'games',cl:S.cl})),h('p',{className:'mut'},tEl,` · Richtig: ${S.score}`),h('div',{className:'q',textContent:S.q.q}),list);
 }else if(S.view==='sort'){
  const it=S.items[S.i];
  for(const c of S.cats){const b=btn(c,()=>sclick(c),S.given===null?'':(c===it.c?'ok':c===S.given?'no':''));b.disabled=S.given!==null;list.append(b)}
  const w=h('div',{className:'q',textContent:it.w});w.style.textAlign='center';w.style.fontSize='1.8rem';
  app.append(btn('✕ Beenden',()=>go({view:'games',cl:S.cl})),h('p',{className:'mut',textContent:`Wort ${S.i+1} von ${S.items.length} · ✓ ${S.score}`}),w,h('p',{textContent:'Wohin gehört es?'}),list);
 }else if(S.view==='word'){
  const w=S.ws[S.i],arr=S.used.map(u=>S.tiles.find(t=>t.id===u).ch);while(arr.length<w[0].length)arr.push('_');
  const t=h('div',{className:'tiles'});
  S.tiles.forEach(x=>{const b=btn(x.ch,()=>wtile(x.id),'tile');b.disabled=S.used.includes(x.id)||S.res!==null;t.append(b)});
  const d=h('div',{className:'disp'+(S.res?(S.res==='ok'?' ok':' no'):''),textContent:arr.join(' ')});d.style.fontSize='1.3rem';
  const del=btn('⌫ Zurück',wback);del.style.width='100%';del.style.marginTop='10px';
  app.append(btn('✕ Beenden',()=>go({view:'games',cl:S.cl})),h('p',{className:'mut',textContent:`Wort ${S.i+1} von ${S.ws.length}`}),h('div',{className:'q',textContent:'💡 '+w[1]}),d,t);
  if(S.res==='no')app.append(h('p',{textContent:'Richtig: '+w[0]}));
  app.append(del);
 }else if(S.view==='gend'){
  list.append(btn('Nochmal',()=>gstart(S.kind,S.id,S.title),'pri'),btn('Zur Spieleliste',()=>go({view:'games',cl:S.cl})));
  app.append(h('h1',{textContent:S.title}),h('p',{textContent:S.text}),h('p',{className:'stars',textContent:S.n?`+${S.n} ${'★'.repeat(S.n)}`:'Diesmal keine Sterne – versuch es nochmal!'}),list);
 }else if(S.view==='pw'){
  const has=!!pwGet(),what=S.act==='all'?'ALLE Sterne beider Profile':`die Sterne für „${S.name}“`;
  const i1=h('input',{type:'password',autocomplete:'off',placeholder:has?'Eltern-Passwort':'Neues Eltern-Passwort (mind. 4 Zeichen)'});
  const i2=h('input',{type:'password',autocomplete:'off',placeholder:'Passwort wiederholen'});
  const fail=m=>{S.err=m;render()};
  const submit=()=>{
   if(Date.now()<pwLock)return fail('Zu viele Versuche. Bitte eine Minute warten.');
   const p=i1.value;
   if(has){if(!pwOk(p)){if(++pwFail>=3){pwFail=0;pwLock=Date.now()+60000}return fail('Falsches Passwort.')}}
   else{if(p.length<4)return fail('Mindestens 4 Zeichen.');if(p!==i2.value)return fail('Die Passwörter sind nicht gleich.');pwSet(p)}
   pwFail=0;doReset();go(S.back);
  };
  i1.onkeydown=e=>{if(e.key==='Enter'){has?submit():i2.focus()}};i2.onkeydown=e=>{if(e.key==='Enter')submit()};
  app.append(btn('← Abbrechen',()=>go(S.back)),h('h1',{textContent:'🔒 Nur für Eltern'}),
   h('p',{textContent:has?`Passwort eingeben, um ${what} auf 0 zu setzen.`:`Lege einmalig ein Eltern-Passwort fest. Damit setzt du danach ${what} auf 0.`}),i1);
  if(!has)app.append(i2);
  if(S.err)app.append(h('div',{className:'fb no',role:'alert',textContent:S.err}));
  const ok=btn(has?'Zurücksetzen':'Passwort speichern und zurücksetzen',submit,'pri');ok.style.width='100%';ok.style.marginTop='8px';app.append(ok);
 }else if(S.view==='quiz'){
  const q=S.qs[S.i],done=S.given!==null;
  app.append(btn('✕ Beenden',()=>go({view:'class',cl:S.cl})),h('p',{className:'mut',textContent:`${S.name} · Frage ${S.i+1} von ${S.qs.length} · ★ ${S.right}`}),h('div',{className:'q',textContent:q.q}));
  if(q.type==='num'){
   app.append(h('div',{className:'disp'+(done?(S.ok?' ok':' no'):''),textContent:S.input}));
   if(!done){const pad=h('div',{className:'pad'});
    for(const k of ['1','2','3','4','5','6','7','8','9',',','0','⌫'])pad.append(btn(k,()=>press(k)));
    const okb=btn('Prüfen',()=>answer(S.input),'pri');okb.style.gridColumn='1/-1';pad.append(okb);app.append(pad)}
  }else{
   for(const o of q.opts){const b=btn(o,()=>answer(o),done?(o===q.a?'ok':o===S.given?'no':''):'');b.disabled=done;list.append(b)}
   app.append(list);
  }
  if(done){const f=h('div',{className:'fb '+(S.ok?'ok':'no')},h('p',{textContent:S.ok?'Richtig! 🎉':`Noch nicht. Richtig ist: ${q.a}`}),h('p',{textContent:q.why}));
   const n=btn('Weiter →',next,'pri');n.style.width='100%';f.setAttribute('role','status');app.append(f,n)}
 }else{
  list.append(btn('Noch eine Runde',()=>start(S.cl,S.id,S.name,S.t),'pri'),btn('Anderes Fach',()=>go({view:'class',cl:S.cl})));
  app.append(h('h1',{textContent:`${S.right} von ${S.qs.length} richtig`}),h('p',{textContent:S.right>=8?'Super gemacht! 🏆':S.right>=5?'Gut! Übung macht den Meister. 💪':'Dranbleiben – beim nächsten Mal klappt mehr. 🌱'}),list);
 }
}
function press(k){
 if(S.view!=='quiz'||S.given!==null)return;
 if(k==='⌫')S.input=S.input.slice(0,-1);
 else if(S.input.length<7&&!(k===','&&(S.input===''||S.input.includes(','))))S.input+=k;
 render();
}
addEventListener('keydown',e=>{
 if(S.view!=='quiz'||S.qs[S.i].type!=='num')return;
 if(/^[0-9,]$/.test(e.key))press(e.key);else if(e.key==='Backspace')press('⌫');
 else if(e.key==='Enter'&&S.given===null){e.preventDefault();answer(S.input)}
});
window.claude?.hot?.snapshot(()=>S);
const boot=d=>{if(d&&d.view)S=GAMEV.includes(d.view)?{view:'games',cl:d.cl,who:d.who}:d;render()};
function boot2(){window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data)}
// Zurück-Taste in der Android-App
window.back=()=>{if(S.view==='home')return false;if(S.view==='pw'){go(S.back);return true}if(GAMEV.includes(S.view)||S.view==='gend'){go({view:'games',cl:S.cl});return true}if(S.view==='games'){go({view:'class',cl:S.cl});return true}go(S.view==='class'?{view:'home'}:S.view==='topics'?{view:'class',cl:S.cl}:{view:'topics',cl:S.cl,id:S.id,name:S.name});return true};
