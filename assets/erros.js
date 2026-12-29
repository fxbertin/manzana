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
// cozinha
SCENES.push({bg:R(0,0,320,240,'#f7e3b5')+R(0,170,320,70,'#a9744a')+R(0,150,320,20,'#7a4a2b'),items:[
[50,50,R(20,20,60,60,'#8fd0f0')+R(48,20,4,60,'#fff')+R(20,48,60,4,'#fff'),R(20,20,60,60,'#8fd0f0')],
[140,45,C(140,45,24,'#fff')+P('M138 45V28h4v15h11v4h-15Z','#16212b'),C(140,45,24,'#fff')],
[215,40,P('M200 25h30v22q-15 14-30 0Z','#b83227'),P('M200 25h30v22q-15 14-30 0Z','#2456a6')],
[280,50,R(265,30,30,40,'#2f8a3a'),''],
[50,125,R(30,115,40,35,'#777f86')+R(20,120,10,7,'#16212b')+R(70,120,10,7,'#16212b'),R(30,115,40,35,'#777f86')+R(20,120,10,7,'#16212b')],
[50,90,C(42,95,7,'#fff')+C(55,83,9,'#fff'),''],
[120,135,C(120,137,14,'#d62828')+R(118,118,4,8,'#256d2b'),''],
[165,135,P('M150 143q18 12 36-14q-8 28-36 14Z','#f2b705'),''],
[225,130,R(210,112,30,40,'#2456a6')+C(244,130,11,'#2456a6')+C(244,130,5,'#f7e3b5'),R(210,112,30,40,'#2456a6')],
[282,135,P('M262 135h40q-4 18-20 18t-20-18Z','#7b2cbf'),P('M262 135h40q-4 18-20 18t-20-18Z','#e85d04')],
[80,205,C(80,212,16,'#555')+P('M66 205l2-22 14 14Z','#555')+P('M94 205l-2-22-14 14Z','#555'),''],
[240,212,C(240,214,15,'#d62828'),C(240,214,15,'#2f8a3a')]]});
// fazenda
SCENES.push({bg:R(0,0,320,240,'#bfe3f5')+R(0,140,320,100,'#7fbf5a'),items:[
[280,35,C(280,35,22,'#f2b705'),''],
[55,35,cloud(38,37),''],
[160,35,bird(160,35),''],
[70,75,P('M25 90L70 55L115 90Z','#7a4a2b'),P('M25 90L70 55L115 90Z','#16212b')],
[70,135,R(30,90,80,70,'#b83227')+R(55,118,30,42,'#fff'),R(30,90,80,70,'#b83227')],
[165,90,R(155,65,20,95,'#999')+C(165,65,10,'#999'),R(155,100,20,60,'#999')+C(165,100,10,'#999')],
[260,105,R(254,115,12,45,'#7a4a2b')+C(260,100,30,'#2f8a3a'),''],
[195,185,R(175,172,42,26,'#fff')+C(219,170,11,'#fff')+R(180,195,6,18,'#16212b')+R(205,195,6,18,'#16212b')+C(190,182,7,'#16212b'),R(175,172,42,26,'#fff')+C(219,170,11,'#fff')+R(180,195,6,18,'#16212b')+R(205,195,6,18,'#16212b')],
[275,195,C(275,200,17,'#f4a6b8')+C(275,203,7,'#d96b85'),''],
[120,205,C(120,207,13,'#fff')+C(130,193,8,'#fff')+P('M136 192l10 3-10 4Z','#e85d04')+C(130,186,4,'#d62828'),C(120,207,13,'#fff')+C(130,193,8,'#fff')+P('M136 192l10 3-10 4Z','#e85d04')],
[55,200,flower(55,195,'#7b2cbf'),flower(55,195,'#f2b705')],
[240,222,C(240,224,9,'#f2b705'),'']]});
// aquário
function fish(x,y,c){return P('M'+(x-22)+' '+y+'q22-22 40 0q-18 22-40 0ZM'+(x+15)+' '+y+'l15-13v26Z',c)+C(x-12,y-3,3,'#16212b')}
function weed(x,h){return P('M'+x+' 215q-14-'+h/2+' 0-'+h+'q14 '+h/2+' 8 '+h+'Z','#2f8a3a')}
SCENES.push({bg:R(0,0,320,240,'#9ad7ee')+R(0,210,320,30,'#eed59a'),items:[
[60,50,fish(60,50,'#e85d04'),fish(60,50,'#7b2cbf')],
[170,40,fish(170,40,'#f2b705'),''],
[270,75,fish(270,75,'#d62828'),''],
[130,105,fish(130,105,'#2456a6'),fish(130,105,'#d62828')],
[220,135,fish(220,135,'#fff'),''],
[50,110,C(50,120,7,'#fff')+C(40,103,5,'#fff')+C(52,90,4,'#fff'),''],
[25,180,weed(25,80),weed(25,45)],
[290,180,weed(290,70),''],
[90,215,P('M90 195l6 13 14 2-10 10 3 14-13-7-13 7 3-14-10-10 14-2Z','#e85d04'),''],
[165,205,P('M145 220q20-45 40 0Z','#f4a6b8'),P('M145 220q20-45 40 0Z','#fff')],
[230,215,C(230,216,13,'#d62828')+R(214,212,6,5,'#d62828')+R(240,212,6,5,'#d62828')+C(225,200,4,'#16212b')+C(235,200,4,'#16212b'),C(230,216,13,'#d62828')+C(225,200,4,'#16212b')+C(235,200,4,'#16212b')],
[275,25,C(275,25,8,'#fff'),'']]});
// noite
function star(x,y){return P('M'+x+' '+(y-11)+'l3 8h8l-6 5 2 9-7-5-7 5 2-9-6-5h8Z','#ffe600')}
SCENES.push({bg:R(0,0,320,240,'#1c2b55')+R(0,180,320,60,'#2f5c3a'),items:[
[50,45,C(50,45,24,'#fff3c4')+C(62,37,20,'#1c2b55'),C(50,45,24,'#fff3c4')],
[115,30,star(115,30),''],
[185,55,star(185,55),''],
[245,25,star(245,25),''],
[290,65,star(290,65),''],
[80,105,P('M30 125L80 85L130 125Z','#b83227'),P('M30 125L80 85L130 125Z','#8a5a33')],
[60,145,R(40,125,80,75,'#d9c9a3')+R(48,135,24,24,'#ffe600'),R(40,125,80,75,'#d9c9a3')+R(48,135,24,24,'#44506b')],
[97,175,R(84,152,26,48,'#7a4a2b'),''],
[180,160,R(175,175,10,30,'#7a4a2b')+P('M150 180L180 105L210 180Z','#3f9b4f'),''],
[250,120,R(247,120,6,85,'#999')+C(250,115,12,'#ffe600'),R(247,120,6,85,'#999')+C(250,115,12,'#777')],
[285,205,C(285,210,13,'#aaa')+C(285,193,9,'#aaa')+P('M277 190v-14l9 9ZM293 190v-14l-9 9Z','#aaa'),''],
[150,218,flower(150,210,'#d62828'),'']]});
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function pick(s,n){var out=[];shuffle(s.items.map(function(_,i){return i})).forEach(function(i){var p=s.items[i];
if(out.length<n&&out.every(function(j){var q=s.items[j];return Math.hypot(p[0]-q[0],p[1]-q[1])>=30}))out.push(i)});return out}
function svg(s,diff,found){return s.bg+s.items.map(function(p,i){return p[diff.indexOf(i)>=0?3:2]}).join('')+found.map(function(i){var p=s.items[i];return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="24" fill="none" stroke="#16212b" stroke-width="7"/><circle cx="'+p[0]+'" cy="'+p[1]+'" r="24" fill="none" stroke="#ffe600" stroke-width="4"/>'}).join('')}
function near(s,diff,found,x,y){var best=-1,bd=38;diff.forEach(function(i){var p=s.items[i],h=Math.hypot(p[0]-x,p[1]-y);if(found.indexOf(i)<0&&h<bd){best=i;bd=h}});return best}
if(typeof module!=='undefined'){module.exports={SCENES:SCENES,pick:pick,svg:svg,near:near};return}
var L=Mz.L,d=document,b=d.getElementById('board'),o=d.getElementById('opts'),m=d.getElementById('msg'),nx=d.getElementById('next');
var n=3,si=+Mz.get('mz-erros-cena')||0,s,diff,found;
function draw(){var v=b.querySelectorAll('svg');v[0].innerHTML=svg(s,[],found);v[1].innerHTML=svg(s,diff,found)}
function left(){Mz.win(found.length===diff.length);m.textContent=found.length===diff.length?L.erros_done:L.erros_count.replace('{a}',found.length).replace('{b}',diff.length);nx.hidden=found.length<diff.length;o.hidden=!nx.hidden}
function tap(e){var r=e.currentTarget.getBoundingClientRect(),i=near(s,diff,found,(e.clientX-r.left)*320/r.width,(e.clientY-r.top)*240/r.height);
if(i<0){if(found.length<diff.length)m.textContent=L.erros_miss;return}found.push(i);draw();left()}
function round(){s=SCENES[si%SCENES.length];Mz.set('mz-erros-cena',++si);diff=pick(s,n);found=[];b.className='erros';
b.innerHTML=['A','B'].map(function(k){return '<svg viewBox="0 0 320 240" role="img" aria-label="'+L.erros_pic+' '+k+'"></svg>'}).join('');
[].forEach.call(b.children,function(v){v.onclick=tap});
o.innerHTML='<button>💡 '+L.erros_hint+'</button>';o.firstChild.onclick=function(){var i=diff.filter(function(i){return found.indexOf(i)<0})[0];if(i!==undefined){found.push(i);draw();left()}};
draw();left();Mz.touch()}
nx.onclick=round;
d.querySelectorAll('[data-n]').forEach(function(x){x.onclick=function(){n=+x.dataset.n;d.querySelectorAll('[data-n]').forEach(function(y){y.setAttribute('aria-pressed',y===x)});round()}});
d.querySelector('[data-n="3"]').setAttribute('aria-pressed',true);round();
})();
