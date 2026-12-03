// Envia credenciais à API e compartilha o formulário entre os perfis.
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { authRequest } from "../lib/api";
import { staticDemo } from "../lib/demo";
import { brand, eye, warning } from "./icons";

export default function Login({ onLogin, expired }) {
  const [teacher, setTeacher] = useState(false);
  const [visible, setVisible] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const emailField = useRef(null);
  const pendingLogin = useRef(null);
  useEffect(() => () => pendingLogin.current?.abort(), []);

  // Inicia a sessão da conta digitada e evita envios concorrentes.
  async function submit(event) {
    event.preventDefault();
    if (pendingLogin.current !== null) return;
    const { email: emailInput, password: passwordInput } = event.currentTarget.elements;
    const email = emailInput.value.trim().toLowerCase();
    const password = passwordInput.value;
    const emailError = !email ? "Informe seu e-mail." : emailInput.validity.typeMismatch ? "Digite um e-mail válido." : "";
    const passwordError = password ? "" : "Informe sua senha.";
    setFieldErrors({ email: emailError, password: passwordError });
    setError("");
    if (emailError || passwordError) {
      (emailError ? emailInput : passwordInput).focus();
      return;
    }
    setBusy(true);
    const controller = new AbortController();
    pendingLogin.current = controller;
    try {
      const result = await authRequest("login", { email, password }, controller.signal);
      if (result.user) onLogin(result);
      else if (result.code === "INVALID_CREDENTIALS") setError("E-mail ou senha incorretos.");
      else if (result.code === "RATE_LIMITED") setError("Muitas tentativas. Aguarde um minuto e tente novamente.");
      else if (result.code === "INVALID_INPUT") setError("Revise o e-mail e a senha.");
      else setError("Não foi possível entrar. Tente novamente.");
    } catch {
      if (!controller.signal.aborted) setError("Não foi possível entrar. Tente novamente.");
    } finally {
      pendingLogin.current = null;
      if (!controller.signal.aborted) setBusy(false);
    }
  }

  // Limpa o feedback do campo editado e a rejeição da tentativa anterior.
  function clearError(event) {
    const { name } = event.currentTarget;
    setFieldErrors((current) => ({ ...current, [name]: "" }));
    setError("");
  }

  return <div className="sc-login">
    <header className="sc-public-header sc-login-mobile">
      <Link to="/"><img className="sc-brand" src={brand} alt="Sincro" /></Link>
      <button type="button" onClick={() => emailField.current?.focus()}>Entrar</button>
    </header>
    <aside className="sc-login-brand">
      <Link to="/"><img className="sc-brand" src={brand} alt="Sincro" /></Link>
      <div>
        <p className="sc-eyebrow">Etec Bento Quirino</p>
        <h2>Mais espaço<br />para o que importa:<br />aprender.</h2>
        <p>Organize a rotina, conecte a turma e acompanhe cada conquista.</p>
      </div>
      <small>Sincro · Seu semestre em sintonia.</small>
    </aside>
    <main className="sc-login-main">
      <p className="sc-eyebrow">Bom ter você por aqui</p>
      <h1>Entre no seu espaço</h1>
      <p className="sc-login-description">Suas turmas e atividades estão esperando por você.</p>
      {expired && <p className="sc-session-notice" role="status">Sua sessão expirou. Entre novamente.</p>}
      <form onSubmit={submit} noValidate aria-busy={busy}>
        <div className="sc-login-field">
          <label>E-mail institucional<input ref={emailField} name="email" type="email" maxLength={254} autoComplete="username" placeholder={teacher ? "rafael@etec.sp.gov.br" : "marina@aluno.etec.sp.gov.br"} required readOnly={busy} aria-invalid={Boolean(fieldErrors.email)} aria-describedby={fieldErrors.email ? "sc-login-email-error" : undefined} onChange={clearError} /></label>
          {fieldErrors.email && <p id="sc-login-email-error" className="sc-field-error" role="alert">{fieldErrors.email}</p>}
        </div>
        <div className="sc-login-field">
          <div className="sc-password">
            <label>Senha<input name="password" type={visible ? "text" : "password"} maxLength={256} autoComplete="current-password" placeholder="••••••••••" required readOnly={busy} aria-invalid={Boolean(fieldErrors.password)} aria-describedby={fieldErrors.password ? "sc-login-password-error" : undefined} onChange={clearError} /></label>
            <button type="button" className="sc-password-icon" aria-label={visible ? "Ocultar senha" : "Mostrar senha"} onClick={() => setVisible(!visible)}><img src={eye} alt="" /></button>
          </div>
          {fieldErrors.password && <p id="sc-login-password-error" className="sc-field-error" role="alert">{fieldErrors.password}</p>}
        </div>
        {error && <p className="sc-login-error" role="alert"><img src={warning} alt="" />{error}</p>}
        <button className="sc-login-submit" disabled={busy}>{busy ? "Entrando…" : teacher ? "Entrar como professor" : "Entrar como aluno"}</button>
        <button type="button" className="sc-password-toggle" onClick={() => setVisible(!visible)}><img src={eye} alt="" />{visible ? "Ocultar senha" : "Mostrar senha"}</button>
      </form>
      <span className="sc-login-status" role="status">{busy ? "Entrando…" : ""}</span>
      <section className="sc-login-demo">
        <h2>Conheça os dois lados do Sincro</h2>
        <p>Dados fictícios para explorar o fluxo.</p>
        <button type="button" className="sc-secondary" disabled={busy} onClick={() => { setTeacher(!teacher); setError(""); }}>{teacher ? "Usar perfil de aluno" : "Usar perfil de professor"}</button>
        {(import.meta.env.DEV || staticDemo || import.meta.env.VITE_SINCRO_DEMO === "true") && <details><summary>Credenciais da demonstração</summary><p>{teacher ? "professor@sincro.test" : "aluno@sincro.test"} · Senha: sincro-demo</p></details>}
      </section>
      <Link className="sc-login-back" to="/">Voltar para a página inicial</Link>
    </main>
  </div>;
}
