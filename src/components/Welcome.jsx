// Apresenta o Sincro e direciona cada visitante à entrada apropriada.
import { Link } from "react-router-dom";
import { book, brand, calendar, check, file, people, shield } from "./icons";

export default function Welcome({ target, signedIn }) {
  return <div className="sc-landing">
    <header className="sc-public-header">
      <Link to="/"><img className="sc-brand" src={brand} alt="Sincro" /></Link>
      <div><span>Etec Bento Quirino</span><Link className="sc-button" to={target}>{signedIn ? "Abrir painel" : "Entrar"}</Link></div>
    </header>
    <main className="sc-public-content">
      <div className="sc-hero">
        <section>
          <p className="sc-eyebrow">Menos desencontros. Mais aprendizado.</p>
          <h1>Seu semestre,<br />em sintonia.</h1>
          <p className="sc-hero-description">Turmas, atividades e entregas em um só lugar. Mais clareza para quem aprende. Mais tempo para quem ensina.</p>
          <div className="sc-public-actions">
            <Link className="sc-button" to={target}>{signedIn ? "Abrir painel" : "Entrar no Sincro"}</Link>
            <a className="sc-button sc-secondary" href="#perfis">Conhecer os perfis</a>
          </div>
          <p className="sc-public-note"><img src={shield} alt="" />Seu espaço na Etec Bento Quirino</p>
        </section>
        <section className="sc-hero-panel">
          <div>
            <p className="sc-eyebrow">Seu aprendizado, conectado</p>
            <h2>Um passo de cada vez.</h2>
            <p>Tudo o que você precisa para seguir em frente.</p>
            <ul>
              <li><img src={check} alt="" />Encontrar a minha turma</li>
              <li><img src={calendar} alt="" />Organizar os próximos prazos</li>
              <li><img src={file} alt="" />Entregar e ficar em dia</li>
            </ul>
          </div>
        </section>
      </div>
      <section id="perfis" tabIndex={-1} aria-label="Perfis do Sincro" className="sc-public-profiles sc-animated-content">
        <article><img src={book} alt="" /><h2>Para quem aprende</h2><p>Entre nas turmas com um código, acompanhe os prazos na agenda e envie suas atividades em texto.</p></article>
        <article><img src={people} alt="" /><h2>Para quem ensina</h2><p>Crie turmas, publique atividades e acompanhe cada entrega com a organização que a sua rotina merece.</p></article>
      </section>
    </main>
    <footer className="sc-public-content"><span>Sincro · Etec Bento Quirino</span><span>Seu semestre em sintonia.</span></footer>
  </div>;
}
