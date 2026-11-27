# Frontend 02 — Turmas e publicação

Depende da navegação e sessão do plano 01 e dos contratos dos módulos 05 e 06. Usar os PNGs correspondentes em initialDocs/D e initialDocs/M e os cartões e campos em initialDocs/Sincro.

- [ ] Em Homescreen.jsx e HomeScreen.css, ligar lista, busca local pelos nomes e ingresso por código à API. Exibir contadores derivados dos dados, distinguir falha de lista vazia e manter o código ao reabrir o erro. Após ingresso, atualizar a lista e oferecer acesso à turma.
- [ ] Em TeacherDashboard.jsx e TeacherDashboard.css, ligar lista de turmas próprias à API. Criar turma com nome, bloquear envio duplicado enquanto processa e navegar ao detalhe após confirmação.
- [ ] Em ClassDetail.jsx e ClassDetail.css, mostrar atividades da turma e dados permitidos por papel. Exibir código e ação Copiar para professor responsável, com confirmação apenas após sucesso. Com turma vazia, mostrar a ação correspondente ao papel.
- [ ] Em CreateActivity.jsx e CreateActivity.css, receber o ID da turma pela navegação e validar título, instruções, data e hora no horário de São Paulo. Preservar valores em erro. Ao publicar, voltar ao detalhe com a atividade atualizada e mensagem de sucesso.

Aceite por imagem: turmas-aluno, turmas-professor, lista-carregando, lista-erro, lista-vazia, professor-sem-turmas, ingressar, codigo-invalido, matricula-existente, ingresso-confirmado, criar-turma, turma-criada, turma-nova, turma-ds, turma-aluno, turma-professor, turma-sem-atividades, codigo-copiado, publicar, publicacao-invalida, publicacao-erro, publicacao-carregando e atividade-publicada. Validar que matrícula e publicação persistem após recarregar e que professor só publica na própria turma.
