import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1724661343143 implements MigrationInterface {
  name = 'Migration1724661343143';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE "bot_task"
                RENAME COLUMN "bot_task_id" TO "bot_response_task_id"
        `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE "bot_task"
                RENAME COLUMN "bot_response_task_id" TO "bot_task_id"
        `);
  }
}
