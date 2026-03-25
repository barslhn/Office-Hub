export type UserRole = "admin" | "employee" | "guest";

export type AuthUser = {
  name?: string;
  email: string;
  role: UserRole;
};

export type AuthState = {
  user: AuthUser | null;
  isAuthenticated: boolean;
};

export type AuthActions = {
  login: (user: AuthUser) => void;
  logout: () => void;
  setRole: (role: Exclude<UserRole, "guest">) => void;
};

export type AuthStore = AuthState & AuthActions;

export type MenuItem = {
  label: string;
  href: string;
  roles: UserRole[];
};


export type SidebarProps = {
  menuItems: MenuItem[];
};