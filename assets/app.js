(function(){
var d=document,r=d.documentElement,L=(window.I18N||{})[r.lang.slice(0,2)]||{};
function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
function set(k,v){try{localStorage.setItem(k,v)}catch(e){}}
var fs=+get('mz-fs2')||19;
function setFs(n){fs=Math.min(32,Math.max(16,n));r.style.setProperty('--fs',fs+'px')}
setFs(fs);
d.querySelectorAll('[data-fs]').forEach(function(b){b.onclick=function(){setFs(fs+ +b.dataset.fs);set('mz-fs2',fs)}});
function days(){try{return JSON.parse(get('mz-days')||'[]')}catch(e){return[]}}
function hist(k){try{return JSON.parse(get('mz-v-'+L.lang+k))||[]}catch(e){return[]}}
// Zito feliz abaixo da mensagem quando a pessoa vence; some ao começar outra partida
var me=d.currentScript,joia=null;
function win(ok){if(joia){joia.remove();joia=null}var m=d.getElementById('msg');if(!ok||!m||!me)return;
joia=d.createElement('img');joia.className='joia';joia.alt='';joia.src=me.src.replace(/app\.js.*$/,'mascote-joia.png');m.parentNode.insertBefore(joia,m.nextSibling)}
d.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('#next,[data-n]'))win(false)},true);
window.Mz={L:L,get:get,set:set,win:win,
// sorteia primeiro o que ainda não apareceu; depois, o que apareceu há mais tempo
fresh:function(k,list,id){var h=hist(k);return list.map(function(e){return[h.indexOf(id?id(e):e),Math.random(),e]}).sort(function(a,b){return a[0]-b[0]||a[1]-b[1]}).map(function(a){return a[2]})},
used:function(k,v){set('mz-v-'+L.lang+k,JSON.stringify(hist(k).filter(function(x){return x!==v}).concat([v]).slice(-500)))},
speak:function(t){if(!('speechSynthesis' in window))return;speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t);u.lang=L.locale;speechSynthesis.speak(u)},
touch:function(){var a=days(),t=new Date().toISOString().slice(0,10);if(a.indexOf(t)<0){a.push(t);set('mz-days',JSON.stringify(a))}}};
d.querySelectorAll('[data-speak]').forEach(function(b){b.onclick=function(){Mz.speak(d.querySelector(b.dataset.speak).textContent)}});
var hb=d.getElementById('howbox');
if(hb){var sk='mz-seen-'+hb.dataset.g;if(!get(sk)){hb.open=true;set(sk,'1')}}
var nav=typeof navigator!=='undefined'?navigator:{},sw=nav.serviceWorker,cs=d.currentScript;
if(sw&&cs&&cs.src&&/^https?:$/.test(location.protocol)){
var had=!!sw.controller,used=false,pending=false,done=false;
var reload=function(){if(!done){done=true;location.reload()}};
['pointerdown','keydown'].forEach(function(ev){d.addEventListener(ev,function(){used=true})});
sw.addEventListener('controllerchange',function(){if(!had){had=true;return}if(used&&d.visibilityState==='visible')pending=true;else reload()});
sw.register(cs.src.replace(/assets\/app\.js.*$/,'sw.js'),{updateViaCache:'none'}).then(function(reg){
d.addEventListener('visibilitychange',function(){if(pending&&d.visibilityState==='hidden')reload();else if(d.visibilityState==='visible')reg.update().catch(function(){})})}).catch(function(){})}
var ib=d.getElementById('install');
if(ib){var ask=null,ios=/iphone|ipad|ipod/i.test(nav.userAgent||'')||(nav.platform==='MacIntel'&&nav.maxTouchPoints>1);
var app=nav.standalone||(window.matchMedia&&matchMedia('(display-mode: standalone)').matches);
if(ios&&!app)ib.hidden=false;
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();ask=e;ib.hidden=app});
window.addEventListener('appinstalled',function(){ib.hidden=true});
ib.onclick=function(){if(ask){ask.prompt();ask=null;ib.hidden=true}else d.getElementById('ioshelp').hidden=false}}
// nos jogos, a tela não apaga; após 5 minutos sem toque, volta a poder apagar
if(hb&&hb.dataset.g!=='home'&&nav.wakeLock){
var lock=null,asking=false,timer=null;
var release=function(){clearTimeout(timer);timer=null;if(lock){lock.release().catch(function(){});lock=null}};
var awake=function(){if(d.visibilityState!=='visible')return;clearTimeout(timer);timer=setTimeout(release,3e5);
if((lock&&!lock.released)||asking)return;asking=true;
nav.wakeLock.request('screen').then(function(l){asking=false;lock=l;if(!timer)release()},function(){asking=false})};
['pointerdown','pointerup','keydown'].forEach(function(ev){d.addEventListener(ev,awake)});
d.addEventListener('visibilitychange',function(){if(d.visibilityState==='visible')awake();else release()});
awake()}
var dn=d.getElementById('days');if(dn)dn.textContent=days().length;
var ex=d.getElementById('export');
if(ex)ex.onclick=function(){var o={};for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k.indexOf('mz-')===0)o[k]=localStorage.getItem(k)}
var a=d.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(o)],{type:'application/json'}));a.download='zito-backup.json';a.click()};
var im=d.getElementById('import');
if(im)im.onchange=function(){im.files[0].text().then(function(t){var o=JSON.parse(t);Object.keys(o).filter(function(k){return k.indexOf('mz-')===0}).forEach(function(k){set(k,String(o[k]))});alert(L.imported);location.reload()}).catch(function(){alert(L.import_err)})};
})();
