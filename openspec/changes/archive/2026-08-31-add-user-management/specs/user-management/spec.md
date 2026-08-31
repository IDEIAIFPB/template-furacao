## Purpose

Permitir que administradores mantenham os usuários do sistema, controlando seu ciclo de atividade sem apagar a autoria dos registros históricos.

## ADDED Requirements

### Requirement: Administrador pode consultar usuários

O sistema SHALL apresentar os usuários administradores com nome completo, e-mail, status de atividade, data de criação e data da última alteração. A lista SHALL ser exibida sem filtros adicionais.

#### Scenario: Lista de usuários

- **WHEN** um administrador autenticado acessa `/usuarios`
- **THEN** o sistema apresenta os usuários com seus dados cadastrais e status atual

#### Scenario: Lista vazia

- **WHEN** não há usuários cadastrados
- **THEN** o sistema apresenta um estado vazio informativo sem oferecer exclusão do usuário inicial por essa ausência

### Requirement: Administrador pode cadastrar outro administrador

O sistema SHALL permitir cadastrar um administrador com nome completo, e-mail único e senha inicial protegida.

#### Scenario: Cadastro válido

- **WHEN** um administrador envia nome, e-mail e senha válidos para um e-mail ainda não utilizado
- **THEN** o sistema cria o novo administrador como ativo e não expõe sua senha

#### Scenario: E-mail duplicado

- **WHEN** um administrador tenta cadastrar um e-mail já utilizado
- **THEN** o sistema recusa a operação sem criar duplicata ou alterar o usuário existente

#### Scenario: Dados obrigatórios ausentes

- **WHEN** o cadastro é enviado sem nome, e-mail ou senha
- **THEN** o sistema recusa a operação e informa os campos que precisam ser preenchidos

### Requirement: Administrador pode inativar usuário

O sistema SHALL permitir inativar um usuário ativo mediante confirmação explícita. Usuários inativos não SHALL iniciar novas sessões.

#### Scenario: Inativação confirmada

- **WHEN** o administrador confirma a inativação de um usuário ativo
- **THEN** o sistema altera o status para inativo e o usuário deixa de poder entrar no sistema

#### Scenario: Inativação cancelada

- **WHEN** o administrador cancela a confirmação de inativação
- **THEN** o sistema mantém o usuário ativo sem alterações

### Requirement: Administrador pode reativar usuário

O sistema SHALL permitir reativar um usuário inativo mediante confirmação explícita.

#### Scenario: Reativação confirmada

- **WHEN** o administrador confirma a reativação de um usuário inativo
- **THEN** o sistema altera o status para ativo e o usuário pode iniciar sessão com credenciais válidas

#### Scenario: Reativação cancelada

- **WHEN** o administrador cancela a confirmação de reativação
- **THEN** o sistema mantém o usuário inativo sem alterações

### Requirement: Usuários não podem ser excluídos

O sistema SHALL não oferecer exclusão de usuários e SHALL preservar usuários inativos que possuam autoria em movimentações.

#### Scenario: Usuário com histórico

- **WHEN** um administrador acessa um usuário que possui movimentações atribuídas
- **THEN** o sistema não apresenta ação de exclusão e mantém a autoria no histórico

#### Scenario: Tentativa de exclusão por requisição

- **WHEN** uma requisição tenta excluir um usuário
- **THEN** o sistema recusa a operação e preserva o cadastro

### Requirement: Usuários administradores possuem acesso uniforme

O sistema SHALL tratar usuários ativos como administradores com o mesmo nível de acesso e SHALL não permitir configuração de perfis ou permissões nesta tela.

#### Scenario: Ausência de permissões

- **WHEN** um administrador cria ou edita um usuário
- **THEN** o sistema não solicita nem permite definir nível de permissão
