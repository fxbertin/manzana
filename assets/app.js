(function(){
var d=document,r=d.documentElement,L=(window.I18N||{})[r.lang.slice(0,2)]||{};
function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
function set(k,v){try{localStorage.setItem(k,v)}catch(e){}}
var fs=+get('mz-fs')||22;
function setFs(n){fs=Math.min(32,Math.max(18,n));r.style.setProperty('--fs',fs+'px');set('mz-fs',fs)}
setFs(fs);
d.querySelectorAll('[data-fs]').forEach(function(b){b.onclick=function(){setFs(fs+ +b.dataset.fs)}});
function days(){try{return JSON.parse(get('mz-days')||'[]')}catch(e){return[]}}
window.Mz={L:L,get:get,set:set,
speak:function(t){if(!('speechSynthesis' in window))return;speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t);u.lang=L.locale;speechSynthesis.speak(u)},
touch:function(){var a=days(),t=new Date().toISOString().slice(0,10);if(a.indexOf(t)<0){a.push(t);set('mz-days',JSON.stringify(a))}}};
d.querySelectorAll('[data-speak]').forEach(function(b){b.onclick=function(){Mz.speak(d.querySelector(b.dataset.speak).textContent)}});
var hb=d.getElementById('howbox');
if(hb){var sk='mz-seen-'+hb.dataset.g;if(!get(sk)){hb.open=true;set(sk,'1')}}
if(typeof navigator!=='undefined'&&navigator.serviceWorker&&/^https?:$/.test(location.protocol)){var cs=d.currentScript;if(cs&&cs.src)navigator.serviceWorker.register(cs.src.replace(/assets\/app\.js.*$/,'sw.js')).catch(function(){})}
var dn=d.getElementById('days');if(dn)dn.textContent=days().length;
var ex=d.getElementById('export');
if(ex)ex.onclick=function(){var o={};for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k.indexOf('mz-')===0)o[k]=localStorage.getItem(k)}
var a=d.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(o)],{type:'application/json'}));a.download='manzana-backup.json';a.click()};
var im=d.getElementById('import');
if(im)im.onchange=function(){im.files[0].text().then(function(t){var o=JSON.parse(t);Object.keys(o).filter(function(k){return k.indexOf('mz-')===0}).forEach(function(k){set(k,String(o[k]))});alert(L.imported);location.reload()}).catch(function(){alert(L.import_err)})};
})();
