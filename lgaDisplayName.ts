// Copyright © 2021-2022 Paul Tavitian

export default (rawLgaName: string): string => {
    return rawLgaName.replace(/\(.+?\)/g, "").trim();
};
