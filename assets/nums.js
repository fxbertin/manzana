(function(){
var L=Mz.L,d=document,b=d.getElementById('board'),m=d.getElementById('msg'),nx=d.getElementById('next');
var n=9,next;
function round(){
var a=[],i,j,t;for(i=1;i<=n;i++)a.push(i);
for(i=a.length-1;i>0;i--){j=Math.floor(Math.random()*(i+1));t=a[i];a[i]=a[j];a[j]=t}
next=1;b.className='nums';b.style.gridTemplateColumns='repeat('+Math.sqrt(n)+',1fr)';b.innerHTML='';
a.forEach(function(v){var x=d.createElement('button');x.className='tile';x.textContent=v;x.onclick=function(){tap(x,v)};b.appendChild(x)});
Mz.win(false);m.textContent=L.nums_q.replace('{n}',1);nx.hidden=true;Mz.touch()}
function tap(x,v){
if(v!==next){m.textContent=L.nums_no.replace('{n}',next);return}
x.classList.add('ok');x.disabled=true;next++;
if(next>n){m.textContent=L.nums_win;Mz.win(true);nx.hidden=false;nx.focus()}else m.textContent=L.nums_q.replace('{n}',next)}
nx.onclick=round;
d.querySelectorAll('[data-n]').forEach(function(x){x.onclick=function(){n=+x.dataset.n;d.querySelectorAll('[data-n]').forEach(function(y){y.setAttribute('aria-pressed',y===x)});round()}});
d.querySelector('[data-n="9"]').setAttribute('aria-pressed',true);round();
})();
