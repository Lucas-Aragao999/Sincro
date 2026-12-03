// Reúne as preferências deste navegador, a troca de senha e a sessão atual.
import { useState } from "react";
import { staticDemo } from "../lib/demo";

const failures = {
  WRONG_PASSWORD: "A senha atual está incorreta.",
  DEMO_ACCOUNT: "As contas de demonstração não podem trocar a senha.",
  RATE_LIMITED: "Muitas tentativas. Aguarde um minuto e tente novamente.",
  INVALID_INPUT: "A nova senha precisa ter de 8 a 256 caracteres e ser diferente da atual.",
};

// Confere os campos no navegador antes de enviar e mostra o retorno da API.
function PasswordForm({ changePassword }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const { current, next, confirm } = form.elements;
    const invalid = !current.value ? [current, "Informe a senha atual."]
      : next.value.length < 8 ? [next, "A nova senha precisa ter pelo menos 8 caracteres."]
      : next.value === current.value ? [next, "A nova senha precisa ser diferente da atual."]
      : next.value !== confirm.value ? [confirm, "A confirmação não confere com a nova senha."]
      : null;
    setDone(false);
    if (invalid) {
      setError(invalid[1]);
      invalid[0].focus();
      return;
    }
    setError("");
    setBusy(true);
    try {
      const result = await changePassword({ current: current.value, next: next.value });
      if (result.status === 204) {
        form.reset();
        setDone(true);
      } else if (result.status !== 401) {
        setError(failures[result.code] ?? "Não foi possível trocar a senha. Tente novamente.");
      }
    } catch {
      setError("Não foi possível trocar a senha. Tente novamente.");
    } finally {
      setBusy(false);
    }
  }

  const describedBy = error ? "sc-password-error" : undefined;
  return <form className="sc-password-form" noValidate onSubmit={submit} aria-busy={busy} onChange={() => { setError(""); setDone(false); }}>
    <label>Senha atual<input name="current" type="password" autoComplete="current-password" maxLength={256} required readOnly={busy} aria-describedby={describedBy} /></label>
    <label>Nova senha<input name="next" type="password" autoComplete="new-password" minLength={8} maxLength={256} required readOnly={busy} aria-describedby={describedBy} /></label>
    <label>Confirme a nova senha<input name="confirm" type="password" autoComplete="new-password" maxLength={256} required readOnly={busy} aria-describedby={describedBy} /></label>
    {error && <p id="sc-password-error" role="alert">{error}</p>}
    {done && <p role="status">Senha alterada. As outras sessões desta conta foram encerradas.</p>}
    <button disabled={busy}>{busy ? "Salvando…" : "Trocar senha"}</button>
  </form>;
}

export default function Settings({ theme, setTheme, email, logout, changePassword }) {
  return <>
    <div className="sc-heading"><h1>Configurações</h1></div>
    <section className="sc-card sc-account">
      <h2>Preferências e sessão</h2>
      <div className="sc-theme-setting">
        <div><h3 id="sc-theme-label">Modo escuro</h3><p>Ajusta a aparência do Sincro neste navegador.</p></div>
        <button type="button" role="switch" aria-labelledby="sc-theme-label" aria-checked={theme === "dark"} className="sc-theme-switch" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}><span /></button>
      </div>
      <dl><dt>Idioma</dt><dd>Português (Brasil)</dd><dt>Fuso horário</dt><dd>São Paulo</dd></dl>
      <h3>Sessão</h3>
      <p>{email}</p>
      <button className="sc-quiet" onClick={logout}>Sair da conta</button>
    </section>
    <section className="sc-card sc-account" aria-labelledby="sc-password-title">
      <h2 id="sc-password-title">Trocar senha</h2>
      <p>Use pelo menos 8 caracteres. As outras sessões abertas com esta conta serão encerradas.</p>
      <PasswordForm changePassword={changePassword} />
    </section>
    {staticDemo && <section className="sc-card sc-account"><h2>Demonstração</h2><p>Os dados de teste são salvos neste navegador.</p></section>}
    <section className="sc-card sc-account"><h2>Sobre</h2><p>Sincro · Etec Bento Quirino</p></section>
  </>;
}
