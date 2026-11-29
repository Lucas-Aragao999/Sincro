# Plano · login

**Objetivo.** Permitir que o aluno entre em `/home` e mantenha a sessão ao recarregar.

**Rota.** `/login`.

**Arquivos.** `src/components/Campus.jsx` (Login e login) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/login%20%C2%B7%20Login.png) · [Mobile](../../initialDocs/M/login%20%C2%B7%20Login.png) · [Base compartilhada](./README.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Anônimo com conta fictícia de aluno.
- [ ] Reproduzir o cenário antes da mudança. Preencher e enviar credenciais válidas. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Reorganizar o formulário em `Campus.Login`. Manter rótulos visíveis **E-mail institucional** e **Senha**, com preenchimento automático de usuário e senha atual. Usar o e-mail do print como referência visual e as credenciais da demonstração atual para testar o fluxo.
- [ ] Manter o envio por **Entrar como aluno** e por Enter no formulário. Fazer o olho do campo e **Mostrar senha** compartilharem o mesmo estado, sem submeter o formulário. Vincular **Usar perfil de professor** à variante de login e **Voltar para a página inicial** a `/`.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

As medidas são aproximadas e foram estimadas a partir dos prints.

### Desktop · 1440 × 1080

- Dividir a tela entre o painel lilás esquerdo, com cerca de 690 px, e a área branca do formulário. No painel, alinhar marca, texto e assinatura a 70 px da esquerda. Posicionar a marca perto de y≈48 e a assinatura **Sincro · Seu semestre em sintonia.** perto de y≈1022.
- Centralizar o bloco institucional na altura do painel. Abaixo de **ETEC BENTO QUIRINO**, compor **Mais espaço / para o que importa: / aprender.** em três linhas com título de aproximadamente 48 px. Usar **Organize a rotina, conecte a turma e acompanhe cada conquista.** como descrição em duas linhas.
- Centralizar a coluna do formulário na área branca. No print, ela tem 400 px de largura e começa perto de x≈865 e y≈220. O título **Entre no seu espaço** usa cerca de 32 px. Os campos têm 48 px de altura e cantos de aproximadamente 8 px. Posicionar o olho à direita, dentro do campo de senha.
- Usar CTA roxo de largura total e altura de aproximadamente 44 px. Abaixo, alinhar **Mostrar senha** à esquerda. O cartão de demonstração começa por volta de y≈659, tem cerca de 24 px de margem interna e contém o botão secundário de largura total. Colocar o link de volta abaixo do cartão.

### Mobile · 390 × 844

- Usar cabeçalho branco de aproximadamente 88 px, marca a 24 px da esquerda e **Entrar** a 24 px da direita. Para esse botão, direcionar o foco ao e-mail. A página já está na rota de login.
- Usar fundo claro e coluna de 342 px com margens de 24 px. A chamada começa perto de y≈120, o título usa cerca de 30 px e a descrição ocupa duas linhas. O painel institucional dá lugar ao cabeçalho.
- Os campos começam aproximadamente em y≈312 e y≈409, com 48 px de altura. O CTA começa perto de y≈477, seguido pelo controle **Mostrar senha** e pelo cartão de demonstração a partir de y≈579. Manter o link de volta depois do cartão, perto de y≈776.

### Texto do formulário

- **BOM TER VOCÊ POR AQUI**, **Entre no seu espaço** e “Suas turmas e atividades estão esperando por você.”
- No cartão, **Conheça os dois lados do Sincro**, “Dados fictícios para explorar o fluxo.” e **Usar perfil de professor**.

## Aceite visual

- [ ] Em 1440 × 1080, conferir a divisão das colunas, as três linhas do título institucional e a largura uniforme de campos, CTA e cartão.
- [ ] Em 390 × 844, conferir a ordem dos blocos e o link de volta. Em 320 px, verificar que o formulário continua utilizável por rolagem vertical, sem cortes laterais.
- [ ] Com teclado, usar o atalho **Entrar** no cabeçalho mobile, digitar a senha e alternar sua visibilidade pelos dois controles. Conferir que o valor permanece e o envio válido abre `/home`.
