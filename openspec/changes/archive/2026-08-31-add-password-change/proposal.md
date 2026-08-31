## Why

O PRD-05 define que administradores autenticados devem poder trocar a própria senha, mas o sistema atualmente só permite autenticar e encerrar sessões. Implementar esse fluxo dá autonomia para atualizar credenciais sem expor senhas e sem alterar os dados de autoria do estoque.

## What Changes

- Implementar a tela `/conta/senha`.
- Implementar o endpoint protegido `/api/auth/password`.
- Solicitar senha atual, nova senha e confirmação da nova senha.
- Validar campos obrigatórios, senha atual e correspondência da confirmação.
- Atualizar somente o hash da senha após todas as validações.
- Não retornar ou registrar senhas e hashes.
- Preservar a sessão e a autoria das movimentações após a alteração.
- Aplicar o look-and-feel IDE.IA à tela.

## Capabilities

### New Capabilities

- `password-change`: alteração segura da senha do administrador autenticado.

### Modified Capabilities

Nenhuma.

## Impact

- `apps/web/app/(protected)/conta/senha/`.
- `apps/web/app/api/auth/password/`.
- `apps/web/services/auth.service.ts`.
- Reutilização de `bcryptjs`, sessão existente e modelo `User`.
- Nenhuma migration prevista.

## Não-objetivos

- Não implementar recuperação de senha.
- Não implementar alteração de senha por outro administrador.
- Não alterar e-mail, nome ou status do usuário.
- Não encerrar automaticamente a sessão atual.
- Não implementar OAuth ou MFA.
