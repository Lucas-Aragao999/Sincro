# Plano · inicio

**Objetivo.** Anônimo chega ao login; autenticado abre o painel do próprio perfil.

**Rota.** `/`.

**Arquivos.** `src/components/Campus.jsx` (Campus, ramo /) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/inicio%20%C2%B7%20P%C3%A1gina%20inicial.png) · [Mobile](../../initialDocs/M/inicio%20%C2%B7%20P%C3%A1gina%20inicial.png) · [Base compartilhada](./README.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Anônimo e sessão ativa.
- [ ] Reproduzir o cenário antes da mudança. Abrir / nas duas sessões e acionar os CTAs. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Montar hero, painel de três passos, cartões de público e rodapé no ramo ativo. Preservar o destino dos CTAs de entrada por sessão. Ligar **Conhecer os perfis** à seção dos dois cartões por âncora na própria página.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

### Desktop · 1440 × 1080

- Cabeçalho branco de aproximadamente 104 px, marca à esquerda e **Etec Bento Quirino** junto ao botão **Entrar** à direita. Alinhar com a área útil de 1.280 px, com margens de 80 px.
- Hero em duas colunas, com início do painel em x≈740 e y≈158. À esquerda, manter nesta ordem **MENOS DESENCONTROS. MAIS APRENDIZADO.**, título em duas linhas (**Seu semestre,** / **em sintonia.**), descrição, dois CTAs em linha e nota institucional com escudo. Título em torno de 64 px, descrição em torno de 18 px. Botões com cerca de 44 px de altura e intervalo de 12 px.
- Painel lilás de aproximadamente 610 × 476 px com faixas curvas decorativas e cantos de 28 px. Centralizar cartão claro de aproximadamente 460 × 324 px com o título **Um passo de cada vez.**, descrição, divisor e lista de três itens com ícones. Usar na ordem **Encontrar a minha turma**, **Organizar os próximos prazos** e **Entregar e ficar em dia**. Os itens descrevem o fluxo.
- Abaixo do hero, colocar os cartões brancos **Para quem aprende** e **Para quem ensina** lado a lado, com ícones de livro e pessoas. Preservar a distância aproximada de 42 px até o hero e de 24 px entre cartões. No rodapé, alinhar **Sincro · Etec Bento Quirino** à esquerda e **Seu semestre em sintonia.** à direita.

### Mobile · 390 × 844

- Cabeçalho de aproximadamente 88 px com margens de 24 px. Mostrar marca e botão **Entrar**. A nota institucional permanece abaixo das ações do hero.
- Usar o corpo de 342 px, com chamada inicial em y≈120 e título de aproximadamente 44 px nas mesmas duas linhas. A descrição passa a ocupar três linhas. Empilhar os CTAs em toda a largura, mantendo 44 px de altura e intervalo de 12 px.
- Colocar o painel após a nota institucional, a partir de y≈573. O cartão interno começa cerca de 18 px para dentro e 32 px abaixo da borda do painel. O título interno permanece em uma linha no print, com cerca de 24 px. O print termina durante o primeiro item. Para a área abaixo do recorte, empilhar os cartões de perfis na ordem do desktop e deixar o rodapé quebrar conforme o espaço.

### Texto comum aos dois formatos

- Descrição do hero: “Turmas, atividades e entregas em um só lugar. Mais clareza para quem aprende. Mais tempo para quem ensina.”
- Ações: “Entrar no Sincro” e “Conhecer os perfis”. Nota: “Seu espaço na Etec Bento Quirino”.
- Cartão interno: “SEU APRENDIZADO, CONECTADO” e “Tudo o que você precisa para seguir em frente.”

## Aceite visual

- [ ] Em 1440 × 1080, conferir alinhamento das duas colunas, quebra do título, painel e cartões na mesma posição relativa do print.
- [ ] Em 390 × 844, conferir a ordem vertical, a largura dos CTAs e o começo do painel. Rolar até o rodapé e verificar que todos os elementos cabem sem rolagem horizontal.
- [ ] Com teclado, acionar **Entrar** e **Entrar no Sincro** nos cenários anônimo, aluno e professor. Acionar **Conhecer os perfis** e conferir que o destino fica visível e é alcançável pelo teclado.
