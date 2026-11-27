<!-- Este arquivo define a estrutura de repositórios, serviços, módulos, camadas e pastas derivada das respostas. -->

# Estrutura do projeto

Um repositório e um lockfile. O mesmo commit associa mudanças de tela, API e banco.

```text
Sincro/
  src/                  frontend existente
    components/         telas e componentes
    data/               dados atuais do protótipo
  server/               API, sessão e acesso ao banco
  db/                   migrações SQL e seed de demonstração
  tests/                testes automatizados
  DEV/arquiteture/      decisões do projeto
  README.md             entrega e instruções de avaliação
```

O frontend acessa dados pela API. Rotas do servidor aplicam autorização antes de usar consultas parametrizadas. Migrações são versionadas em ordem e seed é executado explicitamente. Uma pessoa da equipe revisa o fluxo alterado antes da publicação.
