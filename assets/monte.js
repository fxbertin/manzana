(function(){
var L=Mz.L,d=document,$=function(i){return d.getElementById(i)};
var b=$('board'),op=$('opts'),m=$('msg'),nx=$('next'),cl=$('clear'),list=$('words');
var n=4,idx=-1,letters,words,found,ans,done,bonus,extra={};
function key(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase()}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
var SETS=L.sets.split('|').map(function(s){var p=s.split(':'),base=key(p[0]),w={};
p[1].split(',').forEach(function(x){var k=key(x);
if(k.length>2&&k.split('').every(function(c){return base.indexOf(c)>=0}))w[k]=x.toUpperCase()});
return{base:base,words:w}});
function round(){
var i=Mz.fresh('monte',SETS.map(function(_,j){return j}).filter(function(j){return Object.keys(SETS[j].words).length>=n}))[0];Mz.used('monte',i);idx=i;
words=SETS[i].words;letters=shuffle(SETS[i].base.split('').filter(function(c,j,a){return a.indexOf(c)===j}));found=[];bonus=[];ans=[];extra={};((window.BONUS||{})[L.lang.slice(0,2)]||{})[SETS[i].base]?.split('|').forEach(function(x){extra[key(x)]=x.toUpperCase()});done=false;nx.hidden=true;m.textContent='';draw();Mz.touch()}
function draw(){
b.className='';b.innerHTML='';var p=d.createElement('p');p.className='msg';p.textContent=L.monte_q.replace('{a}',Math.min(found.length,n)).replace('{b}',n);b.appendChild(p);
var w=d.createElement('p');w.className='frase';w.textContent=ans.map(function(i){return letters[i]}).join(' ')||'…';b.appendChild(w);
op.innerHTML='';
letters.forEach(function(ch,i){var x=d.createElement('button');x.className='opt';x.textContent=ch;x.onclick=function(){ans.push(i);m.textContent='';draw()};op.appendChild(x)});
var ok=d.createElement('button');ok.textContent='✔ '+L.monte_check;ok.disabled=ans.length<3;ok.onclick=check;op.appendChild(ok);
list.innerHTML='';found.forEach(function(k){var li=d.createElement('li');li.textContent=words[k];list.appendChild(li)});
bonus.forEach(function(k){var li=d.createElement('li');li.className='bonus';li.textContent='⭐ '+extra[k];list.appendChild(li)})}
function check(){
var k=ans.map(function(i){return letters[i]}).join('');ans=[];
if(found.indexOf(k)>=0||bonus.indexOf(k)>=0)m.textContent=L.monte_rep;
else if(words.hasOwnProperty(k)){found.push(k);var fim=!done&&found.length>=n;if(fim){done=true;Mz.win(true);nx.hidden=false}m.textContent=fim?L.monte_done:L.monte_yes}
else if(extra.hasOwnProperty(k)){bonus.push(k);m.textContent=L.monte_bonus.replace('{p}',extra[k])}
else m.textContent=L.monte_no;
draw()}
cl.onclick=function(){ans=[];draw()};nx.onclick=round;
d.querySelectorAll('[data-n]').forEach(function(x){x.onclick=function(){n=+x.dataset.n;d.querySelectorAll('[data-n]').forEach(function(y){y.setAttribute('aria-pressed',y===x)});round()}});
d.querySelector('[data-n="4"]').setAttribute('aria-pressed',true);
round();
})();
