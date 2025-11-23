function errorHandler(err, req, res, next) {
  const status = err.status || 500;
  const message = err.message || "Internal Server Error";
  const details = err.details || undefined;
  res.status(status).json({ success: false, message, details });
}

export default errorHandler;
