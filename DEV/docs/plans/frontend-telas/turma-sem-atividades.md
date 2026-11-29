# Plano · turma-sem-atividades

**Objetivo.** Card vazio mantém navegação e não mostra ação administrativa.

**Rota.** `/turma/:classId`.

**Arquivos.** `src/components/Campus.jsx` (ClassPage, variante aluno) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/turma-sem-atividades%20%C2%B7%20Desenvolvimento%20de%20Sistemas.png) · [Mobile](../../initialDocs/M/turma-sem-atividades%20%C2%B7%20Desenvolvimento%20de%20Sistemas.png) · [Base compartilhada](./README.md) · [Tela base](./turma-aluno.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Matrícula válida e atividade nenhuma.
- [ ] Reproduzir o cenário antes da mudança. Abrir turma e voltar a Minhas turmas. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Exibir vazio orientado ao aluno dentro da seção Atividades.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

### Desktop · 1440 × 1080

Manter o título Atividades no cartão com ícone e mensagem de vazio no lugar das linhas.

### Mobile · 390 × 844

O card ocupa toda a coluna. A mensagem é legível sem deixar espaços de linhas fictícias.

### Elementos do estado

- Manter título e cartão Atividades
- Estado vazio com ícone e orientação ao aluno
- Área sem linhas falsas

## Aceite visual

- [ ] Conferir a composição nos tamanhos dos dois PNGs com dados equivalentes. Quando o print terminar antes da última ação, rolar até ela e verificar que o menu não a cobre.
- [ ] Confirmar que o aluno volta a Minhas turmas e que o vazio não inclui CTA de publicação.
