## Why

O sistema já possui a tela e o fluxo de acesso definidos no `PRD-01-acesso.md`, mas ainda não controla identidade nem protege as rotas do almoxarifado. A autenticação é necessária antes da implementação das demais telas para garantir que cada operação seja realizada por um administrador ativo e que a autoria das movimentações possa ser preservada.

## What Changes

- Implementar o login com e-mail e senha.
- Criar sessão segura para usuários autenticados.
- Proteger as rotas de aplicação e os endpoints que exigem autenticação.
- Implementar logout e invalidação da sessão.
- Recusar login de usuários inexistentes, com senha inválida ou inativos usando resposta genérica.
- Criar o modelo persistente de usuários e sessões no Prisma.
- Criar o seed idempotente do primeiro administrador, usando credenciais de ambiente.
- Criar o `auth service` e os Route Handlers de login e logout.
- Criar a tela `/login` com estados de carregamento e erro.
- Atualizar a constituição de stack caso as bibliotecas de hash e sessão sejam aprovadas nesta change.

## Capabilities

### New Capabilities

- `authentication`: login, logout, sessão, proteção de rotas e seed do primeiro administrador.

### Modified Capabilities

Nenhuma.

## Impact

- `apps/web/app/(auth)/login/` e `apps/web/app/api/auth/`.
- `apps/web/services/auth.service.ts` e módulos de sessão.
- `apps/web/prisma/schema.prisma` e uma nova migration para usuários e sessões.
- Seed e variáveis de ambiente do primeiro administrador.
- Layouts/middleware de proteção das rotas autenticadas.
- Dependências para hash de senha, sessão e validação de entrada.

## Não-objetivos

- Não implementar a administração de usuários descrita no PRD-04.
- Não implementar alteração de senha descrita no PRD-05.
- Não implementar materiais, movimentações ou qualquer regra de estoque.
- Não implementar recuperação de senha, cadastro público, OAuth ou múltiplos fatores.
- Não introduzir níveis de permissão: todo usuário ativo continuará com o mesmo acesso.
