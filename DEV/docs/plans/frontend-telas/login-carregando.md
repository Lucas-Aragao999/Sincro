# Plano · login-carregando

**Objetivo.** Uma operação, CTA Entrando… estável e retomada após rejeição.

**Rota.** `/login`.

**Arquivos.** `src/components/Campus.jsx` (Login) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/login-carregando%20%C2%B7%20Login.png) · [Mobile](../../initialDocs/M/login-carregando%20%C2%B7%20Login.png) · [Base compartilhada](./README.md) · [Tela base](./login.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Autenticação pendente sob resposta controlada.
- [ ] Reproduzir o cenário antes da mudança. Enviar duas vezes antes de liberar a resposta. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Marcar envio pendente antes de aguardar resultado e liberar o formulário quando houver falha.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

### Desktop · 1440 × 1080

Trocar o texto do CTA dentro do mesmo botão de largura total. Inputs e cartão da demonstração mantêm a composição.

### Mobile · 390 × 844

Manter o botão de largura total entre senha e controle de visibilidade, com texto de andamento centralizado.

### Elementos do estado

- CTA Entrando… ocupa o mesmo espaço
- Bloquear reenvio e anunciar andamento

## Aceite visual

- [ ] Conferir a composição nos tamanhos dos dois PNGs com dados equivalentes. Quando o print terminar antes da última ação, rolar até ela e verificar que o menu não a cobre.
- [ ] Comparar a posição do botão antes e durante o envio e contar uma única operação.
