import { useState } from "react";
import { listarClientes, removerCliente, type Cliente } from "../storage";

export default function Lista() {
  const [clientes, setClientes] = useState<Cliente[]>(() => listarClientes());

  function remover(id: string) {
    removerCliente(id);
    setClientes(listarClientes());
  }

  if (clientes.length === 0) {
    return <p className="cartao">Nenhum cliente cadastrado ainda.</p>;
  }

  return (
    <ul className="lista">
      {clientes.map((c) => (
        <li key={c.id} className="cartao">
          <strong>{c.nome}</strong>
          <span>{c.email}</span>
          {c.telefone && <span>{c.telefone}</span>}
          <button onClick={() => remover(c.id)}>Remover</button>
        </li>
      ))}
    </ul>
  );
}
