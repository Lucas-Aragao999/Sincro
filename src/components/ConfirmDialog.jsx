// Pede confirmação antes de uma ação que não pode ser desfeita.
import { useId } from "react";
import ModalDialog from "./ModalDialog";

export default function ConfirmDialog({ action, title, description, confirmLabel, onConfirm }) {
  const id = useId();
  return <ModalDialog action={action} labelledBy={id}>
    <h2 id={id}>{title}</h2>
    <p>{description}</p>
    {action.error && <p role="alert">{action.error}</p>}
    <div className="sc-actions">
      <button type="button" className="sc-danger" disabled={action.busy} onClick={onConfirm}>{action.busy ? "Aguarde…" : confirmLabel}</button>
      <button type="button" className="sc-quiet" disabled={action.busy} onClick={action.hide}>Cancelar</button>
    </div>
  </ModalDialog>;
}
