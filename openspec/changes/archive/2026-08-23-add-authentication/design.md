## Context

O app Next.js já possui App Router, Route Handler de health check, Prisma e PostgreSQL. O PRD-01 exige login, logout, proteção de rotas e seed do primeiro administrador, enquanto a constituição deixa as bibliotecas específicas de hash e sessão em aberto.

## Goals / Non-Goals

**Goals:**

- Persistir administradores e sessões de forma compatível com o Prisma existente.
- Implementar autenticação por credenciais com mensagens de erro não enumeráveis.
- Proteger páginas e endpoints destinados a usuários autenticados.
- Permitir logout efetivo por invalidação da sessão.
- Criar o primeiro administrador por seed idempotente e seguro.

**Non-Goals:**

- OAuth, cadastro público, recuperação de senha ou autenticação multifator.
- Perfis, permissões ou autorização por recurso.
- Alteração da senha, que pertence ao PRD-05.
- Administração de usuários, que pertence ao PRD-04.

## Decisions

### Hash de senha com bcryptjs

Será utilizado `bcryptjs` para gerar e comparar hashes de senha. A biblioteca é implementada em JavaScript, evitando dependências nativas adicionais no ambiente Docker e mantendo a instalação previsível.

Alternativa rejeitada: `bcrypt` nativo ou Argon2. Embora possam oferecer vantagens de desempenho ou resistência, adicionam dependências nativas e complexidade operacional que não são necessárias para o escopo atual.

### Sessões persistentes no PostgreSQL

As sessões serão armazenadas em uma tabela `Session` com identificador, hash do token, usuário, criação e expiração. O cookie conterá somente um token aleatório; o valor persistido será seu hash. O logout removerá a sessão persistida e limpará o cookie.

Alternativa rejeitada: JWT stateless. Um JWT não poderia ser invalidado imediatamente no logout sem criar uma lista de revogação, reduzindo a simplicidade e o controle operacional da sessão.

### Cookie protegido

O token da sessão será transportado em cookie `HttpOnly`, `SameSite=Lax`, `Secure` em produção e com caminho `/`. O token não será exposto ao JavaScript da página nem incluído em respostas JSON.

Alternativa rejeitada: token em `localStorage`. Essa opção aumenta o impacto de um eventual XSS porque o token pode ser lido por JavaScript executado na página.

### Proteção em duas camadas

O middleware redirecionará acessos de navegador sem sessão para `/login`. Cada Route Handler protegido também validará a sessão de forma independente, pois endpoints podem ser chamados sem passar pelo fluxo de navegação do middleware.

Alternativa rejeitada: proteger apenas no middleware. Isso deixaria a segurança dependente de uma única camada de roteamento e poderia permitir chamadas indevidas a endpoints não cobertos.

### Modelos de usuário e sessão

O modelo `User` terá nome completo, e-mail único, hash da senha, indicador de atividade e timestamps. O modelo `Session` terá token persistido como hash, expiração e relação obrigatória com `User`. Usuários não serão excluídos nesta change.

Alternativa rejeitada: guardar a sessão em memória. O estado seria perdido ao reiniciar o processo e não funcionaria de forma consistente em mais de uma instância.

### Seed configurado por ambiente

O seed lerá `ADMIN_NAME`, `ADMIN_EMAIL` e `ADMIN_PASSWORD`, validará sua presença, fará hash da senha e usará o e-mail como chave de idempotência. O seed não será executado automaticamente durante o build ou a inicialização do servidor.

Alternativa rejeitada: credenciais fixas no código ou criação automática no boot. Ambas aumentariam o risco de exposição e dificultariam a operação em ambientes distintos.

### Expiração de sessão

As sessões terão duração fixa de oito horas e não haverá opção “lembrar de mim” nesta change. Sessões expiradas serão recusadas durante a validação; a limpeza física de sessões expiradas poderá ocorrer como manutenção posterior.

Alternativa rejeitada: sessão sem expiração. Isso aumentaria o período de validade de um token roubado e não é necessário para o fluxo descrito no PRD.

## Risks / Trade-offs

- [Tokens de sessão roubados podem ser usados até a expiração] → Usar cookie HttpOnly/Secure, armazenar apenas hash do token, limitar a sessão a oito horas e invalidar no logout.
- [Mensagens distintas podem permitir enumeração de usuários] → Usar a mesma resposta externa para e-mail inexistente, senha inválida e usuário inativo.
- [O primeiro seed pode ser executado com credenciais fracas] → Validar variáveis obrigatórias e exigir política mínima de senha antes de persistir a credencial.
- [Middleware e handlers podem divergir na validação] → Centralizar a leitura/validação da sessão em módulo compartilhado e manter a checagem também no service/handler.
- [Sessões expiradas podem acumular no banco] → Consultas devem rejeitar expiração e uma rotina de limpeza poderá ser adicionada em change posterior.

## Migration Plan

1. Adicionar dependências e variáveis de ambiente documentadas.
2. Adicionar `User` e `Session` ao schema Prisma e gerar migration.
3. Implementar hash, criação, leitura e invalidação de sessão no módulo de autenticação.
4. Implementar `auth service`, handlers de login/logout e proteção de rotas.
5. Implementar a tela `/login`.
6. Executar o seed do primeiro administrador em ambiente local.
7. Validar login, falhas, bloqueio de rota e logout.

Rollback: remover a migration somente antes de haver dados dependentes; em ambiente com dados, aplicar migration reversa planejada sem apagar usuários ou movimentações. Como ainda não existem movimentações relacionadas à autenticação, o rollback inicial é simples.

## Open Questions

Nenhuma questão bloqueante. A política detalhada de complexidade da senha continua como decisão de implementação, desde que credenciais fracas sejam rejeitadas e as regras do PRD sejam preservadas.
