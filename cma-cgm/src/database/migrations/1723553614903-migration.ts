import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1723553614903 implements MigrationInterface {
  name = 'Migration1723553614903';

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
            CREATE TABLE "container" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "tracking_number" character varying NOT NULL,
                "task_id" integer,
                CONSTRAINT "PK_74656f796df3346fa6ec89fa727" PRIMARY KEY ("id")
            )
        `);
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
            CREATE TABLE "event_type" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "value" character varying NOT NULL,
                CONSTRAINT "PK_d968f34984d7d85d96f782872fe" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_6bce94717b9612f0f1ec879d3f" ON "event_type" ("value")
        `);
    await queryRunner.query(`
            CREATE TABLE "shipment_location_type" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "value" character varying NOT NULL,
                CONSTRAINT "PK_afdf86fa9cd8b23b76f54458ef1" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_5926579901373bc46cc3539fd2" ON "shipment_location_type" ("value")
        `);
    await queryRunner.query(`
            CREATE TABLE "transportation_phase" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "value" character varying NOT NULL,
                CONSTRAINT "PK_29f3843647cc528486fd797343b" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_c42ec5072e121aa79475b958df" ON "transportation_phase" ("value")
        `);
    await queryRunner.query(`
            CREATE TABLE "event_classifier" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "value" character varying NOT NULL,
                CONSTRAINT "PK_dc80854067a419569599a211ad9" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_79c01dc41875597be06a3b85ee" ON "event_classifier" ("value")
        `);
    await queryRunner.query(`
            CREATE TABLE "tracking_event" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "date" character varying,
                "container_id" integer,
                "event_status_id" integer,
                "shipment_location_type_id" integer,
                "transportation_phase_id" integer,
                "event_type_id" integer,
                "event_classifier_id" integer,
                CONSTRAINT "PK_83bccdd8f9ff869cc45d04e2ca4" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "transport_mode" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "value" character varying NOT NULL,
                CONSTRAINT "PK_605e6a0e77f258cd8932d8cd056" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_21a3a183e755817e98a391857d" ON "transport_mode" ("value")
        `);
    await queryRunner.query(`
            CREATE TABLE "location" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "name" character varying NOT NULL,
                "code" character varying NOT NULL,
                CONSTRAINT "PK_876d7bdba03c72251ec4c2dc827" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_f0336eb8ccdf8306e270d400cf" ON "location" ("name")
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_bf06047644da794bc1dd880401" ON "location" ("name", "code")
        `);
    await queryRunner.query(`
            CREATE TABLE "transport" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "voyage_number" character varying,
                "transport_call_sequence_number" integer,
                "transport_mode_id" integer,
                "event_id" integer,
                "location_id" integer,
                "vessel_id" integer,
                CONSTRAINT "REL_4dba066597eca8fc3c6c6cb80b" UNIQUE ("event_id"),
                CONSTRAINT "PK_298d9594bee72eca3d7a4032a39" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "vessel" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "name" character varying NOT NULL,
                CONSTRAINT "PK_87cc5d99bd07c65028ddcc9c785" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_671324bf91a27587e30e8a59f1" ON "vessel" ("name")
        `);
    await queryRunner.query(`
            CREATE TABLE "fetch_error" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "error" jsonb,
                "fetch_error_id" integer,
                CONSTRAINT "REL_4ed9d1c3738028d5e499dfb907" UNIQUE ("fetch_error_id"),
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
            ALTER TABLE "task"
            ADD CONSTRAINT "FK_8988df3c20ed23453438fe68d83" FOREIGN KEY ("task_type_id") REFERENCES "task_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "container"
            ADD CONSTRAINT "FK_8341fcbef428c89a01345294a20" FOREIGN KEY ("task_id") REFERENCES "task"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "tracking_event"
            ADD CONSTRAINT "FK_f98605086707738b1ed453da838" FOREIGN KEY ("container_id") REFERENCES "container"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "tracking_event"
            ADD CONSTRAINT "FK_d16626f5f786d47e6596c02b917" FOREIGN KEY ("event_status_id") REFERENCES "event_status"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "tracking_event"
            ADD CONSTRAINT "FK_ec9f529c7786c35c32fcb9b6ebd" FOREIGN KEY ("shipment_location_type_id") REFERENCES "shipment_location_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "tracking_event"
            ADD CONSTRAINT "FK_5461db97b8110d5900e4cc1d679" FOREIGN KEY ("transportation_phase_id") REFERENCES "transportation_phase"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "tracking_event"
            ADD CONSTRAINT "FK_d25321ac3863f78772b9d2f108c" FOREIGN KEY ("event_type_id") REFERENCES "event_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "tracking_event"
            ADD CONSTRAINT "FK_dfaaa1947dc65ea706746a87ff5" FOREIGN KEY ("event_classifier_id") REFERENCES "event_classifier"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "transport"
            ADD CONSTRAINT "FK_fdad1cdd9ef7420b6384cb15991" FOREIGN KEY ("transport_mode_id") REFERENCES "transport_mode"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "transport"
            ADD CONSTRAINT "FK_4dba066597eca8fc3c6c6cb80b7" FOREIGN KEY ("event_id") REFERENCES "tracking_event"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "transport"
            ADD CONSTRAINT "FK_1b7e0af78aee5ace1f69f272284" FOREIGN KEY ("location_id") REFERENCES "location"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "transport"
            ADD CONSTRAINT "FK_18bc1ab7a6feb92e53c1d0dbf6a" FOREIGN KEY ("vessel_id") REFERENCES "vessel"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "fetch_error"
            ADD CONSTRAINT "FK_4ed9d1c3738028d5e499dfb9071" FOREIGN KEY ("fetch_error_id") REFERENCES "fetch_history"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE "fetch_error" DROP CONSTRAINT "FK_4ed9d1c3738028d5e499dfb9071"
        `);
    await queryRunner.query(`
            ALTER TABLE "transport" DROP CONSTRAINT "FK_18bc1ab7a6feb92e53c1d0dbf6a"
        `);
    await queryRunner.query(`
            ALTER TABLE "transport" DROP CONSTRAINT "FK_1b7e0af78aee5ace1f69f272284"
        `);
    await queryRunner.query(`
            ALTER TABLE "transport" DROP CONSTRAINT "FK_4dba066597eca8fc3c6c6cb80b7"
        `);
    await queryRunner.query(`
            ALTER TABLE "transport" DROP CONSTRAINT "FK_fdad1cdd9ef7420b6384cb15991"
        `);
    await queryRunner.query(`
            ALTER TABLE "tracking_event" DROP CONSTRAINT "FK_dfaaa1947dc65ea706746a87ff5"
        `);
    await queryRunner.query(`
            ALTER TABLE "tracking_event" DROP CONSTRAINT "FK_d25321ac3863f78772b9d2f108c"
        `);
    await queryRunner.query(`
            ALTER TABLE "tracking_event" DROP CONSTRAINT "FK_5461db97b8110d5900e4cc1d679"
        `);
    await queryRunner.query(`
            ALTER TABLE "tracking_event" DROP CONSTRAINT "FK_ec9f529c7786c35c32fcb9b6ebd"
        `);
    await queryRunner.query(`
            ALTER TABLE "tracking_event" DROP CONSTRAINT "FK_d16626f5f786d47e6596c02b917"
        `);
    await queryRunner.query(`
            ALTER TABLE "tracking_event" DROP CONSTRAINT "FK_f98605086707738b1ed453da838"
        `);
    await queryRunner.query(`
            ALTER TABLE "container" DROP CONSTRAINT "FK_8341fcbef428c89a01345294a20"
        `);
    await queryRunner.query(`
            ALTER TABLE "task" DROP CONSTRAINT "FK_8988df3c20ed23453438fe68d83"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_2e53e36c9f74a104b0c3906fe8"
        `);
    await queryRunner.query(`
            DROP TABLE "proxy"
        `);
    await queryRunner.query(`
            DROP TABLE "fetch_history"
        `);
    await queryRunner.query(`
            DROP TABLE "fetch_error"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_671324bf91a27587e30e8a59f1"
        `);
    await queryRunner.query(`
            DROP TABLE "vessel"
        `);
    await queryRunner.query(`
            DROP TABLE "transport"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_bf06047644da794bc1dd880401"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_f0336eb8ccdf8306e270d400cf"
        `);
    await queryRunner.query(`
            DROP TABLE "location"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_21a3a183e755817e98a391857d"
        `);
    await queryRunner.query(`
            DROP TABLE "transport_mode"
        `);
    await queryRunner.query(`
            DROP TABLE "tracking_event"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_79c01dc41875597be06a3b85ee"
        `);
    await queryRunner.query(`
            DROP TABLE "event_classifier"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_c42ec5072e121aa79475b958df"
        `);
    await queryRunner.query(`
            DROP TABLE "transportation_phase"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_5926579901373bc46cc3539fd2"
        `);
    await queryRunner.query(`
            DROP TABLE "shipment_location_type"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_6bce94717b9612f0f1ec879d3f"
        `);
    await queryRunner.query(`
            DROP TABLE "event_type"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_fba95d92111cdea1a6f6bbe607"
        `);
    await queryRunner.query(`
            DROP TABLE "event_status"
        `);
    await queryRunner.query(`
            DROP TABLE "container"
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
            DROP INDEX "public"."IDX_b6974afe2d634aacadaced24cf"
        `);
    await queryRunner.query(`
            DROP TABLE "user_agent"
        `);
  }
}
