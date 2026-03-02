export interface ApiResponseEvent {
  eventType?: string;
  eventID?: string;
  eventCreatedDateTime?: string;
  eventClassifierCode?: string;
  carrierSpecificData?: CarrierSpecificData;
  documentReferences?: DocumentReference[];
  equipmentReference?: string;
  transportCall?: TransportCall;
  equipmentEventTypeCode?: string;
  ISOEquipmentCode?: string;
  emptyIndicatorCode?: string;
  references?: Reference[];
  eventDateTime?: string;
  transportEventTypeCode?: string;
}

export interface CarrierSpecificData {
  internalEventCode?: string;
  internalEventLabel?: string;
  internalLocationCode?: string;
  internalFacilityCode?: string;
  bookingExportVoyageReference?: string;
  transportationPhase?: string;
  numberOfUnits?: number;
  shipmentLocationType?: string;
  transportCallSequenceTotal?: number;
}

export interface DocumentReference {
  documentReferenceType?: string;
  documentReferenceValue?: string;
}

export interface TransportCall {
  transportCallID?: string;
  UNLocationCode?: string;
  modeOfTransport?: string;
  location?: Location;
  facilityCode?: string;
  facilityCodeListProvider?: string;
  transportCallSequenceNumber?: number;
  exportVoyageNumber?: string;
  importVoyageNumber?: string;
  vessel?: Vessel;
}

export interface Location {
  locationName?: string;
  latitude?: string;
  longitude?: string;
  UNLocationCode?: string;
  address?: Address;
}

export interface Address {
  name?: string;
  street?: string;
  postCode?: string;
  city?: string;
  country?: string;
}

export interface Vessel {
  vesselIMONumber?: string;
  vesselName?: string;
  vesselFlag?: string;
  vesselCallSignNumber?: string;
  vesselOperatorCarrierCode?: string;
  vesselOperatorCarrierCodeListProvider?: string;
}

export interface Reference {
  referenceType?: string;
  referenceValue?: string;
}

export interface ApiResponseError {
  httpMethod?: string;
  requestUri?: string;
  errors?: {
    reason?: string;
    message?: string;
  }[];
  statusCode?: number;
  statusCodeText?: string;
  errorDateTime?: string;
  description?: any;
  reason?: any;
}
