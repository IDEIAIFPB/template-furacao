# Arquitetura

Este documento define a estrutura de alto nível do sistema e seus limites de responsabilidade.

## Estilo arquitetural

O sistema é um **monólito modular** baseado em Next.js. A aplicação web e os endpoints HTTP convivem no mesmo processo, mas as responsabilidades estão separadas em camadas bem definidas para facilitar testes, manutenção e evolução.

## Estrutura de camadas

```text
┌─────────────────────────────────────────┐
│  Telas, layouts e componentes React     │
│  (app/, components/)                    │
└───────────────────┬─────────────────────┘
                    │
┌───────────────────▼─────────────────────┐
│  Route Handlers                         │
│  (app/api/)                             │
│  Transporte HTTP, autenticação de       │
│  borda, serialização e status codes     │
└───────────────────┬─────────────────────┘
                    │
┌───────────────────▼─────────────────────┐
│  Services de negócio                    │
│  (services/)                            │
│  Regras do domínio, validações e        │
│  orquestração de transações             │
└───────────────────┬─────────────────────┘
                    │
┌───────────────────▼─────────────────────┐
│  Acesso a dados                         │
│  (lib/db/, prisma/)                     │
│  Schema, migrations e Prisma Client     │
└───────────────────┬─────────────────────┘
                    │
            PostgreSQL
```

## Responsabilidades

### Telas e componentes

- Renderizar a interface e capturar interações do usuário.
- Não executar regras de negócio diretamente.
- Consumir os Route Handlers para leitura e escrita.

### Route Handlers

- Receber requisições HTTP, validar autenticação de borda e extrair dados de entrada.
- Delegar a execução para os services de negócio.
- Converter erros de domínio em respostas HTTP adequadas.
- Não conter regras de negócio, lógica de saldo, validações de domínio nem acesso direto ao Prisma Client.

### Services

- Concentrar as regras de negócio do almoxarifado.
- Orquestrar transações que envolvam leitura e escrita de dados relacionados.
- Garantir invariantes como saldo não negativo, imutabilidade de movimentações e unicidade semântica.
- Não depender de React, Next.js runtime de requisição ou componentes de interface.

### Acesso a dados

- O Prisma Client é a única interface de acesso ao PostgreSQL.
- O schema deve refletir restrições estruturais do domínio, como unicidade de e-mail, nome de material e código.
- As migrations devem ser versionadas, reproduzíveis e nunca editadas após aplicadas em ambientes compartilhados.

## Invariantes de domínio

### Saldo

O saldo de um material nunca é armazenado como campo editável. Ele é derivado pelas movimentações:

```text
saldo = soma das entradas - soma das saídas
```

Qualquer alteração de quantidade deve ocorrer por meio de uma nova movimentação.

### Movimentações imutáveis

Movimentações não podem ser editadas nem excluídas. Erros são corrigidos por estorno.

### Estorno

- Um estorno é uma nova movimentação inversa, vinculada à movimentação original.
- Possui a mesma quantidade da movimentação original.
- Inclui uma justificativa obrigatória.
- Somente movimentações originais podem ser estornadas; estornos de estornos não são permitidos.
- Tanto a movimentação original quanto o estorno permanecem visíveis no histórico.

### Saídas de material

- Uma saída só pode ser registrada se houver saldo suficiente.
- A verificação de saldo e a gravação da movimentação devem ocorrer dentro de uma transação para evitar condições de corrida.
- A quantidade informada deve ser maior que zero e expressa na unidade de medida do material.

### Unidade de medida

A unidade de medida de um material pode ser definida no cadastro, mas fica bloqueada para alteração após a primeira movimentação.

### Exclusão de material

Um material só pode ser excluído se não possuir movimentações. Depois da primeira entrada ou saída, o cadastro é preservado para manter o histórico.

### Usuários

Usuários nunca são excluídos. Quem deixa de atuar é inativado e pode ser reativado posteriormente, preservando a autoria das movimentações antigas. Não há níveis de permissão.

## Regras de dependência

A dependência entre camadas segue uma direção única:

```text
telas/Route Handlers → services → acesso a dados
```

- Services não importam componentes React.
- Route Handlers não acessam o Prisma Client diretamente.
- O schema Prisma não depende de lógica de apresentação.

## Transações

Toda operação que altera o saldo ou envolve múltiplas gravações relacionadas deve ser executada dentro de uma transação do Prisma. Operações de consulta simples podem usar o cliente fora de transação.
