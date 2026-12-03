// Mostra os dados da conta institucional, administrados pela escola.
export default function Profile({ user, teacher, logout }) {
  return <>
    <div className="sc-heading"><div><h1>Meu perfil</h1><p>Consulte os dados da sua conta institucional.</p></div></div>
    <section className="sc-card sc-account">
      <div className="sc-account-identity">
        <span className="sc-member-avatar" aria-hidden="true">{user.name.slice(0, 1).toUpperCase()}</span>
        <div><h2>{user.name}</h2><p>{teacher ? "Professor" : "Aluno"} · Etec Bento Quirino</p></div>
      </div>
      <label>Nome completo<input readOnly value={user.name} /></label>
      <label>E-mail institucional<input type="email" readOnly value={user.email} /></label>
      <p>Os dados da conta são administrados pela escola.</p>
      <button className="sc-quiet" onClick={logout}>Sair da conta</button>
    </section>
  </>;
}
