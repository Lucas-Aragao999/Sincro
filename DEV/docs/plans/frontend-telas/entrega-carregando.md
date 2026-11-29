# Plano · entrega-carregando

**Objetivo.** Uma submissão em curso, CTA Enviando entrega… e texto preservado.

**Rota.** `/atividade/:classId/:activityId`.

**Arquivos.** `src/components/Campus.jsx` (Activity, formulário aluno) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/entrega-carregando%20%C2%B7%20Detalhe%20da%20atividade.png) · [Mobile](../../initialDocs/M/entrega-carregando%20%C2%B7%20Detalhe%20da%20atividade.png) · [Base compartilhada](./README.md) · [Tela base](./atividade-aluno.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Envio válido com resposta retida.
- [ ] Reproduzir o cenário antes da mudança. Clicar várias vezes antes de liberar a resposta. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Bloquear reenvio durante a operação e aguardar confirmação antes de trocar a visualização.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

### Desktop · 1440 × 1080

Enviando entrega… ocupa o lugar da ação no card. Textarea mantém o rascunho.

### Mobile · 390 × 844

Manter a ação abaixo do campo sem deslocá-la ou ocultá-la atrás do menu.

### Elementos do estado

- CTA Enviando entrega… no mesmo lugar
- Preservar texto e bloquear envio duplicado

## Aceite visual

- [ ] Conferir a composição nos tamanhos dos dois PNGs com dados equivalentes. Quando o print terminar antes da última ação, rolar até ela e verificar que o menu não a cobre.
- [ ] Com resposta retida, validar o texto de andamento e uma única operação.
