import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1724348376665 implements MigrationInterface {
  name = 'Migration1724348376665';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            CREATE TABLE "control_service_credentials" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "address" character varying NOT NULL,
                "login" character varying NOT NULL,
                "password" character varying NOT NULL,
                "token" character varying,
                CONSTRAINT "PK_f721287e8356a516df7a57033c3" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_d785838a43cfb035a3d8705674" ON "control_service_credentials" ("address")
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
            CREATE TABLE "sea_line_domains" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "value" character varying NOT NULL,
                "is_active" boolean NOT NULL DEFAULT true,
                "bots_id" integer,
                CONSTRAINT "PK_5ed1ed8b45129fd29f010c101fb" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_6c945d38763f260be59c1fc74e" ON "sea_line_domains" ("value")
        `);
    await queryRunner.query(`
            CREATE TABLE "sea_line_pattern_type_lib" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "value" character varying NOT NULL,
                CONSTRAINT "PK_722f4fb358582944ec4c2520ccb" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_b5f69358f32b8c9e69ff04e53f" ON "sea_line_pattern_type_lib" ("value")
        `);
    await queryRunner.query(`
            CREATE TABLE "bot_sea_line_patterns" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "prefix" character varying DEFAULT '',
                "length" integer NOT NULL,
                "sea_line_pattern_type_id" integer,
                "bots_id" integer,
                CONSTRAINT "PK_21c40d47e4647903ef698341f84" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_408c1d11c5fb7bc02f995eeb4f" ON "bot_sea_line_patterns" ("length", "prefix", "bots_id")
        `);
    await queryRunner.query(`
            CREATE TABLE "bots" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "name" character varying NOT NULL,
                "is_active" boolean NOT NULL DEFAULT true,
                CONSTRAINT "PK_8b1b0180229dec2cbfdf5e776e4" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_ee9b63333bc7bab441b91449dc" ON "bots" ("name")
        `);
    await queryRunner.query(`
            CREATE TABLE "bot_credentials" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "address" character varying NOT NULL,
                "login" character varying NOT NULL,
                "password" character varying NOT NULL,
                "token" character varying,
                "bots_id" integer,
                CONSTRAINT "REL_179064ba6a8a35d423ad753210" UNIQUE ("bots_id"),
                CONSTRAINT "PK_7f47541e97e9dc50a8c0d917e56" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "bot_task_response_logs" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "crm_deal_id" integer,
                "arrival_date" character varying,
                "planned_arrival_date" character varying,
                "departure_date" character varying,
                "planned_departure_date" character varying,
                "container_number" character varying,
                "bot_task_id" integer,
                CONSTRAINT "REL_c9333c1843d9cf0decf9950dff" UNIQUE ("bot_task_id"),
                CONSTRAINT "PK_3c0c5c01a374ac3f9c3e5bda5ea" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "bot_task" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated" boolean NOT NULL DEFAULT false,
                "bot_task_id" integer NOT NULL,
                "bot_credentials_id" integer NOT NULL,
                "task_id" integer NOT NULL,
                CONSTRAINT "PK_55ec25f7d78f842f41b247a9a11" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "crm_node_request_logs" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "crm_deal_id" integer,
                "arrival_date" character varying,
                "sea_line_id" integer,
                "planned_arrival_date" character varying,
                "departure_date" character varying,
                "planned_departure_date" character varying,
                "container_number" character varying,
                "is_updated_on_crm" boolean NOT NULL DEFAULT false,
                "task_id" integer,
                CONSTRAINT "PK_f16f22099ccf2bf123864af66ea" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "task" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "crm_deal_id" integer NOT NULL,
                "tracking_number" character varying NOT NULL,
                "is_complete" boolean NOT NULL DEFAULT false,
                "is_sea_line_defined" boolean NOT NULL DEFAULT true,
                "node_credentials_id" integer,
                "task_type_id" integer,
                CONSTRAINT "PK_fb213f79ee45060ba925ecd576e" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "node_credentials" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "uuid" character varying NOT NULL,
                "email" character varying NOT NULL,
                "password" character varying NOT NULL,
                "domain" character varying NOT NULL,
                "is_active" boolean NOT NULL DEFAULT true,
                "token" character varying,
                "control_service_credentials_id" integer,
                CONSTRAINT "PK_8543e034b258db95ac62ec3d823" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_881dbd98ca35f8728feee082df" ON "node_credentials" ("uuid")
        `);
    await queryRunner.query(`
            CREATE TABLE "work_run" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "hour" integer NOT NULL,
                CONSTRAINT "PK_07ad37a0d3a3ddfe2cf522af0de" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "work_logs" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "date" character varying NOT NULL,
                "is_processed" boolean NOT NULL DEFAULT false,
                "node_credentials_id" integer,
                "work_run_id" integer,
                CONSTRAINT "PK_f4f3234af57451baa20576887be" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "fetch_error_logs" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "error" jsonb,
                "fetch_request_logs_id" integer,
                CONSTRAINT "REL_09b7135a48feba785349c1cf10" UNIQUE ("fetch_request_logs_id"),
                CONSTRAINT "PK_acdc9d5657b9968db2a05acee0c" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "fetch_request_logs" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "is_success" boolean NOT NULL DEFAULT false,
                "url" character varying NOT NULL,
                "headers" jsonb,
                "body" jsonb,
                CONSTRAINT "PK_e2490fed2e9af191d1c5ba1227b" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            ALTER TABLE "sea_line_domains"
            ADD CONSTRAINT "FK_17d02252f233fd1323007fcf984" FOREIGN KEY ("bots_id") REFERENCES "bots"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "bot_sea_line_patterns"
            ADD CONSTRAINT "FK_d58128473469952e26693b7bc37" FOREIGN KEY ("sea_line_pattern_type_id") REFERENCES "sea_line_pattern_type_lib"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "bot_sea_line_patterns"
            ADD CONSTRAINT "FK_635cb674fb3e27b83f58fa259b1" FOREIGN KEY ("bots_id") REFERENCES "bots"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "bot_credentials"
            ADD CONSTRAINT "FK_179064ba6a8a35d423ad7532106" FOREIGN KEY ("bots_id") REFERENCES "bots"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "bot_task_response_logs"
            ADD CONSTRAINT "FK_c9333c1843d9cf0decf9950dff4" FOREIGN KEY ("bot_task_id") REFERENCES "bot_task"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "bot_task"
            ADD CONSTRAINT "FK_b56cbfea8980e62e3eaab54b13a" FOREIGN KEY ("bot_credentials_id") REFERENCES "bot_credentials"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "bot_task"
            ADD CONSTRAINT "FK_c7565e9871cfdb7f9582a04a89c" FOREIGN KEY ("task_id") REFERENCES "task"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "crm_node_request_logs"
            ADD CONSTRAINT "FK_bcf7634c97b87a7b869a7d9a5f2" FOREIGN KEY ("task_id") REFERENCES "task"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "task"
            ADD CONSTRAINT "FK_634addfba5954e2d5c5912fc63c" FOREIGN KEY ("node_credentials_id") REFERENCES "node_credentials"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "task"
            ADD CONSTRAINT "FK_8988df3c20ed23453438fe68d83" FOREIGN KEY ("task_type_id") REFERENCES "task_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "node_credentials"
            ADD CONSTRAINT "FK_8c31960573307094600d1efd851" FOREIGN KEY ("control_service_credentials_id") REFERENCES "control_service_credentials"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "work_logs"
            ADD CONSTRAINT "FK_e68bc71d75c152a341569500262" FOREIGN KEY ("node_credentials_id") REFERENCES "node_credentials"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "work_logs"
            ADD CONSTRAINT "FK_a9beaa90c8860e6f4378d409f20" FOREIGN KEY ("work_run_id") REFERENCES "work_run"("id") ON DELETE
            SET NULL ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "fetch_error_logs"
            ADD CONSTRAINT "FK_09b7135a48feba785349c1cf104" FOREIGN KEY ("fetch_request_logs_id") REFERENCES "fetch_request_logs"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE "fetch_error_logs" DROP CONSTRAINT "FK_09b7135a48feba785349c1cf104"
        `);
    await queryRunner.query(`
            ALTER TABLE "work_logs" DROP CONSTRAINT "FK_a9beaa90c8860e6f4378d409f20"
        `);
    await queryRunner.query(`
            ALTER TABLE "work_logs" DROP CONSTRAINT "FK_e68bc71d75c152a341569500262"
        `);
    await queryRunner.query(`
            ALTER TABLE "node_credentials" DROP CONSTRAINT "FK_8c31960573307094600d1efd851"
        `);
    await queryRunner.query(`
            ALTER TABLE "task" DROP CONSTRAINT "FK_8988df3c20ed23453438fe68d83"
        `);
    await queryRunner.query(`
            ALTER TABLE "task" DROP CONSTRAINT "FK_634addfba5954e2d5c5912fc63c"
        `);
    await queryRunner.query(`
            ALTER TABLE "crm_node_request_logs" DROP CONSTRAINT "FK_bcf7634c97b87a7b869a7d9a5f2"
        `);
    await queryRunner.query(`
            ALTER TABLE "bot_task" DROP CONSTRAINT "FK_c7565e9871cfdb7f9582a04a89c"
        `);
    await queryRunner.query(`
            ALTER TABLE "bot_task" DROP CONSTRAINT "FK_b56cbfea8980e62e3eaab54b13a"
        `);
    await queryRunner.query(`
            ALTER TABLE "bot_task_response_logs" DROP CONSTRAINT "FK_c9333c1843d9cf0decf9950dff4"
        `);
    await queryRunner.query(`
            ALTER TABLE "bot_credentials" DROP CONSTRAINT "FK_179064ba6a8a35d423ad7532106"
        `);
    await queryRunner.query(`
            ALTER TABLE "bot_sea_line_patterns" DROP CONSTRAINT "FK_635cb674fb3e27b83f58fa259b1"
        `);
    await queryRunner.query(`
            ALTER TABLE "bot_sea_line_patterns" DROP CONSTRAINT "FK_d58128473469952e26693b7bc37"
        `);
    await queryRunner.query(`
            ALTER TABLE "sea_line_domains" DROP CONSTRAINT "FK_17d02252f233fd1323007fcf984"
        `);
    await queryRunner.query(`
            DROP TABLE "fetch_request_logs"
        `);
    await queryRunner.query(`
            DROP TABLE "fetch_error_logs"
        `);
    await queryRunner.query(`
            DROP TABLE "work_logs"
        `);
    await queryRunner.query(`
            DROP TABLE "work_run"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_881dbd98ca35f8728feee082df"
        `);
    await queryRunner.query(`
            DROP TABLE "node_credentials"
        `);
    await queryRunner.query(`
            DROP TABLE "task"
        `);
    await queryRunner.query(`
            DROP TABLE "crm_node_request_logs"
        `);
    await queryRunner.query(`
            DROP TABLE "bot_task"
        `);
    await queryRunner.query(`
            DROP TABLE "bot_task_response_logs"
        `);
    await queryRunner.query(`
            DROP TABLE "bot_credentials"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_ee9b63333bc7bab441b91449dc"
        `);
    await queryRunner.query(`
            DROP TABLE "bots"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_408c1d11c5fb7bc02f995eeb4f"
        `);
    await queryRunner.query(`
            DROP TABLE "bot_sea_line_patterns"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_b5f69358f32b8c9e69ff04e53f"
        `);
    await queryRunner.query(`
            DROP TABLE "sea_line_pattern_type_lib"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_6c945d38763f260be59c1fc74e"
        `);
    await queryRunner.query(`
            DROP TABLE "sea_line_domains"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_fee9f69693301e67ac175d4a81"
        `);
    await queryRunner.query(`
            DROP TABLE "task_type"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_d785838a43cfb035a3d8705674"
        `);
    await queryRunner.query(`
            DROP TABLE "control_service_credentials"
        `);
  }
}
