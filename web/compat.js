// Ergänzungen für ältere Android-Geräte (ab Android 8, alte Web-Ansicht). Bewusst in altem JavaScript geschrieben.
(function(){
  var A=Array.prototype;
  if(!A.flat)Object.defineProperty(A,'flat',{configurable:true,writable:true,value:function(d){d=d===undefined?1:Math.floor(d);var out=[];(function f(a,l){for(var i=0;i<a.length;i++){if(Array.isArray(a[i])&&l>0)f(a[i],l-1);else if(i in a)out.push(a[i])}})(this,d);return out}});
  if(!A.flatMap)Object.defineProperty(A,'flatMap',{configurable:true,writable:true,value:function(fn,t){return A.map.call(this,fn,t).flat(1)}});
  var E=window.Element&&Element.prototype,D=window.DocumentFragment&&DocumentFragment.prototype;
  [E,D].forEach(function(P){if(P&&!P.replaceChildren)P.replaceChildren=function(){while(this.firstChild)this.removeChild(this.firstChild);if(arguments.length)this.append.apply(this,arguments)}});
  // Abbrechen von Anfragen gibt es erst ab Chrome 66: dann ohne Abbruch weiterarbeiten
  if(!window.AbortController){window.AbortController=function(){this.signal={aborted:false};};window.AbortController.prototype.abort=function(){this.signal.aborted=true}}
  // Neuere Emojis fehlen in älteren Android-Schriften (leeres Kästchen, z. B. die Münze vor den Münzen).
  // Nur wenn ein Zeichen auf diesem Gerät fehlt, wird es überall durch ein älteres ersetzt.
  var EM={'🪙':'💰','🛝':'🎠','🧱':'🔨','🧍':'👤','🦹':'👺','🧸':'🐻','🧺':'👜','🧭':'📍','🧣':'🎀','🧤':'✋','🤧':'😷','🥐':'🍞','🟢':'💚'},miss=[];
  try{
    var c=document.createElement('canvas');c.width=c.height=20;var x=c.getContext('2d');x.font='16px sans-serif';x.textBaseline='top';
    // Echte Emojis sind bunt, das leere Kästchen ist nur schwarz
    var has=function(e){x.clearRect(0,0,20,20);x.fillText(e,0,1);var p=x.getImageData(0,0,20,20).data;for(var i=0;i<p.length;i+=4)if(p[i+3]&&(p[i]>40||p[i+1]>40||p[i+2]>40))return true;return false};
    if(has('😊'))miss=Object.keys(EM).filter(function(e){return !has(e)});
  }catch(e){}
  if(miss.length&&window.MutationObserver){
    var fix=function(t){var s=t.data,o=s;miss.forEach(function(e){if(s.indexOf(e)>=0)s=s.split(e).join(EM[e])});if(s!==o)t.data=s};
    var walk=function(n){if(n.nodeType===3)fix(n);else for(var k=n.firstChild;k;k=k.nextSibling)walk(k)};
    new MutationObserver(function(l){l.forEach(function(m){if(m.type==='characterData')fix(m.target);else for(var i=0;i<m.addedNodes.length;i++)walk(m.addedNodes[i])})})
      .observe(document.documentElement,{childList:true,subtree:true,characterData:true});
  }
})();
