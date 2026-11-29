# Plano · turma-ds

**Objetivo.** Cada linha conserva seu prazo e estado; destino usa os IDs corretos.

**Rota.** `/turma/:classId`.

**Arquivos.** `src/components/Campus.jsx` (ClassPage e ActivityList) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/turma-ds%20%C2%B7%20Desenvolvimento%20de%20Sistemas.png) · [Mobile](../../initialDocs/M/turma-ds%20%C2%B7%20Desenvolvimento%20de%20Sistemas.png) · [Base compartilhada](./README.md) · [Tela base](./turma-aluno.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Aluno matriculado em Desenvolvimento de Sistemas, com várias atividades.
- [ ] Reproduzir o cenário antes da mudança. Abrir /turma/ds na demo e acionar a segunda linha. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Reusar o detalhe do aluno e conferir layout com títulos longos e múltiplos estados usando dados de teste.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

### Desktop · 1440 × 1080

Cartão Atividades com múltiplas linhas separadas, prazo sob o título e badge no lado direito.

### Mobile · 390 × 844

Metadados e badge quebram dentro da linha, e as atividades continuam distinguíveis por separadores.

### Elementos do estado

- Mesmo detalhe do aluno para outra turma
- Mostrar múltiplas linhas com estados diferentes e separadores

## Aceite visual

- [ ] Conferir a composição nos tamanhos dos dois PNGs com dados equivalentes. Quando o print terminar antes da última ação, rolar até ela e verificar que o menu não a cobre.
- [ ] Abrir a segunda atividade e conferir que seu prazo e estado pertencem ao item correto.
