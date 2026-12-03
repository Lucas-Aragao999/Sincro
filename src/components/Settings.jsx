// Reúne as preferências deste navegador e a sessão atual.
import { staticDemo } from "../lib/demo";

export default function Settings({ theme, setTheme, email, logout }) {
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
    {staticDemo && <section className="sc-card sc-account"><h2>Demonstração</h2><p>Os dados de teste são salvos neste navegador.</p></section>}
    <section className="sc-card sc-account"><h2>Sobre</h2><p>Sincro · Etec Bento Quirino</p></section>
  </>;
}
