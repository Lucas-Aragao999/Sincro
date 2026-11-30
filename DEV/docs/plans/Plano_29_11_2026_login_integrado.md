# Login integrado de aluno e professor

Entregar sessão persistida em PostgreSQL, com autenticação e revogação no servidor. Usar React e Vite no frontend e Node.js, Express e pg no backend.

- [ ] Criar `server/` e `db/` com conexão por ambiente, migração de usuários e sessões e seed explícito de demonstração.
- [ ] Cobrir validação, login, sessão, expiração e logout com testes da API. Aplicar hash scrypt às senhas, hash aos tokens, cookie HttpOnly e validação de origem.
- [ ] Ligar `Campus.jsx` à API pela mesma origem com proxy do Vite. Derivar o painel do papel retornado e distinguir visitante anônimo de sessão expirada.
- [ ] Validar lint, build, testes da API e entrada, recarga e saída no Chromium com PostgreSQL.

Turmas, atividades e entregas continuam com dados locais até seus respectivos fluxos serem integrados. Para reverter, restaurar os scripts e a integração anterior sem excluir dados do banco.
