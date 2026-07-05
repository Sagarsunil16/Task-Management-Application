import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../application/store";
import { logout } from "../application/auth/authSlice";

export const useAuth = () => {
  const dispatch = useDispatch<AppDispatch>();
  const authState = useSelector((state: RootState) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
  };

  return {
    ...authState,
    handleLogout,
  };
};
