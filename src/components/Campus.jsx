// Interface acadêmica com dados fictícios persistidos neste navegador.
import { useEffect, useRef, useState } from "react";
import { Link, Navigate, Route, Routes, useLocation, useNavigate, useParams } from "react-router-dom";
import "../assets/Campus.css";
import brand from "../../DEV/docs/initialDocs/Sincro/Logo original.png";
import eye from "../../DEV/docs/initialDocs/Sincro/Icône/eye.png";
import warning from "../../DEV/docs/initialDocs/Sincro/Icône/warn.png";
import shield from "../../DEV/docs/initialDocs/Sincro/Icône/shield.png";
import check from "../../DEV/docs/initialDocs/Sincro/Icône/check.png";
import calendar from "../../DEV/docs/initialDocs/Sincro/Icône/calendar.png";
import file from "../../DEV/docs/initialDocs/Sincro/Icône/file.png";
import book from "../../DEV/docs/initialDocs/Sincro/Icône/book.png";
import people from "../../DEV/docs/initialDocs/Sincro/Icône/people.png";
import searchIcon from "../../DEV/docs/initialDocs/Sincro/Icône/search.png";
import grid from "../../DEV/docs/initialDocs/Sincro/Icône/grid.png";
import profileIcon from "../../DEV/docs/initialDocs/Sincro/Icône/user.png";
import settingsIcon from "../../DEV/docs/initialDocs/Sincro/Icône/settings.png";

const accounts = Object.assign(Object.create(null), {
  "aluno@sincro.test": { name: "Marina Oliveira", role: "aluno" },
  "professor@sincro.test": { name: "Rafael Almeida", role: "professor" },
});

const initial = {
  classes: [{ id: "ds", name: "Desenvolvimento de Sistemas", code: "SINCRO", members: ["aluno@sincro.test"] }],
  activities: [{ id: "diagrama", classId: "ds", title: "Diagrama de casos de uso", instructions: "Modele os principais casos de uso do projeto.", deadline: new Date(Date.now() + 86400000).toISOString(), deliveries: {} }],
};
const staticDemo = ["pages", "vercel"].includes(import.meta.env.MODE);

// Consulta o catálogo ou envia uma alteração autenticada pela sessão do navegador.
async function classRequest(path = "", values, signal) {
  const response = await fetch("/api/classes" + path, {
    method: values ? "POST" : "GET",
    headers: values ? { "Content-Type": "application/json" } : undefined,
    body: values ? JSON.stringify(values) : undefined,
    signal,
  });
  return { ...await response.json(), status: response.status };
}

const formatDate = (date) => new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "short", timeStyle: "short", timeZone: "America/Sao_Paulo",
}).format(new Date(date));

// Deriva o estado a partir da entrega e do prazo da atividade.
function status(activity, email) {
  if (activity.deliveries?.[email]) return "Entregue";
  return Date.parse(activity.deadline) < Date.now() ? "Atrasada" : "Pendente";
}

// Mostra um retorno de navegação para recursos ausentes ou restritos.
function Message({ title, to = "/home", code = 403 }) {
  const missing = code === 404;
  return <section className="sc-card sc-account sc-route-message">
    <img src={missing ? searchIcon : shield} alt="" width="24" height="24" />
    <p>{code}</p>
    <h1>{title}</h1>
    <p>{missing ? "Confira o endereço ou volte para suas turmas." : "Este conteúdo não está disponível para sua conta."}</p>
    <Link className="sc-button" to={to}>Voltar para minhas turmas</Link>
  </section>;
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

// Consulta a API de sessão pela mesma origem usada pelo aplicativo.
async function authRequest(action, body, signal) {
  // As hospedagens estáticas usam as duas contas fictícias da demonstração.
  if (staticDemo) {
    const key = "sincro-demo-user";
    if (action === "logout") {
      sessionStorage.removeItem(key);
      return {};
    }
    const email = action === "login" ? body.email : sessionStorage.getItem(key);
    if (!accounts[email] || (action === "login" && body.password !== "sincro-demo")) {
      return { status: 401, code: action === "login" ? "INVALID_CREDENTIALS" : "NO_SESSION" };
    }
    if (action === "login") sessionStorage.setItem(key, email);
    return { user: { ...accounts[email], email } };
  }
  const response = await fetch(`/api/auth/${action}`, {
    method: action === "session" ? "GET" : "POST",
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
    signal,
  });
  if (response.status === 204) return {};
  const result = await response.json();
  return { ...result, status: response.status };
}

// Envia credenciais à API e compartilha o formulário entre os perfis.
function Login({ onLogin, expired }) {
  const [teacher, setTeacher] = useState(false);
  const [visible, setVisible] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const emailField = useRef(null);
  const pendingLogin = useRef(null);
  useEffect(() => () => pendingLogin.current?.abort(), []);

  // Inicia a sessão da conta digitada e evita envios concorrentes.
  async function submit(event) {
    event.preventDefault();
    if (pendingLogin.current !== null) return;
    const { email: emailInput, password: passwordInput } = event.currentTarget.elements;
    const email = emailInput.value.trim().toLowerCase();
    const password = passwordInput.value;
    const emailError = !email ? "Informe seu e-mail." : emailInput.validity.typeMismatch ? "Digite um e-mail válido." : "";
    const passwordError = password ? "" : "Informe sua senha.";
    setFieldErrors({ email: emailError, password: passwordError });
    setError("");
    if (emailError || passwordError) {
      (emailError ? emailInput : passwordInput).focus();
      return;
    }
    setBusy(true);
    const controller = new AbortController();
    pendingLogin.current = controller;
    try {
      const result = await authRequest("login", { email, password }, controller.signal);
      if (result.user) onLogin(result);
      else if (result.code === "INVALID_CREDENTIALS") setError("E-mail ou senha incorretos.");
      else if (result.code === "RATE_LIMITED") setError("Muitas tentativas. Aguarde um minuto e tente novamente.");
      else if (result.code === "INVALID_INPUT") setError("Revise o e-mail e a senha.");
      else setError("Não foi possível entrar. Tente novamente.");
    } catch {
      if (!controller.signal.aborted) setError("Não foi possível entrar. Tente novamente.");
    } finally {
      pendingLogin.current = null;
      if (!controller.signal.aborted) setBusy(false);
    }
  }

  // Limpa o feedback do campo editado e a rejeição da tentativa anterior.
  function clearError(event) {
    const { name } = event.currentTarget;
    setFieldErrors((current) => ({ ...current, [name]: "" }));
    setError("");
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
      {expired && <p className="sc-session-notice" role="status">Sua sessão expirou. Entre novamente.</p>}
      <form onSubmit={submit} noValidate aria-busy={busy}>
        <div className="sc-login-field">
          <label>E-mail institucional<input ref={emailField} name="email" type="email" maxLength={254} autoComplete="username" placeholder={teacher ? "rafael@etec.sp.gov.br" : "marina@aluno.etec.sp.gov.br"} required readOnly={busy} aria-invalid={Boolean(fieldErrors.email)} aria-describedby={fieldErrors.email ? "sc-login-email-error" : undefined} onChange={clearError} /></label>
          {fieldErrors.email && <p id="sc-login-email-error" className="sc-field-error" role="alert">{fieldErrors.email}</p>}
        </div>
        <div className="sc-login-field">
          <div className="sc-password">
            <label>Senha<input name="password" type={visible ? "text" : "password"} maxLength={256} autoComplete="current-password" placeholder="••••••••••" required readOnly={busy} aria-invalid={Boolean(fieldErrors.password)} aria-describedby={fieldErrors.password ? "sc-login-password-error" : undefined} onChange={clearError} /></label>
            <button type="button" className="sc-password-icon" aria-label={visible ? "Ocultar senha" : "Mostrar senha"} onClick={() => setVisible(!visible)}><img src={eye} alt="" /></button>
          </div>
          {fieldErrors.password && <p id="sc-login-password-error" className="sc-field-error" role="alert">{fieldErrors.password}</p>}
        </div>
        {error && <p className="sc-login-error" role="alert"><img src={warning} alt="" />{error}</p>}
        <button className="sc-login-submit" disabled={busy}>{busy ? "Entrando…" : teacher ? "Entrar como professor" : "Entrar como aluno"}</button>
        <button type="button" className="sc-password-toggle" onClick={() => setVisible(!visible)}><img src={eye} alt="" />{visible ? "Ocultar senha" : "Mostrar senha"}</button>
      </form>
      <span className="sc-login-status" role="status">{busy ? "Entrando…" : ""}</span>
      <section className="sc-login-demo">
        <h2>Conheça os dois lados do Sincro</h2>
        <p>Dados fictícios para explorar o fluxo.</p>
        <button type="button" className="sc-secondary" disabled={busy} onClick={() => { setTeacher(!teacher); setError(""); }}>{teacher ? "Usar perfil de aluno" : "Usar perfil de professor"}</button>
        {(import.meta.env.DEV || staticDemo || import.meta.env.VITE_SINCRO_DEMO === "true") && <details><summary>Credenciais da demonstração</summary><p>{teacher ? "professor@sincro.test" : "aluno@sincro.test"} · Senha: sincro-demo</p></details>}
      </section>
      <Link className="sc-login-back" to="/">Voltar para a página inicial</Link>
    </main>
  </div>;
}

// Reúne a lista de turmas e os formulários de criação e ingresso.
function Classes({ teacher, user, classes, activities, update, email, saveClass, loadError, retry }) {
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [existing, setExisting] = useState(null);
  const [busy, setBusy] = useState(false);
  const dialog = useRef(null);
  const submitting = useRef(false);
  const navigate = useNavigate();
  const pending = activities.filter((item) => status(item, email) !== "Entregue");
  const [dashboardDate, setDashboardDate] = useState("");
  const upcoming = (dashboardDate || teacher ? activities : pending).filter((item) => dashboardDate
    ? calendarDay.format(new Date(item.deadline)) === dashboardDate
    : status(item, email) === "Pendente")
    .sort((first, second) => Date.parse(first.deadline) - Date.parse(second.deadline)).slice(0, 3);
  const visibleClasses = classes?.filter((item) => item.name.toLowerCase().includes(search.trim().toLowerCase()));
  const empty = classes?.length === 0;
  const action = teacher ? "Criar turma" : "Entrar em turma";

  // Abre o formulário e limpa o retorno da tentativa anterior.
  function openForm() {
    setError("");
    setExisting(null);
    dialog.current.querySelector("form").reset();
    dialog.current.showModal();
  }

  // Persiste a ação no catálogo autorizado e só navega após a confirmação.
  async function submit(event) {
    event.preventDefault();
    if (submitting.current) return;
    const field = event.currentTarget.elements.namedItem("value");
    const value = field.value.trim();
    if (!value) {
      field.focus();
      return setError(teacher ? "Informe o nome da turma." : "Informe o código.");
    }
    if (saveClass) {
      submitting.current = true;
      setBusy(true);
      setError("");
      setExisting(null);
      try {
        const result = await saveClass(value);
        if (result.status === 409) {
          setExisting(result.class);
          return;
        }
        if (!result.class) {
          setError(result.code === "INVALID_CODE" ? "Código de turma inválido." : "Não foi possível salvar. Tente novamente.");
          return;
        }
        dialog.current?.close();
        navigate(teacher ? "/turma/" + result.class.id : "/home", {
          state: teacher ? { created: true } : { notice: `Você entrou na turma ${result.class.name}.` },
        });
      } catch {
        setError("Não foi possível salvar. Tente novamente.");
      } finally {
        submitting.current = false;
        setBusy(false);
      }
      return;
    }
    if (teacher) {
      const id = crypto.randomUUID();
      const failure = update((data) => ({ ...data, classes: [...data.classes, { id, name: value, code: id.slice(0, 8).toUpperCase(), members: [] }] }));
      if (failure) return setError(failure);
      navigate("/turma/" + id, { state: { created: true } });
    } else {
      const group = classes.find((item) => item.code === value.toUpperCase());
      if (group) {
        setExisting(group);
        return;
      }
      let groupName;
      const result = update((data) => {
        const found = data.classes.find((item) => item.code === value.toUpperCase());
        if (!found) throw new Error("Código de turma inválido.");
        groupName = found.name;
        if (found.members.includes(email)) return data;
        return { ...data, classes: data.classes.map((item) => item.id === found.id ? { ...item, members: [...item.members, email] } : item) };
      });
      if (result) return setError(result);
      dialog.current.close();
      setError("");
      navigate("/home", { state: { notice: `Você entrou na turma ${groupName}.` } });
    }
  }

  return <>
    <div className="sc-heading sc-class-heading">
      <div><p className="sc-eyebrow">{teacher && !empty ? "Painel do professor" : "Seu aprendizado, conectado"}</p><h1>{empty ? "Minhas turmas" : `Olá, ${user.name.split(" ")[0]}`}</h1><p>{empty ? "Tudo pronto para a sua próxima turma." : teacher ? "Organize suas turmas e acompanhe as entregas." : "Acompanhe suas turmas e os próximos prazos."}</p></div>
      <button onClick={openForm} disabled={!classes}>{action}</button>
    </div>
    <dialog ref={dialog} className="sc-class-dialog" aria-labelledby="sc-class-dialog-title" onCancel={(event) => { if (busy) event.preventDefault(); }}>
      <div className="sc-heading"><h2 id="sc-class-dialog-title">{action}</h2><button type="button" className="sc-quiet" aria-label="Fechar" disabled={busy} onClick={() => dialog.current.close()}>×</button></div>
      <p>{teacher ? "Escolha o nome da turma." : "Digite o código compartilhado pelo seu professor."}</p>
      <form noValidate onSubmit={submit} aria-busy={busy}>
        <label>{teacher ? "Nome da turma" : "Código da turma"}<input name="value" required autoFocus maxLength={teacher ? 120 : 32} readOnly={busy} aria-invalid={Boolean(error)} aria-describedby={error ? "sc-class-form-error" : undefined} onChange={() => { setError(""); setExisting(null); }} /></label>
        {error && <p id="sc-class-form-error" role="alert">{error}</p>}
        {existing && <p role="status">Você já faz parte de {existing.name}.</p>}
        <div className="sc-actions">
          {existing ? <Link className="sc-button" to={"/turma/" + existing.id} onClick={() => dialog.current.close()}>Abrir minha turma</Link> : <button disabled={busy}>{busy ? "Salvando…" : teacher ? "Criar turma" : "Confirmar ingresso"}</button>}
          <button type="button" className="sc-quiet" disabled={busy} onClick={() => dialog.current.close()}>Cancelar</button>
        </div>
      </form>
    </dialog>
    {classes && !empty && <div className="sc-stats sc-fade-content">{(teacher
      ? [[classes.length, "Turmas"], [activities.length, "Atividades publicadas"], [activities.reduce((total, item) => total + Object.keys(item.deliveries ?? {}).length, 0), "Entregas recebidas"]]
      : [[classes.length, "Turmas"], [pending.length, "Atividades para entregar"], [activities.length - pending.length, "Atividades entregues"]]
    ).map(([value, label], index) => <div className="sc-card sc-class-stat" key={label}><img src={[book, calendar, check][index]} alt="" /><div><strong>{String(value).padStart(2, "0")}</strong><small>{label}</small></div></div>)}</div>}
    <div className={empty ? undefined : "sc-dashboard-layout"}>
    <section aria-label="Turmas cadastradas">
    {!empty && <div className="sc-heading sc-class-search"><h2>Minhas turmas</h2><label className="sc-search-field"><img src={searchIcon} alt="" /><input aria-label="Buscar turma" placeholder="Buscar turma…" value={search} onChange={(event) => setSearch(event.target.value)} /></label></div>}
    {loadError ? <div className="sc-card"><p role="alert">Não foi possível carregar as turmas.</p><button onClick={retry}>Tentar novamente</button></div>
      : !classes ? <div role="status"><p>Carregando turmas…</p><div className="sc-grid" aria-hidden="true">
        {[1, 2, 3].map((slot) => <div key={slot} className="sc-card sc-class-placeholder"><span /><span /></div>)}
      </div></div>
      : empty ? <div className="sc-card sc-class-empty"><img src={book} alt="" /><h2>{teacher ? "Sua próxima turma começa aqui" : "Sua primeira turma começa aqui"}</h2><p>{teacher ? "Crie uma turma e compartilhe o código com seus alunos." : "Peça o código da turma ao seu professor."}</p><button onClick={openForm}>{action}</button></div>
      : visibleClasses.length === 0 ? <p>Nenhuma turma encontrada.</p>
      : <div className="sc-grid">
        {visibleClasses.map((item) => <Link className="sc-card sc-class" key={item.id} to={"/turma/" + item.id}><div className="sc-cover"><img src={book} alt="" /></div><h3>{item.name}</h3><p>{teacher ? item.members.length + " aluno(s)" : item.teacherName || "Rafael Almeida"}</p><div className="sc-class-meta"><small>{activities.filter((activity) => activity.classId === item.id).length} atividade(s)</small><span aria-hidden="true">›</span></div></Link>)}
      </div>}
    </section>
    {classes?.length > 0 && <aside className="sc-dashboard-rail">
      <DeadlineCalendar activities={activities} date={dashboardDate} onSelect={setDashboardDate} />
      <section className="sc-card sc-upcoming" aria-labelledby="sc-upcoming-title">
        <div className="sc-heading"><h2 id="sc-upcoming-title">{dashboardDate ? "Prazos do dia" : "Próximos prazos"}</h2>
          {dashboardDate ? <button type="button" className="sc-quiet" onClick={() => setDashboardDate("")}>Limpar</button> : !teacher && <Link to="/agenda">Ver agenda</Link>}</div>
        {upcoming.length ? <ActivityList activities={upcoming} email={!teacher && email} classes={classes} /> : <p>Nenhum prazo neste período.</p>}
      </section>
    </aside>}
    </div>
  </>;
}

// Exibe prazos e estados em links reutilizados por turma e agenda.
function ActivityList({ activities, email, classes }) {
  return <div className="sc-list">{activities.map((item) => <Link className="sc-card sc-activity-row" key={item.id} to={`/atividade/${item.classId}/${item.id}`}><span className="sc-activity-icon"><img src={file} alt="" /></span><div><strong>{item.title}</strong><small>{[classes?.find((group) => group.id === item.classId)?.name, formatDate(item.deadline)].filter(Boolean).join(" · ")}</small></div>{email && <span className="sc-status" data-status={status(item, email)}>{status(item, email)}</span>}<span className="sc-row-chevron" aria-hidden="true">›</span></Link>)}</div>;
}

// Reúne as publicações das turmas autorizadas e permite filtrá-las por turma.
function TeacherActivities({ activities, classes }) {
  const [classId, setClassId] = useState("");
  const visible = classId ? activities.filter((item) => item.classId === classId) : activities;
  return <>
    <div className="sc-heading sc-page-heading"><div><h1>Atividades</h1><p>Acompanhe as publicações e entregas das suas turmas.</p></div>
      <Link className="sc-button" to={classes.length ? "/create-activity" : "/painel-professor"}>{classes.length ? "Nova atividade" : "Ir para minhas turmas"}</Link>
    </div>
    <section className="sc-card sc-class-activities">
      {classes.length > 0 && <label className="sc-activity-filter"><span id="sc-teacher-activity-class-label">Turma</span><select aria-labelledby="sc-teacher-activity-class-label" value={classId} onChange={(event) => setClassId(event.target.value)}>
        <option value="">Todas as turmas</option>
        {classes.map((group) => <option key={group.id} value={group.id}>{group.name}</option>)}
      </select></label>}
      {visible.length ? <ActivityList activities={visible} classes={classes} /> : <p>{classId ? "Esta turma ainda não tem atividades." : "Você ainda não publicou atividades."}</p>}
    </section>
  </>;
}

// Reutiliza o retorno de cópia no detalhe da turma e no acompanhamento.
async function copyClassCode(code) {
  try {
    await navigator.clipboard.writeText(code);
    return "Código copiado.";
  } catch {
    return "Selecione o código para copiar manualmente.";
  }
}

// Apresenta o detalhe autorizado e o código de ingresso do professor.
function ClassPage({ classes, teacher, activities, email }) {
  const { classId } = useParams();
  const group = classes.find((item) => item.id === classId);
  const [notice, setNotice] = useState("");
  const confirmation = useRef(null);
  const heading = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    if (!location.state?.created || !confirmation.current || confirmation.current.open) return;
    confirmation.current.showModal();
    navigate(location.pathname, { replace: true, state: null });
  }, [location, navigate]);
  if (!group) return <Message title="Acesso negado ou turma inexistente" to={teacher ? "/painel-professor" : "/home"} />;
  const items = activities.filter((item) => item.classId === classId);

  async function copy() {
    setNotice(await copyClassCode(group.code));
  }

  return <div className="sc-class-detail"><nav aria-label="Trilha da turma"><Link to={teacher ? "/painel-professor" : "/home"}>← Minhas turmas</Link></nav>
    <div className="sc-heading sc-page-heading"><div><h1 ref={heading} tabIndex={-1}>{group.name}</h1>
      {!teacher && group.teacherName && <p>Professor: {group.teacherName}</p>}</div>
      {teacher && <Link className="sc-button" to={"/create-activity?turma=" + classId}>Nova atividade</Link>}</div>
    {teacher && <section className="sc-card sc-class-code">
      <div className="sc-row"><div><h2>Código de ingresso</h2><strong>{group.code}</strong></div><button className="sc-quiet" onClick={copy}>Copiar código</button></div>
      <p>Compartilhe este código para convidar alunos.</p>{notice && <p role="status">{notice}</p>}
    </section>}
    {teacher && <dialog ref={confirmation} className="sc-class-dialog" aria-labelledby="sc-created-title" onClose={() => heading.current?.focus()}>
      <h2 id="sc-created-title">Turma criada</h2>
      <p>Compartilhe o código de ingresso com seus alunos.</p>
      <p><strong>{group.code}</strong></p>
      <p role="status">{notice}</p>
      <div className="sc-actions">
        <button type="button" onClick={copy}>Copiar código</button>
        <button type="button" className="sc-quiet" onClick={() => confirmation.current.close()}>Fechar</button>
      </div>
    </dialog>}
    <section className="sc-card sc-class-activities">
      <h2>Atividades</h2>{items.length ? <ActivityList activities={items} email={!teacher && email} /> : <p>Esta turma ainda não tem atividades.</p>}
    </section></div>;
}

// Publica uma atividade na turma selecionada com prazo no horário de São Paulo.
function Publish({ classes, update, saveActivity }) {
  const navigate = useNavigate();
  const { search } = useLocation();
  const selected = new URLSearchParams(search).get("turma") ?? "";
  const [error, setError] = useState("");
  const [fields, setFields] = useState({});
  const [busy, setBusy] = useState(false);
  const pending = useRef(false);
  const publication = useRef(null);
  const destination = selected ? "/turma/" + selected : "/painel-professor";

  // Valida os campos e mantém o identificador da tentativa ao repetir o mesmo envio.
  async function submit(event) {
    event.preventDefault();
    if (pending.current) return;
    const element = event.currentTarget;
    const form = new FormData(element);
    const classId = form.get("classId");
    const title = form.get("title").trim();
    const instructions = form.get("instructions").trim();
    const date = form.get("date");
    const time = form.get("time");
    const invalid = {};
    if (!classes.some((item) => item.id === classId)) invalid.classId = "Selecione uma turma.";
    if (!title || title.length > 120) invalid.title = "Informe um título de até 120 caracteres.";
    if (!instructions || instructions.length > 5000) invalid.instructions = "Informe instruções de até 5.000 caracteres.";
    if (!date || !element.elements.date.validity.valid) invalid.date = "Informe uma data válida.";
    if (!time || !element.elements.time.validity.valid) invalid.time = "Informe um horário válido.";
    setFields(invalid);
    setError("");
    const first = Object.keys(invalid)[0];
    if (first) {
      element.elements[first].focus();
      return;
    }

    if (!saveActivity) {
      const deadline = new Date(`${date}T${time}:00-03:00`).toISOString();
      const failure = update((data) => ({ ...data, activities: [...data.activities, { id: crypto.randomUUID(), classId, title, instructions, deadline, deliveries: {} }] }));
      if (failure) return setError(failure);
      navigate("/turma/" + classId, { state: { notice: "Atividade publicada." } });
      return;
    }

    const key = JSON.stringify([classId, title, instructions, date, time]);
    if (publication.current?.key !== key) publication.current = { key, id: crypto.randomUUID() };
    pending.current = true;
    setBusy(true);
    try {
      const result = await saveActivity(classId, { id: publication.current.id, title, instructions, date, time });
      if (!result.activity) {
        setError(result.code === "NOT_FOUND" ? "A turma não está disponível para publicação." : "Não foi possível publicar. Tente novamente.");
        return;
      }
      navigate("/turma/" + classId, { state: { notice: "Atividade publicada." } });
    } catch {
      setError("Não foi possível publicar. Tente novamente.");
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }

  // Associa mensagens aos controles e limpa apenas o erro do campo editado.
  function field(name) {
    return {
      name,
      required: true,
      disabled: busy,
      "aria-invalid": Boolean(fields[name]),
      "aria-describedby": fields[name] ? `publish-${name}` : undefined,
      onChange: () => setFields((current) => ({ ...current, [name]: undefined })),
    };
  }

  return <>
    <Link to={destination}>← Voltar para {selected ? "a turma" : "o painel"}</Link>
    <div className="sc-publish-heading"><h1>Um novo passo para a turma</h1><p>Publique uma atividade com orientações e prazo de entrega.</p></div>
    <div className="sc-publish-layout">
      <section className="sc-card"><h2>Nova atividade</h2>
        <form noValidate aria-busy={busy} onSubmit={submit}>
          <label>Turma<select {...field("classId")} defaultValue={selected}><option value="">Selecione</option>{classes.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select>{fields.classId && <small id="publish-classId" role="alert">{fields.classId}</small>}</label>
          <label>Título<input {...field("title")} maxLength={120} />{fields.title && <small id="publish-title" role="alert">{fields.title}</small>}</label>
          <label>Instruções<textarea {...field("instructions")} maxLength={5000} />{fields.instructions && <small id="publish-instructions" role="alert">{fields.instructions}</small>}</label>
          <div className="sc-publish-deadline">
            <label>Data de entrega<input {...field("date")} type="date" min="0001-01-01" max="9999-12-31" />{fields.date && <small id="publish-date" role="alert">{fields.date}</small>}</label>
            <label>Horário de entrega<input {...field("time")} type="time" />{fields.time && <small id="publish-time" role="alert">{fields.time}</small>}</label>
          </div>
          <p>Horário de São Paulo.</p>
          {error && <p className="sc-publish-error" role="alert">{error}</p>}
          <div className="sc-actions">
            <button type="button" className="sc-quiet" disabled={busy} onClick={() => navigate(destination)}>Cancelar</button>
            <button disabled={busy}>{busy ? "Publicando…" : "Publicar atividade"}</button>
          </div>
        </form>
      </section>
      <aside className="sc-card sc-publish-tip"><h2>Dicas para a atividade</h2><p>Use um título direto, explique o que o aluno deve fazer e confira a data e o horário antes de publicar.</p></aside>
    </div>
  </>;
}

// Exibe a entrega do próprio aluno ou o acompanhamento do professor.
function Activity({ activities, classes, teacher, email, update, saveDelivery, refreshCatalog }) {
  const { activityId, classId } = useParams();
  const item = activities.find((entry) => entry.id === activityId && entry.classId === classId);
  const group = classes.find((entry) => entry.id === classId);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [invalid, setInvalid] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);
  const [deliveryDetail, setDeliveryDetail] = useState(null);
  const [refresh, setRefresh] = useState("");
  const [copyNotice, setCopyNotice] = useState("");
  const deliveryDialog = useRef(null);
  const detailRequest = useRef(null);
  useEffect(() => () => detailRequest.current?.abort(), []);
  if (!item || !group) return <Message title="Acesso negado ou atividade inexistente" />;
  const delivery = item.deliveries?.[email];
  const selectedDelivery = deliveryDetail?.delivery;
  const activityStatus = status(item, email);
  const deliveredCount = teacher ? group.members.filter((member) => item.deliveries?.[member]).length : 0;

  // Mantém as entregas visíveis enquanto consulta o catálogo atualizado.
  async function refreshDeliveries() {
    setRefresh("loading");
    try {
      await refreshCatalog(classId, activityId);
      setRefresh("done");
    } catch {
      setRefresh("error");
    }
  }

  // Carrega o texto somente ao abrir a entrega e cancela a consulta ao fechar.
  async function openDelivery(member) {
    detailRequest.current?.abort();
    setSelectedMember(member);
    const stored = item.deliveries[member];
    setDeliveryDetail(typeof stored.body === "string" ? { delivery: stored } : null);
    deliveryDialog.current.showModal();
    if (typeof stored.body === "string") return;
    const controller = new AbortController();
    detailRequest.current = controller;
    try {
      const result = await classRequest(`/${classId}/activities/${activityId}`, undefined, controller.signal);
      const delivery = result.activity?.deliveries?.[member];
      if (!controller.signal.aborted) setDeliveryDetail(delivery ? { delivery } : { error: true });
    } catch {
      if (!controller.signal.aborted) setDeliveryDetail({ error: true });
    }
  }

  // Usa o nome disponível no catálogo ou na demonstração.
  function memberName(member) {
    return group.memberNames?.[member] ?? accounts[member]?.name ?? member;
  }

  // Mantém o texto no formulário até a gravação ser confirmada.
  async function submit(event) {
    event.preventDefault();
    if (sending) return;
    const field = event.currentTarget.elements.namedItem("body");
    const body = field.value.trim();
    if (!body) {
      setInvalid(true);
      setError("Escreva sua entrega antes de enviar.");
      field.focus();
      return;
    }
    setInvalid(false);
    setError("");
    if (saveDelivery) {
      setSending(true);
      try {
        const result = await saveDelivery(classId, activityId, body);
        if (!result.delivery) throw new Error();
      } catch {
        setError("Não foi possível enviar a entrega. Tente novamente.");
      } finally {
        setSending(false);
      }
      return;
    }
    setError(update((data) => ({ ...data, activities: data.activities.map((entry) => {
      if (entry.id !== item.id || entry.deliveries[email]) return entry;
      return { ...entry, deliveries: { ...entry.deliveries, [email]: { body, createdAt: new Date().toISOString() } } };
    }) })) || "");
  }

  return <article className="sc-activity">
    <nav aria-label="Trilha da atividade"><Link to={"/turma/" + classId}>← {group.name}</Link></nav>
    <header className="sc-activity-header">
      <h1>{item.title}</h1>
      {group.teacherName && <p>{group.teacherName}</p>}
      {teacher ? <p>Prazo: {formatDate(item.deadline)}</p> : <span className="sc-status" data-status={activityStatus}>{activityStatus}</span>}
    </header>
    <div className={teacher ? "sc-activity-content" : "sc-activity-content sc-activity-student"}>
      {!teacher && <section className="sc-card sc-activity-deadline">
        <h2>Prazo de entrega</h2>
        <p><strong>{formatDate(item.deadline)}</strong></p>
        <p>Horário de São Paulo · Entrega em texto</p>
        {activityStatus === "Atrasada" && <p className="sc-activity-late">O prazo passou. Você ainda pode enviar sua entrega.</p>}
      </section>}
      <section className="sc-card"><h2>Sobre a atividade</h2><p className="sc-text">{item.instructions}</p></section>
      <section className="sc-card">
      <div className="sc-heading"><h2>{teacher ? "Acompanhar entregas" : "Sua entrega"}</h2>
        {teacher && refreshCatalog && <button type="button" className="sc-quiet" disabled={refresh === "loading"} onClick={refreshDeliveries}>{refresh === "loading" ? "Atualizando…" : "Atualizar entregas"}</button>}
      </div>
      {teacher ? <>
        {refresh === "done" && <p role="status">Entregas atualizadas.</p>}
        {refresh === "error" && <p role="alert">Não foi possível atualizar as entregas. Tente novamente.</p>}
        {!group.members.length ? <div className="sc-delivery-empty">
          <img src={people} alt="" width="24" height="24" />
          <h3>Esta turma ainda não tem alunos</h3>
          <p>Compartilhe o código de ingresso para convidá-los.</p>
          <div className="sc-row"><strong>{group.code}</strong><button type="button" className="sc-quiet" onClick={async () => setCopyNotice(await copyClassCode(group.code))}>Copiar código</button></div>
          <p role="status">{copyNotice}</p>
        </div> : <>
          <p>{deliveredCount} de {group.members.length} com entrega</p>
          {!deliveredCount && <p>Nenhuma entrega recebida.</p>}
          <ul className="sc-delivery-roster">
            {group.members.map((member) => {
              const memberStatus = status(item, member);
              const name = memberName(member);
              return <li className="sc-member" key={member}>
                <strong><span className="sc-member-avatar" aria-hidden="true">{name.slice(0, 1).toUpperCase()}</span>{name}</strong>
                <span className="sc-status" data-status={memberStatus}>{memberStatus}</span>
                {item.deliveries?.[member] && <button type="button" className="sc-quiet" aria-label={`Ver entrega de ${name}`} onClick={() => openDelivery(member)}>Ver entrega</button>}
              </li>;
            })}
          </ul>
          <dialog className="sc-class-dialog sc-delivery-dialog" ref={deliveryDialog} aria-labelledby="sc-delivery-title" onClose={() => detailRequest.current?.abort()}>
            <form method="dialog">
              <div className="sc-heading"><h2 id="sc-delivery-title">Entrega de {memberName(selectedMember)}</h2><button type="submit" className="sc-quiet" aria-label="Fechar">×</button></div>
              {selectedDelivery && <><p>{item.title} · {formatDate(selectedDelivery.createdAt)}</p><div className="sc-text sc-delivery-body" tabIndex={0}>{selectedDelivery.body}</div></>}
              {!deliveryDetail && <p role="status">Carregando entrega…</p>}
              {deliveryDetail?.error && <p role="alert">Não foi possível ler a entrega. Feche e tente novamente.</p>}
              <div className="sc-actions"><button type="submit">Fechar entrega</button></div>
            </form>
          </dialog>
        </>}
      </> : delivery ? <><p role="status">Enviada em {formatDate(delivery.createdAt)}</p><p className="sc-text">{delivery.body}</p></> : <form noValidate onSubmit={submit} aria-busy={sending}>
        <label>Texto da entrega<textarea name="body" maxLength={10000} required readOnly={sending} aria-invalid={invalid || undefined} aria-describedby={invalid ? "delivery-error" : undefined} /></label>{error && <p id="delivery-error" role="alert">{error}</p>}<button disabled={sending}>{sending ? "Enviando entrega…" : "Enviar entrega"}</button>
      </form>}
      </section>
    </div>
  </article>;
}

// Organiza os prazos por dia sem depender do fuso do dispositivo.
const calendarDay = new Intl.DateTimeFormat("sv-SE", { timeZone: "America/Sao_Paulo" });

// Compartilha a seleção de datas do painel e da agenda.
function DeadlineCalendar({ activities, date, onSelect }) {
  const [month, setMonth] = useState(() => calendarDay.format(new Date()).slice(0, 7));
  const [year, monthNumber] = month.split("-").map(Number);
  const first = new Date(Date.UTC(year, monthNumber - 1, 1));
  const length = new Date(Date.UTC(year, monthNumber, 0)).getUTCDate();
  const offset = (first.getUTCDay() + 6) % 7;
  const monthName = new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric", timeZone: "UTC" }).format(first);
  const markers = new Set(activities.map((item) => calendarDay.format(new Date(item.deadline))));

  // Troca o mês exibido sem alterar o prazo selecionado.
  function shiftMonth(delta) {
    setMonth(new Date(Date.UTC(year, monthNumber - 1 + delta, 1)).toISOString().slice(0, 7));
  }

  return <section className="sc-card sc-calendar" aria-label="Calendário de prazos">
      <h2>Calendário</h2>
      <div className="sc-row"><button type="button" className="sc-quiet" aria-label="Mês anterior" onClick={() => shiftMonth(-1)}>‹</button><strong aria-live="polite">{monthName}</strong><button type="button" className="sc-quiet" aria-label="Próximo mês" onClick={() => shiftMonth(1)}>›</button></div>
      <div className="sc-days">
        {["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"].map((label) => <small key={label}>{label}</small>)}
        {Array.from({ length: offset }, (_, index) => <span key={"empty-" + index} />)}
        {Array.from({ length }, (_, index) => {
          const number = index + 1;
          const key = month + "-" + String(number).padStart(2, "0");
          return <button type="button" key={key} aria-label={number + " de " + monthName + (markers.has(key) ? ", com prazo" : "")} aria-pressed={date === key} onClick={() => onSelect(key)}>{number}{markers.has(key) && <span className="sc-calendar-marker" aria-hidden="true" />}</button>;
        })}
      </div>
    </section>;
}

// Organiza as entregas por dia no horário de São Paulo.
function AgendaView({ activities, classes, email }) {
  const [date, setDate] = useState("");
  const ordered = [...activities].sort((a, b) => Date.parse(a.deadline) - Date.parse(b.deadline));
  const listed = date ? ordered.filter((item) => calendarDay.format(new Date(item.deadline)) === date) : ordered;
  const days = [...new Set(listed.map((item) => calendarDay.format(new Date(item.deadline))))];
  return <>
    <div className="sc-heading sc-page-heading"><div><h1>Minha agenda</h1><p>Acompanhe os prazos e as entregas das suas turmas.</p></div>
      {date && <button className="sc-quiet" onClick={() => setDate("")}>Ver todos os prazos</button>}</div>
    <div className="sc-agenda">
      <div>{days.length ? days.map((key) => <section className="sc-card sc-agenda-day" key={key}>
        <h2>{new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(key))}</h2>
        <ActivityList email={email} classes={classes} activities={listed.filter((item) => calendarDay.format(new Date(item.deadline)) === key)} />
      </section>) : <p className="sc-card">{date ? "Nenhum prazo neste dia." : "Nenhum prazo nas suas turmas."}</p>}</div>
      <DeadlineCalendar activities={activities} date={date} onSelect={setDate} />
    </div>
  </>;
}

// Carrega o estado local e aplica os limites de navegação da demonstração.
export default function Campus() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("sincro-theme") === "dark" ? "dark" : "light";
    } catch {
      return "light";
    }
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("sincro-theme", theme);
    } catch {
      // A preferência continua ativa enquanto a página estiver aberta.
    }
  }, [theme]);
  const [session, setSession] = useState(null);
  const [checking, setChecking] = useState(true);
  const [sessionError, setSessionError] = useState(false);
  const [sessionCheck, setSessionCheck] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    authRequest("session", undefined, controller.signal)
      .then((result) => {
        if (controller.signal.aborted) return;
        if (result.user || result.status === 401) setSession(result);
        else setSessionError(true);
      })
      .catch(() => { if (!controller.signal.aborted) setSessionError(true); })
      .finally(() => { if (!controller.signal.aborted) setChecking(false); });
    return () => controller.abort();
  }, [sessionCheck]);
  const user = session?.user;
  const email = user?.email;
  const teacher = user?.role === "professor";
  const [catalog, setCatalog] = useState(null);
  const [catalogCheck, setCatalogCheck] = useState(0);
  useEffect(() => {
    if (staticDemo || !email) return;
    const controller = new AbortController();
    classRequest(teacher ? "?summary=1" : "", undefined, controller.signal)
      .then((result) => {
        if (controller.signal.aborted) return;
        if (result.status === 401) setSession({ code: result.code });
        else setCatalog({ email, classes: result.classes ?? null, activities: result.activities ?? [], error: result.status !== 200 });
      })
      .catch(() => {
        if (!controller.signal.aborted) setCatalog({ email, classes: null, error: true });
      });
    return () => controller.abort();
  }, [email, teacher, catalogCheck]);
  useEffect(() => {
    if (!session?.expiresAt) return;
    const timer = window.setTimeout(() => setSession({ code: "SESSION_EXPIRED" }), Math.max(0, Date.parse(session.expiresAt) - Date.now()));
    return () => window.clearTimeout(timer);
  }, [session?.expiresAt]);
  const [data, setData] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("sincro-demo-data")) ?? initial;
    } catch {
      return initial;
    }
  });
  const [error, setError] = useState("");
  const start = teacher ? "/painel-professor" : "/home";
  const navigate = useNavigate();
  const location = useLocation();
  const ownCatalog = catalog?.email === email ? catalog : null;
  const classes = staticDemo ? data.classes.filter((item) => teacher || item.members.includes(email)) : ownCatalog?.classes;
  const activities = staticDemo
    ? data.activities.filter((item) => classes?.some((group) => group.id === item.classId))
    : ownCatalog?.activities ?? [];

  // Atualiza o catálogo somente após a resposta da criação ou matrícula.
  async function saveClass(value) {
    const result = teacher ? await classRequest("", { name: value }) : await classRequest("/join", { code: value });
    if (result.status === 401) setSession({ code: result.code });
    if (result.class) {
      setCatalog((current) => {
        if (current?.email !== email) return current;
        const groups = current.classes.filter((item) => item.id !== result.class.id);
        return { ...current, classes: [...groups, result.class].sort((a, b) => a.name.localeCompare(b.name, "pt-BR")) };
      });
      if (!teacher) setCatalogCheck((count) => count + 1);
    }
    return result;
  }

  // Insere a publicação confirmada no catálogo visível sem depender de uma recarga.
  async function saveActivity(classId, values) {
    const result = await classRequest(`/${classId}/activities`, values);
    if (result.status === 401) setSession({ code: result.code });
    if (result.activity) {
      setCatalog((current) => current?.email === email
        ? { ...current, activities: [...current.activities.filter((item) => item.id !== result.activity.id), result.activity].sort((a, b) => a.deadline.localeCompare(b.deadline)) }
        : current);
    }
    return result;
  }

  // Reflete a entrega confirmada no detalhe, no painel e na agenda do aluno.
  async function saveDelivery(classId, activityId, body) {
    const result = await classRequest(`/${classId}/activities/${activityId}/delivery`, { body });
    if (result.status === 401) setSession({ code: result.code });
    if (result.delivery) {
      setCatalog((current) => current?.email === email ? {
        ...current,
        activities: current.activities.map((item) => item.id === activityId
          ? { ...item, deliveries: { [email]: result.delivery } }
          : item),
      } : current);
    }
    return result;
  }

  // Repete a leitura após erro, preservando o usuário autenticado.
  function retry() {
    setCatalog(null);
    setCatalogCheck((count) => count + 1);
  }

  // Atualiza a leitura sem apagar os dados atuais se a requisição falhar.
  async function refreshCatalog(classId, activityId) {
    const result = await classRequest(`/${classId}/activities/${activityId}?summary=1`);
    if (result.status === 401) setSession((current) => current === session ? { code: result.code } : current);
    if (result.status !== 200) throw new Error("Falha na atualização do catálogo.");
    setCatalog((current) => current?.email === email && current.classes ? {
      ...current,
      classes: current.classes.map((group) => group.id === classId ? result.class : group),
      activities: current.activities.map((item) => item.id === activityId ? result.activity : item),
    } : current);
  }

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

  // Usa o papel autenticado pela API para abrir o painel correspondente.
  function login(account) {
    setSession(account);
    navigate(account.user.role === "professor" ? "/painel-professor" : "/home", { replace: true });
  }

  // Revoga a sessão antes de voltar à entrada, permitindo repetir em caso de falha.
  async function logout() {
    try {
      const result = await authRequest("logout");
      if (result.status) throw new Error();
      setSession(null);
      setCatalog(null);
      setError("");
      navigate("/login", { replace: true });
    } catch {
      setError("Não foi possível sair da conta. Tente novamente.");
    }
  }

  if (location.pathname === "/") return <Welcome target={user ? start : "/login"} signedIn={Boolean(user)} />;
  if (checking) return <main className="sc-app"><p role="status">Verificando sessão…</p></main>;
  if (location.pathname === "/login") return user ? <Navigate to={start} replace /> : <Login onLogin={login} expired={location.state?.expired || session?.code === "SESSION_EXPIRED"} />;
  if (!user && sessionError) return <main className="sc-app">
    <section className="sc-card"><p role="alert">Não foi possível verificar a sessão.</p>
      <button type="button" onClick={() => { setSessionError(false); setChecking(true); setSessionCheck(sessionCheck + 1); }}>Tentar novamente</button>
    </section>
  </main>;
  if (!user) return <Navigate to="/login" replace state={{ expired: session?.code === "SESSION_EXPIRED" }} />;

  const classPanel = { user, classes, activities, update, email, saveClass: staticDemo ? undefined : saveClass, loadError: ownCatalog?.error, retry };
  const catalogNotice = ownCatalog?.error
    ? <div className="sc-card"><p role="alert">Não foi possível carregar as turmas.</p><button onClick={retry}>Tentar novamente</button></div>
    : <p className="sc-card" role="status">Carregando turmas…</p>;
  const nav = [[start, "Minhas turmas", grid], teacher ? ["/atividades", "Atividades", file] : ["/agenda", "Minha agenda", calendar], ["/perfil", "Meu perfil", profileIcon], ["/configuracoes", "Configurações", settingsIcon]];
  const activePath = teacher && /^\/(atividade\/|create-activity$)/.test(location.pathname)
    ? "/atividades"
    : /^\/(turma\/|atividade\/)/.test(location.pathname) ? start : location.pathname;
  const activeLabel = nav.find(([path]) => path === activePath)?.[1] ?? "Seu espaço";
  return <div className="sc-app"><aside className="sc-sidebar"><Link className="sc-logo" to={start}><img className="sc-brand" src={brand} alt="Sincro" /></Link><small>ETEC BENTO QUIRINO</small><nav aria-label="Menu principal">{nav.map(([to, label, icon]) => <Link key={to} to={to} aria-current={activePath === to ? "page" : undefined}><img src={icon} alt="" />{label}</Link>)}</nav><footer><div className="sc-sidebar-identity"><span className="sc-member-avatar" aria-hidden="true">{user.name.slice(0, 1)}</span><div><strong>{user.name}</strong><small>{teacher ? "Professor" : "Aluno"} · Bento Quirino</small></div></div><button className="sc-quiet" onClick={logout}>Sair</button></footer></aside>
    <div className="sc-workspace"><header>
      <Link className="sc-workspace-brand" to={start}><img src={brand} alt="Sincro" /></Link>
      <span className="sc-workspace-section">Seu espaço <span aria-hidden="true">/</span> <strong>{activeLabel}</strong></span>
      <div className="sc-workspace-user">
        <Link to="/perfil" className="sc-member-avatar" aria-label={`Perfil de ${user.name}`}>{user.name.slice(0, 1).toUpperCase()}</Link>
        <button className="sc-quiet" onClick={logout}>Sair</button>
      </div>
    </header><main>
      {(error || location.state?.notice) && <p className="sc-notice" role={error ? "alert" : "status"}>{error || location.state.notice}</p>}
      <Routes>
        <Route path="/home" element={teacher ? <Navigate to={start} replace /> : <Classes {...classPanel} />} />
        <Route path="/painel-professor" element={teacher ? <Classes {...classPanel} teacher /> : <Message title="Acesso negado" />} />
        <Route path="/turma/:classId" element={classes ? <ClassPage key={location.pathname} {...{ classes, teacher, activities, email }} /> : catalogNotice} />
        <Route path="/create-activity" element={teacher ? classes ? <Publish {...{ classes, update }} saveActivity={staticDemo ? undefined : saveActivity} /> : catalogNotice : <Message title="Acesso negado" />} />
        <Route path="/atividades" element={teacher ? classes ? <TeacherActivities {...{ classes, activities }} /> : catalogNotice : <Message title="Acesso negado" />} />
        <Route path="/atividade/:classId/:activityId" element={classes ? <Activity key={location.pathname} {...{ activities, classes, teacher, email, update }} saveDelivery={staticDemo ? undefined : saveDelivery} refreshCatalog={staticDemo ? undefined : refreshCatalog} /> : catalogNotice} />
        <Route path="/agenda" element={teacher ? <Message title="Acesso negado" to={start} /> : classes ? <AgendaView {...{ activities, classes, email }} /> : catalogNotice} />
        <Route path="/perfil" element={<>
          <div className="sc-heading"><div><h1>Meu perfil</h1><p>Consulte os dados da sua conta institucional.</p></div></div>
          <section className="sc-card sc-account">
            <div className="sc-account-identity">
              <span className="sc-member-avatar" aria-hidden="true">{user.name.slice(0, 1).toUpperCase()}</span>
              <div><h2>{user.name}</h2><p>{teacher ? "Professor" : "Aluno"} · Etec Bento Quirino</p></div>
            </div>
            <label>Nome completo<input readOnly value={user.name} /></label>
            <label>E-mail institucional<input type="email" readOnly value={email} /></label>
            <p>Os dados da conta são administrados pela escola.</p>
            <button className="sc-quiet" onClick={logout}>Sair da conta</button>
          </section>
        </>} />
        <Route path="/configuracoes" element={<>
          <div className="sc-heading"><h1>Configurações</h1></div>
          <section className="sc-card sc-account">
            <h2>Preferências e sessão</h2>
            <div className="sc-theme-setting">
              <div><h3 id="sc-theme-label">Modo escuro</h3><p>Ajusta a aparência do Sincro neste navegador.</p></div>
              <button type="button" role="switch" aria-labelledby="sc-theme-label" aria-checked={theme === "dark"} className="sc-theme-switch" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}><span /></button>
            </div>
            <dl><dt>Idioma</dt><dd>Português (Brasil)</dd><dt>Fuso horário</dt><dd>São Paulo</dd></dl>
            <h3>Sessão</h3>
            <p>{email}</p>
            <button className="sc-quiet" onClick={logout}>Sair da conta</button>
          </section>
          {staticDemo && <section className="sc-card sc-account"><h2>Demonstração</h2><p>Os dados de teste são salvos neste navegador.</p></section>}
          <section className="sc-card sc-account"><h2>Sobre</h2><p>Sincro · Etec Bento Quirino</p></section>
        </>} />
        <Route path="*" element={<Message title="Página inexistente" to={start} code={404} />} />
      </Routes>
    </main></div></div>;
}


