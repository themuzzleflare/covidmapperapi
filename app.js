// Copyright © 2021-2022 Paul Tavitian

const express = require('express');
const logger = require('morgan');

const casesRouter = require('./routes/cases');
const lgasRouter = require('./routes/lgas');

const app = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({extended: false}));

app.use('/cases', casesRouter);
app.use('/lgas', lgasRouter);

module.exports = app;
