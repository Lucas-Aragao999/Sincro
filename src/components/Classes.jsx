// Reúne a lista de turmas, o painel de prazos e os formulários de criação e ingresso.
import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { calendarDay, deliveryStatus } from "../lib/activity";
import ActivityList from "./ActivityList";
import DeadlineCalendar from "./DeadlineCalendar";
import { book, calendar, check, searchIcon } from "./icons";

export default function Classes({ teacher, user, classes, activities, email, saveClass, loadError, retry }) {
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [existing, setExisting] = useState(null);
  const [busy, setBusy] = useState(false);
  const dialog = useRef(null);
  const submitting = useRef(false);
  const navigate = useNavigate();
  const pending = activities.filter((item) => deliveryStatus(item, email) !== "Entregue");
  const [dashboardDate, setDashboardDate] = useState("");
  const upcoming = (dashboardDate || teacher ? activities : pending).filter((item) => dashboardDate
    ? calendarDay.format(new Date(item.deadline)) === dashboardDate
    : deliveryStatus(item, email) === "Pendente")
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
        {visibleClasses.map((item) => <Link className="sc-card sc-class" key={item.id} to={"/turma/" + item.id}><div className="sc-cover"><img src={book} alt="" /></div><h3>{item.name}</h3><p>{teacher ? item.members.length + " aluno(s)" : item.teacherName}</p><div className="sc-class-meta"><small>{activities.filter((activity) => activity.classId === item.id).length} atividade(s)</small><span aria-hidden="true">›</span></div></Link>)}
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
