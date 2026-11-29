# Plano · lista-erro

**Objetivo.** Uma nova leitura mostra os cartões e remove o alerta sem trocar de rota.

**Rota.** `/home`.

**Arquivos.** `src/components/Campus.jsx` (Classes e carregamento de turmas em Campus) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/lista-erro%20%C2%B7%20Erro%20ao%20carregar%20turmas.png) · [Mobile](../../initialDocs/M/lista-erro%20%C2%B7%20Erro%20ao%20carregar%20turmas.png) · [Base compartilhada](./README.md) · [Tela base](./turmas-aluno.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Primeira consulta falha; segunda tem dados.
- [ ] Reproduzir o cenário antes da mudança. Acionar Tentar novamente. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Renderizar falha da consulta com ação de repetição e evitar tratá-la como lista vazia.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

### Desktop · 1440 × 1080

Card branco no lugar da grade, com alerta, título, orientação e botão de nova leitura.

### Mobile · 390 × 844

Card ocupa a largura do conteúdo. Manter a ação próxima da mensagem e acima do menu.

### Elementos do estado

- Cartão branco com ícone de alerta, título e instrução
- Botão Tentar novamente refaz a leitura
- Manter o cabeçalho e o menu

## Aceite visual

- [ ] Conferir a composição nos tamanhos dos dois PNGs com dados equivalentes. Quando o print terminar antes da última ação, rolar até ela e verificar que o menu não a cobre.
- [ ] Falhar a leitura e tentar novamente. O cartão desaparece ao carregar turmas.
