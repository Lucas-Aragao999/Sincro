<!-- Este arquivo define a estratégia de qualidade, testes e gates verificáveis do projeto. -->

# Qualidade e testes

| Verificação | Critério para liberar |
| --- | --- |
| Unitários | Regras de prazo, estados e validação de entrada passam |
| Integração | Migrações em banco vazio, login, logout e persistência passam |
| Autorização | Anônimo não acessa rotas privadas, aluno não publica e outra turma não expõe dados |
| Ponta a ponta | Professor cria turma e atividade, aluno entra, vê prazo e entrega, professor confere |
| Interface | Fluxo principal em Chromium desktop e viewport móvel, com teclado e foco visível |
| Operação | Deploy HTTPS, recarga por link direto e contas fictícias funcionam fora da máquina local |

A entrega fica pronta após lint, testes e build passarem, os fluxos serem conferidos na URL pública e o README cumprir o checklist de requisitos. Registrar a URL e o resultado da última validação.

## Ordem até a entrega

1. Sessão, migrações, seed e deploy inicial.
2. Turmas, ingresso, atividades, entregas e agenda.
3. Revisão de permissões, navegação móvel e documentação da avaliação.
