import { mockUsers } from "@/constants/mockUsers";
import { LoginCredentials } from "@/types/auth"

export async function mockLogin(credentials: LoginCredentials) {
  await new Promise((resolve) => setTimeout(resolve, 1500));

  const user = mockUsers.find(
    (u) =>
      u.email === credentials.email && u.password === credentials.password
  );

  if (!user) {
    throw new Error("INVALID_CREDENTIALS");
  }
  return {
    name: user.name,
    email: user.email,
    role: user.role,
  };
}
