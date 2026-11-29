# Plano · login-professor

**Objetivo.** Troca de variante conserva foco e não inicia sessão; autenticação válida abre /painel-professor.

**Rota.** `/login`.

**Arquivos.** `src/components/Campus.jsx` (Login e login) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/login-professor%20%C2%B7%20Login.png) · [Mobile](../../initialDocs/M/login-professor%20%C2%B7%20Login.png) · [Base compartilhada](./README.md)

Usar o [plano do login do aluno](./login.md) como base do formulário.

## Execução

- [ ] Preparar o cenário com dados fictícios. Anônimo na variante professor.
- [ ] Reproduzir o cenário antes da mudança. Alternar perfil, preencher conta de professor e enviar. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] No componente `Login` de `Campus.jsx`, alternar a variante pelo botão do cartão. Usar um botão de tipo `button` e conservar o foco no mesmo elemento. A alternância só atualiza a apresentação.
- [ ] Usar `rafael@etec.sp.gov.br` como exemplo no campo. Na demonstração atual, validar com `professor@sincro.test` e a senha informada pela própria tela. Ao integrar o módulo 03, usar o papel da sessão autenticada para decidir o destino.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

- Nos dois prints, a variante troca três textos do login base. O exemplo do e-mail vira **rafael@etec.sp.gov.br**, o CTA vira **Entrar como professor** e o cartão oferece **Usar perfil de aluno**. O título continua **Entre no seu espaço**. A senha aparece mascarada e o controle **Mostrar senha** fica abaixo do CTA.

### Desktop · 1440 × 1080

- Em 1440 × 1080, manter a divisão do painel lilás perto de x≈690 e a coluna de formulário com cerca de 400 px. O CTA começa em y≈557 e o cartão em y≈659, ambos alinhados aos campos.

### Mobile · 390 × 844

- Em 390 × 844, manter o cabeçalho de aproximadamente 88 px e a coluna de 342 px. O CTA começa perto de y≈477, o cartão em y≈579 e o link de volta vem abaixo, perto de y≈776. Os botões do formulário e do cartão têm cerca de 44 px de altura.

## Aceite visual

- [ ] Em 1440 × 1080 e 390 × 844, alternar aluno → professor → aluno e conferir os três textos. Campos, CTA e cartão conservam as posições nos dois estados.
- [ ] Com teclado, acionar o botão de alternância e confirmar que o foco permanece nele e a URL continua em `/login`. A sessão só começa após o envio válido.
- [ ] Entrar com a conta fictícia de professor, confirmar `/painel-professor` e recarregar. Repetir com a conta de aluno e confirmar `/home`. A variante escolhida no formulário só controla os textos.
