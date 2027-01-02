// miniaturas dos cards (64x64), usadas pelo gerar.js
const K='#16212b',B='#2456a6',Y='#f2b705',V='#2f8a3a',R='#d62828',M='#8a5a33';
const r=(x,y,w,h,f='#fff',s=K)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${f}" stroke="${s}" stroke-width="2"/>`;
const c=(x,y,q,f)=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}"/>`;
const t=(x,y,s,n=16,f=K)=>`<text x="${x}" y="${y}" font-size="${n}" font-weight="700" font-family="Arial,sans-serif" text-anchor="middle" fill="${f}">${s}</text>`;
const p=(d,s=K,w=3,f='none')=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const star=(x,y,f=Y)=>p(`M${x} ${y-9}l3 6 6 1-4 5 1 6-6-3-6 3 1-6-4-5 6-1z`,f,1,f);
const grid=(a,f)=>a.map((l,i)=>[...l].map((ch,j)=>(f?f(i,j):'')+t(13+j*19,19+i*19,ch)).join('')).join('');
const S={
nums:r(6,6,24,24,Y)+r(34,6,24,24)+r(6,34,24,24)+r(34,34,24,24)+t(18,24,'1')+t(46,24,'3')+t(18,52,'4')+t(46,52,'2'),
moeda:p('M6 44l5-30h14l5 30z',K,2,B)+p('M34 44l5-30h14l5 30z',K,2,B)+c(32,52,7,Y),
cross:r(3,23,19,18)+r(22,23,19,18)+r(41,23,19,18)+r(22,5,19,18)+r(22,41,19,18)+t(12,37,'S')+t(31,37,'O')+t(50,37,'L')+t(31,19,'B')+t(31,55,'M'),
monte:r(3,6,18,20,Y)+r(23,6,18,20,Y)+r(43,6,18,20,Y)+t(12,22,'A')+t(32,22,'R')+t(52,22,'M')+r(3,40,18,18)+r(23,40,18,18)+r(43,40,18,18)+t(12,55,'M')+t(32,55,'A')+t(52,55,'R'),
caca:p('M13 32H51',Y,16)+grid(['BEM','SOL','PAZ']),
embar:`<g transform="rotate(-15 14 30)">${r(5,20,18,20)}${t(14,36,'L')}</g>${r(23,24,18,20)+t(32,40,'O')}<g transform="rotate(14 50 30)">${r(41,18,18,20)}${t(50,34,'B')}</g>`+p('M14 52q18 10 36 0m0 0l-8-1m8 1l-3 7',B),
ditado:p('M6 8h52v36H30l-14 12V44H6z',K,2,'#fff')+p('M13 19h38M13 31h12',K,4)+p('M32 34h18',R,4),
memory:r(4,12,26,40,B)+t(17,39,'?',22,'#fff')+r(34,12,26,40)+star(47,32),
sumiu:star(17,18)+c(47,18,10,R)+p('M7 54l10-18 10 18z',V,1,V)+`<rect x="36" y="35" width="22" height="22" fill="none" stroke="${K}" stroke-width="2" stroke-dasharray="4 3"/>`+t(47,52,'?',18),
quadro:r(6,6,52,52)+p('M32 6v52M6 32h52',K,2)+c(19,19,8,R)+c(45,19,8,B)+c(19,45,8,R)+t(45,53,'?',22),
sudoku:r(6,6,52,52)+p('M32 6v52M6 32h52',K,2)+star(19,19)+c(45,19,8,R)+p('M11 52l8-14 8 14z',V,1,V)+star(45,45),
dif:[0,1,2,3].map(i=>c(18+(i%2)*28,18+(i>1)*28,11,i==3?R:B)).join(''),
seq:c(9,32,7,R)+c(25,32,7,B)+c(41,32,7,R)+t(56,40,'?',22),
cat:c(14,20,10,R)+p('M14 10l5-6',V)+c(34,20,10,Y)+c(22,46,10,V)+r(40,36,18,20,'#999')+p('M44 36v-8h10v8'),
pontos:p('M10 50L22 14L42 14',B)+[[10,50],[22,14],[42,14],[54,50],[32,38]].map((a,i)=>c(a[0],a[1],4,K)+t(a[0]+(i==4?0:7),a[1]+(i==4?14:-4),i+1,11)).join(''),
erros:r(3,14,27,36,'#bfe3f5')+r(34,14,27,36,'#bfe3f5')+c(11,23,5,Y)+c(42,23,5,Y)+p('M7 40l9-9 9 9v7H7z',R,1,R)+p('M38 40l9-9 9 9v7H38z',B,1,B),
domino:r(2,20,30,24)+r(32,20,30,24)+p('M17 20v24M47 20v24',K,2)+c(9,32,5,R)+star(25,32)+star(39,32)+c(55,32,5,B),
lab:r(5,5,54,54)+p('M5 23h36M41 23v18M23 41h18M23 41v18M41 59V50',K,3)+p('M14 14h36v36',Y,4)+c(14,14,6,M)+p('M45 52v-8l6-5 6 5v8z',R,1,R),
soma:r(10,6,44,52)+t(32,28,'2+3',17)+p('M17 36h30',K,3)+t(32,53,'5',18),
ordem:[1,2,3].map((n,i)=>r(6,5+i*19,52,16,i<2?'#fff3c4':'#fff')+t(16,18+i*19,n,13)+p(`M27 ${13+i*19}h23`,K,3)).join(''),
troco:c(20,22,15,Y)+t(20,28,'1')+c(44,40,17,'#c4c9ce')+t(44,46,'50'),
hora:c(32,32,28,K)+c(32,32,25,'#fff')+p('M32 32V14M32 32h13',K,4)+c(32,32,3,R),
cal:r(6,10,52,48)+`<rect x="6" y="10" width="52" height="14" fill="${R}"/>`+p('M18 5v10M46 5v10',K,4)+t(32,51,'28',24)
};
module.exports=g=>`<svg class="thumb" viewBox="0 0 64 64" aria-hidden="true">${S[g]}</svg>`;
module.exports.keys=Object.keys(S);
// jogos de palavras em inglês
const EN={
cross:r(3,23,19,18)+r(22,23,19,18)+r(41,23,19,18)+r(22,5,19,18)+r(22,41,19,18)+t(12,37,'S')+t(31,37,'U')+t(50,37,'N')+t(31,19,'C')+t(31,55,'P'),
monte:r(3,6,18,20,Y)+r(23,6,18,20,Y)+r(43,6,18,20,Y)+t(12,22,'E')+t(32,22,'A')+t(52,22,'T')+r(3,40,18,18)+r(23,40,18,18)+r(43,40,18,18)+t(12,55,'T')+t(32,55,'E')+t(52,55,'A'),
caca:p('M13 32H51',Y,16)+grid(['CAT','SUN','JOY']),
embar:S.embar.replace('>L<','>T<').replace('>O<','>C<').replace('>B<','>A<')
};
module.exports=(g,l)=>`<svg class="thumb" viewBox="0 0 64 64" aria-hidden="true">${(l==='en'&&EN[g])||S[g]}</svg>`;
module.exports.keys=Object.keys(S);
