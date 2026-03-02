import { ApiResponse } from './api.response.type';

export interface BookingBasicInfoResponse {
  vesselName?: string;
  vesselComn?: string;
  voyageCode?: string;
  vesselCode?: string;
  serviceTerm?: string;
  obDate?: string;
  receipt?: string;
  loading?: string;
  discharge?: string;
  delivery?: string;
}

export interface RoutingInfoResponse {
  seq?: number;
  picQlfr?: string;
  placeName?: string;
  dateTime?: string;
  dateQlfr?: string;
  berthInfo?: string;
}

export interface BookingAdditionalInfoResponse {
  infoSeq?: number;
  mainTitleWording?: string;
  rowList?: any[];
}

export interface BookingContainerInfoResponse {
  seq?: number;
  ctnrNo?: string;
  trackPositionOut?: string;
  status?: string;
  moveDate?: string;
  place?: string;
}

interface BillOfLadingList {
  blno: string;
  blnoListBasicInfo?: BookingBasicInfoResponse;
}

export interface BookingResponse extends ApiResponse {
  basicInfo?: BookingBasicInfoResponse;
  routingInfo?: RoutingInfoResponse[];
  additionalInfo?: BookingAdditionalInfoResponse[];
  ctnrUnit?: string;
  containerInfo?: BookingContainerInfoResponse[];
  blnoList: BillOfLadingList[];
}
