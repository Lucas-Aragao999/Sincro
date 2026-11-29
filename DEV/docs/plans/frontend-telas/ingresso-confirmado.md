# Plano · ingresso-confirmado

**Objetivo.** Confirmação identifica a turma e vínculo persiste.

**Rota.** `/home`.

**Arquivos.** `src/components/Campus.jsx` (Classes e navegação em Campus) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/ingresso-confirmado%20%C2%B7%20Minhas%20turmas.png) · [Mobile](../../initialDocs/M/ingresso-confirmado%20%C2%B7%20Minhas%20turmas.png) · [Base compartilhada](./README.md) · [Tela base](./turmas-aluno.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Aluno ainda fora de uma turma válida.
- [ ] Reproduzir o cenário antes da mudança. Enviar código, abrir novo cartão e recarregar. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Depois da confirmação persistida, fechar diálogo e atualizar a coleção antes de mostrar o sucesso.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

### Desktop · 1440 × 1080

A faixa verde fica depois da saudação e antes dos indicadores. A turma nova aparece na grade.

### Mobile · 390 × 844

Banner em toda a coluna antes dos indicadores e cartão novo na pilha de turmas.

### Elementos do estado

- Fechar diálogo e inserir banner verde abaixo da saudação
- Confirmar pelo nome e exibir novo cartão na lista

## Aceite visual

- [ ] Conferir a composição nos tamanhos dos dois PNGs com dados equivalentes. Quando o print terminar antes da última ação, rolar até ela e verificar que o menu não a cobre.
- [ ] Conferir nome da turma na mensagem e abrir o novo cartão após recarregar.
