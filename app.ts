// Copyright © 2021-2022 Paul Tavitian

import express from "express";
import morgan from "morgan";

import casesRouter from './routes/cases';
import lgasRouter from './routes/lgas';

const app: express.Application = express();

app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({extended: false}));

app.use('/cases', casesRouter);
app.use('/lgas', lgasRouter);

export default app;
