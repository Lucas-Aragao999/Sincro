# Plano · agenda-vazia

**Objetivo.** Vazio contextual; limpar filtro restaura a lista e mantém calendário disponível.

**Rota.** `/agenda`.

**Arquivos.** `src/components/Campus.jsx` (AgendaView) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/agenda-vazia%20%C2%B7%20Agenda%20e%20pend%C3%AAncias.png) · [Mobile](../../initialDocs/M/agenda-vazia%20%C2%B7%20Agenda%20e%20pend%C3%AAncias.png) · [Base compartilhada](./README.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Há prazos em outro dia, mas nenhum na data selecionada.
- [ ] Reproduzir o cenário antes da mudança. Selecionar dia sem prazo e voltar a todos. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Separar vazio de data filtrada de agenda globalmente vazia e oferecer limpeza quando aplicável.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

- Cartão com ícone de calendário, Nenhum prazo por aqui e orientação
- Voltar a todos os prazos remove filtro
- Manter calendário no desktop

## Aceite visual

- [ ] Comparar com os PNGs em 1440 e 390 px usando dados equivalentes. Conferir os elementos acima, foco visível e acesso à última ação com teclado.
