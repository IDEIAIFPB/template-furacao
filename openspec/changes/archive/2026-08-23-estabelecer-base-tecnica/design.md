## Context

O repositório contém apenas a estrutura de documentação e o minimundo do controle de almoxarifado. A solução futura será um monólito modular em Next.js, com telas, endpoints e services no mesmo workspace, persistindo os dados em PostgreSQL por meio do Prisma.

## Goals / Non-Goals

**Goals:**

- Transformar as escolhas aprovadas em regras normativas reutilizáveis nas próximas changes.
- Separar claramente apresentação, transporte HTTP, regras de negócio e persistência.
- Preservar as invariantes de estoque, autoria e histórico descritas no minimundo.
- Deixar explícitos os limites das decisões técnicas ainda não aprovadas.

**Non-Goals:**

- Criar o projeto Next.js ou qualquer código de aplicação.
- Escolher bibliotecas específicas para sessão, validação, testes ou interface.
- Definir deploy, observabilidade avançada ou serviços externos.
- Criar PRDs ou detalhar o comportamento de cada tela.

## Decisions

### Stack registrada por responsabilidade

Será registrada a combinação Next.js, TypeScript, pnpm workspace, Docker Compose, PostgreSQL e Prisma Migrate. O Next.js concentrará a aplicação web e os Route Handlers; o PostgreSQL será executado localmente pelo Compose; o Prisma será responsável pelo schema e migrations.

Alternativa rejeitada: separar frontend e backend em repositórios ou aplicações independentes. O minimundo não exige essa distribuição e a separação aumentaria a complexidade operacional inicial.

### Monólito modular por contexto

As fronteiras serão organizadas em telas/componentes, Route Handlers, services, validações e acesso ao banco. Services concentram regras como saldo, exclusão condicional, unidade imutável e estorno; handlers apenas traduzem HTTP para chamadas de negócio.

Alternativa rejeitada: colocar regras diretamente em páginas ou handlers. Isso dificultaria testes e permitiria que a mesma regra fosse aplicada de formas diferentes.

### Integridade no banco e no service

Regras estruturais, como unicidade de e-mail, nome e código, serão refletidas no schema Prisma e no PostgreSQL. Regras de negócio, como saída sem saldo, serão validadas nos services e protegidas por transações apropriadas.

Alternativa rejeitada: confiar somente na validação da interface. Clientes HTTP diferentes poderiam contornar a interface e corromper o domínio.

### Histórico de estoque imutável

Movimentações não serão editadas nem excluídas. Correções criarão um estorno vinculado à movimentação original, com mesma quantidade e justificativa. Somente movimentações originais poderão ser alvo de estorno.

Alternativa rejeitada: permitir edição ou exclusão administrativa. Isso destruiria a rastreabilidade exigida pelo minimundo.

### Datas e quantidades

Instantes técnicos serão persistidos em UTC e exibidos em UTC-3. Datas de fabricação e validade serão tratadas como datas de calendário. Quantidades e estoque mínimo aceitarão somente inteiros, respeitando os limites positivo e não negativo definidos pelo domínio.

Alternativa rejeitada: usar `float` ou misturar horário local com UTC. Isso introduziria arredondamentos e inconsistências de data.

### Bootstrap de autenticação

O primeiro administrador será criado por seed idempotente. Suas credenciais serão fornecidas por ambiente de execução e a senha será armazenada apenas como hash. Usuários poderão alterar a própria senha, mas não haverá níveis de permissão.

Alternativa rejeitada: criar o primeiro usuário manualmente diretamente no banco. Isso não seria reproduzível nem adequado para ambientes novos.

### Constituição como fonte técnica

Os três arquivos da constituição registrarão somente decisões aprovadas. Bibliotecas e versões não confirmadas permanecerão como pontos de decisão de uma change posterior, evitando que uma sugestão seja tratada como padrão obrigatório.

Alternativa rejeitada: listar todas as ferramentas possíveis na constituição. Isso transformaria documentação de decisão em catálogo de opções.

## Risks / Trade-offs

- [A concorrência entre saídas pode validar o mesmo saldo] -> Executar leitura e gravação dentro de transação com isolamento/lock adequado e cobrir o caso com teste de integração.
- [A apresentação em UTC-3 pode divergir do fuso do dispositivo] -> Centralizar a conversão no contrato de apresentação e documentar UTC-3 como regra da aplicação.
- [Seed com credenciais inválidas pode impedir ambientes novos] -> Validar variáveis obrigatórias, falhar com mensagem clara e documentar o procedimento de bootstrap.
- [A constituição pode ficar desatualizada quando decisões forem tomadas] -> Exigir revisão dos arquivos de constituição nas changes que alterarem stack, arquitetura ou convenções.
- [Um monólito modular pode acumular dependências cruzadas] -> Manter dependência em uma direção: interface/HTTP -> services -> persistência, sem acesso direto ao Prisma pelas telas.

## Migration Plan

1. Atualizar os três arquivos de constituição conforme as decisões desta change.
2. Revisar o texto contra o minimundo e remover qualquer decisão não aprovada.
3. Validar a change OpenSpec.
4. Em uma change posterior, criar o workspace, schema Prisma, migrations e aplicação.

Não há migração de dados nem rollback de banco nesta change, pois somente documentação será alterada.

## Open Questions

Nenhuma questão bloqueante permanece para registrar a constituição. As bibliotecas específicas não aprovadas serão decididas durante a change de implementação, sem alterar os limites arquiteturais definidos aqui.
