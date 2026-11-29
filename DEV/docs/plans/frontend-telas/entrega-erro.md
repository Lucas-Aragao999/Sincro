# Plano · entrega-erro

**Objetivo.** Erro junto à ação, rascunho intacto e confirmação só na tentativa bem-sucedida.

**Rota.** `/atividade/:classId/:activityId`.

**Arquivos.** `src/components/Campus.jsx` (Activity, formulário aluno) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/entrega-erro%20%C2%B7%20Detalhe%20da%20atividade.png) · [Mobile](../../initialDocs/M/entrega-erro%20%C2%B7%20Detalhe%20da%20atividade.png) · [Base compartilhada](./README.md) · [Tela base](./atividade-aluno.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Rascunho preenchido e gravação rejeitada.
- [ ] Reproduzir o cenário antes da mudança. Enviar, conferir texto preservado e repetir. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Manter formulário montado durante falha e anunciar o erro no próprio cartão.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

### Desktop · 1440 × 1080

Banner rosa no cartão de entrega, próximo à ação. Preservar as instruções e o rascunho.

### Mobile · 390 × 844

Mensagem ocupa a largura do cartão e permite quebra. CTA continua alcançável.

### Elementos do estado

- Banner rosa próximo ao botão
- Manter texto e habilitar tentativa após falha

## Aceite visual

- [ ] Conferir a composição nos tamanhos dos dois PNGs com dados equivalentes. Quando o print terminar antes da última ação, rolar até ela e verificar que o menu não a cobre.
- [ ] Falhar a primeira gravação. Conferir texto intacto e ausência de estado Entregue até a confirmação.
