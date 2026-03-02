export enum RoutingTypes {
  POL = 'POL',
  POD = 'POD',
}

export type RoutingTypeValues = (typeof RoutingTypes)[keyof typeof RoutingTypes];

export interface ApiLatestEvent {
  location?: string;
  time?: string;
  event?: string;
}

export interface ApiRouting {
  lastPODTime?: string;
  lastPODTimeIndicator?: string;
  firstPOL?: string;
  origin?: string;
  destination?: string;
  emptyReturnLocation?: string;
  firstPOLTimeIndicator?: string;
  firstPOLTime?: string;
  haulage?: string;
  lastPOD?: string;
}

export interface ApiContainer {
  routing?: ApiRouting;
  cargoReleaseStatus?: string;
  containerNumber?: string;
  latestEvent?: ApiLatestEvent;
  inboundCustomsClearanceStatus?: string;
  advancedManifest?: string;
  freightChargeReleaseStatus?: string;
}

export interface ApiTrackingData {
  containers?: ApiContainer[];
  cargoReleaseStatus?: string;
  inboundCustomsClearanceStatus?: string;
  billOfLadingNumber?: string;
  advancedManifest?: string;
  freightChargeReleaseStatus?: string;
  bookingNumber?: string;
  originalBillOfLadingReceivedStatus?: string;
}

export interface ApiResult {
  searchResultRecord?: ApiTrackingData;
  responseCode?: string;
}

export interface ApiResponse {
  result?: ApiResult;
}
