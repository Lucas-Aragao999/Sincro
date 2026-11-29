# Plano · turma-aluno

**Objetivo.** Mostra professor, prazos e estado do aluno; ações administrativas ficam ausentes.

**Rota.** `/turma/:classId`.

**Arquivos.** `src/components/Campus.jsx` (ClassPage e ActivityList) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/turma-aluno%20%C2%B7%20Projeto%20Integrador%20%C2%B7%202%C2%BA%20A.png) · [Mobile](../../initialDocs/M/turma-aluno%20%C2%B7%20Projeto%20Integrador%20%C2%B7%202%C2%BA%20A.png) · [Base compartilhada](./README.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Aluno matriculado com atividades.
- [ ] Reproduzir o cenário antes da mudança. Abrir detalhe e seguir link da atividade. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Renderizar metadados permitidos pelo detalhe e reaproveitar as linhas com estado individual.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

### Desktop · 1440 × 1080

Trilha e título acima do cartão Atividades. Cada linha tem título, prazo e badge do aluno.

### Mobile · 390 × 844

Linhas em coluna com badge sem sobreposição. Usar menu inferior do aluno.

### Elementos do estado

- Trilha Minhas turmas > turma, título e professor/contagem
- Cartão Atividades com título, prazo e badge por linha
- Mobile empilha metadados e badge; código e publicação ficam restritos ao professor

## Aceite visual

- [ ] Conferir a composição nos tamanhos dos dois PNGs com dados equivalentes. Quando o print terminar antes da última ação, rolar até ela e verificar que o menu não a cobre.
- [ ] Conferir que código e publicação estão ausentes, e que o link de cada linha abre o detalhe correspondente.
