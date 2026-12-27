// Probelauf auf einem echten Windows (GitHub-Runner): node windows/test.mjs <Lernstern.exe> <Bilder-Ordner>
// Steuert die laufende App über das DevTools-Protokoll. Mit LERNSTERN_TEST_PORT kennt die App den echten Sync-Server nicht;
// der Geräte-Sync läuft hier gegen worker/worker.js mit einem Speicher im Test.
import {execSync,spawn} from 'node:child_process';
import {existsSync,readFileSync,rmSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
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
// PNG für das Artefakt, kleines Bild ins Protokoll
const zeig=async(s,n)=>{await bild(s,n);console.log('BILD '+(await s.screenshot({type:'jpeg',quality:60})).toString('base64'))};
const worker=(await import(pathToFileURL(resolve('worker/worker.js')))).default,kv=new Map();
const KV={get:async(k,t)=>{const v=kv.get(k)??null;return v&&t==='json'?JSON.parse(v):v},put:async(k,v)=>{kv.set(k,v)},delete:async k=>{kv.delete(k)}};
// Dasselbe ohne Playwright: Playwright hält die Seite immer sichtbar, dann merkt die App das Schließen nicht
async function cloudDirekt(){
 const ziel=(await (await fetch('http://127.0.0.1:9333/json/list')).json()).find(z=>z.url.startsWith('https://lernstern.example/'));
 const ws=new WebSocket(ziel.webSocketDebuggerUrl);await new Promise((ja,nein)=>{ws.onopen=ja;ws.onerror=nein});
 let n=0;const sende=(method,params)=>ws.send(JSON.stringify({id:++n,method,params}));
 ws.onmessage=async m=>{
  const {method,params:p}=JSON.parse(m.data);if(method!=='Fetch.requestPaused')return;
  const a=await antwort(p.request.url,p.request.method,p.request.postData);
  console.log('  Anfrage beim Schließen:',new URL(p.request.url).pathname,a.status);
  sende('Fetch.fulfillRequest',{requestId:p.requestId,responseCode:a.status,responseHeaders:[...a.headers].map(([name,value])=>({name,value})),body:Buffer.from(await a.text()).toString('base64')});
 };
 sende('Fetch.enable',{patterns:[{urlPattern:'https://sync.example/*'}]});await warte(500);
}
const cloudHat=t=>[...kv.values()].some(v=>v.includes(t));
const antwort=(url,method,body)=>worker.fetch(new Request('https://x'+new URL(url).pathname,{method,body}),{KV});
const cloud=s=>s.route('https://sync.example/**',async r=>{
 const q=r.request(),a=await antwort(q.url(),q.method(),q.postData());
 await r.fulfill({status:a.status,body:await a.text(),headers:Object.fromEntries(a.headers)});
});
// Tippt in das vorderste Fenster (Datei-Fenster von Windows)
const tippe=t=>new Promise(r=>spawn('powershell',['-NoProfile','-Command',`Add-Type -A System.Windows.Forms;[Windows.Forms.SendKeys]::SendWait('${t}')`],{stdio:'inherit'}).on('exit',r));
const sicht=s=>s.evaluate(()=>S.view);

let app=starten(),[b,s]=await verbinden();await cloud(s);
const fehler=[];s.on('pageerror',e=>fehler.push(e.message));
await s.waitForSelector('.av');await warte(1500);await zeig(s,'1-start');
console.log('Browser:',await s.evaluate(()=>navigator.userAgent));
assert.equal(await s.evaluate(()=>SYNC_URL),'https://sync.example');
assert.ok(await s.evaluate(async()=>{await document.fonts.ready;return [...document.fonts].some(f=>f.status==='loaded')}),'Schrift fehlt');

// Familien-Code, Stadt gründen, schieben, zoomen
await s.evaluate(()=>setSync('ABCDEFGHJKLMNPQRSTUV'));
await s.locator('button:has(.av)').first().click();await warte(800);await bild(s,'2-klasse');
await s.evaluate(()=>go({view:'bauwelt',cl:S.cl}));await warte(500);await klick(s,/Neue Stadt/);
assert.equal(await sicht(s),'bau');
const r=await s.locator('.bwc').first().boundingBox(),x=r.x+r.width/2,y=r.y+r.height/2;
await s.mouse.move(x,y);await s.mouse.wheel(0,-200);
await s.mouse.down({button:'right'});await s.mouse.move(x+60,y+20,{steps:4});await s.mouse.up({button:'right'});
await warte(2500);await zeig(s,'3-stadt');assert.ok(cloudHat('Stadt 1'),'Geräte-Sync geht nicht');

// Stimmen: fehlt eine Sprache, kommt der passende Hinweis
const stimmen=await s.evaluate(()=>speechSynthesis.getVoices().map(v=>v.lang+' '+v.name));console.log('Stimmen:',stimmen);
const hat=l=>stimmen.some(v=>v.startsWith(l));
await s.evaluate(()=>LernTTS.speak('Hallo'));await warte(2600);
assert.equal(await s.locator('.saymsg').count(),hat('de')?0:1);
if(!hat('de'))assert.match(await s.locator('.saymsg').innerText(),/Windows-Einstellungen/);
const en=await s.evaluate(()=>new Promise(r=>{const alt=window.hoerEnde;window.hoerEnde=(n,ok)=>{window.hoerEnde=alt;r([n,ok])};LernTTS.speakEn('Hello',false,77);setTimeout(()=>r('keine Antwort'),15000)}));
console.log('Englisch:',en);assert.deepEqual(en,[77,hat('en')]);

// Datensicherung über die Datei-Fenster von Windows
const datei=out+'\\sicherung.json';rmSync(datei,{force:true});
await s.evaluate(()=>go({view:'sicher'}));await klick(s,/Jetzt sichern/);await warte(4000);await tippe(datei+'{ENTER}');await warte(2000);
if(!existsSync(datei)){await bildschirm();console.log('BILD '+readFileSync(out+'/klein.jpg').toString('base64'))}
assert.equal(JSON.parse(readFileSync(datei,'utf8')).app,'lernstern-sicherung');
await s.getByText('Gesichert.').first().waitFor({timeout:5000});
await klick(s,/Sicherung öffnen/);await warte(3000);await tippe(datei+'{ENTER}');
await s.getByText('Für wen zurückholen?').waitFor({timeout:10000});
await s.evaluate(()=>go({view:'sicher'}));await klick(s,/Sicherung öffnen/);await warte(3000);await tippe('{ESC}');await warte(1000);
assert.equal(await s.locator('.fb.no').count(),0);console.log('Datensicherung: gespeichert, geöffnet, abgebrochen');rmSync(datei);

// Zweiter Start öffnet kein zweites Fenster
const zwei=starten();assert.equal(await Promise.race([zwei.ende,warte(10000).then(()=>'läuft noch')]),0);

// Stadt umbenennen und sofort schließen: der Rest muss noch in die Cloud, und nach dem Neustart ist alles da
await s.evaluate(()=>go({view:'bauwelt',cl:6}));await warte(500);await s.evaluate(()=>go({view:'bau',cl:6,bid:JSON.parse(localStorage['lernstern-bau']).lib.Johannes[0].id}));await warte(500);
await s.locator('input').first().fill('Windows-Stadt');await s.locator('input').first().blur();await warte(200);
await s.evaluate(()=>document.addEventListener('visibilitychange',()=>{localStorage['test-versteckt']=document.hidden+' '+Date.now()}));
console.log('Vor dem Schließen in der Cloud:',cloudHat('Windows-Stadt'));
await b.close();await cloudDirekt();
const zu=()=>new Promise(r=>spawn('taskkill',['/PID',String(app.pid)],{stdio:'inherit'}).on('exit',r));
const t0=Date.now();await zu();assert.equal(await Promise.race([app.ende,warte(20000).then(()=>'läuft noch')]),0);
const dauer=Date.now()-t0;console.log('Beendet nach',dauer,'ms');assert.ok(dauer>3500,'keine Zeit zum Hochladen');
const hochgeladen=cloudHat('Windows-Stadt');
await warte(1500);
app=starten();[b,s]=await verbinden();await s.waitForSelector('.av');
assert.match(await s.evaluate(()=>localStorage['lernstern-bau']),/Windows-Stadt/);
const versteckt=await s.evaluate(()=>localStorage['test-versteckt']);console.log('Versteckt:',versteckt,'Schließen:',t0);assert.match(versteckt,/^true/);
console.log('Hochgeladen beim Schließen:',hochgeladen);assert.ok(hochgeladen,'Stadt fehlt in der Cloud');
await warte(1500);console.log('Spielstand nach Neustart: da. Fehler:',fehler);assert.deepEqual(fehler,[]);
await bildschirm();assert.ok(existsSync(`${out}/4-bildschirm.png`));
await zu();await app.ende;process.exit(0);
