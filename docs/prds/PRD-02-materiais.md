# PRD-02 — Materiais

## Objetivo

Permitir consultar o catálogo e realizar o CRUD cadastral de materiais sem alterar diretamente o saldo do estoque.

## Usuário e contexto

Administrador autenticado. O contexto reúne a lista, o cadastro, a edição, a ficha e a exclusão condicional de materiais.

## Rotas e telas

| Rota | Tela / ação |
| --- | --- |
| `/materiais` | Lista paginada e filtros |
| `/materiais/novo` | Cadastro de material |
| `/materiais/[id]` | Ficha, saldo e histórico resumido |
| `/materiais/[id]/editar` | Edição cadastral |
| `/api/materials` | Consulta e criação |
| `/api/materials/[id]` | Consulta, alteração e exclusão condicional |

## Comportamento esperado

- Listar 10 materiais por página.
- Ordenar inicialmente pelo nome em ordem crescente.
- Permitir ordenação por nome ou saldo, em ordem crescente ou decrescente.
- Usar o nome em ordem alfabética como desempate quando o saldo for igual.
- Buscar por nome completo ou parcial sem diferenciar maiúsculas e minúsculas.
- Filtrar por categoria e combinar o filtro com a busca.
- Ao selecionar a categoria perecível, permitir filtrar por vencido ou não vencido.
- Preservar filtros, ordenação e página durante a navegação da lista.
- Exibir código, nome, categoria, unidade, local e saldo na lista.
- Permitir cadastrar nome, descrição, categoria, unidade, local, observações e estoque mínimo.
- Exigir categoria e, para perecíveis, data de fabricação e validade.
- Gerar o código no sistema e nunca permitir sua alteração.
- Permitir editar os dados cadastrais, exceto o saldo e a unidade após a primeira movimentação.
- Permitir excluir somente material sem movimentações, mediante confirmação com o nome.
- Exibir na ficha os dados cadastrais, saldo atual e histórico mais recente primeiro.
- Exibir fabricação, validade e situação de vencimento para perecíveis.
- Não exibir nem permitir edição direta do saldo.
- Exibir alerta quando o saldo estiver abaixo do estoque mínimo, quando este estiver configurado.
- Exibir estados de carregamento, lista vazia, validação, conflito de nome e erro de serviço.

## Vínculo com o domínio

- **Service:** `materials service` para consulta, criação, alteração e exclusão condicional.
- **Dados:** material, categoria, unidade de medida e movimentações para cálculo do saldo.
- **Regra:** nome único; código imutável; unidade bloqueada após a primeira movimentação; saldo derivado.
- **Dependência:** o saldo e a existência de movimentações são obtidos do `movements service` ou de uma consulta de domínio equivalente, sem edição pela tela.

## Navegação e integrações

- A lista é a entrada do módulo após o login.
- A ficha direciona para edição e para registro/consulta de movimentações.
- O cadastro e a edição retornam à ficha ou à lista após sucesso.
- A exclusão retorna à lista e não fica disponível quando houver movimentações.

## Critérios de aceite

- **Dado que** não há filtros informados, **quando** a lista é aberta, **então** os materiais aparecem por nome crescente, com 10 itens por página.
- **Dado que** existem materiais com o mesmo saldo, **quando** a ordenação por saldo é usada, **então** o nome define o desempate.
- **Dado que** o usuário informa parte do nome, **quando** pesquisa, **então** são retornados os materiais correspondentes sem distinção de maiúsculas e minúsculas.
- **Dado que** a categoria perecível está selecionada, **quando** o usuário escolhe vencido, **então** somente materiais com validade anterior à data atual são exibidos.
- **Dado que** o formulário contém todos os campos obrigatórios e um nome disponível, **quando** é enviado, **então** o material é criado com código gerado pelo sistema.
- **Dado que** o nome já existe, **quando** o cadastro ou alteração é enviado, **então** a operação falha sem gravar alterações parciais.
- **Dado que** o material possui movimentações, **quando** o usuário tenta alterar sua unidade, **então** o campo permanece bloqueado e a alteração é recusada se for forçada.
- **Dado que** o material possui movimentações, **quando** o usuário solicita exclusão, **então** a operação é recusada e o histórico é preservado.
- **Dado que** o material é perecível, **quando** sua ficha é aberta, **então** fabricação, validade e situação de vencimento são exibidas.

## Observações e decisões

- “Próximo do vencimento” não faz parte da primeira versão.
- O CRUD cadastral deste contexto não inclui criação de movimentações; quantidade só muda pelo PRD de movimentações.
