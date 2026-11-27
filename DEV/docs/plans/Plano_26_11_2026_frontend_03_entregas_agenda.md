# Frontend 03 — Entregas, agenda e revisão

Depende do plano 02 e dos contratos dos módulos 07 e 08. Usar D/M e os componentes de atividade, calendário e badges em initialDocs/Sincro.

- [ ] Em ActivityScreen.jsx e ActivityScreen.css, exibir título, instruções, turma, prazo e estado do aluno. Envio aceita texto não vazio, bloqueia cliques repetidos durante a requisição e preserva o rascunho em falha. Atividade atrasada continua aceitando envio. Após sucesso ou recarga, mostrar texto e horário persistidos.
- [ ] No detalhe da atividade do professor, listar matriculados e estados vindos da API. Abrir a entrega selecionada com texto e horário. Distinguir turma sem alunos de atividade com alunos e nenhuma entrega. Revisar restrições de acesso pelo servidor e respostas de erro na UI.
- [ ] Em Agenda.jsx e Agenda.css, ligar calendário e lista ao mesmo conjunto de atividades visíveis. Mostrar data selecionada, turma, hora e estado, com link ao detalhe. Navegar entre meses, mostrar vários prazos no mesmo dia e tratar lista vazia. Usar horário de São Paulo; rejeitar dependência das datas fixas dos exemplos.
- [ ] Reutilizar os prazos e contagens reais na home e remover imports de mockData das telas integradas, preservando exemplos que a landing ainda usar. Verificar Pendente, Atrasada e Entregue com texto além da cor.
- [ ] Rodar lint/build e validar no navegador desktop e mobile o fluxo professor cria e publica → aluno ingressa e entrega → professor confere. Validar foco, rolagem, sessão expirada, erros, recarga nas rotas e links na URL pública. Comparar layouts com D/M e registrar desvios.

Aceite por imagem: atividade-aluno, atividade-atrasada, entrega-vazia, entrega-erro, entrega-carregando, entrega-salva, acompanhar, ver-entrega, turma-sem-alunos, atividade-sem-entregas, agenda, agenda-vazia e agenda-varios-prazos.
