# PRD-03 — Movimentações

## Objetivo

Registrar entradas, saídas e estornos, mantendo o saldo calculado e o histórico imutável.

## Usuário e contexto

Administrador autenticado na ficha de um material. O usuário responsável pela operação é obtido da sessão.

## Rotas e telas

| Rota | Tela / ação |
| --- | --- |
| `/materiais/[id]/movimentacoes` | Histórico completo do material |
| `/materiais/[id]/movimentacoes/nova` | Registro de entrada ou saída |
| `/materiais/[id]/movimentacoes/[movementId]/estornar` | Confirmação e justificativa de estorno |
| `/api/materials/[id]/movements` | Consulta e criação de movimentações |
| `/api/movements/[id]/reversal` | Criação de estorno de movimentação original |

## Comportamento esperado

- Exibir movimentações das mais recentes para as mais antigas.
- Mostrar tipo, quantidade, motivo, usuário responsável e data/hora do sistema.
- Para saídas, mostrar também quem retirou o material.
- Permitir registrar entrada com quantidade inteira positiva e motivo compra, doação ou devolução.
- Permitir registrar saída com quantidade inteira positiva e motivo atendimento a pedido, consumo interno, descarte ou perda.
- Mostrar a unidade de medida definida no material e não permitir outra unidade.
- Calcular e exibir o saldo atualizado após a operação.
- Recusar saída que deixaria o saldo negativo, explicando o motivo.
- Atribuir usuário e data/hora pelo sistema.
- Não permitir editar ou excluir movimentações gravadas.
- Permitir estornar somente movimentações originais.
- Exigir justificativa no estorno.
- Criar estorno inverso, com a mesma quantidade, mantendo original e estorno no histórico.
- Exibir estados de carregamento, histórico vazio, erro de saldo insuficiente e falha de persistência.

## Vínculo com o domínio

- **Service:** `movements service` para consulta, entrada, saída e estorno.
- **Dados:** material, movimentação, usuário responsável e relação entre movimentação original e estorno.
- **Regra:** saldo é soma de entradas menos saídas; operações de escrita são transacionais; movimentações são imutáveis.
- **Regra de estorno:** a referência deve apontar para uma movimentação original, nunca para outro estorno.

## Navegação e integrações

- A ficha do material abre o histórico e o registro de movimentação.
- Após entrada ou saída, o usuário retorna à ficha com saldo atualizado.
- O histórico disponibiliza estorno apenas para movimentações originais elegíveis.
- O cadastro de material não recebe quantidade como campo editável.

## Critérios de aceite

- **Dado que** o usuário informa uma quantidade inteira positiva e um motivo válido de entrada, **quando** confirma, **então** uma entrada é gravada e aumenta o saldo.
- **Dado que** o usuário informa uma quantidade inteira positiva e um motivo válido de saída menor ou igual ao saldo, **quando** confirma, **então** uma saída é gravada e reduz o saldo.
- **Dado que** a saída excede o saldo disponível, **quando** é confirmada, **então** a operação é recusada sem gravação e o motivo é informado.
- **Dado que** uma movimentação foi gravada, **quando** o usuário tenta editá-la ou excluí-la, **então** a ação não é disponibilizada e a operação é recusada.
- **Dado que** o usuário informa justificativa para uma movimentação original, **quando** solicita estorno, **então** uma movimentação inversa da mesma quantidade é criada.
- **Dado que** o registro selecionado já é um estorno, **quando** o usuário tenta estorná-lo, **então** a operação é recusada.
- **Dado que** duas operações concorrentes tentam retirar quantidade insuficiente em conjunto, **quando** são processadas, **então** a transação impede saldo negativo.

## Observações e decisões

- Quantidades aceitam apenas inteiros, inclusive para unidades metro e litro.
- Datas/hora de registro são atribuídas pelo sistema; a interface apresenta instantes em UTC-3.
