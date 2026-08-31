import { NextResponse } from "next/server";
import { requireAuthenticatedUser, UnauthorizedError } from "@/lib/auth/request";
import {
  createUser,
  DuplicateUserEmailError,
  InvalidUserError,
  listUsers,
  userInputFromUnknown,
} from "@/services/users.service";

function errorResponse(error: unknown) {
  if (error instanceof UnauthorizedError) return NextResponse.json({ error: "Autenticação necessária." }, { status: 401 });
  if (error instanceof InvalidUserError || error instanceof DuplicateUserEmailError) return NextResponse.json({ error: error.message }, { status: 400 });
  console.error("Users request failed", error);
  return NextResponse.json({ error: "Não foi possível processar a solicitação." }, { status: 500 });
}

export async function GET() {
  try {
    await requireAuthenticatedUser();
    return NextResponse.json({ items: await listUsers() });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function POST(request: Request) {
  try {
    await requireAuthenticatedUser();
    return NextResponse.json(await createUser(userInputFromUnknown(await request.json())), { status: 201 });
  } catch (error) {
    return errorResponse(error);
  }
}
