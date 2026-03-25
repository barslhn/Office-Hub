export type UserRole = "admin" | "employee" | "guest";

export type AuthUser = {
  name?: string;
  email: string;
  role: UserRole;
};

type AuthState = {
  user: AuthUser | null;
  isAuthenticated: boolean;
};

type AuthActions = {
  login: (user: AuthUser) => void;
  logout: () => void;
  setRole: (role: Exclude<UserRole, "guest">) => void;
};

export type AuthStore = AuthState & AuthActions;