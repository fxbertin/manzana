(function(){
var L=Mz.L,S=L.shop,d=document;
var b=d.getElementById('board'),op=d.getElementById('opts'),m=d.getElementById('msg'),nx=d.getElementById('next');
var lvl=1,hits=0,rounds=0,cur;
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function rnd(a,z){return a+Math.floor(Math.random()*(z-a+1))}
function fmt(c){return L.cur+Math.floor(c/100)+L.dec+('0'+c%100).slice(-2)}
function el(tag,cls,text){var e=d.createElement(tag);e.className=cls;if(text)e.textContent=text;return e}
function round(){
var total=0,prices=[];b.className='shop';b.innerHTML='';
shuffle(S.slice()).slice(0,lvl==1?2:3).forEach(function(it){
var p=rnd(it[2],lvl==1?Math.min(it[3],9):it[3])*100+(lvl==3?[25,50,75][rnd(0,2)]:0),e=el('div','line');
total+=p;prices.push(fmt(p));e.appendChild(el('span','',it[0]+' '+it[1]));e.appendChild(el('span','',fmt(p)));b.appendChild(e)});
var offs=shuffle(lvl==3?[25,-25,50,-50,100,-100]:[100,-100,200,-200,300]),vals=[total];
offs.forEach(function(o){if(vals.length<4&&total+o>0)vals.push(total+o)});
cur={total:total,sum:prices.join(' + ')};m.textContent=L.soma_q;op.innerHTML='';
shuffle(vals).forEach(function(v){var x=el('button','opt amt',fmt(v));x.onclick=function(){answer(v)};op.appendChild(x)});
nx.hidden=true;Mz.touch()}
function answer(v){
rounds++;var ok=v===cur.total;if(ok)hits++;
[].forEach.call(op.children,function(x){x.disabled=true;if(x.textContent===fmt(cur.total))x.classList.add('ok')});
Mz.win(ok);m.textContent=(ok?L.right:L.seq_wrong)+' '+L.score.replace('{a}',hits).replace('{b}',rounds)+'\n'+cur.sum+' = '+fmt(cur.total);nx.hidden=false;nx.focus()}
nx.onclick=round;
d.querySelectorAll('[data-n]').forEach(function(x){x.onclick=function(){
lvl=+x.dataset.n;hits=rounds=0;d.querySelectorAll('[data-n]').forEach(function(y){y.setAttribute('aria-pressed',y===x)});round()}});
d.querySelector('[data-n="1"]').setAttribute('aria-pressed',true);
round();
})();
