export class APIError extends Error {
  public readonly message: string;
  public readonly httpCode: number;

  constructor(httpCode: number, message: string, options?: ErrorOptions) {
    super(message, options);
    this.httpCode = httpCode;
    this.message = message;
    this.name = "APIError";
    Object.setPrototypeOf(this, APIError.prototype);
    Error.captureStackTrace(this);
  }
}

export class CustomValidationError extends Error {
  public readonly message: string;
  public readonly source: string;
  constructor(message: string, source: string, options?: ErrorOptions) {
    super(message, options);
    this.source = source;
    this.message = message;
    this.name = "CUSTOM_VALIDATOR";
    Object.setPrototypeOf(this, CustomValidationError.prototype);
    Error.captureStackTrace(this);
  }
}
