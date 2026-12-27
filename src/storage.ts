export type Cliente = {
  id: string;
  nome: string;
  email: string;
  telefone: string;
  criadoEm: string;
};

const CHAVE = "demo-cadastro:clientes";

export function listarClientes(): Cliente[] {
  try {
    const bruto = localStorage.getItem(CHAVE);
    return bruto ? (JSON.parse(bruto) as Cliente[]) : [];
  } catch {
    return [];
  }
}

export function salvarCliente(dados: Omit<Cliente, "id" | "criadoEm">): Cliente {
  const cliente: Cliente = {
    ...dados,
    id: crypto.randomUUID(),
    criadoEm: new Date().toISOString(),
  };
  const todos = [cliente, ...listarClientes()];
  localStorage.setItem(CHAVE, JSON.stringify(todos));
  return cliente;
}

export function removerCliente(id: string): void {
  const restantes = listarClientes().filter((c) => c.id !== id);
  localStorage.setItem(CHAVE, JSON.stringify(restantes));
}
