# Plano · lista-carregando

**Objetivo.** Esqueletos cedem ao cartão, sem piscar estado vazio.

**Rota.** `/home`.

**Arquivos.** `src/components/Campus.jsx` (Classes e carregamento de turmas em Campus) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/lista-carregando%20%C2%B7%20Carregamento%20de%20turmas.png) · [Mobile](../../initialDocs/M/lista-carregando%20%C2%B7%20Carregamento%20de%20turmas.png) · [Base compartilhada](./README.md) · [Tela base](./turmas-aluno.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Consulta inicial retida.
- [ ] Reproduzir o cenário antes da mudança. Abrir painel e liberar resposta com uma turma. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Representar carregamento separadamente da coleção vazia e manter título e CTA.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

### Desktop · 1440 × 1080

Faixa lilás de andamento antes dos cartões de esqueleto. As capas reservam a altura da grade.

### Mobile · 390 × 844

Esqueletos em coluna com capas lilás, abaixo da faixa de carregamento.

### Elementos do estado

- Manter saudação e ação principal
- Faixa lilás de carregamento
- Esqueletos com capa e linhas; grade desktop e pilha mobile

## Aceite visual

- [ ] Conferir a composição nos tamanhos dos dois PNGs com dados equivalentes. Quando o print terminar antes da última ação, rolar até ela e verificar que o menu não a cobre.
- [ ] Reter e liberar a consulta. Conferir que o CTA permanece disponível e o vazio não aparece durante a leitura.
