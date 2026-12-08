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
- `src/hooks/` → `useLeadForm.js` (idle→submitting→success/error, fetch para `/api/students`, timeout configurável)
- `src/lib/scroll.js` → `scrollToId(id)` com respeito a `prefers-reduced-motion`
- `src/data/curriculum.js` → cronograma de 10 aulas com datas e módulos
- `src/components/ui/` → `Button.jsx`, `SectionHeading.jsx`, `Logo.jsx` (aceita `size`/`showWordmark`/`className`), `StarRating.jsx`, `Container.jsx`, `Section.jsx`, `icons.jsx`
- `src/components/forms/` → `LeadForm.jsx` (props opcionais `submitLabel`/`nameLabel`/`emailLabel` com defaults; usa useLeadForm)
- `src/components/sections/` → `Hero.jsx`, `Highlights.jsx`, `HowItWorks.jsx`, `Curriculum.jsx`, `Features.jsx`, `Testimonials.jsx`, `Faq.jsx`, `FinalCTA.jsx` (imagem de fundo em grayscale + overlay navy)
- `src/components/layout/` → `Header.jsx` (nav de âncoras + menu mobile, CTA → #lead-form), `Footer.jsx` (4 colunas: marca/sociais, institucional, contato, legal)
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
- `useLeadForm`: `validate(name, value)` exige o valor fresco do `onChange` (ler `fields` dentro do validate usa o valor anterior — off-by-one na mensagem de erro). `handleSubmit` valida sincronamente a partir de `fields` e bloqueia se houver erro; timers de sucesso encadeados no submit — nunca agende reset com `useEffect` + `setState` (oxlint `react/set-state-in-effect` acusa). O timeout padrão é 45s (`VITE_API_TIMEOUT_MS`) por causa do cold start do Render free.
- Cards do `Testimonials`: nunca use `backdrop-blur` — um filtro por card causa repaint escalonado ao redimensionar; usar fundo sólido (`bg-white/5`).
- O `FinalCTA` usa a imagem de fundo em grayscale/overlay navy, sem overlay dourado e sem glow.
- O `Footer` tem 4 colunas: marca/sociais, institucional, contato e legal.
- Build + lint devem ser sempre verificados na ordem: `npm run build && npm run lint`.
- O frontend é servido na raiz (`base: '/'`) no Render; a URL local é `http://127.0.0.1:5173/`. O deploy é definido em `render.yaml` (Static Site + Docker Web Service + Key Value) e o banco fica no Neon.
- Em produção, `VITE_API_URL` aponta para a API no Render, `CORS_ORIGINS` contém a origem do Static Site e `ALLOWED_HOSTS` contém o host da API.
- Backend usa `.env` (não versionado). Copie de `backend/.env.example`; SQLite é o padrão local e PostgreSQL em produção via `DATABASE_URL`.
- Rate limit: IP via SlowAPI + e-mail via hash HMAC. Dev usa `memory://`; produção exige Redis (`RATE_LIMIT_STORAGE_URL`).
- `/api/students` é o único endpoint público de escrita; não crie rotas de listagem/admin. Docs são desativadas com `ENV=production`.
- Queries sempre via SQLAlchemy ORM/bind params; nunca concatenar entrada em SQL.
