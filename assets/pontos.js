(function(){
var L=Mz.L,D=DESENHOS,b=document.getElementById('board'),m=document.getElementById('msg'),nx=document.getElementById('next');
var COL=['#cfe8e4','#ffe8a3','#f9d0cc','#d6e4f7','#e3f1c9'];
var lvl=1,cur,next,hint,done,last,col;
function rnd(a,z){return a+Math.floor(Math.random()*(z-a+1))}
function round(){
var list=D[lvl].filter(function(d){return d.id!==last});
cur=list[rnd(0,list.length-1)];last=cur.id;next=0;hint=false;done=false;col=COL[rnd(0,COL.length-1)];
m.textContent=L.pontos_q;nx.hidden=true;draw();Mz.touch()}
function draw(){
var p=cur.pts,n=p.length,md=1e9,i,j;
for(i=0;i<n;i++)for(j=i+1;j<n;j++)md=Math.min(md,Math.hypot(p[i][0]-p[j][0],p[i][1]-p[j][1]));
var r=Math.min(4.6,md*0.46),fs=(r*1.25).toFixed(1);
var s='<svg viewBox="0 0 100 100" role="img" aria-label="'+L.pontos_q+'" style="width:min(100%,26rem)"><rect width="100" height="100" rx="4" fill="#fff" stroke="#c9d8d3"/>';
if(done)s+='<polygon points="'+p.map(function(q){return q[0]+','+q[1]}).join(' ')+'" fill="'+col+'" stroke="#0a4452" stroke-width="1.6" stroke-linejoin="round"/>';
else for(i=1;i<next;i++)s+='<line x1="'+p[i-1][0]+'" y1="'+p[i-1][1]+'" x2="'+p[i][0]+'" y2="'+p[i][1]+'" stroke="#0a4452" stroke-width="1.6" stroke-linecap="round"/>';
for(i=0;i<n;i++){
var dn=i<next,nt=!done&&i===next&&(lvl===1||hint);
s+='<circle cx="'+p[i][0]+'" cy="'+p[i][1]+'" r="'+(nt?r*1.25:r).toFixed(1)+'" fill="'+(dn?'#0f5c6e':'#fff')+'" stroke="'+(nt?'#f2b705':'#0f5c6e')+'" stroke-width="'+(nt?1.8:0.9)+'"/>';
s+='<text x="'+p[i][0]+'" y="'+p[i][1]+'" text-anchor="middle" dominant-baseline="central" font-size="'+fs+'" font-weight="700" fill="'+(dn?'#fff':'#16212b')+'" pointer-events="none">'+(i+1)+'</text>'}
if(!done)for(i=0;i<n;i++)s+='<circle data-i="'+i+'" cx="'+p[i][0]+'" cy="'+p[i][1]+'" r="'+Math.max(r+1.5,4.5).toFixed(1)+'" fill="transparent"/>';
b.className='pontos';b.innerHTML=s+'</svg>'}
function tap(i){
if(done||i<next)return;
if(i===next){next++;hint=false;
if(next===cur.pts.length){done=true;Mz.win(true);m.textContent=L.pontos_done.replace('{n}',L.dnames[cur.id]);nx.hidden=false;nx.focus()}
else m.textContent=L.pontos_q;
draw()}
else{hint=true;m.textContent=L.pontos_hint.replace('{n}',next+1);draw()}}
b.onclick=function(e){var t=e.target,v=t&&t.getAttribute?t.getAttribute('data-i'):null;if(v!==null&&v!==undefined)tap(+v)};
nx.onclick=round;
document.querySelectorAll('[data-n]').forEach(function(x){x.onclick=function(){
lvl=+x.dataset.n;document.querySelectorAll('[data-n]').forEach(function(y){y.setAttribute('aria-pressed',y===x)});round()}});
document.querySelector('[data-n="1"]').setAttribute('aria-pressed',true);
round();
})();
