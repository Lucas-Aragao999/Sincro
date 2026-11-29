# Plano · login-carregando

**Objetivo.** Uma operação, CTA Entrando… estável e retomada após rejeição.

**Rota.** `/login`.

**Arquivos.** `src/components/Campus.jsx` (Login) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/login-carregando%20%C2%B7%20Login.png) · [Mobile](../../initialDocs/M/login-carregando%20%C2%B7%20Login.png) · [Base compartilhada](./README.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Autenticação pendente sob resposta controlada.
- [ ] Reproduzir o cenário antes da mudança. Enviar duas vezes antes de liberar a resposta. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Marcar envio pendente antes de aguardar resultado e liberar o formulário quando houver falha.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

- CTA Entrando… ocupa o mesmo espaço
- Bloquear reenvio e anunciar andamento

## Aceite visual

- [ ] Comparar com os PNGs em 1440 e 390 px usando dados equivalentes. Conferir os elementos acima, foco visível e acesso à última ação com teclado.
