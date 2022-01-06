// Copyright © 2021-2022 Paul Tavitian

import express from "express";
import logger from 'morgan';

import casesRouter from './routes/cases';
import lgasRouter from './routes/lgas';
import LogRocket from 'logrocket';

const app: express.Application = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({extended: false}));

app.use('/cases', casesRouter);
app.use('/lgas', lgasRouter);

LogRocket.init('1yrroh/tavitian-cloud');

export default app;
