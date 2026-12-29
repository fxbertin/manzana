(function(){
// casas numeradas 0..n*n-1; links[c] = casas vizinhas sem parede
function make(n){var links=[],seen=[true],st=[0];for(var i=0;i<n*n;i++)links.push([]);
while(st.length){var c=st[st.length-1],x=c%n,v=[];if(x>0)v.push(c-1);if(x<n-1)v.push(c+1);if(c>=n)v.push(c-n);if(c<n*n-n)v.push(c+n);
v=v.filter(function(a){return !seen[a]});if(!v.length){st.pop();continue}
var a=v[Math.floor(Math.random()*v.length)];seen[a]=true;links[c].push(a);links[a].push(c);st.push(a)}return links}
// anda em linha reta até a casa tocada, se não houver parede
function line(links,n,from,to){var dx=to%n-from%n,dy=Math.floor(to/n)-Math.floor(from/n);if(from===to||(dx&&dy))return[];
var s=dx?(dx>0?1:-1):(dy>0?n:-n),out=[],c=from;while(c!==to){if(links[c].indexOf(c+s)<0)return[];c+=s;out.push(c)}return out}
function solve(links,from,to,prev){if(from===to)return[from];for(var i=0;i<links[from].length;i++){var a=links[from][i];if(a===prev)continue;var r=solve(links,a,to,from);if(r){r.unshift(from);return r}}return null}
if(typeof module!=='undefined'){module.exports={make:make,line:line,solve:solve};return}
var L=Mz.L,d=document,b=d.getElementById('board'),o=d.getElementById('opts'),m=d.getElementById('msg'),nx=d.getElementById('next');
var lvl=1,n=5,links,path;
function at(){return path[path.length-1]}
function X(c){return c%n*10+5}function Y(c){return Math.floor(c/n)*10+5}
function draw(){var w=n*10,s='<rect width="'+w+'" height="'+w+'" fill="#fff"/>',p='';
for(var c=0;c<n*n;c++){var x=c%n*10,y=Math.floor(c/n)*10;
if(c%n<n-1&&links[c].indexOf(c+1)<0)p+='M'+(x+10)+' '+y+'v10';
if(c<n*n-n&&links[c].indexOf(c+n)<0)p+='M'+x+' '+(y+10)+'h10'}
s+='<polyline points="'+path.map(function(c){return X(c)+','+Y(c)}).join(' ')+'" fill="none" stroke="#f2b705" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
s+='<path d="'+p+'M0 0h'+w+'v'+w+'h-'+w+'Z" fill="none" stroke="#16212b" stroke-width="1.2" stroke-linecap="round"/>';
function emo(c,e){return '<text x="'+X(c)+'" y="'+(Y(c)+2.5)+'" font-size="7" text-anchor="middle">'+e+'</text>'}
if(at()!==n*n-1)s+=emo(n*n-1,'🏠');s+=emo(at(),'🐶');
b.firstChild.setAttribute('viewBox','-1 -1 '+(w+2)+' '+(w+2));b.firstChild.innerHTML=s}
function step(c){var i=path.indexOf(c);if(i>=0)path.length=i+1;else path.push(c)}
function move(to){if(at()===n*n-1)return;var r=line(links,n,at(),to);if(!r.length){m.textContent=L.lab_wall;return}
r.forEach(step);draw();var end=at()===n*n-1;Mz.win(end);m.textContent=end?L.lab_done:'';nx.hidden=!end;o.hidden=end}
function round(){n=[5,7,9][lvl-1];links=make(n);path=[0];b.className='lab';b.innerHTML='<svg role="img" aria-label="'+L.lab_name+'"></svg>';
b.firstChild.onclick=function(e){var r=this.getBoundingClientRect(),w=n*10+2;
var x=Math.floor(((e.clientX-r.left)*w/r.width-1)/10),y=Math.floor(((e.clientY-r.top)*w/r.height-1)/10);
if(x>=0&&y>=0&&x<n&&y<n)move(y*n+x)};
o.hidden=false;o.innerHTML='<button>💡 '+L.lab_hint+'</button>';o.firstChild.onclick=function(){if(at()!==n*n-1)move(solve(links,at(),n*n-1)[1])};
draw();nx.hidden=true;m.textContent='';Mz.touch()}
nx.onclick=round;
d.addEventListener('keydown',function(e){var s={ArrowLeft:-1,ArrowRight:1,ArrowUp:-n,ArrowDown:n}[e.key];if(s){e.preventDefault();if(links[at()].indexOf(at()+s)>=0)move(at()+s)}});
d.querySelectorAll('[data-n]').forEach(function(x){x.onclick=function(){lvl=+x.dataset.n;d.querySelectorAll('[data-n]').forEach(function(y){y.setAttribute('aria-pressed',y===x)});round()}});
d.querySelector('[data-n="1"]').setAttribute('aria-pressed',true);round();
})();
