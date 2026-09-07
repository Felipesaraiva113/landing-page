# PLAN.md — Landing Page "Formação Python: Primeiros Passos"

> Stack: React 19 + Vite 8 + JSX (sem TypeScript) + Tailwind CSS v4 (CSS-first via `@theme`).
> Status do projeto: scaffold inicial Vite (demo counter em `App.jsx`). Tailwind ainda não instalado.
> Decisões fechadas: (1) sem URL real de checkout → âncora interna `#checkout`; (2) captura de leads apenas mock; (3) depoimentos placeholder; (4) Tailwind v4 OK.

## 0. Pré-requisitos (antes dos componentes)

1. Instalar Tailwind v4: `npm i tailwindcss @tailwindcss/vite` e registrar `@tailwindcss/vite` em `vite.config.js`.
2. Reescrever `src/index.css` com `@import "tailwindcss"` + bloco `@theme` (seção 3). Remover demo `src/App.css`.
3. Atualizar `index.html`: `lang="pt-BR"`, `<title>Formação Python: Primeiros Passos</title>`, meta description + OG, `class="scroll-smooth"` no `<html>`.
4. Limpar `src/App.jsx` demo para composição das seções.

---

## 1. Estrutura de Arquivos e Pastas

Organização modular dentro de `src/components/`, com conteúdo isolado em `src/data/` e lógica em `src/hooks/`:

```text
landing-page/
├── index.html
├── PLAN.md
├── src/
│   ├── main.jsx              # entry: StrictMode + import index.css
│   ├── App.jsx               # composição: Header + <main> sections + Footer
│   ├── index.css             # tailwind + @theme navy/gold + base (smooth scroll)
│   ├── data/
│   │   ├── content.js        # headlines, CTAs, checkoutHref="#checkout", suporte/CNPJ
│   │   ├── features.js       # 6 benefícios { icon, title, description }
│   │   └── testimonials.js   # 6 placeholders { nome, cargo, initials, stars, texto }
│   ├── hooks/
│   │   ├── useLeadForm.js    # estado/validação/submit mock do formulário
│   │   └── useSmoothScroll.js# helper scrollToId(id)
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.jsx
│   │   │   └── Footer.jsx
│   │   ├── sections/
│   │   │   ├── Hero.jsx
│   │   │   ├── Features.jsx
│   │   │   ├── Testimonials.jsx
│   │   │   └── FinalCTA.jsx
│   │   ├── forms/
│   │   │   └── LeadForm.jsx  # nome + e-mail, variantes "hero" | "compact"
│   │   └── ui/
│   │       ├── Button.jsx    # variants: gold-primary | outline-gold | navy-on-gold | ghost
│   │       ├── SectionHeading.jsx # eyebrow + h2 + subtítulo padronizados
│   │       ├── StarRating.jsx
│   │       └── Logo.jsx      # marca Python premium (SVG + wordmark)
│   └── assets/
│       ├── hero-python.webp  # mockup código/preview do curso
│       └── avatars/          # placeholders (iniciais, sem fotos reais nesta fase)
```

Princípios: `sections/` orquestra layout; `ui/` é dumb/presentational; `data/` separa copy de JSX para troca futura sem refatorar componentes.

---

## 2. Árvore de Componentes e Conteúdo por Seção

```text
<App>
  <Header />                                            #top, sticky
  <main>
    <Hero id="hero"> <LeadForm variant="hero" /> </Hero> #lead
    <Features id="beneficios" />
    <Testimonials id="depoimentos" />
    <FinalCTA id="checkout"> <LeadForm variant="compact" /> </FinalCTA>
  </main>
  <Footer />
</App>
```

### 2.1 Header (`components/layout/Header.jsx`)

- Layout: `sticky top-0 z-50 bg-navy-950/90 backdrop-blur border-b border-gold-500/15`.
- Esquerda: `<Logo />` (ícone Python estilizado + "Formação Python").
- Menu reduzido/ausente de propósito (evitar pontos de fuga). Sem hambúrguer no mobile.
- Direita: `<Button variant="outline-gold" size="sm">` discreto "Quero começar" → `scrollToId('checkout')`.
- Mobile: apenas logo + CTA.

### 2.2 Hero Section (`components/sections/Hero.jsx`, `id="hero"` + âncora `id="lead"`)

- Fundo `bg-navy-950 text-white`, grid `grid-cols-1 lg:grid-cols-2 gap-10 items-center`.
- Coluna esquerda:
  - Eyebrow `text-gold-400 uppercase tracking-widest`: "100% para iniciantes".
  - H1 (promessa): "Aprenda Python do zero e crie seus primeiros programas em 30 dias — mesmo sem nunca ter programado."
  - Subheadline (validação): "Método passo a passo de lógica + Python, com exercícios guiados e suporte. Mais de 500 alunos iniciantes."
  - CTA principal `<Button variant="gold-primary">` alto contraste "Quero começar agora" → smooth scroll `#checkout`.
  - Microcopy: "Acesso imediato • Garantia de 7 dias".
  - `<LeadForm variant="hero" />` (nome + e-mail) para captura rápida. `id="lead-form"`.
- Coluna direita (mídia de impacto):
  - `hero-python.webp` (mockup de código/preview) + card flutuante "Seu primeiro código em 20 min" + badge "4.9★ por alunos".

### 2.3 Features (`components/sections/Features.jsx`, `id="beneficios"`)

- `SectionHeading`: eyebrow "O que você vai dominar", H2 "Feito para quem parte do absoluto zero".
- Grid `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6`.
- 6 cards (`data/features.js`), cada um `{ icon: SVG inline, title, description }`, foco na dor do aluno:
  1. Lógica sem jargão — entenda variáveis, condições e loops com linguagem simples.
  2. Python instalado do zero — ambiente pronto no Windows/Mac sem travar.
  3. Exercícios corrigidos passo a passo — nunca fique parado num erro.
  4. Mini-projetos para portfólio — saia com código publicado no GitHub.
  5. Suporte quando travar — ajuda para dúvidas de iniciante.
  6. Certificado + trilha pós-curso — saiba exatamente o próximo passo.
- Card: `rounded-2xl border border-white/10 bg-white/[0.03] hover:border-gold-400/60`, ícone `text-gold-400`.

### 2.4 Testimonials (`components/sections/Testimonials.jsx`, `id="depoimentos"`)

- Header com métrica de autoridade: "+ de 500 alunos • 4.9/5 de satisfação".
- Grid `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6`.
- Card: `<StarRating />` (5 estrelas, sendo 1 item 4.5 para realismo), texto placeholder curto, avatar de iniciais + nome/cargo fictícios (ex.: "Camila R. — Transição de carreira", "João P. — Estudante", "Marcos L. — Analista Jr.").
- Fonte: `data/testimonials.js` (troca futura por dados reais sem mexer no JSX).
- Faixa autoridade abaixo: "500+ alunos | 40+ aulas | 7 dias de garantia".

### 2.5 Final CTA (`components/sections/FinalCTA.jsx`, `id="checkout"`)

- Alto contraste: fundo gradiente dourado sobre navy (`bg-gradient-to-br from-gold-300 via-gold-400 to-gold-500 text-navy-950` ou card gold dentro de seção navy).
- H2 focado em ganho: "Quero começar agora e dar meus primeiros passos em Python."
- Sub: "Acesso por 1 ano, direto ao ponto, sem enrolação."
- CTA: `<Button variant="navy-on-gold">` "Quero começar agora" (href = `content.checkoutHref`, hoje `"#checkout"` — sem URL externa nesta fase) + `<LeadForm variant="compact" />` como alternativa de captura.
- Microcopy anti-atrito: "Garantia incondicional de 7 dias • Sem mensalidade • Acesso imediato".

### 2.6 Footer (`components/layout/Footer.jsx`)

- `bg-navy-950 text-slate-300 border-t border-white/10`, grid `grid-cols-1 md:grid-cols-3 gap-8`.
- Col 1 institucional: mini logo + frase "Formação premium de Python para absolutos iniciantes."
- Col 2 legal: CNPJ placeholder `00.000.000/0001-00`, e-mail `suporte@formacaopython.com.br`, links Termos de Uso / Política de Privacidade (`href="#"` com `aria-label`, troca futura por rotas reais).
- Col 3 sociais: ícones SVG YouTube / Instagram / LinkedIn.
- Barra inferior: `© 2026 Formação Python. Todos os direitos reservados.`

---

## 3. Responsividade e Estilização (Tailwind CSS v4, Mobile-First)

Estratégia: base = mobile 360px, escalar progressivamente.

| Breakpoint | Token | Uso |
|---|---|---|
| base | — | 1 coluna, form stacked, header só logo+CTA, `px-4` |
| `sm:640px` | `sm:` | Features 1→2 col, form inline, `sm:px-6` |
| `md:768px` | `md:` | Testimonials 1→2 col, footer 1→3 col, type scale up |
| `lg:1024px` | `lg:` | Hero 1→2 col (`lg:grid-cols-2`), container `lg:px-8` |
| `xl:1280px` | `xl:` | Apenas contenção/respiro, sem mudança estrutural |

- Container padrão: `max-w-6xl mx-auto px-4 sm:px-6 lg:px-8`.
- Layout: Flex para header/footer/CTA; Grid para hero/features/testimonials.
- Compensação do sticky: `scroll-mt-20` em todas as `sections` com `id`.
- Acessibilidade: contraste ouro-sobre-navy ≥ 4.5:1, `focus-visible:ring-2 ring-gold-400`, imagens com `alt`, erros do form com `aria-live`.

### 3.1 Extensão do tema (Tailwind v4 CSS-first em `src/index.css`)

```css
@import "tailwindcss";

@theme {
  --color-navy-950: #060F22;
  --color-navy-900: #0A1A33;
  --color-navy-800: #10294E;
  --color-navy-700: #1A3A68;

  --color-gold-300: #F6D87A;
  --color-gold-400: #E8B84A;
  --color-gold-500: #C9A227;
  --color-gold-600: #A8861B;

  --font-display: "Sora", system-ui, sans-serif;
  --font-sans: "Inter", system-ui, sans-serif;
}

html {
  scroll-behavior: smooth;
}

body {
  @apply bg-navy-950 text-white font-sans antialiased;
}
```

Uso: fundos `bg-navy-950/900`, texto `text-white/slate-300`, acentos `text-gold-400`, CTA primário `bg-gold-400 text-navy-950 hover:bg-gold-300`. Paleta remete ao azul/amarelo do Python (`#3776AB`/`#FFD43B`) com acabamento premium: navy profundo + dourado metálico dessaturado.

---

## 4. Gerenciamento de Estado e Interatividade

Sem store global — apenas `useState` local. Sem backend nesta fase.

### 4.1 `hooks/useLeadForm.js` (fonte única de verdade do form)

```js
// Estado:
fields: { nome: "", email: "" }
errors: { nome?: string, email?: string }
status: "idle" | "submitting" | "success" | "error"
```

- Validação (onBlur + onSubmit): nome ≥ 2 chars; e-mail `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`. Mensagens inline em vermelho + `aria-live="polite"`.
- Submit mock: `preventDefault` → `status="submitting"` (botão "Enviando..." disabled) → `await new Promise(r => setTimeout(r, 800))` → `status="success"` ("Inscrição recebida! Verifique seu e-mail.") + limpa campos; caminho de falha → `status="error"` + botão "Tentar novamente".
- Ponto único de troca futura: substituir o `setTimeout` por `fetch(endpoint)` sem alterar componentes.

### 4.2 `hooks/useSmoothScroll.js` + `components/forms/LeadForm.jsx`

- `scrollToId(id)` → `document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })`.
- Todos os CTAs (Header, Hero, FinalCTA) usam o helper; nenhum `href="#"` seco para navegação interna.
- `LeadForm` recebe `variant: "hero" | "compact"` (compact oculta label, placeholder curto, botão full-width no mobile).

---

## 5. Roadmap Build (checklist cronológico)

- [ ] **1. Setup:** instalar `tailwindcss @tailwindcss/vite`, registrar plugin no `vite.config.js`, reescrever `index.css` (@theme acima), atualizar `index.html` (pt-BR, title, meta/OG), remover demo `App.css`/`App.jsx`.
- [ ] **2. Fundação:** criar `data/content.js`, `ui/Button.jsx`, `ui/SectionHeading.jsx`, `ui/Logo.jsx`, `hooks/useSmoothScroll.js`.
- [ ] **3. Header:** `layout/Header.jsx` (sticky + CTA discreto → `#checkout`).
- [ ] **4. Form:** `hooks/useLeadForm.js` + `forms/LeadForm.jsx` (idle/submitting/success/error + validação).
- [ ] **5. Hero:** `sections/Hero.jsx` + asset `hero-python.webp` + integração `LeadForm`.
- [ ] **6. Features:** `data/features.js` + `sections/Features.jsx` (6 cards + ícones SVG).
- [ ] **7. Testimonials:** `data/testimonials.js` (placeholders) + `ui/StarRating.jsx` + `sections/Testimonials.jsx`.
- [ ] **8. FinalCTA:** `sections/FinalCTA.jsx` (`id="checkout"`, contraste ouro, microcopy garantia, sem URL externa).
- [ ] **9. Footer:** `layout/Footer.jsx` (CNPJ/e-mail placeholders, Termos/Privacidade `#`, sociais SVG).
- [ ] **10. Composição:** montar `App.jsx` (Header + main + Footer), conferir âncoras + `scroll-mt-20`.
- [ ] **11. QA:** `npm run dev` em 360/768/1024/1280px, testar form nos 4 estados, checar contraste/focus/alt, `npm run build` + `npm run lint` verdes.

> Notas de troca futura (fora do escopo mock): plugar URL real de checkout em `data/content.js#checkoutHref`, plugar endpoint de leads em `useLeadForm.js`, substituir `testimonials.js` e avatares por dados reais.
