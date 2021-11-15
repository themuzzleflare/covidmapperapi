// Copyright © 2021 Paul Tavitian

const express = require('express');
const lgaDisplayName = require('../lgaDisplayName');
const axios = require('axios');
const router = express.Router();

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
  const geoJson = await axios.get('https://nswdac-covid-19-postcode-heatmap.azurewebsites.net/geojson/lga_2019_nsw_simplified.json')
  geoJson.data.features = geoJson.data.features.filter(feature => feature['geometry'] !== null);
  geoJson.data.features.forEach(feature => {
    const lgaCode = feature.properties['LGA_CODE19'];
    const lgaName = feature.properties['LGA_NAME19'];

    feature.properties['lgaCode'] = lgaCode;
    feature.properties['lgaName'] = lgaDisplayName(lgaName);
    feature.id = lgaCode;

    delete feature.properties['LGA_CODE19'];
    delete feature.properties['LGA_NAME19'];
    delete feature.properties['STE_CODE16'];
    delete feature.properties['STE_NAME16'];
    delete feature.properties['AREASQKM19'];
  })

  return geoJson.data;
}

module.exports = router;
