# Stack tecnológica

Este documento é a fonte de verdade para as tecnologias adotadas no projeto. Registre somente escolhas já aprovadas; não presuma ferramentas, versões ou serviços.

## Visão geral

A aplicação é um monólito modular fullstack que reúne interface, endpoints HTTP, regras de negócio e persistência. Os principais componentes da stack são:

- **Node.js** — runtime para execução do Next.js e ferramentas de linha de comando.
- **TypeScript** — linguagem base para o código da aplicação.
- **Next.js com App Router** — framework web que concentra telas, layouts e Route Handlers da API.
- **pnpm** — gerenciador de pacotes e workspaces.
- **Docker Compose** — orquestração local do PostgreSQL.
- **PostgreSQL** — banco de dados relacional.
- **Prisma** — ORM, schema de dados e gerenciamento de migrations.
- **bcryptjs** — geração e comparação de hashes de senha.
- **Sessões persistidas no PostgreSQL** — armazenamento e invalidação das sessões autenticadas.

## Responsabilidades por tecnologia

| Tecnologia | Responsabilidade |
| --- | --- |
| Next.js App Router | Renderização das telas, roteamento da aplicação e transporte HTTP via Route Handlers. |
| TypeScript | Tipagem estática em todo o código da aplicação. |
| pnpm | Resolução de dependências e workspaces do monorepo. |
| Docker Compose | Subida local do banco de dados em ambiente de desenvolvimento. |
| PostgreSQL | Persistência relacional dos dados do domínio. |
| Prisma Migrate | Versionamento e execução das migrations do schema. |
| Prisma Client | Acesso ao banco de dados a partir dos services e scripts. |
| bcryptjs | Proteção e verificação de senhas sem armazená-las em texto legível. |
| PostgreSQL (sessões) | Persistência e invalidação das sessões autenticadas. |

## Requisitos de ambiente

- Node.js 20.19 ou superior.
- pnpm.
- Docker e Docker Compose para execução local do PostgreSQL.

## Decisões pendentes

As seguintes escolhas ainda não foram aprovadas e não devem ser consideradas obrigatórias até serem registradas em uma nova change:

- Biblioteca de gerenciamento de sessão.
- Biblioteca de validação de schemas de entrada.
- Framework de testes e bibliotecas auxiliares.
- Biblioteca de componentes, estilização ou design system.
- Estratégia de deploy, CI/CD e observabilidade.

## O que não é permitido sem nova aprovação

- Trocar o banco de dados relacional por outro tipo de persistência.
- Dividir a aplicação em repositórios ou serviços independentes sem revisão arquitetural.
- Armazenar senhas de qualquer forma recuperável.
- Executar regras de negócio diretamente em componentes de interface ou Route Handlers.
