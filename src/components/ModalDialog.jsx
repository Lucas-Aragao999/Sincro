// Sincroniza um <dialog> modal com o estado de useAction e impede fechar durante o envio.
import { useEffect, useRef } from "react";

export default function ModalDialog({ action, labelledBy, children }) {
  const dialog = useRef(null);
  useEffect(() => {
    const element = dialog.current;
    if (action.open && !element.open) element.showModal();
    if (!action.open && element.open) element.close();
  }, [action.open]);
  return <dialog ref={dialog} className="sc-class-dialog" aria-labelledby={labelledBy}
    onCancel={(event) => { if (action.busy) event.preventDefault(); }}
    onClose={action.hide}>
    {action.open && children}
  </dialog>;
}
