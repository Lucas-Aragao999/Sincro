// Controla um diálogo de ação: abre, executa e mantém o diálogo aberto com o erro se falhar.
import { useState } from "react";

export function useAction() {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  function show() {
    setError("");
    setOpen(true);
  }

  function hide() {
    setOpen(false);
  }

  // Devolve true quando a ação confirmou; nesse caso o diálogo fecha.
  async function run(action, failure) {
    if (busy) return false;
    setBusy(true);
    setError("");
    try {
      if (await action() === true) {
        setOpen(false);
        return true;
      }
      setError(failure);
    } catch {
      setError(failure);
    } finally {
      setBusy(false);
    }
    return false;
  }

  return { open, busy, error, setError, show, hide, run };
}
