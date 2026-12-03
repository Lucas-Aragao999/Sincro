# Sincro

Organizador acadêmico para alunos e professores. O login integrado usa Express e PostgreSQL. Turmas, atividades e entregas ainda usam dados fictícios locais.

## Rodar localmente

Siga as instruções de [login integrado](#login-integrado) para iniciar o banco, a API e o Vite.

## Telas disponíveis

- `/` — apresentação do produto
- `/login` — entrada de alunos e professores
- `/home` — turmas do aluno
- `/turma/:classId` e `/atividade/:classId/:activityId` — detalhes
- `/agenda`, `/perfil` e `/configuracoes`
- `/create-activity` e `/painel-professor`

---

## Documentação anterior da tela HomeScreen

Tela principal do **Sincro — Academic Management**. Exibe as turmas do usuário, permite busca, filtragem, ordenação e entrada em novas turmas via código.

---

## Arquivos

```
src/
├── components/
│   └── HomeScreen.jsx
└── assets/
    └── HomeScreen.css
```

---

## Estrutura da tela

```
┌─────────────────────────────────────────────────┐
│  Sidebar         │  Topbar (busca + ícones)      │
│  - Logo Sincro   ├───────────────────────────────│
│  - New Activity  │  My Classes                   │
│  - Classes ◄     │  [Filter] [Sort]              │
│  - Schedule      │                               │
│  - Profile       │  ┌──────┐ ┌──────┐ ┌──────┐  │
│                  │  │ Card │ │ Card │ │ Join │  │
│  - Help Center   │  └──────┘ └──────┘ └──────┘  │
│  - Logout        │                               │
└─────────────────────────────────────────────────┘
```

---

## Componentes internos

### `HomeScreen`
Componente principal. Gerencia todo o estado da tela.

**Estado:**
| Estado | Tipo | Descrição |
|---|---|---|
| `activePage` | `string` | Página ativa na sidebar (`Classes`, `Schedule`, `Profile`) |
| `classes` | `array` | Lista de turmas do usuário |
| `search` | `string` | Texto da busca |
| `selectedClass` | `object \| null` | Turma selecionada para o modal |
| `filterPending` | `boolean` | Exibe apenas turmas com atividades pendentes |
| `sortAlpha` | `boolean` | Ordena turmas em ordem alfabética |

---

### `ClassCard`
Card clicável que representa uma turma.

**Props:**
| Prop | Tipo | Descrição |
|---|---|---|
| `cls` | `object` | Dados da turma (`id`, `name`, `teacher`, `pending`, `students`, `icon`, `color`) |
| `onClick` | `function` | Callback ao clicar no card |

**Comportamento:**
- Badge vermelho `X Pending` quando há atividades pendentes
- Badge verde `All caught up` quando não há pendências
- Hover com elevação via CSS

---

### `JoinCard`
Card para entrar em uma nova turma via código.

**Comportamento:**
- Campo de texto para digitar o código
- Ao clicar em **Enroll**, adiciona a turma na lista com os dados básicos
- Ignora submissão com código vazio

---

### `Modal`
Modal de detalhes da turma, aberto ao clicar em um `ClassCard`.

**Props:**
| Prop | Tipo | Descrição |
|---|---|---|
| `cls` | `object \| null` | Turma a exibir; `null` fecha o modal |
| `onClose` | `function` | Callback para fechar |

**Comportamento:**
- Clique no overlay fecha o modal
- Exibe contagem de alunos e pendências

---

## Dados de uma turma

```js
{
  id: 1,                        // número único
  name: "Advanced Mathematics", // nome da turma
  teacher: "Dr. Alan Turing",   // nome do professor
  pending: 3,                   // atividades pendentes (0 = sem pendências)
  students: 27,                 // total de alunos
  icon: "📐",                   // emoji do ícone
  color: "#e8e4fc",             // cor de fundo do ícone
}
```

---

## CSS

Todas as classes seguem o prefixo `hs-` para evitar conflitos com outros componentes.

Exemplos:
- `.hs-app` — container raiz
- `.hs-sidebar` — barra lateral
- `.hs-class-card` — card de turma
- `.hs-class-card:hover` — elevação ao passar o mouse
- `.hs-badge-pending` — badge de pendências (vermelho)
- `.hs-badge-done` — badge sem pendências (verde)

---

## Uso

```jsx
import HomeScreen from './components/HomeScreen';

export default function App() {
  return <HomeScreen />;
}
```

> O componente ocupa `100vh`. Certifique-se de que o `index.css` zera margens e define `height: 100%` no `html`, `body` e `#root`.

```css
/* src/assets/index.css */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html, body, #root {
  height: 100%;
}
```

## Demonstração do frontend

Na tela de login, use uma das contas abaixo com a senha fictícia **sincro-demo**:

- **professor@sincro.test** — criar turma, publicar atividade e acompanhar entregas.
- **aluno@sincro.test** — ingressar por código, consultar agenda e enviar texto.

Demonstre os dois papéis no mesmo navegador e endereço. Os dados ficam no armazenamento local e a sessão na aba. Use apenas dados fictícios. O frontend ainda depende da API e do banco para uso compartilhado.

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

Para servir o build, execute `npm.cmd run build` e `npm.cmd start` com `DATABASE_URL`. O servidor redireciona `/` para `/Sincro/` e atende a API em `/api`. Em produção, defina `NODE_ENV=production` e `APP_ORIGIN` com a origem HTTPS pública, sem barra final. Atrás de um proxy reverso, defina também `TRUST_PROXY` com o número de proxies (em geral `1`), para o limite de login enxergar o IP de cada cliente. O login aceita 10 falhas por minuto para cada par de IP e e-mail, com teto de 100 por IP. Reserve o seed e `VITE_SINCRO_DEMO=true` para ambientes de demonstração. O workflow do GitHub Pages publica a variante estática com contas fictícias no navegador.

### Docker local

Execute `docker compose up --build -d` e abra [Sincro local](http://127.0.0.1:34781/Sincro/). O Compose aplica as migrações e configura as contas fictícias `aluno@sincro.test` e `professor@sincro.test`, ambas com senha `sincro-demo`.

O PostgreSQL usa a rede interna e um volume local. `docker compose down` para os serviços e preserva os dados para a próxima execução.

Para rodar a suíte de integração no banco local, execute `docker compose exec -T -e APP_ORIGIN= app node --test server/auth.test.js`. O teste cria contas temporárias e remove os registros ao terminar.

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

O ingresso em `POST /api/classes/join` aceita até dez tentativas por conta a cada minuto na instância. Acima do limite, a API devolve `429` com `Retry-After`.

O catálogo e o detalhe individual aceitam `?summary=1` para omitir o texto da entrega e conservar seu horário. O painel do professor usa esse resumo. O diálogo lê o texto sob demanda no detalhe autorizado.
