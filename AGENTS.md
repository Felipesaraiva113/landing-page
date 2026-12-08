# AGENTS.md

## Project

React 19 + Vite 8 landing page (JavaScript/JSX, no TypeScript) + FastAPI/SQLAlchemy backend. Tailwind CSS v4 + Oxlint. Frontend structure: data/, hooks/, components/ui/, components/forms/, components/sections/, components/layout/. Backend structure: backend/app/, backend/tests/, backend/alembic/. Landing page "Formação Python: Primeiros Passos".

## Commands

- `npm run dev` — Vite dev server with HMR (proxy `/api` → `127.0.0.1:8000`)
- `npm run build` — production build (Tailwind compiled)
- `npm run lint` — run Oxlint
- `npm run preview` — preview production build
- `cd backend && .venv/bin/uvicorn app.main:app --reload --port 8000` — FastAPI
- `cd backend && .venv/bin/alembic upgrade head` — apply migrations
- `cd backend && .venv/bin/pytest` — backend test suite
- `cd backend && .venv/bin/ruff check app tests` — backend lint

Frontend has no test suite; backend tests live in `backend/tests/`.

## Structure

- `index.html` → entry, loads `src/main.jsx`, `lang="pt-BR"`, title "Formação Python: Primeiros Passos"
- `src/main.jsx` → renders `<App />` inside `<StrictMode>`, imports `index.css`
- `src/App.jsx` → composição: Header + <main> sections + Footer (Hero, Highlights, Features, HowItWorks, Testimonials, Faq, FinalCTA)
- `src/index.css` → `@import "tailwindcss"`, `@theme` (navy/gold palette, Sora/Inter fonts), `body { @apply bg-navy-950 text-white }`
- `src/lib/utils.js` → small `cn()` helper for className joining
- `src/data/` → `content.js` (inclui bloco `hero`), `features.js`, `testimonials.js` (campo opcional `photo`), `highlights.js`, `how-it-works.js`, `faq.js`
- `src/hooks/` → `useLeadForm.js` (status idle→submitting→success com reset temporizado), `useSmoothScroll.js`
- `src/components/ui/` → `Button.jsx`, `SectionHeading.jsx`, `Logo.jsx`, `StarRating.jsx`
- `src/components/forms/` → `LeadForm.jsx` (props opcionais `submitLabel`/`nameLabel`/`emailLabel` com defaults; usa useLeadForm)
- `src/components/sections/` → `Hero.jsx`, `Highlights.jsx` (faixa sem heading), `Features.jsx`, `HowItWorks.jsx`, `Testimonials.jsx`, `Faq.jsx` (sanfona com `useState` local), `FinalCTA.jsx` (fundo em 3 camadas: imagem + overlay ouro + conteúdo)
- `src/components/layout/` → `Header.jsx` (nav de âncoras + menu mobile, CTA → #lead-form), `Footer.jsx` (marca/sociais, institucional, contato, legal)
- `public/` → imagens do site (fundo `1358310.png`, logos Python e redes sociais)
- `backend/app/` → `main.py` (CORS, TrustedHost, docs off em produção, middlewares), `config.py`, `database.py`, `models.py`, `schemas.py`, `security.py` (SlowAPI + rate limit por e-mail), `api/students.py`
- `backend/tests/` → testes de cadastro, concorrência, validação, SQL injection, rate limit e headers
- `backend/alembic/` → migration inicial da tabela `students`

## Gotchas

- Imports usam alias `@` → `/src` (configurado em `vite.config.js`). Sem ele o build quebra com "Rolldown failed to resolve import".
- Linter is **Oxlint** (not ESLint). Config: `.oxlintrc.json`.
- `package.json` tem o typo `"laning-page"` como nome — este é o nome existente, não auto-corrija sem ser perguntado.
- Projeto usa `"type": "module"` (ES modules throughout).
- Tailwind v4 usa CSS-first em `src/index.css` com `@import` + `@theme` — não use PostCSS plugin.
- Cores exatas do CSS não existem na escala do Tailwind (`blue-500` ≠ `blue`): use valor arbitrário, ex. `focus:border-[#0000ff]`.
- `Button.jsx` mescla `className` externo via `cn()` (base + variante + tamanho + extras). Não reordene para `{...props}` após `className` — o spread sobrescreveria as variants em vez de mesclar.
- `Logo.jsx` não recebe props — `className` passado a ele é silenciosamente ignorado.
- `useLeadForm`: `validate(name, value)` exige o valor fresco do `onChange` (ler `fields` dentro do validate usa o valor anterior — off-by-one na mensagem de erro). `handleSubmit` valida sincronamente a partir de `fields` e bloqueia se houver erro; timers de sucesso encadeados no submit — nunca agende reset com `useEffect` + `setState` (oxlint `react/set-state-in-effect` acusa).
- Cards do `Testimonials`: nunca use `backdrop-blur` — um filtro por card causa repaint escalonado ao redimensionar; usar fundo sólido (`bg-white/5`).
- Overlay dourado do `FinalCTA`: opacidade ajustável nos sufixos (`from-gold-300/80 ...`); menor = mais imagem visível, maior = mais contraste do texto navy.
- O `Footer` tem 3 colunas: institucional, informações (CNPJ/e-mail) + links, e sociais (YouTube/Instagram/LinkedIn SVG).
- Build + lint devem ser sempre verificados na ordem: `npm run build && npm run lint`.
- Backend usa `.env` (não versionado). Copie de `backend/.env.example`; SQLite é o padrão local e PostgreSQL em produção via `DATABASE_URL`.
- Rate limit: IP via SlowAPI + e-mail via hash HMAC. Dev usa `memory://`; produção exige Redis (`RATE_LIMIT_STORAGE_URL`).
- `/api/students` é o único endpoint público de escrita; não crie rotas de listagem/admin. Docs são desativadas com `ENV=production`.
- Queries sempre via SQLAlchemy ORM/bind params; nunca concatenar entrada em SQL.
- Em produção, `VITE_API_URL` precisa apontar para o backend e `CORS_ORIGINS` deve incluir a origem do frontend.
