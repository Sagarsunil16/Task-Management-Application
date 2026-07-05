export interface IUser {
  _id?: string;
  name: string;
  email: string;
  password?: string; // Optional because we might not want to return it
  refreshToken?: string;
  createdAt?: Date;
  updatedAt?: Date;
}
