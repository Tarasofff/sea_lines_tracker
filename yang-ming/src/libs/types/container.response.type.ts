import { ApiResponse } from './api.response.type';

export interface ContainerStatusInfo {
  seq?: number;
  status?: string;
  moveDate?: string;
  place?: string;
  nowStatus?: string;
  vesselVoyage?: string;
  tsMode?: string;
}

export interface ContainerDCSAStatusInfo {
  seq?: number;
  status?: string;
  statusQlfr?: string;
  moveDate?: string;
  place?: string;
  nowStatus?: string;
  vesselVoyage?: string;
  tsMode?: string;
}

interface BillOfLadingList {
  blno: string;
}

export interface ContainerResponse extends ApiResponse {
  ctSizeType?: string;
  ctStatusInfo?: ContainerStatusInfo;
  DCSAStatusInfo: ContainerDCSAStatusInfo[];
  blnoList: BillOfLadingList[];
}
