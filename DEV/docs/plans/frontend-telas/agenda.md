# Plano · agenda

**Objetivo.** Eventos marcados e filtrados pelo horário de São Paulo; cartão identifica turma e destino.

**Rota.** `/agenda`.

**Arquivos.** `src/components/Campus.jsx` (AgendaView e ActivityList) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/agenda%20%C2%B7%20Agenda%20e%20pend%C3%AAncias.png) · [Mobile](../../initialDocs/M/agenda%20%C2%B7%20Agenda%20e%20pend%C3%AAncias.png) · [Base compartilhada](./README.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Aluno com prazos em dias diferentes e vinculado a uma turma.
- [ ] Reproduzir o cenário antes da mudança. Mudar mês, selecionar dia e abrir atividade. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Derivar lista e calendário da mesma coleção, indicando turma, hora e estado na linha.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

### Desktop · 1440 × 1080

Lista de prazos por dia à esquerda e calendário à direita. Cada linha indica atividade, turma, hora e estado.

### Mobile · 390 × 844

Priorizar lista em coluna. Manter acesso à seleção de datas sem sobrepor a navegação inferior.

### Elementos do estado

- Título Minha agenda e subtítulo
- Cartões agrupados por dia com título, turma, hora, badge e link
- Calendário Sua semana à direita no desktop; no mobile priorizar lista do print e manter acesso à seleção de datas

## Aceite visual

- [ ] Conferir a composição nos tamanhos dos dois PNGs com dados equivalentes. Quando o print terminar antes da última ação, rolar até ela e verificar que o menu não a cobre.
- [ ] Selecionar dia com prazo, conferir o horário de São Paulo e abrir um item.
