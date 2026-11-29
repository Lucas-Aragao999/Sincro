# Plano · entrega-salva

**Objetivo.** Entregue, texto e horário persistidos com quebras; volta à turma correta.

**Rota.** `/atividade/:classId/:activityId`.

**Arquivos.** `src/components/Campus.jsx` (Activity, variante aluno) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/entrega-salva%20%C2%B7%20Atividade%20entregue.png) · [Mobile](../../initialDocs/M/entrega-salva%20%C2%B7%20Atividade%20entregue.png) · [Base compartilhada](./README.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Entrega confirmada com texto de múltiplas linhas.
- [ ] Reproduzir o cenário antes da mudança. Enviar, recarregar e voltar à turma. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Exibir painel de leitura a partir da entrega persistida e reservar o aviso de sucesso para o envio que acabou de ocorrer.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

- Badge Entregue e banner verde no topo
- Substituir edição por painel de leitura do texto e horário de envio
- Botão Voltar para a turma; confirmar após recarga

## Aceite visual

- [ ] Comparar com os PNGs em 1440 e 390 px usando dados equivalentes. Conferir os elementos acima, foco visível e acesso à última ação com teclado.
