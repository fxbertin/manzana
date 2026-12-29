(function(){
var L=Mz.L,POOL=['🔑','⌚','👓','📖','☕','🍎','🔔','🍞','🧦','🎩','🧣','🌂','📞','✂️','🧸','🎸','🍋','🥄','🔦','🚲','🎈','🔨','🍌','🌻'];
var b=document.getElementById('board'),go=document.getElementById('go'),op=document.getElementById('opts'),m=document.getElementById('msg'),nx=document.getElementById('next');
var n=5,hits=0,rounds=0,shown,missing,dis;
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function cell(t,c){var e=document.createElement('div');e.className='obj'+(c?' '+c:'');e.textContent=t;return e}
function score(){return L.score.replace('{a}',hits).replace('{b}',rounds)}
function round(){
var s=shuffle(POOL.slice());shown=s.slice(0,n);dis=s.slice(n,n+3);missing=shown[Math.floor(Math.random()*n)];
b.style.setProperty('--c',n==7?4:3);b.innerHTML='';shown.forEach(function(v){b.appendChild(cell(v))});
op.innerHTML='';nx.hidden=true;go.hidden=false;m.textContent='';Mz.touch()}
function ask(){
if(go.hidden)return;go.hidden=true;b.innerHTML='';op.innerHTML='';shown.forEach(function(v){b.appendChild(v===missing?cell('?','q'):cell(v))});
m.textContent=L.question;
shuffle([missing].concat(dis)).forEach(function(v){
var x=document.createElement('button');x.className='opt';x.textContent=v;x.onclick=function(){pick(v)};op.appendChild(x)})}
function pick(v){
rounds++;var ok=v===missing;if(ok)hits++;
[].forEach.call(op.children,function(x){x.disabled=true;if(x.textContent===missing)x.classList.add('ok')});
Mz.win(ok);m.textContent=(ok?L.right:L.wrong)+' '+score();nx.hidden=false;nx.focus()}
go.onclick=ask;nx.onclick=round;
document.querySelectorAll('[data-n]').forEach(function(x){x.onclick=function(){
n=+x.dataset.n;hits=rounds=0;document.querySelectorAll('[data-n]').forEach(function(y){y.setAttribute('aria-pressed',y===x)});round()}});
document.querySelector('[data-n="5"]').setAttribute('aria-pressed',true);
round();
})();
