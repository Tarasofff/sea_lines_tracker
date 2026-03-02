import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1723632488133 implements MigrationInterface {
  name = 'Migration1723632488133';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            CREATE TABLE "role" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "value" character varying NOT NULL,
                CONSTRAINT "PK_b36bcfe02fc8de3c57a8b2391c2" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_98082dbb08817c9801e32dd015" ON "role" ("value")
        `);
    await queryRunner.query(`
            CREATE TABLE "token" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "token" character varying NOT NULL,
                "expires_at" integer,
                "user_id" integer,
                CONSTRAINT "REL_e50ca89d635960fda2ffeb1763" UNIQUE ("user_id"),
                CONSTRAINT "PK_82fae97f905930df5d62a702fc9" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "user" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "username" character varying NOT NULL,
                "password" character varying NOT NULL,
                "roleId" integer,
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
            CREATE TABLE "routing_stage" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "value" character varying NOT NULL,
                CONSTRAINT "PK_c7731d6f3200e50bd78affaacbe" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_58861bbdea1a764d3970d46e7e" ON "routing_stage" ("value")
        `);
    await queryRunner.query(`
            CREATE TABLE "routing_status" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "value" character varying NOT NULL,
                CONSTRAINT "PK_fbc1cb883a963980225a4bb8e6e" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_822fdb2e5e580d61505e386e17" ON "routing_status" ("value")
        `);
    await queryRunner.query(`
            CREATE TABLE "routing_info" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "seq" integer NOT NULL DEFAULT '1',
                "date" character varying,
                "tracking_data_id" integer,
                "routing_stage_id" integer,
                "routing_status_id" integer,
                CONSTRAINT "PK_a28e5073d5f60b63ab93f3ddbe9" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "container" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "tracking_number" character varying NOT NULL,
                "tracking_data_id" integer,
                CONSTRAINT "PK_74656f796df3346fa6ec89fa727" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "tracking_data" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "return_track_no" character varying NOT NULL,
                "task_id" integer,
                CONSTRAINT "REL_9af4e4fdd5c748d26979ebaf25" UNIQUE ("task_id"),
                CONSTRAINT "PK_ba34b1478c973f277e9cf0fb786" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "terminal" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "value" character varying NOT NULL,
                CONSTRAINT "PK_5404f9799fb761bd9b01070356a" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_117f19231bf5cd1e096a006cc6" ON "terminal" ("value")
        `);
    await queryRunner.query(`
            CREATE TABLE "terminal_type" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "value" character varying NOT NULL,
                CONSTRAINT "PK_a48a157d767f785dc1ec54452eb" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_81e1e43f695a8bab3c0a529cbf" ON "terminal_type" ("value")
        `);
    await queryRunner.query(`
            CREATE TABLE "terminal_type_terminal_name" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "terminal_id" integer,
                "terminal_type_id" integer,
                "tracking_data_basic_info_id" integer,
                CONSTRAINT "PK_8e2097176ecf233d5fe78e0c6be" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_cf71f3265f468f92e822db167d" ON "terminal_type_terminal_name" (
                "terminal_id",
                "terminal_type_id",
                "tracking_data_basic_info_id"
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "tracking_data_basic_info" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "vessel_comn" character varying,
                "voyage_code:" character varying,
                "on_board_date:" character varying,
                "tracking_data_id" integer,
                "vessel_id" integer,
                CONSTRAINT "REL_2e9261d7b1141cfaa17a07c075" UNIQUE ("tracking_data_id"),
                CONSTRAINT "PK_af9015571d57ac3e99520c7e467" PRIMARY KEY ("id")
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
                "is_success" boolean NOT NULL DEFAULT true,
                "url" character varying NOT NULL,
                "headers" jsonb,
                "body" jsonb,
                CONSTRAINT "PK_b9009429125e9ae9e6bb926db78" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            ALTER TABLE "token"
            ADD CONSTRAINT "FK_e50ca89d635960fda2ffeb17639" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "user"
            ADD CONSTRAINT "FK_c28e52f758e7bbc53828db92194" FOREIGN KEY ("roleId") REFERENCES "role"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "task"
            ADD CONSTRAINT "FK_8988df3c20ed23453438fe68d83" FOREIGN KEY ("task_type_id") REFERENCES "task_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "routing_info"
            ADD CONSTRAINT "FK_905f7336e17c663c79830f65aa4" FOREIGN KEY ("tracking_data_id") REFERENCES "tracking_data"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "routing_info"
            ADD CONSTRAINT "FK_75dc53a3370fbba4b0eafb831bc" FOREIGN KEY ("routing_stage_id") REFERENCES "routing_stage"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "routing_info"
            ADD CONSTRAINT "FK_e424f2eea42330522df79a620d3" FOREIGN KEY ("routing_status_id") REFERENCES "routing_status"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "container"
            ADD CONSTRAINT "FK_d532148293b9f2ca2e0db9b9904" FOREIGN KEY ("tracking_data_id") REFERENCES "tracking_data"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "tracking_data"
            ADD CONSTRAINT "FK_9af4e4fdd5c748d26979ebaf256" FOREIGN KEY ("task_id") REFERENCES "task"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "terminal_type_terminal_name"
            ADD CONSTRAINT "FK_eb650a048abe6c53dd7c0a8107c" FOREIGN KEY ("terminal_id") REFERENCES "terminal"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "terminal_type_terminal_name"
            ADD CONSTRAINT "FK_c719eb8db98c06d91ef38a7c81e" FOREIGN KEY ("terminal_type_id") REFERENCES "terminal_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "terminal_type_terminal_name"
            ADD CONSTRAINT "FK_61a1145e073a2ee48f6fb49f8b7" FOREIGN KEY ("tracking_data_basic_info_id") REFERENCES "tracking_data_basic_info"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "tracking_data_basic_info"
            ADD CONSTRAINT "FK_2e9261d7b1141cfaa17a07c0759" FOREIGN KEY ("tracking_data_id") REFERENCES "tracking_data"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "tracking_data_basic_info"
            ADD CONSTRAINT "FK_afa936d34885bf1fab917496a9d" FOREIGN KEY ("vessel_id") REFERENCES "vessel"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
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
            ALTER TABLE "tracking_data_basic_info" DROP CONSTRAINT "FK_afa936d34885bf1fab917496a9d"
        `);
    await queryRunner.query(`
            ALTER TABLE "tracking_data_basic_info" DROP CONSTRAINT "FK_2e9261d7b1141cfaa17a07c0759"
        `);
    await queryRunner.query(`
            ALTER TABLE "terminal_type_terminal_name" DROP CONSTRAINT "FK_61a1145e073a2ee48f6fb49f8b7"
        `);
    await queryRunner.query(`
            ALTER TABLE "terminal_type_terminal_name" DROP CONSTRAINT "FK_c719eb8db98c06d91ef38a7c81e"
        `);
    await queryRunner.query(`
            ALTER TABLE "terminal_type_terminal_name" DROP CONSTRAINT "FK_eb650a048abe6c53dd7c0a8107c"
        `);
    await queryRunner.query(`
            ALTER TABLE "tracking_data" DROP CONSTRAINT "FK_9af4e4fdd5c748d26979ebaf256"
        `);
    await queryRunner.query(`
            ALTER TABLE "container" DROP CONSTRAINT "FK_d532148293b9f2ca2e0db9b9904"
        `);
    await queryRunner.query(`
            ALTER TABLE "routing_info" DROP CONSTRAINT "FK_e424f2eea42330522df79a620d3"
        `);
    await queryRunner.query(`
            ALTER TABLE "routing_info" DROP CONSTRAINT "FK_75dc53a3370fbba4b0eafb831bc"
        `);
    await queryRunner.query(`
            ALTER TABLE "routing_info" DROP CONSTRAINT "FK_905f7336e17c663c79830f65aa4"
        `);
    await queryRunner.query(`
            ALTER TABLE "task" DROP CONSTRAINT "FK_8988df3c20ed23453438fe68d83"
        `);
    await queryRunner.query(`
            ALTER TABLE "user" DROP CONSTRAINT "FK_c28e52f758e7bbc53828db92194"
        `);
    await queryRunner.query(`
            ALTER TABLE "token" DROP CONSTRAINT "FK_e50ca89d635960fda2ffeb17639"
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
            DROP INDEX "public"."IDX_6fd5bca530c8a27d0b075709ad"
        `);
    await queryRunner.query(`
            DROP TABLE "vessel"
        `);
    await queryRunner.query(`
            DROP TABLE "tracking_data_basic_info"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_cf71f3265f468f92e822db167d"
        `);
    await queryRunner.query(`
            DROP TABLE "terminal_type_terminal_name"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_81e1e43f695a8bab3c0a529cbf"
        `);
    await queryRunner.query(`
            DROP TABLE "terminal_type"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_117f19231bf5cd1e096a006cc6"
        `);
    await queryRunner.query(`
            DROP TABLE "terminal"
        `);
    await queryRunner.query(`
            DROP TABLE "tracking_data"
        `);
    await queryRunner.query(`
            DROP TABLE "container"
        `);
    await queryRunner.query(`
            DROP TABLE "routing_info"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_822fdb2e5e580d61505e386e17"
        `);
    await queryRunner.query(`
            DROP TABLE "routing_status"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_58861bbdea1a764d3970d46e7e"
        `);
    await queryRunner.query(`
            DROP TABLE "routing_stage"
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
            DROP INDEX "public"."IDX_78a916df40e02a9deb1c4b75ed"
        `);
    await queryRunner.query(`
            DROP TABLE "user"
        `);
    await queryRunner.query(`
            DROP TABLE "token"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_98082dbb08817c9801e32dd015"
        `);
    await queryRunner.query(`
            DROP TABLE "role"
        `);
  }
}
