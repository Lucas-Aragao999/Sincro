# Plano · turma-sem-alunos

**Objetivo.** Orientação de ingresso aparece, sem linhas, e copia código da turma correta.

**Rota.** `/atividade/:classId/:activityId`.

**Arquivos.** `src/components/Campus.jsx` (Activity, variante professor) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/turma-sem-alunos%20%C2%B7%20Acompanhar%20entregas.png) · [Mobile](../../initialDocs/M/turma-sem-alunos%20%C2%B7%20Acompanhar%20entregas.png) · [Base compartilhada](./README.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Atividade existente em turma sem matrículas.
- [ ] Reproduzir o cenário antes da mudança. Abrir acompanhamento e copiar código pelo vazio. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Dar tratamento próprio ao zero de matriculados e reutilizar o comportamento de cópia do detalhe.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

- Cartão vazio com ícone de pessoas e orientação
- Mostrar código de ingresso e CTA Copiar código

## Aceite visual

- [ ] Comparar com os PNGs em 1440 e 390 px usando dados equivalentes. Conferir os elementos acima, foco visível e acesso à última ação com teclado.
