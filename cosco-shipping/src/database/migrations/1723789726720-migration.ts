import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1723789726720 implements MigrationInterface {
  name = 'Migration1723789726720';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE "container" DROP COLUMN "createdAt"
        `);
    await queryRunner.query(`
            ALTER TABLE "container" DROP COLUMN "updatedAt"
        `);
    await queryRunner.query(`
            ALTER TABLE "schedule" DROP COLUMN "createdAt"
        `);
    await queryRunner.query(`
            ALTER TABLE "schedule" DROP COLUMN "updatedAt"
        `);
    await queryRunner.query(`
            ALTER TABLE "booking" DROP COLUMN "createdAt"
        `);
    await queryRunner.query(`
            ALTER TABLE "booking" DROP COLUMN "updatedAt"
        `);
    await queryRunner.query(`
            ALTER TABLE "task" DROP COLUMN "createdAt"
        `);
    await queryRunner.query(`
            ALTER TABLE "task" DROP COLUMN "updatedAt"
        `);
    await queryRunner.query(`
            ALTER TABLE "task_type" DROP COLUMN "createdAt"
        `);
    await queryRunner.query(`
            ALTER TABLE "task_type" DROP COLUMN "updatedAt"
        `);
    await queryRunner.query(`
            ALTER TABLE "user" DROP COLUMN "createdAt"
        `);
    await queryRunner.query(`
            ALTER TABLE "user" DROP COLUMN "updatedAt"
        `);
    await queryRunner.query(`
            ALTER TABLE "fetch_error" DROP COLUMN "createdAt"
        `);
    await queryRunner.query(`
            ALTER TABLE "fetch_error" DROP COLUMN "updatedAt"
        `);
    await queryRunner.query(`
            ALTER TABLE "fetch_history" DROP COLUMN "createdAt"
        `);
    await queryRunner.query(`
            ALTER TABLE "fetch_history" DROP COLUMN "updatedAt"
        `);
    await queryRunner.query(`
            ALTER TABLE "proxy" DROP COLUMN "createdAt"
        `);
    await queryRunner.query(`
            ALTER TABLE "proxy" DROP COLUMN "updatedAt"
        `);
    await queryRunner.query(`
            ALTER TABLE "container"
            ADD "created_at" TIMESTAMP NOT NULL DEFAULT now()
        `);
    await queryRunner.query(`
            ALTER TABLE "container"
            ADD "updated_at" TIMESTAMP NOT NULL DEFAULT now()
        `);
    await queryRunner.query(`
            ALTER TABLE "schedule"
            ADD "created_at" TIMESTAMP NOT NULL DEFAULT now()
        `);
    await queryRunner.query(`
            ALTER TABLE "schedule"
            ADD "updated_at" TIMESTAMP NOT NULL DEFAULT now()
        `);
    await queryRunner.query(`
            ALTER TABLE "booking"
            ADD "created_at" TIMESTAMP NOT NULL DEFAULT now()
        `);
    await queryRunner.query(`
            ALTER TABLE "booking"
            ADD "updated_at" TIMESTAMP NOT NULL DEFAULT now()
        `);
    await queryRunner.query(`
            ALTER TABLE "task"
            ADD "created_at" TIMESTAMP NOT NULL DEFAULT now()
        `);
    await queryRunner.query(`
            ALTER TABLE "task"
            ADD "updated_at" TIMESTAMP NOT NULL DEFAULT now()
        `);
    await queryRunner.query(`
            ALTER TABLE "task_type"
            ADD "created_at" TIMESTAMP NOT NULL DEFAULT now()
        `);
    await queryRunner.query(`
            ALTER TABLE "task_type"
            ADD "updated_at" TIMESTAMP NOT NULL DEFAULT now()
        `);
    await queryRunner.query(`
            ALTER TABLE "user"
            ADD "created_at" TIMESTAMP NOT NULL DEFAULT now()
        `);
    await queryRunner.query(`
            ALTER TABLE "user"
            ADD "updated_at" TIMESTAMP NOT NULL DEFAULT now()
        `);
    await queryRunner.query(`
            ALTER TABLE "fetch_error"
            ADD "created_at" TIMESTAMP NOT NULL DEFAULT now()
        `);
    await queryRunner.query(`
            ALTER TABLE "fetch_error"
            ADD "updated_at" TIMESTAMP NOT NULL DEFAULT now()
        `);
    await queryRunner.query(`
            ALTER TABLE "fetch_history"
            ADD "created_at" TIMESTAMP NOT NULL DEFAULT now()
        `);
    await queryRunner.query(`
            ALTER TABLE "fetch_history"
            ADD "updated_at" TIMESTAMP NOT NULL DEFAULT now()
        `);
    await queryRunner.query(`
            ALTER TABLE "proxy"
            ADD "created_at" TIMESTAMP NOT NULL DEFAULT now()
        `);
    await queryRunner.query(`
            ALTER TABLE "proxy"
            ADD "updated_at" TIMESTAMP NOT NULL DEFAULT now()
        `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE "proxy" DROP COLUMN "updated_at"
        `);
    await queryRunner.query(`
            ALTER TABLE "proxy" DROP COLUMN "created_at"
        `);
    await queryRunner.query(`
            ALTER TABLE "fetch_history" DROP COLUMN "updated_at"
        `);
    await queryRunner.query(`
            ALTER TABLE "fetch_history" DROP COLUMN "created_at"
        `);
    await queryRunner.query(`
            ALTER TABLE "fetch_error" DROP COLUMN "updated_at"
        `);
    await queryRunner.query(`
            ALTER TABLE "fetch_error" DROP COLUMN "created_at"
        `);
    await queryRunner.query(`
            ALTER TABLE "user" DROP COLUMN "updated_at"
        `);
    await queryRunner.query(`
            ALTER TABLE "user" DROP COLUMN "created_at"
        `);
    await queryRunner.query(`
            ALTER TABLE "task_type" DROP COLUMN "updated_at"
        `);
    await queryRunner.query(`
            ALTER TABLE "task_type" DROP COLUMN "created_at"
        `);
    await queryRunner.query(`
            ALTER TABLE "task" DROP COLUMN "updated_at"
        `);
    await queryRunner.query(`
            ALTER TABLE "task" DROP COLUMN "created_at"
        `);
    await queryRunner.query(`
            ALTER TABLE "booking" DROP COLUMN "updated_at"
        `);
    await queryRunner.query(`
            ALTER TABLE "booking" DROP COLUMN "created_at"
        `);
    await queryRunner.query(`
            ALTER TABLE "schedule" DROP COLUMN "updated_at"
        `);
    await queryRunner.query(`
            ALTER TABLE "schedule" DROP COLUMN "created_at"
        `);
    await queryRunner.query(`
            ALTER TABLE "container" DROP COLUMN "updated_at"
        `);
    await queryRunner.query(`
            ALTER TABLE "container" DROP COLUMN "created_at"
        `);
    await queryRunner.query(`
            ALTER TABLE "proxy"
            ADD "updatedAt" TIMESTAMP NOT NULL DEFAULT now()
        `);
    await queryRunner.query(`
            ALTER TABLE "proxy"
            ADD "createdAt" TIMESTAMP NOT NULL DEFAULT now()
        `);
    await queryRunner.query(`
            ALTER TABLE "fetch_history"
            ADD "updatedAt" TIMESTAMP NOT NULL DEFAULT now()
        `);
    await queryRunner.query(`
            ALTER TABLE "fetch_history"
            ADD "createdAt" TIMESTAMP NOT NULL DEFAULT now()
        `);
    await queryRunner.query(`
            ALTER TABLE "fetch_error"
            ADD "updatedAt" TIMESTAMP NOT NULL DEFAULT now()
        `);
    await queryRunner.query(`
            ALTER TABLE "fetch_error"
            ADD "createdAt" TIMESTAMP NOT NULL DEFAULT now()
        `);
    await queryRunner.query(`
            ALTER TABLE "user"
            ADD "updatedAt" TIMESTAMP NOT NULL DEFAULT now()
        `);
    await queryRunner.query(`
            ALTER TABLE "user"
            ADD "createdAt" TIMESTAMP NOT NULL DEFAULT now()
        `);
    await queryRunner.query(`
            ALTER TABLE "task_type"
            ADD "updatedAt" TIMESTAMP NOT NULL DEFAULT now()
        `);
    await queryRunner.query(`
            ALTER TABLE "task_type"
            ADD "createdAt" TIMESTAMP NOT NULL DEFAULT now()
        `);
    await queryRunner.query(`
            ALTER TABLE "task"
            ADD "updatedAt" TIMESTAMP NOT NULL DEFAULT now()
        `);
    await queryRunner.query(`
            ALTER TABLE "task"
            ADD "createdAt" TIMESTAMP NOT NULL DEFAULT now()
        `);
    await queryRunner.query(`
            ALTER TABLE "booking"
            ADD "updatedAt" TIMESTAMP NOT NULL DEFAULT now()
        `);
    await queryRunner.query(`
            ALTER TABLE "booking"
            ADD "createdAt" TIMESTAMP NOT NULL DEFAULT now()
        `);
    await queryRunner.query(`
            ALTER TABLE "schedule"
            ADD "updatedAt" TIMESTAMP NOT NULL DEFAULT now()
        `);
    await queryRunner.query(`
            ALTER TABLE "schedule"
            ADD "createdAt" TIMESTAMP NOT NULL DEFAULT now()
        `);
    await queryRunner.query(`
            ALTER TABLE "container"
            ADD "updatedAt" TIMESTAMP NOT NULL DEFAULT now()
        `);
    await queryRunner.query(`
            ALTER TABLE "container"
            ADD "createdAt" TIMESTAMP NOT NULL DEFAULT now()
        `);
  }
}
