interface HashField {
  [key: string]: any;
}

export interface CargoTrackingDetailsListItem {
  maxRows?: number;
  models?: any[];
  vslCd?: string;
  no?: string;
  copNo?: string;
  eventDt?: string;
  vslEngNm?: string;
  placeNm?: string;
  skdVoyNo?: string;
  yardNm?: string;
  copDtlSeq?: string;
  skdDirCd?: string;
  actTpCd?: string;
  statusNm?: string;
  statusCd?: string;
  nodCd?: string;
  vvd?: string;
  lloydNo?: string;
  hashColumns?: HashField[];
  hashFields?: HashField[];
}

export interface CargoTrackingDetailsApiResponse {
  TRANS_RESULT_KEY?: string;
  Exception?: string;
  count?: string;
  list?: CargoTrackingDetailsListItem[];
}
