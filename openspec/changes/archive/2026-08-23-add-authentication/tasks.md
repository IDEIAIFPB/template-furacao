## 1. Dependências e configuração

- [x] 1.1 Adicionar `bcryptjs` e seus tipos ao workspace do app web.
- [x] 1.2 Definir e documentar no `.env.example` as variáveis do seed e do cookie/sessão sem versionar valores reais.
- [x] 1.3 Atualizar `docs/Constituicao/tech-stack.md` para registrar a biblioteca de hash e a estratégia de sessão aprovadas nesta change.

## 2. Persistência

- [x] 2.1 Adicionar os modelos `User` e `Session` ao schema Prisma com unicidade, relação, atividade e expiração necessárias.
- [x] 2.2 Gerar e aplicar a migration de autenticação no PostgreSQL de desenvolvimento.
- [x] 2.3 Executar `prisma generate` e confirmar que o client contém os modelos de autenticação.

## 3. Núcleo de autenticação

- [x] 3.1 Implementar utilitários de hash e comparação de senha sem expor credenciais.
- [x] 3.2 Implementar criação, leitura, expiração e invalidação de sessões persistidas.
- [x] 3.3 Implementar o `auth service` para autenticar somente usuários ativos e retornar falha genérica.
- [x] 3.4 Implementar o seed idempotente do primeiro administrador usando variáveis de ambiente.

## 4. Endpoints e proteção

- [x] 4.1 Implementar `POST /api/auth/login` com validação de entrada, criação do cookie seguro e resposta sem dados sensíveis.
- [x] 4.2 Implementar `POST /api/auth/logout` com invalidação persistida e remoção do cookie.
- [x] 4.3 Implementar proteção das rotas de aplicação com redirecionamento para `/login` quando não houver sessão válida.
- [x] 4.4 Validar a sessão também nos Route Handlers protegidos, sem depender somente do middleware.

## 5. Tela de acesso

- [x] 5.1 Implementar a tela `/login` com campos de e-mail e senha, estado de carregamento e mensagens genéricas de erro.
- [x] 5.2 Implementar o fluxo de envio do formulário e redirecionamento para `/materiais` após login válido.
- [x] 5.3 Adicionar ação de logout ao shell das áreas autenticadas sem implementar telas de domínio.

## 6. Validação

- [x] 6.1 Executar o seed em banco vazio e confirmar a criação do primeiro administrador com senha protegida.
- [x] 6.2 Executar o seed novamente e confirmar que não há duplicação nem falha por usuário existente.
- [x] 6.3 Validar login válido, credenciais inválidas, acesso autenticado, acesso sem sessão e logout.
- [x] 6.4 Executar `pnpm lint` e `pnpm build` e corrigir falhas.
- [x] 6.5 Executar `openspec validate "add-authentication" --type change`.
- [x] 6.6 Revisar que a change não implementou administração de usuários, alteração de senha, materiais ou movimentações.
