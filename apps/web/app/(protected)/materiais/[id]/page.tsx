import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAuthenticatedUser } from "@/lib/auth/request";
import { categoryLabel, formatDate, unitLabel } from "@/lib/materials";
import { getMaterial } from "@/services/materials.service";
import { DeleteMaterialButton } from "@/components/delete-material-button";
import { formatMovementDate, reasonLabel } from "@/lib/movements";

export default async function MaterialDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAuthenticatedUser();
  const material = await getMaterial((await params).id).catch(() => null);
  if (!material) notFound();

  return (
    <main className="materials-page">
      <Link className="back-link" href="/materiais">Voltar para materiais</Link>
      <div className="detail-heading">
        <div>
          <p className="eyebrow">FICHA DO MATERIAL</p>
          <h1>{material.name}</h1>
          <p className="code-cell">{material.code}</p>
        </div>
        <div className="detail-actions">
          <Link className="button-secondary" href={`/materiais/${material.id}/editar`}>Editar cadastro</Link>
          <Link className="button-primary" href={`/materiais/${material.id}/movimentacoes/nova`}>Registrar movimentação</Link>
          <DeleteMaterialButton id={material.id} name={material.name} />
        </div>
      </div>

      <section className="detail-overview" aria-label="Resumo do material">
        <div className="balance-block">
          <span className="eyebrow">SALDO ATUAL</span>
          <strong>{material.balance}</strong>
          <span>{unitLabel(material.unit)}</span>
        </div>
        <div><span className="detail-label">Categoria</span><strong>{categoryLabel(material.category)}</strong></div>
        <div><span className="detail-label">Local de guarda</span><strong>{material.storageLocation}</strong></div>
        <div><span className="detail-label">Estoque mínimo</span><strong>{material.minimumStock ?? "Não configurado"}</strong></div>
      </section>

      {material.minimumStock !== null && material.balance < material.minimumStock ? (
        <p className="stock-alert" role="status">O saldo está abaixo do estoque mínimo configurado.</p>
      ) : null}

      <section className="detail-section">
        <p className="eyebrow">DADOS CADASTRAIS</p>
        <div className="detail-grid">
          <div><span className="detail-label">Descrição</span><p>{material.description || "Não informada"}</p></div>
          <div><span className="detail-label">Observações</span><p>{material.notes || "Nenhuma"}</p></div>
          {material.category === "PERISHABLE" ? (
            <>
              <div><span className="detail-label">Data de fabricação</span><p>{formatDate(material.manufactureDate)}</p></div>
              <div><span className="detail-label">Data de validade</span><p>{formatDate(material.expirationDate)}</p></div>
              <div><span className="detail-label">Situação</span><p className={material.isExpired ? "status-expired" : "status-valid"}>{material.isExpired ? "Vencido" : "Não vencido"}</p></div>
            </>
          ) : null}
        </div>
      </section>

      <section className="detail-section">
        <div className="section-heading-row">
          <div><p className="eyebrow">HISTÓRICO</p><h2>Movimentações</h2></div>
          <div className="section-actions">
            <span className="detail-label">Mais recentes primeiro</span>
            <Link className="table-action" href={`/materiais/${material.id}/movimentacoes`}>Ver histórico completo</Link>
          </div>
        </div>
        {material.movements && material.movements.length > 0 ? (
          <div className="movements-table-wrap">
            <table className="movements-table"><thead><tr><th>Tipo</th><th>Quantidade</th><th>Motivo</th><th>Responsável</th><th>Data</th></tr></thead><tbody>
              {material.movements.slice(0, 5).map((movement) => <tr key={movement.id}><td><span className={movement.type === "ENTRY" ? "movement-entry" : "movement-exit"}>{movement.type === "ENTRY" ? "Entrada" : "Saída"}</span></td><td>{movement.quantity} {unitLabel(material.unit)}</td><td>{reasonLabel(movement.reason)}</td><td>{movement.user.name}</td><td>{formatMovementDate(movement.occurredAt)}</td></tr>)}
            </tbody></table>
          </div>
        ) : <div className="empty-state compact-empty"><h3>Nenhuma movimentação registrada</h3><p>As entradas e saídas deste material aparecerão aqui.</p></div>}
      </section>
    </main>
  );
}
