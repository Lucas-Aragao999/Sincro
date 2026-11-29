# Plano · professor-sem-turmas

**Objetivo.** Abre diálogo de criação e mantém contexto do painel.

**Rota.** `/painel-professor`.

**Arquivos.** `src/components/Campus.jsx` (Classes, variante professor) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/professor-sem-turmas%20%C2%B7%20Lista%20vazia.png) · [Mobile](../../initialDocs/M/professor-sem-turmas%20%C2%B7%20Lista%20vazia.png) · [Base compartilhada](./README.md) · [Tela base](./turmas-professor.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Consulta bem-sucedida com zero turmas próprias.
- [ ] Reproduzir o cenário antes da mudança. Acionar Criar turma pelo cartão vazio. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Renderizar estado de primeira turma com mesma ação usada no cabeçalho.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

### Desktop · 1440 × 1080

Cabeçalho Minhas turmas com Criar turma e cartão de primeira turma logo abaixo.

### Mobile · 390 × 844

Título e CTA no início da coluna, seguidos do cartão de primeira turma com ícone de livro.

### Elementos do estado

- Cabeçalho Minhas turmas com Criar turma
- Cartão vazio de primeira turma com ícone de livro e CTA de criação

## Aceite visual

- [ ] Conferir a composição nos tamanhos dos dois PNGs com dados equivalentes. Quando o print terminar antes da última ação, rolar até ela e verificar que o menu não a cobre.
- [ ] Conferir que ambos os CTAs abrem a criação e que cancelar retorna ao gatilho usado.
