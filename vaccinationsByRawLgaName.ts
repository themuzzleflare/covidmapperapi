// Copyright © 2021-2022 Paul Tavitian

import {readFile, utils, WorkBook} from "xlsx";
import SpreadsheetVaccinations from "./SpreadsheetVaccinations";
import SpreadsheetVaccinationCase from "./SpreadsheetVaccinationCase";
const { join } = require('path')

export default (): SpreadsheetVaccinations => {
    const file: WorkBook = readFile(join(__dirname, '_files', 'source.xlsx'));

    const vaccinationsByRawLgaName: SpreadsheetVaccinations = {};

    utils.sheet_to_json<SpreadsheetVaccinationCase>(file.Sheets[file.SheetNames[0]], {
        range: 'A9:F9999',
    }).forEach((row) => {
        const state = row['State of Residence'];
        if (state === 'New South Wales') {
            const lgaName = row['LGA 2020 Name of Residence'].replace("*", "");
            vaccinationsByRawLgaName[lgaName] = row['% Received dose 2'];
        }
    });

    return vaccinationsByRawLgaName;
};
