# Plano · atividade-publicada

**Objetivo.** Professor vê faixa de sucesso e nova linha; aluno vê o mesmo título e prazo.

**Rota.** `/create-activity → /turma/:classId`.

**Arquivos.** `src/components/Campus.jsx` (Publish e ClassPage) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/atividade-publicada%20%C2%B7%20Projeto%20Integrador%20%C2%B7%202%C2%BA%20A.png) · [Mobile](../../initialDocs/M/atividade-publicada%20%C2%B7%20Projeto%20Integrador%20%C2%B7%202%C2%BA%20A.png) · [Base compartilhada](./README.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Publicação confirmada de atividade para turma com aluno matriculado.
- [ ] Reproduzir o cenário antes da mudança. Publicar e abrir a turma e a agenda com a conta de aluno. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Atualizar a leitura da turma após gravação e exibir confirmação transitória no destino.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

- Faixa verde abaixo do cabeçalho
- Atualizar imediatamente a lista com título e prazo publicados
- Conferir que aparece para o aluno na turma e na agenda

## Aceite visual

- [ ] Comparar com os PNGs em 1440 e 390 px usando dados equivalentes. Conferir os elementos acima, foco visível e acesso à última ação com teclado.
