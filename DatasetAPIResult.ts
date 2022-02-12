// Copyright © 2022 Paul Tavitian

import DatasetCase from "./DatasetCase";

export default interface DatasetAPIResult {
    sql: string;
    records_truncated: boolean;
    records: DatasetCase[];
}
