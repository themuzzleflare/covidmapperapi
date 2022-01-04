// Copyright © 2021-2022 Paul Tavitian

module.exports = async () => {
    const postcodeIsValid = require('./postcodeIsValid');
    const groupBy = require('./groupBy');
    const lgaDisplayName = require('./lgaDisplayName');
    const vaccinationsByRawLgaName = require('./vaccinationsByRawLgaName');
    const spreadsheetAsOf = require('./spreadsheetAsOf.json');
    const csvparse = require('csv-parse/sync');
    const axios = require('axios');
    const dayjs = require('dayjs');
    dayjs.extend(require('dayjs/plugin/utc'));
    dayjs.extend(require('dayjs/plugin/timezone'));

    const metadataId = 'aefcde60-3b0c-4bc0-9af1-6fe652944ec2';
    const resourceId = '21304414-1ff1-4243-a5d2-f52778048b29';

    const metadataResponse = await axios.get(
        'https://data.nsw.gov.au/data/api/3/action/package_show', {
            params: {
                id: metadataId,
            },
        });

    const modificationDateString = metadataResponse.data['result']['metadata_modified'];

    const modificationDate = dayjs(modificationDateString).tz('Australia/Sydney').startOf('day');

    const oneWeekAgo = modificationDate.subtract(7, 'days').format('YYYY-MM-DD');

    const datasetResponse = await axios.get(
        `https://data.nsw.gov.au/data/dataset/${metadataId}/resource/${resourceId}/download/confirmed_cases_table1_location.csv`);

    const datasetParsed = csvparse.parse(datasetResponse.data, {
        columns: true,
    });

    const cases = datasetParsed.filter(
        ({
             lga_code19,
             notification_date,
             postcode
         }) => notification_date >= oneWeekAgo && lga_code19 && lga_code19 !== 'X999' && lga_code19 !== 'HotelQ' && postcodeIsValid(postcode));

    const groupedByLgaCode = groupBy(cases, 'lga_code19');

    const vaccinationResponse = await axios.get(
        'https://nswdac-covid-19-postcode-heatmap.azurewebsites.net/datafiles/lga_daily_vaccines.json');
    const vaccinationData = vaccinationResponse.data['data'];

    const spreadsheetVaccinationData = vaccinationsByRawLgaName();

    Object.keys(vaccinationData).forEach(key => {
        const lgaDict = vaccinationData[key];
        const dateKeys = Object.keys(lgaDict).sort().reverse();
        const latestDateKey = dateKeys[0];
        const dateDict = lgaDict[latestDateKey];
        const lgaName = dateDict['lga_name'];
        const vaccinationPct = spreadsheetAsOf > latestDateKey ?
            spreadsheetVaccinationData[lgaName] :
            dateDict['percPopFullyVaccinated_commonwealth'];

        groupedByLgaCode[key] = {
            lgaName: lgaDisplayName(lgaName),
            lgaCode: key,
            weeklyCaseCount: groupedByLgaCode[key]?.length ?? 0,
            percPopFullyVaccinated: vaccinationPct ? vaccinationPct : 'N/A',
        };
    });

    return groupedByLgaCode;
};
