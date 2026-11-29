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

- Saudação e descrição com CTA Entrar em turma
- Três indicadores de turmas, atividades a entregar e entregues
- Busca ao lado de Minhas turmas
- Cartões com capa lilás, semestre, disciplina, docente, avatar, rodapé de atividade e pendência
- Desktop em duas colunas com Sua semana e Próximas entregas à direita; mobile em uma coluna com indicadores lado a lado

## Aceite visual

- [ ] Comparar com os PNGs em 1440 e 390 px usando dados equivalentes. Conferir os elementos acima, foco visível e acesso à última ação com teclado.
