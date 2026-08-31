import Link from "next/link";
import { PasswordForm } from "@/components/password-form";

export default function PasswordPage() {
  return <main className="materials-page password-page"><Link className="back-link" href="/materiais">Voltar para materiais</Link><p className="eyebrow">CONTA</p><h1>Alterar senha</h1><p className="page-intro">Atualize sua credencial sem encerrar a sessão atual.</p><PasswordForm /></main>;
}
