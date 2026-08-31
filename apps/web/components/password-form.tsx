"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export function PasswordForm() {
  const router = useRouter();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSuccess(false);
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/auth/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword, confirmation }),
      });
      const body = await response.json().catch(() => null);
      if (!response.ok) {
        setError(body?.error ?? "Não foi possível alterar a senha.");
        return;
      }
      setCurrentPassword("");
      setNewPassword("");
      setConfirmation("");
      setSuccess(true);
    } catch {
      setError("Não foi possível conectar ao sistema.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="material-form password-form" onSubmit={handleSubmit}>
      {error ? <p className="form-error" role="alert">{error}</p> : null}
      {success ? <p className="form-success" role="status">Senha alterada. A sessão atual continua ativa.</p> : null}
      <div className="password-fields">
        <div className="field"><label htmlFor="current-password">Senha atual *</label><input id="current-password" type="password" autoComplete="current-password" value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} required /></div>
        <div className="field"><label htmlFor="new-password">Nova senha *</label><input id="new-password" type="password" autoComplete="new-password" minLength={8} value={newPassword} onChange={(event) => setNewPassword(event.target.value)} required /><span className="field-help">Use pelo menos 8 caracteres.</span></div>
        <div className="field"><label htmlFor="password-confirmation">Confirmar nova senha *</label><input id="password-confirmation" type="password" autoComplete="new-password" minLength={8} value={confirmation} onChange={(event) => setConfirmation(event.target.value)} required /></div>
      </div>
      <div className="form-actions"><button className="button-secondary" type="button" onClick={() => router.back()}>Cancelar</button><button className="button-primary" type="submit" disabled={isSubmitting}>{isSubmitting ? "Alterando..." : "Alterar senha"}</button></div>
    </form>
  );
}
