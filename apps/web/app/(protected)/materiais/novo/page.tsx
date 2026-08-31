import Link from "next/link";
import { MaterialForm } from "@/components/material-form";

export default function NewMaterialPage() {
  return (
    <main className="materials-page">
      <Link className="back-link" href="/materiais">Voltar para materiais</Link>
      <p className="eyebrow">CATÁLOGO</p>
      <h1>Novo material</h1>
      <p className="page-intro">Cadastre um item de consumo do almoxarifado.</p>
      <MaterialForm />
    </main>
  );
}
