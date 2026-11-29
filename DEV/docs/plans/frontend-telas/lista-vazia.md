# Plano · lista-vazia

**Objetivo.** Orientação sobre código aparece e CTA abre o formulário de ingresso.

**Rota.** `/home`.

**Arquivos.** `src/components/Campus.jsx` (Classes, variante aluno) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/lista-vazia%20%C2%B7%20Lista%20vazia.png) · [Mobile](../../initialDocs/M/lista-vazia%20%C2%B7%20Lista%20vazia.png) · [Base compartilhada](./README.md) · [Tela base](./turmas-aluno.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Consulta bem-sucedida com zero matrículas.
- [ ] Reproduzir o cenário antes da mudança. Abrir painel e acionar o CTA do cartão. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Separar primeiro acesso sem turmas da busca sem resultados; conectar CTA ao diálogo existente.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

### Desktop · 1440 × 1080

Card branco de primeira matrícula, com ícone de livro e CTA dentro do cartão.

### Mobile · 390 × 844

Vazio abaixo da saudação e da ação principal. Empilhar orientação e CTA no card.

### Elementos do estado

- Cartão de primeira turma com ícone de livro e CTA Entrar em turma
- Explicar que o aluno precisa do código do professor

## Aceite visual

- [ ] Conferir a composição nos tamanhos dos dois PNGs com dados equivalentes. Quando o print terminar antes da última ação, rolar até ela e verificar que o menu não a cobre.
- [ ] Conferir instrução sobre o código. O CTA abre o mesmo diálogo do cabeçalho.
