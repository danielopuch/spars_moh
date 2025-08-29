export const errorHandler = (err, req, res, next) => {
  console.error('Error:', err)

  // Default error
  let error = {
    message: err.message || 'Internal Server Error',
    status: err.status || 500
  }

  // Handle specific error types
  if (err.code === '23505') { // PostgreSQL unique violation
    error.message = 'Resource already exists'
    error.status = 409
  }

  if (err.code === '23503') { // PostgreSQL foreign key violation
    error.message = 'Referenced resource does not exist'
    error.status = 400
  }

  if (err.code === '23502') { // PostgreSQL not null violation
    error.message = 'Required field missing'
    error.status = 400
  }

  // Don't leak error details in production
  if (process.env.NODE_ENV === 'production' && error.status === 500) {
    error.message = 'Internal Server Error'
  }

  res.status(error.status).json({
    error: error.message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  })
}
