// Copyright © 2021-2022 Paul Tavitian

import fetchLgas from "../fetchLgas";
import {VercelRequest, VercelResponse} from "@vercel/node";

export default (request: VercelRequest, response: VercelResponse) => {
    fetchLgas().then(lgas => {
        response.setHeader('Access-Control-Allow-Origin', '*')
        response.send(lgas);
    }).catch(error => {
        response.send(error);
    });
};

