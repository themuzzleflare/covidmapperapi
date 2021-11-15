// Copyright © 2021 Paul Tavitian

const express = require('express');
const axios = require('axios');
const router = express.Router();
const lgaDisplayName = require('../lgaDisplayName');
const dayjs = require('dayjs');
dayjs.extend(require('dayjs/plugin/utc'));
dayjs.extend(require('dayjs/plugin/timezone'));

router.get('/', function(req, res) {
  fetchData()
  .then(response => {
    res.send(response);
  })
  .catch(error => {
    res.send(error);
  })
})

async function fetchData() {
  const metadataId = "aefcde60-3b0c-4bc0-9af1-6fe652944ec2";
  const resourceId = "21304414-1ff1-4243-a5d2-f52778048b29";

  const metadataResponse = await axios.get('https://data.nsw.gov.au/data/api/3/action/package_show', {
    params: {
      id: metadataId
    }
  });

  const modificationDateString = metadataResponse.data.result['metadata_modified'];

  const modificationDate = dayjs(modificationDateString)
  .tz('Australia/Sydney')
  .startOf('day');

  const oneWeekAgo = modificationDate
  .subtract(7, 'days')
  .format('YYYY-MM-DD');

  const datasetResponse = await axios.get('https://data.nsw.gov.au/data/api/3/action/datastore_search_sql', {
    params: {
      sql: `SELECT notification_date, postcode, lga_code19, lga_name19
            from "${resourceId}"
            WHERE notification_date >= '${oneWeekAgo}' AND lga_code19 <> 'X999'`
    }
  });

  const cases = datasetResponse.data.result['records'].filter(({ postcode }) => postcodeIsValid(postcode));

  const vaccinationResponse = await axios.get('https://nswdac-covid-19-postcode-heatmap.azurewebsites.net/datafiles/lga_daily_vaccines.json');

  const groupedByLga = groupBy(cases, "lga_code19");

  Object.keys(groupedByLga).forEach(key => {
    if (vaccinationResponse.data.data.hasOwnProperty(key)) {
      const vaccinationDict = vaccinationResponse.data.data[key];
      const latestDateKey = Object.keys(vaccinationDict)[0];
      const lgaName = groupedByLga[key][0]['lga_name19'];
      const lgaNameFormatted = lgaDisplayName(lgaName);

      const dict = JSON.stringify({
        lgaName: lgaNameFormatted,
        lgaCode: key,
        weeklyCaseCount: groupedByLga[key].length,
        percPopFullyVaccinated: vaccinationDict[latestDateKey]['percPopFullyVaccinated_commonwealth']
      });

      groupedByLga[key] = JSON.parse(dict);
    } else {
      delete groupedByLga[key];
    }
  })

  return groupedByLga;
}

function postcodeIsValid(postcode) {
  return (
      (postcode >= 2000 && postcode <= 2599) ||
      (postcode >= 2619 && postcode <= 2899) ||
      (postcode >= 2921 && postcode <= 2999)
  );
}

function groupBy(xs, key) {
  return xs.reduce(function(rv, x) {
    (rv[x[key]] = rv[x[key]] || []).push(x);
    return rv;
  }, {});
}

module.exports = router;
