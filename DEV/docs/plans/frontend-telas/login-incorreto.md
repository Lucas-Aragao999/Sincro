# Plano · login-incorreto

**Objetivo.** Mensagem genérica, e-mail preservado, correção possível e nenhuma sessão criada.

**Rota.** `/login`.

**Arquivos.** `src/components/Campus.jsx` (Login) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/login-incorreto%20%C2%B7%20Login.png) · [Mobile](../../initialDocs/M/login-incorreto%20%C2%B7%20Login.png) · [Base compartilhada](./README.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. E-mail válido com senha incorreta.
- [ ] Reproduzir o cenário antes da mudança. Enviar e depois corrigir a senha. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Mapear rejeição de credenciais para o alerta do formulário sem revelar se a conta existe.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

- Banner rosa com ícone e erro genérico acima do CTA
- Preservar e-mail para corrigir e tentar novamente

## Aceite visual

- [ ] Comparar com os PNGs em 1440 e 390 px usando dados equivalentes. Conferir os elementos acima, foco visível e acesso à última ação com teclado.
