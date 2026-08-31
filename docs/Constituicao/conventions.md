# Convenções do projeto

Este documento reúne regras de implementação e colaboração que devem ser aplicadas de forma consistente em todo o repositório.

## Idioma e nomenclatura

- O código-fonte, nomes de arquivos, funções, variáveis, classes e banco de dados usam **inglês**.
- Textos visíveis ao usuário, mensagens de erro e documentação de produto usam **português**.
- Nomes de domínio no banco de dados seguem o padrão do Prisma em inglês, como `User`, `Material`, `Movement` e `Reversal`.

## Organização do código

- Cada camada fica em sua própria área do projeto:
  - `app/` para rotas, páginas e Route Handlers.
  - `components/` para componentes React reutilizáveis.
  - `services/` para regras de negócio.
  - `lib/` para utilitários, autenticação e acesso ao banco.
  - `prisma/` para schema e migrations.
- Services são organizados por contexto de negócio, não por tipo genérico. Exemplo: `materials.service.ts`, `movements.service.ts`, `users.service.ts`.
- Não criar arquivos utilitários monolíticos. Prefira funções pequenas e coesas, agrupadas por responsabilidade.

## Validação

- Todo dado que entra pela borda da aplicação deve ser validado antes de chegar aos services.
- Route Handlers validam formato, tipos e campos obrigatórios.
- Services validam regras de domínio, como saldo suficiente, unicidade semântica e bloqueio de unidade de medida.
- O schema do banco deve reforçar restrições estruturais, como unicidade e integridade referencial.

## Erros

- Services lançam erros específicos de domínio.
- Route Handlers convertem esses erros em respostas HTTP com status adequados.
- Não exponha detalhes internos de banco, stack traces ou variáveis de ambiente em mensagens de erro para o cliente.

## Autenticação e autorização

- O login exige e-mail e senha.
- Apenas usuários ativos podem acessar o sistema.
- A senha nunca é armazenada de forma legível; deve ser armazenada como hash.
- Usuários podem alterar a própria senha.
- Não há níveis de permissão. Todo usuário ativo acessa todas as funcionalidades.

## Seed do primeiro administrador

- O primeiro administrador é criado por seed.
- O seed deve ser idempotente: se o administrador já existir, não deve criar duplicatas nem falhar.
- As credenciais iniciais devem ser fornecidas por variáveis de ambiente, nunca hardcoded.
- O seed deve validar a presença das variáveis obrigatórias e falhar com mensagem clara caso estejam ausentes.

## Quantidades e estoque

- Quantidades e estoque mínimo aceitam apenas valores inteiros.
- Quantidades de movimentações devem ser sempre maiores que zero.
- Estoque mínimo é opcional e, quando informado, nunca pode ser negativo.
- Não use tipos de ponto flutuante para representar quantidades ou valores de estoque.

## Datas e horários

- Instantes técnicos, como datas de criação, alteração e registro de movimentação, são persistidos em UTC.
- A apresentação desses instantes ao usuário segue o fuso UTC-3.
- Datas de fabricação e validade de materiais perecíveis são tratadas como datas de calendário, sem horário.
- A validação de vencimento compara a data de validade com a data atual no fuso UTC-3.

## Banco de dados e migrations

- O schema é a única fonte de verdade da estrutura do banco.
- Migrations são geradas pelo Prisma Migrate e versionadas no repositório.
- Nunca edite uma migration já aplicada em ambiente compartilhado.
- Não execute alterações de schema manualmente no banco fora do processo de migrations.
- Testes de integração devem usar um banco isolado ou transações revertidas para não poluir dados.

## Variáveis de ambiente

- Variáveis sensíveis, como senhas e chaves, nunca são versionadas.
- Use um arquivo `.env.example` para documentar as variáveis esperadas.
- A aplicação deve validar a presença das variáveis obrigatórias na inicialização.

## Testes

- Não são necessários

## Logging e observabilidade

- Logs devem ser estruturados quando possível.
- Não logar senhas, tokens, hashes nem dados pessoais sensíveis.
- A aplicação deve expor um endpoint de health check que verifica a conectividade com o banco de dados.

## Commits e mudanças

- Mensagens de commit descrevem o motivo da mudança, não apenas o arquivo alterado.
- Mudanças que afetem stack, arquitetura ou convenções devem atualizar este documento.
