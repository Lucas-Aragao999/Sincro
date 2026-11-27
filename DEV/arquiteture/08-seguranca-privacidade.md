<!-- Este arquivo define ameaças, controles de segurança, privacidade e conformidade do projeto. -->

# Segurança e privacidade

- Senhas com hash scrypt e salt aleatório. Sessão com cookie HttpOnly, Secure em produção e SameSite, prazo de expiração e revogação no logout.
- Aplicar limite em tentativas de login e ingresso por código. Validar origem nas requisições que alteram dados, usar HTTPS e parametrizar todas as consultas.
- Servidor verifica usuário, papel e vínculo em cada operação. Uma rota protegida só retorna dados da turma autorizada e o aluno só vê sua própria entrega.
- Segredos no ambiente do servidor. Logs sem senhas, cookies, códigos de turma ou conteúdo de entregas. Banco acessível apenas ao backend e à operação autorizada.
- Usar dados fictícios na avaliação online. Para uso com dados reais, alinhar com a escola quem pode acessar, por quanto tempo guardar e como excluir os dados.
- Se houver exposição, restringir o acesso, revogar sessões, rotacionar os segredos afetados e comunicar a equipe responsável.
