## Why

O sistema já possui o primeiro administrador criado por seed e autenticação por usuários ativos, mas ainda não permite administrar os demais administradores do laboratório. Sem esse contexto, novos operadores não podem ser cadastrados e usuários que deixam o laboratório não podem ser inativados preservando a autoria do histórico.

## What Changes

- Implementar a lista de usuários administradores em `/usuarios`.
- Exibir nome completo, e-mail, status de atividade, data de criação e última alteração.
- Implementar cadastro de administrador em `/usuarios/novo`.
- Validar e-mail único e armazenar a senha somente como hash.
- Implementar inativação e reativação de usuários.
- Impedir exclusão de usuários.
- Garantir que usuários inativos não consigam iniciar novas sessões.
- Preservar usuários inativos como autores das movimentações existentes.
- Criar `users service` e endpoints protegidos para consulta, criação e alteração de status.
- Implementar a tela seguindo o padrão visual IDE.IA.

## Capabilities

### New Capabilities

- `user-management`: consulta, cadastro, inativação e reativação de administradores.

### Modified Capabilities

Nenhuma. A autenticação já define que usuários inativos não podem acessar; esta change apenas fornece a operação administrativa que altera o status.

## Impact

- `apps/web/app/(protected)/usuarios/`.
- `apps/web/app/api/users/`.
- `apps/web/services/users.service.ts`.
- Modelo `User` e migration somente se os campos atuais não atenderem ao cadastro.
- Integração com o `auth service` e com a relação de autoria das movimentações.
- Nenhuma alteração no seed do primeiro administrador.

## Não-objetivos

- Não implementar níveis de permissão ou perfis diferentes.
- Não adicionar filtros à lista de usuários.
- Não excluir usuários física ou logicamente.
- Não alterar a própria senha; esse fluxo pertence ao PRD-05.
- Não implementar recuperação de senha, OAuth ou MFA.
