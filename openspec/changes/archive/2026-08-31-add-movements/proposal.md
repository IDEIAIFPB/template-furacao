## Why

O catálogo de materiais já está disponível, mas o saldo permanece zerado porque ainda não há registro das entradas e saídas do depósito. Esta change implementará o histórico imutável de estoque, permitirá controlar o saldo real e dará rastreabilidade às operações realizadas pelos administradores.

## What Changes

- Implementar o histórico completo de movimentações por material.
- Implementar registro de entradas com motivos compra, doação e devolução.
- Implementar registro de saídas com motivos atendimento a pedido, consumo interno, descarte e perda.
- Validar que toda quantidade seja inteira e maior que zero.
- Validar saldo suficiente antes de registrar qualquer saída.
- Registrar automaticamente usuário responsável e data/hora da operação.
- Registrar o nome de quem retirou o material nas saídas.
- Implementar estorno de movimentações originais com mesma quantidade, tipo inverso e justificativa obrigatória.
- Impedir edição, exclusão e estorno de estornos.
- Criar os endpoints de consulta/criação de movimentações e criação de estorno.
- Criar as telas de histórico, nova movimentação e estorno.
- Integrar o saldo derivado às telas e ao service de materiais.
- Atualizar a ficha de materiais para exibir histórico e saldo atualizado.

## Capabilities

### New Capabilities

- `movements`: registro, consulta e estorno de movimentações de estoque.

### Modified Capabilities

Nenhuma. A integração do saldo derivado será descrita como parte da nova capability `movements`, pois a spec principal de materiais ainda não foi arquivada.

## Impact

- `apps/web/app/(protected)/materiais/[id]/movimentacoes/`.
- `apps/web/app/api/materials/[id]/movements/`.
- `apps/web/app/api/movements/[id]/reversal/`.
- `apps/web/services/movements.service.ts`.
- `apps/web/services/materials.service.ts` e telas de materiais.
- `apps/web/prisma/schema.prisma` e migrations para movimentações, motivos e relações com usuários/material.
- Transações PostgreSQL para garantir saldo não negativo sob concorrência.

## Não-objetivos

- Não permitir edição ou exclusão de movimentações.
- Não implementar compras, pedidos ou workflow de aprovação.
- Não adicionar níveis de permissão.
- Não permitir quantidade decimal.
- Não alterar o cadastro básico de usuários ou senhas.
