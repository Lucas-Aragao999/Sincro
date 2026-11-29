# Plano · agenda-vazia

**Objetivo.** Vazio contextual; limpar filtro restaura a lista e mantém calendário disponível.

**Rota.** `/agenda`.

**Arquivos.** `src/components/Campus.jsx` (AgendaView) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/agenda-vazia%20%C2%B7%20Agenda%20e%20pend%C3%AAncias.png) · [Mobile](../../initialDocs/M/agenda-vazia%20%C2%B7%20Agenda%20e%20pend%C3%AAncias.png) · [Base compartilhada](./README.md) · [Tela base](./agenda.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Há prazos em outro dia, mas nenhum na data selecionada.
- [ ] Reproduzir o cenário antes da mudança. Selecionar dia sem prazo e voltar a todos. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Separar vazio de data filtrada de agenda globalmente vazia e oferecer limpeza quando aplicável.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

### Desktop · 1440 × 1080

Cartão de vazio com ícone de calendário e ação Voltar a todos os prazos; calendário permanece na lateral.

### Mobile · 390 × 844

Card de orientação no topo da lista filtrada. CTA fica no card, acima do menu inferior.

### Elementos do estado

- Cartão com ícone de calendário, Nenhum prazo por aqui e orientação
- Voltar a todos os prazos remove filtro
- Manter calendário no desktop

## Aceite visual

- [ ] Conferir a composição nos tamanhos dos dois PNGs com dados equivalentes. Quando o print terminar antes da última ação, rolar até ela e verificar que o menu não a cobre.
- [ ] Selecionar dia vazio e limpar filtro. Conferir o retorno dos prazos.
