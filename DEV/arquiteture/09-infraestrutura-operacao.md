<!-- Este arquivo define ambientes, infraestrutura, entrega, observabilidade e continuidade operacional. -->

# Infraestrutura e operação

Para avaliação, o frontend estático vai para a Vercel. A API e o PostgreSQL ficam no Docker local.

| Ambiente | Execução | Dados |
| --- | --- | --- |
| Desenvolvimento | Vite, API Node local e PostgreSQL de desenvolvimento | Fictícios |
| Avaliação pública | Frontend em HTTPS na Vercel, em modo demonstração | Fictícios, salvos no navegador |
| Avaliação integrada | Aplicação e PostgreSQL no Docker local | Fictícios, persistidos no banco local |

Validar lint e testes, construir o Docker e executar as migrações pelo Compose antes de testar os fluxos integrados. Para a Vercel, construir no modo `vercel` e conferir o fluxo estático, acesso por link direto e janela anônima na URL pública.

Usar endpoint de saúde com checagem do banco e logs com identificador da requisição, código e duração. Em falha, verificar saúde, logs e conexão. Reimplantar a revisão anterior se a migração for compatível. Se precisar recuperar dados, restaurar uma cópia em banco separado e conferir antes de mudar a conexão.
