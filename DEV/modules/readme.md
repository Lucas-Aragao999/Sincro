# Módulos do Sincro

Ordem proposta para construir e entregar o produto. A base vem antes dos fluxos de aluno e professor. A primeira publicação serve para conferir a infraestrutura cedo.

- [01-base-api](./01-base-api/README.md) — Estruturar a API Node/Express, configuração local, proxy do Vite e scripts de execução.
- [02-banco-de-dados](./02-banco-de-dados/README.md) — Modelar PostgreSQL e preparar migrações e dados fictícios para avaliação.
- [03-autenticacao-e-permissoes](./03-autenticacao-e-permissoes/README.md) — Integrar login e logout, sessão persistida, papéis e controles de acesso no servidor.
- [04-deploy-inicial](./04-deploy-inicial/README.md) — Executar a API com PostgreSQL no Docker local e publicar o frontend estático em HTTPS na Vercel.
- [05-turmas-e-matriculas](./05-turmas-e-matriculas/README.md) — Criar e listar turmas e permitir matrícula por código com verificação de vínculo.
- [06-atividades](./06-atividades/README.md) — Publicar atividades por turma e integrar as telas de listagem e detalhes.
- [07-entregas](./07-entregas/README.md) — Persistir a entrega em texto e permitir ao professor acompanhar as entregas da própria turma.
- [08-agenda-e-pendencias](./08-agenda-e-pendencias/README.md) — Exibir prazos e estados a partir das atividades e entregas acessíveis ao aluno.
- [09-qualidade-e-seguranca](./09-qualidade-e-seguranca/README.md) — Validar o fluxo completo, isolamento entre turmas, uso com teclado e layout móvel.
- [10-publicacao-e-entrega](./10-publicacao-e-entrega/README.md) — Validar a URL pública, preparar contas fictícias e completar README, nomes, RMs e links para avaliação.

## Frontend

O frontend acompanha os módulos 03 e 05 a 09. A sequência de telas, estados e revisão está no [briefing de frontend](../docs/initialDocs/briefing-frontend-sincro.md).

### Planos do frontend

1. [Identidade, navegação e sessão](../docs/plans/Plano_26_11_2026_frontend_01_base.md)
2. [Turmas e publicação](../docs/plans/Plano_26_11_2026_frontend_02_turmas_atividades.md)
3. [Entregas, agenda e revisão](../docs/plans/Plano_26_11_2026_frontend_03_entregas_agenda.md)

A implementação segue os [48 planos por tela e estado](../docs/plans/frontend-telas/README.md). Os três planos acima registram o planejamento anterior.
