export default class UnauthorizedError extends Error {
  constructor(message = "Unauthorized access. Please log in again.") {
    super(message);
    this.name = "UnauthorizedError";
  }
}
