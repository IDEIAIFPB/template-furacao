## Why

O projeto possui o minimundo e as regras funcionais do almoxarifado, mas ainda não registra uma stack, uma arquitetura ou convenções técnicas aprovadas. Sem essa base, a implementação da aplicação fullstack pode criar decisões inconsistentes para telas, endpoints, regras de negócio e persistência.

## What Changes

- Preencher `docs/Constituicao/tech-stack.md` com Next.js, TypeScript, pnpm workspace, Docker Compose, PostgreSQL e Prisma Migrate.
- Preencher `docs/Constituicao/arquitetura.md` com a organização modular do app Next.js, a separação entre telas, Route Handlers, services e persistência, e os limites das transações de estoque.
- Preencher `docs/Constituicao/conventions.md` com convenções de nomenclatura, validação, datas, quantidades, autenticação, erros, testes, migrations e variáveis de ambiente.
- Registrar as decisões funcionais que afetam a arquitetura: seed do primeiro administrador, quantidades inteiras, armazenamento em UTC com apresentação em UTC-3, alteração da própria senha, paginação de 10 itens e estorno apenas de movimentações originais.
- Manter fora da constituição decisões ainda não aprovadas, como bibliotecas específicas de sessão, validação, testes, UI e deploy.

## Capabilities

### New Capabilities

Nenhuma. Esta change registra decisões técnicas e convenções; não altera comportamento funcional implementado.

### Modified Capabilities

Nenhuma.

## Impact

- Documentação normativa em `docs/Constituicao/`.
- Futuras telas, endpoints, services, schema Prisma e migrations deverão seguir os limites documentados.
- Não há alteração de código da aplicação, banco de dados ou dependências nesta change.
