# movements Specification

## Purpose

Permitir registrar e consultar entradas e saídas de materiais, calcular o saldo de forma rastreável e corrigir lançamentos por meio de estornos imutáveis.

## Requirements

### Requirement: Administrador pode consultar o histórico de movimentações

O sistema SHALL apresentar as movimentações de um material das mais recentes para as mais antigas, mostrando tipo, quantidade, motivo, usuário responsável e data/hora atribuída pelo sistema. Para saídas, SHALL mostrar também quem retirou o material.

#### Scenario: Histórico com movimentações

- **WHEN** o administrador acessa o histórico de um material
- **THEN** o sistema apresenta todos os registros em ordem decrescente de data e hora

#### Scenario: Histórico vazio

- **WHEN** o administrador acessa o histórico de um material sem movimentações
- **THEN** o sistema informa que ainda não há movimentações registradas

### Requirement: Administrador pode registrar entrada

O sistema SHALL permitir registrar uma entrada com quantidade inteira maior que zero e motivo compra, doação ou devolução. A entrada SHALL aumentar o saldo do material e usar a unidade de medida definida no cadastro.

#### Scenario: Entrada válida

- **WHEN** o administrador informa quantidade positiva inteira e motivo válido de entrada
- **THEN** o sistema registra a entrada, atribui usuário e data/hora automaticamente e aumenta o saldo

#### Scenario: Entrada inválida

- **WHEN** o administrador informa quantidade zero, negativa ou não inteira, ou motivo inválido
- **THEN** o sistema recusa a operação sem criar movimentação

### Requirement: Administrador pode registrar saída

O sistema SHALL permitir registrar uma saída com quantidade inteira maior que zero, motivo atendimento a pedido, consumo interno, descarte ou perda, e nome de quem retirou o material. A saída SHALL reduzir o saldo somente quando houver quantidade disponível.

#### Scenario: Saída válida

- **WHEN** o administrador informa quantidade positiva inteira, motivo válido e retirante, com saldo suficiente
- **THEN** o sistema registra a saída e reduz o saldo pela quantidade informada

#### Scenario: Saída sem saldo suficiente

- **WHEN** a quantidade da saída é maior que o saldo disponível
- **THEN** o sistema recusa a operação com explicação e não cria movimentação

#### Scenario: Retirante ausente

- **WHEN** o administrador tenta registrar uma saída sem informar quem retirou o material
- **THEN** o sistema recusa a operação sem criar movimentação

### Requirement: Saldo é derivado e nunca negativo

O sistema SHALL calcular o saldo como a soma das entradas menos a soma das saídas e SHALL executar a validação e gravação de uma saída de modo atômico para impedir saldo negativo em operações concorrentes.

#### Scenario: Saldo após entrada e saída

- **WHEN** um material possui entradas e saídas registradas
- **THEN** o saldo apresentado corresponde à soma das entradas menos a soma das saídas

#### Scenario: Saídas concorrentes

- **WHEN** duas saídas concorrentes disputam uma quantidade que não atende ambas
- **THEN** somente operações que mantêm saldo não negativo são concluídas

### Requirement: Movimentações são imutáveis

O sistema SHALL impedir edição e exclusão de movimentações depois de gravadas.

#### Scenario: Tentativa de edição

- **WHEN** o administrador tenta alterar uma movimentação existente
- **THEN** o sistema recusa a operação e mantém o registro original

#### Scenario: Tentativa de exclusão

- **WHEN** o administrador tenta excluir uma movimentação existente
- **THEN** o sistema recusa a operação e mantém o registro no histórico

### Requirement: Administrador pode estornar movimentação original

O sistema SHALL permitir estornar uma movimentação original mediante justificativa obrigatória, criando uma movimentação inversa de mesma quantidade e mantendo ambos os registros visíveis.

#### Scenario: Estorno de entrada

- **WHEN** o administrador estorna uma entrada original com justificativa
- **THEN** o sistema cria uma saída da mesma quantidade vinculada à entrada e reduz o saldo

#### Scenario: Estorno de saída

- **WHEN** o administrador estorna uma saída original com justificativa
- **THEN** o sistema cria uma entrada da mesma quantidade vinculada à saída e aumenta o saldo

#### Scenario: Justificativa ausente

- **WHEN** o administrador solicita estorno sem justificativa
- **THEN** o sistema recusa a operação sem criar o estorno

#### Scenario: Estorno que causaria saldo negativo

- **WHEN** o estorno inverso de uma entrada não possui saldo suficiente para ser realizado
- **THEN** o sistema recusa o estorno sem criar movimentação parcial

### Requirement: Somente movimentações originais podem ser estornadas

O sistema SHALL permitir estorno somente de movimentações originais e SHALL impedir estorno de um registro que já seja estorno.

#### Scenario: Tentativa de estornar estorno

- **WHEN** o administrador seleciona uma movimentação que já foi criada como estorno
- **THEN** o sistema recusa a operação e mantém o histórico sem alterações

#### Scenario: Histórico após estorno

- **WHEN** um estorno é concluído
- **THEN** a movimentação original e o estorno permanecem identificáveis e visíveis no histórico

### Requirement: Operações registram autoria e tempo do sistema

O sistema SHALL atribuir à movimentação o usuário autenticado responsável e a data/hora do sistema, sem permitir que esses valores sejam informados ou alterados pela tela.

#### Scenario: Autoria automática

- **WHEN** um administrador registra entrada, saída ou estorno
- **THEN** o registro recebe o administrador autenticado e o instante da operação

#### Scenario: Tentativa de falsificar autoria ou tempo

- **WHEN** uma requisição informa usuário ou data/hora diferentes do contexto autenticado
- **THEN** o sistema ignora ou recusa esses valores e usa os dados atribuídos pelo sistema
