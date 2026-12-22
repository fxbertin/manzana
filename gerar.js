// Gera as páginas pt/en, sitemap.xml e robots.txt a partir de assets/i18n.js
// Uso: BASE=https://usuario.github.io/manzana/ node gerar.js
const fs=require('fs'),path=require('path'),T=require('./assets/i18n.js');
const BASE=process.env.BASE||'https://SEU-USUARIO.github.io/manzana/';
const kp=Object.keys(T.pt).sort().join(),ke=Object.keys(T.en).sort().join();
if(kp!==ke){console.error('ERRO: pt e en têm chaves diferentes');process.exit(1)}
const P={pt:{home:'index.html',memory:'jogos/jogo-da-memoria/index.html',sumiu:'jogos/o-que-sumiu/index.html',ditado:'jogos/complete-o-ditado/index.html',seq:'jogos/qual-e-o-proximo/index.html',troco:'jogos/troco-e-compras/index.html',dif:'jogos/ache-o-diferente/index.html',cat:'jogos/qual-nao-combina/index.html',hora:'jogos/que-horas-sao/index.html',caca:'jogos/caca-palavras/index.html',embar:'jogos/palavra-embaralhada/index.html'},en:{home:'en/index.html',memory:'en/games/memory-game/index.html',sumiu:'en/games/whats-missing/index.html',ditado:'en/games/finish-the-saying/index.html',seq:'en/games/what-comes-next/index.html',troco:'en/games/making-change/index.html',dif:'en/games/spot-the-odd-one/index.html',cat:'en/games/odd-one-out/index.html',hora:'en/games/what-time-is-it/index.html',caca:'en/games/word-search/index.html',embar:'en/games/word-scramble/index.html'}};
const sl=s=>s.split(path.sep).join('/');
const url=(l,k)=>BASE+P[l][k].replace(/index\.html$/,'');
const href=(from,l,k)=>(sl(path.relative(path.dirname(from),path.dirname(P[l][k])))||'.')+'/index.html';
const esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;');
const LV={memory:[6,8,12],sumiu:[5,7,9],ditado:[2,3,4],seq:[1,2,3],troco:[1,2,3],dif:[1,2,3],cat:[1,2,3],hora:[1,2,3],caca:[1,2,3],embar:[1,2,3]};
const GROUPS=[['words',['caca','embar','ditado']],['mem',['memory','sumiu']],['att',['dif','seq','cat']],['life',['troco','hora']]];
const hasOg=l=>fs.existsSync('assets/og-'+l+'.png');
function page(l,k){
  const t=T[l],o=l==='pt'?'en':'pt',f=P[l][k],a=sl(path.relative(path.dirname(f),'assets'));
  const title=t[k+'_title'],desc=t[k+'_desc'];
  const ld={'@context':'https://schema.org','@type':k==='home'?'WebSite':'WebApplication',name:k==='home'?t.name:t[k+'_h1'],url:url(l,k),inLanguage:t.lang,description:desc};
  if(k!=='home'){ld.applicationCategory='GameApplication';ld.operatingSystem='Web';ld.offers={'@type':'Offer',price:'0',priceCurrency:'USD'}}
  const head=`<!doctype html>
<html lang="${t.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url(l,k)}">
<link rel="alternate" hreflang="pt-BR" href="${url('pt',k)}"><link rel="alternate" hreflang="en" href="${url('en',k)}"><link rel="alternate" hreflang="x-default" href="${url('pt',k)}">
<meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url(l,k)}"><meta property="og:locale" content="${t.locale.replace('-','_')}">${hasOg(l)?`<meta property="og:image" content="${BASE}assets/og-${l}.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">`:''}
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext y='.9em' font-size='90'%3E🍎%3C/text%3E%3C/svg%3E"><link rel="stylesheet" href="${a}/style.css">
<script type="application/ld+json">${JSON.stringify(ld)}</script></head><body>
<header><a class="brand" href="${href(f,l,'home')}">🍎 ${t.name}</a><nav><button data-fs="-2" aria-label="${t.smaller}">A−</button><button data-fs="2" aria-label="${t.larger}">A+</button><a class="btn" href="${href(f,o,k)}" hreflang="${T[o].lang}" lang="${T[o].lang}">${T[o].lang_name}</a></nav></header><main>
`;
  let body;
  if(k==='home'){
    body=`<h1>${t.h1}</h1><p>${t.intro}</p><p>${t.family}</p>
<h2>${t.games_h2}</h2>
${GROUPS.map(gr=>`<h3>${t['grp_'+gr[0]]}</h3>`+gr[1].map(g=>`<a class="card" href="${href(f,l,g)}"><strong>${t[g+'_name']}</strong><br>${t[g+'_short']}</a>`).join('\n')).join('\n')}
<h2>${t.progress_h2}</h2>
<p>${t.days_played} <strong id="days">0</strong></p>
<div class="row"><button id="export">${t.export}</button><label class="btn">${t.import}<input id="import" type="file" accept=".json,application/json" hidden></label></div>`;
  }else{
    body=`<p><a class="btn" href="${href(f,l,'home')}">← ${t.back}</a></p>
<h1>${t[k+'_h1']}</h1><p class="lead">${t[k+'_short']}</p>
<details class="how" id="howbox" data-g="${k}"><summary>${t.how_btn}</summary><p id="how">${t[k+'_how']}</p><div class="row"><button data-speak="#how">🔊 ${t.listen}</button></div></details>
<div class="row" role="group" aria-label="${t[k+'_levels']}"><span>${t[k+'_levels']}:</span>${LV[k].map(n=>`<button data-n="${n}">${n}</button>`).join('')}</div>${k==='ditado'?`<div class="row"><button data-speak="#q">🔊 ${t.listen_q}</button></div>`:''}
${k==='ditado'?'<p id="q" class="frase"></p>':'<div id="board" class="board"></div>'}${k==='caca'?'<ul id="words" class="words"></ul>':''}${k==='sumiu'?`<div class="row"><button id="go">${t.ready}</button></div>`:''}${k!=='memory'&&k!=='caca'?'<div id="opts" class="row"></div>':''}${k==='embar'||k==='caca'?`<div class="row"><button id="clear">${t.clear}</button></div>`:''}<p id="msg" class="msg" role="status"></p>${k!=='memory'?`<div class="row"><button id="next" hidden>${t.next}</button></div>`:''}
<details class="about"><summary>${t.about_btn}</summary><h2>${t.trains_h2}</h2><p>${t[k+'_trains']}</p><h2>${t.tips_h2}</h2><p>${t[k+'_tips']}</p></details>`;
  }
  const foot=`</main><footer>${t.disclaimer}</footer>
<script src="${a}/i18n.js"></script><script src="${a}/app.js"></script>${k==='home'?'':`<script src="${a}/${({memory:'pares',sumiu:'sumiu',ditado:'ditado',seq:'seq',troco:'troco',dif:'dif',cat:'cat',hora:'hora',caca:'caca',embar:'embar'})[k]}.js"></script>`}
</body></html>
`;
  fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,head+body+foot);
}
for(const l of ['pt','en'])for(const k of ['home','memory','sumiu','ditado','seq','troco','dif','cat','hora','caca','embar'])page(l,k);
const urls=['home','memory','sumiu','ditado','seq','troco','dif','cat','hora','caca','embar'].map(k=>`<url><loc>${url('pt',k)}</loc><xhtml:link rel="alternate" hreflang="pt-BR" href="${url('pt',k)}"/><xhtml:link rel="alternate" hreflang="en" href="${url('en',k)}"/></url>\n<url><loc>${url('en',k)}</loc><xhtml:link rel="alternate" hreflang="pt-BR" href="${url('pt',k)}"/><xhtml:link rel="alternate" hreflang="en" href="${url('en',k)}"/></url>`).join('\n');
fs.writeFileSync('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`);
fs.writeFileSync('robots.txt',`User-agent: *\nAllow: /\nSitemap: ${BASE}sitemap.xml\n`);
console.log('OK: páginas, sitemap.xml e robots.txt | chaves pt/en iguais:',Object.keys(T.pt).length);
