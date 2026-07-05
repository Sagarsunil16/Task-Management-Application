export interface IUser {
  _id: string;
  name: string;
  email: string;
}

export interface IAuthState {
  user: IUser | null;
  isAuthenticated: boolean;
}
