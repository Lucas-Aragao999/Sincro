# Plano · sessao-expirada

**Objetivo.** Aviso aparece somente na expiração; visita inicial e logout abrem login normal.

**Rota.** `Rota protegida → /login`.

**Arquivos.** `src/components/Campus.jsx` (Campus e Login) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/sessao-expirada%20%C2%B7%20Login.png) · [Mobile](../../initialDocs/M/sessao-expirada%20%C2%B7%20Login.png) · [Base compartilhada](./README.md) · [Tela base](./login.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Sessão previamente válida e depois expirada.
- [ ] Reproduzir o cenário antes da mudança. Abrir rota protegida com sessão expirada; repetir em visita anônima e após logout. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Corrigir a guarda que hoje marca toda ausência de sessão como expirada; usar sinal explícito do módulo 03.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

### Desktop · 1440 × 1080

Faixa lilás abaixo da introdução e antes do rótulo de e-mail, dentro da coluna de autenticação.

### Mobile · 390 × 844

O aviso quebra dentro das margens da coluna e empurra o formulário para baixo.

### Elementos do estado

- Banner lilás informativo entre introdução e campos
- Mostrar somente após expiração real ou cenário explícito da demo

## Aceite visual

- [ ] Conferir a composição nos tamanhos dos dois PNGs com dados equivalentes. Quando o print terminar antes da última ação, rolar até ela e verificar que o menu não a cobre.
- [ ] Reproduzir expiração real e conferir aviso antes dos campos. Comparar com o login anônimo comum.
