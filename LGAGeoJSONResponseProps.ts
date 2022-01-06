// Copyright © 2022 Paul Tavitian

import LGARisk from "./LGARisk";

export default interface LGAGeoJSONResponseProps {
    lgaCode: string;
    lgaName: string;
    weeklyCaseCount: number;
    percPopFullyVaccinated: string;
    risk: LGARisk;
}
