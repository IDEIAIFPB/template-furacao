## 1. Service e validação

- [x] 1.1 Adicionar ao `auth service` a operação de alteração da senha do usuário autenticado.
- [x] 1.2 Validar senha atual, nova senha e confirmação antes da persistência.
- [x] 1.3 Reutilizar `bcryptjs` para comparar a senha atual e gerar o novo hash.
- [x] 1.4 Garantir que somente `passwordHash` seja alterado e que nenhum segredo seja retornado.

## 2. Endpoint protegido

- [x] 2.1 Implementar `POST /api/auth/password` exigindo sessão válida.
- [x] 2.2 Converter erros de validação e senha atual incorreta em respostas HTTP sem dados sensíveis.
- [x] 2.3 Manter a sessão corrente ativa após uma alteração bem-sucedida.

## 3. Tela

- [x] 3.1 Implementar `/conta/senha` com campos de senha atual, nova senha e confirmação.
- [x] 3.2 Implementar envio, estado de carregamento, sucesso e erros de validação/indisponibilidade.
- [x] 3.3 Adicionar acesso à tela no shell autenticado.
- [x] 3.4 Aplicar `frontend-design-ideia`: Urbanist, modo claro, controles quadrados, foco visível, responsividade e sem sombras/gradientes.

## 4. Validação

- [x] 4.1 Validar alteração válida e login posterior com a nova senha.
- [x] 4.2 Validar senha atual incorreta sem alteração da credencial.
- [x] 4.3 Validar confirmação divergente e campos ausentes.
- [x] 4.4 Validar acesso sem sessão e ausência de senha/hash nas respostas.
- [x] 4.5 Validar preservação da sessão, dados do usuário e autoria das movimentações.
- [x] 4.6 Executar `pnpm lint` e `pnpm build`.
- [x] 4.7 Executar `openspec validate "add-password-change" --type change`.
