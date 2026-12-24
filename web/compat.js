// Ergänzungen für ältere Android-Geräte (Android 7, alte Web-Ansicht). Bewusst in altem JavaScript geschrieben.
(function(){
  var A=Array.prototype;
  if(!A.flat)Object.defineProperty(A,'flat',{configurable:true,writable:true,value:function(d){d=d===undefined?1:Math.floor(d);var out=[];(function f(a,l){for(var i=0;i<a.length;i++){if(Array.isArray(a[i])&&l>0)f(a[i],l-1);else if(i in a)out.push(a[i])}})(this,d);return out}});
  if(!A.flatMap)Object.defineProperty(A,'flatMap',{configurable:true,writable:true,value:function(fn,t){return A.map.call(this,fn,t).flat(1)}});
  var E=window.Element&&Element.prototype,D=window.DocumentFragment&&DocumentFragment.prototype;
  [E,D].forEach(function(P){if(P&&!P.replaceChildren)P.replaceChildren=function(){while(this.firstChild)this.removeChild(this.firstChild);if(arguments.length)this.append.apply(this,arguments)}});
  // Abbrechen von Anfragen gibt es erst ab Chrome 66: dann ohne Abbruch weiterarbeiten
  if(!window.AbortController){window.AbortController=function(){this.signal={aborted:false};};window.AbortController.prototype.abort=function(){this.signal.aborted=true}}
})();
