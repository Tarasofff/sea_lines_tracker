import { Injectable } from '@nestjs/common';
import { BotCredentials } from 'src/database/entities';
import { BotTaskResponse, BotAuthorization, BotTaskRequest, FullBotTaskData } from '@types';
import { EntityManager, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { FetchService } from 'src/app/fetch/service/fetch/fetch.service';
import { ApiUnauthorizedError } from 'src/core/errors';
import helpers from '@helpers';

@Injectable()
export class BotApiService {
  constructor(
    @InjectRepository(BotCredentials) private readonly botCredentialsRepository: Repository<BotCredentials>,
    private readonly fetchService: FetchService,
  ) {}

  async setTaskInactive(botCredentialsId: number, taskId: number) {
    const botCredentials = await this.botCredentialsRepository.findOne({
      where: { id: botCredentialsId },
    });

    const url = `${botCredentials.address}/task/set-inactive/${taskId}`;

    try {
      return await this.fetchService.fetch(url, {
        method: 'GET',
        headers: { Authorization: `Bearer ${botCredentials.token}` },
      });
    } catch (error) {
      if (error instanceof ApiUnauthorizedError) {
        await this.refreshToken(
          botCredentials.login,
          botCredentials.password,
          botCredentials.id,
          botCredentials.address,
        );
        return this.setTaskInactive(botCredentialsId, taskId);
      }

      throw error;
    }
  }

  async sendTask(body: BotTaskRequest, botCredentialsId: number, transaction: EntityManager): Promise<BotTaskResponse> {
    const botCredentials = await transaction.findOne(BotCredentials, { where: { id: botCredentialsId } });

    const url = `${botCredentials.address}/task`;

    try {
      return await this.fetchService.fetch<BotTaskResponse>(url, {
        body: JSON.stringify(body),
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${botCredentials.token}`,
        },
        method: 'POST',
      });
    } catch (error) {
      if (error instanceof ApiUnauthorizedError) {
        await this.refreshToken(
          botCredentials.login,
          botCredentials.password,
          botCredentials.id,
          botCredentials.address,
        );
        return this.sendTask(body, botCredentialsId, transaction);
      }

      throw error;
    }
  }

  private async refreshToken(login: string, password: string, id: number, authUrl: string) {
    const auth = await this.auth(login, password, authUrl);
    return await this.botCredentialsRepository.save({
      id,
      token: auth.data.token,
    });
  }

  async getTask(botResponseTaskId: number, botCredentialsId: number): Promise<FullBotTaskData> {
    const botCredentials = await this.botCredentialsRepository.findOne({
      where: { id: botCredentialsId },
    });

    const url = `${botCredentials.address}/task/${botResponseTaskId}`;

    try {
      return await this.fetchService.fetch<FullBotTaskData>(url, {
        method: 'GET',
        headers: { Authorization: `Bearer ${botCredentials.token}` },
      });
    } catch (error) {
      if (error instanceof ApiUnauthorizedError) {
        await this.refreshToken(
          botCredentials.login,
          botCredentials.password,
          botCredentials.id,
          botCredentials.address,
        );
        return this.getTask(botResponseTaskId, botCredentialsId);
      }

      throw error;
    }
  }

  async auth(login: string, password: string, url: string) {
    const body = {
      username: login,
      password: password,
    };

    return await this.fetchService.fetch<BotAuthorization>(`${url}/user/auth`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });
  }
}
