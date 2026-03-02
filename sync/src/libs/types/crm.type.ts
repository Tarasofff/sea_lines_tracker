export interface CrmAuth {
  status: boolean;
  message: string;
  token: string;
}

export interface CrmControlAuth {
  user: {
    id: number;
    first_name: string;
    last_name: string;
    email: string;
    email_verified_at: string | null;
    service_user_crypt_password: string;
    created_at: string | null;
    updated_at: string | null;
    deleted_at: string | null;
  };
  token: string;
}

export interface CrmNodes {
  data: CrmNode[];
}

export interface NodeSite {
  id: number;
  uuid: string;
  forge_site_id: number;
  deploy_status: string;
  node_id: number;
  git_repository_id: number;
  site_domain: string;
  site_domain_alias: any;
}

export interface NodeUser {
  uuid: string;
  first_name: string;
  last_name: string;
  email: string;
  service_user_crypt_password: string;
}

export interface CrmSynchronizerNodeData {
  uuid: string;
  node_type: NodeType;
  service_name: string;
  status: string;
  site: NodeSite;
  users: NodeUser[];
}

export interface NodeType {
  type_name: string;
  type_abbreviation: string;
}

export interface CrmNode {
  uuid: string;
  node_type: NodeType;
  service_name: string;
  status: string;
  synchronizer_node: CrmSynchronizerNodeData[];
}

export interface SeaLine {
  id: number;
  company_code?: string;
  country?: string;
  company_name?: string;
  company_website?: string;
  vessel_tracking_schedules?: string;
  container_tracking?: string;
  created_at?: string;
  updated_at?: string;
}

export interface CrmDeal {
  id: number;
  booking_number?: string;
  container_number?: string;
  created_at?: string | null;
  updated_at?: string | null;
  planned_departure_date?: string;
  departure_date?: string | null;
  planned_arrival_date?: string;
  arrival_date?: string | null;
  disbanding_date?: string | null;
  uuid?: string | null;
  date_of_release?: string | null;
  is_disbanded?: number;
  status?: string | null;
  uploading_date?: string | null;
  is_archived?: number | null;
  sea_lines_id?: number;
  sea_line?: SeaLine;
  expeditor_id?: number | null;
  warehouse_id?: number;
  destination_port_id?: number | null;
  stage_id?: number | null;
}

export interface CrmSuccessUpdateTrackingData {
  id: number;
  uuid: string;
  expeditor_id: number;
  sea_lines_id: number;
  booking_number: string;
  container_number: string;
  planned_departure_date: Date | string;
  departure_date: Date | string;
  planned_arrival_date: Date | string;
  arrival_date: Date | string;
  disbanding_date: Date | string;
  date_of_release: Date | string;
  created_at: Date | string;
  updated_at: Date | string;
  deleted_at: Date | string;
}

export interface NodeSeaLinesLib {
  data: {
    id: number;
    company_code: string;
    country: string;
    company_name: string;
    company_website: string;
    vessel_tracking_schedules: string;
    container_tracking: string;
    created_at: string;
    updated_at: string;
  }[];
}
