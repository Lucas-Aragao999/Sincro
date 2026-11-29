# Plano · publicacao-invalida

**Objetivo.** Mensagens individuais, foco no primeiro erro e valores válidos preservados.

**Rota.** `/create-activity?turma=:classId`.

**Arquivos.** `src/components/Campus.jsx` (Publish) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/publicacao-invalida%20%C2%B7%20Publicar%20atividade.png) · [Mobile](../../initialDocs/M/publicacao-invalida%20%C2%B7%20Publicar%20atividade.png) · [Base compartilhada](./README.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Turma selecionada com título em branco e prazo incompleto.
- [ ] Reproduzir o cenário antes da mudança. Enviar, corrigir os campos e reenviar. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Trocar erro genérico por validação de turma, título, instruções, data e hora; bloquear envio local inválido.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

- Destacar título, instruções e data ausentes junto aos campos
- Manter turma e valores válidos

## Aceite visual

- [ ] Comparar com os PNGs em 1440 e 390 px usando dados equivalentes. Conferir os elementos acima, foco visível e acesso à última ação com teclado.
