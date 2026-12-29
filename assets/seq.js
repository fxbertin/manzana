(function(){
var L=Mz.L,POOL=['🍎','🍌','🍇','🍓','🍊','⭐','🌙','☀️','❤️','🔔'];
var b=document.getElementById('board'),op=document.getElementById('opts'),m=document.getElementById('msg'),nx=document.getElementById('next');
var lvl=1,hits=0,rounds=0,cur;
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function rnd(a,z){return a+Math.floor(Math.random()*(z-a+1))}
function pick(a){return a[rnd(0,a.length-1)]}
function arith(s,d,n){var a=[];for(var i=0;i<n;i++)a.push(s+d*i);return a}
function fill(t,o){for(var k in o)t=t.replace('{'+k+'}',o[k]);return t}
function numPuzzle(){
var seq,rule,step=1,k,f,a;
if(lvl==1){step=pick([1,2,3,5,10]);seq=arith(rnd(1,10),step,5);rule=fill(L.seq_add,{n:step})}
else if(lvl==2){k=rnd(0,5);
if(k<4){step=pick([2,3,4,5,6,7,10]);seq=arith(rnd(1,20),step,5);rule=fill(L.seq_add,{n:step})}
else if(k==4){step=pick([2,3,4,5,10]);seq=arith(rnd(40,70),-step,5);rule=fill(L.seq_sub,{n:step})}
else{f=pick([2,3]);seq=[rnd(1,4)];for(var i=0;i<4;i++)seq.push(seq[i]*f);step=seq[3];rule=fill(L.seq_mul,{n:f})}}
else{k=rnd(0,2);
if(k==0){a=pick([2,3,4]);var c=pick([5,6,7,10]);seq=[rnd(1,10)];for(var i=0;i<5;i++)seq.push(seq[i]+(i%2?c:a));step=a;rule=fill(L.seq_alt,{a:a,b:c})}
else if(k==1){seq=[rnd(1,10)];for(var i=1;i<=5;i++)seq.push(seq[i-1]+i);step=5;rule=L.seq_grow}
else{f=pick([2,3]);seq=[rnd(1,3)];for(var i=0;i<5;i++)seq.push(seq[i]*f);step=seq[4];rule=fill(L.seq_mul,{n:f})}}
var ans=seq[seq.length-1],ds=[];
[ans+step,ans-step,ans+1,ans-1,ans+2,ans*2,ans+10].forEach(function(x){if(x>0&&x!==ans&&ds.indexOf(x)<0)ds.push(x)});
return{shown:seq.slice(0,-1).map(String),ans:String(ans),rule:rule,ds:shuffle(ds).slice(0,3).map(String),num:true}}
function patPuzzle(){
var p=pick({1:['AB'],2:['ABC','AAB'],3:['ABBC','ABAC']}[lvl]),sy=shuffle(POOL.slice()),show=lvl==1?5:lvl==2?6:7,seq=[];
for(var i=0;i<=show;i++)seq.push(sy['ABC'.indexOf(p[i%p.length])]);
var ans=seq[show],ds=shuffle(POOL.filter(function(x){return x!==ans})).slice(0,3);
return{shown:seq.slice(0,show),ans:ans,rule:L.seq_pat,ds:ds,num:false}}
function cell(t,c){var e=document.createElement('div');e.className='obj'+(c?' '+c:'');e.textContent=t;return e}
function score(){return L.score.replace('{a}',hits).replace('{b}',rounds)}
function round(){
cur=Math.random()<.5?numPuzzle():patPuzzle();
b.className='seq';b.innerHTML='';
cur.shown.forEach(function(v){b.appendChild(cell(v,cur.num?'num':''))});
cur.q=cell('?','q');b.appendChild(cur.q);
op.innerHTML='';
shuffle([cur.ans].concat(cur.ds)).forEach(function(v){var x=document.createElement('button');x.className='opt';x.textContent=v;x.onclick=function(){pick2(v)};op.appendChild(x)});
nx.hidden=true;m.textContent='';Mz.touch()}
function pick2(v){
rounds++;var ok=v===cur.ans;if(ok)hits++;
[].forEach.call(op.children,function(x){x.disabled=true;if(x.textContent===cur.ans)x.classList.add('ok')});
cur.q.textContent=cur.ans;cur.q.className='obj ok'+(cur.num?' num':'');
Mz.win(ok);m.textContent=(ok?L.right:L.seq_wrong)+' '+score()+'\n'+cur.rule;nx.hidden=false;nx.focus()}
nx.onclick=round;
document.querySelectorAll('[data-n]').forEach(function(x){x.onclick=function(){
lvl=+x.dataset.n;hits=rounds=0;document.querySelectorAll('[data-n]').forEach(function(y){y.setAttribute('aria-pressed',y===x)});round()}});
document.querySelector('[data-n="1"]').setAttribute('aria-pressed',true);
round();
})();
