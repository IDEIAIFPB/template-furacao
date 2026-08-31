## Context

O catálogo de materiais já está implementado e atualmente retorna saldo zero porque ainda não existe uma entidade de movimentação. O PRD-03 adiciona entradas, saídas e estornos ao monólito Next.js, relacionando cada registro a um material e ao administrador autenticado.

## Goals / Non-Goals

**Goals:**

- Persistir movimentações imutáveis com autoria, tempo, motivo e quantidade.
- Calcular saldo exclusivamente a partir das movimentações.
- Garantir que saídas e estornos não produzam saldo negativo sob concorrência.
- Expor histórico, registro de operação e estorno nas telas e endpoints previstos.
- Integrar o saldo do `materials service` à nova fonte de dados.

**Non-Goals:**

- Editar ou excluir movimentações.
- Criar compras, pedidos, aprovações ou relatórios.
- Criar novos perfis ou níveis de permissão.
- Aceitar quantidades decimais.

## Decisions

### Modelo de movimentação com tipo e motivo controlados

O modelo `Movement` terá material, tipo (`ENTRY` ou `EXIT`), quantidade inteira positiva, motivo, usuário, data/hora, retirante opcional e referência opcional à movimentação original estornada. Motivos serão enums separados para entradas e saídas, evitando combinações inválidas.

Alternativa rejeitada: armazenar uma quantidade assinada. O tipo explícito torna a operação legível no histórico e permite validar motivos e estornos com clareza.

### Relação de estorno na própria movimentação

Uma movimentação de estorno apontará para a movimentação original por `reversalOfId`. O service exigirá que o alvo seja original e verificará, dentro da transação, se ele ainda não possui estorno. A relação não será apagada nem alterada.

Alternativa rejeitada: substituir o registro original pelo resultado corrigido. Isso perderia a trilha de auditoria exigida.

### Saldo derivado por agregação

O saldo será calculado como entradas menos saídas. Consultas de saldo e histórico ficarão no `movements service`, e o `materials service` consumirá esse resultado para lista e ficha.

Alternativa rejeitada: atualizar uma coluna `balance` no material. Esse cache poderia divergir do histórico e permitir edição indevida.

### Serialização das operações de estoque

Entradas, saídas e estornos que alteram o saldo bloquearão a linha do material dentro de uma transação PostgreSQL. A transação reavaliará o saldo e somente então criará a movimentação. O usuário e o timestamp virão do contexto da aplicação/banco, não do payload.

Alternativa rejeitada: validar saldo antes da transação e gravar depois. Duas requisições concorrentes poderiam passar na validação usando o mesmo saldo.

### Motivos e dados condicionais

Entradas aceitarão compra, doação e devolução. Saídas aceitarão atendimento a pedido, consumo interno, descarte e perda. `withdrawnBy` será obrigatório para saída e nulo para entrada; justificativa de estorno será obrigatória somente para estorno.

Alternativa rejeitada: campo de motivo livre. Isso comprometeria filtros, relatórios e consistência histórica.

### API e telas agrupadas por material

O histórico e o formulário de operação ficarão sob `/materiais/[id]/movimentacoes`. O endpoint de coleção consultará e criará registros; o endpoint de estorno será separado para deixar a operação destrutiva lógica explícita. Route Handlers validarão autenticação e formato, delegando domínio ao service.

Alternativa rejeitada: permitir movimentação dentro do formulário cadastral. Isso misturaria identidade do material com alterações de quantidade.

### Look-and-feel IDE.IA

As telas usarão o modo claro institucional já aplicado no catálogo: Urbanist, square corners, verde acessível para ações, mint como destaque de saldo, whitespace e foco visível. O saldo será o único destaque visual principal da ficha; estados de entrada/saída serão distinguíveis por texto e estrutura, não por novas cores.

Alternativa rejeitada: usar cores semânticas adicionais como vermelho/amarelo para tipos de operação. A paleta da marca não permite novos matizes.

## Risks / Trade-offs

- [Agregações de movimentações podem ficar custosas com histórico grande] → Indexar material/data/tipo e medir consultas com dados representativos antes de introduzir cache.
- [Lock inadequado pode permitir saldo negativo] → Usar lock de linha do material dentro da mesma transação que recalcula e grava, com cenário concorrente validado.
- [Estorno de entrada pode não ter saldo disponível] → Revalidar saldo para a movimentação inversa e recusar sem gravação parcial.
- [Usuário inativado ainda precisa aparecer no histórico] → Manter relação histórica sem exclusão em cascata do usuário; inativação não altera registros existentes.
- [Payload pode tentar forjar autoria ou timestamp] → Ignorar esses campos e derivá-los do contexto autenticado e do servidor.
- [A versão atual do materials service não possui relação com Movement] → Alterar schema e serviço na mesma migration, preservando o contrato público de saldo e histórico.

## Migration Plan

1. Adicionar enums e o modelo `Movement`, vinculando material e usuário.
2. Criar migration sem alterar ou remover dados cadastrais existentes.
3. Atualizar services de materiais para calcular saldo e histórico reais.
4. Implementar service, endpoints e telas de movimentação.
5. Validar operações válidas, rejeições e concorrência.

Rollback: em ambiente sem movimentações, reverter a migration e o código. Com movimentações persistidas, não remover a tabela; desabilitar a versão nova e preparar uma migration reversa somente após decisão explícita de preservação dos dados.

## Open Questions

Nenhuma questão bloqueante. A política de limpeza de sessões não afeta esta change.
