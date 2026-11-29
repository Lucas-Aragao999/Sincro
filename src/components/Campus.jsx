// Interface acadêmica com dados fictícios persistidos neste navegador.
import { useEffect, useRef, useState } from "react";
import { Link, Navigate, Route, Routes, useLocation, useNavigate, useParams } from "react-router-dom";
import "../assets/Campus.css";
import brand from "../../DEV/docs/initialDocs/Sincro/Logo original.png";
import eye from "../../DEV/docs/initialDocs/Sincro/Icône/eye.png";
import shield from "../../DEV/docs/initialDocs/Sincro/Icône/shield.png";
import check from "../../DEV/docs/initialDocs/Sincro/Icône/check.png";
import calendar from "../../DEV/docs/initialDocs/Sincro/Icône/calendar.png";
import file from "../../DEV/docs/initialDocs/Sincro/Icône/file.png";
import book from "../../DEV/docs/initialDocs/Sincro/Icône/book.png";
import people from "../../DEV/docs/initialDocs/Sincro/Icône/people.png";

const accounts = Object.assign(Object.create(null), {
  "aluno@sincro.test": { name: "Marina Oliveira", role: "aluno" },
  "professor@sincro.test": { name: "Rafael Almeida", role: "professor" },
});

const initial = {
  classes: [{ id: "ds", name: "Desenvolvimento de Sistemas", code: "SINCRO", members: ["aluno@sincro.test"] }],
  activities: [{ id: "diagrama", classId: "ds", title: "Diagrama de casos de uso", instructions: "Modele os principais casos de uso do projeto.", deadline: new Date(Date.now() + 86400000).toISOString(), deliveries: {} }],
};

const formatDate = (date) => new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "short", timeStyle: "short", timeZone: "America/Sao_Paulo",
}).format(new Date(date));

// Deriva o estado a partir da entrega e do prazo da atividade.
function status(activity, email) {
  if (activity.deliveries[email]) return "Entregue";
  return Date.parse(activity.deadline) < Date.now() ? "Atrasada" : "Pendente";
}

// Mostra um retorno de navegação para recursos ausentes ou restritos.
function Message({ title, to = "/home" }) {
  return <section className="sc-card"><h1>{title}</h1><Link to={to}>Voltar ao início</Link></section>;
}

// Apresenta o Sincro e direciona cada visitante à entrada apropriada.
function Welcome({ target, signedIn }) {
  return <div className="sc-landing">
    <header className="sc-public-header">
      <Link to="/"><img className="sc-brand" src={brand} alt="Sincro" /></Link>
      <div><span>Etec Bento Quirino</span><Link className="sc-button" to={target}>{signedIn ? "Abrir painel" : "Entrar"}</Link></div>
    </header>
    <main className="sc-public-content">
      <div className="sc-hero">
        <section>
          <p className="sc-eyebrow">Menos desencontros. Mais aprendizado.</p>
          <h1>Seu semestre,<br />em sintonia.</h1>
          <p className="sc-hero-description">Turmas, atividades e entregas em um só lugar. Mais clareza para quem aprende. Mais tempo para quem ensina.</p>
          <div className="sc-public-actions">
            <Link className="sc-button" to={target}>{signedIn ? "Abrir painel" : "Entrar no Sincro"}</Link>
            <a className="sc-button sc-secondary" href="#perfis">Conhecer os perfis</a>
          </div>
          <p className="sc-public-note"><img src={shield} alt="" />Seu espaço na Etec Bento Quirino</p>
        </section>
        <section className="sc-hero-panel">
          <div>
            <p className="sc-eyebrow">Seu aprendizado, conectado</p>
            <h2>Um passo de cada vez.</h2>
            <p>Tudo o que você precisa para seguir em frente.</p>
            <ul>
              <li><img src={check} alt="" />Encontrar a minha turma</li>
              <li><img src={calendar} alt="" />Organizar os próximos prazos</li>
              <li><img src={file} alt="" />Entregar e ficar em dia</li>
            </ul>
          </div>
        </section>
      </div>
      <section id="perfis" tabIndex={-1} aria-label="Perfis do Sincro" className="sc-public-profiles sc-animated-content">
        <article><img src={book} alt="" /><h2>Para quem aprende</h2><p>Entre nas turmas com um código, acompanhe os prazos na agenda e envie suas atividades em texto.</p></article>
        <article><img src={people} alt="" /><h2>Para quem ensina</h2><p>Crie turmas, publique atividades e acompanhe cada entrega com a organização que a sua rotina merece.</p></article>
      </section>
    </main>
    <footer className="sc-public-content"><span>Sincro · Etec Bento Quirino</span><span>Seu semestre em sintonia.</span></footer>
  </div>;
}

// Valida as credenciais fictícias e compartilha o formulário entre os perfis.
function Login({ onLogin }) {
  const [teacher, setTeacher] = useState(false);
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const location = useLocation();
  const emailField = useRef(null);
  const pendingLogin = useRef(null);
  useEffect(() => () => window.clearTimeout(pendingLogin.current), []);

  // Inicia a sessão da conta digitada e evita envios concorrentes.
  function submit(event) {
    event.preventDefault();
    if (pendingLogin.current !== null) return;
    const form = new FormData(event.currentTarget);
    const email = form.get("email").trim().toLowerCase();
    if (!accounts[email] || form.get("password") !== "sincro-demo") {
      setError("E-mail ou senha incorretos.");
      return;
    }
    setError("");
    setBusy(true);
    pendingLogin.current = window.setTimeout(() => onLogin(email), 250);
  }

  return <div className="sc-login">
    <header className="sc-public-header sc-login-mobile">
      <Link to="/"><img className="sc-brand" src={brand} alt="Sincro" /></Link>
      <button type="button" onClick={() => emailField.current?.focus()}>Entrar</button>
    </header>
    <aside className="sc-login-brand">
      <Link to="/"><img className="sc-brand" src={brand} alt="Sincro" /></Link>
      <div>
        <p className="sc-eyebrow">Etec Bento Quirino</p>
        <h2>Mais espaço<br />para o que importa:<br />aprender.</h2>
        <p>Organize a rotina, conecte a turma e acompanhe cada conquista.</p>
      </div>
      <small>Sincro · Seu semestre em sintonia.</small>
    </aside>
    <main className="sc-login-main">
      <p className="sc-eyebrow">Bom ter você por aqui</p>
      <h1>Entre no seu espaço</h1>
      <p className="sc-login-description">Suas turmas e atividades estão esperando por você.</p>
      {location.state?.expired && <p role="status">Sua sessão expirou. Entre novamente.</p>}
      <form onSubmit={submit} aria-busy={busy}>
        <label>E-mail institucional<input ref={emailField} name="email" type="email" autoComplete="username" placeholder={teacher ? "rafael@etec.sp.gov.br" : "marina@aluno.etec.sp.gov.br"} required /></label>
        <div className="sc-password">
          <label>Senha<input name="password" type={visible ? "text" : "password"} autoComplete="current-password" placeholder="••••••••••" required /></label>
          <button type="button" className="sc-password-icon" aria-label={visible ? "Ocultar senha" : "Mostrar senha"} onClick={() => setVisible(!visible)}><img src={eye} alt="" /></button>
        </div>
        {error && <p role="alert">{error}</p>}
        <button className="sc-login-submit" disabled={busy}>{busy ? "Entrando…" : teacher ? "Entrar como professor" : "Entrar como aluno"}</button>
        <button type="button" className="sc-password-toggle" onClick={() => setVisible(!visible)}><img src={eye} alt="" />{visible ? "Ocultar senha" : "Mostrar senha"}</button>
      </form>
      <section className="sc-login-demo">
        <h2>Conheça os dois lados do Sincro</h2>
        <p>Dados fictícios para explorar o fluxo.</p>
        <button type="button" className="sc-secondary" disabled={busy} onClick={() => { setTeacher(!teacher); setError(""); }}>{teacher ? "Usar perfil de aluno" : "Usar perfil de professor"}</button>
        <details><summary>Credenciais da demonstração</summary><p>{teacher ? "professor@sincro.test" : "aluno@sincro.test"} · Senha: sincro-demo</p></details>
      </section>
      <Link className="sc-login-back" to="/">Voltar para a página inicial</Link>
    </main>
  </div>;
}

// Reúne a lista de turmas e os formulários de criação e ingresso.
function Classes({ teacher, user, classes, activities, update, email }) {
  const [search, setSearch] = useState("");
  const [form, setForm] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const pending = activities.filter((item) => status(item, email) !== "Entregue");

  function submit(event) {
    event.preventDefault();
    const value = new FormData(event.currentTarget).get("value").trim();
    if (!value) return setError(teacher ? "Informe o nome da turma." : "Informe o código.");
    if (teacher) {
      const id = crypto.randomUUID();
      const failure = update((data) => ({ ...data, classes: [...data.classes, { id, name: value, code: id.slice(0, 8).toUpperCase(), members: [] }] }));
      if (failure) return setError(failure);
      navigate("/turma/" + id, { state: { notice: "Turma criada." } });
    } else {
      const result = update((data) => {
        const found = data.classes.find((item) => item.code === value.toUpperCase());
        if (!found) throw new Error("Código de turma inválido.");
        if (found.members.includes(email)) throw new Error("Você já está nesta turma.");
        return { ...data, classes: data.classes.map((item) => item.id === found.id ? { ...item, members: [...item.members, email] } : item) };
      });
      if (result) return setError(result);
      setForm(false);
      setError("");
      navigate("/home", { state: { notice: "Você entrou na turma." } });
    }
  }

  return <>
    <div className="sc-heading"><div><small>{teacher ? "ESPAÇO DO PROFESSOR" : "SEU APRENDIZADO, CONECTADO"}</small><h1>{teacher ? "Painel do professor" : "Olá, " + user.name.split(" ")[0]}</h1></div><button onClick={() => { setForm(!form); setError(""); }}>{teacher ? "Criar turma" : "Entrar em turma"}</button></div>
    {form && <form className="sc-card" onSubmit={submit}><label>{teacher ? "Nome da turma" : "Código da turma"}<input name="value" required autoFocus /></label>{error && <p role="alert">{error}</p>}<div className="sc-actions"><button>{teacher ? "Criar" : "Entrar"}</button><button type="button" className="sc-quiet" onClick={() => setForm(false)}>Cancelar</button></div></form>}
    {!teacher && <div className="sc-stats sc-fade-content">{[[classes.length, "Turmas"], [pending.length, "Para entregar"], [activities.length - pending.length, "Entregues"]].map(([value, label]) => <div className="sc-card" key={label}><strong>{value}</strong><small>{label}</small></div>)}</div>}
    <div className="sc-heading"><h2>Minhas turmas</h2><input aria-label="Buscar turma" placeholder="Buscar turma…" value={search} onChange={(event) => setSearch(event.target.value)} /></div>
    {classes.length === 0 ? <div className="sc-card">Você ainda não tem turmas.</div> : <div className="sc-grid">
      {classes.filter((item) => item.name.toLowerCase().includes(search.toLowerCase())).map((item) => <Link className="sc-card sc-class" key={item.id} to={"/turma/" + item.id}><div className="sc-cover" aria-hidden="true">▤</div><h3>{item.name}</h3><p>{teacher ? item.members.length + " aluno(s)" : "Prof. Rafael Almeida"}</p><small>{activities.filter((activity) => activity.classId === item.id).length} atividade(s)</small></Link>)}
      {search && !classes.some((item) => item.name.toLowerCase().includes(search.toLowerCase())) && <p>Nenhuma turma encontrada.</p>}
    </div>}
  </>;
}

// Exibe prazos e estados em links reutilizados por turma e agenda.
function ActivityList({ activities, email }) {
  return <div className="sc-list">{activities.map((item) => <Link className="sc-card sc-row" key={item.id} to={`/atividade/${item.classId}/${item.id}`}><div><strong>{item.title}</strong><small>{formatDate(item.deadline)}</small></div>{email && <span className="sc-status" data-status={status(item, email)}>{status(item, email)}</span>}</Link>)}</div>;
}

// Apresenta o detalhe autorizado e o código de ingresso do professor.
function ClassPage({ classes, teacher, activities, email }) {
  const { classId } = useParams();
  const group = classes.find((item) => item.id === classId);
  const [notice, setNotice] = useState("");
  if (!group) return <Message title="Acesso negado ou turma inexistente" />;
  const items = activities.filter((item) => item.classId === classId);

  async function copy() {
    try {
      await navigator.clipboard.writeText(group.code);
      setNotice("Código copiado.");
    } catch {
      setNotice("Selecione o código para copiar manualmente.");
    }
  }

  return <><Link to={teacher ? "/painel-professor" : "/home"}>← Minhas turmas</Link><div className="sc-heading"><h1>{group.name}</h1>{teacher && <Link className="sc-button" to={"/create-activity?turma=" + classId}>Nova atividade</Link>}</div>
    {teacher && <div className="sc-card sc-row"><span>Código de ingresso <strong>{group.code}</strong></span><button className="sc-quiet" onClick={copy}>Copiar</button><span role="status">{notice}</span></div>}
    <h2>Atividades</h2>{items.length ? <ActivityList activities={items} email={!teacher && email} /> : <p className="sc-card">Esta turma ainda não tem atividades.</p>}</>;
}

// Publica uma atividade na turma selecionada com prazo no horário de São Paulo.
function Publish({ classes, update }) {
  const navigate = useNavigate();
  const { search } = useLocation();
  const selected = new URLSearchParams(search).get("turma") ?? "";
  const [error, setError] = useState("");

  function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const classId = form.get("classId");
    const title = form.get("title").trim();
    const instructions = form.get("instructions").trim();
    const deadline = new Date(form.get("deadline") + ":00-03:00");
    if (!classes.some((item) => item.id === classId) || !title || !instructions || !Number.isFinite(deadline.getTime())) return setError("Revise a turma, o título, as instruções e o prazo.");
    const failure = update((data) => ({ ...data, activities: [...data.activities, { id: crypto.randomUUID(), classId, title, instructions, deadline: deadline.toISOString(), deliveries: {} }] }));
    if (failure) return setError(failure);
    navigate("/turma/" + classId, { state: { notice: "Atividade publicada." } });
  }

  return <section className="sc-card"><h1>Publicar atividade</h1><form onSubmit={submit}>
    <label>Turma<select name="classId" defaultValue={selected} required><option value="">Selecione</option>{classes.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
    <label>Título<input name="title" maxLength={120} required /></label>
    <label>Instruções<textarea name="instructions" maxLength={5000} required /></label>
    <label>Prazo (horário de São Paulo)<input name="deadline" type="datetime-local" required /></label>
    {error && <p role="alert">{error}</p>}<button>Publicar atividade</button>
  </form></section>;
}

// Exibe a entrega do próprio aluno ou o acompanhamento do professor.
function Activity({ activities, classes, teacher, email, update }) {
  const { activityId, classId } = useParams();
  const item = activities.find((entry) => entry.id === activityId && entry.classId === classId);
  const group = classes.find((entry) => entry.id === classId);
  const [error, setError] = useState("");
  if (!item || !group) return <Message title="Acesso negado ou atividade inexistente" />;
  const delivery = item.deliveries[email];

  function submit(event) {
    event.preventDefault();
    const body = new FormData(event.currentTarget).get("body").trim();
    if (!body) return setError("Escreva sua entrega antes de enviar.");
    setError(update((data) => ({ ...data, activities: data.activities.map((entry) => {
      if (entry.id !== item.id || entry.deliveries[email]) return entry;
      return { ...entry, deliveries: { ...entry.deliveries, [email]: { body, createdAt: new Date().toISOString() } } };
    }) })) || "");
  }

  return <><Link to={"/turma/" + classId}>← {group.name}</Link><section className="sc-card"><h1>{item.title}</h1><p>Prazo: {formatDate(item.deadline)}</p><p className="sc-text">{item.instructions}</p>{!teacher && <span className="sc-status" data-status={status(item, email)}>{status(item, email)}</span>}</section>
    <section className="sc-card"><h2>{teacher ? "Acompanhar entregas" : "Sua entrega"}</h2>
      {teacher ? <>
        {!group.members.length ? <p>Esta turma ainda não tem alunos.</p> : !Object.keys(item.deliveries).length && <p>Nenhuma entrega recebida.</p>}
        {group.members.map((member) => <div className="sc-member" key={member}><strong>{accounts[member]?.name ?? member}</strong><span className="sc-status" data-status={status(item, member)}>{status(item, member)}</span>{item.deliveries[member] && <details><summary>Ver entrega</summary><p>{formatDate(item.deliveries[member].createdAt)}</p><p className="sc-text">{item.deliveries[member].body}</p></details>}</div>)}
      </> : delivery ? <><p role="status">Enviada em {formatDate(delivery.createdAt)}</p><p className="sc-text">{delivery.body}</p></> : <form onSubmit={submit}>
        <label>Texto da entrega<textarea name="body" maxLength={10000} required /></label>{error && <p role="alert">{error}</p>}<button>Enviar entrega</button>
      </form>}
    </section></>;
}

// Organiza os prazos por dia sem depender do fuso do dispositivo.
function AgendaView({ activities, email }) {
  const [date, setDate] = useState("");
  const day = new Intl.DateTimeFormat("sv-SE", { timeZone: "America/Sao_Paulo" });
  const [month, setMonth] = useState(() => day.format(new Date()).slice(0, 7));
  const [year, monthNumber] = month.split("-").map(Number);
  const first = new Date(Date.UTC(year, monthNumber - 1, 1));
  const length = new Date(Date.UTC(year, monthNumber, 0)).getUTCDate();
  const offset = (first.getUTCDay() + 6) % 7;
  const monthName = new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric", timeZone: "UTC" }).format(first);
  const markers = new Set(activities.map((item) => day.format(new Date(item.deadline))));

  // Troca o mês exibido sem alterar o prazo selecionado.
  function shiftMonth(delta) {
    setMonth(new Date(Date.UTC(year, monthNumber - 1 + delta, 1)).toISOString().slice(0, 7));
  }

  const ordered = [...activities].sort((a, b) => Date.parse(a.deadline) - Date.parse(b.deadline));
  const listed = date ? ordered.filter((item) => day.format(new Date(item.deadline)) === date) : ordered;
  const days = [...new Set(listed.map((item) => day.format(new Date(item.deadline))))];
  return <><div className="sc-heading"><h1>Agenda e pendências</h1></div>
    <section className="sc-card sc-calendar" aria-label="Calendário de prazos">
      <div className="sc-row"><button type="button" className="sc-quiet" aria-label="Mês anterior" onClick={() => shiftMonth(-1)}>‹</button><strong aria-live="polite">{monthName}</strong><button type="button" className="sc-quiet" aria-label="Próximo mês" onClick={() => shiftMonth(1)}>›</button></div>
      <div className="sc-days">
        {["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"].map((label) => <small key={label}>{label}</small>)}
        {Array.from({ length: offset }, (_, index) => <span key={"empty-" + index} />)}
        {Array.from({ length }, (_, index) => {
          const number = index + 1;
          const key = month + "-" + String(number).padStart(2, "0");
          return <button type="button" key={key} aria-label={number + " de " + monthName + (markers.has(key) ? ", com prazo" : "")} aria-pressed={date === key} onClick={() => setDate(key)}>{number}{markers.has(key) && <span aria-hidden="true"> •</span>}</button>;
        })}
      </div>
    </section>
    {date && <button className="sc-quiet" onClick={() => setDate("")}>Ver todos os prazos</button>}
    {days.length ? days.map((key) => <section key={key}><h2>{key.split("-").reverse().join("/")}</h2><ActivityList email={email} activities={listed.filter((item) => day.format(new Date(item.deadline)) === key)} /></section>) : <p className="sc-card">Nenhum prazo neste período.</p>}</>;
}

// Carrega o estado local e aplica os limites de navegação da demonstração.
export default function Campus() {
  const [email, setEmail] = useState(() => sessionStorage.getItem("sincro-demo-user"));
  const [data, setData] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("sincro-demo-data")) ?? initial;
    } catch {
      return initial;
    }
  });
  const [error, setError] = useState("");
  const user = accounts[email];
  const teacher = user?.role === "professor";
  const start = teacher ? "/painel-professor" : "/home";
  const navigate = useNavigate();
  const location = useLocation();
  const classes = data.classes.filter((item) => teacher || item.members.includes(email));
  const activities = data.activities.filter((item) => classes.some((group) => group.id === item.classId));

  function update(change) {
    try {
      const current = JSON.parse(localStorage.getItem("sincro-demo-data")) ?? data;
      const next = change(current);
      localStorage.setItem("sincro-demo-data", JSON.stringify(next));
      setData(next);
      setError("");
      return "";
    } catch (failure) {
      const message = failure instanceof DOMException ? "Não foi possível salvar neste navegador." : failure.message;
      setError(message);
      return message;
    }
  }

  function login(account) {
    sessionStorage.setItem("sincro-demo-user", account);
    setEmail(account);
    navigate(accounts[account].role === "professor" ? "/painel-professor" : "/home", { replace: true });
  }

  function logout() {
    sessionStorage.removeItem("sincro-demo-user");
    setEmail(null);
    setError("");
    navigate("/login", { replace: true });
  }

  if (location.pathname === "/") return <Welcome target={user ? start : "/login"} signedIn={Boolean(user)} />;
  if (location.pathname === "/login") return user ? <Navigate to={start} replace /> : <Login onLogin={login} />;
  if (!user) return <Navigate to="/login" replace state={{ expired: true }} />;

  const nav = [[start, teacher ? "Turmas do professor" : "Minhas turmas", "▤"], ...(!teacher ? [["/agenda", "Minha agenda", "▦"]] : []), ["/perfil", "Meu perfil", "○"], ["/configuracoes", "Configurações", "⚙"]];
  return <div className="sc-app"><aside className="sc-sidebar"><Link className="sc-logo" to={start}>Sincro<span>.</span></Link><small>ETEC BENTO QUIRINO</small><nav aria-label="Menu principal">{nav.map(([to, label, icon]) => <Link key={to} to={to} aria-current={location.pathname === to ? "page" : undefined}><span aria-hidden="true">{icon}</span>{label}</Link>)}</nav><footer><strong>{user.name}</strong><button className="sc-quiet" onClick={logout}>Sair</button></footer></aside>
    <div className="sc-workspace"><header><Link to={start}>Seu espaço</Link><button className="sc-quiet" onClick={logout}>Sair</button></header><main>
      {(error || location.state?.notice) && <p className="sc-notice" role={error ? "alert" : "status"}>{error || location.state.notice}</p>}
      <Routes>
        <Route path="/home" element={teacher ? <Navigate to={start} replace /> : <Classes {...{ user, classes, activities, update, email }} />} />
        <Route path="/painel-professor" element={teacher ? <Classes {...{ teacher, user, classes, activities, update, email }} /> : <Message title="Acesso negado" />} />
        <Route path="/turma/:classId" element={<ClassPage {...{ classes, teacher, activities, email }} />} />
        <Route path="/create-activity" element={teacher ? <Publish {...{ classes, update }} /> : <Message title="Acesso negado" />} />
        <Route path="/atividade/:classId/:activityId" element={<Activity {...{ activities, classes, teacher, email, update }} />} />
        <Route path="/agenda" element={teacher ? <Message title="Acesso negado" to={start} /> : <AgendaView {...{ activities, email }} />} />
        <Route path="/perfil" element={<section className="sc-card"><h1>Meu perfil</h1><h2>{user.name}</h2><p>{email}</p><p>{teacher ? "Professor" : "Aluna"} · Etec Bento Quirino</p></section>} />
        <Route path="/configuracoes" element={<section className="sc-card"><h1>Configurações</h1><p>Idioma: Português (Brasil)</p><p>Horário: São Paulo</p><button className="sc-quiet" onClick={logout}>Sair da conta</button></section>} />
        <Route path="*" element={<Message title="Página inexistente" to={start} />} />
      </Routes>
    </main></div></div>;
}


