"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  CATEGORY_OPTIONS,
  UNIT_OPTIONS,
} from "@/lib/materials";
import type { Material } from "@/lib/materials";

type Props = {
  material?: Material;
};

export function MaterialForm({ material }: Props) {
  const router = useRouter();
  const isEditing = Boolean(material);
  const [name, setName] = useState(material?.name ?? "");
  const [description, setDescription] = useState(material?.description ?? "");
  const [category, setCategory] = useState(material?.category ?? "");
  const [unit, setUnit] = useState(material?.unit ?? "");
  const [storageLocation, setStorageLocation] = useState(
    material?.storageLocation ?? ""
  );
  const [notes, setNotes] = useState(material?.notes ?? "");
  const [minimumStock, setMinimumStock] = useState(
    material?.minimumStock?.toString() ?? ""
  );
  const [manufactureDate, setManufactureDate] = useState(
    material?.manufactureDate?.slice(0, 10) ?? ""
  );
  const [expirationDate, setExpirationDate] = useState(
    material?.expirationDate?.slice(0, 10) ?? ""
  );
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);

    const payload = {
      name,
      description: description || null,
      category,
      unit,
      storageLocation,
      notes: notes || null,
      minimumStock: minimumStock === "" ? null : Number(minimumStock),
      manufactureDate: category === "PERISHABLE" ? manufactureDate || null : null,
      expirationDate: category === "PERISHABLE" ? expirationDate || null : null,
    };

    try {
      const response = await fetch(
        isEditing ? `/api/materials/${material?.id}` : "/api/materials",
        {
          method: isEditing ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      const body = await response.json().catch(() => null);
      if (!response.ok) {
        setError(body?.error ?? "Não foi possível salvar o material.");
        return;
      }

      router.push(isEditing ? `/materiais/${material?.id}` : `/materiais/${body.id}`);
      router.refresh();
    } catch {
      setError("Não foi possível conectar ao sistema.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="material-form" onSubmit={handleSubmit}>
      {error ? <p className="form-error" role="alert">{error}</p> : null}

      <div className="form-grid">
        <div className="field field-wide">
          <label htmlFor="material-name">Nome *</label>
          <input id="material-name" value={name} onChange={(event) => setName(event.target.value)} required />
        </div>
        <div className="field">
          <label htmlFor="material-category">Categoria *</label>
          <select id="material-category" value={category} onChange={(event) => setCategory(event.target.value)} required>
            <option value="">Selecione</option>
            {CATEGORY_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="material-unit">Unidade de medida *</label>
          <select id="material-unit" value={unit} onChange={(event) => setUnit(event.target.value)} required>
            <option value="">Selecione</option>
            {UNIT_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="material-location">Local de guarda *</label>
          <input id="material-location" value={storageLocation} onChange={(event) => setStorageLocation(event.target.value)} required />
        </div>
        <div className="field">
          <label htmlFor="material-minimum">Estoque mínimo</label>
          <input id="material-minimum" type="number" min="0" step="1" value={minimumStock} onChange={(event) => setMinimumStock(event.target.value)} />
        </div>
        {category === "PERISHABLE" ? (
          <>
            <div className="field">
              <label htmlFor="material-manufacture">Data de fabricação *</label>
              <input id="material-manufacture" type="date" value={manufactureDate} onChange={(event) => setManufactureDate(event.target.value)} required />
            </div>
            <div className="field">
              <label htmlFor="material-expiration">Data de validade *</label>
              <input id="material-expiration" type="date" value={expirationDate} onChange={(event) => setExpirationDate(event.target.value)} required />
            </div>
          </>
        ) : null}
        <div className="field field-wide">
          <label htmlFor="material-description">Descrição</label>
          <textarea id="material-description" rows={4} value={description} onChange={(event) => setDescription(event.target.value)} />
        </div>
        <div className="field field-wide">
          <label htmlFor="material-notes">Observações</label>
          <textarea id="material-notes" rows={4} value={notes} onChange={(event) => setNotes(event.target.value)} />
        </div>
      </div>

      <div className="form-actions">
        <button className="button-secondary" type="button" onClick={() => router.back()}>Cancelar</button>
        <button className="button-primary" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Salvando..." : isEditing ? "Salvar alterações" : "Cadastrar material"}
        </button>
      </div>
    </form>
  );
}
