(function(){
var L=Mz.L,d=document,$=function(i){return d.getElementById(i)};
var b=$('board'),op=$('opts'),m=$('msg'),nx=$('next'),cl=$('clear'),list=$('clues');
var COLS=8,ROWS=10,n=4,words,cells,sel,pool,won;
var ALL=L.xw.split('|').map(function(s){var i=s.indexOf(':');return{w:s.slice(0,i).normalize('NFD').replace(/[\u0300-\u036f]/g,''),c:s.slice(i+1)}});
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function el(tag,cls,text){var e=d.createElement(tag);e.className=cls||'';if(text)e.textContent=text;return e}
function build(){
var g={},placed=[],box=null;
function at(r,c){return g[r+','+c]}
function fit(w,r,c,down){
var dr=down?1:0,dc=down?0:1,cross=0;
if(at(r-dr,c-dc)||at(r+dr*w.length,c+dc*w.length))return null;
for(var i=0;i<w.length;i++){var y=r+dr*i,x=c+dc*i,v=at(y,x);
if(v){if(v.ch!==w[i]||v.dir[down?1:0])return null;cross++}else if(at(y+dc,x+dr)||at(y-dc,x-dr))return null}
var nb=box?[Math.min(box[0],r),Math.min(box[1],c),Math.max(box[2],r+dr*(w.length-1)),Math.max(box[3],c+dc*(w.length-1))]:[r,c,r+dr*(w.length-1),c+dc*(w.length-1)];
if(nb[2]-nb[0]>=ROWS||nb[3]-nb[1]>=COLS||(placed.length&&!cross))return null;
return nb}
function put(e,r,c,down,nb){
box=nb;placed.push({w:e.w,c:e.c,r:r,col:c,down:down});
for(var i=0;i<e.w.length;i++){var k=(r+(down?i:0))+','+(c+(down?0:i));g[k]=g[k]||{ch:e.w[i],dir:[0,0]};g[k].dir[down?1:0]=1}}
Mz.fresh('cross',ALL,function(x){return x.w}).forEach(function(e){
if(placed.length>=n||e.w.length>COLS)return;
if(!placed.length){put(e,0,0,false,fit(e.w,0,0,false));return}
var opts=[];
Object.keys(g).forEach(function(k){var p=k.split(','),v=g[k];
for(var i=0;i<e.w.length;i++)if(e.w[i]===v.ch)[false,true].forEach(function(down){
var r=+p[0]-(down?i:0),c=+p[1]-(down?0:i),nb=fit(e.w,r,c,down);if(nb)opts.push([r,c,down,nb])})});
if(opts.length){var o=shuffle(opts)[0];put(e,o[0],o[1],o[2],o[3])}});
placed.forEach(function(p){Mz.used('cross',p.w)});
return{placed:placed,box:box}}
function round(){
var x,t=0;do{x=build()}while(x.placed.length<n&&t++<300);
cells={};won=false;
words=x.placed.map(function(p){p.r-=x.box[0];p.col-=x.box[1];return p}).sort(function(a,z){return a.r-z.r||a.col-z.col});
var num=0,starts={};
words.forEach(function(w){var k=w.r+','+w.col;w.num=starts[k]||(starts[k]=++num);w.done=false;
w.keys=w.w.split('').map(function(ch,i){var y=w.r+(w.down?i:0),z=w.col+(w.down?0:i),q=y+','+z;cells[q]=cells[q]||{ch:ch,r:y,c:z,v:'',lock:false};return q})});
words.forEach(function(w){cells[w.keys[0]].num=w.num});
b.className='xw';b.style.setProperty('--c',x.box[3]-x.box[1]+1);
m.textContent='';nx.hidden=true;cl.hidden=false;select(words[0]);Mz.touch()}
function select(w){
sel=w;
var need=w.keys.filter(function(k){return !cells[k].lock}).map(function(k){return cells[k].ch});
var extra=[0,2,4][n/2-2],A='ABCDEFGHIJLMNOPRSTUV';
var spare=shuffle(A.split('').filter(function(c){return sel.w.indexOf(c)<0}));
need=need.concat(spare.slice(0,extra));
pool=shuffle(need).map(function(ch){return{ch:ch,at:null}});
w.keys.forEach(function(k){if(!cells[k].lock)cells[k].v=''});
draw()}
function cursor(){return sel.keys.filter(function(k){return !cells[k].v})[0]}
function draw(){
var cur=sel.done?null:cursor();
b.innerHTML='';
Object.keys(cells).forEach(function(k){var c=cells[k],e=el('button',(sel.keys.indexOf(k)>=0?'sel ':'')+(c.lock?'ok ':'')+(k===cur?'cur':''),c.v);
e.style.gridRow=c.r+1;e.style.gridColumn=c.c+1;
if(c.num)e.appendChild(el('small','',String(c.num)));
e.onclick=function(){var ws=words.filter(function(w){return w.keys.indexOf(k)>=0});select(ws[(ws.indexOf(sel)+1)%ws.length])};b.appendChild(e)});
op.innerHTML='';
if(!won){
var p=el('p','msg',sel.num+'. '+sel.c+' ('+sel.w.length+')');p.style.width='100%';op.appendChild(p);
if(!sel.done){
// um botão por letra: letra repetida aceita novos toques até completar a quantidade da palavra
pool.forEach(function(t,i){if(pool.findIndex(function(o){return o.ch===t.ch})!==i)return;
var l=pool.filter(function(o){return o.ch===t.ch&&!o.at})[0],e=el('button','opt',t.ch);e.disabled=!l;e.onclick=function(){var k=cursor();if(!k||!l)return;cells[k].v=l.ch;l.at=k;check()};op.appendChild(e)});
var h=el('button','',L.cross_hint);h.onclick=hint;op.appendChild(h)}}
list.innerHTML='';
[false,true].forEach(function(down){list.appendChild(el('h3','',down?L.cross_down:L.cross_across));
words.filter(function(w){return w.down===down}).forEach(function(w){var e=el('button',w.done?'done':'',w.num+'. '+w.c);e.setAttribute('aria-pressed',w===sel);e.onclick=function(){select(w)};list.appendChild(e)})})}
function hint(){
var k=sel.keys.filter(function(k){return cells[k].v!==cells[k].ch})[0];if(!k)return;
cells[k].v=cells[k].ch;cells[k].lock=true;
var keep=sel.keys.map(function(q){return cells[q].lock});
sel.keys.forEach(function(q,i){if(!keep[i])cells[q].v=''});
select(sel);check()}
function check(){
var msg='';
words.forEach(function(w){if(!w.done&&w.keys.every(function(k){return cells[k].v===cells[k].ch})){w.done=true;w.keys.forEach(function(k){cells[k].lock=true});msg=L.cross_word}});
if(words.every(function(w){return w.done})){won=true;cl.hidden=true;nx.hidden=false;Mz.win(true);m.textContent=L.cross_done;draw();nx.focus();return}
if(sel.done){select(words.filter(function(w){return !w.done})[0])}
else{if(!cursor())msg=L.cross_again;draw()}
m.textContent=msg}
cl.onclick=function(){if(won||sel.done)return;m.textContent='';select(sel)};
nx.onclick=round;
d.querySelectorAll('[data-n]').forEach(function(x){x.onclick=function(){n=+x.dataset.n;d.querySelectorAll('[data-n]').forEach(function(y){y.setAttribute('aria-pressed',y===x)});round()}});
d.querySelector('[data-n="4"]').setAttribute('aria-pressed',true);
round();
})();
