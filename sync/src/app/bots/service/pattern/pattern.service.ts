import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Bots, BotSeaLinePatterns, SeaLinePatternTypeLib } from 'src/database/entities';
import { Repository } from 'typeorm';
import { defaultPatternPrefix } from '../../constants';
import { PatternTypeValue } from '@types';

@Injectable()
export class PatternService {
  constructor(
    @InjectRepository(BotSeaLinePatterns) private readonly seaLinePatternLibRepository: Repository<BotSeaLinePatterns>,
    @InjectRepository(SeaLinePatternTypeLib)
    private readonly seaLinePatternTypeLibRepository: Repository<SeaLinePatternTypeLib>,
  ) {}

  private extractPrefix(str: string) {
    const match = str.match(/^[A-Za-z]+/);
    const test = /^[A-Za-z0-9]+$/.test(str);

    if (!test || !match) return defaultPatternPrefix;

    return match.at(0);
  }

  private async findOrSavePatternType(value: PatternTypeValue) {
    const taskType = await this.seaLinePatternTypeLibRepository.findOne({ where: { value } });
    if (taskType) return taskType;
    return this.seaLinePatternTypeLibRepository.save({ value });
  }

  async findPatterns(trackingNumber: string) {
    const prefix = this.extractPrefix(trackingNumber);
    const length = trackingNumber.length;

    return this.seaLinePatternLibRepository.find({
      where: { length, prefix, bot: { isActive: true } },
      relations: { bot: { botCredentials: true }, seaLinePatternTypeLib: true },
    });
  }

  async savePattern(trackingNumber: string, bot: Bots, type: PatternTypeValue) {
    const prefix = this.extractPrefix(trackingNumber);
    const length = trackingNumber.length;

    const pattern = await this.seaLinePatternLibRepository.findOne({
      where: { length, prefix, bot: { id: bot.id } },
      relations: { bot: true, seaLinePatternTypeLib: true },
    });
    if (pattern) return pattern;

    const seaLinePatternTypeLib = await this.findOrSavePatternType(type);
    return this.seaLinePatternLibRepository.save({ seaLinePatternTypeLib, length, bot, prefix });
  }
}
