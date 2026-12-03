// Exibe prazos e estados em links reutilizados por turma, painel e agenda.
import { Link } from "react-router-dom";
import { deliveryStatus, formatDate } from "../lib/activity";
import { file } from "./icons";

export default function ActivityList({ activities, email, classes }) {
  return <div className="sc-list">{activities.map((item) => {
    const status = email && deliveryStatus(item, email);
    return <Link className="sc-card sc-activity-row" key={item.id} to={`/atividade/${item.classId}/${item.id}`}>
      <span className="sc-activity-icon"><img src={file} alt="" /></span>
      <div><strong>{item.title}</strong><small>{[classes?.find((group) => group.id === item.classId)?.name, formatDate(item.deadline)].filter(Boolean).join(" · ")}</small></div>
      {status && <span className="sc-status" data-status={status}>{status}</span>}
      <span className="sc-row-chevron" aria-hidden="true">›</span>
    </Link>;
  })}</div>;
}
