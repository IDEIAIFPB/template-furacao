## Context

A constituição do projeto define Next.js, TypeScript, pnpm workspace, Docker Compose, PostgreSQL e Prisma como stack aprovada. O repositório, no entanto, ainda não possui a estrutura de código, configuração de banco nem scripts de desenvolvimento. Esta change cria essa fundação técnica para que futuras changes de domínio possam se concentrar em requisitos funcionais.

## Goals / Non-Goals

**Goals:**

- Ter um monorepo pnpm funcional com ao menos um app Next.js.
- Ter o PostgreSQL subindo localmente via Docker Compose.
- Ter o Prisma configurado, com schema inicial mínimo e migrations executáveis.
- Ter um endpoint de health check que confirme a conectividade com o banco.
- Ter um processo de desenvolvimento documentado e reproduzível.

**Non-Goals:**

- Implementar telas, autenticação, cadastros ou regras de negócio.
- Escolher bibliotecas de UI, testes, validação ou sessão.
- Configurar deploy, CI/CD ou observabilidade avançada.
- Criar seed de dados de domínio ou do primeiro administrador.

## Decisions

### Estrutura de workspace

O workspace terá um único app inicial em `apps/web/`. A raiz conterá `pnpm-workspace.yaml`, `docker-compose.yml`, `.env.example` e um `package.json` mínimo com scripts compartilhados.

Alternativa rejeitada: criar packages compartilhados desde o início, como `@repo/db`. Sem necessidade de compartilhamento entre múltiplos apps, isso adicionaria complexidade sem benefício.

### Next.js com App Router

O app será criado com a opção App Router do Next.js e TypeScript. A estrutura inicial conterá apenas uma página raiz e um Route Handler de health check.

Alternativa rejeitada: usar Pages Router. O App Router é a direção atual do Next.js e alinha-se à arquitetura descrita na constituição, onde Route Handlers servem como transporte HTTP.

### Prisma dentro do app

O Prisma ficará em `apps/web/prisma/`, junto ao código da aplicação. O schema inicial terá apenas uma tabela mínima para validar conectividade e migrations, sem modelar ainda o domínio completo.

Alternativa rejeitada: colocar o Prisma em um package separado. Isso só se justifica quando há múltiplos consumidores do Prisma Client. Nesta fase, manter tudo no app reduz fricção.

### Variáveis de ambiente centralizadas

As variáveis de banco ficam na raiz do repositório e são carregadas pelo app Next.js. O `.env.example` documenta as variáveis esperadas sem expor valores reais.

Alternativa rejeitada: manter configurações no app e no Docker Compose de forma independente. Uma única fonte de variáveis reduz inconsistências entre o app e o banco.

### Health check como validação da fundação

O endpoint `GET /api/health` executará uma consulta simples no banco e retornará status de saúde. Esse endpoint serve como prova de que a aplicação consegue se comunicar com o PostgreSQL.

Alternativa rejeitada: criar um endpoint de negócio apenas para validação. Um health check é suficiente e não mistura responsabilidades.

### Schema inicial mínimo

O schema Prisma começará com uma entidade simples, como `HealthCheck` ou `MigrationLock`, apenas para permitir a primeira migration e testar conectividade. As tabelas de domínio serão adicionadas em changes futuras.

Alternativa rejeitada: modelar todo o domínio nesta change. Isso violaria o escopo de fundação e poderia antecipar decisões que ainda não foram validadas.

## Risks / Trade-offs

- [Configuração de ambiente pode falhar em máquinas diferentes] → Documentar versões mínimas de Node.js, pnpm e Docker; manter `.env.example` atualizado; validar na implementação.
- [Migrations iniciais podem conflitar com mudanças futuras de schema] → Usar entidade mínima descartável ou removível em change posterior; nunca versionar dados reais nesta migration.
- [A pasta `apps/web/` pode crescer desorganizada] → Estabelecer desde o início as camadas descritas na constituição: `app/`, `components/`, `services/`, `lib/` e `prisma/`.
- [Escolha de porta padrão do PostgreSQL pode conflitar com outros projetos locais] → Permitir customização via `.env` e documentar no `docker-compose.yml`.

## Migration Plan

1. Criar a estrutura de workspace na raiz.
2. Inicializar o app Next.js em `apps/web/`.
3. Configurar Docker Compose com PostgreSQL.
4. Configurar Prisma com schema inicial e gerar a primeira migration.
5. Criar `.env.example` e scripts de desenvolvimento.
6. Implementar o endpoint `GET /api/health`.
7. Subir o banco, aplicar migrations, iniciar o app e validar o health check.
8. Marcar tarefas como concluídas e validar a change.

Não há rollback de dados, pois ainda não existem dados de produção.

## Open Questions

Nenhuma questão bloqueante. As escolhas de bibliotecas específicas de UI, testes e validação serão feitas em changes futuras, após a fundação estar funcional.
