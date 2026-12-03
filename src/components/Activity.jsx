// Exibe a entrega do próprio aluno ou o acompanhamento do professor.
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { copyClassCode, deliveryStatus, formatDate } from "../lib/activity";
import { classRequest } from "../lib/api";
import { useAction } from "../lib/useAction";
import ConfirmDialog from "./ConfirmDialog";
import { people } from "./icons";
import Message from "./Message";

export default function Activity({ activities, classes, teacher, email, saveDelivery, refreshCatalog, deleteActivity }) {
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
  const removal = useAction();
  const navigate = useNavigate();
  useEffect(() => () => detailRequest.current?.abort(), []);
  if (!item || !group) return <Message title="Acesso negado ou atividade inexistente" />;
  const delivery = item.deliveries?.[email];
  const selectedDelivery = deliveryDetail?.delivery;
  const activityStatus = deliveryStatus(item, email);
  const deliveredCount = teacher ? group.members.filter((member) => item.deliveries?.[member]).length : 0;

  // Exclui a atividade e volta para a turma com a confirmação.
  async function confirmRemoval() {
    const deleted = await removal.run(async () => (await deleteActivity(classId, activityId)).status === 204, "Não foi possível excluir a atividade. Tente novamente.");
    if (deleted) navigate("/turma/" + classId, { replace: true, state: { notice: `Atividade ${item.title} excluída.` } });
  }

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

  // Usa o nome informado pelo catálogo e recorre ao e-mail.
  function memberName(member) {
    return group.memberNames?.[member] ?? member;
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
    setSending(true);
    try {
      const result = await saveDelivery(classId, activityId, body);
      if (!result.delivery) throw new Error();
    } catch {
      setError("Não foi possível enviar a entrega. Tente novamente.");
    } finally {
      setSending(false);
    }
  }

  return <article className="sc-activity">
    <nav aria-label="Trilha da atividade"><Link to={"/turma/" + classId}>← {group.name}</Link></nav>
    <header className="sc-activity-header">
      <h1>{item.title}</h1>
      {group.teacherName && <p>{group.teacherName}</p>}
      {teacher ? <p>Prazo: {formatDate(item.deadline)}</p> : <span className="sc-status" data-status={activityStatus}>{activityStatus}</span>}
      {teacher && <div className="sc-class-actions">
        <Link className="sc-button sc-quiet" to={`/editar-atividade/${classId}/${activityId}`}>Editar atividade</Link>
        <button type="button" className="sc-danger" onClick={removal.show}>Excluir atividade</button>
      </div>}
    </header>
    {teacher && <ConfirmDialog action={removal} title="Excluir atividade" confirmLabel="Excluir"
      description={`A atividade ${item.title} e as entregas recebidas serão excluídas. Essa ação não pode ser desfeita.`}
      onConfirm={confirmRemoval} />}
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
        {teacher && <button type="button" className="sc-quiet" disabled={refresh === "loading"} onClick={refreshDeliveries}>{refresh === "loading" ? "Atualizando…" : "Atualizar entregas"}</button>}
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
              const memberStatus = deliveryStatus(item, member);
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
