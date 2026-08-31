## 1. Modelo e migration

- [x] 1.1 Adicionar enums de tipo e motivo de movimentação ao schema Prisma.
- [x] 1.2 Adicionar o modelo `Movement` com material, usuário, quantidade inteira, motivo, retirante, timestamp e referência de estorno.
- [x] 1.3 Criar índices para consultas por material, data e relação de estorno.
- [x] 1.4 Gerar e aplicar a migration preservando materiais e usuários existentes.
- [x] 1.5 Confirmar que a relação de autoria não permite excluir usuários que possuem histórico.

## 2. Cálculo e service de movimentações

- [x] 2.1 Criar o `movements service` para consulta de histórico e cálculo de saldo por material.
- [x] 2.2 Implementar validação de tipos, motivos, quantidade inteira positiva e retirante obrigatório em saídas.
- [x] 2.3 Implementar registro de entrada com os motivos permitidos.
- [x] 2.4 Implementar registro de saída com validação transacional de saldo suficiente.
- [x] 2.5 Implementar lock do material, recálculo de saldo e gravação na mesma transação.
- [x] 2.6 Implementar estorno inverso com justificativa, vínculo à original e mesma quantidade.
- [x] 2.7 Impedir edição, exclusão, estorno de estorno e segundo estorno da mesma movimentação original.
- [x] 2.8 Atualizar o `materials service` para consumir saldo, histórico resumido e existência de movimentações reais.
- [x] 2.9 Criar erros de domínio para saldo insuficiente, movimentação inexistente, estorno inválido e dados incompatíveis.

## 3. API protegida

- [x] 3.1 Implementar `GET /api/materials/[id]/movements` com histórico recente primeiro e saldo atual.
- [x] 3.2 Implementar `POST /api/materials/[id]/movements` para entradas e saídas.
- [x] 3.3 Implementar `POST /api/movements/[id]/reversal` para estornos de originais.
- [x] 3.4 Validar autenticação, corpo, material existente e conversão consistente de erros HTTP.
- [x] 3.5 Impedir que usuário, timestamp, saldo ou tipo inverso sejam forjados pelo payload.

## 4. Telas

- [x] 4.1 Implementar `/materiais/[id]/movimentacoes` com histórico, saldo e estados vazio/carregamento/erro.
- [x] 4.2 Implementar `/materiais/[id]/movimentacoes/nova` com seleção de entrada/saída, motivos condicionais e unidade do material.
- [x] 4.3 Exigir nome do retirante somente para saídas e impedir quantidades decimais, zero ou negativas.
- [x] 4.4 Implementar `/materiais/[id]/movimentacoes/[movementId]/estornar` com justificativa obrigatória e confirmação.
- [x] 4.5 Atualizar ficha e lista de materiais para exibir saldo calculado e histórico real.
- [x] 4.6 Ocultar ações de edição/exclusão e disponibilizar estorno somente para movimentações originais elegíveis.
- [x] 4.7 Aplicar `frontend-design-ideia` às telas: modo claro, Urbanist, quadrados, contraste, foco visível e responsividade.

## 5. Validação

- [x] 5.1 Validar entradas para compra, doação e devolução.
- [x] 5.2 Validar saídas para atendimento a pedido, consumo interno, descarte e perda.
- [x] 5.3 Validar recusa de saldo insuficiente sem gravação parcial.
- [x] 5.4 Validar saldo derivado após sequência de entradas, saídas e estornos.
- [x] 5.5 Validar imutabilidade, autoria automática, timestamp do sistema e estorno apenas de originais.
- [x] 5.6 Validar concorrência de saídas e ausência de saldo negativo.
- [x] 5.7 Executar `pnpm lint` e `pnpm build`.
- [x] 5.8 Executar `openspec validate "add-movements" --type change`.
