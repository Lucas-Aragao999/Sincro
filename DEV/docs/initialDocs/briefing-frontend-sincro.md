# Sincro | Briefing de frontend para design

O Sincro organiza turmas, atividades, prazos e entregas da Etec Bento Quirino. A primeira versão tem dois perfis: aluno e professor. Desenhe as telas abaixo em português do Brasil, para desktop e celular. Use os prints enviados junto com este brief como referência de identidade visual, especialmente para cores, tipografia, ícones e componentes.

## Fluxo que precisa funcionar na demonstração

Professor entra → cria turma → copia código → publica atividade. Aluno entra → usa o código → encontra a atividade na turma e na agenda → envia texto. Professor abre a atividade e confere a entrega. O aluno volta à atividade e vê o texto enviado e o horário.

## Telas e features

| Feature | Quem usa | O que desenhar |
| --- | --- | --- |
| Página inicial pública | Visitante | Apresentação curta do Sincro, o que cada perfil consegue fazer e botão **Entrar**. |
| Login e sessão | Ambos | E-mail, senha, mostrar/ocultar senha e botão **Entrar**. Mostrar campos inválidos, credenciais incorretas, envio em andamento e sessão expirada. Abrir o painel do perfil autenticado. |
| Navegação | Ambos | Identidade do Sincro, seção atual, identificação do usuário e ação **Sair**. Aluno tem Turmas e Agenda. Professor tem acesso às suas turmas e à criação de atividades dentro delas. |
| Minhas turmas | Aluno | Lista de turmas com nome e professor. Ação **Entrar em turma** abre campo para o código. Prever lista vazia, código inválido, matrícula já existente e confirmação de ingresso. |
| Painel do professor | Professor | Lista das próprias turmas e ação **Criar turma**. Formulário com nome. Após salvar, mostrar o código de ingresso com ação **Copiar** e feedback de cópia. |
| Detalhe da turma | Ambos | Nome da turma e lista de atividades com título e prazo. Aluno vê seu estado em cada atividade. Professor vê código de ingresso e ação **Nova atividade**. Prever turma sem atividades. |
| Publicar atividade | Professor | Formulário com título, instruções, data e hora limite. Indicar a turma de destino, validar campos, exibir erro de publicação e voltar ao detalhe da turma após sucesso. |
| Detalhe da atividade e envio | Aluno | Mostrar turma, título, instruções, prazo e estado. Campo de texto e botão **Enviar entrega**. Depois do envio, mostrar texto e horário persistidos, inclusive ao voltar à tela. Prever campo vazio, falha de envio com texto preservado e atividade atrasada que ainda aceita entrega. |
| Acompanhar entregas | Professor | No detalhe da atividade, listar alunos matriculados e estado de cada um. Abrir o texto e horário de uma entrega. Prever turma sem alunos e atividade sem entregas. |
| Agenda e pendências | Aluno | Organizar atividades por data, mostrando turma, título, horário e estado. Clique abre a atividade. Prever dia sem prazos. A lista precisa funcionar em tela pequena, mesmo quando houver várias atividades no dia. |

## Estados e regras visuais

- **Pendente** se ainda falta enviar e o prazo não passou. **Atrasada** se o prazo passou sem envio. **Entregue** após o envio. Use rótulos com texto, sem depender só da cor.
- Uma entrega por aluno e atividade. O MVP prevê envio em texto e visualização posterior. Exiba data e hora no horário de São Paulo.
- Em listas e formulários, desenhe carregamento, vazio, erro com opção de tentar novamente e confirmação quando houver mudança. Diferencie acesso negado de página inexistente.
- Inclua foco visível, rótulos de campo, mensagens próximas ao erro e botões legíveis e fáceis de acionar no celular.
- Perfil e Configurações existem no protótipo e têm prioridade secundária. Cadastro aberto, recuperação de senha, upload, notas, chat e notificações externas ficam fora do fluxo de avaliação.

## O que esperamos do design

Entregar frames desktop e mobile do fluxo principal, mais os estados de erro, vazio e sucesso que afetam esse percurso. Mostrar como os usuários mudam de tela e quais componentes são compartilhados entre os perfis, como navegação, cartões, badges, formulários e listas. Use nomes e turmas fictícios e as referências visuais dos prints.

## Ordem de implementação do frontend

1. Navegação por perfil e login, usando a base do protótipo.
2. Minhas turmas, ingresso por código, painel do professor e detalhe da turma.
3. Publicação e detalhe de atividade, envio e acompanhamento de entregas.
4. Agenda, estados transversais e revisão em celular e desktop.
