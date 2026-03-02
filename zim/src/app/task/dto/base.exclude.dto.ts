import { Exclude } from 'class-transformer';

export class BaseEntityExcludeFieldsDto {
  @Exclude()
  id: number;

  @Exclude()
  createdAt: Date;

  @Exclude()
  updatedAt: Date;
}
