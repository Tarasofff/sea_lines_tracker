import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1723555226489 implements MigrationInterface {
  name = 'Migration1723555226489';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            CREATE TABLE "user" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "username" character varying NOT NULL,
                "password" character varying NOT NULL,
                CONSTRAINT "PK_cace4a159ff9f2512dd42373760" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_78a916df40e02a9deb1c4b75ed" ON "user" ("username")
        `);
    await queryRunner.query(`
            CREATE TABLE "container" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "container_number" character varying NOT NULL,
                "status" character varying,
                "type" character varying,
                "location" character varying,
                "seal_number" character varying,
                "transportation" character varying,
                "date" character varying,
                "estimated_arrival_date" character varying,
                "booking_id" integer,
                "task_id" integer,
                CONSTRAINT "REL_8341fcbef428c89a01345294a2" UNIQUE ("task_id"),
                CONSTRAINT "PK_74656f796df3346fa6ec89fa727" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "schedule" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "actual_shipping_date" character varying,
                "actual_discharge_date" character varying,
                "actual_departure_date" character varying,
                "actual_arrival_date" character varying,
                "estimated_arrival_date" character varying,
                "expected_date_of_departure" character varying,
                "port_of_discharge" character varying,
                "port_of_loading" character varying,
                "vessel" character varying NOT NULL,
                "location" character varying,
                "service" character varying,
                "trans_type" character varying,
                "voyage" character varying,
                "booking_id" integer,
                CONSTRAINT "PK_1c05e42aec7371641193e180046" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "booking" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "booking_number" character varying NOT NULL,
                "vessel" character varying,
                "voyage" character varying,
                "port_of_loading" character varying,
                "port_of_destination" character varying,
                "expected_date" character varying,
                "tracking_group_reference_code" character varying,
                "task_id" integer,
                CONSTRAINT "REL_d6c27fad3f933ced30341c7aa6" UNIQUE ("task_id"),
                CONSTRAINT "PK_49171efc69702ed84c812f33540" PRIMARY KEY ("id")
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
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "tracking_number" character varying NOT NULL,
                "reference_id" integer NOT NULL,
                "updated" boolean NOT NULL DEFAULT false,
                "task_type_id" integer,
                CONSTRAINT "PK_fb213f79ee45060ba925ecd576e" PRIMARY KEY ("id")
            );
            COMMENT ON COLUMN "task"."reference_id" IS 'crm deal id'
        `);
    await queryRunner.query(`
            CREATE TABLE "proxy" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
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
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "error" jsonb,
                "fetch_history_id" integer,
                CONSTRAINT "REL_ee55e6b568eb350a31c89254da" UNIQUE ("fetch_history_id"),
                CONSTRAINT "PK_a171e6a029d14690a7927f59f41" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "fetch_history" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "is_success" boolean NOT NULL DEFAULT true,
                "url" character varying NOT NULL,
                "headers" jsonb,
                "body" jsonb,
                CONSTRAINT "PK_b9009429125e9ae9e6bb926db78" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            ALTER TABLE "container"
            ADD CONSTRAINT "FK_ec044ee679ec3f1a78f86da8979" FOREIGN KEY ("booking_id") REFERENCES "booking"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "container"
            ADD CONSTRAINT "FK_8341fcbef428c89a01345294a20" FOREIGN KEY ("task_id") REFERENCES "task"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "schedule"
            ADD CONSTRAINT "FK_3504df281784f6e22bb4761afbb" FOREIGN KEY ("booking_id") REFERENCES "booking"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "booking"
            ADD CONSTRAINT "FK_d6c27fad3f933ced30341c7aa6b" FOREIGN KEY ("task_id") REFERENCES "task"("id") ON DELETE CASCADE ON UPDATE NO ACTION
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
            ALTER TABLE "booking" DROP CONSTRAINT "FK_d6c27fad3f933ced30341c7aa6b"
        `);
    await queryRunner.query(`
            ALTER TABLE "schedule" DROP CONSTRAINT "FK_3504df281784f6e22bb4761afbb"
        `);
    await queryRunner.query(`
            ALTER TABLE "container" DROP CONSTRAINT "FK_8341fcbef428c89a01345294a20"
        `);
    await queryRunner.query(`
            ALTER TABLE "container" DROP CONSTRAINT "FK_ec044ee679ec3f1a78f86da8979"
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
            DROP TABLE "task"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_fee9f69693301e67ac175d4a81"
        `);
    await queryRunner.query(`
            DROP TABLE "task_type"
        `);
    await queryRunner.query(`
            DROP TABLE "booking"
        `);
    await queryRunner.query(`
            DROP TABLE "schedule"
        `);
    await queryRunner.query(`
            DROP TABLE "container"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_78a916df40e02a9deb1c4b75ed"
        `);
    await queryRunner.query(`
            DROP TABLE "user"
        `);
  }
}
