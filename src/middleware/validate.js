const { ZodError } = require('zod');

const validate = (schema) => (req, _res, next) => {
  try {
    req.validated = schema.parse({
      body: req.body,
      params: req.params,
      query: req.query,
    });
    return next();
  } catch (err) {
    return next(err);
  }
};

const zodErrorHandler = (err, _req, res, next) => {
  if (err instanceof ZodError) {
    return res.status(400).json({
      error: 'ValidationError',
      details: err.issues,
    });
  }
  return next(err);
};

module.exports = { validate, zodErrorHandler };
