(function(){
var L=Mz.L,d=document,b=d.getElementById('board'),op=d.getElementById('opts'),m=d.getElementById('msg'),nx=d.getElementById('next');
var lvl=1,hits=0,rounds=0,run=0,cups,coin,open=false,go;
var CUP='<svg viewBox="0 0 60 70" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><path d="M14 6h32l10 60H4z" fill="#0f5c6e" stroke="#0a4452" stroke-width="3" stroke-linejoin="round"/></svg>';
function place(){cups.forEach(function(c){c.e.style.left=c.pos*100/3+'%';c.e.setAttribute('aria-label',L.moeda_cup.replace('{n}',c.pos+1))})}
function wait(ms,id,f){setTimeout(function(){if(id===run)f()},ms)}
function round(){
var id=++run;b.className='cups';b.innerHTML='';open=false;nx.hidden=true;Mz.win(false);
cups=[0,1,2].map(function(i){var c={pos:i,e:d.createElement('button')};c.e.className='cup';c.e.innerHTML='<span class="coin"></span>'+CUP;c.e.onclick=function(){pick(c)};b.appendChild(c.e);return c});
coin=cups[Math.floor(Math.random()*3)];place();coin.e.classList.add('has','lift');m.textContent=L.moeda_see;
op.innerHTML='';go=d.createElement('button');go.textContent=L.moeda_go;go.onclick=function(){
go.remove();coin.e.classList.remove('lift');m.textContent=L.moeda_watch;
var swaps=[3,5,7][lvl-1],ms=[1100,900,750][lvl-1],last='';
b.style.setProperty('--t',ms*0.8+'ms');
setTimeout(function(){if(id===run)(function step(){
if(!swaps--){open=true;m.textContent=L.moeda_q;return}
var p;do{p=[[0,1],[1,2],[0,2]][Math.floor(Math.random()*3)]}while(p.join()===last);last=p.join();
var x=cups.filter(function(c){return c.pos===p[0]})[0],y=cups.filter(function(c){return c.pos===p[1]})[0];
x.pos=p[1];y.pos=p[0];place();wait(ms,id,step)})()},600)};
op.appendChild(go);Mz.touch()}
function pick(c){
if(!open)return;open=false;rounds++;var ok=c===coin;if(ok)hits++;
c.e.classList.add('lift');coin.e.classList.add('lift');
m.textContent=(ok?L.right:L.moeda_no)+' '+L.score.replace('{a}',hits).replace('{b}',rounds);Mz.win(ok);nx.hidden=false;nx.focus()}
nx.onclick=round;
d.querySelectorAll('[data-n]').forEach(function(x){x.onclick=function(){lvl=+x.dataset.n;hits=rounds=0;d.querySelectorAll('[data-n]').forEach(function(y){y.setAttribute('aria-pressed',y===x)});round()}});
d.querySelector('[data-n="1"]').setAttribute('aria-pressed',true);round();
})();
