// Copyright © 2022 Paul Tavitian

import {FeatureCollection, MultiPolygon, Polygon} from "geojson";
import LGAGeoJSONProps from "./LGAGeoJSONProps";

type LGAGeoJSON = FeatureCollection<Polygon | MultiPolygon, LGAGeoJSONProps>;

export default LGAGeoJSON;
