(function(){
var L=Mz.L,b=document.getElementById('board'),op=document.getElementById('opts'),m=document.getElementById('msg'),nx=document.getElementById('next');
var lvl=1,hits=0,rounds=0,cur;
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function rnd(a,z){return a+Math.floor(Math.random()*(z-a+1))}
function pick(a){return a[rnd(0,a.length-1)]}
function fmt(h,mi){return h+':'+('0'+mi).slice(-2)}
function score(){return L.score.replace('{a}',hits).replace('{b}',rounds)}
function pt(a,r){var x=100+r*Math.sin(a*Math.PI/180),y=100-r*Math.cos(a*Math.PI/180);return[x.toFixed(1),y.toFixed(1)]}
function clock(h,mi){
var s='<svg viewBox="0 0 200 200" role="img" aria-label="'+L.hora_q+'" style="width:min(100%,18rem)"><circle cx="100" cy="100" r="96" fill="#fff" stroke="#0a4452" stroke-width="5"/>';
for(var i=1;i<=12;i++){var p=pt(i*30,76);s+='<text x="'+p[0]+'" y="'+p[1]+'" text-anchor="middle" dominant-baseline="central" font-size="22" font-weight="700" fill="#16212b">'+i+'</text>'}
var a=pt((h%12+mi/60)*30,50),c=pt(mi*6,74);
s+='<line x1="100" y1="100" x2="'+a[0]+'" y2="'+a[1]+'" stroke="#0a4452" stroke-width="9" stroke-linecap="round"/><line x1="100" y1="100" x2="'+c[0]+'" y2="'+c[1]+'" stroke="#c25e00" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="100" r="6" fill="#16212b"/></svg>';
return s}
function round(){
var h=rnd(1,12),mi=lvl==1?0:lvl==2?pick([0,15,30,45]):rnd(0,11)*5,ok=fmt(h,mi),cand=[];
function add(hh,mm){hh=((hh+11)%12+12)%12+1;mm=(mm+60)%60;var t=fmt(hh,mm);if(t!==ok&&cand.indexOf(t)<0)cand.push(t)}
add(mi===0?12:mi/5,(h*5)%60);add(h+1,mi);add(h-1,mi);add(h,mi+30);add(h,mi+15);add(h,mi-15);add(h+2,mi);add(h-2,mi);
cur={ok:ok};b.className='clock';b.innerHTML=clock(h,mi);op.innerHTML='';
shuffle([ok].concat(shuffle(cand).slice(0,3))).forEach(function(v){var x=document.createElement('button');x.className='opt amt';x.textContent=v;x.onclick=function(){answer(v)};op.appendChild(x)});
m.textContent=L.hora_q;nx.hidden=true;Mz.touch()}
function answer(v){
rounds++;var good=v===cur.ok;if(good)hits++;
[].forEach.call(op.children,function(x){x.disabled=true;if(x.textContent===cur.ok)x.classList.add('ok')});
Mz.win(good);m.textContent=(good?L.right:L.seq_wrong)+' '+score()+'\n'+L.hora_is.replace('{t}',cur.ok);nx.hidden=false;nx.focus()}
nx.onclick=round;
document.querySelectorAll('[data-n]').forEach(function(x){x.onclick=function(){
lvl=+x.dataset.n;hits=rounds=0;document.querySelectorAll('[data-n]').forEach(function(y){y.setAttribute('aria-pressed',y===x)});round()}});
document.querySelector('[data-n="1"]').setAttribute('aria-pressed',true);
round();
})();
