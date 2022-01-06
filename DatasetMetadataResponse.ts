// Copyright © 2022 Paul Tavitian

import DatasetMetadataResult from "./DatasetMetadataResult";

export default interface DatasetMetadataResponse {
    help: string;
    success: boolean;
    result: DatasetMetadataResult;
}
