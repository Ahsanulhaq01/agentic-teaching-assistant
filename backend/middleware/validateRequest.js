import { ApiError } from '../utils/apiError.js';

const validateRequest =
  (schema, source = 'body') =>
  (req, res, next) => {
    const result = schema.safeParse(req[source]);

    if (!result.success) {
      const errors = result.error.issues.map((issue) => ({
        field: issue.path.join('.'),
        message: issue.message,
      }));

      return next(new ApiError(400, 'Validation failed', errors));
    }

    if (source !== 'query') {
      req[source] = result.data;
    }

    next();
  };

export { validateRequest };
