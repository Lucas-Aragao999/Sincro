# Plano · turma-criada

**Objetivo.** Código pertence à nova turma, foco fica no detalhe e recarga não reabre a confirmação.

**Rota.** `/turma/:classId`.

**Arquivos.** `src/components/Campus.jsx` (ClassPage e navegação de Classes) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/turma-criada%20%C2%B7%20Projeto%20Integrador%20%C2%B7%202%C2%BA%20A.png) · [Mobile](../../initialDocs/M/turma-criada%20%C2%B7%20Projeto%20Integrador%20%C2%B7%202%C2%BA%20A.png) · [Base compartilhada](./README.md) · [Tela base](./turma-nova.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Criação acabou de confirmar.
- [ ] Reproduzir o cenário antes da mudança. Abrir confirmação, copiar código e fechar com Escape. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Levar confirmação transitória ao detalhe usando navegação e reutilizar a ação de cópia.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

### Desktop · 1440 × 1080

Diálogo de confirmação sobre o detalhe escurecido. Faixa verde, código em destaque e ações de cópia e retorno.

### Mobile · 390 × 844

Diálogo com largura limitada pela coluna e ações empilhadas. Permitir rolagem interna se necessário.

### Elementos do estado

- Diálogo de sucesso sobre o detalhe da turma
- Faixa verde com nome, código em destaque, Copiar código e Ver minha turma
- Fechar devolve foco ao detalhe

## Aceite visual

- [ ] Conferir a composição nos tamanhos dos dois PNGs com dados equivalentes. Quando o print terminar antes da última ação, rolar até ela e verificar que o menu não a cobre.
- [ ] Conferir código do detalhe e do diálogo. Após fechar, manter o foco na turma criada.
