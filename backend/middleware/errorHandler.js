const errorHandler = (err, req, res, _) => {
  const statusCode = err.statusCode || err.status || 500;

  return res.status(statusCode).json({
    success: false,
    message: statusCode === 500 ? 'Internal server error' : err.message || 'Something went wrong',
    errors: statusCode === 500 ? [] : err.error || [],
    data: null,
  });
};

export { errorHandler };
