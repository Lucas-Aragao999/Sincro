// Organiza as entregas do aluno por dia no horário de São Paulo.
import { useState } from "react";
import { calendarDay } from "../lib/activity";
import ActivityList from "./ActivityList";
import DeadlineCalendar from "./DeadlineCalendar";

export default function AgendaView({ activities, classes, email }) {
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
