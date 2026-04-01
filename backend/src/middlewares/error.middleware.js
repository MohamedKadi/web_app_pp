// Global error handler — catches anything passed to next(err)
// Must have 4 parameters so Express recognises it as an error handler
export const errorHandler = (err, req, res, next) => {
  const status  = err.status  || 500;
  const message = err.message || "Internal Server Error";

  console.error(`[${req.method}] ${req.path} → ${status}: ${message}`);

  res.status(status).json({
    success: false,
    message,
    // Only expose the stack trace in development
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
};

// Helper to create an error with a custom HTTP status
// Usage: throw createError(404, "User not found")
export const createError = (status, message) => {
  const err = new Error(message);
  err.status = status;
  return err;
};
