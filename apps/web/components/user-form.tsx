"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export function UserForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/users", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, email, password }) });
      const body = await response.json();
      if (!response.ok) { setError(body.error ?? "Não foi possível cadastrar o usuário."); return; }
      router.push("/usuarios");
      router.refresh();
    } catch { setError("Não foi possível conectar ao sistema."); } finally { setIsSubmitting(false); }
  }

  return <form className="material-form user-form" onSubmit={handleSubmit}><p className="form-note">O novo usuário será criado como administrador ativo.</p>{error ? <p className="form-error" role="alert">{error}</p> : null}<div className="form-grid"><div className="field field-wide"><label htmlFor="user-name">Nome completo *</label><input id="user-name" value={name} onChange={(event) => setName(event.target.value)} required /></div><div className="field field-wide"><label htmlFor="user-email">E-mail *</label><input id="user-email" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></div><div className="field field-wide"><label htmlFor="user-password">Senha inicial *</label><input id="user-password" type="password" minLength={8} autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} required /><span className="field-help">Use pelo menos 8 caracteres.</span></div></div><div className="form-actions"><button className="button-secondary" type="button" onClick={() => router.back()}>Cancelar</button><button className="button-primary" type="submit" disabled={isSubmitting}>{isSubmitting ? "Cadastrando..." : "Cadastrar administrador"}</button></div></form>;
}
