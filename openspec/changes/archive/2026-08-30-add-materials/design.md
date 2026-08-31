## Context

O app já possui autenticação, layout protegido e Prisma conectado ao PostgreSQL. O contexto de materiais precisa substituir o placeholder de `/materiais`, adicionar o modelo cadastral e preparar a integração com movimentações, que será implementada em change posterior.

## Goals / Non-Goals

**Goals:**

- Implementar o fluxo completo de consulta e CRUD cadastral descrito no PRD-02.
- Manter saldo, existência de histórico e unidade de medida sob regras de domínio, não sob a interface.
- Permitir que o catálogo funcione inicialmente sem movimentações, exibindo saldo zero.
- Preparar o modelo e os services para receber o contexto de movimentações sem duplicar regras.
- Aplicar o padrão visual IDE.IA já utilizado no acesso.

**Non-Goals:**

- Criar o modelo ou os endpoints de movimentação nesta change.
- Implementar entrada, saída, estorno ou cálculo baseado em registros ainda não existentes.
- Criar relatórios, compras, pedidos ou indicação de proximidade de vencimento.

## Decisions

### Modelo cadastral sem saldo armazenado

O modelo `Material` armazenará código, dados descritivos, categoria, unidade, local, observações, estoque mínimo e datas de perecíveis. Não haverá coluna de saldo editável. Enquanto não existir histórico de movimentações, o saldo retornado será zero; quando o contexto de movimentações for integrado, o saldo será derivado por agregação.

Alternativa rejeitada: armazenar saldo no material e atualizá-lo no CRUD. Isso permitiria divergência entre cadastro e histórico e violaria a constituição.

### Código gerado pelo sistema

O código será criado no service dentro da operação de cadastro e protegido por unicidade no banco. O formato será encapsulado no service, não exposto como contrato da tela, pois o minimundo exige unicidade e imutabilidade, mas não define uma máscara.

Alternativa rejeitada: permitir código informado pelo usuário. Isso cria colisões e permite alteração de um identificador que deve permanecer imutável.

### Enums para categorias e unidades

Categorias e unidades serão enums no Prisma e nos contratos do domínio. Isso evita valores livres e permite que os formulários apresentem somente opções válidas.

Alternativa rejeitada: strings sem restrição. Essa opção permitiria grafias divergentes e dificultaria filtros e relatórios futuros.

### Datas de perecíveis como datas de calendário

Fabricação e validade serão persistidas como `DATE` e só serão obrigatórias quando a categoria for perecível. A situação de vencimento será calculada em UTC-3; a regra de “próximo do vencimento” fica fora desta versão.

Alternativa rejeitada: `DateTime` com horário para essas informações. Horários artificiais poderiam deslocar a data ao converter fusos.

### Listagem e ordenação por saldo

O service receberá filtros, página, direção e campo de ordenação validados. Para nome, o Prisma pode realizar a consulta diretamente. Para saldo, a implementação usará uma agregação de movimentações via Prisma quando a tabela estiver disponível, com nome crescente como desempate e `LIMIT/OFFSET` aplicados após a ordenação.

Alternativa rejeitada: carregar todos os materiais e ordenar em memória. Isso não escala e pode produzir páginas inconsistentes.

### Faseamento com movimentações

Como a change de movimentações ainda não foi implementada, o schema desta change não criará movimentações. O service deverá encapsular a consulta de contagem de histórico e saldo em um ponto de integração claramente substituível pela próxima change. A unidade será editável enquanto o material não possuir histórico; após a integração, a regra de bloqueio será aplicada pelo mesmo service.

Alternativa rejeitada: implementar operações de estoque antecipadamente. Isso misturaria escopos e deixaria regras incompletas sem os requisitos do PRD-03.

### Interface orientada ao contexto

As rotas `/materiais`, `/materiais/novo`, `/materiais/[id]` e `/materiais/[id]/editar` serão agrupadas sob o layout autenticado. A tela de lista concentra busca, filtros e ordenação; o formulário é compartilhado entre criação e edição; a ficha concentra dados, saldo e histórico resumido.

Alternativa rejeitada: duplicar formulários de criação e edição. A duplicação aumentaria o risco de validações e campos divergentes.

### Look-and-feel IDE.IA

As telas usarão modo claro institucional, Urbanist, cantos quadrados, verde acessível para texto/ações, mint como preenchimento e sem sombras. A página de lista poderá usar o padrão de eyebrow, barra de acento e separação por whitespace; não serão adicionadas cores fora da paleta nem componentes em formato de pílula.

Alternativa rejeitada: introduzir um design system genérico ou cartões arredondados. Isso quebraria a linguagem visual estabelecida pela skill frontend-design-ideia.

## Risks / Trade-offs

- [A ordenação por saldo depende do modelo de movimentações futuro] → Manter o acesso ao saldo encapsulado e iniciar todos os materiais com saldo zero até a integração prevista.
- [Validações condicionais de perecíveis podem divergir entre telas] → Centralizar a regra no `materials service` e reutilizar o mesmo contrato no cadastro e na edição.
- [Concorrência pode gerar códigos duplicados] → Reforçar unicidade no banco e repetir a geração quando houver conflito.
- [Filtros de validade dependem de timezone] → Comparar datas usando UTC-3 e tratar fabricação/validade como `DATE`.
- [Exclusão pode ocorrer simultaneamente ao registro de uma movimentação futura] → Revalidar ausência de histórico no service dentro de transação quando o modelo de movimentação for integrado.
- [Listas grandes podem degradar ao ordenar por agregação] → Criar índice para chaves de relacionamento e medir a consulta com dados representativos antes de otimizações adicionais.

## Migration Plan

1. Adicionar enums e o modelo `Material` ao schema Prisma.
2. Gerar e aplicar a migration em desenvolvimento.
3. Implementar services e endpoints protegidos.
4. Substituir o placeholder pelas telas do módulo.
5. Validar CRUD, filtros, paginação, regras de perecíveis e exclusão.

Rollback: remover a migration somente em ambiente sem materiais persistidos; em ambiente com dados, preservar a tabela e executar uma migration reversa planejada. O contexto de movimentações deverá depender do modelo antes de qualquer remoção futura.

## Open Questions

Nenhuma questão bloqueante. O formato visual do código será uma decisão interna do service, sem impacto no contrato do PRD.
