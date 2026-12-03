// Mostra um retorno de navegação para recursos ausentes ou restritos.
import { Link } from "react-router-dom";
import { searchIcon, shield } from "./icons";

export default function Message({ title, to = "/home", code = 403 }) {
  const missing = code === 404;
  return <section className="sc-card sc-account sc-route-message">
    <img src={missing ? searchIcon : shield} alt="" width="24" height="24" />
    <p>{code}</p>
    <h1>{title}</h1>
    <p>{missing ? "Confira o endereço ou volte para suas turmas." : "Este conteúdo não está disponível para sua conta."}</p>
    <Link className="sc-button" to={to}>Voltar para minhas turmas</Link>
  </section>;
}
