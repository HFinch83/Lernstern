// Animationen: sanfte Seitenübergänge, fliegende Sterne, wackelnde Lernmaus, Sternenregen am Ende
// und hüpfende Bausteinfiguren. Eltern können sie ausschalten (lernstern-anim);
// bei "Bewegung reduzieren" im System bleiben sie ebenfalls aus.
(function(){
const AK='lernstern-anim';
let on=true;try{on=localStorage.getItem(AK)!=='0'}catch(e){}
const rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const live=()=>on&&!rm;
const st=document.createElement('style');
st.textContent=`
.a-in{animation:aIn .42s cubic-bezier(.2,.9,.3,1.15) var(--d,0s) both}
@keyframes aIn{from{opacity:0;transform:translateY(18px) scale(.97)}to{opacity:1;transform:none}}
.a-badge{animation:aBadge .6s cubic-bezier(.3,1.6,.5,1) both}
@keyframes aBadge{from{opacity:0;transform:scale(.3) rotate(-90deg)}to{opacity:1;transform:none}}
.a-bump{animation:aBump .45s ease-out}
@keyframes aBump{40%{transform:scale(1.22) rotate(6deg)}70%{transform:scale(.95)}}
button{transition:transform .12s}button:not(:disabled):active{transform:scale(.95)}
.a-pop{animation:aPop .45s cubic-bezier(.3,1.7,.5,1)}
@keyframes aPop{0%{transform:scale(1)}40%{transform:scale(1.08)}100%{transform:scale(1)}}
.a-shake{animation:aShake .45s ease-in-out}
@keyframes aShake{20%,60%{transform:translateX(-8px)}40%,80%{transform:translateX(8px)}}
.a-up{animation:aIn .4s ease-out both}
.a-float{animation:aFloat 3.2s ease-in-out var(--d,0s) infinite}
@keyframes aFloat{50%{transform:translateY(-6px)}}
.a-tw{display:inline-block;animation:aTw 2.4s ease-in-out infinite}
@keyframes aTw{0%,100%{transform:rotate(-12deg) scale(1)}50%{transform:rotate(14deg) scale(1.2)}}
.a-sky{position:fixed;inset:0;pointer-events:none;z-index:-1;overflow:hidden}
.a-sky i{position:absolute;font-style:normal;opacity:0;animation:aSky var(--t) ease-in-out var(--d) infinite}
@keyframes aSky{0%,100%{opacity:0;transform:scale(.4)}50%{opacity:.55;transform:scale(1) rotate(30deg)}}
.a-fly{position:fixed;z-index:50;pointer-events:none;font-size:30px;line-height:1;margin:-15px 0 0 -15px}
.a-sp{position:fixed;z-index:49;pointer-events:none;color:var(--star);font-size:18px;line-height:1;margin:-9px 0 0 -9px}
.a-rain{position:fixed;inset:0;pointer-events:none;z-index:40;overflow:hidden}
.a-rain i{position:absolute;top:-40px;font-style:normal;animation:aFall var(--t) cubic-bezier(.3,.1,.6,1) var(--d) forwards}
@keyframes aFall{to{transform:translate(var(--x),110vh) rotate(var(--r))}}
.a-row{display:flex;justify-content:center;gap:4px;font-size:1.7rem;margin:6px 0 4px}
.a-row span{animation:aStar .45s cubic-bezier(.3,1.8,.5,1) var(--d) both}.a-row .off{filter:grayscale(1);opacity:.35}
@keyframes aStar{from{opacity:0;transform:scale(0) rotate(-120deg)}to{opacity:1;transform:none}}
.mbar i{animation:aGrow .9s cubic-bezier(.2,.8,.3,1) .25s both}
@keyframes aGrow{from{width:0}}
.mouse svg,.fx .mini{transform-origin:50% 90%;animation:aWig 2.6s ease-in-out infinite}
.fx .mini{animation-duration:1.8s}
@keyframes aWig{0%,100%{transform:rotate(0)}10%{transform:rotate(-8deg) translateY(-3px)}20%{transform:rotate(7deg)}30%{transform:rotate(0)}}
.mouse svg>circle:nth-of-type(-n+4),.fx .mini>circle:nth-of-type(-n+4){transform-box:fill-box;transform-origin:center;animation:aBlink 3.4s infinite}
@keyframes aBlink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}
.flib button svg,.fstrip svg,.bwpal .fi svg{animation:aHop 2.8s ease-in-out var(--d,0s) infinite;transform-origin:50% 100%}
@keyframes aHop{0%,70%,100%{transform:none}78%{transform:translateY(-7%) scale(.97,1.03)}86%{transform:translateY(0) scale(1.04,.96)}92%{transform:rotate(-4deg)}}
.fbox .a-pop svg{animation:aPop .45s cubic-bezier(.3,1.7,.5,1)}
.fnew{animation:aIn .5s .4s both,aGlow 1.6s 1s ease-in-out 3}
@keyframes aGlow{50%{box-shadow:0 0 0 4px var(--star),0 0 22px rgba(255,193,77,.7)}}
.noanim .a-in,.noanim .a-badge,.noanim .a-float,.noanim .a-tw,.noanim .a-row span,.noanim .mbar i,.noanim .mouse svg,.noanim .mouse svg *,.noanim .fx .mini,.noanim .fx .mini *,.noanim .flib svg,.noanim .fstrip svg,.noanim .bwpal svg,.noanim .fnew,.noanim .a-up{animation:none!important}
.noanim .a-sky{display:none}
@media (prefers-reduced-motion:reduce){.a-in,.a-badge,.a-float,.a-tw,.a-row span,.mbar i,.mouse svg,.mouse svg *,.fx .mini,.fx .mini *,.flib svg,.fstrip svg,.bwpal svg,.fnew,.a-up{animation:none!important}.a-sky{display:none}button:active{transform:none}}`;
document.head.append(st);
const setBody=()=>document.body&&document.body.classList.toggle('noanim',!on);
setBody();
window.animOn=live;

// Himmel mit leise funkelnden Sternen auf der Startseite
let sky=null;
function skyShow(v){
 if(v&&!sky){sky=document.createElement('div');sky.className='a-sky';
  for(let i=0;i<14;i++){const s=document.createElement('i');s.textContent=i%3?'✦':'⭐';
   s.style.cssText=`left:${(i*37+11)%96}%;top:${(i*53+7)%92}%;font-size:${12+(i*7)%16}px;color:var(--star);--t:${3+(i%5)*.7}s;--d:${(i*.45)%3}s`;sky.append(s)}
  document.body.prepend(sky)}
 if(sky)sky.style.display=v?'':'none';
}
// Bewegt ein Element und entfernt es danach immer, auch wenn der Browser die Bewegung nicht kann.
// Alte Web-Ansichten (z. B. Chrome 71) brauchen in jedem Schritt dieselben Angaben, sonst brechen sie mit einem Fehler ab.
function fly(e,steps,opt,done){
 let end=false;const fin=()=>{if(end)return;end=true;e.remove();if(done)done()};
 try{e.animate(steps,opt).onfinish=fin}catch(x){fin();return}
 setTimeout(fin,opt.duration+400);
}
// Ein Stern fliegt von der Antwort zum Avatar oben rechts
function flyStar(from){
 const to=document.querySelector('.badge');if(!from||!to||!from.animate)return;
 const a=from.getBoundingClientRect(),b=to.getBoundingClientRect();
 const x0=a.left+a.width/2,y0=a.top+a.height/2,x1=b.left+b.width/2,y1=b.top+b.height/2;
 for(let i=0;i<8;i++){const p=document.createElement('i');p.className='a-sp';p.textContent='✦';p.style.left=x0+'px';p.style.top=y0+'px';document.body.append(p);
  const an=i/8*Math.PI*2,r=46+(i%3)*10;
  fly(p,[{transform:'translate(0,0) scale(.4)',opacity:1},{transform:`translate(${Math.cos(an)*r}px,${Math.sin(an)*r}px) scale(1.1)`,opacity:0}],{duration:650,easing:'ease-out'})}
 const s=document.createElement('i');s.className='a-fly';s.textContent='⭐';s.style.left=x0+'px';s.style.top=y0+'px';document.body.append(s);
 const dx=x1-x0,dy=y1-y0;
 fly(s,[{transform:'translate(0,0) scale(.6) rotate(0)',opacity:1},{transform:`translate(${dx*.35}px,${dy*.35-90}px) scale(1.5) rotate(200deg)`,opacity:1,offset:.45},{transform:`translate(${dx}px,${dy}px) scale(.5) rotate(400deg)`,opacity:.9}],{duration:900,easing:'ease-in-out'},()=>{
  const t=document.querySelector('.badge');if(t){t.classList.remove('a-badge','a-bump');void t.offsetWidth;t.classList.add('a-bump')}
  const c=document.querySelector('.a-cnt');if(c){c.classList.remove('a-bump');void c.offsetWidth;c.classList.add('a-bump')}});
}
// Sternen- und Konfettiregen
function rain(n,set){
 const w=document.createElement('div');w.className='a-rain';
 for(let i=0;i<n;i++){const e=document.createElement('i');e.textContent=set[i%set.length];
  e.style.cssText=`left:${Math.random()*100}%;font-size:${16+Math.random()*18}px;--t:${1.8+Math.random()*1.6}s;--d:${Math.random()*1.2}s;--x:${Math.round(Math.random()*120-60)}px;--r:${Math.round(Math.random()*720-360)}deg`;w.append(e)}
 document.body.append(w);setTimeout(()=>w.remove(),4500);
}
function countUp(el,to,pre,post){
 if(!el)return;let i=0;el.textContent=pre+0+post;
 const t=setInterval(()=>{i++;el.textContent=pre+Math.min(i,to)+post;if(i>=to)clearInterval(t)},Math.max(60,600/Math.max(1,to)));
}
const GRIDS='.list,.who,.bgrid,.flib,.mgrid,.tiles,.bwlib,.subj';
function stagger(app){
 let i=0;
 for(const c of app.children){
  if(c.classList.contains('badge')){c.classList.add('a-badge');continue}
  c.style.setProperty('--d',Math.min(i,9)*55+'ms');c.classList.add('a-in');
  if(c.matches(GRIDS))[...c.children].slice(0,14).forEach((k,j)=>{k.style.setProperty('--d',(Math.min(i,9)*55+80+j*45)+'ms');k.classList.add('a-in')});
  i++;
 }
}
let lastKey='',lastGiven=null,lastFig='';
const orig=window.render;
window.render=function(){
 orig();
 const app=document.getElementById('app');
 const key=S.view+'|'+(S.view==='quiz'?S.i:'')+'|'+(S.who||S.cl||'')+'|'+(S.bid||S.ed&&S.ed.fid||'');
 const fresh=key!==lastKey;lastKey=key;
 skyShow(S.view==='home'&&live());
 // Figurenbibliothek: Figuren hüpfen nacheinander
 app.querySelectorAll('.flib button svg,.fstrip svg,.bwpal .fi svg').forEach((s,i)=>s.style.setProperty('--d',(i*.37%2.8).toFixed(2)+'s'));
 if(S.view==='home'){
  app.querySelectorAll('.who .av').forEach((a,i)=>{a.classList.add('a-float');a.style.setProperty('--d',i*1.1+'s')});
  const t=app.querySelector('h1');if(t&&t.textContent.startsWith('⭐')){t.textContent=t.textContent.slice(1);t.prepend(Object.assign(document.createElement('span'),{className:'a-tw',textContent:'⭐'}))}
 }
 if(S.view==='quiz'){const p=app.querySelector('p.mut');if(p)p.classList.add('a-cnt')}
 if(!live()){lastGiven=S.given;return}
 if(fresh&&S.view!=='explain')stagger(app);
 // Quiz: Antwort ausgewertet
 if(S.view==='quiz'&&!fresh&&lastGiven===null&&S.given!==null){
  const q=S.qs[S.i];let b=null;
  if(q.type==='num')b=app.querySelector('.disp');
  else b=[...app.querySelectorAll('.list button')].find(x=>x.textContent===S.given);
  if(b)b.classList.add(S.ok?'a-pop':'a-shake');
  if(S.ok&&!S.old){const c=[...app.querySelectorAll('.list button')].find(x=>x.textContent===q.a);flyStar(c||b)}
  const f=app.querySelector('.fb');if(f)f.classList.add('a-up');
  const n=f&&f.nextElementSibling;if(n){n.style.setProperty('--d','.25s');n.classList.add('a-in')}
 }
 // Ergebnis: Sterne erscheinen nacheinander, bei vielen richtigen regnet es Sterne
 if(S.view==='end'&&fresh&&S.qs){
  const h1=app.querySelector('h1'),tot=S.qs.length;
  if(h1){countUp(h1,S.right,'',` von ${tot} richtig`);
   const row=document.createElement('div');row.className='a-row';row.setAttribute('aria-hidden','true');
   for(let i=0;i<tot;i++){const s=document.createElement('span');s.textContent='⭐';if(i>=S.neu)s.className='off';s.style.setProperty('--d',(.15+i*.09)+'s');row.append(s)}
   h1.after(row)}
  if(S.right>=8)setTimeout(()=>rain(S.right===tot?46:30,['⭐','✨','🎉','⭐','🌟']),500);
 }
 // Figur bauen: geänderte Figur hüpft kurz
 if(S.view==='figur'){const bx=app.querySelector('.fbox .big'),h=bx?bx.innerHTML:'';if(bx&&!fresh&&h!==lastFig)bx.classList.add('a-pop');lastFig=h}else lastFig='';
 lastGiven=S.given===undefined?null:S.given;
};
// Schalter in der Elterneinstellung
window.animParent=function(){
 const b=btn(on?'✨ Animationen: an':'✨ Animationen: aus',()=>{on=!on;try{localStorage.setItem(AK,on?'1':'0')}catch(e){}setBody();render()},'row');
 return [h('h2',{textContent:'✨ Animationen',style:'font-size:1.2rem;margin:22px 0 0'}),
  h('p',{className:'mut',textContent:'Sanfte Übergänge, fliegende Sterne, Sternenregen und hüpfende Figuren.'+(rm?' Auf diesem Gerät ist „Bewegung reduzieren“ eingeschaltet, daher bleiben sie aus.':'')}),
  h('div',{className:'list',style:'margin-top:4px'},b)];
};
})();
