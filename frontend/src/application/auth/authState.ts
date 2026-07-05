import type { IAuthState, IUser } from "@/domain/auth/entities/IAuthState";

const loadUserFromStorage = (): IUser | null => {
  try {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  } catch (error) {
    return null;
  }
};

export const initialState: IAuthState = {
  user: loadUserFromStorage(),
  isAuthenticated: !!localStorage.getItem("token"),
};
