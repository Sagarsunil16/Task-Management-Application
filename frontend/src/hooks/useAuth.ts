import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../application/store";
import { logout } from "../application/auth/authSlice";
import authRepository from "../infrastructure/repositories/auth/AuthRepository";

export const useAuth = () => {
  const dispatch = useDispatch<AppDispatch>();
  const authState = useSelector((state: RootState) => state.auth);

  const handleLogout = async () => {
    try {
      await authRepository.logout();
    } finally {
      dispatch(logout());
    }
  };

  return {
    ...authState,
    handleLogout,
  };
};
