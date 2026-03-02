interface HashField {
  [key: string]: any;
}

export interface CargoTrackingListItem {
  maxRows?: number;
  models?: any[];
  weight?: string;
  copNo?: string;
  blNo?: string;
  eventDt?: string;
  cntrTpszCd?: string;
  copStsCd?: string;
  sealNo?: string;
  placeCd?: string;
  placeNm?: string;
  yardNm?: string;
  statusNm?: string;
  bkgNo?: string;
  poNo?: string;
  yardCd?: string;
  statusCd?: string;
  cntrNo?: string;
  cntrTpszNm?: string;
  cntrFlg?: string;
  enblFlag?: string;
  dspbkgNo?: string;
  socFlg?: string;
  mvmtStsCd?: string;
  vgmRcv?: string;
  hashColumns?: HashField[];
  hashFields?: HashField[];
}

export interface CargoTrackingApiResponse {
  TRANS_RESULT_KEY?: string;
  Exception?: string;
  count?: string;
  list?: CargoTrackingListItem[];
}
