export const ENTRY_REASON_OPTIONS = [
  { value: "PURCHASE", label: "Compra" },
  { value: "DONATION", label: "Doação" },
  { value: "RETURN", label: "Devolução" },
];

export const EXIT_REASON_OPTIONS = [
  { value: "REQUEST", label: "Atendimento a pedido" },
  { value: "INTERNAL_CONSUMPTION", label: "Consumo interno" },
  { value: "DISPOSAL", label: "Descarte" },
  { value: "LOSS", label: "Perda" },
];

export type Movement = {
  id: string;
  type: "ENTRY" | "EXIT";
  reason: string;
  quantity: number;
  withdrawnBy: string | null;
  occurredAt: string;
  originalMovementId: string | null;
  reversalJustification: string | null;
  user: { id: string; name: string; email: string };
  isReversal: boolean;
  canBeReversed: boolean;
};

export function reasonLabel(value: string) {
  return [...ENTRY_REASON_OPTIONS, ...EXIT_REASON_OPTIONS].find(
    (option) => option.value === value
  )?.label ?? value;
}

export function formatMovementDate(value: string | Date) {
  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
    timeZone: "Etc/GMT+3",
  }).format(new Date(value));
}
