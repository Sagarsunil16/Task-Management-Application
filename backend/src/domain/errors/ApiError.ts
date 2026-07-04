export class ApiError extends Error {
  statusCode: number;
  errorCode: string;
  details?: any[];

  constructor(
    statusCode: number,
    message: string,
    errorCode: string = "INTERNAL_SERVER_ERROR",
    details?: any[]
  ) {
    super(message);
    this.statusCode = statusCode;
    this.errorCode = errorCode;
    this.details = details;
    Error.captureStackTrace(this, this.constructor);
  }
}
