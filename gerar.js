// Gera as páginas pt/en, sitemap.xml e robots.txt a partir de assets/i18n.js
// Uso: BASE=https://usuario.github.io/zito/ node gerar.js
const fs=require('fs'),path=require('path'),T=require('./assets/i18n.js');
const BASE=process.env.BASE||'https://fxbertin.github.io/zito/';
const kp=Object.keys(T.pt).sort().join(),ke=Object.keys(T.en).sort().join();
if(kp!==ke){console.error('ERRO: pt e en têm chaves diferentes');process.exit(1)}
const P={pt:{home:'index.html',nums:'jogos/numeros-em-ordem/index.html',moeda:'jogos/onde-esta-a-moeda/index.html',soma:'jogos/quanto-custa/index.html',ordem:'jogos/coloque-em-ordem/index.html',lab:'jogos/labirinto/index.html',domino:'jogos/domino/index.html',cal:'jogos/calendario/index.html',erros:'jogos/jogo-das-diferencas/index.html',quadro:'jogos/complete-o-quadro/index.html',monte:'jogos/monte-palavras/index.html',sudoku:'jogos/sudoku-de-figuras/index.html',cross:'jogos/palavras-cruzadas/index.html',memory:'jogos/jogo-da-memoria/index.html',sumiu:'jogos/o-que-sumiu/index.html',ditado:'jogos/complete-o-ditado/index.html',seq:'jogos/qual-e-o-proximo/index.html',troco:'jogos/troco-e-compras/index.html',dif:'jogos/ache-o-diferente/index.html',cat:'jogos/qual-nao-combina/index.html',hora:'jogos/que-horas-sao/index.html',caca:'jogos/caca-palavras/index.html',embar:'jogos/palavra-embaralhada/index.html',pontos:'jogos/ligue-os-pontos/index.html'},en:{home:'en/index.html',nums:'en/games/numbers-in-order/index.html',moeda:'en/games/find-the-coin/index.html',soma:'en/games/how-much/index.html',ordem:'en/games/put-in-order/index.html',lab:'en/games/maze/index.html',domino:'en/games/dominoes/index.html',cal:'en/games/calendar/index.html',erros:'en/games/spot-the-differences/index.html',quadro:'en/games/complete-the-grid/index.html',monte:'en/games/word-builder/index.html',sudoku:'en/games/picture-sudoku/index.html',cross:'en/games/crossword/index.html',memory:'en/games/memory-game/index.html',sumiu:'en/games/whats-missing/index.html',ditado:'en/games/finish-the-saying/index.html',seq:'en/games/what-comes-next/index.html',troco:'en/games/making-change/index.html',dif:'en/games/spot-the-odd-one/index.html',cat:'en/games/odd-one-out/index.html',hora:'en/games/what-time-is-it/index.html',caca:'en/games/word-search/index.html',embar:'en/games/word-scramble/index.html',pontos:'en/games/connect-the-dots/index.html'}};
const sl=s=>s.split(path.sep).join('/');
const url=(l,k)=>BASE+P[l][k].replace(/index\.html$/,'');
const href=(from,l,k)=>(sl(path.relative(path.dirname(from),path.dirname(P[l][k])))||'.')+'/index.html';
const esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;');
const LV={nums:[9,16,25],moeda:[1,2,3],soma:[1,2,3],ordem:[3,4,5],lab:[1,2,3],domino:[4,6,8],cal:[1,2,3],erros:[3,5,7],quadro:[1,2,3],monte:[4,6,8],sudoku:[1,2,3],cross:[4,6,8],memory:[6,8,12],sumiu:[5,7,9],ditado:[2,3,4],seq:[1,2,3],troco:[1,2,3],dif:[1,2,3],cat:[1,2,3],hora:[1,2,3],caca:[1,2,3],embar:[1,2,3],pontos:[1,2,3]};
const thumb=require('./thumbs.js');
const GROUPS=[['words',['cross','monte','caca','embar','ditado']],['mem',['memory','sumiu']],['att',['quadro','sudoku','dif','seq','cat','pontos','erros','domino','lab','nums','moeda']],['life',['troco','soma','ordem','hora','cal']]];
const hasOg=l=>fs.existsSync('assets/og-'+l+'.png');
function page(l,k){
  const t=T[l],o=l==='pt'?'en':'pt',f=P[l][k],a=sl(path.relative(path.dirname(f),'assets')),root=sl(path.relative(path.dirname(f),'.'))||'.';
  const title=t[k+'_title'],desc=t[k+'_desc'];
  const ld={'@context':'https://schema.org','@type':k==='home'?'WebSite':'WebApplication',name:k==='home'?t.name:t[k+'_h1'],url:url(l,k),inLanguage:t.lang,description:desc};
  if(k!=='home'){ld.applicationCategory='GameApplication';ld.operatingSystem='Web';ld.offers={'@type':'Offer',price:'0',priceCurrency:'USD'}}
  const head=`<!doctype html>
<html lang="${t.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url(l,k)}">
<link rel="alternate" hreflang="pt-BR" href="${url('pt',k)}"><link rel="alternate" hreflang="en" href="${url('en',k)}"><link rel="alternate" hreflang="x-default" href="${url('pt',k)}">
<meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url(l,k)}"><meta property="og:locale" content="${t.locale.replace('-','_')}">${hasOg(l)?`<meta property="og:image" content="${BASE}assets/og-${l}.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">`:''}
<link rel="icon" href="${a}/icons/favicon.png"><link rel="stylesheet" href="${a}/style.css"><link rel="manifest" href="${root}/manifest-${l}.webmanifest"><link rel="apple-touch-icon" href="${a}/icons/apple-touch-icon.png"><meta name="theme-color" content="#0f5c6e"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Zito">
<script type="application/ld+json">${JSON.stringify(ld)}</script></head><body>
<header><a class="brand" href="${href(f,l,'home')}"><img src="${a}/icons/favicon.png" alt="" width="40" height="40"> ${t.name}</a><nav><button data-fs="-2" aria-label="${t.smaller}">A−</button><button data-fs="2" aria-label="${t.larger}">A+</button><a class="btn" href="${href(f,o,k)}" hreflang="${T[o].lang}" lang="${T[o].lang}">${T[o].lang_name}</a></nav></header><main>
`;
  let body;
  if(k==='home'){
    body=`<img class="mascote" src="${href(f,l,'home').replace(/[^/]*$/,'')}${l==='pt'?'':'../'}assets/mascote.png" alt="Zito" width="220">
<h1>${t.h1}</h1>
<details class="how" id="howbox" data-g="home"><summary>${t.home_btn}</summary><p>${t.intro}</p><p>${t.home_name}</p><p>${t.family}</p></details>
<div class="row"><button id="install" hidden>📲 ${t.install}</button></div><p id="ioshelp" class="msg" hidden>${t.ios_help}</p>
<h2>${t.games_h2}</h2>
${GROUPS.map(gr=>`<h3>${t['grp_'+gr[0]]}</h3>`+gr[1].map(g=>`<a class="card" href="${href(f,l,g)}">${thumb(g,l)}<span><strong>${t[g+'_name']}</strong><br>${t[g+'_short']}</span></a>`).join('\n')).join('\n')}
<h2>${t.progress_h2}</h2>
<p>${t.days_played} <strong id="days">0</strong></p>
<div class="row"><button id="export">${t.export}</button><label class="btn">${t.import}<input id="import" type="file" accept=".json,application/json" hidden></label></div>`;
  }else{
    body=`<p><a class="btn" href="${href(f,l,'home')}">← ${t.back}</a></p>
<h1>${t[k+'_h1']}</h1><p class="lead">${t[k+'_short']}</p>
<details class="how" id="howbox" data-g="${k}"><summary>${t.how_btn}</summary><p id="how">${t[k+'_how']}</p><div class="row"><button data-speak="#how">🔊 ${t.listen}</button></div></details>
<div class="row" role="group" aria-label="${t[k+'_levels']}"><span>${t[k+'_levels']}:</span>${LV[k].map(n=>`<button data-n="${n}">${n}</button>`).join('')}</div>${k==='ditado'?`<div class="row"><button data-speak="#q">🔊 ${t.listen_q}</button></div>`:''}${k==='pontos'?`<div class="row"><button data-speak="#msg">🔊 ${t.listen_msg}</button></div>`:''}
${k==='ditado'?'<p id="q" class="frase"></p>':'<div id="board" class="board"></div>'}${k==='caca'||k==='monte'?'<ul id="words" class="words"></ul>':''}${k==='cross'?'<div id="opts" class="row"></div>':''}${k==='sumiu'?`<div class="row"><button id="go">${t.ready}</button></div>`:''}${k!=='memory'&&k!=='caca'&&k!=='cross'?'<div id="opts" class="row"></div>':''}${k==='embar'||k==='caca'||k==='cross'||k==='monte'?`<div class="row"><button id="clear">${t.clear}</button></div>`:''}<p id="msg" class="msg" role="status"></p>${k!=='memory'?`<div class="row"><button id="next" hidden>${t.next}</button></div>`:''}
${k==='cross'?'<div id="clues" class="clues"></div>':''}\n<details class="about"><summary>${t.about_btn}</summary><h2>${t.trains_h2}</h2><p>${t[k+'_trains']}</p><h2>${t.tips_h2}</h2><p>${t[k+'_tips']}</p></details>`;
  }
  const foot=`</main><footer>${t.disclaimer}</footer>
<script src="${a}/i18n.js"></script><script src="${a}/app.js"></script>${k==='pontos'?`<script src="${a}/desenhos.js"></script>`:''}${k==='monte'?`<script src="${a}/bonus.js"></script>`:''}${k==='home'?'':`<script src="${a}/${({nums:'nums',moeda:'moeda',soma:'soma',ordem:'ordem',lab:'lab',domino:'domino',cal:'cal',erros:'erros',quadro:'quadro',monte:'monte',sudoku:'sudoku',cross:'cross',memory:'pares',sumiu:'sumiu',ditado:'ditado',seq:'seq',troco:'troco',dif:'dif',cat:'cat',hora:'hora',caca:'caca',embar:'embar',pontos:'pontos'})[k]}.js"></script>`}
</body></html>
`;
  if(/undefined/.test(head+body+foot)){console.error('ERRO: "undefined" em '+f);process.exit(1)}
  fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,head+body+foot);
}
for(const l of ['pt','en'])for(const k of ['home','nums','moeda','soma','ordem','lab','domino','cal','erros','quadro','monte','sudoku','cross','memory','sumiu','ditado','seq','troco','dif','cat','hora','caca','embar','pontos'])page(l,k);
const urls=['home','nums','moeda','soma','ordem','lab','domino','cal','erros','quadro','monte','sudoku','cross','memory','sumiu','ditado','seq','troco','dif','cat','hora','caca','embar','pontos'].map(k=>`<url><loc>${url('pt',k)}</loc><xhtml:link rel="alternate" hreflang="pt-BR" href="${url('pt',k)}"/><xhtml:link rel="alternate" hreflang="en" href="${url('en',k)}"/></url>\n<url><loc>${url('en',k)}</loc><xhtml:link rel="alternate" hreflang="pt-BR" href="${url('pt',k)}"/><xhtml:link rel="alternate" hreflang="en" href="${url('en',k)}"/></url>`).join('\n');
fs.writeFileSync('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`);
fs.writeFileSync('robots.txt',`User-agent: *\nAllow: /\nSitemap: ${BASE}sitemap.xml\n`);
const ver=Date.now().toString(36),ls=d=>fs.existsSync(d)?fs.readdirSync(d).filter(x=>fs.statSync(d+'/'+x).isFile()):[];
const pre=['./',...Object.values(P.pt),...Object.values(P.en),'manifest-pt.webmanifest','manifest-en.webmanifest',...ls('assets').filter(x=>!/^og-/.test(x)).map(x=>'assets/'+x),...ls('assets/icons').map(x=>'assets/icons/'+x)];
fs.writeFileSync('sw.js',`const CACHE='zito-${ver}';
const PRE=${JSON.stringify(pre)};
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(PRE.map(p=>new Request(new URL(p,self.registration.scope).href,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>(k.startsWith('zito-')||k.startsWith('manzana-'))&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(caches.open(CACHE).then(c=>c.match(r,{ignoreSearch:true}).then(hit=>{
return hit||fetch(r)})))});
`);
for(const l of ['pt','en'])fs.writeFileSync('manifest-'+l+'.webmanifest',JSON.stringify({name:'Zito',short_name:'Zito',description:T[l].home_desc,lang:T[l].lang,start_url:P[l].home,scope:'./',display:'standalone',background_color:'#f4f8f6',theme_color:'#0f5c6e',icons:[{src:'assets/icons/icon-192.png',sizes:'192x192',type:'image/png',purpose:'any'},{src:'assets/icons/icon-512.png',sizes:'512x512',type:'image/png',purpose:'any'},{src:'assets/icons/icon-192.png',sizes:'192x192',type:'image/png',purpose:'maskable'},{src:'assets/icons/icon-512.png',sizes:'512x512',type:'image/png',purpose:'maskable'}]},null,1));
console.log('OK: páginas, sitemap.xml e robots.txt | chaves pt/en iguais:',Object.keys(T.pt).length);
