# Plano · senha-visivel

**Objetivo.** O tipo alterna, o valor é preservado e o nome acessível acompanha o estado.

**Rota.** `/login`.

**Arquivos.** `src/components/Campus.jsx` (Login) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/senha-visivel%20%C2%B7%20Login.png) · [Mobile](../../initialDocs/M/senha-visivel%20%C2%B7%20Login.png) · [Base compartilhada](./README.md) · [Tela base](./login.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Senha preenchida.
- [ ] Reproduzir o cenário antes da mudança. Acionar Mostrar senha e Ocultar senha por teclado. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Reusar o estado visible e manter o controle como botão sem envio de formulário.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

### Desktop · 1440 × 1080

A senha legível ocupa o mesmo campo. O olho permanece na extremidade direita e o controle textual abaixo do CTA.

### Mobile · 390 × 844

A senha revelada não aumenta a largura do campo nem desloca o olho. O controle textual permanece na ordem de tabulação.

### Elementos do estado

- Campo revela a senha ao alternar o olho
- Rótulo muda para Ocultar senha e preserva foco e valor

## Aceite visual

- [ ] Conferir a composição nos tamanhos dos dois PNGs com dados equivalentes. Quando o print terminar antes da última ação, rolar até ela e verificar que o menu não a cobre.
- [ ] Alternar por ambos os controles e verificar o rótulo Ocultar senha, o foco e o valor preservado.
