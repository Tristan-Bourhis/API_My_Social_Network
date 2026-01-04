const errorHandler = (err, _req, res, _next) => {
  if (err.name === 'CastError') {
    return res.status(400).json({ error: 'InvalidId' });
  }
  if (err.code === 11000) {
    return res.status(409).json({
      error: 'DuplicateKey',
      details: err.keyValue,
    });
  }
  const status = err.status || 500;
  const message = err.message || 'InternalServerError';
  return res.status(status).json({ error: message });
};

module.exports = { errorHandler };
