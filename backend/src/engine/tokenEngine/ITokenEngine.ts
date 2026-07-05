export interface ITokenEngine {
  signAccess(payload: object): string;
  signRefresh(payload: object): string;
  verifyAccess(token: string): object;
  verifyRefresh(token: string): object;
}
