"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function DeleteMaterialButton({ id, name }: { id: string; name: string }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleDelete() {
    if (!window.confirm(`Excluir o material "${name}"?`)) return;
    setError(null);
    setIsDeleting(true);

    try {
      const response = await fetch(`/api/materials/${id}`, { method: "DELETE" });
      const body = await response.json().catch(() => null);
      if (!response.ok) {
        setError(body?.error ?? "Não foi possível excluir o material.");
        return;
      }
      router.push("/materiais");
      router.refresh();
    } catch {
      setError("Não foi possível conectar ao sistema.");
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <div className="delete-action">
      <button className="button-danger" type="button" onClick={handleDelete} disabled={isDeleting}>
        {isDeleting ? "Excluindo..." : "Excluir material"}
      </button>
      {error ? <p className="form-error" role="alert">{error}</p> : null}
    </div>
  );
}
