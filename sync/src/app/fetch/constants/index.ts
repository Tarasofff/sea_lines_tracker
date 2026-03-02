import {
  ApiBadRequestError,
  ApiInternalServerError,
  ApiUnauthorizedError,
  ApiServiceUnavailableError,
  ApiForbiddenError,
  ApiNotFoundError,
} from '../../../core/errors';

export const connectionErrorMessages = [
  'ConnectionRefused',
  'Premature close',
  'self-signed certificate in certificate chain',
  'socket hang up',
  'tunneling socket could not be established',
  'ERR_STREAM_PREMATURE_CLOSE',
  'SocksClient internal error',
  'ECONNREFUSED',
  'Proxy connection timed out',
  'ECONNRESET',
  'EHOSTUNREACH',
  'NotAllowed',
  'ETIMEDOUT',
  'TLS connection',
];

export const mapErrorClassesByStatusCode = {
  400: ApiBadRequestError,
  500: ApiInternalServerError,
  401: ApiUnauthorizedError,
  503: ApiServiceUnavailableError,
  403: ApiForbiddenError,
  404: ApiNotFoundError,
};

export const expectedErrorStatuses = [404, 401];
