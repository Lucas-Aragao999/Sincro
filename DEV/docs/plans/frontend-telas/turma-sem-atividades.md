# Plano · turma-sem-atividades

**Objetivo.** Card vazio mantém navegação e não mostra ação administrativa.

**Rota.** `/turma/:classId`.

**Arquivos.** `src/components/Campus.jsx` (ClassPage, variante aluno) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/turma-sem-atividades%20%C2%B7%20Desenvolvimento%20de%20Sistemas.png) · [Mobile](../../initialDocs/M/turma-sem-atividades%20%C2%B7%20Desenvolvimento%20de%20Sistemas.png) · [Base compartilhada](./README.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Matrícula válida e atividade nenhuma.
- [ ] Reproduzir o cenário antes da mudança. Abrir turma e voltar a Minhas turmas. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Exibir vazio orientado ao aluno dentro da seção Atividades.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

- Manter título e cartão Atividades
- Estado vazio com ícone e orientação ao aluno
- Área sem linhas falsas

## Aceite visual

- [ ] Comparar com os PNGs em 1440 e 390 px usando dados equivalentes. Conferir os elementos acima, foco visível e acesso à última ação com teclado.
