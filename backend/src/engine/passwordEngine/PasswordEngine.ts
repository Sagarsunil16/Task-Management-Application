import bcrypt from "bcrypt";
import { IPasswordEngine } from "./IPasswordEngine";

export class PasswordEngine implements IPasswordEngine {
  private readonly SALT_ROUNDS = 10;

  async hash(plainText: string): Promise<string> {
    const salt = await bcrypt.genSalt(this.SALT_ROUNDS);
    return bcrypt.hash(plainText, salt);
  }

  async compare(plainText: string, hash: string): Promise<boolean> {
    return bcrypt.compare(plainText, hash);
  }
}
