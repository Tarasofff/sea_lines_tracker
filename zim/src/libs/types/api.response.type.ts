export interface ApiResponseDateTimeOffset {
  dateTime?: string;
  offsetMinutes?: number;
}

export interface ApiResponseActivity {
  activityDateTz?: ApiResponseDateTimeOffset;
  activityDesc?: string;
  countryFromName?: string;
  leg?: string | null;
  vessel?: string | null;
  vesselName?: string | null;
  voyage?: string | null;
  placeFromDesc?: string;
}

export interface ApiResponseContainer {
  unitPrefix?: string;
  unitNo?: string;
  cargoType?: string;
  unitActivityList?: ApiResponseActivity[];
}

export interface ApiResponseConsignmentDetails {
  consDel?: string | null;
  consDelCountryCode?: string | null;
  consDelCountryName?: string | null;
  consDelDesc?: string | null;
  consPor?: string | null;
  consPorCountryCode?: string | null;
  consPorCountryName?: string | null;
  consPorDesc?: string | null;
  consPod?: string;
  consPodCountryName?: string;
  consPodDesc?: string;
  consPol?: string;
  consPolCountryName?: string;
  consPolDesc?: string;
  type?: string;
  consContainerList?: ApiResponseContainer[];
}

export interface ApiResponseBlRouteLeg {
  actualArrivalDateTZ?: ApiResponseDateTimeOffset;
  arrivalDateTz?: ApiResponseDateTimeOffset;
  countryNameFrom?: string;
  countryNameTo?: string;
  depotNameFrom?: string | null;
  depotNameTo?: string | null;
  portCodeFrom?: string;
  portCodeTo?: string;
  portFromType?: string;
  portNameFrom?: string;
  portNameTo?: string;
  portToType?: string;
  sailingDateTz?: ApiResponseDateTimeOffset;
  vessel?: string | null;
  vesselName?: string | null;
  voyage?: string | null;
}

export interface ApiResponseEta {
  etaValue?: ApiResponseDateTimeOffset;
  etaDescription?: string | null;
}

export interface ApiResponseTrackingData {
  blRouteLegs?: ApiResponseBlRouteLeg[];
  consignmentDetails?: ApiResponseConsignmentDetails;
  finalETA?: ApiResponseEta;
  agreedETA?: ApiResponseEta;
}
