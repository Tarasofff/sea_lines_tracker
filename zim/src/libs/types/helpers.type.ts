export type DeepOmit<T, K extends keyof any> = T extends any[]
  ? Array<DeepOmit<T[number], K>>
  : T extends object
    ? { [P in Exclude<keyof T, K>]: DeepOmit<T[P], K> }
    : T;
