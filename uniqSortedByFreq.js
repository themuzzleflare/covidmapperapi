// Copyright © 2021 Paul Tavitian

module.exports = (array) => {
  const freqs = array.reduce((freqs, value) => {
    if (value) freqs[value] = (freqs[value] || 0) + 1;
    return freqs;
  }, {});
  return Object.keys(freqs).sort((a, b) => freqs[b] - freqs[a]);
};
