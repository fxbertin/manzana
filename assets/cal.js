(function(){
var L=Mz.L,d=document,b=d.getElementById('board'),o=d.getElementById('opts'),m=d.getElementById('msg'),nx=d.getElementById('next');
var lvl=1,hits=0,rounds=0,miss,done;
function rnd(a,z){return a+Math.floor(Math.random()*(z-a+1))}
function mod(n){return (n%7+7)%7}
function make(l){
var days=L.cal_days.split(','),t=rnd(0,6),q,ans,all=[],head='';
if(l<3){var n=l==1?[-1,1,2][rnd(0,2)]:(rnd(0,3)?rnd(3,6):-rnd(2,4));
q=(n==-1?L.cal_yest:n==1?L.cal_tom:n==2?L.cal_after:n>0?L.cal_in:L.cal_ago).replace('{n}',Math.abs(n));
ans=days[mod(t+n)];q=L.cal_today.replace('{d}',days[t])+' '+q;all=days}
else{var first=rnd(0,6),day=rnd(2,16),k=[3,5,7,10,14][rnd(0,4)];t=mod(first+day-1);ans=String(day+k);
q=L.cal_today3.replace('{d}',days[t]).replace('{a}',day)+' '+L.cal_appt.replace('{n}',k);
head='<table class="cal"><tr>'+days.map(function(x){return '<th>'+x.slice(0,3)+'</th>'}).join('')+'</tr><tr>'+new Array(first+1).join('<td></td>');
for(var i=1;i<=30;i++)head+=(i>1&&(first+i-1)%7==0?'</tr><tr>':'')+'<td'+(i==day?' class="hoje"':'')+'>'+i+'</td>';
head+='</tr></table>';for(i=1;i<=30;i++)all.push(String(i))}
var set=[ans];while(set.length<(l==1?3:4)){var c=l<3?all[rnd(0,6)]:String(Math.max(1,Math.min(30,+ans+rnd(-4,4))));if(set.indexOf(c)<0)set.push(c)}
set.sort(function(x,y){return all.indexOf(x)-all.indexOf(y)});
return{q:q,ans:ans,opts:set,head:head}}
function round(){
var r=make(lvl);miss=done=false;b.className='';b.innerHTML='<p class="frase" id="calq">'+r.q+'</p><div class="row"><button id="ler">🔊 '+L.listen+'</button></div>'+r.head;
d.getElementById('ler').onclick=function(){Mz.speak(r.q)};o.innerHTML='';
r.opts.forEach(function(v){var x=d.createElement('button');x.className='opt txt';x.textContent=v;x.onclick=function(){
if(done)return;if(v===r.ans){done=true;rounds++;if(!miss)hits++;x.classList.add('ok');Mz.win(true);m.textContent=L.right+' '+L.score.replace('{a}',hits).replace('{b}',rounds);nx.hidden=false}
else{miss=true;x.disabled=true;m.textContent=L.cal_again}};o.appendChild(x)});
nx.hidden=true;m.textContent='';Mz.touch()}
nx.onclick=round;
d.querySelectorAll('[data-n]').forEach(function(x){x.onclick=function(){lvl=+x.dataset.n;hits=rounds=0;d.querySelectorAll('[data-n]').forEach(function(y){y.setAttribute('aria-pressed',y===x)});round()}});
d.querySelector('[data-n="1"]').setAttribute('aria-pressed',true);round();
})();
