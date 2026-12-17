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
const go=s=>{if(s.view!=='home'&&!s.who)s.who=S.who;S=s;render()};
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
function render(){
 const list=h('div',{className:'list'});app.replaceChildren();
 if(S.view==='home'){
  list.append(btn('🦉 Johannes',()=>go({view:'class',cl:6,who:'Johannes'}),'pri'),btn('🦊 Alexander',()=>go({view:'class',cl:3,who:'Alexander'}),'pri'));
  list.append(btn(snd?'🔊 Ton an':'🔇 Ton aus',()=>{snd=!snd;try{localStorage.setItem('lernstern-snd',snd?'1':'0')}catch(e){}if(snd)sound(true);render()}));
  list.append(btn('🔒 Alle Sterne zurücksetzen',()=>go({view:'pw',act:'all',back:{view:'home'}})));
  app.append(h('h1',{textContent:'⭐ Hallo und willkommen bei Lernstern!'}),h('p',{textContent:'Wer ist gerade dabei zu lernen?'}),list);
 }else if(S.view==='class'){
  for(const [id,name] of SUB[S.cl]){const b=btn('',()=>go({view:'topics',cl:S.cl,id,name}),'row');b.append(h('span',{textContent:name}),h('span',{className:'stars',textContent:'★ '+(stars[S.cl+id]||0)}));const r=btn('↺',()=>go({view:'pw',act:'one',key:S.cl+id,name,back:{view:'class',cl:S.cl,who:S.who}}));r.setAttribute('aria-label','Sterne zurücksetzen: '+name);r.style.minWidth='54px';list.append(h('div',{className:'subj'},b,r))}
  app.append(btn('← Wechseln',()=>go({view:'home'})),h('h1',{textContent:`Hallo ${S.who||''}!`}),h('p',{className:'mut',textContent:`Klasse ${S.cl} · Was möchtest du üben?`}),list);
 }else if(S.view==='topics'){
  const {cl,id,name}=S;
  list.append(btn('Alles gemischt',()=>start(cl,id,name),'pri'),...topics(cl,id).map(t=>btn(t,()=>start(cl,id,name,t))));
  app.append(btn('← Zurück',()=>go({view:'class',cl})),h('h1',{textContent:name}),list);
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
const boot=d=>{if(d&&d.view)S=d;render()};
function boot2(){window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data)}
// Zurück-Taste in der Android-App
window.back=()=>{if(S.view==='home')return false;if(S.view==='pw'){go(S.back);return true}go(S.view==='class'?{view:'home'}:S.view==='topics'?{view:'class',cl:S.cl}:{view:'topics',cl:S.cl,id:S.id,name:S.name});return true};
