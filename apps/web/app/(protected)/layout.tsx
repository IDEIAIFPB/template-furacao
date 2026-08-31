import Link from "next/link";
import Image from "next/image";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { LogoutButton } from "@/components/logout-button";
import { SESSION_COOKIE_NAME } from "@/lib/auth/constants";
import { getSessionUser } from "@/lib/auth/session";

export default async function ProtectedLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const cookieStore = await cookies();
  const user = await getSessionUser(cookieStore.get(SESSION_COOKIE_NAME)?.value);

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="shell">
      <header className="shell-header">
        <Link className="shell-brand" href="/materiais">
          <Image src="/brand/ideia-mark.svg" alt="" width={28} height={28} />
          <span>Almoxarifado</span>
        </Link>
        <nav className="shell-nav" aria-label="Navegação principal">
          <Link href="/materiais">Materiais</Link>
          <Link href="/usuarios">Usuários</Link>
          <Link href="/conta/senha">Minha senha</Link>
          <LogoutButton />
        </nav>
      </header>
      {children}
    </div>
  );
}
