// Publica uma atividade, ou edita uma existente, com prazo no horário de São Paulo.
import { useRef, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { deadlineParts } from "../lib/activity";
import Message from "./Message";

export default function Publish({ classes, activities, saveActivity, updateActivity }) {
  const navigate = useNavigate();
  const { search } = useLocation();
  const params = useParams();
  const editing = params.activityId ? activities.find((item) => item.id === params.activityId && item.classId === params.classId) : null;
  const selected = editing?.classId ?? new URLSearchParams(search).get("turma") ?? "";
  const [error, setError] = useState("");
  const [fields, setFields] = useState({});
  const [busy, setBusy] = useState(false);
  const pending = useRef(false);
  const publication = useRef(null);
  const destination = editing ? `/atividade/${editing.classId}/${editing.id}` : selected ? "/turma/" + selected : "/painel-professor";
  const initial = editing ? { ...editing, ...deadlineParts(editing.deadline) } : {};

  // Valida os campos e mantém o identificador da tentativa ao repetir o mesmo envio.
  async function submit(event) {
    event.preventDefault();
    if (pending.current) return;
    const element = event.currentTarget;
    const form = new FormData(element);
    const classId = editing ? editing.classId : form.get("classId");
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

    if (editing) {
      pending.current = true;
      setBusy(true);
      try {
        const result = await updateActivity(classId, editing.id, { title, instructions, date, time });
        if (!result.activity) {
          setError(result.code === "NOT_FOUND" ? "A atividade não está mais disponível." : "Não foi possível salvar. Tente novamente.");
          return;
        }
        navigate(destination, { state: { notice: "Atividade atualizada." } });
      } catch {
        setError("Não foi possível salvar. Tente novamente.");
      } finally {
        pending.current = false;
        setBusy(false);
      }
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

  if (params.activityId && !editing) return <Message title="Atividade inexistente" to="/atividades" code={404} />;

  return <>
    <Link to={destination}>← Voltar para {editing ? "a atividade" : selected ? "a turma" : "o painel"}</Link>
    <div className="sc-publish-heading"><h1>{editing ? "Ajustar a atividade" : "Um novo passo para a turma"}</h1><p>{editing ? "As entregas já feitas são mantidas." : "Publique uma atividade com orientações e prazo de entrega."}</p></div>
    <div className="sc-publish-layout">
      <section className="sc-card"><h2>{editing ? "Editar atividade" : "Nova atividade"}</h2>
        <form noValidate aria-busy={busy} onSubmit={submit}>
          <label>Turma<select {...field("classId")} disabled={busy || Boolean(editing)} defaultValue={selected}><option value="">Selecione</option>{classes.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select>{fields.classId && <small id="publish-classId" role="alert">{fields.classId}</small>}</label>
          <label>Título<input {...field("title")} maxLength={120} defaultValue={initial.title} />{fields.title && <small id="publish-title" role="alert">{fields.title}</small>}</label>
          <label>Instruções<textarea {...field("instructions")} maxLength={5000} defaultValue={initial.instructions} />{fields.instructions && <small id="publish-instructions" role="alert">{fields.instructions}</small>}</label>
          <div className="sc-publish-deadline">
            <label>Data de entrega<input {...field("date")} type="date" min="0001-01-01" max="9999-12-31" defaultValue={initial.date} />{fields.date && <small id="publish-date" role="alert">{fields.date}</small>}</label>
            <label>Horário de entrega<input {...field("time")} type="time" defaultValue={initial.time} />{fields.time && <small id="publish-time" role="alert">{fields.time}</small>}</label>
          </div>
          <p>Horário de São Paulo.</p>
          {error && <p className="sc-publish-error" role="alert">{error}</p>}
          <div className="sc-actions">
            <button type="button" className="sc-quiet" disabled={busy} onClick={() => navigate(destination)}>Cancelar</button>
            <button disabled={busy}>{busy ? (editing ? "Salvando…" : "Publicando…") : editing ? "Salvar alterações" : "Publicar atividade"}</button>
          </div>
        </form>
      </section>
      <aside className="sc-card sc-publish-tip"><h2>Dicas para a atividade</h2><p>Use um título direto, explique o que o aluno deve fazer e confira a data e o horário antes de publicar.</p></aside>
    </div>
  </>;
}
