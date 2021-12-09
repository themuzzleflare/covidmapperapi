// Copyright © 2021 Paul Tavitian

module.exports = (rawLgaName) => {
  return rawLgaName.replace(/\(.+?\)/g, '').trim();
};
