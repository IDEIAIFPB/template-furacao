import { NextResponse } from "next/server";
import { requireAuthenticatedUser, UnauthorizedError } from "@/lib/auth/request";
import { changePassword, PasswordChangeError } from "@/services/auth.service";

export async function POST(request: Request) {
  try {
    const user = await requireAuthenticatedUser();
    const body = await request.json();
    if (
      typeof body?.currentPassword !== "string" ||
      typeof body?.newPassword !== "string" ||
      typeof body?.confirmation !== "string"
    ) {
      throw new PasswordChangeError("Preencha todos os campos de senha.");
    }

    await changePassword(
      user.id,
      body.currentPassword,
      body.newPassword,
      body.confirmation
    );
    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof UnauthorizedError) {
      return NextResponse.json({ error: "Autenticação necessária." }, { status: 401 });
    }
    if (error instanceof PasswordChangeError) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    console.error("Password change request failed", error);
    return NextResponse.json({ error: "Não foi possível alterar a senha." }, { status: 500 });
  }
}
