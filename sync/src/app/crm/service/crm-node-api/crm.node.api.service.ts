import { Injectable } from '@nestjs/common';
import { NodeCredentials } from 'src/database/entities';
import { EntityManager } from 'typeorm';
import { userAgent } from '../../constants';
import { CrmAuth, CrmDeal, CrmSuccessUpdateTrackingData, NodeSeaLinesLib, ReadyTrackingData } from '@types';
import { FetchService } from 'src/app/fetch/service/fetch/fetch.service';
import { ApiNotFoundError, ApiUnauthorizedError } from 'src/core/errors';
import helpers from '@helpers';

@Injectable()
export class CrmNodeApiService {
  constructor(private readonly fetchService: FetchService) {}

  private async refreshToken(
    uuid: string,
    address: string,
    login: string,
    password: string,
    id: number,
    transaction: EntityManager,
  ) {
    const auth = await this.auth(uuid, address, login, password);
    return await transaction.save(NodeCredentials, {
      id,
      token: auth.token,
    });
  }

  async auth(uuid: string, address: string, email: string, password: string) {
    const body = {
      email,
      crm_node_key: uuid,
      password,
    };

    const formData = new URLSearchParams(body);

    const url = `${address}/api/v1/user/auth`;

    return await this.fetchService.fetch<CrmAuth>(url, {
      headers: { Accept: 'application/json', 'user-agent': userAgent },
      body: formData,
      method: 'POST',
    });
  }

  async getDeals(nodeCredentialsId: number, transaction: EntityManager): Promise<{ data: CrmDeal[] }> {
    const nodeCredentials = await transaction.findOne(NodeCredentials, { where: { id: nodeCredentialsId } });

    try {
      const url = `${nodeCredentials.domain}/api/v1/containers/index`;

      return await this.fetchService.fetch<{ data: CrmDeal[] }>(url, {
        headers: {
          Authorization: `Bearer ${nodeCredentials.token}`,
          'user-agent': userAgent,
        },
        method: 'POST',
      });
    } catch (error) {
      if (error instanceof ApiUnauthorizedError) {
        await this.refreshToken(
          nodeCredentials.uuid,
          nodeCredentials.domain,
          nodeCredentials.email,
          nodeCredentials.password,
          nodeCredentials.id,
          transaction,
        );
        return this.getDeals(nodeCredentialsId, transaction);
      }

      if (error instanceof ApiNotFoundError) {
        return;
      }

      throw error;
    }
  }

  async getSeaLineLib(nodeCredentialsId: number, transaction: EntityManager): Promise<NodeSeaLinesLib> {
    const nodeCredentials = await transaction.findOne(NodeCredentials, { where: { id: nodeCredentialsId } });

    try {
      const url = `${nodeCredentials.domain}/api/v1/sea-lines`;

      return await this.fetchService.fetch<NodeSeaLinesLib>(url, {
        headers: {
          Authorization: `Bearer ${nodeCredentials.token}`,
          'user-agent': userAgent,
        },
        method: 'POST',
      });
    } catch (error) {
      if (error instanceof ApiUnauthorizedError) {
        await this.refreshToken(
          nodeCredentials.uuid,
          nodeCredentials.domain,
          nodeCredentials.email,
          nodeCredentials.password,
          nodeCredentials.id,
          transaction,
        );
        return this.getSeaLineLib(nodeCredentialsId, transaction);
      }

      throw error;
    }
  }

  async sendUpdatedDeal(
    body: ReadyTrackingData,
    nodeCredentialsId: number,
    transaction: EntityManager,
  ): Promise<CrmSuccessUpdateTrackingData> {
    const nodeCredentials = await transaction.findOne(NodeCredentials, { where: { id: nodeCredentialsId } });

    try {
      const url = `${nodeCredentials.domain}/api/v1/containers/update`;

      const formData = new URLSearchParams({ ...body });

      return await this.fetchService.fetch<CrmSuccessUpdateTrackingData>(url, {
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${nodeCredentials.token}`,
          'user-agent': userAgent,
        },
        method: 'POST',
        body: formData,
      });
    } catch (error) {
      if (error instanceof ApiUnauthorizedError) {
        await this.refreshToken(
          nodeCredentials.uuid,
          nodeCredentials.domain,
          nodeCredentials.email,
          nodeCredentials.password,
          nodeCredentials.id,
          transaction,
        );
        return this.sendUpdatedDeal(body, nodeCredentialsId, transaction);
      }

      throw error;
    }
  }
}
