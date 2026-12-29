(function(){
var L=Mz.L,S=L.scr,b=document.getElementById('board'),op=document.getElementById('opts'),m=document.getElementById('msg'),nx=document.getElementById('next'),cl=document.getElementById('clear');
var LEN=[[3,4],[5,6],[7,8]],lvl=1,hits=0,rounds=0,cur,last=-1;
function key(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase()}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function score(){return L.score.replace('{a}',hits).replace('{b}',rounds)}
function round(){
var list=S.filter(function(e){var n=key(e[1]).length;return n>=LEN[lvl-1][0]&&n<=LEN[lvl-1][1]}),e;
e=Mz.fresh('embar',list,function(x){return x[1]})[0];Mz.used('embar',e[1]);
last=e[1];var k=key(e[1]),pool,t=0;
do{pool=shuffle(k.split(''))}while(pool.join('')===k&&t++<10);
cur={k:k,disp:e[1].normalize('NFC').split(''),emoji:e[0],pool:pool,ans:[],miss:false,done:false};
m.textContent=L.embar_q;nx.hidden=true;draw();Mz.touch()}
function draw(){
b.className='';b.innerHTML='';
var h=document.createElement('div');h.className='hint';h.textContent=cur.emoji;b.appendChild(h);
var sl=document.createElement('div');sl.className='slots';
for(var i=0;i<cur.k.length;i++)(function(i){
var x=document.createElement('button');x.className='slot'+(cur.done?' ok':'');
x.textContent=cur.done?cur.disp[i]:(i<cur.ans.length?cur.pool[cur.ans[i]]:'');
x.disabled=cur.done||i>=cur.ans.length;
x.onclick=function(){cur.ans.splice(i,1);draw()};sl.appendChild(x)})(i);
b.appendChild(sl);
op.innerHTML='';
cur.pool.forEach(function(ch,i){
var x=document.createElement('button'),used=cur.ans.indexOf(i)>=0;
x.className='opt'+(used?' used':'');x.textContent=ch;x.disabled=used||cur.done;
x.onclick=function(){if(cur.ans.length<cur.k.length){cur.ans.push(i);draw();check()}};op.appendChild(x)})}
function check(){
if(cur.ans.length<cur.k.length)return;
var s=cur.ans.map(function(i){return cur.pool[i]}).join('');
if(s===cur.k){cur.done=true;rounds++;if(!cur.miss)hits++;draw();Mz.win(true);m.textContent=L.embar_ok.replace('{w}',cur.disp.join(''))+' '+score();nx.hidden=false;nx.focus()}
else{cur.miss=true;m.textContent=L.embar_again}}
cl.onclick=function(){if(cur.done)return;cur.ans=[];m.textContent=L.embar_q;draw()};
nx.onclick=round;
document.querySelectorAll('[data-n]').forEach(function(x){x.onclick=function(){
lvl=+x.dataset.n;hits=rounds=0;document.querySelectorAll('[data-n]').forEach(function(y){y.setAttribute('aria-pressed',y===x)});round()}});
document.querySelector('[data-n="1"]').setAttribute('aria-pressed',true);
round();
})();
