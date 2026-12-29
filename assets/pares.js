(function(){
var L=Mz.L,E=['🍎','🍌','🍇','🍓','🍊','🍐','🍒','🍋','🥕','🌽','🌻','🐟'];
var b=document.getElementById('board'),m=document.getElementById('msg');
var first=null,lock=false,tries=0,found=0,n=0;
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function start(c){
n=c/2;tries=found=0;first=null;lock=false;m.textContent='';
b.style.setProperty('--c',c<=4?2:c==6?3:4);b.innerHTML='';
shuffle(E.slice(0,n).concat(E.slice(0,n))).forEach(function(v){
var t=document.createElement('button');t.className='tile';t.textContent='?';t.setAttribute('aria-label',L.card_down);
t.onclick=function(){flip(t,v)};b.appendChild(t)});
document.querySelectorAll('[data-n]').forEach(function(x){x.setAttribute('aria-pressed',x.dataset.n==c)});
Mz.touch()}
function flip(t,v){
if(lock||t.classList.contains('up')||t.classList.contains('ok'))return;
t.classList.add('up');t.textContent=v;t.setAttribute('aria-label',v);
if(!first){first=[t,v];return}
tries++;
if(first[1]===v){
[first[0],t].forEach(function(x){x.classList.remove('up');x.classList.add('ok');x.disabled=true});first=null;found++;
if(found===n){Mz.win(true);m.textContent=L.done.replace('{n}',tries);var k='mz-pares-best-'+n*2,o=+Mz.get(k);if(!o||tries<o)Mz.set(k,tries)}else m.textContent=L.good}
else{lock=true;m.textContent=L.again;var a=first[0];first=null;
setTimeout(function(){[a,t].forEach(function(x){x.classList.remove('up');x.textContent='?';x.setAttribute('aria-label',L.card_down)});lock=false},1400)}}
document.querySelectorAll('[data-n]').forEach(function(x){x.onclick=function(){start(+x.dataset.n)}});
start(6);
})();
