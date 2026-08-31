import { NextResponse } from "next/server";
import { requireAuthenticatedUser, UnauthorizedError } from "@/lib/auth/request";
import {
  InsufficientStockError,
  InvalidReversalError,
  MovementAlreadyReversedError,
  MovementNotFoundError,
  MovementValidationError,
  reversalInputFromUnknown,
  reverseMovement,
} from "@/services/movements.service";

function errorResponse(error: unknown) {
  if (error instanceof UnauthorizedError) {
    return NextResponse.json({ error: "Autenticação necessária." }, { status: 401 });
  }
  if (error instanceof MovementNotFoundError) {
    return NextResponse.json({ error: error.message }, { status: 404 });
  }
  if (
    error instanceof MovementValidationError ||
    error instanceof InvalidReversalError ||
    error instanceof MovementAlreadyReversedError ||
    error instanceof InsufficientStockError
  ) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
  console.error("Reversal request failed", error);
  return NextResponse.json({ error: "Não foi possível estornar a movimentação." }, { status: 500 });
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await requireAuthenticatedUser();
    const { justification } = reversalInputFromUnknown(await request.json());
    const movement = await reverseMovement((await params).id, user.id, justification);
    return NextResponse.json(movement, { status: 201 });
  } catch (error) {
    return errorResponse(error);
  }
}
