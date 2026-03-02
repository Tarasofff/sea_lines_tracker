import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1723629322364 implements MigrationInterface {
  name = 'Migration1723629322364';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE "task" DROP COLUMN "reference_id"
        `);
    await queryRunner.query(`
            ALTER TABLE "task"
            ADD "reference_id" integer NOT NULL
        `);
    await queryRunner.query(`
            COMMENT ON COLUMN "task"."reference_id" IS 'crm deal id'
        `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            COMMENT ON COLUMN "task"."reference_id" IS 'crm deal id'
        `);
    await queryRunner.query(`
            ALTER TABLE "task" DROP COLUMN "reference_id"
        `);
    await queryRunner.query(`
            ALTER TABLE "task"
            ADD "reference_id" character varying NOT NULL
        `);
  }
}
