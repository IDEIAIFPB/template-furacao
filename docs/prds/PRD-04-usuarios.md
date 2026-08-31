# PRD-04 — Usuários

## Objetivo

Administrar os usuários administradores necessários ao uso do sistema, preservando a autoria do histórico.

## Usuário e contexto

Administrador autenticado. Todos os usuários possuem o mesmo nível de acesso; não há filtros nem permissões diferenciadas.

## Rotas e telas

| Rota | Tela / ação |
| --- | --- |
| `/usuarios` | Lista e administração de usuários |
| `/usuarios/novo` | Cadastro de administrador |
| `/api/users` | Consulta e criação de usuários |
| `/api/users/[id]/status` | Inativação ou reativação |

## Comportamento esperado

- Listar nome completo, e-mail, indicador de atividade, data de criação e última alteração.
- Permitir cadastrar outro administrador com nome completo, e-mail único e senha inicial.
- Impedir e-mails duplicados.
- Permitir inativar usuário ativo e reativar usuário inativo.
- Impedir acesso de usuário inativo ao login.
- Não oferecer exclusão de usuários.
- Preservar usuário inativo como autor de movimentações antigas.
- Não oferecer filtros ou níveis de permissão.
- Exibir confirmação antes de alterar o status de atividade.
- Exibir estados de carregamento, lista vazia, conflito de e-mail e erro de serviço.

## Vínculo com o domínio

- **Service:** `users service` para criação, consulta e alteração do status.
- **Dados:** usuário e referências de autoria em movimentações.
- **Regra:** e-mail único; senha com hash; usuários nunca são excluídos; somente ativos acessam.
- **Bootstrap:** o primeiro administrador é criado por seed idempotente, fora desta tela.

## Navegação e integrações

- A tela é acessível a qualquer administrador ativo.
- O cadastro de usuário não substitui o seed do primeiro administrador.
- A alteração da própria senha pertence ao PRD-05.

## Critérios de aceite

- **Dado que** o e-mail ainda não está cadastrado, **quando** um administrador envia os dados válidos, **então** um novo usuário é criado com senha protegida.
- **Dado que** o e-mail já está cadastrado, **quando** o cadastro é enviado, **então** a operação é recusada sem criar duplicata.
- **Dado que** um usuário ativo é inativado, **quando** tenta fazer login, **então** o acesso é recusado.
- **Dado que** um usuário inativo é reativado, **quando** tenta fazer login com credenciais válidas, **então** o acesso é permitido.
- **Dado que** um usuário possui movimentações atribuídas, **quando** sua administração é aberta, **então** não existe ação de exclusão e sua autoria permanece preservada.

## Observações e decisões

- Não existem perfis ou permissões na primeira versão.
- A tela não terá filtros adicionais.
