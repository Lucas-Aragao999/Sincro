# Plano · acompanhar

**Objetivo.** Contadores batem com a lista, estado por aluno e ações somente para entregas existentes.

**Rota.** `/atividade/:classId/:activityId`.

**Arquivos.** `src/components/Campus.jsx` (Activity, variante professor) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/acompanhar%20%C2%B7%20Acompanhar%20entregas.png) · [Mobile](../../initialDocs/M/acompanhar%20%C2%B7%20Acompanhar%20entregas.png) · [Base compartilhada](./README.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Professor responsável, turma com alunos em estados diferentes.
- [ ] Reproduzir o cenário antes da mudança. Abrir a atividade e acionar Ver entrega em uma linha elegível. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Montar tabela ou linhas responsivas sobre a lista autorizada de matriculados e estados.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

- Trilha, título, turma e prazo
- Cartão Sobre a atividade
- Tabela desktop com aluno, estado e entrega, avatar e contador
- Mobile em linhas empilhadas com badge e Ver entrega quando disponível

## Aceite visual

- [ ] Comparar com os PNGs em 1440 e 390 px usando dados equivalentes. Conferir os elementos acima, foco visível e acesso à última ação com teclado.
