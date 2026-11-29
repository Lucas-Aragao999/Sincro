# Plano · publicacao-carregando

**Objetivo.** Um único envio; CTA Publicando… e campos preservados.

**Rota.** `/create-activity?turma=:classId`.

**Arquivos.** `src/components/Campus.jsx` (Publish) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/publicacao-carregando%20%C2%B7%20Publicar%20atividade.png) · [Mobile](../../initialDocs/M/publicacao-carregando%20%C2%B7%20Publicar%20atividade.png) · [Base compartilhada](./README.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Publicação válida com resposta retida.
- [ ] Reproduzir o cenário antes da mudança. Clicar duas vezes e pressionar Enter antes da resposta. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Usar estado pendente para bloquear submissão concorrente e anunciar andamento.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

- CTA Publicando… com reserva de espaço
- Bloquear operação concorrente e preservar o formulário

## Aceite visual

- [ ] Comparar com os PNGs em 1440 e 390 px usando dados equivalentes. Conferir os elementos acima, foco visível e acesso à última ação com teclado.
