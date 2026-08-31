import { NextResponse } from "next/server";
import { requireAuthenticatedUser, UnauthorizedError } from "@/lib/auth/request";
import {
  createMovement,
  InsufficientStockError,
  listMovements,
  MovementNotFoundError,
  MovementValidationError,
  movementInputFromUnknown,
} from "@/services/movements.service";

function errorResponse(error: unknown) {
  if (error instanceof UnauthorizedError) {
    return NextResponse.json({ error: "Autenticação necessária." }, { status: 401 });
  }
  if (error instanceof MovementNotFoundError) {
    return NextResponse.json({ error: error.message }, { status: 404 });
  }
  if (error instanceof MovementValidationError || error instanceof InsufficientStockError) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
  console.error("Movement request failed", error);
  return NextResponse.json({ error: "Não foi possível processar a movimentação." }, { status: 500 });
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuthenticatedUser();
    return NextResponse.json(await listMovements((await params).id));
  } catch (error) {
    return errorResponse(error);
  }
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await requireAuthenticatedUser();
    const movement = await createMovement(
      (await params).id,
      user.id,
      movementInputFromUnknown(await request.json())
    );
    return NextResponse.json(movement, { status: 201 });
  } catch (error) {
    return errorResponse(error);
  }
}
