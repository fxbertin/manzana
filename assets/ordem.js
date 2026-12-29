(function(){
var L=Mz.L,d=document;
var b=d.getElementById('board'),m=d.getElementById('msg'),nx=d.getElementById('next');
var n=3,task,steps,order,done;
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function id(t){return t[0]}
function round(){
task=Mz.fresh('ordem',L.tasks,id)[0];Mz.used('ordem',id(task));
var all=task.slice(1),keep=shuffle(all.map(function(x,i){return i})).slice(0,n).sort(function(a,z){return a-z});
steps=keep.map(function(i){return all[i]});done=0;
do{order=shuffle(steps.slice())}while(order[0]===steps[0]);
m.textContent=L.ordem_q;nx.hidden=true;draw();Mz.touch()}
function draw(){
b.className='steps';b.innerHTML='';
var h=d.createElement('h2');h.textContent=task[0];b.appendChild(h);
steps.slice(0,done).concat(order.filter(function(s){return steps.indexOf(s)>=done})).forEach(function(s){
var i=steps.indexOf(s),ok=i<done,x=d.createElement('button');x.className='opt2'+(ok?' ok':'');x.textContent=ok?(i+1)+'. '+s:s;x.disabled=ok;
x.onclick=function(){tap(i)};b.appendChild(x)})}
function tap(i){
if(i!==done){m.textContent=L.ordem_no;return}
done++;var end=done===n;draw();Mz.win(end);m.textContent=end?L.ordem_done:L.ordem_yes;nx.hidden=!end;if(end)nx.focus()}
nx.onclick=round;
d.querySelectorAll('[data-n]').forEach(function(x){x.onclick=function(){
n=+x.dataset.n;d.querySelectorAll('[data-n]').forEach(function(y){y.setAttribute('aria-pressed',y===x)});round()}});
d.querySelector('[data-n="3"]').setAttribute('aria-pressed',true);
round();
})();
