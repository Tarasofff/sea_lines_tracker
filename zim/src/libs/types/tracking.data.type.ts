export enum BlRoutingDeliveryTypes {
  FROM = 'from',
  TO = 'to',
}

export type BlRoutingDeliveryTypeValues = (typeof BlRoutingDeliveryTypes)[keyof typeof BlRoutingDeliveryTypes];

export interface ApiDeliveryInfo {
  portName: string;
  countryName: string;
  portTypeName: string;
}

export enum PortTypes {
  POL = 'POL',
}
