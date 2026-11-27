<!-- Este arquivo define ambientes, infraestrutura, entrega, observabilidade e continuidade operacional. -->

# Infraestrutura e operação

Proposta para avaliação: um Web Service Node.js no Render com PostgreSQL gerenciado na mesma região. Confirmar conta, custo, capacidade e disponibilidade durante a avaliação antes de provisionar.

| Ambiente | Execução | Dados |
| --- | --- | --- |
| Desenvolvimento | Vite, API Node local e PostgreSQL de desenvolvimento | Fictícios |
| Avaliação | Serviço web HTTPS e PostgreSQL gerenciado | Fictícios |

O processo web usa a porta fornecida pela hospedagem, entrega o build e recebe a conexão do banco por configuração secreta. Fluxo de publicação: instalar pelo lockfile, executar lint/testes/build, aplicar migrações, publicar, popular o seed uma vez e validar os fluxos no endereço público. Testar também acesso por link direto e de uma janela anônima.

Usar endpoint de saúde com checagem do banco e logs com identificador da requisição, código e duração. Em falha, verificar saúde, logs e conexão. Reimplantar a revisão anterior se a migração for compatível. Se precisar recuperar dados, restaurar uma cópia em banco separado e conferir antes de mudar a conexão.
