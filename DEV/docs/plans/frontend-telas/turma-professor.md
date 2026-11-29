# Plano · turma-professor

**Objetivo.** Código visível, publicação tem turma preenchida e atividade abre acompanhamento.

**Rota.** `/turma/:classId`.

**Arquivos.** `src/components/Campus.jsx` (ClassPage e ActivityList) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/turma-professor%20%C2%B7%20Desenvolvimento%20de%20Sistemas.png) · [Mobile](../../initialDocs/M/turma-professor%20%C2%B7%20Desenvolvimento%20de%20Sistemas.png) · [Base compartilhada](./README.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Professor responsável com atividades publicadas.
- [ ] Reproduzir o cenário antes da mudança. Abrir publicação e voltar; abrir uma atividade da lista. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Montar cabeçalho de professor e ligar as ações ao ID do detalhe.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

### Desktop · 1440 × 1080

Cabeçalho com trilha, título e Nova atividade. Cartão de código acima do cartão Atividades, cópia alinhada no mesmo bloco.

### Mobile · 390 × 844

Botão Nova atividade abaixo do título. Código e ação de cópia continuam juntos no cartão.

### Elementos do estado

- Título, metadados e Nova atividade
- Cartão do código com botão Copiar código
- Listagem com links para acompanhamento; CTA abaixo do título no celular

## Aceite visual

- [ ] Conferir a composição nos tamanhos dos dois PNGs com dados equivalentes. Quando o print terminar antes da última ação, rolar até ela e verificar que o menu não a cobre.
- [ ] Confirmar que o clique em uma atividade abre o acompanhamento e que o código pertence à turma aberta.
