// Copyright © 2021-2022 Paul Tavitian

const fetchCases = require('../fetchCases');
const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    fetchCases().then(response => {
        res.send(response);
    }).catch(error => {
        res.send(error);
    });
});

module.exports = router;
