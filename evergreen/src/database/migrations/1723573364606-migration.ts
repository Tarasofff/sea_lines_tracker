import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1723573364606 implements MigrationInterface {
  name = 'Migration1723573364606';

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
                "reference_id" integer NOT NULL,
                "updated" boolean NOT NULL DEFAULT false,
                "task_type_id" integer,
                CONSTRAINT "PK_fb213f79ee45060ba925ecd576e" PRIMARY KEY ("id")
            );
            COMMENT ON COLUMN "task"."reference_id" IS 'crm deal id'
        `);
    await queryRunner.query(`
            CREATE TABLE "loading_info" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "cutOffDate" character varying,
                "eta" character varying,
                "etd" character varying,
                "issueDate" character varying,
                "booking_id" integer,
                "location_id" integer,
                CONSTRAINT "REL_4a01d82d65db6426e784363f19" UNIQUE ("booking_id"),
                CONSTRAINT "PK_796896ef7876a5fd783080fd344" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "discharge_info" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "eta" character varying,
                "booking_id" integer,
                "location_id" integer,
                CONSTRAINT "REL_ab4fe6a31411ef200a55eb8840" UNIQUE ("booking_id"),
                CONSTRAINT "PK_8f17b2afec81d345446770015c8" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "delivery_info" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "eta" character varying,
                "amend_deadline" character varying,
                "booking_id" integer,
                "location_id" integer,
                CONSTRAINT "REL_affd38150cc62feaf67c306f3d" UNIQUE ("booking_id"),
                CONSTRAINT "PK_7e51a51ae402707415bef51c6d4" PRIMARY KEY ("id")
            )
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
            CREATE TABLE "receipt_info" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "cutOffDate" character varying,
                "booking_id" integer,
                "location_id" integer,
                CONSTRAINT "REL_b96640d47b48b85cc44dd0bcd9" UNIQUE ("booking_id"),
                CONSTRAINT "PK_60176356220d6a63be9ad8c04db" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "booking_status" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "value" character varying NOT NULL,
                CONSTRAINT "PK_f3b521fe4729cfad477690ca29d" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_807c25d8ae9fcafeb1f65707f8" ON "booking_status" ("value")
        `);
    await queryRunner.query(`
            CREATE TABLE "container" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "tracking_number" character varying NOT NULL,
                "size" character varying,
                "estimated_date_of_arrival" character varying,
                "gross_weight" character varying,
                "vgm" character varying,
                "quantity" character varying,
                "measurement" character varying,
                "pick_up_depot_date" character varying,
                "full_id_depot_date" character varying,
                "booking_id" integer,
                CONSTRAINT "PK_74656f796df3346fa6ec89fa727" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "booking" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "tracking_number" character varying,
                "voyage" character varying,
                "stowage_code" character varying,
                "document_number" character varying,
                "task_id" integer,
                "booking_status_id" integer,
                "vessel_id" integer,
                CONSTRAINT "PK_49171efc69702ed84c812f33540" PRIMARY KEY ("id")
            )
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
            ALTER TABLE "task"
            ADD CONSTRAINT "FK_8988df3c20ed23453438fe68d83" FOREIGN KEY ("task_type_id") REFERENCES "task_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "loading_info"
            ADD CONSTRAINT "FK_4a01d82d65db6426e784363f196" FOREIGN KEY ("booking_id") REFERENCES "booking"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "loading_info"
            ADD CONSTRAINT "FK_ddd1275315ce76dc60c797d0632" FOREIGN KEY ("location_id") REFERENCES "location"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "discharge_info"
            ADD CONSTRAINT "FK_ab4fe6a31411ef200a55eb88402" FOREIGN KEY ("booking_id") REFERENCES "booking"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "discharge_info"
            ADD CONSTRAINT "FK_4161e63b6b2d22ef0b800b5a00a" FOREIGN KEY ("location_id") REFERENCES "location"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "delivery_info"
            ADD CONSTRAINT "FK_affd38150cc62feaf67c306f3d6" FOREIGN KEY ("booking_id") REFERENCES "booking"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "delivery_info"
            ADD CONSTRAINT "FK_3f4c287f53e90bc5a558acf0c7c" FOREIGN KEY ("location_id") REFERENCES "location"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "receipt_info"
            ADD CONSTRAINT "FK_b96640d47b48b85cc44dd0bcd9a" FOREIGN KEY ("booking_id") REFERENCES "booking"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "receipt_info"
            ADD CONSTRAINT "FK_03aa86b2fac91034d3dd7bc9ca0" FOREIGN KEY ("location_id") REFERENCES "location"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "container"
            ADD CONSTRAINT "FK_ec044ee679ec3f1a78f86da8979" FOREIGN KEY ("booking_id") REFERENCES "booking"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "booking"
            ADD CONSTRAINT "FK_d6c27fad3f933ced30341c7aa6b" FOREIGN KEY ("task_id") REFERENCES "task"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "booking"
            ADD CONSTRAINT "FK_445aef254e63d069e6afa2d6206" FOREIGN KEY ("booking_status_id") REFERENCES "booking_status"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "booking"
            ADD CONSTRAINT "FK_e8bc1437daf8b8d24d5c3391c48" FOREIGN KEY ("vessel_id") REFERENCES "vessel"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "fetch_error"
            ADD CONSTRAINT "FK_ee55e6b568eb350a31c89254da7" FOREIGN KEY ("fetch_history_id") REFERENCES "fetch_history"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "user_agent_counter"
            ADD CONSTRAINT "FK_9ecb4dc2a2c6b26e9cef339af3c" FOREIGN KEY ("user_agent_id") REFERENCES "user_agent"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE "user_agent_counter" DROP CONSTRAINT "FK_9ecb4dc2a2c6b26e9cef339af3c"
        `);
    await queryRunner.query(`
            ALTER TABLE "fetch_error" DROP CONSTRAINT "FK_ee55e6b568eb350a31c89254da7"
        `);
    await queryRunner.query(`
            ALTER TABLE "booking" DROP CONSTRAINT "FK_e8bc1437daf8b8d24d5c3391c48"
        `);
    await queryRunner.query(`
            ALTER TABLE "booking" DROP CONSTRAINT "FK_445aef254e63d069e6afa2d6206"
        `);
    await queryRunner.query(`
            ALTER TABLE "booking" DROP CONSTRAINT "FK_d6c27fad3f933ced30341c7aa6b"
        `);
    await queryRunner.query(`
            ALTER TABLE "container" DROP CONSTRAINT "FK_ec044ee679ec3f1a78f86da8979"
        `);
    await queryRunner.query(`
            ALTER TABLE "receipt_info" DROP CONSTRAINT "FK_03aa86b2fac91034d3dd7bc9ca0"
        `);
    await queryRunner.query(`
            ALTER TABLE "receipt_info" DROP CONSTRAINT "FK_b96640d47b48b85cc44dd0bcd9a"
        `);
    await queryRunner.query(`
            ALTER TABLE "delivery_info" DROP CONSTRAINT "FK_3f4c287f53e90bc5a558acf0c7c"
        `);
    await queryRunner.query(`
            ALTER TABLE "delivery_info" DROP CONSTRAINT "FK_affd38150cc62feaf67c306f3d6"
        `);
    await queryRunner.query(`
            ALTER TABLE "discharge_info" DROP CONSTRAINT "FK_4161e63b6b2d22ef0b800b5a00a"
        `);
    await queryRunner.query(`
            ALTER TABLE "discharge_info" DROP CONSTRAINT "FK_ab4fe6a31411ef200a55eb88402"
        `);
    await queryRunner.query(`
            ALTER TABLE "loading_info" DROP CONSTRAINT "FK_ddd1275315ce76dc60c797d0632"
        `);
    await queryRunner.query(`
            ALTER TABLE "loading_info" DROP CONSTRAINT "FK_4a01d82d65db6426e784363f196"
        `);
    await queryRunner.query(`
            ALTER TABLE "task" DROP CONSTRAINT "FK_8988df3c20ed23453438fe68d83"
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
            DROP INDEX "public"."IDX_6fd5bca530c8a27d0b075709ad"
        `);
    await queryRunner.query(`
            DROP TABLE "vessel"
        `);
    await queryRunner.query(`
            DROP TABLE "booking"
        `);
    await queryRunner.query(`
            DROP TABLE "container"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_807c25d8ae9fcafeb1f65707f8"
        `);
    await queryRunner.query(`
            DROP TABLE "booking_status"
        `);
    await queryRunner.query(`
            DROP TABLE "receipt_info"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_f0336eb8ccdf8306e270d400cf"
        `);
    await queryRunner.query(`
            DROP TABLE "location"
        `);
    await queryRunner.query(`
            DROP TABLE "delivery_info"
        `);
    await queryRunner.query(`
            DROP TABLE "discharge_info"
        `);
    await queryRunner.query(`
            DROP TABLE "loading_info"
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
