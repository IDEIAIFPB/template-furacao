## Why

O almoxarifado já possui acesso autenticado, mas ainda não oferece o catálogo de materiais que organiza o estoque. Implementar este contexto permitirá cadastrar, consultar, alterar e excluir materiais dentro das regras do minimundo, preparando a base para as futuras movimentações.

## What Changes

- Implementar a lista paginada de materiais em `/materiais`, com 10 itens por página.
- Implementar busca por nome, filtros por categoria e validade de perecíveis e ordenação por nome ou saldo.
- Implementar cadastro de material em `/materiais/novo`.
- Implementar edição cadastral em `/materiais/[id]/editar`.
- Implementar ficha do material em `/materiais/[id]`, com dados cadastrais, saldo e histórico resumido.
- Implementar exclusão condicional de materiais sem movimentações, com confirmação.
- Criar os endpoints `GET`/`POST /api/materials` e `GET`/`PATCH`/`DELETE /api/materials/[id]`.
- Criar o `materials service` para concentrar validações e regras cadastrais.
- Adicionar o modelo `Material` ao Prisma, incluindo enums, campos de perecíveis e restrições de unicidade.
- Calcular o saldo a partir das movimentações, sem permitir edição direta pela tela.
- Aplicar o look-and-feel IDE.IA nas telas do contexto de materiais.

## Capabilities

### New Capabilities

- `materials`: consulta, cadastro, edição, ficha e exclusão condicional de materiais.

### Modified Capabilities

Nenhuma.

## Impact

- `apps/web/app/(protected)/materiais/` e componentes do catálogo.
- `apps/web/app/api/materials/`.
- `apps/web/services/materials.service.ts`.
- `apps/web/prisma/schema.prisma` e migration do modelo `Material`.
- Integração com autenticação existente e com o contexto de movimentações futuro para cálculo do saldo.
- Nenhuma alteração nas regras de autenticação.

## Não-objetivos

- Não implementar criação, edição, exclusão ou estorno de movimentações.
- Não permitir edição manual do saldo.
- Não implementar indicação de material próximo do vencimento.
- Não implementar administração de usuários ou alteração de senha.
- Não criar relatórios, compras ou pedidos.
