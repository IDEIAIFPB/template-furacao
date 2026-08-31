import Link from "next/link";
import { UserForm } from "@/components/user-form";

export default function NewUserPage() {
  return <main className="materials-page"><Link className="back-link" href="/usuarios">Voltar para usuários</Link><p className="eyebrow">ADMINISTRAÇÃO</p><h1>Novo administrador</h1><p className="page-intro">Cadastre uma pessoa para operar o almoxarifado.</p><UserForm /></main>;
}
