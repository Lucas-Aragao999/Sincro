// Controla a sessão, o catálogo autorizado e as rotas do aplicativo.
import { useEffect, useRef, useState } from "react";
import { Link, Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import "../assets/Campus.css";
import { apiRequest, authRequest, classChange, classRequest } from "../lib/api";
import Activity from "./Activity";
import AgendaView from "./AgendaView";
import ClassPage from "./ClassPage";
import Classes from "./Classes";
import { brand, calendar, file, grid, profileIcon, settingsIcon } from "./icons";
import Login from "./Login";
import Message from "./Message";
import Profile from "./Profile";
import Publish from "./Publish";
import Settings from "./Settings";
import TeacherActivities from "./TeacherActivities";
import Welcome from "./Welcome";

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
  const lastLoad = useRef(0);
  const background = useRef(false);
  useEffect(() => {
    if (!email) return;
    const controller = new AbortController();
    // Uma atualização em segundo plano que falha mantém os dados já exibidos.
    const quiet = background.current;
    background.current = false;
    classRequest(teacher ? "?summary=1" : "", undefined, controller.signal)
      .then((result) => {
        if (controller.signal.aborted) return;
        if (result.status === 401) setSession({ code: result.code });
        else if (result.status === 200) {
          lastLoad.current = Date.now();
          setCatalog({ email, classes: result.classes, activities: result.activities, error: false });
        } else if (!quiet) setCatalog({ email, classes: result.classes ?? null, activities: result.activities ?? [], error: true });
      })
      .catch(() => {
        if (!controller.signal.aborted && !quiet) setCatalog({ email, classes: null, error: true });
      });
    return () => controller.abort();
  }, [email, teacher, catalogCheck]);
  // Traz atividades e entregas novas quando a aba volta ao foco e periodicamente enquanto visível.
  useEffect(() => {
    if (!email) return;
    function refresh() {
      if (document.visibilityState !== "visible" || Date.now() - lastLoad.current < 30_000) return;
      background.current = true;
      setCatalogCheck((count) => count + 1);
    }
    const timer = window.setInterval(refresh, 120_000);
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener("focus", refresh);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
      window.removeEventListener("focus", refresh);
    };
  }, [email]);
  useEffect(() => {
    if (!session?.expiresAt) return;
    const timer = window.setTimeout(() => setSession({ code: "SESSION_EXPIRED" }), Math.max(0, Date.parse(session.expiresAt) - Date.now()));
    return () => window.clearTimeout(timer);
  }, [session?.expiresAt]);
  const [error, setError] = useState("");
  const start = teacher ? "/painel-professor" : "/home";
  const navigate = useNavigate();
  const location = useLocation();
  const ownCatalog = catalog?.email === email ? catalog : null;
  const classes = ownCatalog?.classes;
  const activities = ownCatalog?.activities ?? [];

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

  // Envia a alteração e só a aplica ao catálogo depois da confirmação.
  async function change(method, path, values, apply) {
    const result = await classChange(method, path, values);
    if (result.status === 401) setSession({ code: result.code });
    else if (result.status === 200 || result.status === 204) {
      setCatalog((current) => current?.email === email && current.classes ? apply(current, result) : current);
    }
    return result;
  }

  const byName = (first, second) => first.name.localeCompare(second.name, "pt-BR");
  const byDeadline = (first, second) => first.deadline.localeCompare(second.deadline);
  const withoutMember = (deliveries = {}, member) => Object.fromEntries(Object.entries(deliveries).filter(([key]) => key !== member));

  const renameClass = (classId, name) => change("PATCH", `/${classId}`, { name }, (current, result) => ({
    ...current,
    classes: current.classes.map((group) => group.id === classId ? { ...group, name: result.class.name } : group).sort(byName),
  }));
  const deleteClass = (classId) => change("DELETE", `/${classId}`, undefined, (current) => ({
    ...current,
    classes: current.classes.filter((group) => group.id !== classId),
    activities: current.activities.filter((item) => item.classId !== classId),
  }));
  const removeMember = (classId, member) => change("DELETE", `/${classId}/members/${encodeURIComponent(member)}`, undefined, (current) => ({
    ...current,
    classes: current.classes.map((group) => group.id === classId ? { ...group, members: group.members.filter((entry) => entry !== member) } : group),
    activities: current.activities.map((item) => item.classId === classId ? { ...item, deliveries: withoutMember(item.deliveries, member) } : item),
  }));
  const updateActivity = (classId, activityId, values) => change("PATCH", `/${classId}/activities/${activityId}`, values, (current, result) => ({
    ...current,
    activities: current.activities.map((item) => item.id === activityId ? { ...item, ...result.activity } : item).sort(byDeadline),
  }));
  const deleteActivity = (classId, activityId) => change("DELETE", `/${classId}/activities/${activityId}`, undefined, (current) => ({
    ...current,
    activities: current.activities.filter((item) => item.id !== activityId),
  }));

  // Troca a senha da conta atual; uma sessão expirada volta para o login.
  async function changePassword(values) {
    const result = await apiRequest("/auth/password", values);
    if (result.status === 401) setSession({ code: result.code });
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

  // Usa o papel autenticado pela API para abrir o painel correspondente.
  function login(account) {
    setSession(account);
    navigate(account.user.role === "professor" ? "/painel-professor" : "/home", { replace: true });
  }

  // Revoga a sessão antes de voltar à entrada, permitindo repetir em caso de falha.
  async function logout() {
    try {
      const result = await authRequest("logout");
      if (result.status !== 204) throw new Error();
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

  const classPanel = { user, classes, activities, email, saveClass, loadError: ownCatalog?.error, retry };
  const catalogNotice = ownCatalog?.error
    ? <div className="sc-card"><p role="alert">Não foi possível carregar as turmas.</p><button onClick={retry}>Tentar novamente</button></div>
    : <p className="sc-card" role="status">Carregando turmas…</p>;
  const nav = [[start, "Minhas turmas", grid], teacher ? ["/atividades", "Atividades", file] : ["/agenda", "Minha agenda", calendar], ["/perfil", "Meu perfil", profileIcon], ["/configuracoes", "Configurações", settingsIcon]];
  const activePath = teacher && /^\/(atividade\/|editar-atividade\/|create-activity$)/.test(location.pathname)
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
        <Route path="/turma/:classId" element={classes ? <ClassPage key={location.pathname} {...{ classes, teacher, activities, email, renameClass, deleteClass, removeMember }} /> : catalogNotice} />
        <Route path="/create-activity" element={teacher ? classes ? <Publish {...{ classes, saveActivity }} /> : catalogNotice : <Message title="Acesso negado" />} />
        <Route path="/editar-atividade/:classId/:activityId" element={teacher ? classes ? <Publish key={location.pathname} {...{ classes, activities, updateActivity }} /> : catalogNotice : <Message title="Acesso negado" />} />
        <Route path="/atividades" element={teacher ? classes ? <TeacherActivities {...{ classes, activities }} /> : catalogNotice : <Message title="Acesso negado" />} />
        <Route path="/atividade/:classId/:activityId" element={classes ? <Activity key={location.pathname} {...{ activities, classes, teacher, email, saveDelivery, refreshCatalog, deleteActivity }} /> : catalogNotice} />
        <Route path="/agenda" element={teacher ? <Message title="Acesso negado" to={start} /> : classes ? <AgendaView {...{ activities, classes, email }} /> : catalogNotice} />
        <Route path="/perfil" element={<Profile {...{ user, teacher, logout }} />} />
        <Route path="/configuracoes" element={<Settings {...{ theme, setTheme, email, logout, changePassword }} />} />
        <Route path="*" element={<Message title="Página inexistente" to={start} code={404} />} />
      </Routes>
    </main></div></div>;
}
