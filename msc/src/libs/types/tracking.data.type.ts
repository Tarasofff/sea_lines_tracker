interface EquipmentHandling {
  Bic?: string | null;
  Firm?: string;
  Name?: string;
  Smdg?: string;
}

export interface IntermediaryPortCall {
  LocationName?: string;
  Country?: string;
  Etd?: string;
  Eta?: string;
}

export interface EventDetail {
  Order?: number;
  Date?: string;
  Location?: string;
  UnLocationCode?: string | null;
  Description?: string;
  Detail?: (string | null)[];
  EquipmentHandling?: EquipmentHandling | null;
  IntermediaryPortCalls?: IntermediaryPortCall[] | null;
}

export interface ContainerInfo {
  ContainerNumber?: string;
  PodEtaDate?: string;
  ContainerType?: string;
  LatestMove?: string;
  Events?: EventDetail[] | null;
}

interface GeneralTrackingInfo {
  ShippedFrom?: string;
  ShippedTo?: string;
  PortOfLoad?: string;
  PortOfDischarge?: string;
  Transshipments?: string[] | null;
  PriceCalculationDate?: string;
  FinalPodEtaDate?: string;
}

export interface BillOfLadingInfo {
  BillOfLadingNumber?: string;
  NumberOfContainers?: number;
  GeneralTrackingInfo?: GeneralTrackingInfo;
  ContainersInfo?: ContainerInfo[] | null;
}

export interface TrackData {
  TrackingType?: string;
  TrackingTitle?: string;
  TrackingNumber?: string;
  CurrentDate?: string;
  PriceCalculationLabel?: string;
  TrackingResultsLabel?: string;
  BillOfLadings?: BillOfLadingInfo[] | null;
}

export interface TrackingDataResponse {
  IsSuccess?: boolean;
  Data?: TrackData;
}

export interface PreparedBillOfLading {
  billOfLadingNumber?: string;
  shippedFrom?: string;
  shippedTo?: string;
  portOfLoad?: string;
  portOfDischarge?: string;
  finalPortOfDeliveryEtaDate?: string;
}

export interface PreparedDeepBillOfLading extends PreparedBillOfLading {
  containers: PreparedDeepContainer[];
}

export interface PreparedContainer {
  containerNumber: string;
  portOfDeliveryEtaDate?: string;
  containerType?: string;
  latestMove?: string;
}

export interface PreparedEvent {
  date: string;
  location: string;
  description: string;
}

export interface PreparedDeepEvent extends PreparedEvent {
  intermediaryPortCalls: PreparedIntermediaryPortCalls[];
}

export interface PreparedDeepContainer extends PreparedContainer {
  events: PreparedDeepEvent[];
}

export interface PreparedIntermediaryPortCalls {
  locationName?: string;
  country?: string;
  estimatedDepartureTime?: string;
  estimatedArrivalTime?: string;
}
