export interface BasePostData<T> {
  'soapenv:Envelope': {
    _attributes: {
      'xmlns:soapenv': string;
      'xmlns:hls': string;
    };
    'soapenv:Header': any;
    'soapenv:Body': T;
  };
}

export interface PostBooking {
  'hls:traceByBookingRequest': {
    'hls:language': {
      _text: string;
    };
    'hls:deviceId': {
      _text: string;
    };
    'hls:appVersion': {
      _text: string;
    };
    'hls:frameworkVersion': {
      _text: string;
    };
    'hls:iPlannedShipment': {
      'hls:idNumber': {
        _text: string;
      };
    };
  };
}

export interface PostContainer {
  'hls:traceByContainerRequest': {
    'hls:language': {
      _text: string;
    };
    'hls:deviceId': {
      _text: string;
    };
    'hls:appVersion': {
      _text: string;
    };
    'hls:frameworkVersion': {
      _text: string;
    };
    'hls:Container':
      | {
          'hls:containerNumber': {
            _text: string;
          };
          'hls:plannedShipmentIdNumber': {
            _text: string;
          };
          'hls:relNumber': {
            _text: string;
          };
        }
      | {
          'hls:containerNumber': {
            _text: string;
          };
        };
  };
}

export interface EEntry {
  'NS0:eLineActualLocation'?: {
    'NS0:businessLocationName'?: {
      _text?: string;
    };
  };
  'NS0:eLineContainer'?: {
    'NS0:contTypeGroup'?: {
      _text?: string;
    };
    'NS0:containerNumber'?: {
      _text?: string;
    };
    'NS0:relNumber'?: {
      _text?: string;
    };
  };
  'NS0:eLineDocument'?: {
    'NS0:documentNo'?: {
      _text?: string;
    };
  };
  'NS0:eLineEvent'?: {
    'NS0:date'?: {
      _text?: string;
    };
    'NS0:string32'?: {
      _text?: string;
    };
  };
  'NS0:eLinePs'?: {
    'NS0:idNumber'?: {
      _text?: string;
    };
  };
}

export interface TraceByBookingResponse {
  _declaration?: {
    _attributes?: {
      version?: string;
      encoding?: string;
    };
  };
  'soapenv:Envelope'?: {
    _attributes?: {
      'xmlns:soapenv'?: string;
    };
    'soapenv:Body'?: {
      'NS0:traceByBookingResponse'?: {
        _attributes?: {
          'xmlns:NS0'?: string;
        };
        'NS0:eMsg'?: {
          'NS0:returnCode'?: {
            _text?: string;
          };
          'NS0:reasonCode'?: {
            _text?: string;
          };
          'NS0:moduleId'?: {
            _text?: string;
          };
          'NS0:msgTxt'?: {
            _text?: string;
          };
          'NS0:severityCode'?: {
            _text?: string;
          };
          'NS0:systemCd'?: {
            _text?: string;
          };
          'NS0:tranId'?: {
            _text?: string;
          };
        };
        'NS0:ePlannedShipment'?: {
          'NS0:idNumber'?: {
            _text?: string;
          };
        };
        'NS0:eList'?: {
          'NS0:eEntry'?: EEntry;
        };
      };
    };
  };
}

export interface TraceByContainerResponse {
  _declaration?: {
    _attributes?: {
      version?: string;
      encoding?: string;
    };
  };
  'soapenv:Envelope'?: {
    _attributes?: {
      'xmlns:soapenv'?: string;
    };
    'soapenv:Body'?: {
      'NS0:traceByContainerResponse'?: {
        _attributes?: {
          'xmlns:NS0'?: string;
        };
        'NS0:eMsg'?: {
          'NS0:returnCode'?: {
            _text?: string;
          };
          'NS0:reasonCode'?: {
            _text?: string;
          };
          'NS0:msgTxt'?: {
            _text?: string;
          };
          'NS0:severityCode'?: {
            _text?: string;
          };
          'NS0:systemCd'?: {
            _text?: string;
          };
          'NS0:tranId'?: {
            _text?: string;
          };
          'NS0:moduleId'?: {
            _text?: string;
          };
        };
        'NS0:ePlannedShipment'?: {
          'NS0:idNumber'?: {
            _text?: string;
          };
        };
        'NS0:eRediliveryCoordsYN'?: {
          'NS0:flag'?: {
            _text?: string;
          };
        };
        'NS0:eContainerDescription'?: {
          'NS0:typeCode'?: {
            _text?: string;
          };
          'NS0:typeDescription'?: {
            _text?: string;
          };
          'NS0:sizeDescription'?: {
            _text?: string;
          };
          'NS0:heightWidthCode'?: {
            _text?: string;
          };
          'NS0:outsideLengthMmt'?: {
            _text?: string;
          };
          'NS0:outsideHeightMmt'?: {
            _text?: string;
          };
          'NS0:outsideWidthMmt'?: {
            _text?: string;
          };
          'NS0:outsideWidthLowMmt'?: {
            _text?: string;
          };
          'NS0:outsideMeasurementUnit'?: {
            _text?: string;
          };
          'NS0:approxTareWeightKgm'?: {
            _text?: string;
          };
          'NS0:tareWeightUnit'?: {
            _text?: string;
          };
          'NS0:approxMaxPayloadKgm'?: {
            _text?: string;
          };
          'NS0:maxPayloadUnit'?: {
            _text?: string;
          };
          'NS0:typeGroupDescr'?: {
            _text?: string;
          };
          'NS0:sizeGroupCode'?: {
            _text?: string;
          };
          'NS0:lengthCode'?: {
            _text?: string;
          };
          'NS0:typeDescr'?: {
            _text?: string;
          };
          'NS0:typeGroupCode'?: {
            _text?: string;
          };
        };
        'NS0:eDocumentNo'?: {
          'NS0:documentNo'?: {
            _text?: string;
          };
        };
        'NS0:EGrpTracingDataList'?: {
          'NS0:eGrpTracingData'?: ScheduleData[];
        };
        'NS0:eCntDetails'?: {
          'NS0:tareWeightUnit'?: {
            _text?: string;
          };
          'NS0:maxPayloadUnit'?: {
            _text?: string;
          };
          'NS0:unitNumber'?: {
            _text?: string;
          };
          'NS0:tareWeightKgm'?: {
            _text?: string;
          };
          'NS0:maxPayloadKgm'?: {
            _text?: string;
          };
        };
        'NS0:eSecurityLevel'?: {
          'NS0:flag'?: {
            _text?: string;
          };
          'NS0:string32'?: {
            _text?: string;
          };
        };
        'NS0:eLastEventLine'?: {
          'NS0:string255'?: {
            _text?: string;
          };
        };
        'NS0:eContainer'?: {
          'NS0:containerNumber'?: {
            _text?: string;
          };
        };
        'NS0:eRedeliveryYN'?: {
          'NS0:flag'?: {
            _text?: string;
          };
        };
      };
    };
  };
}

export interface ScheduleData {
  'NS0:eLineEvent'?: {
    'NS0:eventCode'?: {
      _text?: string;
    };
  };
  'NS0:eLineLocation'?: {
    'NS0:businessLocationName'?: {
      _text?: string;
    };
    'NS0:businessLocode'?: {
      _text?: string;
    };
  };
  'NS0:eLineVessel'?: {
    'NS0:longName'?: {
      _text?: string;
    };
  };
  'NS0:eLinePlannedFlag'?: {
    'NS0:flag'?: {
      _text?: string;
    };
  };
  'NS0:eLineOperation'?: {
    'NS0:string32'?: {
      _text?: string;
    };
  };
  'NS0:eLineDate'?: {
    'NS0:plannedArrDate'?: {
      _text?: string;
    };
    'NS0:plannedArrTime'?: {
      _text?: string;
    };
  };
  'NS0:eLineMot'?: {
    'NS0:modeOfTransport'?: {
      _text?: string;
    };
  };
}

export interface PreparedSchedule {
  date?: string;
  status?: string;
  placeOfActivity?: string;
  transport?: string;
  voyage?: any;
}

export interface BuildContainer extends TraceByContainerResponse {
  containerNumber: string;
  status: string;
}

export interface PreparedContainer {
  containerNumber?: string;
  type?: string;
  date?: string;
  placeOfActivity?: string;
  status?: string;
  documentNo?: string;
}

export interface DeepContainerData extends PreparedContainer {
  schedule: PreparedSchedule[];
}
