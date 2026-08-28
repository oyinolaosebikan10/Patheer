export function errorHandler(error, request, response, next) {
  const statusCode = error.statusCode || error.status || 500;
  const message = error.message || "Internal server error";

  const payload = {
    ok: false,
    error: message
  };

  if (process.env.NODE_ENV !== "production") {
    payload.stack = error.stack;
    payload.details = {
      method: request.method,
      url: request.originalUrl,
      statusCode
    };
  }

  if (statusCode >= 500) {
    console.error(`Server error on ${request.method} ${request.originalUrl}:`, error);
  }

  response.status(statusCode).json(payload);
}
