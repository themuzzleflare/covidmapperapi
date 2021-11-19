// Copyright © 2021 Paul Tavitian

module.exports = (sdose, casesLastWeek) => {
  if (casesLastWeek === 0) {
    return 0;
  }

  if (sdose === ">95%") {
    sdose = "96%";
  }

  sdose = parseFloat(sdose) * 0.01;

  if (casesLastWeek >= 1000) {
    return 3;
  }

  if (casesLastWeek >= 500 && casesLastWeek < 1000) {
    if (sdose < 95) {
      return 3;
    } else {
      return 2;
    }
  }

  if (casesLastWeek >= 100 && casesLastWeek < 500) {
    if (sdose <= 0.8) {
      return 3;
    }
    if (sdose > 0.8 && sdose < 0.95) {
      return 2;
    }
    if (sdose >= 0.95) {
      return 1;
    }
  }

  if (casesLastWeek < 100) {
    if (sdose <= 0.8) {
      return 2;
    } else {
      return 1;
    }
  }

  return 1;
};