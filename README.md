# Manzana

Site de estímulo mental para idosos, em português (`/`) e inglês (`/en/`). HTML/CSS/JS puro, sem backend, para GitHub Pages.

- Textos: `assets/i18n.js` (pt e en com as mesmas chaves). Depois de editar, rode `BASE=https://SEU-USUARIO.github.io/manzana/ node gerar.js`, que refaz as páginas, o `sitemap.xml` e o `robots.txt` e avisa se pt e en divergirem.
- Páginas de jogo: título + frase curta sempre visíveis; "Como jogar" (`details#howbox`) abre sozinho só na primeira visita a cada jogo (chave `mz-seen-<jogo>`); "Sobre este jogo" fica fechado. O texto continua no HTML para SEO.
- Progresso: localStorage, chaves `mz-*`; exportar e importar na tela inicial.
- SEO: canonical, hreflang, Open Graph, JSON-LD, sitemap. Imagens de prévia: `assets/og-pt.png` e `assets/og-en.png` (1200x630); o gerador inclui as tags se os arquivos existirem.
- Jogos: Pares (`assets/pares.js`) , O que sumiu? (`assets/sumiu.js`) , Complete o ditado (`assets/ditado.js`; ditados em `sayings` no i18n, próprios de cada idioma).
