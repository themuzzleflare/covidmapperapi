// Copyright © 2021-2022 Paul Tavitian

const fetchLgas = require('../fetchLgas');
const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    fetchLgas().then(response => {
        res.send(response);
    }).catch(error => {
        res.send(error);
    });
});

module.exports = router;
