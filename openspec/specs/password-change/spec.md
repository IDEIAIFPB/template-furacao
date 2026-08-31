# password-change Specification

## Purpose

Permitir que cada administrador autenticado atualize sua própria senha com confirmação da credencial atual, sem expor segredos nem interromper sua sessão.

## Requirements

### Requirement: Administrador autenticado pode alterar a própria senha

O sistema SHALL permitir que o administrador autenticado informe a senha atual, uma nova senha e a confirmação da nova senha para atualizar sua credencial.

#### Scenario: Alteração válida

- **WHEN** o administrador informa a senha atual correta e duas novas senhas iguais e válidas
- **THEN** o sistema atualiza a credencial e mantém a sessão atual ativa

#### Scenario: Acesso sem sessão

- **WHEN** uma pessoa sem sessão tenta acessar a tela ou endpoint de alteração de senha
- **THEN** o sistema impede a operação e exige autenticação

### Requirement: Dados da alteração são validados antes da persistência

O sistema SHALL exigir o preenchimento da senha atual, nova senha e confirmação, SHALL validar a senha atual e SHALL exigir que as novas senhas coincidam antes de alterar qualquer dado.

#### Scenario: Campo obrigatório ausente

- **WHEN** o formulário é enviado sem um dos três campos
- **THEN** o sistema recusa a operação e não altera a senha

#### Scenario: Senha atual incorreta

- **WHEN** o administrador informa uma senha atual que não corresponde à sua credencial
- **THEN** o sistema recusa a operação e mantém a senha anterior

#### Scenario: Confirmação divergente

- **WHEN** a nova senha e sua confirmação são diferentes
- **THEN** o sistema recusa a operação antes da persistência

### Requirement: Nova senha é protegida

O sistema SHALL armazenar a nova senha somente como hash e SHALL impedir que senha ou hash apareçam na resposta, na interface ou em logs.

#### Scenario: Credencial atualizada

- **WHEN** uma alteração válida é concluída
- **THEN** a senha persistida não é recuperável como texto legível

#### Scenario: Resposta sem segredo

- **WHEN** o endpoint responde a uma alteração válida ou inválida
- **THEN** a resposta não contém senha nem hash

### Requirement: Alteração preserva dados de domínio

O sistema SHALL alterar somente a credencial do administrador e SHALL preservar seu nome, e-mail, status e autoria de movimentações.

#### Scenario: Autoria preservada

- **WHEN** um administrador altera sua senha depois de registrar movimentações
- **THEN** os registros continuam atribuídos ao mesmo usuário

#### Scenario: Sessão preservada

- **WHEN** a alteração da senha é concluída
- **THEN** o administrador permanece autenticado na sessão corrente
