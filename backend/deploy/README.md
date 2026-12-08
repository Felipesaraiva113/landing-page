# Deploy seguro (exemplo)

Este diretório contém exemplos de borda para VPS/proxy próprio. No Render, o
serviço Docker escuta em `0.0.0.0:$PORT` atrás do proxy da plataforma e usa o
`render.yaml` da raiz. O backend em si já aplica CORS restrito, TrustedHost,
limite de corpo, rate limit, headers de segurança e documentação desativada em
produção.

## Regras de exposição

- Publique apenas `POST /api/students`.
- Mantenha `/health` interno (monitoramento/proxy).
- Bloqueie qualquer outra rota no proxy (`404`) e no firewall.
- O Uvicorn escuta em `127.0.0.1:8000` ou em uma rede privada; nunca exponha a
  porta 8000 diretamente à internet.
- O PostgreSQL não deve ter porta pública.
- Use TLS obrigatório e HSTS.
- Configure `FORWARDED_ALLOW_IPS` apenas com os IPs do proxy reverso; caso
  contrário, o cliente pode forjar `X-Forwarded-For` e burlar o rate limit por IP.
- Use WAF/bot rules no provedor de borda como defesa em profundidade (o backend
  usa rate limit, sem CAPTCHA).

## Nginx

Use `nginx.conf.example` como base. O `limit_req` do Nginx complementa o rate
limit distribuído do Redis no backend.

## Variáveis de produção

```env
ENV=production
DATABASE_URL=postgresql+psycopg://usuario:senha@db-privado:5432/landing_page
AUTO_CREATE_TABLES=false
CORS_ORIGINS=https://formacao-python-web.onrender.com
ALLOWED_HOSTS=formacao-python-api.onrender.com,*.onrender.com
RATE_LIMIT_STORAGE_URL=redis://:senha@redis-privado:6379/0
RATE_LIMIT_FAIL_OPEN=false
FORWARDED_ALLOW_IPS=127.0.0.1
EMAIL_HASH_PEPPER=<valor-forte-com-32+ caracteres>
```

Rode `alembic upgrade head` no deploy antes de iniciar a API.
