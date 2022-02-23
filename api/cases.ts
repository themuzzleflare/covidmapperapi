// Copyright © 2021-2022 Paul Tavitian

import fetchCases from "../fetchCases";
import type {VercelRequest, VercelResponse} from "@vercel/node";

export default (request: VercelRequest, response: VercelResponse) => {
    fetchCases().then(cases => {
        response.send(cases);
    }).catch(error => {
        response.send(error);
    });
};
