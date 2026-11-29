# Plano · ingressar

**Objetivo.** Foco entra no campo e retorna ao gatilho; cancelar não altera matrícula.

**Rota.** `/home`.

**Arquivos.** `src/components/Campus.jsx` (Classes, formulário de ingresso) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/ingressar%20%C2%B7%20Minhas%20turmas.png) · [Mobile](../../initialDocs/M/ingressar%20%C2%B7%20Minhas%20turmas.png) · [Base compartilhada](./README.md) · [Tela base](./turmas-aluno.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Aluno autenticado fora da turma de teste.
- [ ] Reproduzir o cenário antes da mudança. Abrir diálogo, usar Escape, reabrir e preencher código. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Converter formulário inline em diálogo reutilizando envio; aceitar código com espaços externos e diferenças de caixa.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

### Desktop · 1440 × 1080

Diálogo branco central sobre o painel escurecido, título e fechar no topo, campo e ações no rodapé.

### Mobile · 390 × 844

Diálogo central com margens laterais. Empilhar CTA de confirmação e Cancelar e permitir rolagem se o teclado ocupar a tela.

### Elementos do estado

- Diálogo branco sobre painel escurecido
- Título, instrução, campo Código da turma, fechar, cancelar e confirmar
- Desktop com ações em linha; mobile empilha ações

## Aceite visual

- [ ] Conferir a composição nos tamanhos dos dois PNGs com dados equivalentes. Quando o print terminar antes da última ação, rolar até ela e verificar que o menu não a cobre.
- [ ] Abrir e cancelar por Escape. Confirmar foco inicial no código e retorno de foco.
