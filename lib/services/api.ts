export class ApiError extends Error {
  public status: number;
  public code: string;
  public details?: unknown;

  constructor(
    status: number,
    message: string,
    code = "INTERNAL_ERROR",
    details?: unknown
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.details = details;

    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class ValidationError extends ApiError {
  constructor(message: string, details?: unknown) {
    super(400, message, "VALIDATION_ERROR", details);
    this.name = "ValidationError";
  }
}

export class AuthorizationError extends ApiError {
  constructor(message = "You do not have permission to perform this action.") {
    super(403, message, "FORBIDDEN");
    this.name = "AuthorizationError";
  }
}

export class GatewayError extends ApiError {
  constructor(message = "External service is unreachable.") {
    super(502, message, "GATEWAY_ERROR");
    this.name = "GatewayError";
  }
}

export async function handleApiResponse(response: Response) {
  if (response.ok) {
    return response.json();
  }

  const errorBody = await response.json().catch(() => ({}));
  const message = errorBody.message || "An unexpected error occurred";

  switch (response.status) {
    case 400:
      throw new ValidationError(message, errorBody.details);
    case 401:
    case 403:
      throw new AuthorizationError(message);
    case 502:
    case 503:
    case 504:
      throw new GatewayError(message);
    default:
      throw new ApiError(response.status, message, errorBody.code);
  }
}
