// Copyright © 2021-2022 Paul Tavitian

module.exports = (rawLgaName) => {
    return rawLgaName.replace(/\(.+?\)/g, '').trim();
};
