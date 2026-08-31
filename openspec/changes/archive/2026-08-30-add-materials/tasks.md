## 1. Modelo e persistência

- [x] 1.1 Adicionar os enums de categoria e unidade de medida ao schema Prisma.
- [x] 1.2 Adicionar o modelo `Material` com código único, nome único, dados cadastrais, estoque mínimo e datas de perecíveis.
- [x] 1.3 Criar e aplicar a migration do modelo de materiais sem criar operações de movimentação.
- [x] 1.4 Confirmar que o modelo não possui campo editável de saldo e que datas de fabricação/validade usam tipo de calendário.

## 2. Service de materiais

- [x] 2.1 Criar o `materials service` para consulta paginada, busca, filtros, ordenação e ficha.
- [x] 2.2 Implementar validações compartilhadas de criação e alteração, incluindo nome único, categoria, unidade, inteiros e campos de perecíveis.
- [x] 2.3 Implementar geração de código único no service e tratar conflito de unicidade no banco.
- [x] 2.4 Implementar cálculo/integração do saldo derivado, retornando zero enquanto não houver movimentações.
- [x] 2.5 Implementar a integração de histórico como ponto de extensão; nesta change, sem tabela de movimentações, todo material inicia sem histórico.
- [x] 2.6 Implementar erros de domínio para material inexistente, nome duplicado, unidade bloqueada e exclusão impedida.

## 3. API protegida

- [x] 3.1 Implementar `GET /api/materials` com paginação de 10 itens, busca, filtros e ordenação permitida.
- [x] 3.2 Implementar `POST /api/materials` delegando validação e criação ao service.
- [x] 3.3 Implementar `GET /api/materials/[id]` com dados cadastrais, saldo e histórico resumido.
- [x] 3.4 Implementar `PATCH /api/materials/[id]` sem aceitar alteração de código ou saldo.
- [x] 3.5 Implementar `DELETE /api/materials/[id]` com confirmação no fluxo da tela e verificação de ausência de movimentações.
- [x] 3.6 Converter erros de domínio em respostas HTTP consistentes e garantir autenticação nos handlers.

## 4. Telas do contexto

- [x] 4.1 Substituir o placeholder de `/materiais` pela lista paginada com busca, filtros, ordenação, estados vazio/carregamento/erro e alerta de estoque mínimo.
- [x] 4.2 Implementar `/materiais/novo` usando formulário com validação e campos condicionais de perecíveis.
- [x] 4.3 Implementar `/materiais/[id]` com ficha, saldo, situação de validade, alerta de estoque mínimo e histórico resumido.
- [x] 4.4 Implementar `/materiais/[id]/editar` reutilizando o formulário de cadastro e bloqueando unidade quando aplicável.
- [x] 4.5 Implementar confirmação de exclusão com o nome do material e tratamento da recusa por histórico.
- [x] 4.6 Aplicar a skill `frontend-design-ideia`: tokens, fontes Urbanist, modo claro, controles quadrados, foco visível, responsividade e sem sombras/gradientes.

## 5. Integração e validação

- [x] 5.1 Validar cadastro, alteração, consulta e exclusão de materiais com nome duplicado, campos inválidos e material inexistente.
- [x] 5.2 Validar paginação, busca parcial case-insensitive, filtros combinados, validade de perecíveis e desempate por nome.
- [x] 5.3 Validar que saldo não pode ser alterado pela API ou pelas telas e que o cadastro inicial apresenta saldo zero.
- [x] 5.4 Validar que nenhuma operação de movimentação foi implementada nesta change.
- [x] 5.5 Executar `pnpm lint` e `pnpm build`.
- [x] 5.6 Executar `openspec validate "add-materials" --type change`.
