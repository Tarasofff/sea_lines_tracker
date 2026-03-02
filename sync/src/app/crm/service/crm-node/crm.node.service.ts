import { decryptAesCbcPkcs7 } from '@crypto';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { NodeUser, CrmSynchronizerNodeData } from '@types';
import { ControlServiceCredentials, NodeCredentials, SeaLineDomains } from 'src/database/entities';
import { Repository, Not, In, IsNull, EntityManager } from 'typeorm';
import { CrmNodeApiService } from '../crm-node-api/crm.node.api.service';
import helpers from '@helpers';

@Injectable()
export class CrmNodeService {
  constructor(
    @InjectRepository(NodeCredentials) private readonly nodeCredentialsRepository: Repository<NodeCredentials>,
    private readonly crmNodeApiService: CrmNodeApiService,
  ) {}

  async getCrmNodeSeaLine(botCredentialsId: number, nodeCredentials: number, transaction: EntityManager) {
    const domains = await transaction.find(SeaLineDomains, {
      where: {
        bot: { botCredentials: { id: botCredentialsId } },
        isActive: true,
      },
      relations: { bot: { botCredentials: true } },
      order: { id: 'ASC' },
    });

    const nodeSeaLinesLib = await this.crmNodeApiService.getSeaLineLib(nodeCredentials, transaction);

    for (const domain of domains) {
      const match = nodeSeaLinesLib.data.find(
        (nodeSeaLine) => helpers.extractDomain(nodeSeaLine?.company_website) === domain.value,
      );

      if (match) return match;
    }
  }

  async actualizeNodes(uuids: string[]) {
    return this.nodeCredentialsRepository.manager.transaction(async (transaction) => {
      const inactiveNodes = await transaction.find(NodeCredentials, {
        where: { uuid: Not(In(uuids)), task: [{ id: IsNull() }, { isComplete: true }] },
      });

      for (const node of inactiveNodes) {
        await transaction.save(NodeCredentials, {
          id: node.id,
          isActive: false,
        });
      }
    });
  }

  async saveNode(
    transaction: EntityManager,
    user: NodeUser,
    node: CrmSynchronizerNodeData,
    controlServiceCredentials: ControlServiceCredentials,
  ) {
    const password = decryptAesCbcPkcs7(user.service_user_crypt_password);

    const auth = await this.crmNodeApiService.auth(node.uuid, node.site.site_domain, user.email, password);

    const newNodeInstance = await transaction.create(NodeCredentials, {
      uuid: node.uuid,
      email: user.email,
      password: user.service_user_crypt_password,
      domain: node.site.site_domain,
      isActive: true,
      token: auth.token,
      controlServiceCredentials,
    });

    return transaction.save(NodeCredentials, newNodeInstance);
  }

  async setActive(node: NodeCredentials, transaction: EntityManager) {
    const auth = await this.crmNodeApiService.auth(node.uuid, node.domain, node.email, node.password);

    const nodeInstance = await transaction.create(NodeCredentials, {
      id: node.id,
      token: auth.token,
      isActive: true,
    });

    await transaction.save(NodeCredentials, nodeInstance);
  }
}
