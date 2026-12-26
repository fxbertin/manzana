(function(){
function R(x,y,w,h,c){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>'}
function C(x,y,r,c){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'}
function P(p,c){return '<path d="'+p+'" fill="'+c+'"/>'}
function cloud(x,y){return C(x,y,14,'#fff')+C(x+17,y-7,17,'#fff')+C(x+35,y,13,'#fff')}
function flower(x,y,c){return R(x-2,y,4,24,'#256d2b')+C(x-8,y,7,c)+C(x+8,y,7,c)+C(x,y-8,7,c)+C(x,y+8,7,c)+C(x,y,5,'#fff')}
function bird(x,y){return '<path d="M'+(x-16)+' '+y+'q8-12 16 0q8-12 16 0" fill="none" stroke="#16212b" stroke-width="4"/>'}
// cada item: [x, y, normal, diferente]; a ordem é a ordem de desenho
var SCENES=[{bg:R(0,0,320,240,'#bfe3f5')+R(0,170,320,70,'#7fbf5a'),items:[
[40,40,C(40,40,24,'#f2b705'),C(40,40,13,'#f2b705')],
[132,38,cloud(115,40),''],
[232,36,bird(232,36),''],
[205,85,R(196,72,18,34,'#7a4a2b'),''],
[158,98,P('M95 125L158 72L222 125Z','#b83227'),P('M95 125L158 72L222 125Z','#2456a6')],
[128,150,R(105,125,108,75,'#f7e3b5')+R(116,138,26,26,'#2b4f66')+R(128,138,3,26,'#fff')+R(116,150,26,3,'#fff'),R(105,125,108,75,'#f7e3b5')+R(116,138,26,26,'#2b4f66')],
[178,172,R(164,148,30,52,'#8a5a33')+C(188,175,4,'#ffd84a'),R(164,148,30,52,'#8a5a33')],
[272,105,R(264,130,15,62,'#7a4a2b')+C(272,105,38,'#2f8a3a'),R(264,130,15,62,'#7a4a2b')+C(272,113,28,'#2f8a3a')],
[290,115,C(290,115,7,'#d62828'),''],
[35,195,flower(35,195,'#d62828'),flower(35,195,'#7b2cbf')],
[78,205,flower(78,205,'#e85d04'),''],
[245,208,R(228,200,6,28,'#fff')+R(246,200,6,28,'#fff')+R(264,200,6,28,'#fff')+R(224,208,50,5,'#fff'),R(228,200,6,28,'#fff')+R(264,200,6,28,'#fff')+R(224,208,50,5,'#fff')]]},
{bg:R(0,0,320,240,'#cdeafa')+R(0,120,320,70,'#2a7fb8')+R(0,185,320,55,'#eed59a'),items:[
[278,35,C(278,35,23,'#f2b705'),''],
[55,40,cloud(38,42),''],
[160,45,bird(160,45),''],
[110,85,P('M108 55V125H65Z','#fff'),P('M108 80V125H80Z','#fff')],
[135,92,P('M115 65V125H155Z','#d62828'),P('M115 65V125H155Z','#2f8a3a')],
[108,140,P('M55 128H165L145 150H75Z','#7a4a2b'),P('M55 128H165L145 150H75Z','#16212b')],
[245,155,P('M220 155q25-22 45 0q-20 22-45 0M262 155l18-14v28Z','#e85d04'),''],
[65,180,P('M25 190q40-60 80 0Z','#d62828'),P('M25 190q40-60 80 0Z','#7b2cbf')],
[65,218,R(63,190,5,42,'#7a4a2b'),''],
[160,212,C(160,212,17,'#d62828')+R(143,209,34,6,'#fff'),C(160,212,17,'#d62828')],
[235,215,P('M215 208h40l-6 26h-28Z','#2456a6')+'<path d="M217 208q18-26 36 0" fill="none" stroke="#16212b" stroke-width="3"/>',P('M215 208h40l-6 26h-28Z','#2456a6')],
[295,212,P('M295 196l5 11 12 1-9 8 3 12-11-7-11 7 3-12-9-8 12-1Z','#e85d04'),'']]}];
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function pick(s,n){var out=[];shuffle(s.items.map(function(_,i){return i})).forEach(function(i){var p=s.items[i];
if(out.length<n&&out.every(function(j){var q=s.items[j];return Math.hypot(p[0]-q[0],p[1]-q[1])>=30}))out.push(i)});return out}
function svg(s,diff,found){return s.bg+s.items.map(function(p,i){return p[diff.indexOf(i)>=0?3:2]}).join('')+found.map(function(i){var p=s.items[i];return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="24" fill="none" stroke="#16212b" stroke-width="7"/><circle cx="'+p[0]+'" cy="'+p[1]+'" r="24" fill="none" stroke="#ffe600" stroke-width="4"/>'}).join('')}
function near(s,diff,found,x,y){var best=-1,bd=38;diff.forEach(function(i){var p=s.items[i],h=Math.hypot(p[0]-x,p[1]-y);if(found.indexOf(i)<0&&h<bd){best=i;bd=h}});return best}
if(typeof module!=='undefined'){module.exports={SCENES:SCENES,pick:pick,svg:svg,near:near};return}
var L=Mz.L,d=document,b=d.getElementById('board'),o=d.getElementById('opts'),m=d.getElementById('msg'),nx=d.getElementById('next');
var n=3,si=Math.floor(Math.random()*2),s,diff,found;
function draw(){var v=b.querySelectorAll('svg');v[0].innerHTML=svg(s,[],found);v[1].innerHTML=svg(s,diff,found)}
function left(){m.textContent=found.length===diff.length?L.erros_done:L.erros_count.replace('{a}',found.length).replace('{b}',diff.length);nx.hidden=found.length<diff.length;o.hidden=!nx.hidden}
function tap(e){var r=e.currentTarget.getBoundingClientRect(),i=near(s,diff,found,(e.clientX-r.left)*320/r.width,(e.clientY-r.top)*240/r.height);
if(i<0){if(found.length<diff.length)m.textContent=L.erros_miss;return}found.push(i);draw();left()}
function round(){s=SCENES[si++%2];diff=pick(s,n);found=[];b.className='erros';
b.innerHTML=['A','B'].map(function(k){return '<svg viewBox="0 0 320 240" role="img" aria-label="'+L.erros_pic+' '+k+'"></svg>'}).join('');
[].forEach.call(b.children,function(v){v.onclick=tap});
o.innerHTML='<button>💡 '+L.erros_hint+'</button>';o.firstChild.onclick=function(){var i=diff.filter(function(i){return found.indexOf(i)<0})[0];if(i!==undefined){found.push(i);draw();left()}};
draw();left();Mz.touch()}
nx.onclick=round;
d.querySelectorAll('[data-n]').forEach(function(x){x.onclick=function(){n=+x.dataset.n;d.querySelectorAll('[data-n]').forEach(function(y){y.setAttribute('aria-pressed',y===x)});round()}});
d.querySelector('[data-n="3"]').setAttribute('aria-pressed',true);round();
})();
