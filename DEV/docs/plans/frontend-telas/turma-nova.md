# Plano · turma-nova

**Objetivo.** Estado vazio e código permanecem; Nova atividade preserva turma de destino.

**Rota.** `/turma/:classId`.

**Arquivos.** `src/components/Campus.jsx` (ClassPage, variante professor) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/turma-nova%20%C2%B7%20Projeto%20Integrador%20%C2%B7%202%C2%BA%20A.png) · [Mobile](../../initialDocs/M/turma-nova%20%C2%B7%20Projeto%20Integrador%20%C2%B7%202%C2%BA%20A.png) · [Base compartilhada](./README.md) · [Tela base](./turma-professor.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Turma recém-criada, sem atividades.
- [ ] Reproduzir o cenário antes da mudança. Reabrir por URL direta após fechar a confirmação. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Montar vazio de professor com ação de publicação vinculada ao ID da turma.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

### Desktop · 1440 × 1080

Cartão de código acima da área vazia de atividades, com ação de publicação associada à turma.

### Mobile · 390 × 844

Título e ação de publicação empilhados, cartão do código e vazio abaixo.

### Elementos do estado

- Cabeçalho da turma nova e cartão do código
- Estado sem atividades com ícone, orientação e Nova atividade

## Aceite visual

- [ ] Conferir a composição nos tamanhos dos dois PNGs com dados equivalentes. Quando o print terminar antes da última ação, rolar até ela e verificar que o menu não a cobre.
- [ ] Abrir a URL direta e conferir que Nova atividade mantém a turma de destino.
