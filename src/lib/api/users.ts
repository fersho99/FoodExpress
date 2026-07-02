import { DummyUser, UsersResponse } from "@/lib/types/user";

export async function findUserByUsername(
  username: string
): Promise<DummyUser | null> {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/users/search?q=${encodeURIComponent(username)}`
  );

  if (!res.ok) {
    throw new Error("Error de conexión con el servidor de usuarios");
  }

  const data: UsersResponse = await res.json();

  const match = data.users.find(
    (u) => u.username.toLowerCase() === username.trim().toLowerCase()
  );

  return match ?? null;
}
