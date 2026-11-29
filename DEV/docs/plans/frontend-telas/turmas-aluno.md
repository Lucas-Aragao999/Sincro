# Plano · turmas-aluno

**Objetivo.** Busca afeta cartões, contagens continuam baseadas no total e links abrem os recursos certos.

**Rota.** `/home`.

**Arquivos.** `src/components/Campus.jsx` (Classes, variante aluno) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/turmas-aluno%20%C2%B7%20Minhas%20turmas.png) · [Mobile](../../initialDocs/M/turmas-aluno%20%C2%B7%20Minhas%20turmas.png) · [Base compartilhada](./README.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Aluno com duas matrículas e atividades nos três estados.
- [ ] Reproduzir o cenário antes da mudança. Buscar pelo nome, limpar a busca, abrir cartão e próximo prazo. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Derivar indicadores e próximos prazos dos registros visíveis, reutilizando status e o formato de prazo.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

### Desktop · 1440 × 1080

Saudação e ação no topo, três indicadores em linha e busca ao lado de Minhas turmas. Cartões à esquerda, calendário e prazos à direita.

### Mobile · 390 × 844

Ação abaixo da saudação, três indicadores compactos lado a lado e cartões em uma coluna acima do menu inferior.

### Elementos do estado

- Saudação e descrição com CTA Entrar em turma
- Três indicadores de turmas, atividades a entregar e entregues
- Busca ao lado de Minhas turmas
- Cartões com capa lilás, semestre, disciplina, docente, avatar, rodapé de atividade e pendência
- Desktop em duas colunas com Sua semana e Próximas entregas à direita; mobile em uma coluna com indicadores lado a lado

## Aceite visual

- [ ] Conferir a composição nos tamanhos dos dois PNGs com dados equivalentes. Quando o print terminar antes da última ação, rolar até ela e verificar que o menu não a cobre.
- [ ] Buscar e limpar a busca. Conferir capa lilás, docente, rodapé de contagens e destinos dos cartões.
