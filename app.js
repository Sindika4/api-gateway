require('dotenv').config();
var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var indexRouter = require('./routes/index');
var mediaRouter = require('./routes/media');
var usersRouter = require('./routes/users');
var mentorRouter = require('./routes/mentors');

var app = express();

app.use(logger('dev'));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: false, limit: '50mb' }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/media', mediaRouter);
app.use('/mentors', mentorRouter);

app.use(function (req, res, next) { next(createError(404)); });
app.use(function (err, req, res, next) {
  res.status(err.status || 500).json({ status: 'error', message: err.message });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log('API Gateway Chindika running on port ' + PORT);
});

module.exports = app;
