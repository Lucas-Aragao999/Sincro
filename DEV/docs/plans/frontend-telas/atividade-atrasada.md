# Plano · atividade-atrasada

**Objetivo.** Badge Atrasada antes do envio; entrega tardia aceita e status passa a Entregue.

**Rota.** `/atividade/:classId/:activityId`.

**Arquivos.** `src/components/Campus.jsx` (Activity e status) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/atividade-atrasada%20%C2%B7%20Atividade%20atrasada.png) · [Mobile](../../initialDocs/M/atividade-atrasada%20%C2%B7%20Atividade%20atrasada.png) · [Base compartilhada](./README.md) · [Tela base](./atividade-aluno.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Prazo passado e aluno sem entrega.
- [ ] Reproduzir o cenário antes da mudança. Abrir atividade e enviar texto. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Adicionar aviso específico e preservar formulário enquanto não existir entrega.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

### Desktop · 1440 × 1080

Badge Atrasada no cabeçalho e faixa lilás próxima à introdução. Prazo original no cartão lateral.

### Mobile · 390 × 844

Aviso precede a leitura dos detalhes e o prazo original continua no cartão acima das instruções.

### Elementos do estado

- Badge Atrasada no cabeçalho
- Faixa lilás informa que o prazo passou e o envio segue aberto
- Manter a data original e o formulário

## Aceite visual

- [ ] Conferir a composição nos tamanhos dos dois PNGs com dados equivalentes. Quando o print terminar antes da última ação, rolar até ela e verificar que o menu não a cobre.
- [ ] Confirmar que o aviso indica envio tardio disponível e que a ação permanece utilizável.
