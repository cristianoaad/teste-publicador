import { NavLink, Route, Routes } from "react-router-dom";
import Cadastro from "./pages/Cadastro";
import Lista from "./pages/Lista";

const nomeApp = import.meta.env.VITE_APP_NAME ?? "Cadastro de Clientes";

export default function App() {
  return (
    <div className="pagina">
      <header>
        <h1>{nomeApp}</h1>
        <nav>
          <NavLink to="/" end>
            Novo cadastro
          </NavLink>
          <NavLink to="/clientes">Clientes</NavLink>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Cadastro />} />
          <Route path="/clientes" element={<Lista />} />
          <Route path="*" element={<p>Página não encontrada.</p>} />
        </Routes>
      </main>
    </div>
  );
}
