<!-- Este arquivo define dados, propriedade, ciclos de vida e integrações externas do projeto. -->

# Dados e integrações

| Entidade | Campos principais e restrições |
| --- | --- |
| Usuário | ID, nome de exibição, e-mail único normalizado, hash de senha, papel aluno ou professor |
| Turma | ID, nome, professor responsável e código de ingresso único |
| Matrícula | Turma e aluno, com combinação única |
| Atividade | ID, turma, título, instruções e prazo com fuso no banco |
| Entrega | Atividade, aluno, texto e data de envio, com combinação única |
| Sessão | Hash do identificador aleatório, usuário e expiração |

Usar chaves estrangeiras e gerar o estado da atividade a partir do prazo e da entrega. Armazenar instantes com fuso e exibir no horário de São Paulo. Aplicar migrações antes da versão que as usa e testar seed e restauração em banco separado.

O único serviço externo necessário à aplicação, além da hospedagem, é PostgreSQL. O seed cria contas, turmas, atividades e entregas fictícias. Antes da avaliação, exportar uma cópia em local de acesso restrito e definir com a equipe quando apagar o ambiente de demonstração.
