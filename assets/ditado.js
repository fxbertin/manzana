(function(){
var L=Mz.L,S=L.sayings,q=document.getElementById('q'),op=document.getElementById('opts'),m=document.getElementById('msg'),nx=document.getElementById('next');
var n=3,order=[],hits=0,rounds=0,cur;
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function score(){return L.score.replace('{a}',hits).replace('{b}',rounds)}
function round(){
if(!order.length)order=Mz.fresh('ditado',S.map(function(_,i){return i}));
var i=order.shift();Mz.used('ditado',i);cur=S[i];
q.textContent=cur[0]+' ';var s=document.createElement('span');s.className='blank';q.appendChild(s);
var all=shuffle([cur[1]].concat(shuffle(cur[2].slice()).slice(0,n-1)));
op.innerHTML='';
all.forEach(function(v){var b=document.createElement('button');b.className='opt2';b.textContent=v;b.onclick=function(){pick(v)};op.appendChild(b)});
nx.hidden=true;m.textContent='';Mz.touch()}
function pick(v){
rounds++;var ok=v===cur[1];if(ok)hits++;
[].forEach.call(op.children,function(b){b.disabled=true;if(b.textContent===cur[1])b.classList.add('ok')});
var s=q.querySelector('.blank');s.textContent=cur[1];s.className='blank filled';
Mz.win(ok);m.textContent=(ok?L.right:L.ditado_wrong)+' '+score();nx.hidden=false;nx.focus()}
nx.onclick=round;
document.querySelectorAll('[data-n]').forEach(function(x){x.onclick=function(){
n=+x.dataset.n;hits=rounds=0;document.querySelectorAll('[data-n]').forEach(function(y){y.setAttribute('aria-pressed',y===x)});round()}});
document.querySelector('[data-n="3"]').setAttribute('aria-pressed',true);
round();
})();
