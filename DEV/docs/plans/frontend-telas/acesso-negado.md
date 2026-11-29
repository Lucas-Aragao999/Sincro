# Plano · acesso-negado

**Objetivo.** 403 sem nomes nem conteúdo do recurso; retorno ao painel do papel atual.

**Rota.** `/painel-professor, /create-activity, /agenda e detalhes restritos`.

**Arquivos.** `src/components/Campus.jsx` (Campus e Message) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/acesso-negado%20%C2%B7%20Acesso%20negado.png) · [Mobile](../../initialDocs/M/acesso-negado%20%C2%B7%20Acesso%20negado.png) · [Base compartilhada](./README.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Aluno acessando publicação e usuário sem vínculo acessando recurso alheio.
- [ ] Reproduzir o cenário antes da mudança. Abrir links diretamente e acionar o CTA de saída. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Dar variante de acesso ao Message e ligar à autorização do servidor; preservar resposta genérica quando o contrato ocultar a existência do recurso.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

- Identificador 403 e cartão com escudo
- Título sobre outra turma e explicação sem vazar dados
- CTA leva às próprias turmas

## Aceite visual

- [ ] Comparar com os PNGs em 1440 e 390 px usando dados equivalentes. Conferir os elementos acima, foco visível e acesso à última ação com teclado.
