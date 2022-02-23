// Copyright © 2021-2022 Paul Tavitian

import {read, utils, WorkBook} from "xlsx";
import SpreadsheetVaccinations from "./SpreadsheetVaccinations";
import SpreadsheetVaccinationCase from "./SpreadsheetVaccinationCase";
const { readFileSync } = require('fs')
const { join } = require('path')

export default (): SpreadsheetVaccinations => {
    const fileData = readFileSync(join(__dirname, '_files', 'source.xlsx'), 'utf8')
    const file: WorkBook = read(fileData);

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
