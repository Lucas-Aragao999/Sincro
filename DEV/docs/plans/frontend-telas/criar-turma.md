# Plano · criar-turma

**Objetivo.** Vazio não cria nada; envio válido cria uma única turma e abre o detalhe.

**Rota.** `/painel-professor`.

**Arquivos.** `src/components/Campus.jsx` (Classes, formulário professor) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/criar-turma%20%C2%B7%20Painel%20do%20professor.png) · [Mobile](../../initialDocs/M/criar-turma%20%C2%B7%20Painel%20do%20professor.png) · [Base compartilhada](./README.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Professor autenticado.
- [ ] Reproduzir o cenário antes da mudança. Enviar nome vazio, corrigir e clicar duas vezes durante a criação. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Usar diálogo com nome obrigatório e bloquear reenvio durante a gravação; encaminhar ID criado ao detalhe.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

- Diálogo sobre o painel do professor com nome obrigatório
- Fechar, cancelar e criar; ações empilhadas no celular
- Após sucesso abrir turma e mostrar confirmação

## Aceite visual

- [ ] Comparar com os PNGs em 1440 e 390 px usando dados equivalentes. Conferir os elementos acima, foco visível e acesso à última ação com teclado.
