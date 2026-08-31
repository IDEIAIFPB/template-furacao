# Controle de Almoxarifado

Aplicação web para controle do almoxarifado do Laboratório IDE.IA. O sistema substitui a planilha por um catálogo de materiais com saldo calculado a partir de entradas e saídas, histórico imutável e autoria preservada.

## Funcionalidades

- Login, logout e sessões de administradores ativos.
- Seed idempotente do primeiro administrador.
- Cadastro, consulta, edição e exclusão condicional de materiais.
- Busca por nome, filtros por categoria e validade e ordenação por nome ou saldo.
- Controle de estoque com entradas, saídas e saldo derivado.
- Histórico imutável de movimentações.
- Estorno de movimentações originais com justificativa.
- Cadastro, listagem, inativação e reativação de administradores.
- Alteração da própria senha.

## Stack

- Node.js 20.19 ou superior.
- TypeScript.
- Next.js com App Router.
- pnpm workspace.
- Docker Compose.
- PostgreSQL.
- Prisma e Prisma Migrate.
- bcryptjs para hashes de senha.
- Sessões persistidas no PostgreSQL.

## Arquitetura

O projeto usa um monólito modular fullstack em `apps/web/`:

```text
Telas e componentes React
          ↓
Route Handlers HTTP
          ↓
Services de negócio
          ↓
Prisma Client / migrations
          ↓
PostgreSQL
```

Responsabilidades principais:

- `app/`: páginas, layouts e endpoints HTTP.
- `components/`: componentes React reutilizáveis.
- `services/`: regras de negócio e transações.
- `lib/`: autenticação, utilitários e acesso ao banco.
- `prisma/`: schema e migrations.

As telas não acessam o banco diretamente. Route Handlers validam a borda HTTP e delegam as regras aos services.

## Pré-requisitos

- Git.
- Node.js `>=20.19.0`.
- pnpm `9.15.0` ou compatível.
- Docker com Docker Compose.

Verifique as versões:

```bash
node --version
pnpm --version
docker --version
docker compose version
```

## Configuração local

Instale as dependências na raiz:

```bash
pnpm install
```

Crie os arquivos de ambiente a partir do exemplo:

```bash
cp .env.example .env
cp .env.example apps/web/.env
```

O `.env` da raiz é usado pelo Docker Compose. O arquivo em `apps/web/` é usado pelo Prisma e pelo Next.js.

As variáveis do primeiro administrador são:

- `ADMIN_NAME`.
- `ADMIN_EMAIL`.
- `ADMIN_PASSWORD`.

Não versione arquivos `.env` nem credenciais reais. Substitua os valores de desenvolvimento antes de compartilhar o ambiente.

## Banco de dados

Suba o PostgreSQL:

```bash
pnpm db:up
```

Verifique o serviço:

```bash
docker compose ps
docker compose exec db pg_isready -U almoxarifado -d almoxarifado
```

Se a porta `5432` estiver ocupada, escolha outra em `POSTGRES_PORT` e ajuste a porta na `DATABASE_URL` dos arquivos `.env`.

Para parar o banco:

```bash
pnpm db:down
```

## Prisma e seed

Gere o Prisma Client:

```bash
pnpm db:generate
```

Aplique migrations em desenvolvimento:

```bash
pnpm db:migrate
```

Para aplicar migrations já criadas sem criar novas:

```bash
pnpm --filter web db:deploy
```

Crie o primeiro administrador:

```bash
pnpm db:seed
```

O seed usa `ADMIN_NAME`, `ADMIN_EMAIL` e `ADMIN_PASSWORD` do ambiente e pode ser executado novamente sem criar duplicatas.

## Executar a aplicação

Inicie o servidor de desenvolvimento:

```bash
pnpm dev
```

Acesse [http://localhost:3000/login](http://localhost:3000/login). Depois do login, a aplicação direciona para o catálogo em `/materiais`.

O health check confirma a conexão com o banco:

```bash
curl http://localhost:3000/api/health
```

Para gerar e executar o build de produção local:

```bash
pnpm build
pnpm start
```

O lint pode ser executado com:

```bash
pnpm lint
```

## Rotas principais

### Telas

| Rota | Finalidade |
| --- | --- |
| `/login` | Login e criação de sessão |
| `/materiais` | Consulta paginada do catálogo |
| `/materiais/novo` | Cadastro de material |
| `/materiais/[id]` | Ficha, saldo e histórico resumido |
| `/materiais/[id]/editar` | Edição cadastral |
| `/materiais/[id]/movimentacoes` | Histórico completo |
| `/materiais/[id]/movimentacoes/nova` | Entrada ou saída |
| `/materiais/[id]/movimentacoes/[movementId]/estornar` | Estorno |
| `/usuarios` | Administração de usuários |
| `/usuarios/novo` | Cadastro de administrador |
| `/conta/senha` | Alteração da própria senha |

### API

| Método e rota | Finalidade |
| --- | --- |
| `POST /api/auth/login` | Criar sessão |
| `POST /api/auth/logout` | Encerrar sessão |
| `POST /api/auth/password` | Alterar própria senha |
| `GET /api/materials` | Listar materiais |
| `POST /api/materials` | Criar material |
| `GET/PATCH/DELETE /api/materials/[id]` | Consultar, alterar e excluir material quando permitido |
| `GET/POST /api/materials/[id]/movements` | Consultar e criar movimentações |
| `POST /api/movements/[id]/reversal` | Criar estorno |
| `GET/POST /api/users` | Listar e criar administradores |
| `PATCH /api/users/[id]/status` | Inativar ou reativar usuário |
| `GET /api/health` | Verificar aplicação e banco |

## Regras importantes

- O saldo é `entradas - saídas` e não pode ser editado diretamente.
- Movimentações não podem ser editadas ou excluídas.
- Saídas não podem deixar o saldo negativo.
- Estornos criam novos registros inversos e só podem apontar para movimentações originais.
- Usuários inativos não acessam o sistema.
- Usuários nunca são excluídos; sua autoria histórica é preservada.
- Materiais com movimentações não podem ser excluídos.
- A unidade de medida fica bloqueada depois da primeira movimentação.
- Quantidades são inteiros positivos.
- Instantes são persistidos em UTC e apresentados em UTC-3.

## Documentação do projeto

- [Minimundo](./docs/Constituicao/minimundo.md): fonte de verdade do domínio.
- [Stack tecnológica](./docs/Constituicao/tech-stack.md): tecnologias aprovadas.
- [Arquitetura](./docs/Constituicao/arquitetura.md): camadas e responsabilidades.
- [Convenções](./docs/Constituicao/conventions.md): padrões de implementação.
- [Índice de PRDs](./docs/prds/PRD-00-indice.md): telas, fluxos e vínculos de domínio.
- [Specs OpenSpec](./openspec/specs/): contratos comportamentais.

## Fluxo OpenSpec

Mudanças de produto e arquitetura são planejadas como changes:

```text
PRDs e constituição
        ↓
openspec new change
        ↓
proposal, specs, design e tasks
        ↓
/opsx:apply <change>
        ↓
openspec validate
        ↓
/opsx:archive <change>
```

As changes arquivadas ficam em `openspec/changes/archive/`.

## Fora do escopo atual

O sistema ainda não possui recuperação de senha, OAuth, MFA, níveis de permissão, compras, pedidos, relatórios ou configuração de deploy/CI/CD.
