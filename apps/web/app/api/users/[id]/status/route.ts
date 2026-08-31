import { NextResponse } from "next/server";
import { requireAuthenticatedUser, UnauthorizedError } from "@/lib/auth/request";
import { InvalidUserError, updateUserStatus, UserNotFoundError } from "@/services/users.service";

function errorResponse(error: unknown) {
  if (error instanceof UnauthorizedError) return NextResponse.json({ error: "Autenticação necessária." }, { status: 401 });
  if (error instanceof InvalidUserError) return NextResponse.json({ error: error.message }, { status: 400 });
  if (error instanceof UserNotFoundError) return NextResponse.json({ error: error.message }, { status: 404 });
  console.error("User status request failed", error);
  return NextResponse.json({ error: "Não foi possível alterar o status do usuário." }, { status: 500 });
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    await requireAuthenticatedUser();
    const body = await request.json();
    if (typeof body?.isActive !== "boolean") throw new InvalidUserError("Status de atividade inválido.");
    return NextResponse.json(await updateUserStatus((await params).id, body.isActive));
  } catch (error) {
    return errorResponse(error);
  }
}
