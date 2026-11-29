# Plano · atividade-aluno

**Objetivo.** Título, instruções, prazo de São Paulo e estado Pendente visíveis; formulário acessível.

**Rota.** `/atividade/:classId/:activityId`.

**Arquivos.** `src/components/Campus.jsx` (Activity, variante aluno) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/atividade-aluno%20%C2%B7%20Detalhe%20da%20atividade.png) · [Mobile](../../initialDocs/M/atividade-aluno%20%C2%B7%20Detalhe%20da%20atividade.png) · [Base compartilhada](./README.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Aluno matriculado, prazo futuro e sem entrega.
- [ ] Reproduzir o cenário antes da mudança. Abrir por link da turma e focar o campo de texto. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Separar cartão de prazo, instruções e envio, mantendo texto e fuso derivados dos dados.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

### Desktop · 1440 × 1080

Cabeçalho com trilha, título e badge. Instruções e entrega à esquerda, prazo e formato texto no card à direita.

### Mobile · 390 × 844

Prazo aparece antes das instruções. A entrega vem depois, com textarea e ação em toda a área útil.

### Elementos do estado

- Trilha, título, professor e badge Pendente
- Sobre a atividade com instruções
- Cartão Prazo de entrega com data, hora, fuso e formato texto
- Desktop mantém prazo na coluna direita; mobile põe prazo antes das instruções
- Cartão Sua entrega com textarea, ajuda e botão

## Aceite visual

- [ ] Conferir a composição nos tamanhos dos dois PNGs com dados equivalentes. Quando o print terminar antes da última ação, rolar até ela e verificar que o menu não a cobre.
- [ ] Conferir a ordem de leitura, o fuso exibido e o acesso ao textarea.
