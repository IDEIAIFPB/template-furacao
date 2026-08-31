# PRD-01 — Acesso

## Objetivo

Permitir que um administrador ativo entre no sistema e encerre sua sessão com segurança.

## Usuário e contexto

Qualquer administrador cadastrado acessa esta tela sem autenticação. O primeiro administrador é criado pelo seed da aplicação.

## Rotas e telas

| Rota | Tela / ação |
| --- | --- |
| `/login` | Formulário de login |
| `/api/auth/login` | Endpoint de criação de sessão |
| `/api/auth/logout` | Endpoint de encerramento de sessão |

## Comportamento esperado

- Solicitar e-mail e senha.
- Permitir o envio somente com os campos preenchidos.
- Criar uma sessão após credenciais válidas e usuário ativo.
- Redirecionar o usuário autenticado para `/materiais`.
- Rejeitar credenciais inválidas sem informar se o e-mail existe.
- Rejeitar acesso de usuário inativo.
- Manter a senha apenas como hash no domínio e na persistência.
- Encerrar a sessão no logout e redirecionar para `/login`.
- Exibir estados de carregamento, erro de autenticação e indisponibilidade do serviço.

## Navegação e integrações

- Usuário não autenticado é direcionado para `/login` ao acessar rotas protegidas.
- Login depende do `auth service`, da sessão e da entidade de usuário.
- Logout pode ser acionado a partir de qualquer tela autenticada.

## Critérios de aceite

- **Dado que** um administrador ativo informa e-mail e senha corretos, **quando** envia o formulário, **então** uma sessão é criada e ele é direcionado para a consulta de materiais.
- **Dado que** a senha informada está incorreta, **quando** o formulário é enviado, **então** o acesso é recusado com mensagem genérica.
- **Dado que** o usuário está inativo, **quando** tenta entrar com credenciais corretas, **então** o acesso é recusado.
- **Dado que** existe uma sessão ativa, **quando** o usuário solicita logout, **então** a sessão termina e a tela de login é exibida.

## Observações e decisões

- Não há níveis de permissão: todo usuário ativo possui acesso às funcionalidades.
- A biblioteca específica de sessão e hash será definida na implementação, respeitando a constituição.
