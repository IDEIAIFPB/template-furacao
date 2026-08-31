import { NextResponse } from "next/server";
import { requireAuthenticatedUser, UnauthorizedError } from "@/lib/auth/request";
import {
  createMaterial,
  InvalidMaterialError,
  materialInputFromUnknown,
  DuplicateMaterialNameError,
  listMaterials,
} from "@/services/materials.service";

function errorResponse(error: unknown) {
  if (error instanceof UnauthorizedError) {
    return NextResponse.json({ error: "Autenticação necessária." }, { status: 401 });
  }
  if (error instanceof InvalidMaterialError || error instanceof DuplicateMaterialNameError) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
  console.error("Materials request failed", error);
  return NextResponse.json({ error: "Não foi possível processar a solicitação." }, { status: 500 });
}

export async function GET(request: Request) {
  try {
    await requireAuthenticatedUser();
    const { searchParams } = new URL(request.url);
    const page = Number(searchParams.get("page") ?? "1");
    const sort = searchParams.get("sort");
    const direction = searchParams.get("direction");
    const expiration = searchParams.get("expiration");

    const result = await listMaterials({
      page: Number.isInteger(page) && page > 0 ? page : 1,
      search: searchParams.get("search") ?? undefined,
      category: searchParams.get("category") ?? undefined,
      expiration:
        expiration === "expired" || expiration === "not-expired"
          ? expiration
          : undefined,
      sort: sort === "balance" || sort === "name" ? sort : undefined,
      direction: direction === "desc" || direction === "asc" ? direction : undefined,
    });

    return NextResponse.json(result);
  } catch (error) {
    return errorResponse(error);
  }
}

export async function POST(request: Request) {
  try {
    await requireAuthenticatedUser();
    const material = await createMaterial(
      materialInputFromUnknown(await request.json())
    );
    return NextResponse.json(material, { status: 201 });
  } catch (error) {
    return errorResponse(error);
  }
}
