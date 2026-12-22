export const notFound = (req, res, next) => {
  const error = new AppError(`Route not found - ${req.originalUrl}`, 404);
  next(error);
};

export const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let errMessage = err.message || "Server Side Error.. !!";

  res.status(statusCode).json({ success: false, message: errMessage });
};
