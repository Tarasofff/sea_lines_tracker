import { Injectable } from '@nestjs/common';
import { ControlServiceCredentials } from 'src/database/entities';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { userAgent } from '../../constants';
import { CrmControlAuth, CrmNodes } from '@types';
import { FetchService } from 'src/app/fetch/service/fetch/fetch.service';
import { ApiUnauthorizedError } from 'src/core/errors';
import helpers from '@helpers';

@Injectable()
export class ControlServiceApiService {
  constructor(
    @InjectRepository(ControlServiceCredentials)
    private readonly controlServiceCredentialsRepository: Repository<ControlServiceCredentials>,
    private readonly fetchService: FetchService,
  ) {}

  async getNodes(controlServiceCredentialsId: number): Promise<CrmNodes> {
    const controlServiceCredentials = await this.controlServiceCredentialsRepository.findOne({
      where: { id: controlServiceCredentialsId },
    });

    const url = `${controlServiceCredentials.address}/api/v1/node`;

    try {
      return await this.fetchService.fetch<CrmNodes>(url, {
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${controlServiceCredentials.token}`,
          'user-agent': userAgent,
        },
        method: 'GET',
      });
    } catch (error) {
      if (error instanceof ApiUnauthorizedError) {
        await this.refreshToken(
          controlServiceCredentials.address,
          controlServiceCredentials.login,
          controlServiceCredentials.password,
          controlServiceCredentials.id,
        );
        return this.getNodes(controlServiceCredentialsId);
      }

      throw error;
    }
  }

  private async refreshToken(address: string, login: string, password: string, id: number) {
    const auth = await this.auth(login, password, address);
    return await this.controlServiceCredentialsRepository.save({
      id,
      token: auth.token,
    });
  }

  async auth(email: string, password: string, address: string) {
    const body = {
      email,
      password,
    };
    const formData = new URLSearchParams(body);

    const url = `${address}/api/v1/sso/login`;

    return await this.fetchService.fetch<CrmControlAuth>(url, {
      headers: { Accept: 'application/json', 'user-agent': userAgent },
      body: formData,
      method: 'POST',
    });
  }
}
