# Plano · publicacao-erro

**Objetivo.** Alerta no formulário, dados mantidos e só uma publicação ao final.

**Rota.** `/create-activity?turma=:classId`.

**Arquivos.** `src/components/Campus.jsx` (Publish) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/publicacao-erro%20%C2%B7%20Publicar%20atividade.png) · [Mobile](../../initialDocs/M/publicacao-erro%20%C2%B7%20Publicar%20atividade.png) · [Base compartilhada](./README.md) · [Tela base](./publicar.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Formulário válido com falha simulada de gravação.
- [ ] Reproduzir o cenário antes da mudança. Enviar, conferir valores e repetir com sucesso. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Tratar falha como estado de envio com nova tentativa, mantendo a confirmação condicionada à gravação.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

### Desktop · 1440 × 1080

Banner rosa dentro do card, depois dos campos e antes das ações.

### Mobile · 390 × 844

O banner quebra o texto sem encostar nas ações ou sobrepor o menu.

### Elementos do estado

- Banner rosa abaixo dos campos
- Preservar todos os valores e permitir nova tentativa

## Aceite visual

- [ ] Conferir a composição nos tamanhos dos dois PNGs com dados equivalentes. Quando o print terminar antes da última ação, rolar até ela e verificar que o menu não a cobre.
- [ ] Conferir preservação dos valores e nova tentativa no mesmo formulário.
