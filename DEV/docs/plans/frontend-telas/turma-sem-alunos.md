# Plano · turma-sem-alunos

**Objetivo.** Orientação de ingresso aparece, sem linhas, e copia código da turma correta.

**Rota.** `/atividade/:classId/:activityId`.

**Arquivos.** `src/components/Campus.jsx` (Activity, variante professor) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/turma-sem-alunos%20%C2%B7%20Acompanhar%20entregas.png) · [Mobile](../../initialDocs/M/turma-sem-alunos%20%C2%B7%20Acompanhar%20entregas.png) · [Base compartilhada](./README.md) · [Tela base](./acompanhar.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Atividade existente em turma sem matrículas.
- [ ] Reproduzir o cenário antes da mudança. Abrir acompanhamento e copiar código pelo vazio. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Dar tratamento próprio ao zero de matriculados e reutilizar o comportamento de cópia do detalhe.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

### Desktop · 1440 × 1080

Cartão vazio no lugar das linhas, com ícone de pessoas, orientação, código e botão de cópia.

### Mobile · 390 × 844

Organizar texto, código e ação na mesma coluna com espaço para quebra.

### Elementos do estado

- Cartão vazio com ícone de pessoas e orientação
- Mostrar código de ingresso e CTA Copiar código

## Aceite visual

- [ ] Conferir a composição nos tamanhos dos dois PNGs com dados equivalentes. Quando o print terminar antes da última ação, rolar até ela e verificar que o menu não a cobre.
- [ ] Acionar Copiar código e confirmar que o valor é o da turma da atividade.
