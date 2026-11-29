# Plano · perfil

**Objetivo.** Dados correspondem à sessão e rota privada exige login após sair.

**Rota.** `/perfil`.

**Arquivos.** `src/components/Campus.jsx` (Campus, ramo /perfil) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/perfil%20%C2%B7%20Meu%20perfil.png) · [Mobile](../../initialDocs/M/perfil%20%C2%B7%20Meu%20perfil.png) · [Base compartilhada](./README.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Aluno e professor autenticados.
- [ ] Reproduzir o cenário antes da mudança. Checar os campos e usar Sair da conta. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Exibir identidade da sessão, papel e escola em leitura; reutilizar logout.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

### Desktop · 1440 × 1080

Título Meu perfil antes de cartão com avatar, nome, papel e escola. Campos de leitura e ação de saída no cartão.

### Mobile · 390 × 844

Conteúdo em uma coluna, campos abaixo da identidade e saída antes da navegação inferior.

### Elementos do estado

- Título Meu perfil e subtítulo
- Cartão com avatar, nome, papel e escola
- Nome completo e e-mail institucional em campos de leitura
- Texto de administração pela escola e ação Sair da conta

## Aceite visual

- [ ] Conferir a composição nos tamanhos dos dois PNGs com dados equivalentes. Quando o print terminar antes da última ação, rolar até ela e verificar que o menu não a cobre.
- [ ] Conferir dados em ambos os papéis e logout com retorno ao login.
