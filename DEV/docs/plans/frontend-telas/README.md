# Planos de frontend por tela e estado

Este índice guia a implementação dos 48 pares de referências desktop e mobile. Dentro de cada seção, implemente primeiro a tela principal e depois suas variantes na mesma rota.

Cada plano descreve a composição em desktop e mobile, o cenário para reproduzir o estado e o resultado esperado. As dimensões indicadas nos títulos são as dos PNGs. As medidas internas, quando indicadas, são estimativas. Quando o print termina antes do conteúdo, use a ordem prevista no plano e confira a rolagem até a última ação.

`src/App.jsx` monta `Campus`. As telas ativas estão em `src/components/Campus.jsx` e usam `src/assets/Campus.css`. A demonstração guarda sessão em `sessionStorage` e dados em `localStorage`.

## Execução e dependências

- Use `npm run dev` para reproduzir os cenários. Ao fechar um grupo de telas, execute `npm run lint` e `npm run build`.
- Sessão real depende do módulo 03. Turmas, publicação, entrega e agenda dependem dos módulos 05 a 08. Use os contratos definidos nos módulos responsáveis.
- Para estados de espera e falha, controle a resposta da operação no ambiente de teste. A validação de sessão, permissões e persistência entre navegadores requer o backend.
- Ao validar a agenda, inclua um prazo às 02h30 UTC que ainda pertence ao dia anterior em São Paulo. Confira o mesmo dia na marcação do calendário e na lista.

## Base compartilhada

- Usar Identidade e Sincro para marca, cartões, campos, ícones, calendário e badges com texto.
- Desktop: sidebar branca com marca, escola, navegação ativa lilás, bloco inferior e usuário. Cabeçalho com trilha e perfil. Fundo claro, cartões brancos, bordas frias, títulos roxo escuro.
- Mobile: cabeçalho com marca, avatar e saída; navegação inferior com ícones, rótulos e área segura. Reservar espaço após o último bloco.
- Diálogos compartilham fundo escurecido, foco inicial, Escape, devolução do foco e rolagem interna. Feedback verde, rosa e lilás com ícone e texto.
- React Bits pode realçar a entrada do painel da landing sem alterar o layout. Honrar movimento reduzido.
- Comparar a 1440 e 390 px lado a lado com dados equivalentes. Conferir também largura intermediária, hierarquia, alinhamento, contraste, teclado e rolagem.

## Entrada

- [inicio](./inicio.md)

## Login

- [login](./login.md)
- [login-professor](./login-professor.md)
- [login-invalido](./login-invalido.md)
- [login-incorreto](./login-incorreto.md)
- [login-carregando](./login-carregando.md)
- [senha-visivel](./senha-visivel.md)
- [sessao-expirada](./sessao-expirada.md)

## Painéis

- [turmas-aluno](./turmas-aluno.md)
- [turmas-professor](./turmas-professor.md)
- [lista-carregando](./lista-carregando.md)
- [lista-erro](./lista-erro.md)
- [lista-vazia](./lista-vazia.md)
- [professor-sem-turmas](./professor-sem-turmas.md)
- [ingressar](./ingressar.md)
- [codigo-invalido](./codigo-invalido.md)
- [matricula-existente](./matricula-existente.md)
- [ingresso-confirmado](./ingresso-confirmado.md)
- [criar-turma](./criar-turma.md)

## Turma

- [turma-aluno](./turma-aluno.md)
- [turma-ds](./turma-ds.md)
- [turma-professor](./turma-professor.md)
- [turma-nova](./turma-nova.md)
- [turma-sem-atividades](./turma-sem-atividades.md)
- [turma-criada](./turma-criada.md)
- [codigo-copiado](./codigo-copiado.md)
- [atividade-publicada](./atividade-publicada.md)

## Publicação

- [publicar](./publicar.md)
- [publicacao-invalida](./publicacao-invalida.md)
- [publicacao-erro](./publicacao-erro.md)
- [publicacao-carregando](./publicacao-carregando.md)

## Atividade do aluno

- [atividade-aluno](./atividade-aluno.md)
- [atividade-atrasada](./atividade-atrasada.md)
- [entrega-vazia](./entrega-vazia.md)
- [entrega-carregando](./entrega-carregando.md)
- [entrega-erro](./entrega-erro.md)
- [entrega-salva](./entrega-salva.md)

## Acompanhamento

- [acompanhar](./acompanhar.md)
- [atividade-sem-entregas](./atividade-sem-entregas.md)
- [turma-sem-alunos](./turma-sem-alunos.md)
- [ver-entrega](./ver-entrega.md)

## Agenda

- [agenda](./agenda.md)
- [agenda-varios-prazos](./agenda-varios-prazos.md)
- [agenda-vazia](./agenda-vazia.md)

## Conta e erros

- [perfil](./perfil.md)
- [configuracoes](./configuracoes.md)
- [acesso-negado](./acesso-negado.md)
- [pagina-inexistente](./pagina-inexistente.md)

