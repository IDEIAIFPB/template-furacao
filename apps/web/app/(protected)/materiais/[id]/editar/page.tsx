import { notFound } from "next/navigation";
import Link from "next/link";
import { requireAuthenticatedUser } from "@/lib/auth/request";
import { MaterialForm } from "@/components/material-form";
import { getMaterial } from "@/services/materials.service";

export default async function EditMaterialPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAuthenticatedUser();
  const material = await getMaterial((await params).id).catch(() => null);
  if (!material) notFound();
  const formMaterial = {
    ...material,
    createdAt: material.createdAt.toISOString(),
    updatedAt: material.updatedAt.toISOString(),
    manufactureDate: material.manufactureDate?.toISOString() ?? null,
    expirationDate: material.expirationDate?.toISOString() ?? null,
    movements: [],
  };

  return (
    <main className="materials-page">
      <Link className="back-link" href={`/materiais/${material.id}`}>Voltar para ficha</Link>
      <p className="eyebrow">CATÁLOGO</p>
      <h1>Editar material</h1>
      <p className="page-intro">Atualize os dados cadastrais sem alterar o saldo.</p>
      <MaterialForm material={formMaterial} />
    </main>
  );
}
