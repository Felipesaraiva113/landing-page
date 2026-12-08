# Formação Python: Primeiros Passos

![Maintenance](https://img.shields.io/badge/Maintained%3F-yes-green.svg)
![License](https://img.shields.io/badge/License-MIT-blue.svg)
![React](https://img.shields.io/badge/React-19-61DAFB.svg)
![Vite](https://img.shields.io/badge/Vite-8-646CFF.svg)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8.svg)
![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)

## Descrição

Landing page de captação de leads para o curso fictício **Python: Primeiros Passos**, voltado a iniciantes absolutos em programação. A página apresenta a proposta do curso (hero), benefícios, depoimentos e chamada final para cadastro, com formulário de nome + e-mail validado e estados de envio.

**Construído com:** React 19 + Vite 8 (JavaScript/JSX), Tailwind CSS v4, Oxlint e npm.

**Por que foi criado:** projeto experimental de desenvolvimento assistido por agente de IA, com premissa realista — estrutura componentizada, dados separados da apresentação e formulário com máquina de estados, pronta para evoluir para backend, banco de dados e deploy automatizado (GitHub Pages via GitHub Actions). Site no ar: `https://felipesaraiva113-tva.github.io/landing-page/`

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

Após `npm run dev`, acesse `http://localhost:5173` no navegador. Cada push na branch `main` dispara o deploy automático para o GitHub Pages pelo workflow em `.github/workflows/deploy.yml`.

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

O frontend usa o proxy do Vite (`/api` → `http://127.0.0.1:8000`) em desenvolvimento. Em produção, defina `VITE_API_URL` com a origem do backend (secret no GitHub Actions) e inclua a origem do Pages em `CORS_ORIGINS`.

Segurança, endpoint e testes estão documentados em [`backend/README.md`](./backend/README.md).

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
4. Antes de abrir o PR, garanta verde: `npm run build && npm run lint`.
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
