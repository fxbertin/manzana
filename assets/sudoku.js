(function(){
var L=Mz.L,d=document,$=function(i){return d.getElementById(i)};
var b=$('board'),op=$('opts'),m=$('msg'),nx=$('next');
var FIG=['🍎','🍋','🌻','🔑','☕','🔔'],CFG={1:[4,2,5],2:[4,2,8],3:[6,3,16]};
var lvl=1,S,W,sol,g,fix,sel;
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function range(n){return Array.from({length:n},function(_,i){return i})}
function can(a,i,v){var r=Math.floor(i/S),c=i%S;
return !a.some(function(x,j){var y=Math.floor(j/S),z=j%S;return x===v&&j!==i&&(y===r||z===c||(Math.floor(y/2)===Math.floor(r/2)&&Math.floor(z/W)===Math.floor(c/W)))})}
function count(a){var i=a.indexOf(-1);if(i<0)return 1;var n=0;for(var v=0;v<S&&n<2;v++)if(can(a,i,v)){a[i]=v;n+=count(a);a[i]=-1}return n}
function lines(size){return [].concat.apply([],shuffle(range(S/size)).map(function(k){return shuffle(range(size)).map(function(i){return k*size+i})}))}
function round(){
S=CFG[lvl][0];W=CFG[lvl][1];
var rows=lines(2),cols=lines(W),nums=shuffle(range(S));
sol=[];rows.forEach(function(r){cols.forEach(function(c){sol.push(nums[(W*(r%2)+Math.floor(r/2)+c)%S])})});
g=sol.slice();var out=0;
shuffle(range(S*S)).forEach(function(i){if(out>=CFG[lvl][2])return;var v=g[i];g[i]=-1;if(count(g.slice())===1)out++;else g[i]=v});
fix=g.map(function(v){return v>=0});sel=g.indexOf(-1);nx.hidden=true;m.textContent=L.sudoku_pick;draw();Mz.touch()}
function draw(){
b.className='sdk';b.style.setProperty('--c',S);b.innerHTML='';
g.forEach(function(v,i){var x=d.createElement('button'),r=Math.floor(i/S),c=i%S;
x.className=(fix[i]?'fix':'')+(i===sel?' sel':'')+(c%W===W-1&&c<S-1?' r':'')+(r%2===1&&r<S-1?' d':'');
x.textContent=v<0?'':FIG[v];x.disabled=fix[i];x.onclick=function(){sel=i;draw()};b.appendChild(x)});
op.innerHTML='';
if(g.indexOf(-1)>=0)range(S).forEach(function(v){var x=d.createElement('button');x.className='opt';x.textContent=FIG[v];x.onclick=function(){pick(v)};op.appendChild(x)})}
function pick(v){
if(sel<0)return;
if(sol[sel]!==v){m.textContent=L.sudoku_no;return}
g[sel]=v;fix[sel]=true;sel=g.indexOf(-1);m.textContent='';
if(sel<0){Mz.win(true);m.textContent=L.sudoku_done;nx.hidden=false}
draw()}
nx.onclick=round;
d.querySelectorAll('[data-n]').forEach(function(x){x.onclick=function(){lvl=+x.dataset.n;d.querySelectorAll('[data-n]').forEach(function(y){y.setAttribute('aria-pressed',y===x)});round()}});
d.querySelector('[data-n="1"]').setAttribute('aria-pressed',true);
round();
})();
