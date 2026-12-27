import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { salvarCliente } from "../storage";

export default function Cadastro() {
  const navegar = useNavigate();
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [erro, setErro] = useState("");

  function enviar(evento: FormEvent) {
    evento.preventDefault();
    if (!nome.trim() || !email.includes("@")) {
      setErro("Preencha o nome e um email válido.");
      return;
    }
    salvarCliente({ nome: nome.trim(), email: email.trim(), telefone: telefone.trim() });
    navegar("/clientes");
  }

  return (
    <form onSubmit={enviar} className="cartao">
      <h2>Novo cliente</h2>
      <label>
        Nome
        <input value={nome} onChange={(e) => setNome(e.target.value)} />
      </label>
      <label>
        Email
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <label>
        Telefone
        <input value={telefone} onChange={(e) => setTelefone(e.target.value)} />
      </label>
      {erro && <p className="erro">{erro}</p>}
      <button type="submit">Salvar</button>
    </form>
  );
}
