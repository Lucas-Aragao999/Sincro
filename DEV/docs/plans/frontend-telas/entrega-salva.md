# Plano · entrega-salva

**Objetivo.** Entregue, texto e horário persistidos com quebras; volta à turma correta.

**Rota.** `/atividade/:classId/:activityId`.

**Arquivos.** `src/components/Campus.jsx` (Activity, variante aluno) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/entrega-salva%20%C2%B7%20Atividade%20entregue.png) · [Mobile](../../initialDocs/M/entrega-salva%20%C2%B7%20Atividade%20entregue.png) · [Base compartilhada](./README.md) · [Tela base](./atividade-aluno.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Entrega confirmada com texto de múltiplas linhas.
- [ ] Reproduzir o cenário antes da mudança. Enviar, recarregar e voltar à turma. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Exibir painel de leitura a partir da entrega persistida e reservar o aviso de sucesso para o envio que acabou de ocorrer.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

### Desktop · 1440 × 1080

Faixa verde e badge Entregue no topo. Card de leitura com horário e texto, no lugar da edição.

### Mobile · 390 × 844

Faixa e estado acima dos detalhes. Texto enviado quebra no cartão e ação de retorno fica no fluxo.

### Elementos do estado

- Badge Entregue e banner verde no topo
- Substituir edição por painel de leitura do texto e horário de envio
- Botão Voltar para a turma; confirmar após recarga

## Aceite visual

- [ ] Conferir a composição nos tamanhos dos dois PNGs com dados equivalentes. Quando o print terminar antes da última ação, rolar até ela e verificar que o menu não a cobre.
- [ ] Recarregar e conferir texto com múltiplas linhas, horário persistido e volta à turma correta.
