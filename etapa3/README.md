# UX Lab

Publicação educativa e interativa sobre UX/UI, as dez heurísticas de Jakob Nielsen, psicologia das cores e acessibilidade para a web. Projeto acadêmico de **Desenvolvimento de Interfaces · UniCEUB**.

- **Autor:** Arthur Moura Campos · **RA:** 22602304
- **Stack:** HTML5, CSS3 e JavaScript puro; sem framework, build ou dependências npm.
- **Acesso:** funciona ao abrir `index.html`, pelo Live Server ou no GitHub Pages.
- **Objetivo de acessibilidade:** WCAG 2.2 AA, com recursos de preferência e verificação de contraste.

## Estrutura

```text
index.html                 Página inicial, carrossel e laboratório Antes vs. Depois
heuristicas.html            Heurísticas com busca por texto e número
pesquisa.html               Abas aprofundadas UX, UI, WCAG, Cores, Glossário e Quiz
contato.html                Formulário acadêmico com validação no cliente
login.html                  Demonstração acadêmica de formulário
css/style.css               Tokens editoriais, temas, responsividade e foco
js/dados.js                 Heurísticas, 24 termos, galeria e 18 cenários do quiz
js/main.js                  Tema, painel, abas, quiz configurável, checklist e filtros
img/*.svg                   Ilustrações técnicas vetoriais originais
```

## Sistema visual

A interface usa uma direção editorial inspirada em publicações de design: fundo de papel quente no tema claro, carvão no tema escuro, linhas finas, grid modular e tipografia Space Grotesk, Plus Jakarta Sans e JetBrains Mono, com alternativas de sistema. Os temas e estados usam variáveis CSS compartilhadas. O modo de alto contraste alterna para preto, branco, amarelo e ciano.

## Recursos interativos

- Carrossel com quatro ilustrações, contador, controles por botões e teclado, pausa manual e respeito à preferência de movimento reduzido.
- Abas WAI-ARIA com setas, Home, End e links por hash (`#ux`, `#ui`, `#wcag`, `#cores`, `#glossario`, `#quiz`).
- Conteúdo aprofundado de UX e UI: processo de UX em cinco etapas com entregas e erros comuns; exemplos de hierarquia tipográfica e estados de botão.
- Checklist interativo com oito pontos de auditoria WCAG, barra de progresso e marcações persistidas no navegador.
- Glossário com 24 termos categorizados, exemplos práticos, busca instantânea e filtros combináveis.
- Testador de contraste ao vivo com campos de cor, paletas rápidas e avaliação AA normal, AA grande e AAA normal.
- Laboratório Antes vs. Depois na página inicial: alterna uma amostra com falhas intencionais e uma versão corrigida, com auditoria dinâmica dos problemas e melhorias.
- Quiz de Diagnóstico configurável com 18 cenários em três temas, rodadas rápidas de cinco ou completas de dez questões, explicações técnicas, desempenho por categoria, revisão expansível e opção para refazer (`pesquisa.html#quiz`). Em um tema individual, a opção “Todas do tema” apresenta os seis cenários daquela categoria.
- Painel de acessibilidade com tema claro/escuro, alto contraste, texto de 80% a 150%, movimento reduzido e restauração das preferências. O painel mantém foco e fecha com Escape.
- Formulários de demonstração com validação, descrição de erros, foco no primeiro campo inválido e contador de caracteres. Dados não são enviados nem armazenados.

## Acessibilidade e uso

Todas as páginas têm idioma `pt-BR`, link para pular ao conteúdo, navegação por teclado, foco visível, rótulos associados aos campos e estrutura semântica. Ícones de interface são SVGs inline; as ilustrações SVG têm alternativas textuais. O conteúdo permanece utilizável com CSS ou fontes externas indisponíveis.

1. Abra `index.html` em um navegador moderno. Uma conexão com a internet permite carregar as fontes Google; sem conexão, entram as fontes alternativas do sistema.
2. Use Tab e Shift+Tab para navegar. Na Pesquisa, use as setas, Home e End para mover pelas abas; `#quiz` abre diretamente o Quiz de Diagnóstico.
3. Abra o painel pelo botão de acessibilidade no canto inferior direito. As preferências ficam no `localStorage` do navegador.
4. Na aba Cores, teste combinações no verificador. A ferramenta calcula a razão de contraste pelas fórmulas WCAG; o resultado não substitui a avaliação completa da página.
5. Na aba WCAG, marque os itens revisados. Na aba Glossário, combine uma categoria com a busca. No Quiz, escolha tema e duração antes de começar.
6. Na página inicial, alterne as duas versões do laboratório. No Quiz, revise respostas e desempenho por categoria e refaça a rodada quando terminar.

## Créditos e referências

- [GitHub de Arthur Moura Campos](https://github.com/mourazks)
- [Portfólio](https://mourazks.github.io/portfolioHUB)
- [W3C: WCAG](https://www.w3.org/WAI/standards-guidelines/wcag/)
- [Nielsen Norman Group: 10 heurísticas de usabilidade](https://www.nngroup.com/articles/ten-usability-heuristics/)

Projeto acadêmico, sem fins comerciais.
