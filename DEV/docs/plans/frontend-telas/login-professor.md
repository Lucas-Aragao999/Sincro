# Plano · login-professor

**Objetivo.** Troca de variante conserva foco e não inicia sessão; autenticação válida abre /painel-professor.

**Rota.** `/login`.

**Arquivos.** `src/components/Campus.jsx` (Login e login) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/login-professor%20%C2%B7%20Login.png) · [Mobile](../../initialDocs/M/login-professor%20%C2%B7%20Login.png) · [Base compartilhada](./README.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Anônimo na variante professor.
- [ ] Reproduzir o cenário antes da mudança. Alternar perfil, preencher conta de professor e enviar. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Tratar variante como estado de apresentação; usar o papel retornado pela autenticação para redirecionar.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

- Alternar perfil de demonstração sem autenticar
- Atualizar exemplo de e-mail e CTA Entrar como professor
- Oferecer retorno ao perfil de aluno

## Aceite visual

- [ ] Comparar com os PNGs em 1440 e 390 px usando dados equivalentes. Conferir os elementos acima, foco visível e acesso à última ação com teclado.
