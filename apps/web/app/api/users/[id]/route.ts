import { NextResponse } from "next/server";
import { requireAuthenticatedUser, UnauthorizedError } from "@/lib/auth/request";

export async function DELETE() {
  try {
    await requireAuthenticatedUser();
    return NextResponse.json({ error: "Usuários não podem ser excluídos." }, { status: 405 });
  } catch (error) {
    if (error instanceof UnauthorizedError) return NextResponse.json({ error: "Autenticação necessária." }, { status: 401 });
    return NextResponse.json({ error: "Não foi possível processar a solicitação." }, { status: 500 });
  }
}
