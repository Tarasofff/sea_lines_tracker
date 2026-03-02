import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1723553387021 implements MigrationInterface {
  name = 'Migration1723553387021';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            CREATE TABLE "user_agent" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "agent" character varying NOT NULL,
                CONSTRAINT "PK_7851758f9943f896d2c1d3194e3" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_b6974afe2d634aacadaced24cf" ON "user_agent" ("agent")
        `);
    await queryRunner.query(`
            CREATE TABLE "user_agent_counter" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "count" integer NOT NULL DEFAULT '1',
                "user_agent_id" integer,
                CONSTRAINT "PK_1a2d87ee2330ec53abae0c091a1" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "user" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "username" character varying NOT NULL,
                "password" character varying NOT NULL,
                CONSTRAINT "PK_cace4a159ff9f2512dd42373760" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_78a916df40e02a9deb1c4b75ed" ON "user" ("username")
        `);
    await queryRunner.query(`
            CREATE TABLE "task_type" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "value" character varying NOT NULL,
                CONSTRAINT "PK_a0669bd34078f33604ec209dab1" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_fee9f69693301e67ac175d4a81" ON "task_type" ("value")
        `);
    await queryRunner.query(`
            CREATE TABLE "location" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "name" character varying NOT NULL,
                CONSTRAINT "PK_876d7bdba03c72251ec4c2dc827" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_f0336eb8ccdf8306e270d400cf" ON "location" ("name")
        `);
    await queryRunner.query(`
            CREATE TABLE "container_routing_type" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "value" character varying NOT NULL,
                CONSTRAINT "PK_2ac5f6fdff159d7776e97500786" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_b89f206b0d53c76751f3591090" ON "container_routing_type" ("value")
        `);
    await queryRunner.query(`
            CREATE TABLE "container_time_indicator_type" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "value" character varying NOT NULL,
                CONSTRAINT "PK_b0b1751a1323be6678f2a09c22e" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_8bd3c4e6446f56e9f5b6d681c6" ON "container_time_indicator_type" ("value")
        `);
    await queryRunner.query(`
            CREATE TABLE "container_routing" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "date" character varying,
                "container_routing_type_id" integer,
                "location_id" integer,
                "container_id" integer,
                "container_time_indicator_type_id" integer,
                CONSTRAINT "PK_feb762007ad6bf6ec024200dbab" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "container" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "tracking_number" character varying NOT NULL,
                "full_tracking_number" character varying NOT NULL,
                "task_id" integer,
                CONSTRAINT "PK_74656f796df3346fa6ec89fa727" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "task" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "tracking_number" character varying NOT NULL,
                "reference_id" integer NOT NULL,
                "updated" boolean NOT NULL DEFAULT false,
                "task_type_id" integer,
                CONSTRAINT "PK_fb213f79ee45060ba925ecd576e" PRIMARY KEY ("id")
            );
            COMMENT ON COLUMN "task"."reference_id" IS 'deal id from crm'
        `);
    await queryRunner.query(`
            CREATE TABLE "fetch_error" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "error" jsonb,
                "fetch_history_id" integer,
                CONSTRAINT "REL_ee55e6b568eb350a31c89254da" UNIQUE ("fetch_history_id"),
                CONSTRAINT "PK_a171e6a029d14690a7927f59f41" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "proxy" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "port" character varying NOT NULL,
                "host" character varying NOT NULL,
                "login" character varying NOT NULL,
                "password" character varying NOT NULL,
                "is_active" boolean NOT NULL DEFAULT true,
                CONSTRAINT "PK_581edf779fc90b8d2687c658276" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_2e53e36c9f74a104b0c3906fe8" ON "proxy" ("port", "host")
        `);
    await queryRunner.query(`
            CREATE TABLE "fetch_history" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "is_success" boolean NOT NULL DEFAULT true,
                "url" character varying NOT NULL,
                "headers" jsonb,
                "body" jsonb,
                CONSTRAINT "PK_b9009429125e9ae9e6bb926db78" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            ALTER TABLE "user_agent_counter"
            ADD CONSTRAINT "FK_9ecb4dc2a2c6b26e9cef339af3c" FOREIGN KEY ("user_agent_id") REFERENCES "user_agent"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "container_routing"
            ADD CONSTRAINT "FK_4b2de55e5c1e3996efaf2b34951" FOREIGN KEY ("container_routing_type_id") REFERENCES "container_routing_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "container_routing"
            ADD CONSTRAINT "FK_748ccea9a0a4c2db50bf1bc4822" FOREIGN KEY ("location_id") REFERENCES "location"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "container_routing"
            ADD CONSTRAINT "FK_3eee81815c661b83e514bf726ec" FOREIGN KEY ("container_id") REFERENCES "container"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "container_routing"
            ADD CONSTRAINT "FK_3f8ea07218b0badfbf7184f817f" FOREIGN KEY ("container_time_indicator_type_id") REFERENCES "container_time_indicator_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "container"
            ADD CONSTRAINT "FK_8341fcbef428c89a01345294a20" FOREIGN KEY ("task_id") REFERENCES "task"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "task"
            ADD CONSTRAINT "FK_8988df3c20ed23453438fe68d83" FOREIGN KEY ("task_type_id") REFERENCES "task_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "fetch_error"
            ADD CONSTRAINT "FK_ee55e6b568eb350a31c89254da7" FOREIGN KEY ("fetch_history_id") REFERENCES "fetch_history"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE "fetch_error" DROP CONSTRAINT "FK_ee55e6b568eb350a31c89254da7"
        `);
    await queryRunner.query(`
            ALTER TABLE "task" DROP CONSTRAINT "FK_8988df3c20ed23453438fe68d83"
        `);
    await queryRunner.query(`
            ALTER TABLE "container" DROP CONSTRAINT "FK_8341fcbef428c89a01345294a20"
        `);
    await queryRunner.query(`
            ALTER TABLE "container_routing" DROP CONSTRAINT "FK_3f8ea07218b0badfbf7184f817f"
        `);
    await queryRunner.query(`
            ALTER TABLE "container_routing" DROP CONSTRAINT "FK_3eee81815c661b83e514bf726ec"
        `);
    await queryRunner.query(`
            ALTER TABLE "container_routing" DROP CONSTRAINT "FK_748ccea9a0a4c2db50bf1bc4822"
        `);
    await queryRunner.query(`
            ALTER TABLE "container_routing" DROP CONSTRAINT "FK_4b2de55e5c1e3996efaf2b34951"
        `);
    await queryRunner.query(`
            ALTER TABLE "user_agent_counter" DROP CONSTRAINT "FK_9ecb4dc2a2c6b26e9cef339af3c"
        `);
    await queryRunner.query(`
            DROP TABLE "fetch_history"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_2e53e36c9f74a104b0c3906fe8"
        `);
    await queryRunner.query(`
            DROP TABLE "proxy"
        `);
    await queryRunner.query(`
            DROP TABLE "fetch_error"
        `);
    await queryRunner.query(`
            DROP TABLE "task"
        `);
    await queryRunner.query(`
            DROP TABLE "container"
        `);
    await queryRunner.query(`
            DROP TABLE "container_routing"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_8bd3c4e6446f56e9f5b6d681c6"
        `);
    await queryRunner.query(`
            DROP TABLE "container_time_indicator_type"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_b89f206b0d53c76751f3591090"
        `);
    await queryRunner.query(`
            DROP TABLE "container_routing_type"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_f0336eb8ccdf8306e270d400cf"
        `);
    await queryRunner.query(`
            DROP TABLE "location"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_fee9f69693301e67ac175d4a81"
        `);
    await queryRunner.query(`
            DROP TABLE "task_type"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_78a916df40e02a9deb1c4b75ed"
        `);
    await queryRunner.query(`
            DROP TABLE "user"
        `);
    await queryRunner.query(`
            DROP TABLE "user_agent_counter"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_b6974afe2d634aacadaced24cf"
        `);
    await queryRunner.query(`
            DROP TABLE "user_agent"
        `);
  }
}
