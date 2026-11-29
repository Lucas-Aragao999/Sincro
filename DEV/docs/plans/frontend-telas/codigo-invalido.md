# Plano · codigo-invalido

**Objetivo.** Diálogo aberto, valor mantido e nenhum cartão adicionado.

**Rota.** `/home`.

**Arquivos.** `src/components/Campus.jsx` (Classes, formulário de ingresso) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/codigo-invalido%20%C2%B7%20Minhas%20turmas.png) · [Mobile](../../initialDocs/M/codigo-invalido%20%C2%B7%20Minhas%20turmas.png) · [Base compartilhada](./README.md) · [Tela base](./ingressar.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Código inexistente.
- [ ] Reproduzir o cenário antes da mudança. Enviar código inválido, editar e tentar novamente. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Ligar rejeição de código ao campo sem fechar o diálogo nem limpar seu valor.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

### Desktop · 1440 × 1080

Campo do diálogo ganha borda e mensagem de erro. CTA de repetição permanece na área de ações.

### Mobile · 390 × 844

Mensagem fica abaixo do campo e as ações continuam empilhadas. Não prender o campo atrás do teclado.

### Elementos do estado

- Manter diálogo e código digitado
- Borda e mensagem de erro no campo
- CTA Tentar novamente sem limpar o formulário

## Aceite visual

- [ ] Conferir a composição nos tamanhos dos dois PNGs com dados equivalentes. Quando o print terminar antes da última ação, rolar até ela e verificar que o menu não a cobre.
- [ ] Conferir contraste, vínculo do erro com o campo e código preservado para edição.
