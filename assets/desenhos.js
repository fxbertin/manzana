var DESENHOS=(function(){
function sym(h){return h.concat(h.slice(1,-1).reverse().map(function(p){return[100-p[0],p[1]]}))}
function rd(a){return a.map(function(p){return[Math.round(p[0]*10)/10,Math.round(p[1]*10)/10]})}
function rad(n,f,cx,cy){var a=[];for(var i=0;i<n;i++){var t=i*2*Math.PI/n-Math.PI/2;a.push([cx+f(i,t)*Math.cos(t),cy+f(i,t)*Math.sin(t)])}return rd(a)}
function petals(n,k,base,amp){return rad(n,function(i,t){return base+amp*Math.cos(k*(t+Math.PI/2))},50,50)}
var heart=[];for(var i=0;i<12;i++){var t=i*2*Math.PI/12;heart.push([50+16*Math.pow(Math.sin(t),3)*2.6,40-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*2.6])}
var moon=[];for(var i=0;i<7;i++){var th=(100+i*160/6)*Math.PI/180;moon.push([55+40*Math.cos(th),50-40*Math.sin(th)])}
for(var i=1;i<=3;i++){var ph=(238.8+(121.2-238.8)*i/4)*Math.PI/180;moon.push([72+46.1*Math.cos(ph),50-46.1*Math.sin(ph)])}
return{
1:[
{id:'house',pts:[[20,90],[20,50],[50,20],[62,31],[62,18],[72,18],[72,41],[80,50],[80,90]]},
{id:'star',pts:rad(10,function(i){return i%2?19:46},50,54)},
{id:'heart',pts:rd(heart)},
{id:'fish',pts:[[12,50],[28,34],[50,26],[68,36],[78,46],[92,30],[88,50],[92,70],[78,54],[68,64],[50,74],[28,66]]},
{id:'boat',pts:[[22,84],[8,62],[44,62],[44,14],[90,52],[56,52],[56,62],[92,62],[78,84]]},
{id:'crown',pts:[[14,76],[14,34],[32,52],[50,24],[68,52],[86,34],[86,76]]},
{id:'moon',pts:rd(moon)}],
2:[
{id:'rocket',pts:sym([[50,8],[64,28],[64,58],[78,76],[78,90],[62,80],[58,92],[50,84]])},
{id:'tree',pts:[[44,90],[44,70],[22,70],[34,52],[26,52],[40,34],[32,34],[50,10],[68,34],[60,34],[74,52],[66,52],[78,70],[56,70],[56,90]]},
{id:'sun',pts:rad(16,function(i){return i%2?28:46},50,50)},
{id:'flower',pts:petals(20,5,28,16)},
{id:'cat',pts:[[20,12],[38,30],[62,30],[80,12],[82,40],[90,56],[88,74],[76,88],[60,94],[40,94],[24,88],[12,74],[10,56],[18,40]]},
{id:'trophy',pts:[[24,12],[76,12],[76,34],[66,52],[56,58],[56,74],[70,78],[70,90],[30,90],[30,78],[44,74],[44,58],[34,52],[24,34]]},
{id:'apple',pts:[[44,10],[56,10],[56,28],[66,24],[80,28],[88,42],[90,60],[82,78],[70,90],[58,88],[50,86],[42,88],[30,90],[18,78],[10,60],[12,42],[20,28],[34,24],[44,28]]},
{id:'plane',pts:sym([[50,6],[56,16],[56,36],[94,62],[94,72],[56,62],[56,78],[72,90],[72,98],[50,90]])},
{id:'guitar',pts:sym([[50,4],[58,4],[58,38],[68,42],[72,54],[68,64],[76,74],[78,86],[70,96],[50,98]])}],
3:[
{id:'daisy',pts:petals(32,8,30,14)},
{id:'sunbig',pts:rad(24,function(i){return i%2?30:46},50,50)},
{id:'clover',pts:petals(16,4,34,12)},
{id:'xmas',pts:sym([[50,4],[66,22],[58,22],[72,42],[60,42],[80,64],[62,64],[88,86],[60,86],[58,96],[50,96]])},
{id:'butterfly',pts:sym([[50,34],[62,14],[82,10],[94,24],[92,44],[80,54],[90,66],[88,82],[74,90],[60,80],[50,70]])}]
}})();
if(typeof module!=='undefined')module.exports=DESENHOS;
