// Lektionen: kurzer Unterricht vor den Fragen. Eine Lektion hat vier Schritte:
// 1 Film (animierte Bilder mit Vorlese-Stimme), 2 Mach mit (selbst ausprobieren), 3 Merke, 4 Probe (zwei Fragen).
// Wer eine Lektion zum ersten Mal beendet, bekommt Münzen (bwLek).
// Lektionen ohne Thema (Börse) bringen eigene Probefragen (fragen) und ein eigenes Ziel (ende: [Knopf, Aufruf]) mit.
// Beim ersten Mal ist die Lektion Pflicht, danach startet sie über den Knopf 🎬. Die Inhalte stehen in lektionen3*.js und lektionen6*.js.
(function(){
const LEK={},STEPS=['Film','Mach mit','Merke','Probe'],TONK='lernstern-lektion-ton';
let ton=true;try{ton=localStorage.getItem(TONK)!=='0'}catch(e){}
const keyOf=(cl,id,t)=>cl+'|'+id+'|'+t;
// Fertige Lektionen stehen im Buch der gelösten Aufgaben (bwLek in bauwelt.js), gelten also auf allen Geräten des Kindes
const lekQ=key=>({q:'Lektion '+key,a:'fertig'});
const get=(cl,id,t)=>LEK[keyOf(cl,id,t)];
window.lekAdd=(cl,id,t,o)=>{LEK[keyOf(cl,id,t)]=o};
window.lekL=get;   // für Tests
window.lekDa=(cl,id,t)=>!!get(cl,id,t);
window.lekFertig=(n,cl,id,t)=>!!window.bwOld&&bwOld(n)(lekQ(keyOf(cl,id,t)));
window.lekKeys=()=>Object.keys(LEK).map(k=>bwKey(lekQ(k)));
window.lekStart=(cl,id,name,t)=>go({view:'lektion',cl,id,name,t,i:0,k:0,frei:lekFertig(wer(),cl,id,t)});

const box=(cls,...k)=>h('div',{className:cls},...k);
const schritt=i=>{S.i=i;S.k=0;render()};
// Rückmeldung unter der Übung
const melde=(el,cls,...ps)=>{el.className='fb '+cls;el.replaceChildren(...ps.filter(Boolean).map(p=>h('p',{textContent:p})))};

// ---------- 1 Film ----------
function film(L,app){
 const st=S,k=S.k,[roh,bild]=L.f[k],text=roh.replace(/\[\[|\]\]/g,''),n=L.f.length,lang=S.cl===3?90:70;
 const pic=box('ex');pic.innerHTML=bild;
 const anim=Math.max(0,...(bild.match(/--d:[\d.]+/g)||[]).map(x=>+x.slice(4)))+1.4,lesen=1.5+text.length*lang/1000;
 let zeit=0,pause=false,sprich=ton&&!!window.sayText,ende=false;
 const bar=h('i'),play=btn('⏸',()=>{
  if(ende){S.k=0;render();return}
  if(pause){render();return}   // weiter: die Szene beginnt noch einmal
  pause=true;pic.classList.add('steht');if(window.sayStop)sayStop();play.textContent='▶';play.setAttribute('aria-label','Film fortsetzen');
 },'lkplay');
 play.setAttribute('aria-label','Film anhalten');
 const stimme=btn(ton?'🔊 Stimme an':'🔇 Stimme aus',()=>{ton=!ton;try{localStorage.setItem(TONK,ton?'1':'0')}catch(e){}render()});
 const weiter=btn('Weiter ▶',()=>schritt(1),'pri');weiter.disabled=!S.frei;
 app.append(pic,h('p',{className:'cap',textContent:text}),box('lkbar',play,box('',bar)),box('lktwo',window.sayText?stimme:h('span'),weiter));
 if(tm)clearInterval(tm);
 const iv=tm=setInterval(()=>{
  if(S!==st||S.i!==0||S.k!==k||!pic.isConnected){clearInterval(iv);return}
  if(pause||document.hidden)return;
  if(!zeit&&sprich)sayText(roh,err=>{sprich=false;if(err)ton=false});
  zeit+=.2;
  // Mit Stimme endet die Szene, wenn der Satz gesprochen ist. Meldet sich die Stimme nicht, geht es trotzdem weiter
  const dauer=Math.max(anim,lesen),fertig=zeit>=anim&&(ton&&window.sayText?!sprich&&zeit>=Math.min(lesen,anim+1)||zeit>4+text.length*.14+roh.split('[[').length*.8:zeit>=dauer);
  bar.style.width=(k+Math.min(1,fertig?1:zeit/dauer*.95))/n*100+'%';
  if(!fertig)return;
  clearInterval(iv);
  if(k<n-1){S.k++;render();return}
  ende=true;S.frei=true;weiter.disabled=false;play.textContent='↻';play.setAttribute('aria-label','Film noch einmal');
 },200);
}

// ---------- 2 Mach mit ----------
// Jede Übung baut ihre Bedienung in el und gibt eine Prüfung zurück: true = richtig, Text = eigener Hinweis, false = Tipp aus der Lektion.
// Übungen ohne Prüfknopf rufen o.fertig() selbst auf.
const svgP=(s,e)=>{const r=s.getBoundingClientRect(),v=s.viewBox.baseVal;return [(e.clientX-r.left)/r.width*v.width,(e.clientY-r.top)/r.height*v.height]};
// el lässt sich ziehen; beim Loslassen bekommt drop die Stelle, an der der Finger ist. Kurzes Antippen ruft tap auf
function ziehen(el,drop,tap){
 let s=null;el.style.touchAction='none';
 el.onpointerdown=e=>{if(el.disabled)return;s=[e.clientX,e.clientY];el.setPointerCapture(e.pointerId);el.classList.add('zieh')};
 el.onpointermove=e=>{if(s)el.style.transform=`translate(${e.clientX-s[0]}px,${e.clientY-s[1]}px)`};
 el.onpointerup=e=>{if(!s)return;const weg=Math.hypot(e.clientX-s[0],e.clientY-s[1]);s=null;el.classList.remove('zieh');el.style.transform='';if(weg<8)tap();else drop(e.clientX,e.clientY)};
 el.onpointercancel=()=>{s=null;el.classList.remove('zieh');el.style.transform=''};
 el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tap()}};
}
const trifft=(els,x,y)=>els.findIndex(e=>{const r=e.getBoundingClientRect();return x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom});
const UEB={
 // n Dinge gerecht auf k Teller verteilen
 teller(o,el){
  const wo=Array(o.n).fill(-1);
  const male=()=>{
   const pl=Array.from({length:o.k},(_,i)=>box('lkpl')),rest=box('lkrest');
   wo.forEach((w,i)=>{const b=btn('🍪',()=>{},'lkkek');b.setAttribute('aria-label',w<0?'Keks auf einen Teller legen':'Keks zurücklegen');
    const leer=()=>{const c=pl.map((_,j)=>wo.filter(x=>x===j).length);return c.indexOf(Math.min(...c))};
    ziehen(b,(x,y)=>{wo[i]=trifft(pl,x,y);male()},()=>{wo[i]=w<0?leer():-1;male()});
    (w<0?rest:pl[w]).append(b)});
   el.replaceChildren(box('lkpls',...pl),rest);
  };
  male();
  return ()=>{const c=Array.from({length:o.k},(_,j)=>wo.filter(x=>x===j).length),r=wo.filter(x=>x<0).length;
   return Math.max(...c)!==Math.min(...c)?'Auf jedem Teller müssen gleich viele Kekse liegen.':r>=o.k?`Es sind noch ${r} Kekse übrig. Das reicht noch für jeden Teller.`:true};
 },
 // Punkt auf dem Zahlenstrahl an die richtige Stelle ziehen
 strahl(o,el){
  let v=o.start;const n=(o.max-o.min)/(o.step||1),X=x=>20+(x-o.min)/(o.max-o.min)*320,f=x=>String(x).replace('-','−').replace('.',',');
  let b=`<line x1="12" y1="80" x2="348" y2="80" stroke="currentColor" stroke-width="3"/>`;
  for(let i=0;i<=n;i++){const x=o.min+i*(o.step||1);b+=`<line x1="${X(x)}" y1="73" x2="${X(x)}" y2="87" stroke="currentColor" stroke-width="2"/><text x="${X(x)}" y="108" font-size="${n>10?14:16}" font-weight="700" text-anchor="middle" fill="currentColor">${i%(o.lab||1)?'':f(x)}</text>`}
  if(o.lab)b+='<text class="wt" y="30" font-size="22" font-weight="700" text-anchor="middle" fill="#f39c12"/>';
  b+=`<circle cx="${X(o.start)}" cy="80" r="6" fill="none" stroke="#3b8fd9" stroke-width="3"/><path class="bg" fill="none" stroke="#f39c12" stroke-width="3.5"/><circle class="pt" r="14" fill="#f39c12" stroke="var(--card)" stroke-width="3"/>`;
  el.innerHTML=`<svg viewBox="0 0 360 130" tabindex="0" role="slider" aria-label="Punkt auf dem Zahlenstrahl" style="touch-action:none">${b}</svg>`;
  const s=el.firstChild,step=o.step||1;
  const male=()=>{const p=s.querySelector('.pt');p.setAttribute('cx',X(v));p.setAttribute('cy',80);s.setAttribute('aria-valuenow',v);const w=s.querySelector('.wt');if(w){w.setAttribute('x',X(v));w.textContent=f(v)}
   let d='',a=Math.min(o.start,v),z=Math.max(o.start,v);for(let x=a;x<z;x+=step)d+=`M${X(x)} 66 Q${(X(x)+X(x+step))/2} 40 ${X(x+step)} 66`;s.querySelector('.bg').setAttribute('d',d)};
  const setze=e=>{const x=svgP(s,e)[0];v=Math.max(o.min,Math.min(o.max,o.min+Math.round((x-20)/320*n)*step));male()};
  let an=false;s.onpointerdown=e=>{an=true;s.setPointerCapture(e.pointerId);setze(e)};s.onpointermove=e=>{if(an)setze(e)};s.onpointerup=s.onpointercancel=()=>{an=false};
  s.onkeydown=e=>{const d={ArrowRight:step,ArrowLeft:-step}[e.key];if(d){e.preventDefault();v=Math.max(o.min,Math.min(o.max,v+d));male()}};
  male();return ()=>v===o.goal;
 },
 // Kästchen antippen und färben
 felder(o,el){
  const an=new Set(),g=box('lkfeld'),z=h('p',{className:'lkwert'});g.style.gridTemplateColumns=`repeat(${o.cols},1fr)`;g.style.maxWidth=o.cols*58+'px';
  const male=()=>{z.textContent=o.label(an.size)};
  for(let i=0;i<o.cols*o.rows;i++){const b=btn('',()=>{an.has(i)?an.delete(i):an.add(i);b.classList.toggle('an',an.has(i));b.setAttribute('aria-pressed',an.has(i));male()});b.setAttribute('aria-label','Kästchen '+(i+1));g.append(b)}
  male();el.append(g,z);
  return ()=>an.size===o.goal||(an.size<o.goal?'Es fehlen noch Kästchen. ':'Das sind zu viele Kästchen. ')+o.tipp;
 },
 // Karten nacheinander in die richtige Kiste legen (ziehen oder Kiste antippen)
 sortier(o,el){
  const items=mix(o.items);let i=0;const kisten=o.boxes.map(n=>btn(n,()=>{},'lkkiste')),inh=o.boxes.map(()=>h('small')),platz=box('lkplatz');
  let karte;
  const lege=j=>{if(i>=items.length||j<0)return;
   if(items[i][1]!==j){sound(false);kisten[j].classList.add('no');setTimeout(()=>kisten[j].classList.remove('no'),500);o.sag(o.tipp);return}
   sound(true);inh[j].textContent+=(inh[j].textContent?', ':'')+items[i][0];i++;o.sag('');neu()};
  const neu=()=>{if(i>=items.length){platz.replaceChildren();kisten.forEach(k=>k.disabled=true);o.fertig();return}
   karte=btn(items[i][0],()=>{},'lkkarte');ziehen(karte,(x,y)=>lege(trifft(kisten,x,y)),()=>{});platz.replaceChildren(karte,h('small',{className:'mut',textContent:`noch ${items.length-i}`}))};
  kisten.forEach((k,j)=>{k.append(h('br'),inh[j]);k.onclick=()=>lege(j)});
  el.append(platz,box('lkkisten',...kisten));neu();return null;
 },
 // Teile in der richtigen Reihenfolge antippen (falsch = Teile, die nicht dazugehören)
 folge(o,el){
  let i=0;const weg=box(o.quer?'lkweg quer':'lkweg'),teile=box('lkteile');
  for(const t of mix([...o.teile,...(o.falsch||[])])){const b=btn(t,()=>{
   if(t!==o.teile[i]){sound(false);b.classList.add('no');setTimeout(()=>b.classList.remove('no'),500);o.sag(o.tipp);return}
   i++;b.disabled=true;b.style.visibility='hidden';o.sag('');weg.append(h('span',{textContent:t}));if(i===o.teile.length){teile.remove();o.fertig()}else sound(true)});teile.append(b)}
  el.append(weg,teile);return null;
 },
 // Regler verändert das Bild
 regler(o,el){
  let v=o.start;const pic=box('ex'),z=h('p',{className:'lkwert'}),r=h('input',{type:'range',min:o.min,max:o.max,step:o.step||1,value:v,className:'lkreg'});
  r.setAttribute('aria-label',o.a);
  const male=()=>{pic.innerHTML=o.draw(v);z.textContent=o.label(v)};r.oninput=()=>{v=+r.value;male()};
  male();el.append(pic,z,r);return ()=>v===o.goal;
 },
 // Werte sammeln, bis die Summe stimmt
 sammel(o,el){
  let l=[];const start=o.start||0,z=h('p',{className:'lkwert'}),da=box('lkda'),kn=box('lkteile');
  const sum=()=>l.reduce((a,b)=>a+b,start),f=o.fmt||(x=>x);
  const male=()=>{z.textContent=o.label?o.label(sum()):f(sum());da.replaceChildren(...l.map((x,i)=>{const b=btn('+ '+f(x),()=>{l.splice(i,1);male()});b.setAttribute('aria-label',f(x)+' wieder wegnehmen');return b}))};
  for(const w of o.werte)kn.append(btn('+ '+f(w),()=>{if(l.length<20){l.push(w);l.sort((a,b)=>b-a);male()}},'lkmuenz'));
  male();el.append(z,da,h('p',{className:'mut lkk',textContent:'Tippe unten zum Dazulegen, oben zum Wegnehmen.'}),kn);
  return ()=>sum()===o.goal||(sum()<o.goal?'Es ist noch zu wenig. ':'Das ist zu viel. ')+o.tipp;
 },
 // Was gehört zusammen? Links und rechts je eine Karte antippen. en = linke Karten sind Englisch und werden vorgelesen
 paare(o,el){
  let a=null,b=null,n=0;const li=box('lkspalte'),re=box('lkspalte');
  const pruef=()=>{if(!a||!b)return;const [x,y]=[a,b];a=b=null;x.classList.remove('wahl');y.classList.remove('wahl');
   if(o.paare.find(p=>p[0]===x.textContent)[1]===y.textContent){x.disabled=y.disabled=true;x.classList.add('ok');y.classList.add('ok');li.insertBefore(x,li.children[n]);re.insertBefore(y,re.children[n]);n++;o.sag('');if(n===o.paare.length)o.fertig();else sound(true)}
   else{sound(false);for(const e of [x,y]){e.classList.add('no');setTimeout(()=>e.classList.remove('no'),500)}o.sag(o.tipp)}};
  for(const t of mix(o.paare.map(p=>p[0]))){const e=btn(t,()=>{if(a)a.classList.remove('wahl');a=e;e.classList.add('wahl');if(o.en&&ton&&window.sayText)sayText('[['+t+']]');pruef()});li.append(e)}
  for(const t of mix(o.paare.map(p=>p[1]))){const e=btn(t,()=>{if(b)b.classList.remove('wahl');b=e;e.classList.add('wahl');pruef()});re.append(e)}
  el.append(box('lkpaare',li,re));return null;
 },
 // Die richtigen Wörter im Satz antippen
 markier(o,el){
  const an=new Set(),z=box('lkteile');
  o.satz.forEach((t,i)=>{const e=btn(t,()=>{an.has(i)?an.delete(i):an.add(i);e.classList.toggle('wahl',an.has(i));e.setAttribute('aria-pressed',an.has(i))});z.append(e)});
  el.append(z);return ()=>an.size===o.goal.length&&o.goal.every(i=>an.has(i));
 },
 // Richtige Linien antippen
 linien(o,el){
  const an=new Set();el.innerHTML=`<svg viewBox="0 0 360 200">${o.bild}${o.linien.map((l,i)=>`<g data-i="${i}" tabindex="0" role="button" aria-label="Linie ${i+1}"><line x1="${l[0]}" y1="${l[1]}" x2="${l[2]}" y2="${l[3]}" stroke="transparent" stroke-width="26"/><line class="l" x1="${l[0]}" y1="${l[1]}" x2="${l[2]}" y2="${l[3]}" stroke-dasharray="7 6"/></g>`).join('')}</svg>`;
  el.querySelectorAll('g[data-i]').forEach(g=>{const i=+g.dataset.i,um=()=>{an.has(i)?an.delete(i):an.add(i);g.classList.toggle('an',an.has(i))};g.onclick=um;g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();um()}}});
  return ()=>an.size===o.goal.length&&o.goal.every(i=>an.has(i));
 },
 // Punkt im Koordinatensystem setzen
 punkt(o,el){
  let p=null;const s=30,ox=50,oy=190;let b='';
  for(let i=0;i<=8;i++)b+=`<line x1="${ox+i*s}" y1="${oy}" x2="${ox+i*s}" y2="${oy-5*s}" stroke="var(--line)" stroke-width="2"/><text x="${ox+i*s}" y="${oy+18}" font-size="14" text-anchor="middle" fill="currentColor">${i}</text>`;
  for(let j=0;j<=5;j++)b+=`<line x1="${ox}" y1="${oy-j*s}" x2="${ox+8*s}" y2="${oy-j*s}" stroke="var(--line)" stroke-width="2"/>`+(j?`<text x="${ox-12}" y="${oy-j*s+5}" font-size="14" text-anchor="middle" fill="currentColor">${j}</text>`:'');
  b+=`<path d="M${ox} ${oy-5*s-12}V${oy}H${ox+8*s+14}" fill="none" stroke="currentColor" stroke-width="3"/><text x="${ox+8*s+24}" y="${oy+5}" font-size="16" font-weight="700" fill="currentColor">x</text><text x="${ox-4}" y="${oy-5*s-18}" font-size="16" font-weight="700" fill="currentColor">y</text><path class="w" fill="none" stroke="#3b8fd9" stroke-width="4"/><circle class="pt" r="0" fill="#f39c12" stroke="var(--card)" stroke-width="3"/>`;
  el.innerHTML=`<svg viewBox="0 0 360 215">${b}</svg>`;const v=el.firstChild;
  v.onclick=e=>{const q=svgP(v,e),x=Math.max(0,Math.min(8,Math.round((q[0]-ox)/s))),y=Math.max(0,Math.min(5,Math.round((oy-q[1])/s)));p=[x,y];
   const c=v.querySelector('.pt');c.setAttribute('cx',ox+x*s);c.setAttribute('cy',oy-y*s);c.setAttribute('r',9);v.querySelector('.w').setAttribute('d',`M${ox} ${oy}H${ox+x*s}V${oy-y*s}`)};
  return ()=>!p?'Tippe zuerst auf eine Stelle im Gitter.':p[0]===o.goal[1]&&p[1]===o.goal[0]&&p[0]!==p[1]?'Fast! Du hast x und y vertauscht. Zuerst nach rechts, dann nach oben.':p[0]===o.goal[0]&&p[1]===o.goal[1];
 }};
function machmit(L,app){
 const o=Object.assign({},L.mm),el=box('lkueb'),fb=box(''),unten=box('lktwo');
 const weiter=()=>{const b=btn('Weiter ▶',()=>schritt(2),'pri');b.style.gridColumn='1/-1';return b};
 o.sag=t=>{if(t)melde(fb,'tip','💡 '+t);else{fb.className='';fb.replaceChildren()}};
 o.fertig=()=>{sound(true);melde(fb,'ok','Richtig! 🎉',o.gut);unten.replaceChildren(weiter())};
 fb.setAttribute('role','status');
 app.append(h('p',{className:'cap',textContent:o.a}),el);
 const pruef=UEB[o.w](o,el),tipp=btn('💡 Tipp',()=>o.sag(o.tipp));
 if(pruef)unten.append(tipp,btn('Prüfen',()=>{const r=pruef();if(r===true){el.classList.add('zu');o.fertig()}else{sound(false);o.sag(r||o.tipp)}},'pri'));
 else{tipp.style.gridColumn='1/-1';unten.append(tipp)}
 app.append(fb,unten);
 if(S.frei&&lekFertig(wer(),S.cl,S.id,S.t))app.append(btn('Überspringen',()=>schritt(2),'lkskip'));
}

// ---------- 3 Merke ----------
function merke(L,app){
 const f=box('mf');f.innerHTML=L.m[0];
 app.append(box('merk',h('div',{className:'mt',textContent:'⭐ Merke'}),f,h('p',{textContent:L.m[1]})),box('lktwo',btn('🎬 Film nochmal',()=>schritt(0)),btn('Weiter ▶',()=>schritt(3),'pri')));
}

// ---------- 4 Probe ----------
// Die Probefragen kommen aus demselben Thema wie die Runde danach (Mathe: Aufgabentyp, sonst Nummer der Frage). Einzeln zählen sie nicht, Münzen gibt es für die ganze Lektion
const frage=([q,a,x,y,why])=>({q,a,why,opts:mix([a,x,y])});
function probe(L,app){
 const ps=L.p,[typ,tipp]=ps[S.k];
 if(S.pk!==S.k){S.pk=S.k;S.pq=S.id==='m'?M[S.cl][MT[S.cl][S.t][typ]]():frage((L.fragen||T[S.id][S.t])[typ]);S.pin='';S.pv=0;S.pres=null}
 const q=S.pq,zu=S.pres!==null&&(S.pres.ok||S.pv>1);
 const pruefe=v=>{if(v===''||S.pres)return;const ok=q.type==='num'?Number(v.replace(',','.'))===Number(q.a.replace(',','.')):v===q.a;sound(ok);S.pv++;S.pres={ok,v};render()};
 app.append(h('p',{className:'mut',textContent:`Probefrage ${S.k+1} von ${ps.length}`}),h('div',{className:'q'},q.q,...(q.fig?[figEl(q.fig)]:[])));
 if(q.type==='num'){
  const d=h('div',{className:'disp'+(S.pres?S.pres.ok?' ok':' no':''),textContent:S.pin});app.append(d);
  if(!S.pres){const pad=box('pad');
   for(const k of ['1','2','3','4','5','6','7','8','9',',','0','⌫'])pad.append(btn(k,()=>{if(k==='⌫')S.pin=S.pin.slice(0,-1);else if(S.pin.length<7&&!(k===','&&(S.pin===''||S.pin.includes(','))))S.pin+=k;d.textContent=S.pin}));
   const ok=btn('Prüfen',()=>pruefe(S.pin),'pri');ok.style.gridColumn='1/-1';pad.append(ok);app.append(pad)}
 }else app.append(box('list',...q.opts.map(x=>{const b=btn(x,()=>pruefe(x),S.pres?zu&&x===q.a?'ok':x===S.pres.v?'no':'':'');b.disabled=!!S.pres;return b})));
 if(!S.pres)return;
 const fb=box('');fb.setAttribute('role','status');app.append(fb);
 if(!zu){melde(fb,'no','Fast! Schau noch einmal hin:',tipp);
  app.append(box('lktwo',btn('🎬 Film zeigen',()=>{S.pk=null;schritt(0)}),btn('Nochmal',()=>{S.pres=null;S.pin='';render()},'pri')));return}
 melde(fb,S.pres.ok?'ok':'no',S.pres.ok?'Richtig! 🎉':'Richtig ist: '+q.a,q.why);
 const letzte=S.k===ps.length-1;
 if(letzte){if(S.lohn===undefined)S.lohn=bwLek(wer(),lekQ(keyOf(S.cl,S.id,S.t)));
  app.append(h('p',{className:'lkfin',textContent:'🎓 Lektion geschafft!'+(S.lohn?` Du bekommst ${muenzen(S.lohn)} 🪙`:'')}))}
 const w=letzte&&L.ende?btn(L.ende[0],L.ende[1],'pri'):letzte?btn(`✏️ Jetzt die ${S.id==='m'||L.fragen?N:Math.min(N,T[S.id][S.t].length)} Fragen 🪙`,()=>start(S.cl,S.id,S.name,S.t),'pri'):btn('Weiter ▶',()=>{S.k++;render()},'pri');w.style.width='100%';app.append(w);
}

window.lekRender=function(app){
 const L=get(S.cl,S.id,S.t);
 const st=box('lkst',...STEPS.map((n,i)=>h('span',{className:i===S.i?'jetzt':i<S.i?'da':'',textContent:n})));
 app.append(btn('← Zurück',()=>L.ende?L.ende[1]():go({view:'topics',cl:S.cl,id:S.id,name:S.name})),h('h1',{textContent:S.t}),st);
 [film,machmit,merke,probe][S.i](L,app);
};
document.head.append(h('style',{textContent:`
.ex{background:var(--card);border-radius:18px;padding:10px;margin:12px 0}
.ex svg,.lkueb>svg{width:100%;max-height:46vh;height:auto;display:block;margin:0 auto;color:var(--ink);font-family:system-ui,sans-serif}
.ex .f{opacity:0;animation:exIn .6s var(--d,0s) forwards}.ex .out{animation:exOut .5s var(--d,0s) forwards}
.ex .fill{fill-opacity:0;animation:exFill .5s var(--d,0s) forwards}
.ex .draw{stroke-dasharray:900;stroke-dashoffset:900;animation:exDraw 1.2s var(--d,0s) forwards}
.ex .pop{transform-box:fill-box;transform-origin:center;opacity:0;animation:exPop .5s var(--d,0s) forwards}
.ex.steht *{animation-play-state:paused!important}
@keyframes exIn{to{opacity:1}}@keyframes exOut{to{opacity:0}}@keyframes exFill{to{fill-opacity:1}}
@keyframes exDraw{to{stroke-dashoffset:0}}@keyframes exPop{0%{opacity:0;transform:scale(.3)}70%{opacity:1;transform:scale(1.15)}100%{opacity:1;transform:scale(1)}}
.cap{font-size:1.15rem;margin:12px 0}.ex+.cap{min-height:4.4em}
.lkst{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:10px 0 14px;font-size:.85rem;color:var(--mut);text-align:center}
.lkst span{border-top:7px solid var(--line);border-radius:4px;padding-top:4px}.lkst .da{border-color:var(--ok)}.lkst .jetzt{border-color:var(--acc);color:var(--ink);font-weight:700}
.lkbar{display:flex;align-items:center;gap:12px}.lkbar div{flex:1;height:10px;border-radius:5px;background:var(--line);overflow:hidden}.lkbar i{display:block;height:100%;width:0;background:var(--acc);transition:width .2s linear}
.lkplay{min-width:54px;padding:8px}.lktwo{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}.lktwo button:disabled{opacity:.45}
.fb.tip{background:#fff6df;border-color:#f0c25a;color:#1c2340}
.merk{background:var(--card);border:4px solid var(--ok);border-radius:20px;padding:24px 16px;text-align:center}.mt{color:var(--ok);font-weight:700}.mf{font-size:1.6rem;font-weight:800;margin:14px 0;line-height:1.35}
.lkueb{background:var(--card);border-radius:18px;padding:12px;margin:12px 0}.lkueb .ex{margin:0;padding:0}.lkueb.zu{pointer-events:none}
.lkwert{text-align:center;font-size:1.4rem;font-weight:700;margin:10px 0}.lkk{font-size:.85rem;text-align:center}
.lkpls{display:flex;gap:10px;justify-content:center}.lkpl{flex:1;max-width:170px;min-height:120px;border:3px solid var(--mut);border-radius:50%/45%;display:flex;flex-wrap:wrap;align-content:center;justify-content:center;padding:10px}
.lkrest{min-height:64px;display:flex;flex-wrap:wrap;justify-content:center;margin-top:14px}.lkkek{border:0;background:none;padding:4px;min-height:44px;min-width:44px;font-size:1.8rem;line-height:1}.lkpl .lkkek{min-width:38px;min-height:38px;font-size:1.5rem;padding:2px}
.zieh{position:relative;z-index:9;cursor:grabbing}
.lkfeld{display:grid;gap:3px;margin:0 auto}.lkfeld button{min-height:0;padding:0;border-radius:6px;height:48px}.lkfeld .an{background:#f39c12;border-color:#c97a05}
.lkplatz{display:flex;flex-direction:column;align-items:center;gap:6px;min-height:92px}.lkkarte{font-size:1.25rem;font-weight:700;border-color:var(--acc);box-shadow:0 4px 12px rgba(0,0,0,.15)}
.lkkisten{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:8px}.lkkiste{min-height:84px;border-style:dashed;font-weight:700}.lkkiste small{font-weight:400;color:var(--mut)}.lkkiste:disabled{opacity:1}
.lkweg{display:grid;gap:6px;min-height:58px}.lkweg span{background:var(--okbg);border:2px solid var(--ok);border-radius:12px;padding:10px;text-align:center;font-weight:700}.lkweg.quer{display:flex;justify-content:center}
.lkteile,.lkda{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:10px}.lkteile button{font-weight:700}.lkda{min-height:44px}.lkda button{padding:4px 10px;min-height:44px;background:var(--okbg);border-color:var(--ok)}.lkmuenz{border-color:var(--acc)}
.wahl{border-color:var(--acc)!important;box-shadow:0 0 0 2px var(--acc)}.lkpaare{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.lkspalte{display:grid;gap:8px;align-content:start}.lkspalte button{padding:8px;overflow-wrap:break-word;-webkit-hyphens:auto;hyphens:auto}
.lkreg{padding:0;height:54px;border:0;background:none;accent-color:var(--acc)}
.lkueb g[data-i]{cursor:pointer;outline-offset:2px}.lkueb g .l{stroke:var(--mut);stroke-width:3}.lkueb g.an .l{stroke:#e0533d;stroke-width:5;stroke-dasharray:none}
.lkskip{width:100%;margin-top:8px;border:0;background:none;color:var(--mut)}
.lkfin{text-align:center;font-weight:700;font-size:1.2rem}.lkneu{display:block;font-size:.85rem;color:var(--mut)}
@media (prefers-reduced-motion:reduce){.ex *{animation-duration:.01s!important;animation-delay:0s!important}}`}));
})();
