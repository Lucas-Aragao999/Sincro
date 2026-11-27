<!-- Este arquivo documenta a stack escolhida, suas alternativas e os critérios de decisão. -->

# Stack tecnológica

| Camada | Escolha proposta | Motivo |
| --- | --- | --- |
| Frontend | JavaScript, React, React Router, CSS e Vite | Reaproveitar o protótipo e o lockfile existente |
| Backend | Node.js 24 com Express | Uma linguagem no projeto e uma API HTTP simples |
| Persistência | PostgreSQL gerenciado e driver pg | Relações, restrições e transações para turmas, matrículas e entregas |
| Qualidade | ESLint, node:test e Playwright | Reusar lint e concentrar testes nos fluxos de avaliação |
| IA | Codex durante planejamento e desenvolvimento | Registrar o uso efetivo no README final. A aplicação opera sem serviço de IA |

Preservar versões já travadas e fixar as novas no lockfile. Um serviço web e um banco são suficientes para a demonstração. A escolha do plano de hospedagem depende de confirmar conta, custo e disponibilidade.
