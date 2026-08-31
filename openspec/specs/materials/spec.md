# materials Specification

## Purpose

Permitir que administradores mantenham o catálogo de materiais do almoxarifado e consultem seus saldos derivados, preservando as regras cadastrais e o histórico de estoque.

## Requirements

### Requirement: Administrador pode consultar materiais paginados

O sistema SHALL apresentar os materiais em páginas de 10 itens, ordenados inicialmente pelo nome em ordem alfabética crescente.

#### Scenario: Consulta inicial

- **WHEN** o administrador acessa a lista sem filtros ou ordenação escolhida
- **THEN** o sistema apresenta até 10 materiais ordenados pelo nome crescente

#### Scenario: Navegação entre páginas

- **WHEN** o administrador muda de página mantendo filtros e ordenação
- **THEN** o sistema preserva os critérios escolhidos e apresenta a página correspondente

### Requirement: Administrador pode buscar, filtrar e ordenar materiais

O sistema SHALL permitir busca por nome completo ou parcial sem diferenciar maiúsculas e minúsculas, filtro por categoria e, para a categoria perecível, filtro de validade vencido ou não vencido. A ordenação SHALL aceitar somente nome ou saldo, em ordem crescente ou decrescente, usando nome crescente como desempate do saldo.

#### Scenario: Busca parcial por nome

- **WHEN** o administrador informa parte do nome do material
- **THEN** o sistema apresenta os materiais cujo nome contém o trecho informado sem diferenciar maiúsculas e minúsculas

#### Scenario: Filtros combinados

- **WHEN** o administrador informa um nome e seleciona uma categoria
- **THEN** o sistema aplica os dois critérios simultaneamente

#### Scenario: Filtro de validade de perecíveis

- **WHEN** a categoria perecível está selecionada e o administrador escolhe vencido
- **THEN** o sistema apresenta somente materiais cuja validade seja anterior à data atual em UTC-3

#### Scenario: Ordenação por saldo

- **WHEN** o administrador ordena por saldo
- **THEN** o sistema ordena pelo saldo na direção escolhida e usa o nome crescente para desempatar saldos iguais

### Requirement: Administrador pode cadastrar material

O sistema SHALL permitir cadastrar material com nome, descrição, categoria, unidade de medida, local de guarda, observações e estoque mínimo opcional. O código SHALL ser gerado pelo sistema, o nome SHALL ser único e a unidade SHALL pertencer ao conjunto unidade, caixa, pacote, resma, metro ou litro.

#### Scenario: Cadastro válido

- **WHEN** o administrador informa todos os campos obrigatórios com nome disponível e unidade válida
- **THEN** o sistema cria o material com código único gerado pelo sistema e saldo inicial zero

#### Scenario: Nome duplicado

- **WHEN** o administrador tenta cadastrar um nome já utilizado
- **THEN** o sistema rejeita a operação e não grava nenhuma parte do cadastro

#### Scenario: Estoque mínimo inválido

- **WHEN** o administrador informa estoque mínimo negativo ou não inteiro
- **THEN** o sistema rejeita o cadastro e informa a validação correspondente

### Requirement: Materiais perecíveis exigem datas

O sistema SHALL exigir data de fabricação e data de validade quando a categoria for perecível e SHALL informar a situação de vencimento com base na data atual em UTC-3. A primeira versão SHALL exibir somente as situações vencido e não vencido.

#### Scenario: Perecível sem datas

- **WHEN** o administrador seleciona a categoria perecível e omite fabricação ou validade
- **THEN** o sistema rejeita o cadastro ou alteração sem persistir dados parciais

#### Scenario: Material não perecível

- **WHEN** o administrador seleciona uma categoria diferente de perecível
- **THEN** o sistema não exige datas de fabricação e validade para concluir o cadastro

#### Scenario: Material vencido

- **WHEN** a validade de um material perecível é anterior à data atual em UTC-3
- **THEN** o sistema informa que o material está vencido

### Requirement: Administrador pode alterar dados cadastrais

O sistema SHALL permitir alterar os dados cadastrais sujeitos às mesmas validações do cadastro, mantendo o código e o saldo inalterados.

#### Scenario: Alteração cadastral válida

- **WHEN** o administrador altera dados válidos de um material com nome disponível
- **THEN** o sistema persiste os dados alterados sem modificar código ou saldo

#### Scenario: Nome alterado para duplicado

- **WHEN** o administrador altera o nome para um nome já usado por outro material
- **THEN** o sistema rejeita a alteração sem persistir mudanças parciais

### Requirement: Unidade e saldo não são editáveis

O sistema SHALL bloquear a alteração da unidade de medida após a primeira movimentação e SHALL impedir qualquer alteração direta do saldo. O código gerado SHALL permanecer imutável.

#### Scenario: Unidade antes da primeira movimentação

- **WHEN** o administrador altera a unidade de um material sem movimentações
- **THEN** o sistema permite a alteração se a nova unidade for válida

#### Scenario: Unidade após movimentação

- **WHEN** o administrador tenta alterar a unidade de um material que possui movimentação
- **THEN** o sistema mantém a unidade original e rejeita a alteração

#### Scenario: Tentativa de alterar saldo

- **WHEN** uma requisição tenta informar saldo como parte da alteração cadastral
- **THEN** o sistema ignora ou rejeita o campo e não altera o saldo

### Requirement: Administrador pode consultar a ficha do material

O sistema SHALL apresentar a ficha completa do material com dados cadastrais, saldo atual e histórico de movimentações das mais recentes para as mais antigas. Para perecíveis, SHALL apresentar fabricação, validade e situação de vencimento.

#### Scenario: Ficha de material

- **WHEN** o administrador abre um material existente
- **THEN** o sistema apresenta seus dados cadastrais e saldo derivado

#### Scenario: Ficha de perecível

- **WHEN** o administrador abre um material perecível
- **THEN** o sistema apresenta fabricação, validade e situação de vencimento

#### Scenario: Material inexistente

- **WHEN** o administrador solicita a ficha de um material que não existe
- **THEN** o sistema informa que o material não foi encontrado

### Requirement: Administrador pode excluir material sem movimentações

O sistema SHALL permitir a exclusão somente quando o material não possuir movimentações e SHALL exigir confirmação explícita com o nome do material.

#### Scenario: Exclusão confirmada

- **WHEN** o administrador confirma a exclusão de um material sem movimentações
- **THEN** o sistema remove o cadastro e o material deixa de aparecer na consulta

#### Scenario: Exclusão cancelada

- **WHEN** o administrador cancela a confirmação de exclusão
- **THEN** o sistema mantém o material sem alterações

#### Scenario: Exclusão de material com histórico

- **WHEN** o administrador tenta excluir um material que possui movimentações
- **THEN** o sistema rejeita a exclusão e preserva o cadastro e o histórico

### Requirement: Sistema sinaliza estoque mínimo

O sistema SHALL informar quando o saldo atual estiver abaixo do estoque mínimo configurado e SHALL omitir essa sinalização quando o estoque mínimo não estiver configurado.

#### Scenario: Saldo abaixo do mínimo

- **WHEN** um material possui estoque mínimo e seu saldo fica abaixo desse valor
- **THEN** a lista e a ficha sinalizam que uma reposição deve ser considerada

#### Scenario: Sem estoque mínimo

- **WHEN** um material não possui estoque mínimo configurado
- **THEN** o sistema não apresenta alerta de estoque mínimo para ele
