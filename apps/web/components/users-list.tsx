"use client";

import { useEffect, useState } from "react";

type User = {
  id: string;
  name: string;
  email: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("pt-BR", { dateStyle: "short", timeZone: "Etc/GMT+3" }).format(new Date(value));
}

export function UsersList() {
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function loadUsers() {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/users");
      const body = await response.json();
      if (!response.ok) throw new Error(body.error ?? "Não foi possível carregar os usuários.");
      setUsers(body.items);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Não foi possível carregar os usuários.");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => { loadUsers(); }, []);

  async function toggleStatus(user: User) {
    const nextStatus = !user.isActive;
    const action = nextStatus ? "reativar" : "inativar";
    if (!window.confirm(`Confirmar ${action} ${user.name} (${user.email})?`)) return;

    try {
      const response = await fetch(`/api/users/${user.id}/status`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ isActive: nextStatus }) });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error ?? "Não foi possível alterar o status.");
      setUsers((current) => current.map((item) => item.id === user.id ? body : item));
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Não foi possível alterar o status.");
    }
  }

  if (isLoading) return <p className="loading-state">Carregando usuários...</p>;
  if (error) return <p className="form-error" role="alert">{error}</p>;
  if (users.length === 0) return <div className="empty-state"><h2>Nenhum usuário cadastrado</h2><p>Cadastre um administrador para conceder acesso ao sistema.</p></div>;

  return <div className="users-table-wrap"><table className="users-table"><thead><tr><th>Nome</th><th>E-mail</th><th>Status</th><th>Criado em</th><th>Atualizado em</th><th>Ação</th></tr></thead><tbody>{users.map((user) => <tr key={user.id}><td className="user-name">{user.name}</td><td>{user.email}</td><td><span className={user.isActive ? "status-active" : "status-inactive"}>{user.isActive ? "Ativo" : "Inativo"}</span></td><td>{formatDate(user.createdAt)}</td><td>{formatDate(user.updatedAt)}</td><td><button className="table-action-button" type="button" onClick={() => toggleStatus(user)}>{user.isActive ? "Inativar" : "Reativar"}</button></td></tr>)}</tbody></table></div>;
}
