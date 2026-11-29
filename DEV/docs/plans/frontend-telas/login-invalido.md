# Plano · login-invalido

**Objetivo.** Foco vai ao e-mail, erros aparecem junto aos campos e nenhuma requisição sai.

**Rota.** `/login`.

**Arquivos.** `src/components/Campus.jsx` (Login) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/login-invalido%20%C2%B7%20Login.png) · [Mobile](../../initialDocs/M/login-invalido%20%C2%B7%20Login.png) · [Base compartilhada](./README.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. E-mail malformado e senha vazia.
- [ ] Reproduzir o cenário antes da mudança. Enviar os dois campos inválidos e depois corrigir um. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Separar erros por campo e ligar descrições e aria-invalid; tornar a validação testável sem depender do balão nativo.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

- Bordas vermelhas no e-mail inválido e senha ausente
- Mensagens específicas abaixo de cada campo
- Mover foco ao primeiro erro

## Aceite visual

- [ ] Comparar com os PNGs em 1440 e 390 px usando dados equivalentes. Conferir os elementos acima, foco visível e acesso à última ação com teclado.
