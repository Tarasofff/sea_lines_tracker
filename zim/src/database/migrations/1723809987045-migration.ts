import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1723809987045 implements MigrationInterface {
  name = 'Migration1723809987045';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE "task"
            ADD "is_active" boolean NOT NULL DEFAULT true
        `);
    await queryRunner.query(`
            COMMENT ON COLUMN "task"."reference_id" IS 'crm deal id'
        `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            COMMENT ON COLUMN "task"."reference_id" IS 'deal id from crm'
        `);
    await queryRunner.query(`
            ALTER TABLE "task" DROP COLUMN "is_active"
        `);
  }
}
