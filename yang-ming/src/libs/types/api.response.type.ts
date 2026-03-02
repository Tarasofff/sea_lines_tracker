export interface ApiAuthResponse {
  access_token?: string;
  token_type?: string;
  expires_in?: number;
  scope?: string;
}

export interface ApiError {
  result: string;
  errorMessage: string;
  timestamp: string;
  path: string;
}

export interface ApiResponse {
  returnTrackNo?: string;
  trackType?: string;
  trackTypeCode?: string;
}
