## 1. Constituição técnica

- [x] 1.1 Preencher `docs/Constituicao/tech-stack.md` com as tecnologias aprovadas, responsabilidades e limites de decisão.
- [x] 1.2 Conferir no documento de stack que versões e bibliotecas não aprovadas não foram transformadas em obrigatórias.

## 2. Constituição arquitetural

- [x] 2.1 Preencher `docs/Constituicao/arquitetura.md` com a arquitetura de monólito modular em Next.js e a estrutura de dependências entre telas, handlers, services e persistência.
- [x] 2.2 Registrar no documento arquitetural as invariantes de saldo, imutabilidade de movimentações, estorno e integridade transacional.

## 3. Convenções do projeto

- [x] 3.1 Preencher `docs/Constituicao/conventions.md` com convenções de código, validação, erros, testes, migrations e variáveis de ambiente.
- [x] 3.2 Registrar as convenções de autenticação, seed idempotente, senha com hash, inteiros para quantidades e uso de UTC-3 na apresentação.

## 4. Validação

- [x] 4.1 Revisar os três documentos contra `docs/Constituicao/minimundo.md` e confirmar que não há conflito funcional.
- [x] 4.2 Executar `openspec validate --change "estabelecer-base-tecnica"` e corrigir eventuais inconsistências nos artefatos.
