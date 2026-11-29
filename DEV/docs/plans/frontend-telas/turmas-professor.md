# Plano · turmas-professor

**Objetivo.** Só aparecem dados próprios e cada contador corresponde aos registros do professor.

**Rota.** `/painel-professor`.

**Arquivos.** `src/components/Campus.jsx` (Classes, variante professor) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/turmas-professor%20%C2%B7%20Painel%20do%20professor.png) · [Mobile](../../initialDocs/M/turmas-professor%20%C2%B7%20Painel%20do%20professor.png) · [Base compartilhada](./README.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Professor com turma própria, publicações e entregas.
- [ ] Reproduzir o cenário antes da mudança. Buscar turma, abrir cartão e acionar Criar turma. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Aplicar o layout do painel e derivar indicadores de turmas, publicações e entregas dos dados autorizados.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

- Saudação e CTA Criar turma
- Três indicadores de turmas, publicações e entregas recebidas
- Busca e cartões das próprias turmas
- Desktop com calendário e prazos à direita; mobile com cartões empilhados e menu Atividades

## Aceite visual

- [ ] Comparar com os PNGs em 1440 e 390 px usando dados equivalentes. Conferir os elementos acima, foco visível e acesso à última ação com teclado.
