import { LoginForm } from "@/components/login-form";
import Image from "next/image";

export const metadata = {
  title: "Entrar | Almoxarifado",
};

export default function LoginPage() {
  return (
    <main className="login-page">
      <section className="login-brand-panel" aria-labelledby="login-brand-title">
        <div className="brand-lockup">
          <Image src="/brand/ideia-mark.svg" alt="" width={36} height={36} priority />
          <span>IDE.IA</span>
        </div>

        <div className="brand-copy">
          <p className="eyebrow">LABORATÓRIO</p>
          <h1 id="login-brand-title">O estoque em ordem.</h1>
          <p>
            Acesse o controle de almoxarifado do Laboratório IDE.IA.
          </p>
        </div>

        <p className="login-meta">CONTROLE DE ALMOXARIFADO</p>
      </section>

      <section className="login-form-panel" aria-labelledby="login-title">
        <div className="login-form-wrap">
          <p className="eyebrow">ACESSO</p>
          <h2 id="login-title">Entre no almoxarifado</h2>
          <div className="accent-bar" aria-hidden="true" />
          <p className="login-intro">
            Use seu e-mail institucional e sua senha para continuar.
          </p>
          <LoginForm />
          <p className="form-note">
            O acesso é exclusivo para administradores do laboratório.
          </p>
        </div>
      </section>
    </main>
  );
}
