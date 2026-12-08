# Backend — Formação Python

API de cadastro de alunos com FastAPI, SQLAlchemy assíncrono e PostgreSQL/SQLite.

## Requisitos

- Python 3.12+ (o projeto foi implementado e testado com 3.14)
- PostgreSQL em produção (Neon); SQLite no desenvolvimento
- Redis compatível para rate limit distribuído em produção (Render Key Value)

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

**Importante:** o `POST /api/students` é público por definição. Em produção, publique apenas essa rota e mantenha o PostgreSQL em rede privada. O Uvicorn só confia em `X-Forwarded-For` vindo dos IPs definidos em `FORWARDED_ALLOW_IPS` (padrão `127.0.0.1`; no Render, ajuste conforme o proxy da plataforma). Há exemplos de borda em [`deploy/`](./deploy/README.md).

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

## Deploy no Render + Neon

O deploy de produção está definido no [`render.yaml`](../render.yaml) da raiz:

- **API:** Render Web Service Docker, plano free, health check `/health`.
- **Banco:** Neon PostgreSQL via `DATABASE_URL` pooled com `sslmode=require`.
- **Rate limit:** Render Key Value (Redis) referenciado por `fromService`.
- **Migrações:** o container executa `alembic upgrade head` antes do Uvicorn. O plano free do Render não oferece `preDeployCommand`, por isso a migration roda no start; é idempotente e adequada a uma instância. Ao escalar para múltiplas instâncias, mover para um `preDeployCommand` pago.
- **Cold start:** o Render free hiberna; o frontend usa timeout de 45s e recomenda-se monitorar `/health` a cada 5 minutos.

Variáveis obrigatórias no serviço da API:

```env
ENV=production
DATABASE_URL=postgresql+psycopg://usuario:senha@host-pooler.regiao.aws.neon.tech/landing_page?sslmode=require
AUTO_CREATE_TABLES=false
CORS_ORIGINS=https://formacao-python-web.onrender.com
ALLOWED_HOSTS=formacao-python-api.onrender.com,formacao-python-api,*.onrender.com,localhost,127.0.0.1
RATE_LIMIT_STORAGE_URL=<connection string da Key Value>
RATE_LIMIT_FAIL_OPEN=false
FORWARDED_ALLOW_IPS=*
EMAIL_HASH_PEPPER=<valor forte com 32+ caracteres>
DB_POOL_SIZE=5
DB_MAX_OVERFLOW=5
DB_POOL_RECYCLE=300
```

Ajuste nomes/URLs caso os serviços no Render recebam nomes diferentes. O `DATABASE_URL` não fica no repositório (`sync: false` no Blueprint) e deve ser colado no dashboard.

## Docker

Ambiente completo com PostgreSQL + Redis + API:

```bash
docker compose up --build
```

A API ficará em `http://127.0.0.1:8000`. O PostgreSQL do compose usa a porta local `5433` para não conflitar com uma instalação já existente.
