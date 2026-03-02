import { Injectable } from '@nestjs/common';
import fetch, { FetchError, Headers, RequestInit } from 'node-fetch';
import helpers from 'src/core/helpers';
import { CustomErrorClass, FetchOptions } from 'src/libs/types';
import { FetchHistoryService } from '../history/fetch.history.service';
import { NodeFetchError } from '../../../../core/errors/node.fetch.error';
import { connectionErrorMessages, expectedErrorStatuses, mapErrorClassesByStatusCode } from '../../constants';
import { HttpConnectionError } from 'src/core/errors';

@Injectable()
export class FetchService {
  constructor(private readonly fetchHistoryService: FetchHistoryService) {}

  private throwError(error: Error | FetchError | NodeFetchError) {
    if (error instanceof NodeFetchError && error.response.status) {
      // AUTH PAGE
      if (this.isHtmlResponseBody(error.response.headers['content-type']?.at(0)) && error.response.redirected) {
        error.response.status = 401;
      }

      const ErrorClass: CustomErrorClass = mapErrorClassesByStatusCode[error.response.status];

      if (ErrorClass) {
        throw new ErrorClass(error.message, error.response, error.request, error.body);
      }
    }

    if (error instanceof FetchError && helpers.isSomeIncludes(error?.code || error?.message, connectionErrorMessages)) {
      throw new HttpConnectionError(error);
    }

    throw error;
  }

  private isHtmlResponseBody(contentType: string) {
    return contentType?.includes('text/html');
  }

  async fetch<T>(url: string, options: FetchOptions): Promise<T> {
    let attempts = 2;
    const timeout = 30000;

    for (;;) {
      const { id } = await this.fetchHistoryService.saveHistory(
        url,
        options?.headers as HeadersInit,
        options?.body as BodyInit,
      );

      --attempts;

      const controller = new AbortController();

      const abortTimer = setTimeout(() => {
        controller.abort();
      }, timeout);

      const requestInit: RequestInit = {
        ...options,
        signal: controller.signal,
      };

      try {
        const response = await fetch(url, requestInit);

        const text = await response.text();

        if (!response.ok || this.isHtmlResponseBody(response.headers.get('content-type'))) {
          throw new NodeFetchError(response, requestInit, text);
        }

        await this.fetchHistoryService.setRequestSuccess(id);

        return JSON.parse(text);
      } catch (error) {
        await this.fetchHistoryService.saveError(error, id);

        const isExpectedError =
          error instanceof NodeFetchError &&
          (expectedErrorStatuses.some((status) => status === error.response.status) ||
            (error.response.headers['content-type']?.at(0) && error.response.redirected));

        if (!attempts || isExpectedError) {
          this.throwError(error);
        }

        await helpers.delay(10000);
      } finally {
        clearTimeout(abortTimer);
      }
    }
  }
}
