// Compartilha a seleção de datas do painel e da agenda.
import { useState } from "react";
import { calendarDay } from "../lib/activity";

export default function DeadlineCalendar({ activities, date, onSelect }) {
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
