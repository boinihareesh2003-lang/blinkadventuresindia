// Error handler middleware
export const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

// Custom error response
export const sendResponse = (res, statusCode, message, data = null) => {
  res.status(statusCode).json({
    success: statusCode < 400,
    message,
    ...(data && { data }),
  });
};

// Validation error response
export const sendValidationError = (res, errors) => {
  res.status(400).json({
    success: false,
    message: 'Validation error',
    errors,
  });
};

// Generate slug from title
export const generateSlug = (text) => {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/^-+|-+$/g, '');
};
