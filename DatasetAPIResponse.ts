// Copyright © 2022 Paul Tavitian

import DatasetAPIResult from "./DatasetAPIResult";

export default interface DatasetAPIResponse {
    help: string;
    success: boolean;
    result: DatasetAPIResult;
}
