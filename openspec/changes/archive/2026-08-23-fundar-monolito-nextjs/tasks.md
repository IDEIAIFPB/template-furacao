## 1. Estrutura do monorepo

- [x] 1.1 Criar `pnpm-workspace.yaml` na raiz apontando para `apps/*`.
- [x] 1.2 Criar `package.json` na raiz com scripts compartilhados e metadados do projeto.

## 2. Aplicação Next.js

- [x] 2.1 Inicializar o app Next.js com TypeScript e App Router em `apps/web/`.
- [x] 2.2 Configurar `apps/web/package.json` com scripts de dev, build, start e lint.
- [x] 2.3 Criar estrutura de pastas `app/`, `components/`, `services/`, `lib/` e `prisma/`.
- [x] 2.4 Garantir que `apps/web/tsconfig.json` e `next.config.ts` estejam configurados.

## 3. Banco de dados local

- [x] 3.1 Criar `docker-compose.yml` na raiz com serviço PostgreSQL parametrizável por `.env`.
- [x] 3.2 Criar `.env.example` na raiz documentando as variáveis de ambiente necessárias.
- [x] 3.3 Validar que o container PostgreSQL sobe e aceita conexões.

## 4. Prisma

- [x] 4.1 Instalar e configurar Prisma no app `apps/web/`.
- [x] 4.2 Criar `apps/web/prisma/schema.prisma` com uma entidade mínima inicial para validar conectividade.
- [x] 4.3 Gerar e aplicar a primeira migration no banco de desenvolvimento.
- [x] 4.4 Criar `apps/web/lib/db.ts` exportando uma instância singleton do Prisma Client.

## 5. Health check

- [x] 5.1 Implementar Route Handler `GET /api/health` que consulta o banco e retorna status.
- [x] 5.2 Acessar `http://localhost:3000/api/health` com o app e o banco rodando e confirmar resposta positiva.

## 6. Validação final

- [x] 6.1 Executar `openspec validate "fundar-monolito-nextjs" --type change` e garantir que a change está válida.
- [x] 6.2 Revisar se nenhuma tela, regra de negócio ou endpoint funcional além do health check foi introduzido.
