# authentication Specification

## Purpose
Permitir que administradores ativos acessem o almoxarifado com segurança e que o sistema preserve uma sessão autenticada para proteger as operações futuras.

## Requirements

### Requirement: Administrador ativo pode iniciar sessão

O sistema SHALL permitir que um administrador informe e-mail e senha para iniciar uma sessão quando as credenciais forem válidas e o usuário estiver ativo.

#### Scenario: Login válido

- **WHEN** um administrador ativo envia e-mail e senha correspondentes às credenciais cadastradas
- **THEN** o sistema cria uma sessão autenticada e permite o acesso às áreas protegidas

#### Scenario: Campos obrigatórios ausentes

- **WHEN** o formulário de login é enviado sem e-mail ou sem senha
- **THEN** o sistema rejeita a tentativa e informa que os campos obrigatórios precisam ser preenchidos

### Requirement: Falhas de autenticação não revelam a existência do usuário

O sistema SHALL rejeitar credenciais inválidas e tentativas de usuários inativos com uma mensagem genérica, sem revelar se o e-mail está cadastrado ou se o motivo foi a inatividade.

#### Scenario: Senha inválida

- **WHEN** um e-mail cadastrado recebe uma senha incorreta
- **THEN** o sistema rejeita o login com mensagem genérica de credenciais inválidas

#### Scenario: Usuário inativo

- **WHEN** um usuário inativo informa credenciais corretas
- **THEN** o sistema rejeita o login com a mesma mensagem genérica de credenciais inválidas

#### Scenario: Usuário inexistente

- **WHEN** um e-mail não cadastrado informa uma senha
- **THEN** o sistema rejeita o login sem indicar que o e-mail não existe

### Requirement: Sessão protege áreas autenticadas

O sistema SHALL exigir uma sessão válida para acessar as áreas e operações destinadas a administradores autenticados.

#### Scenario: Acesso sem sessão

- **WHEN** uma pessoa sem sessão tenta acessar uma área protegida
- **THEN** o sistema impede o acesso e direciona a pessoa para a tela de login

#### Scenario: Acesso com sessão válida

- **WHEN** um administrador possui uma sessão válida e acessa uma área protegida
- **THEN** o sistema permite o acesso normalmente

### Requirement: Administrador pode encerrar a sessão

O sistema SHALL permitir que o administrador encerre sua sessão e SHALL invalidar o acesso autenticado após o logout.

#### Scenario: Logout concluído

- **WHEN** um administrador autenticado solicita logout
- **THEN** o sistema encerra a sessão e direciona o administrador para a tela de login

#### Scenario: Reutilização após logout

- **WHEN** o administrador tenta acessar uma área protegida depois de encerrar a sessão
- **THEN** o sistema exige um novo login

### Requirement: Senhas são protegidas

O sistema SHALL armazenar senhas somente em formato não recuperável e SHALL impedir que senhas, hashes ou credenciais sejam expostos em respostas ou mensagens de aplicação.

#### Scenario: Criação de credencial

- **WHEN** uma credencial de administrador é persistida
- **THEN** o valor armazenado não é a senha em texto legível

#### Scenario: Resposta de autenticação

- **WHEN** uma tentativa de login é processada
- **THEN** a resposta não contém senha nem hash de senha

### Requirement: Primeiro administrador é criado pelo seed

O sistema SHALL oferecer um seed idempotente para criar o primeiro administrador a partir de credenciais fornecidas pelo ambiente de execução.

#### Scenario: Primeiro seed

- **WHEN** o seed é executado em um banco sem administrador
- **THEN** o sistema cria o primeiro administrador com as credenciais do ambiente e senha protegida

#### Scenario: Seed repetido

- **WHEN** o seed é executado novamente com o primeiro administrador já existente
- **THEN** o sistema não cria uma duplicata nem falha por esse motivo

#### Scenario: Credenciais de seed ausentes

- **WHEN** o seed é executado sem as variáveis obrigatórias de credencial
- **THEN** o sistema falha com uma mensagem clara e não cria um administrador incompleto

### Requirement: Usuários ativos possuem o mesmo acesso

O sistema SHALL tratar todo usuário ativo como administrador com acesso às funcionalidades disponíveis, sem níveis de permissão ou diferenciação de perfil.

#### Scenario: Usuários ativos acessam as mesmas áreas

- **WHEN** dois administradores ativos acessam uma área protegida
- **THEN** ambos recebem o mesmo nível de acesso
