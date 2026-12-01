# UX Lab

Site educativo sobre **UX/UI, Heurísticas de Nielsen e Acessibilidade (WCAG)**. Projeto Final de Desenvolvimento de Interfaces 2/2026 · UniCEUB.

- **Autor:** Arthur Moura Campos · RA 22602304
- **Tecnologias:** HTML5, CSS3 e JavaScript puro

## Evolução do projeto

O site foi construído em 3 etapas. Cada pasta é uma versão completa e funcional.

| Etapa | O que tem | Código | Site |
| :--- | :--- | :---: | :---: |
| 1. Fundação | Página inicial, CSS base e tema claro/escuro | [etapa1](./etapa1) | [abrir](https://mourazks.github.io/ux-lab/etapa1/) |
| 2. Conteúdo e interação | Heurísticas, Pesquisa, abas, busca e painel de acessibilidade | [etapa2](./etapa2) | [abrir](https://mourazks.github.io/ux-lab/etapa2/) |
| 3. Finalização | Redesign editorial, laboratório Antes vs. Depois, contraste WCAG, checklist, glossário e quiz | [etapa3](./etapa3) | [abrir](https://mourazks.github.io/ux-lab/etapa3/) |

O histórico de commits mostra a ordem em que cada etapa foi publicada.

---

<details>
<summary><strong>Ver detalhes técnicos: o que foi melhorado e como o site foi construído</strong></summary>

<br>

### 1. Identidade visual e sistema de design (Etapa 2 → Etapa 3)
- **Paleta editorial e contraste AA:** Tokens CSS centralizados no `:root` (`css/style.css`): papel quente (`#F6F4EF`), texto carvão (`#141413`), azul editorial (`#1B43D6`) e terracota (`#C2410C`) no modo claro; carvão (`#0E1013`), azul claro (`#7CA0FF`) e âmbar (`#F59E0B`) no modo escuro; além do modo de alto contraste (preto, branco, amarelo e ciano).
- **Tipografia e layout:** `Space Grotesk` (títulos), `Plus Jakarta Sans` (leitura) e `JetBrains Mono` (rótulos técnicos), com escala fluida via `clamp()` e grid responsivo (`auto-fit` + `minmax`).
- **Gráficos e ícones:** Remoção de todos os emojis da interface, substituídos por ícones SVG inline (`aria-hidden="true"`) e cinco ilustrações vetoriais redesenhadas (`img/*.svg`).

### 2. Recursos interativos adicionados na versão final (`etapa3`)
- **Laboratório Antes vs. Depois (`index.html`):** Alterna entre um formulário com falhas propositais (baixo contraste, falta de `<label>`, botão genérico e foco invisível) e a versão corrigida no padrão WCAG AA, com lista dinâmica de auditoria.
- **Testador de Contraste ao Vivo (`pesquisa.html#cores`):** Calcula a razão de contraste em JavaScript usando a fórmula oficial de luminância relativa da WCAG (AA Normal `4,5:1`, AA Grande `3:1` e AAA `7:1`).
- **Checklist Interativo de Auditoria WCAG (`pesquisa.html#wcag`):** 8 critérios marcáveis com barra de progresso (`role="progressbar"`) salva no `localStorage`.
- **Glossário com filtros (`pesquisa.html#glossario`):** 24 termos com exemplos práticos, combinando busca sem acento (`normalize('NFD')`) com filtros por categoria (`UX`, `UI`, `Acessibilidade`, `Pesquisa`).
- **Quiz de Diagnóstico configurável (`pesquisa.html#quiz`):** 18 cenários reais em 3 temas, com escolha de quantidade, embaralhamento (Fisher-Yates), feedback imediato, desempenho por categoria e revisão expansível.
- **Formulários de Contato e Login (`contato.html`, `login.html`):** Demonstrações acadêmicas com validação no cliente via JavaScript (`novalidate`, Regex de e-mail, `aria-invalid`, `role="alert"` e foco no primeiro campo inválido), sem envio ou armazenamento de dados.

### 3. Arquitetura e acessibilidade (WCAG 2.2 AA)
- **Separação de camadas:** `js/dados.js` guarda os dados (heurísticas, glossário, slides e quiz) e `js/main.js` guarda a lógica e manipulação do DOM.
- **Prevenção de FOUC:** Script inline no `<head>` de todas as páginas lê o `localStorage` antes da renderização para evitar piscada branca no modo escuro.
- **Navegação assistiva:** Link "Pular para o conteúdo" (`skip-link`), foco visível com `:focus-visible`, abas WAI-ARIA operáveis por teclado, carrossel com pausa manual (WCAG 2.2.2), respeito a `prefers-reduced-motion` e painel de acessibilidade injetado em todas as páginas (fechável com `Escape`).

Para a documentação completa dos arquivos da versão final, acesse [`etapa3/README.md`](./etapa3/README.md).

</details>
