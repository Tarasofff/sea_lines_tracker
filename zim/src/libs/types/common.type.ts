export interface CommonResponse<T> {
  success: boolean;
  data: T;
}

export interface DefaultLimits {
  min: number;
  max: number;
}
