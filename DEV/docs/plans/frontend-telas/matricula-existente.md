# Plano · matricula-existente

**Objetivo.** Abre o detalhe autorizado e continua existindo uma única matrícula.

**Rota.** `/home`.

**Arquivos.** `src/components/Campus.jsx` (Classes, formulário de ingresso) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/matricula-existente%20%C2%B7%20Minhas%20turmas.png) · [Mobile](../../initialDocs/M/matricula-existente%20%C2%B7%20Minhas%20turmas.png) · [Base compartilhada](./README.md) · [Tela base](./ingressar.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Aluno já matriculado na turma do código.
- [ ] Reproduzir o cenário antes da mudança. Enviar o mesmo código e acionar Abrir minha turma. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Tratar o resultado de matrícula existente em separado; resolver destino por ID autorizado do contrato.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

### Desktop · 1440 × 1080

No diálogo, mostrar que o vínculo já existe e oferecer Abrir minha turma e Cancelar.

### Mobile · 390 × 844

Ações em coluna abaixo da mensagem. Manter fechar no canto superior.

### Elementos do estado

- Mostrar que o aluno já pertence à turma
- CTA Abrir minha turma navega para a turma encontrada
- Manter opção Cancelar

## Aceite visual

- [ ] Conferir a composição nos tamanhos dos dois PNGs com dados equivalentes. Quando o print terminar antes da última ação, rolar até ela e verificar que o menu não a cobre.
- [ ] Abrir a turma pelo CTA e confirmar que continua existindo uma única matrícula.
