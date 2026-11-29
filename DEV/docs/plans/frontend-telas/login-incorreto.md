# Plano · login-incorreto

**Objetivo.** Mensagem genérica, e-mail preservado, correção possível e nenhuma sessão criada.

**Rota.** `/login`.

**Arquivos.** `src/components/Campus.jsx` (Login) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/login-incorreto%20%C2%B7%20Login.png) · [Mobile](../../initialDocs/M/login-incorreto%20%C2%B7%20Login.png) · [Base compartilhada](./README.md) · [Tela base](./login.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. E-mail válido com senha incorreta.
- [ ] Reproduzir o cenário antes da mudança. Enviar e depois corrigir a senha. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Mapear rejeição de credenciais para o alerta do formulário sem revelar se a conta existe.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

### Desktop · 1440 × 1080

Faixa rosa entre senha e CTA, alinhada à largura do formulário. O painel lilás conserva o texto institucional.

### Mobile · 390 × 844

Faixa rosa em toda a coluna antes do CTA. Permitir quebra da mensagem sem cortar o ícone.

### Elementos do estado

- Banner rosa com ícone e erro genérico acima do CTA
- Preservar e-mail para corrigir e tentar novamente

## Aceite visual

- [ ] Conferir a composição nos tamanhos dos dois PNGs com dados equivalentes. Quando o print terminar antes da última ação, rolar até ela e verificar que o menu não a cobre.
- [ ] Manter a mensagem genérica no banner e conferir que editar a senha não desloca o foco para fora do formulário.
