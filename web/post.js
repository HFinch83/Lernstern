// Postkarten zwischen den Städten: Bilder, Grüße und Sticker (eigene Entwürfe).
// Hier liegt nur das Aussehen. Verschickt wird allein ein kurzer Code wie "meer.toll.st-hz", nie ein Text und nie ein Name.
// Wann eine Karte wohin reist und wer sie gelesen hat, regelt bauwelt.js („Post zwischen verbundenen Städten“).
(function(){
const R=(x,y,w,h,c,r)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"${r?` rx="${r}"`:''}/>`;
const C=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const E=(x,y,a,b,c)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}"/>`;
const T=(d,c)=>`<path d="${d}" fill="${c}"/>`;
const L=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const cloud=(x,y,s)=>E(x,y,24*s,10*s,'#fff')+C(x-9*s,y-6*s,9*s,'#fff')+C(x+6*s,y-9*s,12*s,'#fff');
const sun=(x,y,r)=>many(8,i=>{const w=i*Math.PI/4,c=Math.cos(w),s=Math.sin(w);return L(`M${(x+c*(r+5)).toFixed(1)} ${(y+s*(r+5)).toFixed(1)}L${(x+c*(r+12)).toFixed(1)} ${(y+s*(r+12)).toFixed(1)}`,'#ffb300',4)})+C(x,y,r,'#ffca28');
const tree=(x,y,s)=>R(x-3*s,y-16*s,6*s,16*s,'#7a5230')+C(x,y-26*s,14*s,'#388e3c')+C(x-8*s,y-19*s,9*s,'#43a047')+C(x+8*s,y-19*s,9*s,'#43a047');
const house=(x,y,w,hh,c,roof)=>R(x,y-hh,w,hh,c)+T(`M${x-5} ${y-hh}L${x+w/2} ${y-hh-w*.45}L${x+w+5} ${y-hh}Z`,roof)+R(x+w/2-5,y-18,10,18,'#6d4423')+R(x+5,y-hh+7,10,10,'#fff3b0')+R(x+w-15,y-hh+7,10,10,'#fff3b0');
const tower=(x,y,w,hh,c)=>R(x,y-hh,w,hh,c)+many(Math.floor((hh-8)/14),j=>many(Math.floor((w-6)/12),i=>R(x+6+i*12,y-hh+8+j*14,7,8,'#e3f4ff')));
const star=(x,y,r,c)=>T(many(10,i=>{const q=i%2?r*.42:r,w=i*Math.PI/5-Math.PI/2;return (i?'L':'M')+(x+q*Math.cos(w)).toFixed(1)+' '+(y+q*Math.sin(w)).toFixed(1)})+'Z',c);
const flower=(x,y,c)=>L(`M${x} ${y}V${y-28}`,'#2e7d32',4)+many(6,i=>C((x+8*Math.cos(i*Math.PI/3)).toFixed(1),(y-34+8*Math.sin(i*Math.PI/3)).toFixed(1),6,c))+C(x,y-34,5.5,'#fdd835');

// ---------- Bilder: Kürzel -> [Name, Zeichnung 300 × 170] ----------
const PICS={
 stadt:['Stadt',()=>R(0,0,300,170,'#9fd8f7')+sun(252,34,17)+cloud(70,36,1)+cloud(168,26,.7)+tower(20,140,40,88,'#7e93a8')+tower(66,140,44,62,'#e8a15c')+tower(196,140,40,100,'#5c7fb8')+tower(242,140,40,70,'#c0705a')+house(126,140,54,38,'#f3e3c0','#c0392b')+R(0,140,300,30,'#5a6066')+many(6,i=>R(14+i*52,153,24,4,'#fff'))+tree(116,140,.8)+tree(188,140,.8)],
 meer:['Meer',()=>R(0,0,300,100,'#a8e0fb')+sun(48,38,17)+cloud(210,30,1)+R(0,92,300,78,'#2f8ee5')+many(9,i=>L(`M${8+i*34} ${106+i%3*9}q7 -6 14 0t14 0`,'#bfe3ff',2.5))+T('M132 104H214L202 122H146Z','#c62828')+R(171,42,4,62,'#6d4423')+T('M168 48V98H136Z','#fff')+T('M178 54V98H208Z','#ffe0b2')+T('M0 170V142Q80 126 150 150T300 148V170Z','#f0d9a0')+star(48,152,9,'#fb8c00')+E(236,158,16,5,'#d9bd7c')],
 berge:['Berge',()=>R(0,0,300,170,'#bfe6ff')+sun(50,34,15)+T('M-10 140L80 40L170 140Z','#8596a5')+T('M80 40L56 67L70 63L82 73L94 62L104 67Z','#fff')+T('M100 140L200 24L310 140Z','#6d8092')+T('M200 24L170 59L186 54L200 66L214 53L231 58Z','#fff')+T('M0 170V128Q75 108 150 130T300 124V170Z','#6cc04a')+many(5,i=>T(`M${24+i*18} 150l10 -28l10 28Z`,'#2e7d32'))+house(212,152,36,22,'#b9824a','#8d3b2b')],
 zug:['Zug',()=>R(0,0,300,170,'#a8e0fb')+cloud(60,32,.9)+cloud(228,42,.8)+T('M0 120Q80 78 160 112T300 98V170H0Z','#7cc95e')+R(0,138,300,32,'#a39a8c')+many(15,i=>R(4+i*20,146,10,9,'#6b4a2e'))+R(0,142,300,4,'#d7dde2')+many(3,i=>R(18+i*78,96,72,40,'#00897b',7)+R(18+i*78,120,72,6,'#fff8e1')+many(3,j=>R(26+i*78+j*21,103,15,12,'#e3f4ff',2))+C(34+i*78,138,7,'#37474f')+C(74+i*78,138,7,'#37474f'))+T('M246 96H258Q284 104 286 136H246Z','#00897b')+T('M252 102H258Q272 107 276 117H252Z','#e3f4ff')+C(264,138,7,'#37474f')],
 flug:['Flugzeug',()=>R(0,0,300,170,'#7ec8f5')+cloud(56,44,1.2)+cloud(240,126,1.4)+cloud(120,146,1)+cloud(226,34,.8)+`<g transform="rotate(-12 150 86)">`+T('M58 80L42 50H60L80 76Z','#fb8c00')+T('M60 76H206Q240 78 246 92Q236 104 206 104H86Q64 102 58 80Z','#fafafa')+T('M130 92H170L138 132H120Z','#cfd8dc')+T('M140 76H166L150 52H138Z','#cfd8dc')+many(6,i=>C(100+i*17,86,4,'#4f7fb0'))+T('M214 80Q232 82 238 90H214Z','#4f7fb0')+'</g>'],
 wiese:['Blumen',()=>R(0,0,300,170,'#c9ecff')+sun(250,34,16)+cloud(80,34,1)+T('M0 170V112Q80 92 160 110T300 104V170Z','#7cc95e')+flower(40,152,'#ec407a')+flower(82,162,'#ff7043')+flower(124,150,'#ab47bc')+flower(168,162,'#ef5350')+flower(212,150,'#42a5f5')+flower(256,160,'#ec407a')+E(146,72,3,8,'#4e342e')+E(136,66,9,11,'#ffb300')+E(156,66,9,11,'#ffb300')],
 regen:['Regenbogen',()=>R(0,0,300,170,'#b8e3fa')+['#e53935','#fb8c00','#fdd835','#43a047','#1e88e5','#8e24aa'].map((c,i)=>L(`M${40+i*9} 140A${110-i*9} ${106-i*9} 0 0 1 ${260-i*9} 140`,c,9)).join('')+T('M0 170V138Q75 120 150 138T300 134V170Z','#6cc04a')+cloud(48,134,1.3)+cloud(254,134,1.3)+tree(150,152,1)],
 nacht:['Sternennacht',()=>R(0,0,300,170,'#1b2452')+C(238,42,22,'#fff3c4')+C(228,36,19,'#1b2452')+[[30,28,7],[78,56,5],[116,22,6],[160,48,5],[196,20,4],[270,86,5],[48,88,4]].map(a=>star(...a,'#ffe082')).join('')+T('M0 170V128Q75 108 150 130T300 122V170Z','#26436b')+house(66,142,44,28,'#8d7b9c','#4a3560')+house(176,140,38,26,'#6f86a8','#33415e')+tree(140,146,.8)],
 weltall:['Weltall',()=>R(0,0,300,170,'#141a3c')+many(22,i=>C((i*73)%300,(i*47)%170,1+i%2,'#fff'))+C(58,122,30,'#ef8354')+C(48,112,6,'#d66a3c')+C(70,130,8,'#d66a3c')+C(238,46,20,'#8ecae6')+L('M206 56Q238 70 270 36','#ffd166',5)+'<g transform="rotate(28 150 84)">'+T('M136 124L150 154L164 124Z','#ff9800')+T('M143 124L150 140L157 124Z','#ffeb3b')+T('M128 96L112 126H130Z','#e53935')+T('M172 96L188 126H170Z','#e53935')+T('M150 28Q178 62 172 124H128Q122 62 150 28Z','#fafafa')+T('M150 28Q163 44 168 62H132Q137 44 150 28Z','#e53935')+C(150,82,11,'#1e4fa3')+C(150,82,7.5,'#9fd3f5')+'</g>'],
 torte:['Torte',()=>R(0,0,300,170,'#ffe3ee')+many(16,i=>R((i*67)%292,(i*31)%74,7,7,['#42a5f5','#ffca28','#66bb6a','#ef5350'][i%4],2))+E(150,152,98,11,'#d5dbe2')+R(74,104,152,46,'#c98850',6)+R(74,120,152,7,'#fff3e0')+R(98,68,104,40,'#f48fb1',6)+T('M98 74Q98 66 106 66H194Q202 66 202 74V82Q195 92 188 82Q181 92 174 82Q167 92 160 82Q153 92 146 82Q139 92 132 82Q125 92 118 82Q111 92 98 82Z','#fff')+many(3,i=>R(121+i*26,42,6,24,['#42a5f5','#66bb6a','#ffca28'][i])+E(124+i*26,35,4,7,'#ff9800'))],
 schnee:['Winter',()=>R(0,0,300,170,'#a9cbe8')+many(24,i=>C((i*61)%300,(i*37)%128,2+i%2,'#fff'))+T('M0 170V130Q75 112 150 130T300 124V170Z','#fff')+many(3,i=>T(`M${28+i*36} 146l14 -48l14 48Z`,'#2e7d32')+T(`M${35+i*36} 122l7 -24l7 24Z`,'#fff'))+C(212,132,22,'#fafafa')+C(212,98,15,'#fafafa')+R(196,82,32,4,'#263238')+R(202,64,20,20,'#263238')+C(207,96,2,'#263238')+C(217,96,2,'#263238')+T('M212 100L230 104L212 105Z','#fb8c00')+L('M200 113Q212 119 224 113','#e53935',6)],
 tier:['Katze',()=>R(0,0,300,170,'#ffe9b8')+many(10,i=>C(20+(i*83)%270,14+(i*43)%140,8,'#ffdc8f'))+T('M100 68L98 22L132 48Z','#f39c4a')+T('M200 68L202 22L168 48Z','#f39c4a')+T('M106 54L105 34L122 48Z','#ffc7b0')+T('M194 54L195 34L178 48Z','#ffc7b0')+E(150,92,62,54,'#f39c4a')+many(3,i=>L(`M${136+i*14} 42V58`,'#c96f22',6))+E(128,84,8,11,'#263238')+E(172,84,8,11,'#263238')+C(131,80,3,'#fff')+C(175,80,3,'#fff')+T('M143 101H157L150 109Z','#e57373')+L('M150 109Q142 121 132 114M150 109Q158 121 168 114','#6d4423',3)+L('M112 102L82 96M112 109L82 112M188 102L218 96M188 109L218 112','#6d4423',2.5)]
};
// ---------- Grüße und Sticker: Kürzel -> Text bzw. Zeichen ----------
const TXT={gruss:'Viele Grüße aus meiner Stadt!',super:'Deine Stadt ist super!',besuch:'Komm mich mal besuchen!',danke:'Danke für deine Hilfe!',toll:'Du bist toll!',lieb:'Ich hab dich lieb!',schaff:'Du schaffst das!',glueck:'Viel Glück heute!',
 spiel:'Spielen wir zusammen?',witz:'Das wird lustig!',sorry:'Entschuldigung!',morgen:'Guten Morgen!',nacht:'Gute Nacht!',geb:'Alles Gute zum Geburtstag!',ferien:'Schöne Ferien!',fest:'Frohes Fest!'};
const STI={st:'⭐',hz:'❤️',pa:'🎉',la:'😂',co:'😎',kl:'🍀',ka:'🐱',hu:'🐶',ei:'🦄',ra:'🚀',ba:'⚽',es:'🍦',zu:'🚂',po:'🏆',bl:'🌸',di:'🦖'};
const MAXS=3;
const code=(p,t,s)=>[p,t,(s||[]).join('-')].join('.');
// Unbekannte Kürzel (zum Beispiel aus einer neueren App) werden durch das erste Bild und den ersten Gruß ersetzt
const has=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
function read(k){const [p,t,s]=String(k||'').split('.');return {p:has(PICS,p)?p:'stadt',t:has(TXT,t)?t:'gruss',s:(s||'').split('-').filter(x=>has(STI,x)).slice(0,MAXS)}}
const ok=k=>typeof k==='string'&&/^[a-z]{1,8}\.[a-z]{1,8}\.[a-z-]{0,12}$/.test(k);
const pic=p=>`<svg viewBox="0 0 300 170" aria-hidden="true">${PICS[p][1]()}</svg>`;
// Ganze Karte als Bild: Motiv, Sticker und Gruß
const SPOT=[[262,150,-10],[36,148,12],[36,40,-12]];
function svg(k){
 const c=read(k);
 return `<svg viewBox="0 0 320 236" role="img" aria-label="Postkarte ${PICS[c.p][0]}: ${TXT[c.t]}"><rect x="1" y="1" width="318" height="234" rx="12" fill="#fffdf6" stroke="#d8cfba" stroke-width="2"/><svg x="10" y="10" width="300" height="170" viewBox="0 0 300 170">${PICS[c.p][1]()}</svg>`+
  c.s.map((s,i)=>{const [x,y,r]=SPOT[i];return `<g transform="translate(${x+10} ${y+10}) rotate(${r})"><circle r="24" fill="#fff" fill-opacity=".92"/><text y="11" font-size="30" text-anchor="middle">${STI[s]}</text></g>`}).join('')+
  `<text x="160" y="215" font-size="20" font-weight="700" text-anchor="middle" fill="#14295c" font-family="system-ui,sans-serif">${TXT[c.t]}</text></svg>`;
}
// Briefumschlag, geschlossen
const envelope=()=>`<svg viewBox="0 0 120 80" aria-hidden="true"><rect x="2" y="2" width="116" height="76" rx="8" fill="#fffdf6" stroke="#00796b" stroke-width="3"/><path d="M4 74L48 38M116 74L72 38" stroke="#b9d9d4" stroke-width="3"/><path d="M4 6L60 48L116 6" fill="#e0f2ef" stroke="#00796b" stroke-width="3" stroke-linejoin="round"/><circle cx="60" cy="46" r="10" fill="#ff7043"/></svg>`;
window.Post={PICS,TXT,STI,MAXS,code,read,ok,pic,svg,envelope};
})();
