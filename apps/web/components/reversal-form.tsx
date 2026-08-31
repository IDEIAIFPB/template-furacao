"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export function ReversalForm({ materialId, movementId }: { materialId: string; movementId: string }) {
  const router = useRouter();
  const [justification, setJustification] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!window.confirm("Confirmar o estorno desta movimentação?")) return;
    setError(null);
    setIsSubmitting(true);
    try {
      const response = await fetch(`/api/movements/${movementId}/reversal`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ justification }) });
      const body = await response.json().catch(() => null);
      if (!response.ok) { setError(body?.error ?? "Não foi possível estornar a movimentação."); return; }
      router.push(`/materiais/${materialId}/movimentacoes`);
      router.refresh();
    } catch { setError("Não foi possível conectar ao sistema."); } finally { setIsSubmitting(false); }
  }

  return <form className="material-form" onSubmit={handleSubmit}>{error ? <p className="form-error" role="alert">{error}</p> : null}<div className="field"><label htmlFor="reversal-justification">Justificativa *</label><textarea id="reversal-justification" rows={5} value={justification} onChange={(event) => setJustification(event.target.value)} required /></div><div className="form-actions"><button className="button-secondary" type="button" onClick={() => router.back()}>Cancelar</button><button className="button-primary" type="submit" disabled={isSubmitting}>{isSubmitting ? "Estornando..." : "Confirmar estorno"}</button></div></form>;
}
