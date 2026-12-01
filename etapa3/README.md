# UX Lab — Relatório Técnico e Documentação Completa (Versão Final · Etapa 3)

Documentação técnica, arquitetural e acadêmica completa do projeto **UX Lab**, desenvolvido como Projeto Final da disciplina de **Desenvolvimento de Interfaces (2/2026)** do **Centro Universitário de Brasília (UniCEUB)**, sob orientação do **Prof. Dr. Felipe Batista da Silva**.

- **Autor:** Arthur Moura Campos
- **RA:** 22602304
- **Site publicado (Versão Final — Etapa 3):** [https://mourazks.github.io/ux-lab/etapa3/](https://mourazks.github.io/ux-lab/etapa3/)
- **Repositório completo (Etapas 1, 2 e 3):** [https://github.com/mourazks/ux-lab](https://github.com/mourazks/ux-lab)
- **Stack:** 100% HTML5 semântico, CSS3 moderno e JavaScript Vanilla (ES6+), sem frameworks, sem bibliotecas externas de UI e sem etapa de build.

---

## Sumário

- [Parte A — Paletas de Cores, Psicologia, Branding e WCAG](#parte-a--paletas-de-cores-psicologia-branding-e-wcag)
  - [A.1 Paletas de Cores e Tokens CSS](#a1-paletas-de-cores-e-tokens-css)
  - [A.2 Matemática de Contraste WCAG 2.2 AA](#a2-matemática-de-contraste-wcag-22-aa)
  - [A.3 Psicologia das Cores, Branding e Implicações](#a3-psicologia-das-cores-branding-e-implicações)
- [Parte B — Design, Arquitetura de Informação e Engajamento](#parte-b--design-arquitetura-de-informação-e-engajamento)
  - [B.1 Propósito e Ciclo de Engajamento](#b1-propósito-e-ciclo-de-engajamento)
  - [B.2 Inventário Completo de Páginas e Recursos](#b2-inventário-completo-de-páginas-e-recursos)
- [Parte C — Processo de Construção e Fundamentação Teórica](#parte-c--processo-de-construção-e-fundamentação-teórica)
  - [C.1 Redação: Acessibilidade, Usabilidade e Cores no UX Lab](#c1-redação-acessibilidade-usabilidade-e-cores-no-ux-lab)
  - [C.2 Evolução Passo a Passo (Etapa 1 → Etapa 2 → Etapa 3)](#c2-evolução-passo-a-passo-etapa-1--etapa-2--etapa-3)
- [Parte D — Ferramentas, IAs e Referências](#parte-d--ferramentas-ias-e-referências)
- [Parte E — Engenharia de Código (HTML5, CSS3 e JavaScript)](#parte-e--engenharia-de-código-html5-css3-e-javascript)
  - [E.1 Árvore de Arquivos e Links Diretos para o Código-Fonte](#e1-árvore-de-arquivos-e-links-diretos-para-o-código-fonte)
  - [E.2 Arquitetura HTML5 e Mapa de Atributos WAI-ARIA](#e2-arquitetura-html5-e-mapa-de-atributos-wai-aria)
  - [E.3 Arquitetura CSS3 (`css/style.css`)](#e3-arquitetura-css3-cssstylecss)
  - [E.4 Arquitetura JavaScript (`js/dados.js` e `js/main.js`)](#e4-arquitetura-javascript-jsdadosjs-e-jsmainjs)
  - [E.5 Matriz de Conformidade WCAG 2.2 AA](#e5-matriz-de-conformidade-wcag-22-aa)
  - [E.6 Matriz das 10 Heurísticas de Nielsen](#e6-matriz-das-10-heurísticas-de-nielsen)
- [Apêndice — Links de Acesso e Execução Local](#apêndice--links-de-acesso-e-execução-local)

---

## Parte A — Paletas de Cores, Psicologia, Branding e WCAG

### A.1 Paletas de Cores e Tokens CSS

Toda a identidade cromática do UX Lab foi construída com **Custom Properties (variáveis CSS)** declaradas no seletor `:root` em [`css/style.css`](./css/style.css). Os modos **Claro**, **Escuro** e **Alto Contraste** não duplicam regras de layout: eles apenas sobrescrevem os tokens de cor quando os atributos `data-theme="dark"` ou `data-contrast="high"` são aplicados à tag `<html>`.

#### 1. Tema Claro (Editorial Papel)
| Token CSS | Hexadecimal | Papel Semântico | Justificativa Técnica |
| :--- | :---: | :--- | :--- |
| `--bg` | `#F6F4EF` | Fundo principal | Tom de papel quente que reduz o brilho excessivo do branco puro em leituras longas. |
| `--surface` | `#FFFFFF` | Cartões, painéis e inputs | Cria separação limpa de profundidade em relação ao fundo `#F6F4EF`. |
| `--text` | `#141413` | Texto principal | Carvão profundo de altíssimo contraste sobre papel e branco. |
| `--primary` | `#1B43D6` | Marca, links, CTAs e foco | Azul editorial calibrado para superar `4,5:1` sobre fundo claro. |
| `--accent` | `#C2410C` | Destaques e tags | Terracota editorial com contraste adequado para ênfases pontuais. |
| `--success` | `#156F3A` | Confirmações e aprovações | Verde escurecido para manter legibilidade AA em textos e badges. |
| `--error` | `#9C2B16` | Erros de validação e reprovações | Vermelho fechado reservado exclusivamente para estados de erro. |
| `--field-border` | `#737067` | Bordas de campos de formulário | Calibrada para atender o critério **WCAG 1.4.11** (contraste não textual >= `3:1`). |

#### 2. Tema Escuro (`data-theme="dark"` — Carvão)
| Token CSS | Hexadecimal | Papel Semântico | Justificativa Técnica |
| :--- | :---: | :--- | :--- |
| `--bg` | `#0E1013` | Fundo principal escuro | Carvão profundo para evitar o halo de contraste extremo do preto absoluto no modo padrão. |
| `--primary` | `#7CA0FF` | Marca e links | Azul clareado especificamente para não desaparecer sobre o fundo escuro. |
| `--accent` | `#F59E0B` | Destaques | Âmbar luminoso com alta legibilidade em ambientes escuros. |
| `--success` | `#4ADE80` | Confirmações | Verde claro com alto contraste sobre superfícies escuras. |
| `--error` | `#FF9C8A` | Alertas e erros | Coral claro legível sem causar vibração óptica sobre fundo escuro. |
| `--field-border` | `#6B7485` | Bordas de campos | Garante identificação clara dos limites de inputs no modo escuro. |

#### 3. Modo Alto Contraste (`data-contrast="high"`)
Voltado para usuários com baixa visão severa ou sensibilidade extrema a baixo contraste:
- **Fundo:** Preto puro (`#000000`)
- **Texto:** Branco puro (`#FFFFFF`) — razão máxima `21:1`
- **Destaques e foco:** Amarelo puro (`#FFFF00`)
- **Links e ações:** Ciano puro (`#00FFFF`)

### A.2 Matemática de Contraste WCAG 2.2 AA

No módulo `iniciarContraste()` de [`js/main.js`](./js/main.js), o UX Lab implementa a fórmula oficial do W3C para cálculo de razão de contraste em tempo real:

1. **Normalização sRGB:** Cada canal hexadecimal (`R`, `G`, `B`) é convertido para o intervalo `[0, 1]`.
2. **Linearização:** Para cada canal `c`, se `c <= 0.03928`, usa-se `c / 12.92`; caso contrário, `((c + 0.055) / 1.055) ^ 2.4`.
3. **Luminância Relativa (`L`):**
   ```text
   L = 0.2126 * R_lin + 0.7152 * G_lin + 0.0722 * B_lin
   ```
4. **Razão de Contraste:**
   ```text
   Contraste = (L_maior + 0.05) / (L_menor + 0.05)
   ```
5. **Limiares avaliados automaticamente:**
   - **WCAG AA Texto Normal:** `>= 4,5:1`
   - **WCAG AA Texto Grande / UI:** `>= 3,0:1`
   - **WCAG AAA Texto Normal:** `>= 7,0:1`

### A.3 Psicologia das Cores, Branding e Implicações

- **Identidade e Branding:** O nome **UX Lab** comunica um espaço de experimentação prática. Essa identidade se sustenta na repetição consistente da paleta editorial, da família tipográfica (`Space Grotesk` nos títulos, `Plus Jakarta Sans` na leitura e `JetBrains Mono` nos dados técnicos) e dos ícones em **SVG inline** (todos os emojis foram removidos na Etapa 3).
- **Psicologia aplicada:** O azul editorial (`#1B43D6` / `#7CA0FF`) reforça confiança e foco analítico; o terracota/âmbar (`#C2410C` / `#F59E0B`) direciona atenção sem a agressividade do vermelho; o verde (`#156F3A` / `#4ADE80`) sinaliza progresso e validação; o vermelho (`#9C2B16` / `#FF9C8A`) é restrito a erros. Os neutros dominam a área visual (referência aproximada à regra 60-30-10) para manter a leitura confortável.
- **Implicações de acessibilidade:** Como o daltonismo afeta a percepção de matizes, a cor nunca atua sozinha (**WCAG 1.4.1**). Todo estado de erro ou feedback é acompanhado de texto explícito, atributos ARIA (`role="alert"` ou `role="status"`) e ícones vetoriais.

---

## Parte B — Design, Arquitetura de Informação e Engajamento

### B.1 Propósito e Ciclo de Engajamento

O UX Lab foi estruturado para transformar o estudo de interfaces em um ciclo ativo de 5 passos:
1. **Entender** o conceito na Home e nas abas teóricas (`UX`, `UI`, `WCAG`, `Cores`).
2. **Comparar** uma interface problemática com uma corrigida no **Laboratório Antes vs. Depois**.
3. **Experimentar** combinações reais no **Testador de Contraste ao Vivo**.
4. **Auditar** uma interface com o **Checklist WCAG** salvo no navegador.
5. **Validar** o aprendizado no **Quiz de Diagnóstico** com 18 cenários práticos.

### B.2 Inventário Completo de Páginas e Recursos

| Página | Arquivo | Elementos e Funcionalidades Implementadas |
| :--- | :--- | :--- |
| **Início** | [`index.html`](./index.html) | Hero editorial, Carrossel acessível com pausa manual (WCAG 2.2.2) e indicadores, **Laboratório Antes vs. Depois** com lista dinâmica de auditoria, e Cartões de navegação para as demais áreas. |
| **Heurísticas** | [`heuristicas.html`](./heuristicas.html) | Renderização dinâmica das 10 Heurísticas de Nielsen com definição e exemplo prático, busca instantânea sem acento (`normalize('NFD')`), botão de limpar e contador `aria-live="polite"`. |
| **Pesquisa** | [`pesquisa.html`](./pesquisa.html) | 6 abas WAI-ARIA navegáveis por teclado e hash de URL (`#ux`, `#ui`, `#wcag`, `#cores`, `#glossario`, `#quiz`): processo de UX em blocos expansíveis, amostras de UI, **Checklist WCAG** (8 itens + `role="progressbar"` + `localStorage`), **Testador de Contraste ao Vivo** com paletas rápidas, **Glossário** (24 termos + filtros por categoria + busca) e **Quiz de Diagnóstico** (18 cenários, escolha de tema/quantidade, Fisher-Yates, placar por categoria e revisão). |
| **Contato** | [`contato.html`](./contato.html) | Formulário de demonstração acadêmica (sem envio a servidor) com `novalidate`, validação via JS, Regex de e-mail, contador de caracteres em tempo real, `aria-invalid`, `role="alert"` e foco automático no primeiro campo inválido. |
| **Login** | [`login.html`](./login.html) | Demonstração acadêmica de autenticação no cliente (sem armazenamento de credenciais) com validação acessível via JS, mensagens orientativas (Heurística 9) e feedback claro de simulação. |
| **Global (todas)** | [`js/main.js`](./js/main.js) | Script anti-FOUC no `<head>`, Skip Link, cabeçalho `sticky` com `aria-current="page"`, menu hambúrguer mobile (`< 800px`), rodapé padronizado e **Painel de Acessibilidade** injetado dinamicamente (Modo Escuro, Alto Contraste, Fonte `80%–150%`, Movimento Reduzido e fechamento por `Escape`). |

---

## Parte C — Processo de Construção e Fundamentação Teórica

### C.1 Redação: Acessibilidade, Usabilidade e Cores no UX Lab

#### Introdução
Quando comecei o UX Lab, achei que a parte mais difícil seria programar o carrossel e as abas. Não foi. O que mais deu trabalho foi decidir coisas que parecem pequenas, como a cor de uma borda, o contraste de um botão ou o texto de uma mensagem de erro. Foi aí que entendi por que a disciplina fala tanto de UX e UI, de WCAG e das heurísticas de Nielsen. Neste texto explico cada um desses temas e mostro onde eles aparecem na versão final do meu site.

#### UX e UI
UX quer dizer experiência do usuário. É tudo o que a pessoa sente e percebe desde que abre o site até terminar o que foi fazer lá. UI quer dizer interface do usuário. É a parte que se vê e se toca: botões, cores, fontes, ícones e o layout. Don Norman, que popularizou o termo UX, usava o exemplo das portas. Uma porta em que você puxa quando deveria empurrar tem um problema de design, e o erro é da porta, não da pessoa.

Costumo pensar que a UI é a porta e a UX é conseguir entrar na sala sem passar vergonha. No UX Lab, a UI são os cartões, o menu, a tipografia e o carrossel. A UX é o visitante achar as dez heurísticas sem se perder, entender a diferença entre uma interface quebrada e uma corrigida no laboratório da página inicial, ou conseguir preencher o formulário sem errar duas vezes. Um site pode ser bonito e ter UX ruim, por exemplo quando o botão chama atenção mas ninguém entende o que ele faz. O contrário também acontece. Por isso, na etapa 1 fiz primeiro a estrutura básica e só depois fui refinando o visual até chegar no design editorial da etapa 3.

#### Usabilidade e as heurísticas de Nielsen
Usabilidade é a facilidade com que alguém aprende a usar um sistema e consegue o que queria. Jakob Nielsen resumiu isso em 10 heurísticas, que são regras práticas para avaliar uma interface. Não são leis rígidas, servem como lista de conferência. Usei várias no site, e a página Heurísticas mostra um exemplo real de cada uma:
- **Visibilidade do status (1):** ao buscar termos no glossário ou nas heurísticas, o contador atualiza na hora; ao enviar o formulário de contato, o site confirma que a mensagem foi registrada em modo de simulação.
- **Controle e liberdade (3):** o carrossel tem botão de pausar reprodução automática, as buscas têm botão para limpar e o usuário pode refazer ou trocar o tema do Quiz de Diagnóstico quando quiser.
- **Consistência (4):** o menu e o rodapé são iguais em todas as páginas, e o botão de acessibilidade fica sempre no mesmo lugar.
- **Prevenção de erros (5):** o campo de e-mail usa `type="email"` e o formulário valida os dados antes de concluir o envio simulado.
- **Flexibilidade (7):** o painel de acessibilidade deixa cada pessoa ajustar o tema, o tamanho da fonte, o alto contraste e a redução de movimento.
- **Ajudar a corrigir erros (9):** em vez de um aviso genérico como "campo inválido", o site escreve "Digite um e-mail válido, como nome@exemplo.com", mostrando qual foi o problema e como resolver.

Percebi que a heurística 9 é a que mais muda a sensação de usar o site. Uma mensagem de erro mal escrita faz o usuário se sentir perdido, e uma bem escrita só mostra o caminho.

#### Acessibilidade e a WCAG
Acessibilidade é garantir que pessoas com limitações diferentes consigam usar o site. Isso inclui baixa visão, daltonismo, dificuldade de usar o mouse, surdez e dificuldades de leitura ou atenção. Também ajuda quem está com o celular no sol ou com a mão machucada. No Brasil, a Lei Brasileira de Inclusão (Lei 13.146/2015, art. 63) prevê acessibilidade para sites de empresas e órgãos públicos, e o governo federal adota o modelo eMAG como referência para portais públicos — ambos serviram de contexto para entender a importância do tema.

A WCAG (Web Content Accessibility Guidelines) é o guia do W3C sobre o assunto. Usei a versão 2.2, que se organiza em quatro princípios conhecidos pela sigla POUR: perceptível, operável, compreensível e robusto. Ela tem três níveis de conformidade (A, AA e AAA), e eu escolhi o nível AA como meta do projeto.

Os critérios que mais apareceram na prática foram estes:
- **1.4.3 (contraste do texto):** texto normal precisa de pelo menos 4,5:1 contra o fundo, e texto grande de 3:1. Para demonstrar isso na prática, programei um Testador de Contraste ao Vivo em JavaScript na aba Cores, usando a fórmula oficial de luminância relativa da WCAG.
- **1.4.11 (contraste não textual):** exige contraste mínimo de 3:1 para informações visuais necessárias para identificar componentes de interface e seus estados. Criei a variável `--field-border` (`#737067` no modo claro e `#6B7485` no escuro) justamente para garantir que os limites dos campos de formulário fiquem bem identificáveis.
- **1.4.1 (cor não pode ser a única informação):** os erros de formulário combinam cor, texto explicativo e `role="alert"`; já o feedback do Quiz de Diagnóstico combina cor, texto, `role="status"` e ícone SVG.
- **2.4.7 (foco visível):** com `:focus-visible`, os controles reais do site e da versão corrigida do laboratório exibem um contorno de 3px ao navegar com a tecla Tab (apenas a amostra problemática do laboratório remove o foco de propósito, para fins didáticos).
- **2.2.2 (pausar movimento):** o carrossel pode ser pausado manualmente e para sozinho quando o modo de movimento reduzido está ativo.

Além disso, o site tem o link "Pular para o conteúdo", abas no padrão WAI-ARIA com navegação por setas, ilustrações SVG com texto alternativo, um Checklist Interativo de auditoria WCAG na página de Pesquisa e o painel de acessibilidade (com ícone vetorial SVG no canto da tela) que salva tema, alto contraste, tamanho da fonte (80% a 150%) e redução de movimento no `localStorage`.

#### Paletas de cores, Psicologia e Branding
Paleta de cores é o conjunto de cores escolhido para um projeto. Em desenvolvimento web e de aplicativos ela define a identidade visual, guia o olhar do usuário e influencia diretamente a legibilidade. O processo seguido partiu do objetivo educativo do site, definindo cor principal, destaque, estados e neutros (usando a regra 60-30-10 como referência aproximada), validando o contraste AA e centralizando tudo em variáveis CSS no `:root`.

Na versão final, o tema claro usa papel quente (`#F6F4EF`), superfícies brancas (`#FFFFFF`), texto carvão (`#141413`), azul editorial (`#1B43D6`), terracota (`#C2410C`), verde (`#156F3A`) e erro (`#9C2B16`). No tema escuro, o fundo passa para carvão (`#0E1013`), o azul clareia para `#7CA0FF`, o destaque vira âmbar (`#F59E0B`), o sucesso fica em `#4ADE80` e o erro em `#FF9C8A`. No alto contraste, alterna para preto (`#000000`), branco (`#FFFFFF`), amarelo (`#FFFF00`) e ciano (`#00FFFF`).

#### Conclusão
Construir o UX Lab em três etapas mostrou que acessibilidade e usabilidade não são detalhes que se colocam no final. Elas mudam as decisões desde o início, da escolha das cores até a estrutura do HTML. Também ficou claro que testar vale mais do que supor: criar ferramentas interativas como o verificador de contraste e a comparação de uma interface problemática contra uma corrigida ajudou a enxergar na prática o impacto de cada detalhe. O principal ganho foi passar a projetar pensando primeiro em quem vai usar o site, e não só em como ele parece na tela.

### C.2 Evolução Passo a Passo (Etapa 1 → Etapa 2 → Etapa 3)

1. **Etapa 1 — Fundação ([`../etapa1`](../etapa1)):** Criação do esqueleto semântico em HTML5, estrutura de cabeçalho/rodapé, primeiras variáveis CSS no `:root` e suporte básico a alternância de tema claro/escuro.
2. **Etapa 2 — Conteúdo e Interação ([`../etapa2`](../etapa2)):** Expansão para múltiplas páginas (`heuristicas.html` e `pesquisa.html`), implementação das abas WAI-ARIA, busca instantânea, menu responsivo e painel de acessibilidade com persistência em `localStorage`.
3. **Etapa 3 — Redesign Editorial e Laboratório (`./`):** Reescrita visual para estética editorial, substituição integral de emojis por SVGs inline, 5 ilustrações vetoriais novas, inclusão do Laboratório Antes vs. Depois, Testador de Contraste ao Vivo, Checklist WCAG, Glossário expandido (24 termos) e Quiz de Diagnóstico (18 cenários).

---

## Parte D — Ferramentas, IAs e Referências

### Ferramentas Aplicadas
- **Desenvolvimento e Auditoria:** Visual Studio Code, Ubuntu Linux, DevTools (inspeção de DOM, acessibilidade e viewport responsivo de `390px` a desktop).
- **Versionamento e Publicação:** Git, GitHub e GitHub Pages.
- **Apoio de Inteligência Artificial:** Modelos de linguagem (**Gemini**, **Claude** e **Codex**) utilizados de forma transparente como apoio para revisão técnica de acessibilidade WCAG, refatoração de código, revisão textual e estruturação da documentação, com validação e integração manual no repositório.

### Referências Técnicas e Bibliográficas
- **W3C — Web Content Accessibility Guidelines (WCAG) 2.2:** [https://www.w3.org/TR/WCAG22/](https://www.w3.org/TR/WCAG22/)
- **W3C — WAI-ARIA Authoring Practices Guide (APG):** [https://www.w3.org/WAI/ARIA/apg/](https://www.w3.org/WAI/ARIA/apg/)
- **Nielsen Norman Group — 10 Usability Heuristics for User Interface Design:** [https://www.nngroup.com/articles/ten-usability-heuristics/](https://www.nngroup.com/articles/ten-usability-heuristics/)
- **NORMAN, Don.** *O Design do Dia a Dia* (*The Design of Everyday Things*).
- **Brasil — Lei Brasileira de Inclusão da Pessoa com Deficiência (Lei nº 13.146/2015, art. 63):** [https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm)
- **Governo Federal — eMAG (Modelo de Acessibilidade em Governo Eletrônico):** [https://emag.governoeletronico.gov.br/](https://emag.governoeletronico.gov.br/)
- **MDN Web Docs (HTML, CSS, JavaScript e Acessibilidade):** [https://developer.mozilla.org/](https://developer.mozilla.org/)

---

## Parte E — Engenharia de Código (HTML5, CSS3 e JavaScript)

### E.1 Árvore de Arquivos e Links Diretos para o Código-Fonte

Todos os arquivos completos do projeto podem ser inspecionados diretamente clicando nos links abaixo:

```text
etapa3/
├── index.html          → Página Inicial (Hero, Carrossel, Laboratório Antes vs. Depois)
├── heuristicas.html    → As 10 Heurísticas de Nielsen com busca sem acento
├── pesquisa.html       → Abas WAI-ARIA (UX, UI, WCAG, Cores, Glossário e Quiz)
├── contato.html        → Formulário de Contato com validação acessível
├── login.html          → Demonstração de Login com validação acessível
├── css/
│   └── style.css       → Design System, tokens, temas, grid e responsividade
├── js/
│   ├── dados.js        → Camada de dados (Heurísticas, Glossário, Slides e Quiz)
│   └── main.js         → Camada de lógica, DOM, WCAG, eventos e persistência
├── img/                → 5 ilustrações vetoriais SVG
└── README.md           → Esta documentação técnica
```

**Acesso direto aos scripts e folhas de estilo:**
- HTML: [`index.html`](./index.html) · [`heuristicas.html`](./heuristicas.html) · [`pesquisa.html`](./pesquisa.html) · [`contato.html`](./contato.html) · [`login.html`](./login.html)
- CSS: [`css/style.css`](./css/style.css)
- JavaScript: [`js/dados.js`](./js/dados.js) · [`js/main.js`](./js/main.js)
- Vetores: [`img/`](./img/)

### E.2 Arquitetura HTML5 e Mapa de Atributos WAI-ARIA

| Recurso / Padrão | Atributos / Tags Utilizados | Finalidade de Acessibilidade |
| :--- | :--- | :--- |
| Landmarks semânticas | `<header>`, `<nav>`, `<main id="conteudo">`, `<section>`, `<footer>` | Permite navegação rápida por regiões em leitores de tela. |
| Skip Link | `<a class="skip-link" href="#conteudo">` | Permite pular o menu repetitivo com um único `Tab` (WCAG 2.4.1). |
| Página atual | `aria-current="page"` | Informa verbalmente qual página está ativa no menu. |
| Abas WAI-ARIA | `role="tablist"`, `role="tab"`, `aria-selected`, `aria-controls`, `role="tabpanel"`, `hidden` | Implementa o padrão oficial APG com navegação por setas, `Home` e `End`. |
| Alertas e Status | `role="alert"`, `role="status"`, `aria-live="polite"`, `aria-invalid="true"` | Anuncia erros de formulário, resultados do Quiz e contadores de busca sem roubar contexto indevidamente. |
| Progresso | `role="progressbar"`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax` | Comunica o percentual concluído no Checklist de Auditoria WCAG. |
| Ícones decorativos | `aria-hidden="true"` nos `<svg>` inline | Impede que leitores de tela tentem ler gráficos puramente decorativos. |

### E.3 Arquitetura CSS3 (`css/style.css`)

- **Design Tokens em `:root`:** Centralização de cores, raios de borda, sombras e família tipográfica, permitindo alternância instantânea entre tema claro, escuro e alto contraste.
- **Tipografia Fluida:** Uso de `clamp()` para escalar títulos e espaçamentos continuamente entre celulares (`390px`) e telas largas.
- **Grid Responsivo Intrínseco:** `display: grid` combinado com `repeat(auto-fit, minmax(...))` reorganiza cartões automaticamente sem excesso de breakpoints.
- **Foco Visível (`:focus-visible`):** Contorno de `3px` exibido apenas na navegação por teclado (`Tab`), mantendo o visual limpo para cliques de mouse.
- **Navegação por Âncoras:** `scroll-padding-top` e `scroll-margin-top` compensam a altura do cabeçalho `sticky` ao navegar para hashes como `pesquisa.html#cores`.
- **Movimento Reduzido:** Suporte simultâneo à preferência do sistema operacional (`@media (prefers-reduced-motion: reduce)`) e ao controle manual do painel de acessibilidade.
- **Isolamento Didático:** No Laboratório Antes vs. Depois, as falhas propositais ficam estritamente confinadas à classe `.demo-card.is-problematic`, preservando a conformidade AA do restante da página.

### E.4 Arquitetura JavaScript (`js/dados.js` e `js/main.js`)

O código foi dividido em **camada de dados** ([`js/dados.js`](./js/dados.js)) e **camada de comportamento** ([`js/main.js`](./js/main.js)) para facilitar manutenção e leitura.

#### Estruturas de Dados (`js/dados.js`)
- `HEURISTICAS`: Array com as 10 heurísticas de Nielsen (número, título, resumo e exemplo aplicado).
- `GLOSSARIO`: Array com 24 termos técnicos (termo, categoria, definição e exemplo prático).
- `SLIDES`: Array de slides do carrossel da página inicial.
- `QUIZ_DIAGNOSTICO`: Banco com 18 cenários práticos divididos em 3 temas, cada um com enunciado, alternativas, índice correto e explicação técnica.

#### Módulos e Algoritmos (`js/main.js`)
| Função | Algoritmo / Comportamento |
| :--- | :--- |
| `ler(chave, padrao)` / `salvar(chave, valor)` | Acesso seguro ao `localStorage` protegido por `try / catch` contra ambientes com armazenamento restrito. |
| `normalizar(texto)` | `texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()` — permite buscas que ignoram acentuação e maiúsculas/minúsculas. |
| `criarPainelAcessibilidade()` | Injeta o botão flutuante e o painel em todas as páginas via `document.createElement`, gerencia tema, alto contraste, fonte (`80%–150%`), movimento reduzido e fechamento com `Escape` devolvendo o foco ao botão. |
| `iniciarAbas()` | Gerencia troca de abas por clique, teclado (`ArrowLeft`, `ArrowRight`, `Home`, `End`) e sincronização com `location.hash` / `hashchange`. |
| `iniciarContraste()` | Calcula luminância relativa e razão de contraste WCAG em tempo real, atualiza selos AA/AAA e aplica paletas rápidas via `btn.dataset.colorPreset`. |
| `embaralhar(lista)` / `iniciarQuizDiagnostico()` | Implementa o embaralhamento **Fisher-Yates** sem repetição, filtra por tema e quantidade, exibe feedback imediato com `role="status"` + SVG e calcula desempenho por categoria. |
| `iniciarGlossario()` | Combina filtro de categoria e busca em tempo real no evento `input` sem recarregar a página. |
| `iniciarContato()` / `iniciarLogin()` | Usa `e.preventDefault()`, valida campos com Regex, exibe mensagens específicas (Heurística 9), marca `aria-invalid` e move o foco para o primeiro campo com erro. |

### E.5 Matriz de Conformidade WCAG 2.2 AA

| Critério | Nível | Implementação no UX Lab |
| :--- | :---: | :--- |
| **1.1.1 Conteúdo Não Textual** | A | `alt` descritivo nas ilustrações SVG e `aria-hidden="true"` em ícones decorativos. |
| **1.4.1 Uso de Cor** | A | Erros de formulário usam cor + texto + `role="alert"`; Quiz usa cor + texto + `role="status"` + ícone SVG. |
| **1.4.3 Contraste (Mínimo)** | AA | Paletas claro, escuro e alto contraste calibradas para >= `4,5:1` (texto normal) e >= `3:1` (texto grande). |
| **1.4.11 Contraste Não Textual** | AA | `--field-border` calibrada para >= `3:1` nos limites dos campos de formulário. |
| **2.1.1 Teclado** | A | Navegação completa sem mouse em menus, carrossel, abas, filtros, checklist, quiz, formulários e painel. |
| **2.2.2 Pausar, Parar, Ocultar** | A | Botão manual de pausa no carrossel + parada automática com movimento reduzido. |
| **2.4.1 Ignorar Blocos** | A | Link "Pular para o conteúdo" (`skip-link`) em todas as páginas. |
| **2.4.7 Foco Visível** | AA | Contorno nítido de `3px` com `:focus-visible` nos controles reais do site. |

### E.6 Matriz das 10 Heurísticas de Nielsen

| # | Heurística | Aplicação Prática |
| :-: | :--- | :--- |
| **1** | Visibilidade do status do sistema | Contadores em tempo real nas buscas, barra de progresso no Checklist e confirmação imediata nos formulários. |
| **2** | Correspondência entre sistema e mundo real | Linguagem clara em português com exemplos práticos e comparações visuais diretas. |
| **3** | Controle e liberdade do usuário | Pausa no carrossel, botão de limpar buscas, troca livre de tema e reinício do Quiz a qualquer momento. |
| **4** | Consistência e padrões | Cabeçalho, rodapé, tipografia, paleta editorial e posição do painel idênticos nas 5 páginas. |
| **5** | Prevenção de erros | Inputs tipados (`type="email"`), dicas de formato e validação antes da confirmação simulada. |
| **6** | Reconhecimento em vez de memorização | Rótulos visíveis em todos os campos, filtros explícitos e destaque da página/aba ativa. |
| **7** | Flexibilidade e eficiência de uso | Painel de acessibilidade persistente, atalhos de teclado nas abas e paletas rápidas no Testador de Contraste. |
| **8** | Estética e design minimalista | Layout editorial limpo, com hierarquia clara e sem elementos supérfluos. |
| **9** | Ajudar usuários a diagnosticar e recuperar erros | Mensagens orientativas como *"Digite um e-mail válido, como nome@exemplo.com"* com foco automático. |
| **10** | Ajuda e documentação | Glossário pesquisável (24 termos), Laboratório Antes vs. Depois e esta documentação técnica completa. |

---

## Apêndice — Links de Acesso e Execução Local

### Links Publicados (GitHub Pages)
- **Site Final (Etapa 3):** [https://mourazks.github.io/ux-lab/etapa3/](https://mourazks.github.io/ux-lab/etapa3/)
- **Acesso direto às ferramentas da Pesquisa:**
  - Aba UX: [https://mourazks.github.io/ux-lab/etapa3/pesquisa.html#ux](https://mourazks.github.io/ux-lab/etapa3/pesquisa.html#ux)
  - Aba UI: [https://mourazks.github.io/ux-lab/etapa3/pesquisa.html#ui](https://mourazks.github.io/ux-lab/etapa3/pesquisa.html#ui)
  - Checklist WCAG: [https://mourazks.github.io/ux-lab/etapa3/pesquisa.html#wcag](https://mourazks.github.io/ux-lab/etapa3/pesquisa.html#wcag)
  - Testador de Contraste: [https://mourazks.github.io/ux-lab/etapa3/pesquisa.html#cores](https://mourazks.github.io/ux-lab/etapa3/pesquisa.html#cores)
  - Glossário (24 termos): [https://mourazks.github.io/ux-lab/etapa3/pesquisa.html#glossario](https://mourazks.github.io/ux-lab/etapa3/pesquisa.html#glossario)
  - Quiz de Diagnóstico: [https://mourazks.github.io/ux-lab/etapa3/pesquisa.html#quiz](https://mourazks.github.io/ux-lab/etapa3/pesquisa.html#quiz)
- **Versões anteriores (histórico evolutivo):**
  - Etapa 1: [https://mourazks.github.io/ux-lab/etapa1/](https://mourazks.github.io/ux-lab/etapa1/)
  - Etapa 2: [https://mourazks.github.io/ux-lab/etapa2/](https://mourazks.github.io/ux-lab/etapa2/)
- **Repositório no GitHub:** [https://github.com/mourazks/ux-lab](https://github.com/mourazks/ux-lab)

### Como Executar Localmente
Como o projeto não utiliza frameworks nem etapa de build, basta clonar o repositório e abrir o arquivo `etapa3/index.html` diretamente no navegador (ou via servidor estático simples):

```bash
git clone [https://github.com/mourazks/ux-lab.git](https://github.com/mourazks/ux-lab.git)
cd ux-lab/etapa3
python3 -m http.server 8000
# Acesse http://localhost:8000 no navegador
```
