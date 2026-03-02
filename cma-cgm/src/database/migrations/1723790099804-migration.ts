import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1723790099804 implements MigrationInterface {
    name = 'Migration1723790099804'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE "task"
            ADD "is_active" boolean NOT NULL DEFAULT true
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE "task" DROP COLUMN "is_active"
        `);
    }

}
