# Formação Python: Primeiros Passos

![Maintenance](https://img.shields.io/badge/Maintained%3F-yes-green.svg)
![License](https://img.shields.io/badge/License-MIT-blue.svg)
![React](https://img.shields.io/badge/React-19-61DAFB.svg)
![Vite](https://img.shields.io/badge/Vite-8-646CFF.svg)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8.svg)
![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)

## Descrição

Landing page de captação de leads para o curso fictício **Python: Primeiros Passos**, voltado a iniciantes absolutos em programação. A página apresenta a proposta do curso (hero), benefícios, depoimentos e chamada final para cadastro, com formulário de nome + e-mail validado e estados de envio.

**Construído com:** React 19 + Vite 8 (JavaScript/JSX), Tailwind CSS v4, Oxlint, FastAPI, SQLAlchemy Async e PostgreSQL/SQLite.

**Por que foi criado:** projeto experimental de desenvolvimento assistido por agente de IA, com premissa realista — estrutura componentizada, dados separados da apresentação, formulário com máquina de estados e API de cadastro. O deploy usa Render para frontend/backend e Neon para PostgreSQL.

## Instalação

### Pré-requisitos

- **Git** (qualquer versão recente)
- **Node.js 20.19+ ou 22.12+** (exigência do Vite 8) — confira com `node --version`
- **npm 10+** (acompanha o Node) — confira com `npm --version`

### Passos

```bash
# 1. Clone o repositório
git clone https://github.com/felipesaraiva113-tva/landing-page.git

# 2. Entre na pasta do projeto
cd landing-page

# 3. Instale as dependências
npm install
```

## Uso

```bash
# Servidor de desenvolvimento (com hot-reload)
npm run dev

# Build de produção (gera a pasta dist/)
npm run build

# Verificação de lint
npm run lint

# Pré-visualizar o build de produção localmente
npm run preview
```

Após `npm run dev`, acesse `http://localhost:5173/` no navegador. O CI em `.github/workflows/ci.yml` roda build/lint do frontend e testes do backend; o deploy é feito pelo Render a partir do `render.yaml`.

## Backend

A API de cadastro fica em `backend/` e usa FastAPI + SQLAlchemy (SQLite no desenvolvimento, PostgreSQL em produção).

```bash
cd backend
python3 -m venv .venv          # ou: uv venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
alembic upgrade head
uvicorn app.main:app --reload --port 8000
```

O frontend usa o proxy do Vite (`/api` → `http://127.0.0.1:8000`) em desenvolvimento. Em produção, `VITE_API_URL` aponta para a API no Render e `CORS_ORIGINS` precisa conter a origem do frontend.

Segurança, endpoint e testes estão documentados em [`backend/README.md`](./backend/README.md).

## Deploy (Render + Neon)

- **Frontend:** Render Static Site, build `npm ci && npm run build`, publish `./dist`.
- **Backend:** Render Web Service com Docker, health check em `/health`.
- **Banco:** Neon PostgreSQL, conexão pooled com `sslmode=require`.
- **Rate limit:** Render Key Value (Redis) referenciado pelo Blueprint.
- **Infraestrutura:** [`render.yaml`](./render.yaml) versionado na raiz.

Passos:

1. Crie o banco no Neon e copie a connection string pooled.
2. No Render, aplique o Blueprint `render.yaml`.
3. Informe `DATABASE_URL` no serviço `formacao-python-api` (secret).
4. Confirme as URLs de `CORS_ORIGINS`, `ALLOWED_HOSTS` e `VITE_API_URL` no `render.yaml`. Se os nomes dos serviços forem diferentes, ajuste esses valores.
5. Faça o deploy. O container executa `alembic upgrade head` antes de iniciar o Uvicorn.
6. Verifique `/health`, o cadastro e a tabela `students` no Neon.

O backend está no plano free do Render, que hiberna após inatividade. O frontend aguarda até 45s no cadastro (`VITE_API_TIMEOUT_MS`) e recomenda-se um monitor de uptime pingando `/health` a cada 5 minutos para reduzir cold start e manter o Neon aquecido.

A API não expõe `/docs`, `/redoc` ou `/openapi.json` quando `ENV=production`.

## Licença

Este projeto é distribuído sob a **licença MIT** — veja o arquivo [LICENSE](./LICENSE) para detalhes. Em resumo: uso comercial, educacional e modificação são permitidos, desde que o aviso de copyright seja mantido.

## Contribuição

### Fluxo de trabalho (GitHub Flow)

1. Atualize a `main`: `git checkout main && git pull`
2. Crie uma branch a partir da `main` com prefixo por tipo:
   - `feature/nome-da-funcionalidade` — funcionalidade nova
   - `fix/descricao-do-ajuste` — correção de bug
   - `docs/o-que-mudou` — documentação
3. Commite em passos pequenos e abra um **Pull Request para a `main`**.
4. Antes de abrir o PR, garanta verde: `npm run build && npm run lint` e, no backend, `ruff check app tests && pytest`.
5. Sem merge direto na `main` — toda mudança entra via PR revisado.

### Padrão de commits (Conventional Commits)

```
feat: adiciona validação de e-mail no formulário
fix: corrige centralização do logo no mobile
docs: atualiza instruções de instalação
style: ajusta opacidade do overlay dourado
refactor: extrai validação para o hook useLeadForm
```

### Conduta

- Seja respeitoso nas revisões: critique código, nunca pessoas.
- PRs pequenos e focados têm revisão mais rápida que PRs gigantes.
- Descreva o **porquê** da mudança, não só o **o quê**.

## Owner

| Papel | Responsável | Contato |
|---|---|---|
| Owner / mantenedor | [felipesaraiva113-tva](https://github.com/felipesaraiva113-tva) | via [Issues](https://github.com/felipesaraiva113-tva/landing-page/issues) do repositório |

Dúvidas, bugs e sugestões: abra uma Issue. Contribuições externas são bem-vindas via Pull Request seguindo o fluxo acima.
