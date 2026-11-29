# Plano · codigo-copiado

**Objetivo.** Sucesso só após resolução; falha deixa seleção manual e não mantém banner de sucesso.

**Rota.** `/turma/:classId`.

**Arquivos.** `src/components/Campus.jsx` (ClassPage e copy) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/codigo-copiado%20%C2%B7%20Projeto%20Integrador%20%C2%B7%202%C2%BA%20A.png) · [Mobile](../../initialDocs/M/codigo-copiado%20%C2%B7%20Projeto%20Integrador%20%C2%B7%202%C2%BA%20A.png) · [Base compartilhada](./README.md) · [Tela base](./turma-professor.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Professor no detalhe com clipboard controlável.
- [ ] Reproduzir o cenário antes da mudança. Simular cópia bem-sucedida e falha em seguida. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Distinguir sucesso e falha da área de transferência no retorno de copy e anunciar o resultado.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

### Desktop · 1440 × 1080

Faixa verde entre cabeçalho e código. Botão Copiar continua no cartão.

### Mobile · 390 × 844

Faixa verde na largura do conteúdo e código legível abaixo.

### Elementos do estado

- Faixa verde entre cabeçalho e cartão de código
- Exibir após sucesso real da área de transferência

## Aceite visual

- [ ] Conferir a composição nos tamanhos dos dois PNGs com dados equivalentes. Quando o print terminar antes da última ação, rolar até ela e verificar que o menu não a cobre.
- [ ] Simular sucesso e falha do clipboard. A faixa de sucesso só aparece após a cópia.
