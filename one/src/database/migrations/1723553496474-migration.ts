import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1723553496474 implements MigrationInterface {
  name = 'Migration1723553496474';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            CREATE TABLE "event_status" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "value" character varying NOT NULL,
                CONSTRAINT "PK_59625166a3db9a45c511ac91718" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_fba95d92111cdea1a6f6bbe607" ON "event_status" ("value")
        `);
    await queryRunner.query(`
            CREATE TABLE "location" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "value" character varying NOT NULL,
                CONSTRAINT "PK_876d7bdba03c72251ec4c2dc827" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_c948337bcbe7e8104d4d5f3d7c" ON "location" ("value")
        `);
    await queryRunner.query(`
            CREATE TABLE "vessel" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "value" character varying NOT NULL,
                CONSTRAINT "PK_87cc5d99bd07c65028ddcc9c785" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_6fd5bca530c8a27d0b075709ad" ON "vessel" ("value")
        `);
    await queryRunner.query(`
            CREATE TABLE "cargo_tracking_status" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "value" character varying NOT NULL,
                CONSTRAINT "PK_55a2ef5e6f1219a684d6cade80c" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "container" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "tracking_number" character varying NOT NULL,
                "size" character varying,
                "weight" character varying,
                "cop_no" character varying,
                "seal_no" character varying,
                "cargo_tracking_id" integer,
                CONSTRAINT "PK_74656f796df3346fa6ec89fa727" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "task_type" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "value" character varying NOT NULL,
                CONSTRAINT "PK_a0669bd34078f33604ec209dab1" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_fee9f69693301e67ac175d4a81" ON "task_type" ("value")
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
            CREATE TABLE "cargo_tracking" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "tracking_number" character varying NOT NULL,
                "bill_of_lading" character varying,
                "task_id" integer,
                CONSTRAINT "REL_421b606776ad38d1158907d81f" UNIQUE ("task_id"),
                CONSTRAINT "PK_c13ce9511ec3efdfcb971300603" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "cargo_tracking_details" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "date" character varying,
                "step" integer NOT NULL,
                "voyage" character varying,
                "event_status_id" integer,
                "location_id" integer,
                "yard_id" integer,
                "vessel_id" integer,
                "cargo_tracking_status_id" integer,
                "cargo_tracking_id" integer,
                CONSTRAINT "PK_1571dc38aa04367b41ebf9c7b97" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "yard" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "value" character varying NOT NULL,
                CONSTRAINT "PK_ebc010d87eafc4ba78bf4f6cd07" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_a1fae3e78cb4168c3b4bf4b6cf" ON "yard" ("value")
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
            CREATE TABLE "fetch_history" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "isSuccess" boolean NOT NULL DEFAULT true,
                "url" character varying NOT NULL,
                "headers" jsonb,
                "body" jsonb,
                CONSTRAINT "PK_b9009429125e9ae9e6bb926db78" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            ALTER TABLE "container"
            ADD CONSTRAINT "FK_dbbb8c95b47beba7f0fa5ff29bd" FOREIGN KEY ("cargo_tracking_id") REFERENCES "cargo_tracking"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "task"
            ADD CONSTRAINT "FK_8988df3c20ed23453438fe68d83" FOREIGN KEY ("task_type_id") REFERENCES "task_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "cargo_tracking"
            ADD CONSTRAINT "FK_421b606776ad38d1158907d81fa" FOREIGN KEY ("task_id") REFERENCES "task"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "cargo_tracking_details"
            ADD CONSTRAINT "FK_a58c1e7cbfd9d88da0d2fdc17c6" FOREIGN KEY ("event_status_id") REFERENCES "event_status"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "cargo_tracking_details"
            ADD CONSTRAINT "FK_0c6fe351d0d0f03120559c422ce" FOREIGN KEY ("location_id") REFERENCES "location"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "cargo_tracking_details"
            ADD CONSTRAINT "FK_abb5265c5b85e6ddb8970c27e9e" FOREIGN KEY ("yard_id") REFERENCES "yard"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "cargo_tracking_details"
            ADD CONSTRAINT "FK_4e595c008766fc3c2ec19b46cb3" FOREIGN KEY ("vessel_id") REFERENCES "vessel"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "cargo_tracking_details"
            ADD CONSTRAINT "FK_2691a2cc13f730fa06703d81c3c" FOREIGN KEY ("cargo_tracking_status_id") REFERENCES "cargo_tracking_status"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "cargo_tracking_details"
            ADD CONSTRAINT "FK_b1688e00433c3ce68408af99918" FOREIGN KEY ("cargo_tracking_id") REFERENCES "cargo_tracking"("id") ON DELETE CASCADE ON UPDATE NO ACTION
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
            ALTER TABLE "cargo_tracking_details" DROP CONSTRAINT "FK_b1688e00433c3ce68408af99918"
        `);
    await queryRunner.query(`
            ALTER TABLE "cargo_tracking_details" DROP CONSTRAINT "FK_2691a2cc13f730fa06703d81c3c"
        `);
    await queryRunner.query(`
            ALTER TABLE "cargo_tracking_details" DROP CONSTRAINT "FK_4e595c008766fc3c2ec19b46cb3"
        `);
    await queryRunner.query(`
            ALTER TABLE "cargo_tracking_details" DROP CONSTRAINT "FK_abb5265c5b85e6ddb8970c27e9e"
        `);
    await queryRunner.query(`
            ALTER TABLE "cargo_tracking_details" DROP CONSTRAINT "FK_0c6fe351d0d0f03120559c422ce"
        `);
    await queryRunner.query(`
            ALTER TABLE "cargo_tracking_details" DROP CONSTRAINT "FK_a58c1e7cbfd9d88da0d2fdc17c6"
        `);
    await queryRunner.query(`
            ALTER TABLE "cargo_tracking" DROP CONSTRAINT "FK_421b606776ad38d1158907d81fa"
        `);
    await queryRunner.query(`
            ALTER TABLE "task" DROP CONSTRAINT "FK_8988df3c20ed23453438fe68d83"
        `);
    await queryRunner.query(`
            ALTER TABLE "container" DROP CONSTRAINT "FK_dbbb8c95b47beba7f0fa5ff29bd"
        `);
    await queryRunner.query(`
            DROP TABLE "fetch_history"
        `);
    await queryRunner.query(`
            DROP TABLE "fetch_error"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_2e53e36c9f74a104b0c3906fe8"
        `);
    await queryRunner.query(`
            DROP TABLE "proxy"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_78a916df40e02a9deb1c4b75ed"
        `);
    await queryRunner.query(`
            DROP TABLE "user"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_a1fae3e78cb4168c3b4bf4b6cf"
        `);
    await queryRunner.query(`
            DROP TABLE "yard"
        `);
    await queryRunner.query(`
            DROP TABLE "cargo_tracking_details"
        `);
    await queryRunner.query(`
            DROP TABLE "cargo_tracking"
        `);
    await queryRunner.query(`
            DROP TABLE "task"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_fee9f69693301e67ac175d4a81"
        `);
    await queryRunner.query(`
            DROP TABLE "task_type"
        `);
    await queryRunner.query(`
            DROP TABLE "container"
        `);
    await queryRunner.query(`
            DROP TABLE "cargo_tracking_status"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_6fd5bca530c8a27d0b075709ad"
        `);
    await queryRunner.query(`
            DROP TABLE "vessel"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_c948337bcbe7e8104d4d5f3d7c"
        `);
    await queryRunner.query(`
            DROP TABLE "location"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_fba95d92111cdea1a6f6bbe607"
        `);
    await queryRunner.query(`
            DROP TABLE "event_status"
        `);
  }
}
