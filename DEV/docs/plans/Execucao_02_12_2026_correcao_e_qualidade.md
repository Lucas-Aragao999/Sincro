# Execução do plano de correção e qualidade

O quadro acompanha a [matriz de 64 cenários](./Plano_02_12_2026_matriz_testes.md). Uma linha pode ter cobertura parcial mesmo quando um teste associado passa.

| Lote | Evidência desta execução | Ainda pendente |
| --- | --- | --- |
| P0.01 — Testes | Suíte unitária, integração em Docker separado e Playwright versionado em desktop e mobile. O CI foi configurado para rodar as três modalidades. | Separar os grupos legados de integração, ampliar os estados de erro e verificar a primeira execução do workflow remoto. |
| P0.02 — Segurança | Cabeçalhos testados antes e depois no Express e comparados ao arquivo da Vercel. Rate limit unitário com relógio controlado e integração para login e ingresso. | Conferir HTTPS e cabeçalhos na URL da Vercel. Revisão completa de código e controles institucionais seguem separados. |
| P1.01 — Eficiência | Catálogo resumido para o professor, texto apenas no detalhe solicitado e atualização restrita à atividade. Comparação em três volumes sintéticos no Docker. | Migrar a agenda e as leituras do aluno para consultas específicas. Medir p99, recursos e planos SQL sob carga representativa antes de decidir paginação. |
| P1.02 — Interface | Fluxos principais, tema e avaliação automatizada de acessibilidade em Configurações, nos dois tamanhos. | Comparar os 48 pares, medir Web Vitals e avaliar leitores de tela e usabilidade. |
| P2.01 — Operação e privacidade | Backup sintético restaurado em outro banco, suíte executada no banco restaurado e artefatos descartados. | Exercício institucional de incidentes, aprovação da escola para dados reais e verificação pública. |

## Medição do catálogo

Um professor, uma turma, um aluno e uma entrega de 1.024 bytes por atividade. Medição sequencial com 20 requisições por combinação no Docker de QA. Os valores mostram o efeito da projeção do catálogo nesse cenário. Eles não representam carga simultânea nem orçamento de produção.

| Atividades | Bytes completo → resumo | p50 completo → resumo | p95 completo → resumo |
| --- | --- | --- | --- |
| 20 | 26.483 → 5.803 | 33,80 → 23,48 ms | 67,33 → 46,18 ms |
| 100 | 131.524 → 28.124 | 42,60 → 20,77 ms | 80,51 → 32,00 ms |
| 500 | 657.124 → 140.124 | 63,13 → 47,13 ms | 97,23 → 75,37 ms |

O resumo é opt-in para manter o contrato completo dos consumidores existentes. A migração desta rodada se limita às leituras do professor, onde várias respostas completas podiam ser enviadas na mesma consulta.

## Resultados verificados

- Lint e 9 testes no comando `npm run test:unit`, incluindo falha simulada do banco, privacidade do log, senhas, rate limit e cabeçalhos.
- Integração com PostgreSQL no Docker passou. A composição de QA iniciou com volume vazio, e a repetição das migrações e do seed manteve duas contas fictícias.
- Playwright com 5 testes por viewport, 10 execuções aprovadas. Cobertura de sessão, catálogo indisponível, validação de login, filtro, publicação, ingresso, cópia, entrega tardia, rascunho preservado, atualização do professor, foco, agenda e demonstração estática.
- Axe sem violações nas regras selecionadas em Configurações nos dois temas e nas duas larguras. O resultado vale para essa tela e suas variantes testadas.
