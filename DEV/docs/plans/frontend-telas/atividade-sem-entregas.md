# Plano · atividade-sem-entregas

**Objetivo.** Aviso de zero entregas, duas linhas mantidas e nenhuma ação Ver entrega.

**Rota.** `/atividade/:classId/:activityId`.

**Arquivos.** `src/components/Campus.jsx` (Activity, variante professor) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/atividade-sem-entregas%20%C2%B7%20Acompanhar%20entregas.png) · [Mobile](../../initialDocs/M/atividade-sem-entregas%20%C2%B7%20Acompanhar%20entregas.png) · [Base compartilhada](./README.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Dois alunos matriculados e nenhuma entrega.
- [ ] Reproduzir o cenário antes da mudança. Abrir acompanhamento. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Exibir aviso sem substituir as linhas de matrícula e manter estados derivados do prazo.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

- Banner lilás informando que ainda não há entregas
- Manter as linhas dos matriculados com estado e aguardando

## Aceite visual

- [ ] Comparar com os PNGs em 1440 e 390 px usando dados equivalentes. Conferir os elementos acima, foco visível e acesso à última ação com teclado.
