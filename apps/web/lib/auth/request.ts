import { cookies } from "next/headers";
import { SESSION_COOKIE_NAME } from "@/lib/auth/constants";
import { getSessionUser } from "@/lib/auth/session";

export class UnauthorizedError extends Error {
  constructor() {
    super("Autenticação necessária");
    this.name = "UnauthorizedError";
  }
}

export async function requireAuthenticatedUser() {
  const cookieStore = await cookies();
  const user = await getSessionUser(cookieStore.get(SESSION_COOKIE_NAME)?.value);

  if (!user) {
    throw new UnauthorizedError();
  }

  return user;
}
