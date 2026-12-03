# Sincro

Organizador acadêmico de turmas, atividades, prazos e entregas para alunos e professores da Etec Bento Quirino.

| | |
| --- | --- |
| Repositório | https://github.com/Lucas-Aragao999/Sincro |
| Aplicação online | https://sincro-zeta.vercel.app |
| Contas para avaliação | `professor@sincro.test` e `aluno@sincro.test`, ambas com a senha `sincro-demo` |

## Integrantes

| Nome completo | RM |
| --- | --- |
| Lucas Ferreira Rodrigues | 20240308 |
| Lucas Aragão | _a confirmar_ |

## Descrição do projeto

Na Etec Bento Quirino, cada professor publica atividades e prazos para várias turmas, e cada aluno acompanha atividades de várias disciplinas ao mesmo tempo. Sem um lugar único para isso, o aluno precisa juntar as informações para saber o que ainda falta entregar. O professor, por sua vez, precisa conferir aluno por aluno quem já entregou.

O Sincro reúne essas informações por turma. O professor cria a turma e compartilha um código de ingresso, publica atividades com instruções e prazo e acompanha as entregas. O aluno entra na turma pelo código, vê as atividades na turma e numa agenda por data e envia a entrega em texto. A aplicação calcula o estado de cada atividade a partir do prazo e da entrega.

## Objetivos

- Centralizar, por turma, as atividades, instruções e prazos publicados pelo professor.
- Permitir que o aluno ingresse na turma por um código curto, consulte a agenda e envie a entrega em texto.
- Mostrar ao aluno o estado de cada atividade: **Pendente**, **Atrasada**, **Entregue** ou **Entregue com atraso**.
- Dar ao professor a visão de quem entregou, com o texto e o horário de cada entrega.
- Proteger os dados: o aluno só vê as turmas em que está matriculado e a própria entrega, e o professor só gerencia as próprias turmas.

Resultados esperados: menos prazos perdidos pelos alunos, acompanhamento mais rápido das entregas pelo professor e um único lugar para consultar o que está pendente.

## Metodologia

1. **Revisão do protótipo.** Partimos de um protótipo em React com dados fictícios e de um briefing de design com as telas para desktop e celular.
2. **Definição do escopo.** Os requisitos funcionais (RF01 a RF05), a stack, o modelo de dados, a segurança e a infraestrutura foram documentados em [`DEV/arquiteture`](DEV/arquiteture). Cadastro aberto, recuperação de senha, anexos, notas e notificações ficaram fora do escopo.
3. **Planejamento por módulos.** O trabalho foi dividido em dez módulos ([`DEV/modules`](DEV/modules)). Cada sessão começou por um plano e terminou com um registro em [`DEV/docs/contexts`](DEV/docs/contexts).
4. **Implementação por fluxo.** A ordem foi login, turmas e código de ingresso, publicação de atividades, entregas e agenda. Cada etapa trouxe a sua migração de banco versionada.
5. **Validação ponta a ponta.** Testes unitários, testes de integração no PostgreSQL e testes de interface com Playwright em desktop e celular, incluindo verificação de acessibilidade com axe. O GitHub Actions roda tudo a cada pull request.
6. **Revisão e melhorias.** As correções e melhorias entraram por pull requests, um por tema.
7. **Publicação.** A demonstração foi publicada na Vercel e conferida na URL pública.

## Tecnologias utilizadas

### Banco de dados

O Sincro usa **PostgreSQL 17**, um banco relacional. Escolhemos um banco relacional porque turmas, matrículas, atividades e entregas dependem umas das outras e precisam de restrições garantidas pelo próprio banco.

| Tabela | Conteúdo e restrições |
| --- | --- |
| `users` | Nome, e-mail único em minúsculas, hash da senha (scrypt) e papel `aluno` ou `professor` |
| `sessions` | Hash do token de sessão, usuário e expiração |
| `classes` | Nome, professor responsável e código de ingresso único |
| `class_memberships` | Turma e aluno, sem matrícula repetida |
| `activities` | Turma, título, instruções e prazo com fuso horário |
| `deliveries` | Atividade, aluno, texto e data de envio, com uma entrega por aluno e atividade |

- As chaves estrangeiras usam `ON DELETE CASCADE`: excluir uma turma remove as atividades, matrículas e entregas dela.
- O backend acessa o banco pelo driver `pg`, sempre com consultas parametrizadas.
- As migrações ficam em [`db/`](db) e são registradas na tabela `schema_migrations`.
- Durante o desenvolvimento usamos o **Neon** (PostgreSQL gerenciado) e o PostgreSQL 17 em Docker, que também roda nos testes do GitHub Actions.

### Inteligência Artificial

| Ferramenta | Uso no projeto |
| --- | --- |
| **Codex** (OpenAI) | Planejamento, documentação de arquitetura, implementação dos fluxos e testes. As sessões estão registradas em [`DEV/docs/contexts`](DEV/docs/contexts). |
| **Claude Code** (Anthropic) | Revisão do código, correções de segurança e robustez, gestão de turmas e atividades, troca de senha, reorganização do frontend, testes e publicação na Vercel. |
| **OpenCode** | Agente de código de apoio ao desenvolvimento, seguindo as mesmas regras dos demais agentes. |

As regras comuns para os agentes de IA ficam em [`DEV/AGENTS.MD`](DEV/AGENTS.MD), e os modelos de configuração de cada ferramenta ficam em [`DEV/conf`](DEV/conf). Todo código gerado com IA passou por revisão da equipe e pelos testes automatizados.

A aplicação em si não usa nenhum serviço de IA.

### Demais tecnologias

| Camada | Tecnologias |
| --- | --- |
| Frontend | JavaScript, React 19, React Router 7, CSS e Vite 8 |
| Backend | Node.js 24 e Express 5 |
| Qualidade | ESLint, `node:test`, Playwright e axe-core |
| Infraestrutura | Docker Compose, GitHub Actions e Vercel |

## Aplicação online e ambiente de implementação

**Link:** https://sincro-zeta.vercel.app

| Item | Descrição |
| --- | --- |
| Hospedagem (deploy) | **Vercel**, com HTTPS e rede de distribuição (CDN). A versão de produção é publicada a partir do branch `master` com a Vercel CLI. |
| Tecnologias e linguagens | JavaScript (ES Modules), JSX, HTML e CSS. O Vite gera, no modo `vercel`, um site estático com React e React Router. |
| Ambiente de execução | A versão pública roda no navegador do visitante. A Vercel entrega os arquivos estáticos e redireciona qualquer rota para o `index.html`, então links como `/login` e `/agenda` abrem direto. A configuração fica em [`vercel.json`](vercel.json), com cabeçalhos de segurança (CSP, HSTS e outros). |
| Dados na versão pública | Como a Vercel serve apenas a parte estática, [`src/lib/demo.js`](src/lib/demo.js) simula a API com as mesmas rotas e respostas. Os dados ficam no armazenamento local do navegador. |
| Versão integrada | A versão completa, com API e banco, roda em Docker Compose: um contêiner Node.js 24 serve a interface e a API Express, e outro roda o PostgreSQL 17 com volume persistente. As instruções estão em [Docker local](#docker-local). |
| Serviços externos | Vercel (hospedagem), GitHub (repositório e GitHub Actions) e Google Fonts (fonte Inter). A versão integrada depende também do PostgreSQL. A aplicação não usa APIs de terceiros nem serviços de IA. |

### Roteiro de avaliação

1. Entre como `professor@sincro.test` (senha `sincro-demo`), crie uma turma, copie o código de ingresso e publique uma atividade.
2. Saia e entre como `aluno@sincro.test`. Ingresse na turma com o código, abra a atividade pela turma ou pela agenda e envie uma entrega em texto.
3. Saia e entre de novo como professor. Na atividade, confira o estado de cada aluno e abra o texto entregue.

Na versão online, os dados ficam salvos no navegador. Faça o roteiro inteiro no mesmo navegador. Os dados não aparecem em outro computador.

---

## Documentação técnica

A API usa Express e PostgreSQL para login, turmas, atividades e entregas. As hospedagens estáticas (Vercel e GitHub Pages) rodam a demonstração sem banco, com os dados salvos no navegador.

## Rodar localmente

Com Docker, siga [Docker local](#docker-local). Para desenvolver com recarga automática, siga [login integrado](#login-integrado) para iniciar o banco, a API e o Vite.

Para ver só a interface, sem banco nem API, rode `npm run dev -- --mode vercel`. Esse modo usa a mesma demonstração das hospedagens estáticas.

## Telas disponíveis

- `/` — apresentação do produto
- `/login` — entrada de alunos e professores
- `/home` — turmas do aluno
- `/turma/:classId` e `/atividade/:classId/:activityId` — detalhes
- `/agenda`, `/perfil` e `/configuracoes`
- `/create-activity` e `/painel-professor`

## Demonstração do frontend

Na tela de login, use uma das contas abaixo com a senha fictícia **sincro-demo**:

- **professor@sincro.test** — criar turma, publicar atividade e acompanhar entregas.
- **aluno@sincro.test** — ingressar por código, consultar agenda e enviar texto.

Na demonstração estática (`--mode pages` ou `--mode vercel`), `src/lib/demo.js` responde no lugar da API, com as mesmas rotas e formatos. Os dados ficam no armazenamento local e a sessão na aba, então demonstre os dois papéis no mesmo navegador e endereço. Para compartilhar dados entre navegadores, use a API com o banco. Use apenas dados fictícios.

As transições em CSS foram inspiradas em [Animated Content](https://www.reactbits.dev/animations/animated-content) e [Fade Content](https://www.reactbits.dev/animations/fade-content).

## Login integrado

### Com Neon

Depois de vincular o projeto e rodar `neon deploy`, mantenha o `DATABASE_URL` gerado no arquivo local de ambiente. O backend carrega `.env` e `.env.local` ao iniciar, com prioridade para valores já exportados no terminal. O pool `pg` usa a URL de aplicação. Se `DATABASE_URL_UNPOOLED` estiver disponível, `npm.cmd run db:migrate` usa a conexão direta.

Com a conexão configurada, rode `npm.cmd run db:migrate`, `npm.cmd run build` e `npm.cmd start`. O seed abaixo usa senhas públicas de demonstração e deve ser reservado a um banco de teste.

### Com PostgreSQL local

Use Node.js 24 e um PostgreSQL local. Para criar um banco de demonstração descartável com Docker, rode:

```powershell
docker run --rm -d --name sincro-login-postgres -e POSTGRES_PASSWORD=sincro-local -e POSTGRES_DB=sincro -p 127.0.0.1:55432:5432 postgres:17
```

No terminal da API, configure a conexão e prepare o banco:

```powershell
npm.cmd ci
$env:DATABASE_URL = 'postgres://postgres:sincro-local@127.0.0.1:55432/sincro'
npm.cmd run db:migrate
npm.cmd run db:seed
npm.cmd run test:auth
npm.cmd run dev:api
```

Em outro terminal, rode `npm.cmd run dev` e abra `http://127.0.0.1:5173`. Use `aluno@sincro.test` ou `professor@sincro.test` com a senha fictícia `sincro-demo`.

`npm.cmd run db:migrate` aplica apenas as migrações novas de `db/` e as registra na tabela `schema_migrations`. Num banco criado antes desse controle, a primeira execução reaplica os arquivos existentes, que usam `IF NOT EXISTS`, e passa a registrá-los. Nunca altere uma migração já aplicada: crie um arquivo novo com o próximo número.

Para servir o build, execute `npm.cmd run build` e `npm.cmd start` com `DATABASE_URL`. O servidor redireciona `/` para `/Sincro/` e atende a API em `/api`. Em produção, defina `NODE_ENV=production` e `APP_ORIGIN` com a origem HTTPS pública, sem barra final. Atrás de um proxy reverso, defina também `TRUST_PROXY` com o número de proxies (em geral `1`), para o limite de login enxergar o IP de cada cliente. O login aceita 10 falhas por minuto para cada par de IP e e-mail, com teto de 100 por IP. Reserve o seed para ambientes de demonstração. `VITE_SINCRO_DEMO=true` só exibe as credenciais fictícias na tela de login. O workflow do GitHub Pages publica a variante estática com contas fictícias no navegador.

### Docker local

Execute `docker compose up --build -d` e abra [Sincro local](http://127.0.0.1:34781/Sincro/). O Compose aplica as migrações e configura as contas fictícias `aluno@sincro.test` e `professor@sincro.test`, ambas com senha `sincro-demo`.

O PostgreSQL usa a rede interna e um volume local. `docker compose down` para os serviços e preserva os dados para a próxima execução.

Para rodar a suíte de integração no banco local, execute `docker compose exec -T -e APP_ORIGIN= app npm run test:integration`. O teste cria contas temporárias e remove os registros ao terminar.

Os testes de regras e logs rodam com `npm run test:unit`. Os logs da API usam JSON com `requestId`, método HTTP, status e duração em milissegundos. Falhas incluem `error` com tipo, código e linhas do stack, sem a mensagem. Use o cabeçalho `X-Request-Id` da resposta para localizar a entrada em `docker compose logs app`.

### Testes de ponta a ponta

Use um projeto Compose de QA com banco próprio. No PowerShell, execute:

```powershell
$env:SINCRO_PORT = '34785'
docker compose -p sincro-plano-qa up --build -d --wait
npx playwright install chromium
docker compose -p sincro-plano-qa exec -T -e APP_ORIGIN= app npm run test:integration
npm run test:e2e
```

O Playwright usa desktop e celular e inicia a prévia Vercel na porta 34784. As fixtures ficam no banco de QA. Ao terminar, `docker compose -p sincro-plano-qa down --volumes` remove esse banco descartável. O comando deve ser usado somente com o projeto de QA.

Para medir o catálogo com amostras sintéticas em três volumes, execute `docker compose -p sincro-plano-qa exec -T app node server/measure-catalog.mjs`. A medição registra tamanho da resposta, p50 e p95 e remove a conta e a turma criadas.

### Publicação

O GitHub Pages publica o `master` somente depois que o workflow `Backend checks` passa. A Vercel ainda não está ligada ao GitHub. Cada nova versão de produção é publicada manualmente com `npx vercel deploy --prod`, a partir do `master` atualizado.

### Frontend na Vercel

O `vercel.json` configura o build estático na raiz do domínio e o fallback para rotas abertas diretamente, como `/login` e `/agenda`. Execute `npm run build -- --mode vercel` para reproduzir o build. [Vite na Vercel](https://vercel.com/docs/frameworks/frontend/vite)

A Vercel usa as contas fictícias documentadas acima e armazena a demonstração no navegador. Para testar API, PostgreSQL e persistência entre navegadores, use o Docker local. Depois de publicar, confira na URL da Vercel o acesso direto às rotas, login e logout e o fluxo de demonstração.

### Consultas da API

| Rota autenticada | Resultado |
| --- | --- |
| `GET /api/classes` | Turmas e atividades visíveis para a conta |
| `GET /api/classes/:classId` | Detalhe da turma e atividades |
| `GET /api/classes/:classId/activities/:activityId` | Detalhe da atividade e entregas visíveis conforme o perfil |
| `GET /api/classes/agenda` | Prazos e estados do aluno, sem textos de entrega |

| Gestão (somente o professor dono da turma) | Resultado |
| --- | --- |
| `PATCH /api/classes/:classId` | Renomeia a turma |
| `DELETE /api/classes/:classId` | Exclui a turma com atividades, matrículas e entregas |
| `DELETE /api/classes/:classId/members/:email` | Remove o aluno; as entregas ficam guardadas e voltam se ele reingressar |
| `PATCH /api/classes/:classId/activities/:activityId` | Edita título, instruções e prazo, mantendo as entregas |
| `DELETE /api/classes/:classId/activities/:activityId` | Exclui a atividade e as entregas dela |

Outro professor recebe `404`, sem saber se a turma existe. Todas as rotas que alteram dados exigem o cabeçalho `Origin` da aplicação.

`POST /api/auth/password` troca a senha da própria conta (`current` e `next`, com 8 a 256 caracteres), mantém a sessão atual e encerra as demais. As contas públicas do seed (`aluno@sincro.test` e `professor@sincro.test`) recebem `403 DEMO_ACCOUNT`, para ninguém bloquear a demonstração.

Os códigos de turma têm 8 caracteres, sem 0, O, 1, I e L para evitar confusão ao ditar. O ingresso ignora espaços, hífens e maiúsculas, e continua aceitando os códigos antigos de 16 caracteres. O ingresso em `POST /api/classes/join` aceita até dez tentativas por conta a cada minuto na instância. Acima do limite, a API devolve `429` com `Retry-After`.

O catálogo e o detalhe individual aceitam `?summary=1` para omitir o texto da entrega e conservar seu horário. O painel do professor usa esse resumo. O diálogo lê o texto sob demanda no detalhe autorizado.
