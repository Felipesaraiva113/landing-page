# Backend — Formação Python

API de cadastro de alunos com FastAPI, SQLAlchemy assíncrono e PostgreSQL/SQLite.

## Requisitos

- Python 3.12+ (o projeto foi implementado e testado com 3.14)
- PostgreSQL em produção; SQLite no desenvolvimento
- Redis para rate limit distribuído em produção

## Instalação

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
```

Se `python3 -m venv` falhar por falta de `ensurepip`, use `uv venv .venv` ou instale `python3-venv`.

## Banco de dados

SQLite (padrão no `.env.example`): a pasta `data/` é criada pelo projeto e o banco fica em `data/students.db`.

PostgreSQL:

```env
DATABASE_URL=postgresql+psycopg://usuario:senha@127.0.0.1:5432/landing_page
```

Com `AUTO_CREATE_TABLES=true`, as tabelas são criadas no startup (útil no desenvolvimento). Em produção use `AUTO_CREATE_TABLES=false` e rode as migrations:

```bash
alembic upgrade head
```

## Rodar

```bash
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

- API: `http://127.0.0.1:8000`
- Health: `http://127.0.0.1:8000/health`
- Docs: `http://127.0.0.1:8000/docs` (somente fora de produção)

## Endpoint

`POST /api/students`

```json
{ "nome": "Maria Silva", "email": "maria@exemplo.com" }
```

Respostas:

- `201` — aluno criado, retorna `{ id, nome, email }`
- `409` — e-mail já cadastrado
- `422` — payload inválido
- `413` — corpo maior que o limite
- `415` — Content-Type diferente de `application/json`
- `429` — rate limit
- `503` — rate limit indisponível (fail-closed)

## Segurança

- Rate limit por IP (SlowAPI) e por e-mail (hash HMAC-SHA256 + pepper).
- Desenvolvimento: `memory://`; produção: `redis://` compartilhado entre workers.
- Fail-closed por padrão quando o Redis está indisponível.
- SQLAlchemy ORM com queries parametrizadas; nenhuma concatenação de entrada em SQL.
- CORS e `TrustedHostMiddleware` restritos por env.
- `/docs`, `/redoc` e `/openapi.json` desativados quando `ENV=production`.
- Limite de corpo, `Content-Type` obrigatório, campos extras rejeitados.
- Headers de segurança e `X-Request-ID`; logs sem nome/e-mail.
- Container non-root, dependências fixadas e `pip-audit` disponível.

**Importante:** o `POST /api/students` é público por definição. Em produção, coloque a API atrás de um proxy reverso/WAF, publique apenas essa rota e mantenha a porta do Uvicorn e o PostgreSQL em rede privada. O Uvicorn só confia em `X-Forwarded-For` vindo dos IPs definidos em `FORWARDED_ALLOW_IPS` (padrão `127.0.0.1`). Há exemplos de borda em [`deploy/`](./deploy/README.md).

### Fail-open

Se preferir disponibilidade em vez de bloqueio quando o Redis cair:

```env
RATE_LIMIT_FAIL_OPEN=true
```

O padrão é `false`.

## Testes e qualidade

```bash
pip install -r requirements-dev.txt
pytest
ruff check app tests
pip-audit
```

Os testes cobrem cadastro, duplicidade, validação, concorrência, SQL injection, headers, `Content-Type`, corpo grande, métodos não permitidos e docs desativadas em produção.

## Docker

Ambiente completo com PostgreSQL + Redis + API:

```bash
docker compose up --build
```

A API ficará em `http://127.0.0.1:8000`. O PostgreSQL do compose usa a porta local `5433` para não conflitar com uma instalação já existente.
