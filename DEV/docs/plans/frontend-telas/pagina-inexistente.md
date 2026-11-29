# Plano · pagina-inexistente

**Objetivo.** 404 estável com destino /home ou /painel-professor.

**Rota.** `Rota desconhecida`.

**Arquivos.** `src/components/Campus.jsx` (Campus e Message) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/pagina-inexistente%20%C2%B7%20P%C3%A1gina%20inexistente.png) · [Mobile](../../initialDocs/M/pagina-inexistente%20%C2%B7%20P%C3%A1gina%20inexistente.png) · [Base compartilhada](./README.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Usuário autenticado com cada papel.
- [ ] Reproduzir o cenário antes da mudança. Abrir /rota-que-nao-existe, recarregar e voltar pelo CTA. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Aplicar variante 404 na rota curinga; preservar tratamento separado de acesso ao recurso.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

### Desktop · 1440 × 1080

Indicador 404 e card branco com lupa, título e CTA na estrutura autenticada.

### Mobile · 390 × 844

Card em uma coluna, com possibilidade de quebra no título e CTA dentro do card.

### Elementos do estado

- Identificador 404 e cartão com lupa
- Título de página não encontrada e explicação
- CTA leva ao painel do perfil atual

## Aceite visual

- [ ] Conferir a composição nos tamanhos dos dois PNGs com dados equivalentes. Quando o print terminar antes da última ação, rolar até ela e verificar que o menu não a cobre.
- [ ] Recarregar rota desconhecida e usar o CTA nos dois papéis. Conferir diferença visual para o 403.
