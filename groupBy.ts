// Copyright © 2021-2022 Paul Tavitian

import DatasetCase from "./DatasetCase";
import GroupedDatasetCases from "./GroupedDatasetCases";

export default (xs: DatasetCase[], key: keyof DatasetCase): GroupedDatasetCases => {
    return xs.reduce<GroupedDatasetCases>((rv, x) => {
        (rv[x[key]] = rv[x[key]] || []).push(x);
        return rv;
    }, {});
};
