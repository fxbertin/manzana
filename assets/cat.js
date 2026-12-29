(function(){
var L=Mz.L,b=document.getElementById('board'),op=document.getElementById('opts'),m=document.getElementById('msg'),nx=document.getElementById('next');
var C={fruit:['🍎','🍌','🍇','🍓','🍊','🍐','🍒','🍋'],animal:['🐶','🐱','🐮','🐷','🐔','🐟','🐴','🐑'],vehicle:['🚗','🚌','🚲','✈️','🚂','🚢','🚜','🛵'],tool:['🔨','🔧','✂️','🔩','🔦','📏'],cloth:['👕','👖','🧦','🧣','🧤','🎩','👟','👗'],music:['🎸','🎺','🎻','🥁','🎹','🎷'],veg:['🥕','🌽','🍅','🥔','🍆','🥦'],home:['🛏️','🚪','📺','☎️','⏰','🔑'],sport:['⚽','🏀','🎾','🏐','🏈','⚾']};
var NEAR=[['fruit','veg'],['veg','fruit'],['tool','home'],['home','tool'],['cloth','home'],['animal','fruit'],['music','sport'],['vehicle','tool']];
var lvl=1,hits=0,rounds=0,cur;
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function score(){return L.score.replace('{a}',hits).replace('{b}',rounds)}
function round(){
var k=lvl+2,g,i,names=Object.keys(C);
if(lvl==3){var p=pick(NEAR);g=p[0];i=p[1]}else{g=pick(names.filter(function(x){return C[x].length>=k}));i=pick(names.filter(function(x){return x!==g}))}
var odd=pick(C[i]),items=shuffle(shuffle(C[g].slice()).slice(0,k).concat(odd));
cur={odd:odd,g:g,i:i};b.hidden=true;op.innerHTML='';
items.forEach(function(v){var x=document.createElement('button');x.className='opt';x.textContent=v;x.onclick=function(){answer(v)};op.appendChild(x)});
m.textContent=L.cat_q;nx.hidden=true;Mz.touch()}
function answer(v){
rounds++;var ok=v===cur.odd;if(ok)hits++;
[].forEach.call(op.children,function(x){x.disabled=true;if(x.textContent===cur.odd)x.classList.add('ok')});
Mz.win(ok);m.textContent=(ok?L.right:L.seq_wrong)+' '+score()+'\n'+L.cat_sum.replace('{g}',L.catnames[cur.g]).replace('{i}',L.catnames[cur.i]);nx.hidden=false;nx.focus()}
nx.onclick=round;
document.querySelectorAll('[data-n]').forEach(function(x){x.onclick=function(){
lvl=+x.dataset.n;hits=rounds=0;document.querySelectorAll('[data-n]').forEach(function(y){y.setAttribute('aria-pressed',y===x)});round()}});
document.querySelector('[data-n="1"]').setAttribute('aria-pressed',true);
round();
})();
