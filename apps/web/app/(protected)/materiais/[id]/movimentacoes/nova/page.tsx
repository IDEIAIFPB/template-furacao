import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAuthenticatedUser } from "@/lib/auth/request";
import { getMaterial } from "@/services/materials.service";
import { MovementForm } from "@/components/movement-form";
import { unitLabel } from "@/lib/materials";

export default async function NewMovementPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAuthenticatedUser();
  const material = await getMaterial((await params).id).catch(() => null);
  if (!material) notFound();

  return <main className="materials-page"><Link className="back-link" href={`/materiais/${material.id}`}>Voltar para ficha</Link><p className="eyebrow">MOVIMENTAÇÃO</p><h1>Registrar movimentação</h1><p className="page-intro">{material.name} · saldo atual: {material.balance} {unitLabel(material.unit)}</p><MovementForm materialId={material.id} unitLabel={unitLabel(material.unit)} /></main>;
}
