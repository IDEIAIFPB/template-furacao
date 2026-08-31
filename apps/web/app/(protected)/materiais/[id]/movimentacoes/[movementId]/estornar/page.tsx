import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAuthenticatedUser } from "@/lib/auth/request";
import { ReversalForm } from "@/components/reversal-form";
import { listMovements } from "@/services/movements.service";

export default async function ReverseMovementPage({ params }: { params: Promise<{ id: string; movementId: string }> }) {
  await requireAuthenticatedUser();
  const values = await params;
  const summary = await listMovements(values.id).catch(() => null);
  const movement = summary?.items.find((item) => item.id === values.movementId);
  if (!summary || !movement) notFound();

  return <main className="materials-page"><Link className="back-link" href={`/materiais/${values.id}/movimentacoes`}>Voltar para histórico</Link><p className="eyebrow">CORREÇÃO DE HISTÓRICO</p><h1>Estornar movimentação</h1><p className="page-intro">O estorno criará uma movimentação inversa e manterá o registro original visível.</p><div className="reversal-summary"><span className="detail-label">Movimentação original</span><strong>{movement.type === "ENTRY" ? "Entrada" : "Saída"} de {movement.quantity}</strong><span className="detail-label">Registrada por {movement.user.name}</span></div>{movement.canBeReversed ? <ReversalForm materialId={values.id} movementId={movement.id} /> : <p className="form-error" role="alert">Esta movimentação não pode mais ser estornada.</p>}</main>;
}
