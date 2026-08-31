## Context

O modelo `User` já existe com nome, e-mail único, hash de senha, status de atividade e timestamps. A autenticação já recusa usuários inativos e invalida sessões quando detecta que o usuário deixou de estar ativo. Esta change adiciona as operações administrativas e a tela previstas no PRD-04.

## Goals / Non-Goals

**Goals:**

- Reutilizar o modelo e o hash de senha existentes.
- Criar e listar administradores sem expor credenciais.
- Alterar status de atividade de forma explícita e auditável pelo timestamp.
- Preservar relações de autoria com movimentações.
- Manter o acesso uniforme, sem permissões ou filtros.

**Non-Goals:**

- Alterar senha própria, recuperação de senha ou MFA.
- Excluir usuários ou editar seu histórico.
- Criar perfis, papéis ou permissões.
- Alterar o seed do primeiro administrador.

## Decisions

### Reutilizar `User` e `bcryptjs`

O cadastro usará os campos e o mecanismo de hash já adotados pela autenticação. Não será criado um modelo paralelo de administrador, pois todos os usuários existentes já são administradores.

Alternativa rejeitada: duplicar credenciais em uma entidade `Administrator`. Isso criaria duas fontes de identidade e poderia quebrar a autoria das movimentações.

### Service como única entrada de mutação

O `users service` concentrará normalização de e-mail, validação de nome/senha, unicidade, criação e alteração de status. Route Handlers apenas validarão a sessão, interpretarão o payload e traduzirão erros.

Alternativa rejeitada: realizar `Prisma Client` diretamente na tela ou no handler. Isso violaria a arquitetura e dificultaria manter o hash e as regras de status consistentes.

### Status ativo com revogação efetiva

Inativar um usuário altera `isActive` e atualiza `updatedAt`. A validação de sessão existente consulta o status a cada uso; portanto, sessões do usuário inativado deixam de ser aceitas mesmo que o cookie ainda exista.

Alternativa rejeitada: apenas impedir novos logins. Uma sessão já aberta continuaria autorizada após a inativação.

### Ausência de exclusão

Não haverá método DELETE nem ação de exclusão na interface. A relação de usuário com movimentações permanecerá restritiva para que a autoria não seja apagada.

Alternativa rejeitada: exclusão lógica adicional. O campo `isActive` já representa o ciclo de vida necessário e evita estados redundantes.

### Interface sem filtros ou permissões

`/usuarios` será uma lista direta, sem filtros e sem seletor de perfil. O cadastro apresentará apenas dados comuns e senha inicial; o status será alterado por ação contextual na linha.

Alternativa rejeitada: adicionar busca, filtros ou matriz de permissões não descritos no PRD.

### Look-and-feel IDE.IA

A tela usará o modo claro institucional do aplicativo: Urbanist, layout quadrado, separação por whitespace/hairlines, estados de atividade textuais e controles com foco visível. O status não dependerá apenas de cor.

Alternativa rejeitada: dashboard com cartões arredondados, sombras ou cores fora da paleta IDE.IA.

## Risks / Trade-offs

- [Inativação acidental pode interromper o acesso] → Exigir confirmação explícita e mostrar nome/e-mail do usuário na confirmação.
- [O último usuário ativo pode ser inativado] → Exibir o estado atual e exigir confirmação; uma regra de impedir zero administradores ativos deverá ser decidida em change futura se necessária.
- [Senha inicial pode ser exposta no formulário ou logs] → Usar campo de senha, nunca retornar senha e aplicar as regras de logging existentes.
- [E-mails com variação de maiúsculas podem duplicar identidade] → Normalizar e-mail antes da consulta e persistência, mantendo a restrição única do banco.
- [Sessão antiga pode permanecer no navegador após inativação] → `getSessionUser` deve verificar `isActive` e invalidar a sessão persistida ao detectar inatividade.

## Migration Plan

1. Conferir se o modelo `User` atual atende ao PRD; adicionar migration somente se necessário.
2. Implementar `users service` e endpoints protegidos.
3. Implementar lista e cadastro de usuários.
4. Implementar confirmação e alteração de status.
5. Validar que a autenticação recusa usuários inativos e que a autoria das movimentações permanece intacta.

Rollback: remover somente código de interface e endpoints em ambiente sem dependências novas. Não apagar usuários existentes nem alterar registros de movimentação.

## Open Questions

Nenhuma questão bloqueante. A política detalhada de complexidade da senha continua sob responsabilidade da autenticação existente.
