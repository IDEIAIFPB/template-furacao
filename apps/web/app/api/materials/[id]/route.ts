import { NextResponse } from "next/server";
import { requireAuthenticatedUser, UnauthorizedError } from "@/lib/auth/request";
import {
  deleteMaterial,
  DuplicateMaterialNameError,
  getMaterial,
  InvalidMaterialError,
  MaterialNotFoundError,
  MaterialHasMovementsError,
  MaterialUnitLockedError,
  materialInputFromUnknown,
  updateMaterial,
} from "@/services/materials.service";

function errorResponse(error: unknown) {
  if (error instanceof UnauthorizedError) {
    return NextResponse.json({ error: "Autenticação necessária." }, { status: 401 });
  }
  if (error instanceof MaterialNotFoundError) {
    return NextResponse.json({ error: error.message }, { status: 404 });
  }
  if (
    error instanceof InvalidMaterialError ||
    error instanceof DuplicateMaterialNameError ||
    error instanceof MaterialHasMovementsError ||
    error instanceof MaterialUnitLockedError
  ) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
  console.error("Material request failed", error);
  return NextResponse.json({ error: "Não foi possível processar a solicitação." }, { status: 500 });
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuthenticatedUser();
    return NextResponse.json(await getMaterial((await params).id));
  } catch (error) {
    return errorResponse(error);
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuthenticatedUser();
    const material = await updateMaterial(
      (await params).id,
      materialInputFromUnknown(await request.json())
    );
    return NextResponse.json(material);
  } catch (error) {
    return errorResponse(error);
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuthenticatedUser();
    await deleteMaterial((await params).id);
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    return errorResponse(error);
  }
}
