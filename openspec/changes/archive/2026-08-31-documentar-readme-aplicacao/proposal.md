## Why

O `README.md` ainda descreve o repositório como um template SDD e não orienta quem precisa executar ou entender a aplicação real de controle de almoxarifado. A documentação deve refletir o app web existente, seus módulos, stack, arquitetura e procedimentos locais para reduzir o tempo de onboarding e evitar execução incorreta.

## What Changes

- Substituir a apresentação de template pela descrição do sistema de controle de almoxarifado.
- Documentar o que o app web faz e quais fluxos estão disponíveis.
- Documentar autenticação, usuários, materiais, movimentações, estornos e alteração de senha.
- Documentar a stack tecnológica aprovada e a organização do monólito.
- Documentar pré-requisitos de ambiente e versões mínimas.
- Documentar configuração de variáveis de ambiente sem expor segredos.
- Documentar execução do PostgreSQL via Docker Compose.
- Documentar instalação de dependências, migrations, seed, desenvolvimento e build.
- Documentar as principais rotas web e endpoints disponíveis.
- Documentar convenções de contribuição e o fluxo OpenSpec.
- Manter o README alinhado aos PRDs e à constituição, sem duplicar regras detalhadas de domínio.

## Capabilities

### New Capabilities

Nenhuma. Esta change atualiza documentação de projeto e não altera comportamento funcional.

### Modified Capabilities

Nenhuma.

## Impact

- `README.md` será reescrito para representar a aplicação atual.
- Nenhum código, schema Prisma, migration, endpoint ou dependência será alterado.
- A documentação fará referências a `docs/Constituicao/`, `docs/prds/` e `openspec/` como fontes detalhadas.

## Não-objetivos

- Não implementar novas funcionalidades.
- Não alterar os documentos da constituição ou os PRDs.
- Não versionar arquivos `.env` ou credenciais reais.
- Não transformar o README em especificação completa do domínio.
