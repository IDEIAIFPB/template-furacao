# PRD-05 — Minha senha

## Objetivo

Permitir que o administrador autenticado altere a própria senha sem expor ou armazenar a senha em texto legível.

## Usuário e contexto

Administrador autenticado, independentemente de possuir qualquer outra função de administração.

## Rotas e telas

| Rota | Tela / ação |
| --- | --- |
| `/conta/senha` | Formulário de alteração da própria senha |
| `/api/auth/password` | Endpoint de alteração de senha |

## Comportamento esperado

- Solicitar senha atual, nova senha e confirmação da nova senha.
- Validar o preenchimento dos campos.
- Confirmar a senha atual antes de alterar.
- Exigir correspondência entre nova senha e confirmação.
- Substituir o hash armazenado somente após todas as validações passarem.
- Não exibir nem registrar senhas em logs ou mensagens.
- Informar sucesso sem revelar dados sensíveis.
- Exibir erros de senha atual inválida, confirmação divergente e indisponibilidade.

## Vínculo com o domínio

- **Service:** `auth service` para autenticar a senha atual e atualizar a credencial.
- **Dados:** usuário autenticado.
- **Regra:** senha nunca é armazenada de forma legível; atualização não altera autoria de movimentações.

## Navegação e integrações

- A tela exige sessão ativa.
- Após sucesso, o usuário permanece autenticado e pode retornar para `/materiais`.
- O cadastro e a administração de usuários pertencem ao PRD-04.

## Critérios de aceite

- **Dado que** a senha atual está correta e as novas senhas coincidem, **quando** o formulário é enviado, **então** a senha é atualizada e a nova credencial pode ser usada no próximo login.
- **Dado que** a senha atual está incorreta, **quando** o formulário é enviado, **então** a senha não é alterada.
- **Dado que** a confirmação diverge da nova senha, **quando** o formulário é enviado, **então** a operação é recusada antes da persistência.
- **Dado que** a operação foi concluída, **quando** o usuário verifica a resposta, **então** nenhuma senha ou hash é exibido.

## Observações e decisões

- Política detalhada de complexidade da senha deve ser definida junto à implementação da autenticação.
