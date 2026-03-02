import { RequestInit, Response } from 'node-fetch';
import {
  ApiBadRequestError,
  ApiInternalServerError,
  ApiUnauthorizedError,
  ApiServiceUnavailableError,
  ApiForbiddenError,
  ApiNotFoundError,
} from 'src/core/errors';

export type HttpMethods = 'POST' | 'GET';

interface FetchMethod {
  method: HttpMethods;
}

export type FetchOptions = Omit<RequestInit, 'method' | 'agent' | 'timeout'> & FetchMethod;

export interface BuildFetchError {
  stack: string;
  response: Response & { body: any };
  request: RequestInit;
}

export type CustomErrorClass =
  | typeof ApiBadRequestError
  | typeof ApiInternalServerError
  | typeof ApiUnauthorizedError
  | typeof ApiServiceUnavailableError
  | typeof ApiForbiddenError
  | typeof ApiNotFoundError;
