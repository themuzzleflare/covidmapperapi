// Copyright © 2021-2022 Paul Tavitian

import spreadsheetAsOf from "./spreadsheetAsOf.json";
import postcodeIsValid from "./postcodeIsValid";
import groupBy from "./groupBy";
import lgaDisplayName from "./lgaDisplayName";
import vaccinationsByRawLgaName from "./vaccinationsByRawLgaName";
import {parse} from "csv-parse/sync";
import axios from "axios";
import dayjs, {Dayjs} from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
import LGAVaccinationResponse from "./LGAVaccinationResponse";
import DatasetCase from "./DatasetCase";
import LGAVaccinationCase from "./LGAVaccinationCase";
import GroupedDatasetCases from "./GroupedDatasetCases";
import SpreadsheetVaccinations from "./SpreadsheetVaccinations";
import CasesResponse from "./CasesResponse";
import LGADateVaccinationCase from "./LGADateVaccinationCase";
import DatasetMetadataResponse from "./DatasetMetadataResponse";
import DatasetAPIResponse from "./DatasetAPIResponse";

dayjs.extend(utc);
dayjs.extend(timezone);

export default async () => {
    const metadataId: string = 'aefcde60-3b0c-4bc0-9af1-6fe652944ec2';
    const resourceId: string = '5d63b527-e2b8-4c42-ad6f-677f14433520';

    const metadataResponse = await axios.get<DatasetMetadataResponse>(
        'https://data.nsw.gov.au/data/api/3/action/package_show', {
            params: {
                id: metadataId,
            },
        });

    const modificationDateString: string = metadataResponse.data.result.metadata_modified + 'Z';

    const modificationDate: Dayjs = dayjs(modificationDateString).tz('Australia/Sydney').startOf('day');

    const oneWeekAgo: string = modificationDate.subtract(1, 'w').format('YYYY-MM-DD');

    const datasetApiResponse = await axios.get<DatasetAPIResponse>('https://data.nsw.gov.au/data/api/3/action/datastore_search_sql', {
        params: {
            sql: `SELECT notification_date, postcode, lga_code19, lga_name19
                  from "${resourceId}"
                  WHERE notification_date >= '${oneWeekAgo}'
                    AND lga_code19 <> 'X999'
                    AND lga_code19 <> 'HotelQ'`,
        },
    });

    let cases: DatasetCase[];

    if (datasetApiResponse.data.result.records_truncated) {
        const datasetResponse = await axios.get<string>(
            `https://data.nsw.gov.au/data/dataset/${metadataId}/resource/${resourceId}/download/confirmed_cases_table1_location_agg.csv`);

        const datasetParsed: DatasetCase[] = parse(datasetResponse.data, {
            columns: true,
        });

        cases = datasetParsed.filter(
            ({
                 lga_code19,
                 notification_date,
                 postcode
             }) => notification_date >= oneWeekAgo && lga_code19 && lga_code19 !== 'X999' && lga_code19 !== 'HotelQ' && postcodeIsValid(postcode));
    } else {
        cases = datasetApiResponse.data.result.records.filter(({postcode}) => postcodeIsValid(postcode));
    }

    const groupedByLgaCode: GroupedDatasetCases = groupBy(cases, 'lga_code19');

    const vaccinationResponse = await axios.get<LGAVaccinationResponse>(
        'https://nswdac-covid-19-postcode-heatmap.azurewebsites.net/datafiles/lga_daily_vaccines.json');
    const vaccinationData: LGAVaccinationResponse = vaccinationResponse.data;

    const spreadsheetVaccinationData: SpreadsheetVaccinations = vaccinationsByRawLgaName();

    const casesDict: CasesResponse = {};

    Object.keys(vaccinationData.data).forEach(key => {
        const lgaDict: LGADateVaccinationCase = vaccinationData.data[key];
        const dateKeys: string[] = Object.keys(lgaDict).sort().reverse();
        const latestDateKey: string = dateKeys[0];
        const dateDict: LGAVaccinationCase = lgaDict[latestDateKey];
        const lgaName: string = dateDict.lga_name;
        const lgaNameFormatted: string = lgaDisplayName(lgaName);
        const vaccinationPct: string = spreadsheetAsOf > latestDateKey ?
            spreadsheetVaccinationData[lgaName] :
            dateDict.percPopFullyVaccinated_commonwealth;

        casesDict[key] = {
            lgaName: lgaNameFormatted,
            lgaCode: key,
            weeklyCaseCount: groupedByLgaCode[key]?.length ?? 0,
            percPopFullyVaccinated: vaccinationPct ? vaccinationPct : 'N/A',
        };
    });

    return casesDict;
};
