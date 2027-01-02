# Zito

Site de estímulo mental para idosos, em português (`/`) e inglês (`/en/`). HTML/CSS/JS puro, sem backend, para GitHub Pages.

- Textos: `assets/i18n.js` (pt e en com as mesmas chaves). Depois de editar, rode `BASE=https://fxbertin.github.io/zito/ node gerar.js`, que refaz as páginas, o `sitemap.xml` e o `robots.txt` e avisa se pt e en divergirem.
- Páginas de jogo: título + frase curta sempre visíveis; "Como jogar" (`details#howbox`) abre sozinho só na primeira visita a cada jogo (chave `mz-seen-<jogo>`); "Sobre este jogo" fica fechado. O texto continua no HTML para SEO.
- Progresso: localStorage, chaves `mz-*`; exportar e importar na tela inicial.
- SEO: canonical, hreflang, Open Graph, JSON-LD, sitemap. Imagens de prévia: `assets/og-pt.png` e `assets/og-en.png` (1200x630); o gerador inclui as tags se os arquivos existirem.
- Palavras cruzadas (`assets/cross.js`; dicas em `xw` no i18n, formato `PALAVRA:dica|...`).
- Monte palavras (`monte.js`; conjuntos em `sets` no i18n; palavras bônus em `bonus.js`, geradas de dicionários Hunspell pt-BR VERO (LGPLv3/MPL) e en-US (SCOWL). Conjunto de letras novo precisa de bônus novas) e Sudoku de figuras (`sudoku.js`).
- O app se atualiza sozinho: publique após rodar `node gerar.js`.
- Complete o quadro (`quadro.js`, figuras em SVG).
- Jogos: Pares (`assets/pares.js`) , O que sumiu? (`assets/sumiu.js`) , Complete o ditado (`assets/ditado.js`; ditados em `sayings` no i18n, próprios de cada idioma).
- PWA: `manifest-pt.webmanifest`, `manifest-en.webmanifest`, `sw.js` (gerado pelo `gerar.js`, guarda o site para uso offline, cache atualizado a cada geração) e ícones em `assets/icons/`. Só funciona em https (GitHub Pages), não abrindo o arquivo direto do disco. No celular: abrir o site e usar "Adicionar à tela inicial" / "Instalar app".
- O `gerar.js` aborta se algum texto sair como "undefined" nas páginas.

- Calendário (`cal.js`) e Jogo das diferenças (`erros.js`, duas cenas em SVG; cada item tem a versão normal e a diferente).
- O jogo das diferenças tem 6 cenas (casa, praia, cozinha, fazenda, aquário, noite), mostradas em sequência.
- Dominó de figuras (`domino.js`): a corrente não repete figuras, então só uma peça encaixa por vez.
- Labirinto (`lab.js`): 5x5, 7x7 e 9x9, gerado a cada partida; toque em linha reta ou setas do teclado.
- Números em ordem (`nums.js`) e Onde está a moeda? (`moeda.js`).
- Miniaturas dos cards: `thumbs.js` (jogo novo precisa de uma).
- Quanto custa? (`soma.js`, usa `shop` do i18n) e Coloque em ordem (`ordem.js`; tarefas em `tasks`, o título e 5 passos, próprias de cada idioma).
