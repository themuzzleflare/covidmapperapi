// Copyright © 2021-2022 Paul Tavitian

module.exports = async () => {
    const lgaDisplayName = require('./lgaDisplayName');
    const determineRisk = require('./determineRisk');
    const fetchCases = require('./fetchCases');
    const axios = require('axios');

    const geoJson = await axios.get(
        'https://nswdac-covid-19-postcode-heatmap.azurewebsites.net/geojson/lga_2019_nsw_simplified.json');
    const cases = await fetchCases();
    const has = Object.prototype.hasOwnProperty;

    geoJson.data.features = geoJson.data.features.filter(
        feature => feature['geometry']);
    geoJson.data.features.forEach(feature => {
        const lgaCode = feature.properties['LGA_CODE19'];
        const lgaName = feature.properties['LGA_NAME19'];

        feature.properties['lgaCode'] = lgaCode;
        feature.properties['lgaName'] = lgaDisplayName(lgaName);
        feature.id = lgaCode;

        if (has.call(cases, lgaCode)) {
            const secondDose = cases[lgaCode]['percPopFullyVaccinated'];
            const weeklyCaseCount = cases[lgaCode]['weeklyCaseCount'];

            feature.properties['weeklyCaseCount'] = weeklyCaseCount;
            feature.properties['percPopFullyVaccinated'] = secondDose;
            feature.properties['risk'] = determineRisk(secondDose, weeklyCaseCount);
        } else {
            feature.properties['weeklyCaseCount'] = 0;
            feature.properties['percPopFullyVaccinated'] = 'N/A';
            feature.properties['risk'] = 0;
        }

        delete feature.properties['LGA_CODE19'];
        delete feature.properties['LGA_NAME19'];
        delete feature.properties['STE_CODE16'];
        delete feature.properties['STE_NAME16'];
        delete feature.properties['AREASQKM19'];
    });

    return geoJson.data;
};
