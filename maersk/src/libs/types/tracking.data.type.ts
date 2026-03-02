export interface ParsedData {
  number?: string;
  type?: string;
  estimatedArrivalDate?: string;
  lastLocation?: string;
  lastStatus?: string;
  locations?: any;
  from?: string;
  to?: string;
}

export interface PreparedSchedule {
  location: string;
  status: string;
  date: string;
}
