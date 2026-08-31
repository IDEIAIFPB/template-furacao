export const CATEGORY_OPTIONS = [
  { value: "PERISHABLE", label: "Perecível" },
  { value: "IT_COMPONENT", label: "Componente de TI" },
  { value: "COMMON_USE", label: "Uso comum" },
  { value: "CLEANING", label: "Limpeza" },
  { value: "TOOL", label: "Ferramenta" },
];

export const UNIT_OPTIONS = [
  { value: "UNIT", label: "Unidade" },
  { value: "BOX", label: "Caixa" },
  { value: "PACKAGE", label: "Pacote" },
  { value: "REAM", label: "Resma" },
  { value: "METER", label: "Metro" },
  { value: "LITER", label: "Litro" },
];

export type Material = {
  id: string;
  code: string;
  name: string;
  description: string | null;
  category: string;
  unit: string;
  storageLocation: string;
  notes: string | null;
  minimumStock: number | null;
  manufactureDate: string | null;
  expirationDate: string | null;
  createdAt: string;
  updatedAt: string;
  balance: number;
  hasMovements: boolean;
  isExpired: boolean;
  movements?: Movement[];
};

export function categoryLabel(value: string) {
  return CATEGORY_OPTIONS.find((option) => option.value === value)?.label ?? value;
}

export function unitLabel(value: string) {
  return UNIT_OPTIONS.find((option) => option.value === value)?.label ?? value;
}

export function formatDate(value: string | Date | null) {
  if (!value) return "Não informado";
  return new Intl.DateTimeFormat("pt-BR", { timeZone: "UTC" }).format(
    new Date(value)
  );
}
import type { Movement } from "@/lib/movements";
