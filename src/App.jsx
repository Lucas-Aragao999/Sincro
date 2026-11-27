// Rotas do Sincro e entrada da demonstração local.
import { Route, Routes } from "react-router-dom";
import Campus from "./components/Campus";

export default function App() {
  return <Routes><Route path="*" element={<Campus />} /></Routes>;
}
