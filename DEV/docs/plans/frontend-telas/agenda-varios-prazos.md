# Plano · agenda-varios-prazos

**Objetivo.** Um grupo, horários em ordem crescente e último link acima do menu inferior.

**Rota.** `/agenda`.

**Arquivos.** `src/components/Campus.jsx` (AgendaView e ActivityList) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/agenda-varios-prazos%20%C2%B7%20Agenda%20e%20pend%C3%AAncias.png) · [Mobile](../../initialDocs/M/agenda-varios-prazos%20%C2%B7%20Agenda%20e%20pend%C3%AAncias.png) · [Base compartilhada](./README.md) · [Tela base](./agenda.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Três eventos no mesmo dia de São Paulo, com horários distintos.
- [ ] Reproduzir o cenário antes da mudança. Selecionar o dia e navegar até o último link em 390 px. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Usar ordenação por instante e agrupamento pela data no fuso de São Paulo, com separadores.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

### Desktop · 1440 × 1080

Um cartão de data agrupa eventos com separadores e horários em ordem. Calendário mantém marcação única naquele dia.

### Mobile · 390 × 844

As linhas empilham metadados e mantêm o último destino acessível acima do menu.

### Elementos do estado

- Manter todos os prazos do mesmo dia no mesmo cartão
- Separadores entre itens e ordem cronológica
- Mobile permite rolar até o último item sem sobreposição do menu

## Aceite visual

- [ ] Conferir a composição nos tamanhos dos dois PNGs com dados equivalentes. Quando o print terminar antes da última ação, rolar até ela e verificar que o menu não a cobre.
- [ ] Filtrar a data e conferir que os três eventos aparecem no mesmo grupo em ordem cronológica.
