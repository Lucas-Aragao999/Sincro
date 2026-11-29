# Plano · publicar

**Objetivo.** Cancelamento volta à turma; envio resulta em atividade visível no detalhe.

**Rota.** `/create-activity?turma=:classId`.

**Arquivos.** `src/components/Campus.jsx` (Publish) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/publicar%20%C2%B7%20Publicar%20atividade.png) · [Mobile](../../initialDocs/M/publicar%20%C2%B7%20Publicar%20atividade.png) · [Base compartilhada](./README.md) · [Tela base](./turma-professor.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Professor vindo do detalhe da própria turma.
- [ ] Reproduzir o cenário antes da mudança. Preencher título, instruções, data e hora; cancelar e repetir com envio. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Separar data e hora em campos e converter o prazo no fuso de São Paulo antes de persistir; manter vínculo com turma selecionada.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

### Desktop · 1440 × 1080

Mostrar trilha e introdução antes do formulário. Card de dicas lilás à direita e data e hora no mesmo nível do formulário quando houver espaço.

### Mobile · 390 × 844

Empilhar os campos e manter Cancelar e Publicar acessíveis acima do menu inferior.

### Elementos do estado

- Trilha, título Um novo passo para a turma e introdução
- Cartão com turma de destino, título, instruções, data e horário em campos separados
- Cancelar volta à turma e Publicar confirma; dicas em cartão lilás lateral no desktop
- Mobile em coluna e ações alcançáveis acima da navegação

## Aceite visual

- [ ] Conferir a composição nos tamanhos dos dois PNGs com dados equivalentes. Quando o print terminar antes da última ação, rolar até ela e verificar que o menu não a cobre.
- [ ] Conferir turma inicial, rótulos de data e hora e destino de Cancelar.
