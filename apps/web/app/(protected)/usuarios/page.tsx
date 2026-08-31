import Link from "next/link";
import { UsersList } from "@/components/users-list";

export default function UsersPage() {
  return <main className="materials-page users-page"><p className="eyebrow">ADMINISTRAÇÃO</p><div className="page-heading-row"><div><h1>Usuários</h1><p className="page-intro">Gerencie quem pode acessar o almoxarifado.</p></div><Link className="button-primary" href="/usuarios/novo">Novo administrador</Link></div><UsersList /></main>;
}
