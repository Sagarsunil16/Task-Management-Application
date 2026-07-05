import { IUser } from "../../domain/entities/User";

declare global {
  namespace Express {
    interface Request {
      user?: IUser;
    }
  }
}
