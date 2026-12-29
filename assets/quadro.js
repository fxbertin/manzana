(function(){
var L=Mz.L,d=document,$=function(i){return d.getElementById(i)};
var b=$('board'),op=$('opts'),m=$('msg'),nx=$('next');
var COL=['#1565c0','#e65100','#7b1fa2'],lvl=1,cells,right;
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function shape(s,x,y,r,c){
if(s===0)return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
if(s===1)return '<rect x="'+(x-r)+'" y="'+(y-r)+'" width="'+2*r+'" height="'+2*r+'" fill="'+c+'"/>';
return '<path d="M'+x+' '+(y-r)+'L'+(x+r)+' '+(y+r)+'H'+(x-r)+'Z" fill="'+c+'"/>'}
function svg(f){
var n=f[2],pos=[[[50,50]],[[28,50],[72,50]],[[50,27],[27,73],[73,73]]][n-1],r=n===1?28:18;
return '<svg viewBox="0 0 100 100" aria-hidden="true">'+pos.map(function(p){return shape(f[0],p[0],p[1],r,COL[f[1]])}).join('')+'</svg>'}
function round(){
var R=shuffle([0,1,2]),C=shuffle([0,1,2]),S=shuffle([0,1,2]),K=shuffle([0,1,2]),N=shuffle([1,2,3]);
cells=[];
R.forEach(function(r){C.forEach(function(c){
if(lvl===1)cells.push([S[r],K[c],1]);
else cells.push([S[(r+c)%3],K[(r+2*c)%3],lvl===3?N[c]:1])})});
right=cells[8];
var near=[];
for(var i=0;i<(lvl===3?3:2);i++)[0,1,2].forEach(function(v){var f=right.slice();f[i]=i===2?v+1:v;if(f[i]!==right[i])near.push(f)});
if(lvl<3){var f=right.slice();f[0]=(f[0]+1)%3;f[1]=(f[1]+1)%3;near.push(f)}
var opts=shuffle([right].concat(shuffle(near).slice(0,3)));
m.textContent=L.quadro_q;nx.hidden=true;draw(false);
op.innerHTML='';
opts.forEach(function(f){var x=d.createElement('button');x.className='opt fig';x.innerHTML=svg(f);
x.setAttribute('aria-label',String(opts.indexOf(f)+1));
x.onclick=function(){
if(f!==right){x.disabled=true;m.textContent=L.quadro_no;return}
[].forEach.call(op.children,function(y){y.disabled=true});x.classList.add('ok');draw(true);Mz.win(true);m.textContent=L.quadro_yes;nx.hidden=false;nx.focus()};
op.appendChild(x)});
Mz.touch()}
function draw(show){
b.className='quadro';b.innerHTML='';
cells.forEach(function(f,i){var e=d.createElement('div');if(i===8&&!show){e.className='q';e.textContent='?'}else e.innerHTML=svg(f);b.appendChild(e)})}
nx.onclick=round;
d.querySelectorAll('[data-n]').forEach(function(x){x.onclick=function(){lvl=+x.dataset.n;d.querySelectorAll('[data-n]').forEach(function(y){y.setAttribute('aria-pressed',y===x)});round()}});
d.querySelector('[data-n="1"]').setAttribute('aria-pressed',true);
round();
})();
