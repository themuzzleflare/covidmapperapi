// Copyright © 2021-2022 Paul Tavitian

import fetchLgas from "../fetchLgas";
import express from 'express';

const router = express.Router();

router.get('/', (req, res) => {
    fetchLgas().then(response => {
        res.send(response);
    }).catch(error => {
        res.send(error);
    });
});

export default router;
