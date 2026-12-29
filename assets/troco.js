(function(){
var L=Mz.L,S=L.shop;
var b=document.getElementById('board'),op=document.getElementById('opts'),m=document.getElementById('msg'),nx=document.getElementById('next');
var lvl=1,hits=0,rounds=0,cur,NOTES=[5,10,20,50,100];
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function rnd(a,z){return a+Math.floor(Math.random()*(z-a+1))}
function pick(a){return a[rnd(0,a.length-1)]}
function fmt(c){return L.cur+Math.floor(c/100)+L.dec+('0'+c%100).slice(-2)}
function score(){return L.score.replace('{a}',hits).replace('{b}',rounds)}
function line(t,c){var e=document.createElement('div');e.className='line'+(c?' '+c:'');return e}
function round(){
var n=lvl==1?1:rnd(1,2),items=shuffle(S.slice()).slice(0,n),total=0,rows=[];
items.forEach(function(it){
var p=lvl==1?rnd(it[2],Math.min(it[3],9))*100:rnd(it[2],it[3])*100+(lvl==3?pick([0,25,50,75,90,50]):0);
total+=p;rows.push([it[0]+' '+it[1],fmt(p)])});
var cand=NOTES.filter(function(x){return x*100>total}),paid=(lvl==1?cand[0]:pick(cand.slice(0,2)))*100,change=paid-total;
var offs=lvl==3?[10,25,50,100,150,200]:[100,200,300],ds=[];
shuffle(offs.slice()).forEach(function(o){[change+o,change-o].forEach(function(x){if(x>0&&x<paid&&x!==change&&ds.indexOf(x)<0)ds.push(x)})});
ds=shuffle(ds).slice(0,3);
cur={change:change,total:total,paid:paid};
b.className='shop';b.innerHTML='';
rows.forEach(function(r){var e=line();var a=document.createElement('span'),c=document.createElement('span');a.textContent=r[0];c.textContent=r[1];e.appendChild(a);e.appendChild(c);b.appendChild(e)});
var p=line('','pay'),a=document.createElement('span'),c=document.createElement('span');a.textContent='💵 '+L.pay;c.textContent=fmt(paid);p.appendChild(a);p.appendChild(c);b.appendChild(p);
m.textContent=L.troco_q;op.innerHTML='';
shuffle([change].concat(ds)).forEach(function(v){var x=document.createElement('button');x.className='opt amt';x.textContent=fmt(v);x.onclick=function(){answer(v)};op.appendChild(x)});
nx.hidden=true;Mz.touch()}
function answer(v){
rounds++;var ok=v===cur.change;if(ok)hits++;
[].forEach.call(op.children,function(x){x.disabled=true;if(x.textContent===fmt(cur.change))x.classList.add('ok')});
Mz.win(ok);m.textContent=(ok?L.right:L.seq_wrong)+' '+score()+'\n'+fmt(cur.paid)+' − '+fmt(cur.total)+' = '+fmt(cur.change);nx.hidden=false;nx.focus()}
nx.onclick=round;
document.querySelectorAll('[data-n]').forEach(function(x){x.onclick=function(){
lvl=+x.dataset.n;hits=rounds=0;document.querySelectorAll('[data-n]').forEach(function(y){y.setAttribute('aria-pressed',y===x)});round()}});
document.querySelector('[data-n="1"]').setAttribute('aria-pressed',true);
round();
})();
