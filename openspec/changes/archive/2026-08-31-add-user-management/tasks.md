## 1. Service e contratos

- [x] 1.1 Criar o `users service` para listagem, criação e alteração de status.
- [x] 1.2 Implementar validação e normalização de nome, e-mail e senha inicial.
- [x] 1.3 Reutilizar o hash de senha existente sem retornar credenciais nas respostas.
- [x] 1.4 Implementar erros de domínio para dados inválidos, e-mail duplicado e usuário inexistente.

## 2. API protegida

- [x] 2.1 Implementar `GET /api/users` sem filtros adicionais.
- [x] 2.2 Implementar `POST /api/users` para criação de administradores ativos.
- [x] 2.3 Implementar `PATCH /api/users/[id]/status` para inativação e reativação.
- [x] 2.4 Exigir sessão válida em todos os endpoints e converter erros de domínio em respostas HTTP.
- [x] 2.5 Não implementar endpoint DELETE e rejeitar tentativas de exclusão.

## 3. Integração com autenticação e histórico

- [x] 3.1 Garantir que usuário inativado não consiga iniciar novas sessões.
- [x] 3.2 Garantir que sessões existentes de usuário inativado sejam invalidadas na próxima verificação.
- [x] 3.3 Confirmar que relações com movimentações preservam a autoria e impedem exclusão física.
- [x] 3.4 Confirmar que o seed do primeiro administrador permanece idempotente e inalterado.

## 4. Telas

- [x] 4.1 Implementar `/usuarios` com lista de nome, e-mail, status e datas, sem filtros.
- [x] 4.2 Implementar `/usuarios/novo` com cadastro de nome, e-mail e senha inicial.
- [x] 4.3 Implementar ação de inativar/reativar com confirmação explícita e atualização do status.
- [x] 4.4 Ocultar exclusão, perfis e permissões da interface.
- [x] 4.5 Aplicar `frontend-design-ideia`: modo claro, Urbanist, controles quadrados, contraste, foco visível e responsividade.
- [x] 4.6 Exibir estados de carregamento, lista vazia, conflito de e-mail e erro de serviço.

## 5. Validação

- [x] 5.1 Validar criação de usuário válido e senha armazenada somente como hash.
- [x] 5.2 Validar rejeição de e-mail duplicado e campos obrigatórios ausentes.
- [x] 5.3 Validar inativação, bloqueio de login e reativação.
- [x] 5.4 Validar ausência de exclusão e preservação de autoria em movimentações.
- [x] 5.5 Executar `pnpm lint` e `pnpm build`.
- [x] 5.6 Executar `openspec validate "add-user-management" --type change`.
