export interface BaseApiResponse<T> {
  msg?: string;
  success?: boolean;
  rows?: T;
}

export interface BookingResponse {
  BKG_NO?: string;
  VOY?: string;
  RCT_CUT_OFF?: string;
  POD?: string;
  VSLVOY?: string;
  DOC_NO?: string;
  STW_CODE?: string;
  POL?: string;
  VSL?: string;
  POL_BL_ISSUE?: string;
  DLY_ETA?: string;
  DLY?: string;
  POD_ETA?: string;
  EX_RATE?: string;
  DLY_MF_DEADLINE?: string;
  IS_FOUND?: string;
  POL_ONBOARD?: string;
  BKG_STS?: string;
  POL_CUT_OFF?: string;
  POL_ETA?: string;
  RCT_NAME?: string;
  POL_ETD?: string;
}

export interface BookingContainersResponse {
  CNTR_GW?: string;
  CNTR_SIZE?: string;
  CNTR_EL_DATE?: string;
  CNTR_MS_DATE?: string;
  CNTR_MS_DEPOT?: string;
  CNTR_METHOD?: string;
  CNTR_SVC?: string;
  CNTR_EL_DEPOT?: string;
  CNTR_NO?: string;
  IS_US?: string;
  CNTR_QTY?: string;
  CNTR_SIZE_FULL_NAME?: string;
  CNTR_VGM?: string;
  SEQ?: string;
  CNTR_MSMT?: string;
}

export interface ContainerResponse {
  LOC?: string;
  NEWEST_DATE?: string;
  SIZE?: string;
  VSLVOY?: string;
  SVC_TYPE?: string;
  DATE?: string;
  STS?: string;
  IS_ACTUAL?: string;
  CNTR_NO?: string;
  QTY?: string;
  METHOD?: string;
  IS_FOUND?: string;
  SEAL?: string;
  SIZE_FULL_NAME?: string;
  VGM?: string;
}

export interface BookingOrContainerResponse<T> {
  data: BaseApiResponse<T>;
  cookie: string;
}
