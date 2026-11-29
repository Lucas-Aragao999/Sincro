# Plano · agenda-varios-prazos

**Objetivo.** Um grupo, horários em ordem crescente e último link acima do menu inferior.

**Rota.** `/agenda`.

**Arquivos.** `src/components/Campus.jsx` (AgendaView e ActivityList) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/agenda-varios-prazos%20%C2%B7%20Agenda%20e%20pend%C3%AAncias.png) · [Mobile](../../initialDocs/M/agenda-varios-prazos%20%C2%B7%20Agenda%20e%20pend%C3%AAncias.png) · [Base compartilhada](./README.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Três eventos no mesmo dia de São Paulo, com horários distintos.
- [ ] Reproduzir o cenário antes da mudança. Selecionar o dia e navegar até o último link em 390 px. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Usar ordenação por instante e agrupamento pela data no fuso de São Paulo, com separadores.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

- Manter todos os prazos do mesmo dia no mesmo cartão
- Separadores entre itens e ordem cronológica
- Mobile permite rolar até o último item sem sobreposição do menu

## Aceite visual

- [ ] Comparar com os PNGs em 1440 e 390 px usando dados equivalentes. Conferir os elementos acima, foco visível e acesso à última ação com teclado.
