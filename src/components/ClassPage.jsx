// Apresenta o detalhe autorizado da turma e o código de ingresso do professor.
import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { copyClassCode } from "../lib/activity";
import ActivityList from "./ActivityList";
import Message from "./Message";

export default function ClassPage({ classes, teacher, activities, email }) {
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
