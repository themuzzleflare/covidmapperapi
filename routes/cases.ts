// Copyright © 2021-2022 Paul Tavitian

import fetchCases from "../fetchCases";
import express from 'express';

const router = express.Router();

router.get('/', (req, res) => {
    fetchCases().then(response => {
        res.send(response);
    }).catch(error => {
        res.send(error);
    });
});

export default router;
