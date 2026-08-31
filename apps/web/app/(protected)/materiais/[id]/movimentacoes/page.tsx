import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAuthenticatedUser } from "@/lib/auth/request";
import { formatMovementDate, reasonLabel } from "@/lib/movements";
import { listMovements } from "@/services/movements.service";
import { unitLabel } from "@/lib/materials";

export default async function MovementsPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAuthenticatedUser();
  const summary = await listMovements((await params).id).catch(() => null);
  if (!summary) notFound();

  return <main className="materials-page">
    <Link className="back-link" href={`/materiais/${summary.material.id}`}>Voltar para ficha</Link>
    <div className="detail-heading"><div><p className="eyebrow">HISTÓRICO DE ESTOQUE</p><h1>{summary.material.name}</h1><p className="page-intro">Unidade: {unitLabel(summary.material.unit)}</p></div><Link className="button-primary" href={`/materiais/${summary.material.id}/movimentacoes/nova`}>Registrar movimentação</Link></div>
    <div className="balance-banner"><span className="eyebrow">SALDO ATUAL</span><strong>{summary.balance}</strong><span>{unitLabel(summary.material.unit)}</span></div>
    {summary.items.length === 0 ? <div className="empty-state"><h2>Nenhuma movimentação registrada</h2><p>Registre uma entrada para começar o histórico deste material.</p></div> : <div className="movements-table-wrap"><table className="movements-table"><thead><tr><th>Tipo</th><th>Quantidade</th><th>Motivo</th><th>Responsável</th><th>Retirante</th><th>Data</th><th>Ação</th></tr></thead><tbody>{summary.items.map((movement) => <tr key={movement.id}><td><span className={movement.type === "ENTRY" ? "movement-entry" : "movement-exit"}>{movement.type === "ENTRY" ? "Entrada" : "Saída"}{movement.isReversal ? " (estorno)" : ""}</span></td><td>{movement.quantity} {unitLabel(summary.material.unit)}</td><td>{reasonLabel(movement.reason)}</td><td>{movement.user.name}</td><td>{movement.withdrawnBy ?? "Não se aplica"}</td><td>{formatMovementDate(movement.occurredAt)}</td><td>{movement.canBeReversed ? <Link className="table-action" href={`/materiais/${summary.material.id}/movimentacoes/${movement.id}/estornar`}>Estornar</Link> : <span className="detail-label">Sem ação</span>}</td></tr>)}</tbody></table></div>}
  </main>;
}
