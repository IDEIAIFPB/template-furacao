"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ENTRY_REASON_OPTIONS, EXIT_REASON_OPTIONS } from "@/lib/movements";

export function MovementForm({ materialId, unitLabel }: { materialId: string; unitLabel: string }) {
  const router = useRouter();
  const [type, setType] = useState<"ENTRY" | "EXIT">("ENTRY");
  const [reason, setReason] = useState(ENTRY_REASON_OPTIONS[0].value);
  const [quantity, setQuantity] = useState("");
  const [withdrawnBy, setWithdrawnBy] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function changeType(nextType: "ENTRY" | "EXIT") {
    setType(nextType);
    setReason(nextType === "ENTRY" ? ENTRY_REASON_OPTIONS[0].value : EXIT_REASON_OPTIONS[0].value);
    if (nextType === "ENTRY") setWithdrawnBy("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);
    try {
      const response = await fetch(`/api/materials/${materialId}/movements`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, reason, quantity: Number(quantity), withdrawnBy: type === "EXIT" ? withdrawnBy : null }),
      });
      const body = await response.json().catch(() => null);
      if (!response.ok) {
        setError(body?.error ?? "Não foi possível registrar a movimentação.");
        return;
      }
      router.push(`/materiais/${materialId}/movimentacoes`);
      router.refresh();
    } catch {
      setError("Não foi possível conectar ao sistema.");
    } finally {
      setIsSubmitting(false);
    }
  }

  const reasonOptions = type === "ENTRY" ? ENTRY_REASON_OPTIONS : EXIT_REASON_OPTIONS;
  return <form className="material-form movement-form" onSubmit={handleSubmit}>
    {error ? <p className="form-error" role="alert">{error}</p> : null}
    <div className="movement-type-switch" aria-label="Tipo de movimentação">
      <button className={type === "ENTRY" ? "selected" : ""} type="button" onClick={() => changeType("ENTRY")}>Entrada</button>
      <button className={type === "EXIT" ? "selected" : ""} type="button" onClick={() => changeType("EXIT")}>Saída</button>
    </div>
    <div className="form-grid">
      <div className="field"><label htmlFor="movement-quantity">Quantidade ({unitLabel}) *</label><input id="movement-quantity" type="number" min="1" step="1" value={quantity} onChange={(event) => setQuantity(event.target.value)} required /></div>
      <div className="field"><label htmlFor="movement-reason">Motivo *</label><select id="movement-reason" value={reason} onChange={(event) => setReason(event.target.value)} required>{reasonOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select></div>
      {type === "EXIT" ? <div className="field field-wide"><label htmlFor="movement-withdrawn-by">Quem retirou *</label><input id="movement-withdrawn-by" value={withdrawnBy} onChange={(event) => setWithdrawnBy(event.target.value)} required /></div> : null}
    </div>
    <p className="form-note">O usuário responsável e a data da operação serão registrados automaticamente.</p>
    <div className="form-actions"><button className="button-secondary" type="button" onClick={() => router.back()}>Cancelar</button><button className="button-primary" type="submit" disabled={isSubmitting}>{isSubmitting ? "Registrando..." : "Registrar movimentação"}</button></div>
  </form>;
}
