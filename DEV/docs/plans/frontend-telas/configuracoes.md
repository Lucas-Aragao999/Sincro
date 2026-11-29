# Plano · configuracoes

**Objetivo.** Fuso é São Paulo, o logout encerra a sessão e o botão Voltar não reabre dados privados.

**Rota.** `/configuracoes`.

**Arquivos.** `src/components/Campus.jsx` (Campus, ramo /configuracoes) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/configuracoes%20%C2%B7%20Configura%C3%A7%C3%B5es.png) · [Mobile](../../initialDocs/M/configuracoes%20%C2%B7%20Configura%C3%A7%C3%B5es.png) · [Base compartilhada](./README.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Sessão ativa nos dois papéis.
- [ ] Reproduzir o cenário antes da mudança. Conferir fuso e sair pelo cartão de sessão. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Montar as seções com valores disponíveis e restringir controles de cenário ao ambiente de demonstração.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

### Desktop · 1440 × 1080

Cartão Preferências e sessão com blocos separados para fuso, sessão, demonstração e sobre.

### Mobile · 390 × 844

Blocos empilhados. As ações, inclusive sair, ficam acessíveis por rolagem vertical.

### Elementos do estado

- Título e cartão Preferências e sessão
- Blocos separados para fuso de São Paulo, sessão, demonstração e sobre
- Sair da conta funcional; acesso aos estados restrito à demo

## Aceite visual

- [ ] Conferir a composição nos tamanhos dos dois PNGs com dados equivalentes. Quando o print terminar antes da última ação, rolar até ela e verificar que o menu não a cobre.
- [ ] Conferir rótulo do fuso, saída da conta e visibilidade dos controles exclusivos da demo.
