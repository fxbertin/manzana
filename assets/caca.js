(function(){
var L=Mz.L,W=L.words,b=document.getElementById('board'),wl=document.getElementById('words'),m=document.getElementById('msg'),nx=document.getElementById('next'),cl=document.getElementById('clear');
var SZ=[6,8,10],CNT=[4,5,6],LEN=[[3,5],[4,6],[5,8]],DIRS=[[0,1],[1,0],[1,1]];
var lvl=1,grid,size,placed,cells,sel,dir,fc,dirs;
function key(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase().replace(/[^A-Z]/g,'')}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function rnd(a,z){return a+Math.floor(Math.random()*(z-a+1))}
function place(w){
var k=key(w);
for(var t=0;t<300;t++){
var d=dirs[rnd(0,dirs.length-1)],r=rnd(0,size-1),c=rnd(0,size-1),er=r+d[0]*(k.length-1),ec=c+d[1]*(k.length-1);
if(er>=size||ec>=size)continue;
var ok=true;for(var i=0;i<k.length;i++){var g=grid[r+d[0]*i][c+d[1]*i];if(g!==''&&g!==k[i]){ok=false;break}}
if(!ok)continue;
for(var i=0;i<k.length;i++)grid[r+d[0]*i][c+d[1]*i]=k[i];
placed.push({w:w,k:k});return true}
return false}
function build(){
size=SZ[lvl-1];dirs=DIRS.slice(0,lvl==3?3:2);var lo=LEN[lvl-1][0],hi=LEN[lvl-1][1];
var pool=W.filter(function(w){var n=key(w).length;return n>=lo&&n<=hi});
for(var tries=0;tries<60;tries++){
grid=[];for(var r=0;r<size;r++){grid.push([]);for(var c=0;c<size;c++)grid[r].push('')}
placed=[];
var ch=Mz.fresh('caca',pool).slice(0,CNT[lvl-1]);ch.forEach(function(w){Mz.used('caca',w)});ch=ch.sort(function(a,z){return key(z).length-key(a).length});
if(ch.every(place))break}
var A='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
for(var r=0;r<size;r++)for(var c=0;c<size;c++)if(grid[r][c]==='')grid[r][c]=A[rnd(0,25)]}
function count(){return L.caca_count.replace('{a}',fc).replace('{b}',placed.length)}
function setSel(n){
sel.forEach(function(p){cells[p.r*size+p.c].classList.remove('sel')});
sel=n;sel.forEach(function(p){cells[p.r*size+p.c].classList.add('sel')});
if(sel.length<2)dir=null}
function round(){
build();fc=0;cells=[];sel=[];dir=null;
b.className='grid';b.setAttribute('data-s',size);b.style.setProperty('--c',size);b.innerHTML='';
for(var r=0;r<size;r++)for(var c=0;c<size;c++)(function(r,c){var x=document.createElement('button');x.className='cell';x.textContent=grid[r][c];cells.push(x);b.appendChild(x)})(r,c);
wl.innerHTML='';
placed.slice().sort(function(a,z){return a.k<z.k?-1:1}).forEach(function(p){var li=document.createElement('li');li.textContent=p.w;p.li=li;wl.appendChild(li)});
m.textContent=L.caca_start;nx.hidden=true;Mz.touch()}
function check(){
var s=sel.map(function(p){return grid[p.r][p.c]}).join(''),hit=null;
placed.forEach(function(p){if(!p.found&&p.k===s)hit=p});
if(hit){
hit.found=true;fc++;hit.li.className='done';
sel.forEach(function(p){cells[p.r*size+p.c].classList.add('found')});setSel([]);
if(fc===placed.length){Mz.win(true);m.textContent=L.caca_done;nx.hidden=false;nx.focus()}
else m.textContent=L.caca_found.replace('{w}',hit.w)+' '+count();
return}
var pre=placed.some(function(p){return !p.found&&p.k.indexOf(s)===0});
m.textContent=pre?s.split('').join(' '):L.caca_nope}
function click(r,c){
var last=sel[sel.length-1];
if(last&&last.r===r&&last.c===c){setSel(sel.slice(0,-1));m.textContent=sel.length?sel.map(function(p){return grid[p.r][p.c]}).join(' '):L.caca_start;return}
if(!last){setSel([{r:r,c:c}]);check();return}
var dr=r-last.r,dc=c-last.c,ok;
if(sel.length===1){ok=dirs.some(function(d){return d[0]===dr&&d[1]===dc});if(ok)dir=[dr,dc]}
else ok=dr===dir[0]&&dc===dir[1];
if(!ok){m.textContent=L.caca_dir;return}
var d=dir;setSel(sel.concat({r:r,c:c}));dir=d;check()}
var g=null;
function idx(el){return cells.indexOf(el)}
function extend(r,c){
var last=sel[sel.length-1];if(!last||(last.r===r&&last.c===c))return;
if(sel.length>1&&sel[sel.length-2].r===r&&sel[sel.length-2].c===c){setSel(sel.slice(0,-1));return}
var dr=r-last.r,dc=c-last.c,ds=sel.length===1?dirs:[dir],d=null,k=0;
ds.forEach(function(x){for(var n=1;n<=size;n++)if(x[0]*n===dr&&x[1]*n===dc){d=x;k=n}});
if(!d)return;
for(var n=1;n<=k;n++){setSel(sel.concat({r:last.r+d[0]*n,c:last.c+d[1]*n}));dir=d;check();if(!sel.length)return}}
b.onpointerdown=function(e){var i=idx(e.target);if(i<0)return;g={i:i,drag:false};if(e.preventDefault)e.preventDefault()};
b.onpointermove=function(e){
if(!g)return;var i=idx(document.elementFromPoint(e.clientX,e.clientY));if(i<0)return;
if(!g.drag){if(i===g.i)return;g.drag=true;setSel([{r:Math.floor(g.i/size),c:g.i%size}])}
extend(Math.floor(i/size),i%size)};
function up(){
if(!g)return;var d=g;g=null;
if(d.drag){if(sel.length){setSel([]);m.textContent=L.caca_again}}
else click(Math.floor(d.i/size),d.i%size)}
if(document.addEventListener){document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up)}else b.onpointerup=up;
b.onclick=function(e){if(e.detail===0){var i=idx(e.target);if(i>=0)click(Math.floor(i/size),i%size)}};
cl.onclick=function(){setSel([]);m.textContent=L.caca_start};
nx.onclick=round;
document.querySelectorAll('[data-n]').forEach(function(x){x.onclick=function(){
lvl=+x.dataset.n;document.querySelectorAll('[data-n]').forEach(function(y){y.setAttribute('aria-pressed',y===x)});round()}});
document.querySelector('[data-n="1"]').setAttribute('aria-pressed',true);
round();
})();
