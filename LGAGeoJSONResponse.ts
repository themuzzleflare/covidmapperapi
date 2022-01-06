// Copyright © 2022 Paul Tavitian

import {FeatureCollection, MultiPolygon, Polygon} from "geojson";
import LGAGeoJSONResponseProps from "./LGAGeoJSONResponseProps";

type LGAGeoJSONResponse = FeatureCollection<Polygon | MultiPolygon, LGAGeoJSONResponseProps>;

export default LGAGeoJSONResponse;
