# Plano · login-invalido

**Objetivo.** Foco vai ao e-mail, erros aparecem junto aos campos e nenhuma requisição sai.

**Rota.** `/login`.

**Arquivos.** `src/components/Campus.jsx` (Login) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/login-invalido%20%C2%B7%20Login.png) · [Mobile](../../initialDocs/M/login-invalido%20%C2%B7%20Login.png) · [Base compartilhada](./README.md) · [Tela base](./login.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. E-mail malformado e senha vazia.
- [ ] Reproduzir o cenário antes da mudança. Enviar os dois campos inválidos e depois corrigir um. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Separar erros por campo e ligar descrições e aria-invalid; tornar a validação testável sem depender do balão nativo.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

### Desktop · 1440 × 1080

Dois campos com borda de erro e mensagens imediatamente abaixo. A coluna branca acomoda o aumento de altura mantendo o painel institucional.

### Mobile · 390 × 844

Mensagens entram no fluxo entre campo e rótulo seguinte, deslocando o CTA e o cartão para baixo.

### Elementos do estado

- Bordas vermelhas no e-mail inválido e senha ausente
- Mensagens específicas abaixo de cada campo
- Mover foco ao primeiro erro

## Aceite visual

- [ ] Conferir a composição nos tamanhos dos dois PNGs com dados equivalentes. Quando o print terminar antes da última ação, rolar até ela e verificar que o menu não a cobre.
- [ ] Comparar com login base. Erros ficam associados aos campos e nenhum texto sobrepõe o botão de visibilidade.
