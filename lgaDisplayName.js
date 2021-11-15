// Copyright © 2021 Paul Tavitian

function lgaDisplayName(rawLgaName) {
  return rawLgaName.replace(/\(.+?\)/g, "").trim();
}

module.exports = lgaDisplayName;