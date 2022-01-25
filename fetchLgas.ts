// Copyright © 2021-2022 Paul Tavitian

import axios from "axios";
import fetchCases from "./fetchCases";
import determineRisk from "./determineRisk";
import CasesResponse from "./CasesResponse";
import LGAGeoJSON from "./LGAGeoJSON";
import LGAGeoJSONResponse from "./LGAGeoJSONResponse";
import lgaDisplayName from "./lgaDisplayName";

export default async () => {
    const geoJson = await axios.get<LGAGeoJSON>(
        'https://nswdac-covid-19-postcode-heatmap.azurewebsites.net/geojson/lga_2019_nsw_simplified.json');
    const cases: CasesResponse = await fetchCases();

    geoJson.data.features = geoJson.data.features.filter(
        feature => feature.geometry);

    const newGeoJsonData: LGAGeoJSONResponse = {
        type: geoJson.data.type,
        features: geoJson.data.features.map(feature => {
            const lgaCode = feature.properties.LGA_CODE19;
            const lgaName = feature.properties.LGA_NAME19;
            const lgaNameFormatted = lgaDisplayName(lgaName);
            const vaccinationPct = cases[lgaCode].percPopFullyVaccinated;
            const weeklyCaseCount = cases[lgaCode].weeklyCaseCount;
            const risk = determineRisk(vaccinationPct, weeklyCaseCount);

            return {
                type: feature.type,
                geometry: feature.geometry,
                id: lgaCode,
                properties: {
                    lgaCode: lgaCode,
                    lgaName: lgaNameFormatted,
                    weeklyCaseCount: weeklyCaseCount,
                    percPopFullyVaccinated: vaccinationPct,
                    risk: risk
                }
            };
        })
    }

    return newGeoJsonData;
};
