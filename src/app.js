const express = require('express');
const morgan = require('morgan');
const routes = require('./routes');
const { zodErrorHandler } = require('./middleware/validate');
const { errorHandler } = require('./middleware/error');

const app = express();

app.use(express.json());
app.use(morgan('dev'));

app.use('/api', routes);

app.use(zodErrorHandler);
app.use(errorHandler);

module.exports = app;
