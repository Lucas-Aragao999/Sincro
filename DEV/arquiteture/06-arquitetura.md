<!-- Este arquivo define a arquitetura, os limites e os contratos do sistema antes da implementação. -->

# Arquitetura

O navegador carrega o frontend React e chama a API JSON em `/api` na mesma origem. Um serviço Node entrega o build e atende a API. Somente o backend acessa PostgreSQL. No desenvolvimento, o Vite encaminha `/api` ao backend.

| Área | Interface prevista |
| --- | --- |
| Sessão | Login, consulta de sessão e logout em /api/auth |
| Turmas | Listagem, criação, detalhe e matrícula por código em /api/turmas |
| Atividades | Listagem e criação por turma, detalhe e entrega por atividade |
| Agenda | Consulta derivada dos prazos das atividades visíveis ao usuário |

O servidor autentica, valida a entrada, confere papel e vínculo com a turma e só então consulta ou altera dados. Matrículas e entregas usam restrições de unicidade no banco. Respostas apresentam erros de validação e de acesso sem expor detalhes internos. O fallback do React atende páginas fora de /api para permitir recarregar links diretos.
