export interface PreparedBooking {
  bookingNumber: string;
  vessel?: string;
  voyage?: string;
  portOfLoading?: string;
  portOfDestination?: string;
  expectedDate?: string;
  trackingGroupReferenceCode?: string;
}

export interface ResponseBookingData {
  booking: TrackingInfo;
  containers: ContainerData[];
}

export interface ResponseContainerData {
  eta: any;
  container: ContainerObject[];
}

export interface BuildContainer {
  containerNumber?: string | null;
  label?: string | null;
  containerType?: string | null;
  locationDateTime?: string | null;
  location?: string | null;
  sealNumber?: string | null;
  transportation?: string | null;
  estimatedArrivalDate?: any | null;
}

export interface PreparedContainer {
  containerNumber: string;
  status?: string;
  type?: string;
  date?: string;
  location?: string;
  sealNumber?: string;
  transportation?: string;
  estimatedArrivalDate?: string;
}

export interface PreparedSchedule {
  actualShippingDate?: string;
  actualDischargeDate?: string;
  actualDepartureDate?: string;
  actualArrivalDate?: string;
  estimatedArrivalDate?: string;
  expectedDateOfDeparture?: string;
  portOfDischarge?: string;
  portOfLoading?: string;
  location?: string;
  service?: string;
  transType?: string;
  vessel: string;
  voyage?: string;
}

export interface PreparedDeepBookingData extends PreparedBooking {
  schedules: PreparedSchedule[];
  containers: PreparedContainer[];
}

interface CargoTrackingContainer {
  cntrNum?: string | null;
  emptyPickUpDt?: string | null;
  ladenReturnDt?: string | null;
  firstPOL?: string | null;
  ndLoadDt1?: string | null;
  ndDischDt1?: string | null;
  ndLoadDt2?: string | null;
  ndDischDt2?: string | null;
  ndLoadDt3?: string | null;
  ndDischDt3?: string | null;
  ladenPickUpDt?: string | null;
  emptyReturnDt?: string | null;
  devan?: string | null;
  lfd?: string | null;
  pickUpNumber?: string | null;
  depotLfd?: string | null;
  amsRelease?: string | null;
  dtLoc?: string | null;
  hsCode?: string[] | null;
}

interface ActualShipment {
  location?: string | null;
  rownum?: string | null;
  sequenceNumber?: string | null;
  vesselName?: string | null;
  voyageNo?: string | null;
  portOfLoading?: string | null;
  actualShippingDate?: string | null;
  expectedDateOfDeparture?: string | null;
  actualDepartureDate?: string | null;
  portOfDischarge?: string | null;
  estimatedDateOfArrival?: string | null;
  actualArrivalDate?: string | null;
  actualDischargeDate?: string | null;
  city?: string | null;
  service?: string | null;
  vesselCde?: string | null;
  transType?: string | null;
}

interface TrackingPath {
  trackingGroupReferenceCode?: string | null;
  billOfladingRefCode?: string | null;
  fromCity?: string | null;
  toCity?: string | null;
  cgoAvailTm?: string | null;
  cgoFinalTm?: string | null;
  fPol?: string | null;
  lPod?: string | null;
  vslNme?: string | null;
  voyNumber?: string | null;
  pol?: string | null;
  pod?: string | null;
  flag?: string | null;
  svvd?: string | null;
  currentlyState?: string | null;
  containerQuantity?: number | null;
  billNumber?: string | null;
}

export interface ActualShipmentPic extends ActualShipment {}

export interface TrackingInfo {
  transportationType3?: string | null;
  transportationType4?: string | null;
  full_return_location?: string | null;
  cargoTrackingContainer?: CargoTrackingContainer[] | null;
  trackingNA?: string | null;
  actualShipment?: ActualShipment[] | null;
  betdNotice?: string | null;
  eirs?: string | null;
  lfd?: string | null;
  empty_pick_up_location?: string | null;
  trackingPath?: TrackingPath | null;
  cargoCutOff?: string | null;
  vgmCutOff?: string | null;
  blRealStatus?: string | null;
  siCutOff?: string | null;
  usOrCanadaDisplay?: boolean;
  ERD?: string | null;
  itNumber?: string | null;
  actualShipmentPic?: ActualShipmentPic[] | null;
  checkHanJin?: boolean | null;
}

interface ContainerCircleStatus {
  uuid?: string | null;
  containerNumber?: string | null;
  containerNumberStatus?: string | null;
  location?: string | null;
  timeOfIssue?: string | null;
  transportation?: string;
  polEtd?: string | null;
  polAtd?: string | null;
  podEta?: string | null;
  podAta?: string | null;
  transportId?: string | null;
  pol?: string | null;
  pod?: string | null;
  isShpmtParty?: boolean | null;
}

interface ContainerObject {
  container?: ContainerData;
  containerCircleStatus?: ContainerCircleStatus[] | null;
  isShpmtParty?: boolean | null;
  containerHistorys?: any[];
  isSize1?: boolean | null;
}

export interface ContainerInfo {
  containers?: ContainerObject[];
  notFound?: string | null;
}

export interface ContainerData {
  containerUuid?: string;
  containerNumber?: string;
  containerType?: string;
  grossWeight?: string;
  piecesNumber?: number;
  label?: string;
  sealNumber?: string;
  location?: string;
  locationDateTime?: string | null;
  transportation?: string;
  flag?: string;
  showDryIot?: number;
  railRef?: string | null;
  inlandMvId?: string | null;
  containerLocation?: string;
  northAmericaRails?: boolean;
  isShow?: boolean;
  polEtd?: string | null;
  polAtd?: string | null;
  podEta?: string | null;
  podAta?: string | null;
  transportId?: string | null;
  pol?: string | null;
  pod?: string | null;
  hsCode?: string[];
  show?: boolean;
  isNorthAmericaRails?: boolean;
}
