// Probelauf auf einem echten Windows (GitHub-Runner): node windows/test.mjs <Lernstern.exe> <Bilder-Ordner>
// Steuert die laufende App über das DevTools-Protokoll. Schreibt nichts in die Cloud.
import {execSync,spawn} from 'node:child_process';
import {existsSync,readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
const [exe,out]=process.argv.slice(2).map(p=>resolve(p)),warte=ms=>new Promise(r=>setTimeout(r,ms));
const env={...process.env,LERNSTERN_TEST_PORT:'9333'};
const starten=()=>{const p=spawn(exe,{env});p.ende=new Promise(r=>p.on('exit',c=>r(c)));return p};
async function verbinden(){
 let grund='';
 for(let i=0;i<20;i++){
  try{const b=await chromium.connectOverCDP('http://127.0.0.1:9333');const s=b.contexts()[0].pages().find(x=>x.url().startsWith('https://lernstern.example/'));if(s)return [b,s];grund='Seiten: '+b.contexts()[0].pages().map(x=>x.url());await b.close()}catch(e){grund=e.message}
  await warte(1000);
 }
 await bildschirm();
 console.log('BILD '+readFileSync(out+'/klein.jpg').toString('base64'));
 console.log(execSync('tasklist').toString().split('\n').filter(z=>/lernstern|webview/i.test(z)).join('\n'));
 throw new Error('App ist nicht gestartet (Exitcode '+app.exitCode+'): '+grund);
}
// Foto vom ganzen Bildschirm: zeigt auch Fenster und Fehlermeldungen
const bildschirm=()=>new Promise(r=>spawn('powershell',['-NoProfile','-Command',`Add-Type -A System.Windows.Forms,System.Drawing;$b=[Windows.Forms.Screen]::PrimaryScreen.Bounds;$i=New-Object Drawing.Bitmap $b.Width,$b.Height;[Drawing.Graphics]::FromImage($i).CopyFromScreen(0,0,0,0,$i.Size);$i.Save('${out}\\4-bildschirm.png');(New-Object Drawing.Bitmap $i,900,([int](900*$b.Height/$b.Width))).Save('${out}\\klein.jpg',[Drawing.Imaging.ImageFormat]::Jpeg)`],{stdio:'inherit'}).on('exit',r));
const bild=(s,n)=>s.screenshot({path:`${out}/${n}.png`});
const klick=async(s,t)=>{await s.locator('button',{hasText:t}).first().click();await warte(500)};
const sicht=s=>s.evaluate(()=>S.view);

let app=starten(),[b,s]=await verbinden();
const fehler=[];s.on('pageerror',e=>fehler.push(e.message));
await s.waitForSelector('.av');await warte(1500);await bild(s,'1-start');
console.log('Browser:',await s.evaluate(()=>navigator.userAgent));

await s.locator('button:has(.av)').first().click();await warte(500);await bild(s,'2-klasse');
// Stadt gründen, Haus bauen, schieben, zoomen
await klick(s,/Bauwelt/);await klick(s,/Neue Stadt/);
assert.equal(await sicht(s),'bau');
await s.fill('input','Windows-Stadt');await s.locator('input').first().blur();
await klick(s,/^Wohnhaus/);
const r=await s.locator('.bwc').first().boundingBox(),x=r.x+r.width/2,y=r.y+r.height/2;
await s.locator('.bwc').first().scrollIntoViewIfNeeded();
await s.mouse.move(x,y);await s.mouse.wheel(0,-200);
await s.mouse.down({button:'right'});await s.mouse.move(x+60,y+20,{steps:4});await s.mouse.up({button:'right'});
await warte(800);await bild(s,'3-stadt');console.log('BILD '+(await s.screenshot({type:'jpeg',quality:60})).toString('base64'));
console.log('Bauplatz:',Math.round(r.width),'x',Math.round(r.height));

// Cloud erreichbar (nur lesen, zufällige Kennung)
const cloud=await s.evaluate(async()=>{const id=[...crypto.getRandomValues(new Uint8Array(32))].map(x=>x.toString(16).padStart(2,'0')).join('');
 const r=await fetch(SYNC_URL+'/stadt',{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify({id,kid:'a',get:1})});return [r.status,await r.text()]});
console.log('Cloud:',cloud);assert.equal(cloud[0],200);

// Vorlesen: mit deutscher Stimme spricht die App, sonst kommt der Hinweis
console.log('Stimmen:',await s.evaluate(()=>speechSynthesis.getVoices().map(v=>v.lang+' '+v.name)));
await s.evaluate(()=>LernTTS.speak('Hallo'));await warte(2600);
const deutsch=await s.evaluate(()=>speechSynthesis.getVoices().some(v=>/^de/i.test(v.lang)));
assert.equal(await s.locator('.saymsg').count(),deutsch?0:1);
console.log('Deutsche Stimme:',deutsch);

// Esc = zurück, zweiter Start öffnet kein zweites Fenster
await s.keyboard.press('Escape');await warte(500);assert.equal(await sicht(s),'bauwelt');
const zwei=starten();assert.equal(await Promise.race([zwei.ende,warte(10000).then(()=>'läuft noch')]),0);

// Fenster schließen wie mit dem X, neu starten: die Stadt ist noch da
const zu=()=>new Promise(r=>spawn('taskkill',['/PID',String(app.pid)],{stdio:'inherit'}).on('exit',r));
await s.evaluate(()=>document.addEventListener('visibilitychange',()=>{localStorage['test-versteckt']=document.hidden}));
const t0=Date.now();await zu();assert.equal(await Promise.race([app.ende,warte(20000).then(()=>'läuft noch')]),0);
const dauer=Date.now()-t0;console.log('Beendet nach',dauer,'ms');assert.ok(dauer>3500,'keine Zeit zum Hochladen');await b.close().catch(()=>{});await warte(1500);
app=starten();[b,s]=await verbinden();await s.waitForSelector('.av');
assert.match(await s.evaluate(()=>localStorage['lernstern-bau']),/Windows-Stadt/);
assert.equal(await s.evaluate(()=>localStorage['test-versteckt']),'true');
await warte(1500);console.log('Spielstand nach Neustart: da. Fehler:',fehler);assert.deepEqual(fehler,[]);
await bildschirm();
assert.ok(existsSync(`${out}/4-bildschirm.png`));
await zu();await app.ende;process.exit(0);
