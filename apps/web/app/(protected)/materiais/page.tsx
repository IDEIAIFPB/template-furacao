import { MaterialsList } from "@/components/materials-list";

export default function MaterialsPage() {
  return (
    <main className="materials-page">
      <p className="eyebrow">CATÁLOGO</p>
      <div className="page-heading-row">
        <div>
          <h1>Materiais</h1>
          <p className="page-intro">Consulte e organize os itens do almoxarifado.</p>
        </div>
      </div>
      <MaterialsList />
    </main>
  );
}
