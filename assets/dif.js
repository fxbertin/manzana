(function(){
var L=Mz.L,b=document.getElementById('board'),m=document.getElementById('msg'),nx=document.getElementById('next');
var ALL=['🍎','🍌','🍇','🍓','🍊','🍐','🍒','🍋','🐟','⭐','🌙','☀️','❤️','🔔','🎈','🔑','🍞','🌻','🚲','⚽'];
var SIM=[['🍎','🍅'],['🐶','🐺'],['🌹','🌷'],['🍊','🍑'],['🐢','🐊'],['😀','😃'],['🐭','🐹'],['🌕','🌝'],['🐻','🐨'],['🐵','🐒']];
var lvl=1,hits=0,rounds=0,oddIdx,miss,done;
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function rnd(a,z){return a+Math.floor(Math.random()*(z-a+1))}
function score(){return L.score.replace('{a}',hits).replace('{b}',rounds)}
function round(){
var size=lvl+2,cells=size*size,pair=lvl==1?shuffle(ALL.slice()).slice(0,2):shuffle(SIM[rnd(0,SIM.length-1)].slice());
oddIdx=rnd(0,cells-1);miss=done=false;
b.className='board';b.setAttribute('data-s',size);b.style.setProperty('--c',size);b.innerHTML='';
for(var i=0;i<cells;i++)(function(i){var x=document.createElement('button');x.className='pick';x.textContent=i===oddIdx?pair[1]:pair[0];x.onclick=function(){click(i,x)};b.appendChild(x)})(i);
nx.hidden=true;m.textContent='';Mz.touch()}
function click(i,x){
if(done)return;
if(i===oddIdx){done=true;rounds++;if(!miss)hits++;x.classList.add('ok');[].forEach.call(b.children,function(y){y.disabled=true});Mz.win(true);m.textContent=L.right+' '+score();nx.hidden=false;nx.focus()}
else{miss=true;x.disabled=true;x.classList.add('no');m.textContent=L.dif_again}}
nx.onclick=round;
document.querySelectorAll('[data-n]').forEach(function(x){x.onclick=function(){
lvl=+x.dataset.n;hits=rounds=0;document.querySelectorAll('[data-n]').forEach(function(y){y.setAttribute('aria-pressed',y===x)});round()}});
document.querySelector('[data-n="1"]').setAttribute('aria-pressed',true);
round();
})();
