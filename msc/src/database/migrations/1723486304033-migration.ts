import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1723486304033 implements MigrationInterface {
  name = 'Migration1723486304033';

  public async up(queryRunner: QueryRunner): Promise<void> {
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
            CREATE TABLE "task" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "tracking_number" character varying NOT NULL,
                "reference_id" character varying NOT NULL,
                "updated" boolean NOT NULL DEFAULT false,
                "task_type_id" integer,
                CONSTRAINT "PK_fb213f79ee45060ba925ecd576e" PRIMARY KEY ("id")
            );
            COMMENT ON COLUMN "task"."reference_id" IS 'crm deal id'
        `);
    await queryRunner.query(`
            CREATE TABLE "booking" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "booking_number" character varying NOT NULL,
                "task_id" integer,
                CONSTRAINT "REL_d6c27fad3f933ced30341c7aa6" UNIQUE ("task_id"),
                CONSTRAINT "PK_49171efc69702ed84c812f33540" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "intermediary_port_calls" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "location_name" character varying,
                "country" character varying,
                "estimated_departure_time" character varying,
                "estimated_arrival_time" character varying,
                "event_id" integer,
                CONSTRAINT "PK_9b8a1228346aef48342e1258a5a" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "event" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "date" character varying NOT NULL,
                "location" character varying,
                "description" character varying NOT NULL,
                "container_id" integer,
                CONSTRAINT "PK_30c2f3bbaf6d34a55f8ae6e4614" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "container" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "container_number" character varying NOT NULL,
                "port_of_delivery_eta_date" character varying,
                "container_type" character varying,
                "latest_move" character varying,
                "bill_of_lading_id" integer,
                CONSTRAINT "PK_74656f796df3346fa6ec89fa727" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "bill_of_lading" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "bill_of_lading_number" character varying,
                "shipped_from" character varying,
                "shipped_to" character varying,
                "port_of_load" character varying,
                "port_of_discharge" character varying,
                "final_port_of_delivery_eta_date" character varying,
                "booking_id" integer,
                "task_id" integer,
                CONSTRAINT "REL_4bde006161540033e27f0af533" UNIQUE ("task_id"),
                CONSTRAINT "PK_27a9a050afe5bc47587c9f8d26b" PRIMARY KEY ("id")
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
            ALTER TABLE "task"
            ADD CONSTRAINT "FK_8988df3c20ed23453438fe68d83" FOREIGN KEY ("task_type_id") REFERENCES "task_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "booking"
            ADD CONSTRAINT "FK_d6c27fad3f933ced30341c7aa6b" FOREIGN KEY ("task_id") REFERENCES "task"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "intermediary_port_calls"
            ADD CONSTRAINT "FK_0ddbab9bb2976cc9ba755aa0938" FOREIGN KEY ("event_id") REFERENCES "event"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "event"
            ADD CONSTRAINT "FK_9ed1496a6c428a5c80ae96cfbe4" FOREIGN KEY ("container_id") REFERENCES "container"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "container"
            ADD CONSTRAINT "FK_4f68a576bbdff4b076af0edfb69" FOREIGN KEY ("bill_of_lading_id") REFERENCES "bill_of_lading"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "bill_of_lading"
            ADD CONSTRAINT "FK_3b4e925f7604378f7524d21860e" FOREIGN KEY ("booking_id") REFERENCES "booking"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "bill_of_lading"
            ADD CONSTRAINT "FK_4bde006161540033e27f0af5335" FOREIGN KEY ("task_id") REFERENCES "task"("id") ON DELETE CASCADE ON UPDATE NO ACTION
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
            ALTER TABLE "bill_of_lading" DROP CONSTRAINT "FK_4bde006161540033e27f0af5335"
        `);
    await queryRunner.query(`
            ALTER TABLE "bill_of_lading" DROP CONSTRAINT "FK_3b4e925f7604378f7524d21860e"
        `);
    await queryRunner.query(`
            ALTER TABLE "container" DROP CONSTRAINT "FK_4f68a576bbdff4b076af0edfb69"
        `);
    await queryRunner.query(`
            ALTER TABLE "event" DROP CONSTRAINT "FK_9ed1496a6c428a5c80ae96cfbe4"
        `);
    await queryRunner.query(`
            ALTER TABLE "intermediary_port_calls" DROP CONSTRAINT "FK_0ddbab9bb2976cc9ba755aa0938"
        `);
    await queryRunner.query(`
            ALTER TABLE "booking" DROP CONSTRAINT "FK_d6c27fad3f933ced30341c7aa6b"
        `);
    await queryRunner.query(`
            ALTER TABLE "task" DROP CONSTRAINT "FK_8988df3c20ed23453438fe68d83"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_78a916df40e02a9deb1c4b75ed"
        `);
    await queryRunner.query(`
            DROP TABLE "user"
        `);
    await queryRunner.query(`
            DROP TABLE "fetch_error"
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
            DROP TABLE "bill_of_lading"
        `);
    await queryRunner.query(`
            DROP TABLE "container"
        `);
    await queryRunner.query(`
            DROP TABLE "event"
        `);
    await queryRunner.query(`
            DROP TABLE "intermediary_port_calls"
        `);
    await queryRunner.query(`
            DROP TABLE "booking"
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
  }
}
