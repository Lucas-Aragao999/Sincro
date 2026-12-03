// Apresenta o detalhe autorizado da turma e, ao professor, o código, os alunos e a gestão da turma.
import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { copyClassCode } from "../lib/activity";
import { useAction } from "../lib/useAction";
import ActivityList from "./ActivityList";
import ConfirmDialog from "./ConfirmDialog";
import Message from "./Message";
import ModalDialog from "./ModalDialog";

export default function ClassPage({ classes, teacher, activities, email, renameClass, deleteClass, removeMember }) {
  const { classId } = useParams();
  const group = classes.find((item) => item.id === classId);
  const [notice, setNotice] = useState("");
  const [member, setMember] = useState(null);
  const confirmation = useRef(null);
  const heading = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const rename = useAction();
  const removal = useAction();
  const memberRemoval = useAction();
  useEffect(() => {
    if (!location.state?.created || !confirmation.current || confirmation.current.open) return;
    confirmation.current.showModal();
    navigate(location.pathname, { replace: true, state: null });
  }, [location, navigate]);
  if (!group) return <Message title="Acesso negado ou turma inexistente" to={teacher ? "/painel-professor" : "/home"} />;
  const items = activities.filter((item) => item.classId === classId);
  const nameOf = (entry) => group.memberNames?.[entry] ?? entry;

  async function copy() {
    setNotice(await copyClassCode(group.code));
  }

  // Valida o nome antes de enviar e mantém o diálogo aberto se a gravação falhar.
  async function submitRename(event) {
    event.preventDefault();
    const field = event.currentTarget.elements.namedItem("name");
    const name = field.value.trim();
    if (!name) {
      rename.setError("Informe o nome da turma.");
      field.focus();
      return;
    }
    const saved = await rename.run(async () => (await renameClass(classId, name)).status === 200, "Não foi possível renomear. Tente novamente.");
    if (saved) setNotice("Nome da turma atualizado.");
  }

  async function confirmRemoval() {
    const deleted = await removal.run(async () => (await deleteClass(classId)).status === 204, "Não foi possível excluir a turma. Tente novamente.");
    if (deleted) navigate("/painel-professor", { replace: true, state: { notice: `Turma ${group.name} excluída.` } });
  }

  function askMemberRemoval(entry) {
    setMember(entry);
    memberRemoval.show();
  }

  async function confirmMemberRemoval() {
    const removed = await memberRemoval.run(async () => (await removeMember(classId, member)).status === 204, "Não foi possível remover o aluno. Tente novamente.");
    if (removed) setNotice(`${nameOf(member)} foi removido da turma.`);
  }

  return <div className="sc-class-detail"><nav aria-label="Trilha da turma"><Link to={teacher ? "/painel-professor" : "/home"}>← Minhas turmas</Link></nav>
    <div className="sc-heading sc-page-heading"><div><h1 ref={heading} tabIndex={-1}>{group.name}</h1>
      {!teacher && group.teacherName && <p>Professor: {group.teacherName}</p>}</div>
      {teacher && <div className="sc-class-actions">
        <Link className="sc-button" to={"/create-activity?turma=" + classId}>Nova atividade</Link>
        <button type="button" className="sc-quiet" onClick={rename.show}>Renomear turma</button>
        <button type="button" className="sc-danger" onClick={removal.show}>Excluir turma</button>
      </div>}</div>
    {notice && <p className="sc-notice" role="status">{notice}</p>}
    {teacher && <section className="sc-card sc-class-code">
      <div className="sc-row"><div><h2>Código de ingresso</h2><strong>{group.code}</strong></div><button className="sc-quiet" onClick={copy}>Copiar código</button></div>
      <p>Compartilhe este código para convidar alunos.</p>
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
    {teacher && <>
      <ModalDialog action={rename} labelledBy="sc-rename-title">
        <h2 id="sc-rename-title">Renomear turma</h2>
        <form noValidate onSubmit={submitRename} aria-busy={rename.busy}>
          <label>Nome da turma<input name="name" required autoFocus maxLength={120} defaultValue={group.name} readOnly={rename.busy} aria-invalid={Boolean(rename.error)} aria-describedby={rename.error ? "sc-rename-error" : undefined} onChange={() => rename.setError("")} /></label>
          {rename.error && <p id="sc-rename-error" role="alert">{rename.error}</p>}
          <div className="sc-actions">
            <button disabled={rename.busy}>{rename.busy ? "Salvando…" : "Salvar nome"}</button>
            <button type="button" className="sc-quiet" disabled={rename.busy} onClick={rename.hide}>Cancelar</button>
          </div>
        </form>
      </ModalDialog>
      <ConfirmDialog action={removal} title="Excluir turma" confirmLabel="Excluir"
        description={`As atividades, matrículas e entregas de ${group.name} serão excluídas. Essa ação não pode ser desfeita.`}
        onConfirm={confirmRemoval} />
      <ConfirmDialog action={memberRemoval} title="Remover aluno" confirmLabel="Remover"
        description={member ? `${nameOf(member)} deixará de ver a turma. As entregas ficam guardadas e voltam se houver reingresso pelo código.` : ""}
        onConfirm={confirmMemberRemoval} />
    </>}
    <section className="sc-card sc-class-activities">
      <h2>Atividades</h2>{items.length ? <ActivityList activities={items} email={!teacher && email} /> : <p>Esta turma ainda não tem atividades.</p>}
    </section>
    {teacher && <section className="sc-card sc-class-members" aria-labelledby="sc-members-title">
      <h2 id="sc-members-title">Alunos ({group.members.length})</h2>
      {group.members.length ? <ul className="sc-delivery-roster">{group.members.map((entry) => {
        const name = nameOf(entry);
        return <li className="sc-member sc-member-compact" key={entry}>
          <strong><span className="sc-member-avatar" aria-hidden="true">{name.slice(0, 1).toUpperCase()}</span>{name}</strong>
          <button type="button" className="sc-quiet" aria-label={`Remover ${name}`} onClick={() => askMemberRemoval(entry)}>Remover</button>
        </li>;
      })}</ul> : <p>Nenhum aluno nesta turma.</p>}
    </section>}
  </div>;
}
