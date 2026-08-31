## Context

O sistema já possui autenticação por credenciais, hash com `bcryptjs`, sessões persistidas no PostgreSQL e um layout autenticado. O PRD-05 adiciona uma operação de atualização da credencial do próprio usuário, sem necessidade de alterar o modelo `User`.

## Goals / Non-Goals

**Goals:**

- Reutilizar a sessão e o utilitário de hash existentes.
- Validar a senha atual antes de qualquer atualização.
- Atualizar apenas `passwordHash`.
- Manter a sessão e a autoria das movimentações.
- Oferecer uma tela clara, acessível e alinhada ao IDE.IA.

**Non-Goals:**

- Recuperação de senha, redefinição por administrador ou alteração de e-mail.
- Encerramento de sessões existentes.
- Mudanças no seed, modelo de usuário ou política de permissões.

## Decisions

### Service de autenticação existente

Adicionar uma operação ao `auth service` para obter o usuário autenticado, verificar a senha atual e gerar o novo hash. O Route Handler não acessará o Prisma diretamente.

Alternativa rejeitada: criar um service separado de credenciais. Isso duplicaria as regras de hash e autenticação existentes.

### Atualização atômica somente do hash

Depois de validar todos os campos, o service atualizará somente `passwordHash` do usuário autenticado. A sessão, o nome, o e-mail, o status e as movimentações não serão alterados.

Alternativa rejeitada: recriar o usuário ou a sessão durante a troca. Isso poderia quebrar referências de autoria e contradiz a permanência da sessão prevista no PRD.

### Sessão atual permanece ativa

O endpoint exigirá sessão válida e manterá o cookie corrente após sucesso. A nova senha será necessária apenas em próximos logins.

Alternativa rejeitada: invalidar todas as sessões automaticamente. Embora seja uma política possível, não foi solicitada pelo PRD e alteraria a experiência definida.

### Mensagens sem exposição de segredo

A interface exibirá apenas mensagens orientativas, e o endpoint retornará sucesso sem credenciais. Erros de senha atual serão genéricos o suficiente para não expor dados sensíveis.

Alternativa rejeitada: retornar detalhes da validação da senha armazenada ou do hash. Isso seria um risco de segurança sem benefício para o usuário.

### Look-and-feel IDE.IA

A tela seguirá o modo claro institucional: Urbanist, campos e botões quadrados, mint como acento, verde acessível para ações, foco visível, sem sombras e sem gradientes. O formulário será o foco único da tela.

Alternativa rejeitada: adicionar painel de perfil ou configurações não previsto no PRD-05.

## Risks / Trade-offs

- [O usuário pode esquecer a senha atual] → Informar erro claro sem revelar detalhes internos e manter a senha anterior intacta.
- [Nova senha pode ser fraca] → Reutilizar a política mínima existente da autenticação e validar antes de persistir.
- [Senha pode vazar em logs ou respostas] → Nunca incluir os campos em logs, DTOs ou mensagens de erro.
- [Alteração parcial pode deixar credencial inconsistente] → Executar uma única atualização somente após todas as validações concluídas.

## Migration Plan

1. Adicionar operação de alteração de senha ao `auth service`.
2. Criar o Route Handler protegido `/api/auth/password`.
3. Criar a tela `/conta/senha` e adicionar sua navegação ao shell autenticado.
4. Validar sucesso, falhas e preservação de sessão.

Não há migration de banco. Rollback consiste em remover o endpoint, a tela e a operação adicional do service, sem alterar hashes existentes.

## Open Questions

Nenhuma questão bloqueante. A política detalhada de complexidade permanece a já adotada pela autenticação.
