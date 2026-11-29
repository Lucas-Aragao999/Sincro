# Plano · entrega-vazia

**Objetivo.** Erro junto ao textarea, foco nele e nenhuma gravação.

**Rota.** `/atividade/:classId/:activityId`.

**Arquivos.** `src/components/Campus.jsx` (Activity, formulário aluno) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/entrega-vazia%20%C2%B7%20Detalhe%20da%20atividade.png) · [Mobile](../../initialDocs/M/entrega-vazia%20%C2%B7%20Detalhe%20da%20atividade.png) · [Base compartilhada](./README.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Sem entrega, textarea vazio ou com espaços.
- [ ] Reproduzir o cenário antes da mudança. Enviar vazio e repetir com espaços. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Validar texto após trim e associar a mensagem ao textarea.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

- Borda vermelha no textarea e mensagem logo abaixo
- Ao enviar vazio, focar o textarea e manter o restante do layout

## Aceite visual

- [ ] Comparar com os PNGs em 1440 e 390 px usando dados equivalentes. Conferir os elementos acima, foco visível e acesso à última ação com teclado.
