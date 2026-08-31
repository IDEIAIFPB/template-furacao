## Why

A constituição do projeto já define a stack (Next.js, TypeScript, pnpm workspace, Docker Compose, PostgreSQL e Prisma), mas o repositório ainda não possui a estrutura de código que materialize essas escolhas. Sem essa fundação, não é possível iniciar changes de telas, endpoints ou regras de negócio de forma consistente.

## What Changes

- Criar a estrutura de monorepo pnpm com workspace para o aplicativo Next.js.
- Inicializar o aplicativo Next.js com App Router e TypeScript na pasta `apps/web/`.
- Configurar o Prisma no app Next.js com schema inicial mínimo e capacidade de executar migrations.
- Criar o arquivo `docker-compose.yml` com serviço PostgreSQL para desenvolvimento local.
- Criar `.env.example` com as variáveis de ambiente necessárias para conexão com o banco.
- Adicionar scripts essenciais em `package.json` para desenvolvimento, migrações e seed.
- Implementar um endpoint de health check básico que valide a conectividade com o PostgreSQL.
- Garantir que o app inicie, o banco suba e a primeira migration seja aplicada com sucesso.

## Capabilities

### New Capabilities

Nenhuma. Esta change cria a fundação técnica do projeto; nenhum comportamento funcional de produto é introduzido.

### Modified Capabilities

Nenhuma.

## Impact

- Novo diretório `apps/web/` com projeto Next.js.
- Novo arquivo `pnpm-workspace.yaml` na raiz.
- Novo arquivo `docker-compose.yml` na raiz.
- Novo arquivo `apps/web/prisma/schema.prisma` com schema inicial mínimo.
- Novo arquivo `.env.example` na raiz documentando variáveis de ambiente.
- Não há alteração de funcionalidades existentes, pois o repositório ainda não possui aplicação.

## Não-objetivos

- Não serão implementadas telas, formulários ou componentes de interface além do mínimo necessário para validar a fundação.
- Não serão implementados endpoints de negócio como cadastro de materiais, movimentações ou autenticação.
- Não serão escritas regras de negócio em services.
- Não será escolhido um design system ou biblioteca de componentes.
- Não será configurado deploy, CI/CD, observabilidade avançada nem testes automatizados extensivos.
