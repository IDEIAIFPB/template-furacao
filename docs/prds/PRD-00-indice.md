# PRD-00 — Índice

## Projeto

- **Nome:** Controle de Almoxarifado
- **Objetivo:** substituir o controle em planilha por um sistema que mantenha o catálogo de materiais, calcule o saldo a partir das movimentações e preserve a autoria e o histórico das operações.

## Telas

| Tela / conjunto de telas | Rota principal | PRD | Status |
| --- | --- | --- | --- |
| Login e encerramento de sessão | `/login` | [PRD-01 — Acesso](./PRD-01-acesso.md) | planejada |
| Materiais: consulta e CRUD cadastral | `/materiais` | [PRD-02 — Materiais](./PRD-02-materiais.md) | planejada |
| Movimentações e estornos | `/materiais/[id]/movimentacoes` | [PRD-03 — Movimentações](./PRD-03-movimentacoes.md) | planejada |
| Usuários administradores | `/usuarios` | [PRD-04 — Usuários](./PRD-04-usuarios.md) | planejada |
| Alteração da própria senha | `/conta/senha` | [PRD-05 — Minha senha](./PRD-05-minha-senha.md) | planejada |

## Fluxo ou dependências

```text
Login
  └──> Materiais
          ├──> Novo material
          ├──> Editar material
          ├──> Detalhe do material
          │       └──> Histórico de movimentações
          │               └──> Estornar movimentação original
          └──> Registrar entrada ou saída

Materiais ──> Usuários administradores
Materiais ──> Minha senha
Qualquer tela autenticada ──> Logout ──> Login
```

## Termos e decisões importantes

- **Material:** item de consumo do catálogo, não uma unidade física individual.
- **Saldo:** soma das entradas menos a soma das saídas; não é editável diretamente.
- **Movimentação:** registro imutável de entrada ou saída vinculado a um material.
- **Estorno:** movimentação inversa, com justificativa, vinculada a uma movimentação original.
- **Usuário:** administrador sem níveis de permissão; usuários inativos não podem acessar o sistema.
- **Unidade de medida:** unidade, caixa, pacote, resma, metro ou litro. Fica bloqueada após a primeira movimentação.
- **Categorias:** perecível, componente de TI, uso comum, limpeza e ferramenta.
- **Validade:** perecíveis são exibidos como vencidos quando a validade é anterior à data atual; não haverá indicação de “próximo do vencimento” na primeira versão.
- **Quantidade:** sempre inteiro e maior que zero. Estoque mínimo é opcional e não pode ser negativo.
- **Tempo:** instantes são persistidos em UTC e apresentados em UTC-3; fabricação e validade são datas de calendário.
- **Paginação:** a consulta de materiais apresenta 10 itens por página.
- **Exclusão:** usuários nunca são excluídos; materiais só podem ser excluídos antes da primeira movimentação.
- **Primeiro administrador:** criado por seed idempotente.

## Vínculos gerais com o domínio

| Contexto | Service esperado | Persistência principal |
| --- | --- | --- |
| Acesso | `auth` | usuários e sessão |
| Materiais | `materials` | materiais |
| Movimentações | `movements` | movimentações e vínculo de estorno |
| Usuários | `users` | usuários |

Todos os endpoints seguem a arquitetura definida em `docs/Constituicao/arquitetura.md`: Route Handlers recebem requisições e delegam as regras aos services.
