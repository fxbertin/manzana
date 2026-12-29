(function(){
var FIG=['🍎','🍌','🍇','🌻','🐶','🐱','🐟','⭐','🏠','🚗'];
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
// figuras sem repetição na corrente: há sempre uma única peça que encaixa
function make(n){var v=shuffle(FIG.slice()).slice(0,n+2),hand=[];
for(var i=1;i<=n;i++){var p=[v[i],v[i+1]];if(Math.random()<.5)p.reverse();hand.push(p)}
return{start:[v[0],v[1]],hand:shuffle(hand)}}
if(typeof module!=='undefined'){module.exports=make;return}
var L=Mz.L,d=document,b=d.getElementById('board'),o=d.getElementById('opts'),m=d.getElementById('msg'),nx=d.getElementById('next');
var n=4,g,chain;
function piece(tag,p){var x=d.createElement(tag);x.className='domino';x.innerHTML='<span>'+p[0]+'</span><span>'+p[1]+'</span>';return x}
function end(){return chain[chain.length-1][1]}
function draw(){
b.className='';b.innerHTML='';var c=d.createElement('div');c.className='corrente';
chain.forEach(function(p){c.appendChild(piece('div',p))});
if(g.hand.length){var q=d.createElement('div');q.className='domino vaga';q.innerHTML='<span>'+end()+'</span><span>?</span>';c.appendChild(q)}
b.appendChild(c);o.innerHTML='';
g.hand.forEach(function(p){var x=piece('button',p);x.onclick=function(){
var i=p.indexOf(end());if(i<0){m.textContent=L.domino_again.replace('{f}',end());return}
chain.push(i?[p[1],p[0]]:p);g.hand.splice(g.hand.indexOf(p),1);draw();
Mz.win(!g.hand.length);m.textContent=g.hand.length?L.right:L.domino_done;nx.hidden=g.hand.length>0};o.appendChild(x)})}
function round(){g=make(n);chain=[g.start];draw();nx.hidden=true;m.textContent='';Mz.touch()}
nx.onclick=round;
d.querySelectorAll('[data-n]').forEach(function(x){x.onclick=function(){n=+x.dataset.n;d.querySelectorAll('[data-n]').forEach(function(y){y.setAttribute('aria-pressed',y===x)});round()}});
d.querySelector('[data-n="4"]').setAttribute('aria-pressed',true);round();
})();
