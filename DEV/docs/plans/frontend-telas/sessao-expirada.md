# Plano · sessao-expirada

**Objetivo.** Aviso aparece somente na expiração; visita inicial e logout abrem login normal.

**Rota.** `Rota protegida → /login`.

**Arquivos.** `src/components/Campus.jsx` (Campus e Login) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/sessao-expirada%20%C2%B7%20Login.png) · [Mobile](../../initialDocs/M/sessao-expirada%20%C2%B7%20Login.png) · [Base compartilhada](./README.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Sessão previamente válida e depois expirada.
- [ ] Reproduzir o cenário antes da mudança. Abrir rota protegida com sessão expirada; repetir em visita anônima e após logout. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Corrigir a guarda que hoje marca toda ausência de sessão como expirada; usar sinal explícito do módulo 03.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

- Banner lilás informativo entre introdução e campos
- Mostrar somente após expiração real ou cenário explícito da demo

## Aceite visual

- [ ] Comparar com os PNGs em 1440 e 390 px usando dados equivalentes. Conferir os elementos acima, foco visível e acesso à última ação com teclado.
