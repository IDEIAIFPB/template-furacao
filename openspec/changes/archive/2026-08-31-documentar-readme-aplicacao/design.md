## Context

O `README.md` contém instruções do template OpenSpec, enquanto o repositório agora possui um app Next.js funcional em `apps/web/`, PostgreSQL via Docker Compose, schema Prisma, autenticação, catálogo, movimentações e administração de usuários. A documentação precisa servir primeiro a quem executa e mantém a aplicação.

## Goals / Non-Goals

**Goals:**

- Tornar o README suficiente para iniciar o projeto localmente.
- Explicar a finalidade do sistema e os módulos disponíveis.
- Documentar comandos reais definidos nos `package.json` da raiz e do app.
- Apontar as fontes normativas para detalhes funcionais e técnicos.
- Documentar o cuidado com `.env`, seed e credenciais sem incluir segredos reais.

**Non-Goals:**

- Repetir todos os cenários dos PRDs ou das specs OpenSpec.
- Criar documentação de deploy sem decisão registrada.
- Alterar scripts, dependências ou configurações para facilitar a documentação.

## Decisions

### README orientado a onboarding

O documento começará com propósito, funcionalidades e arquitetura resumida, seguido de pré-requisitos, configuração, execução e validação. A ordem acompanha o caminho de uma pessoa nova no repositório.

Alternativa rejeitada: manter o README como referência principal do template SDD. Isso esconde a aplicação real e aumenta o tempo para o primeiro uso.

### Comandos da raiz como interface recomendada

Os comandos documentados priorizarão scripts da raiz, como `pnpm dev`, `pnpm db:up`, `pnpm db:migrate` e `pnpm db:seed`. Comandos específicos de `apps/web` serão apresentados somente quando necessário para diagnóstico.

Alternativa rejeitada: orientar sempre a execução dentro de `apps/web`. Isso exige que a pessoa conheça a estrutura interna antes de iniciar.

### Configuração sem segredo

O README explicará a cópia de `.env.example` para `.env`, a URL do banco, o seed do administrador e a necessidade de substituir a senha de desenvolvimento. Valores sensíveis não serão publicados no README.

Alternativa rejeitada: colocar as credenciais atuais diretamente na documentação. Isso normalizaria o uso de segredo versionado e poderia ser reutilizado indevidamente.

### Fontes detalhadas por responsabilidade

O README terá links para o minimundo, constituição, índice de PRDs e specs OpenSpec. O README resumirá as regras, mas cada documento continuará sendo a fonte detalhada de sua responsabilidade.

Alternativa rejeitada: duplicar integralmente as regras do domínio no README. A duplicação tende a ficar desatualizada.

### Estado atual explicitado

O README distinguirá funcionalidades implementadas de decisões futuras, destacando que o app possui autenticação, materiais, movimentações, usuários e alteração de senha, enquanto recursos como recuperação de senha, OAuth e deploy ainda não fazem parte do escopo.

Alternativa rejeitada: declarar o projeto como totalmente finalizado. Isso criaria expectativa incorreta sobre funcionalidades não implementadas.

## Risks / Trade-offs

- [Comandos podem divergir dos scripts futuros] → Referenciar os scripts atuais e revisar o README quando scripts ou stack forem alterados.
- [A porta local do PostgreSQL pode variar por conflito] → Documentar a parametrização por `POSTGRES_PORT` e explicar que `DATABASE_URL` precisa acompanhar a porta.
- [Credenciais de desenvolvimento podem ser interpretadas como produção] → Não registrar valores no README e indicar explicitamente que o seed usa variáveis de ambiente.
- [Resumo funcional pode omitir uma regra importante] → Linkar cada módulo ao PRD correspondente e ao minimundo.

## Migration Plan

1. Reescrever o `README.md` com as seções definidas.
2. Conferir cada comando contra os scripts do workspace.
3. Conferir links para constituição, PRDs e specs.
4. Validar Markdown e revisar que nenhum segredo foi incluído.

Não há migração de código ou banco. O rollback consiste em restaurar o README anterior caso a documentação revisada seja considerada inadequada.

## Open Questions

Nenhuma questão bloqueante. Deploy e CI/CD permanecem fora da documentação normativa até serem aprovados.
