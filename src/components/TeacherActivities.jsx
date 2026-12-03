// Reúne as publicações das turmas do professor e permite filtrá-las por turma.
import { useState } from "react";
import { Link } from "react-router-dom";
import ActivityList from "./ActivityList";

export default function TeacherActivities({ activities, classes }) {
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
