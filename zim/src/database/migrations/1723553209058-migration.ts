import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1723553209058 implements MigrationInterface {
  name = 'Migration1723553209058';

  public async up(queryRunner: QueryRunner): Promise<void> {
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
            CREATE TABLE "country" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "name" character varying NOT NULL,
                CONSTRAINT "PK_bf6e37c231c4f4ea56dcd887269" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_2c5aa339240c0c3ae97fcc9dc4" ON "country" ("name")
        `);
    await queryRunner.query(`
            CREATE TABLE "bl_route_legs" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "actual_arrival_date_tz" character varying,
                "arrival_date_tz" character varying,
                "sailing_date_tz" character varying,
                "voyage" character varying,
                "cargo_tracking_id" integer,
                "vessel_id" integer,
                CONSTRAINT "PK_1d485c1bf65fd2da730304082d1" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "port_type" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "value" character varying NOT NULL,
                CONSTRAINT "PK_327a8f5d0bfcba224547bfd0d0b" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_dbb90812877f2e18919120a1da" ON "port_type" ("value")
        `);
    await queryRunner.query(`
            CREATE TABLE "bl_route_delivery_type" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "value" character varying NOT NULL,
                CONSTRAINT "PK_d73da60d076321131b9f1e5ad0c" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_db84873d36b86acfe3dbf36421" ON "bl_route_delivery_type" ("value")
        `);
    await queryRunner.query(`
            CREATE TABLE "bl_route_delivery_info" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "bl_route_legs_id" integer,
                "port_id" integer,
                "port_type_id" integer,
                "bl_route_delivery_type_id" integer,
                CONSTRAINT "PK_b780932f9cc320a4227b05e6564" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "port" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "name" character varying NOT NULL,
                "country_id" integer,
                CONSTRAINT "PK_78381adf2d2b42b2d4e4db5ffc0" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_9b2099bc798c5ea4ce373f8f1e" ON "port" ("name", "country_id")
        `);
    await queryRunner.query(`
            CREATE TABLE "container_type" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "value" character varying NOT NULL,
                CONSTRAINT "PK_2a5759779c91b017b959074867b" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_36032fbd3cb0473a27b0c5c3f6" ON "container_type" ("value")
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
            CREATE TABLE "cargo_tracking" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "final_eta_date" character varying,
                "agreed_eta_date" character varying,
                "task_id" integer,
                CONSTRAINT "REL_421b606776ad38d1158907d81f" UNIQUE ("task_id"),
                CONSTRAINT "PK_c13ce9511ec3efdfcb971300603" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "container" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "tracking_number" character varying NOT NULL,
                "container_type_id" integer,
                "cargo_tracking_id" integer,
                CONSTRAINT "PK_74656f796df3346fa6ec89fa727" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "routing_details" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "date" character varying,
                "voyage" character varying,
                "container_id" integer,
                "routing_status_id" integer,
                "vessel_id" integer,
                "port_id" integer,
                CONSTRAINT "PK_6071a7ee52f069f574f5366093b" PRIMARY KEY ("id")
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
            CREATE TABLE "cookie" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "dtCookie" text,
                "_abck" text,
                "ak_bmsc" text,
                "bm_sz" text,
                "bm_sv" text,
                "device_id" integer,
                CONSTRAINT "REL_9678dc4bb89042d4fc9ecec3b2" UNIQUE ("device_id"),
                CONSTRAINT "PK_e1d2e9b6a7d7d3b1213deedbd51" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "device_build_version" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "release" character varying NOT NULL,
                "codename" character varying NOT NULL,
                "incremental" character varying NOT NULL,
                "sdk_int" integer NOT NULL,
                "device_build_id" integer,
                CONSTRAINT "REL_391f75017b656588b4f479eb7a" UNIQUE ("device_build_id"),
                CONSTRAINT "PK_51121d08a1dcd48fc33cf9846cf" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "device_build" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "manufacturer" character varying NOT NULL,
                "hardware" character varying NOT NULL,
                "model" character varying NOT NULL,
                "bootloader" character varying NOT NULL,
                "product" character varying NOT NULL,
                "tags" character varying NOT NULL,
                "type" character varying NOT NULL,
                "user" character varying NOT NULL,
                "display" character varying NOT NULL,
                "board" character varying NOT NULL,
                "brand" character varying NOT NULL,
                "device" character varying NOT NULL,
                "fingerprint" character varying NOT NULL,
                "host" character varying NOT NULL,
                "identifier" character varying NOT NULL,
                "device_id" integer,
                CONSTRAINT "REL_2d4cbe20043e397c99513f29db" UNIQUE ("device_id"),
                CONSTRAINT "PK_fe3e67cdfdf14ea5fdbcaf8970e" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "device_screen" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "height_pixels" double precision,
                "width_pixels" double precision,
                "density" double precision,
                "xdpi" double precision,
                "ydpi" double precision,
                "density_dpi" double precision,
                "scaled_density" double precision,
                "device_id" integer,
                CONSTRAINT "REL_69a6de7c29020fb741d5034e19" UNIQUE ("device_id"),
                CONSTRAINT "PK_63c4967e51dc822f7280539cd37" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "device_perf_bench" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "value" text NOT NULL,
                "device_id" integer,
                CONSTRAINT "PK_5b7ecafba11b458a4360f592e12" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "device_sensor" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "delay" double precision NOT NULL,
                "accuracy" double precision NOT NULL,
                "type" double precision NOT NULL,
                "x" double precision NOT NULL,
                "y" double precision NOT NULL,
                "z" double precision NOT NULL,
                "device_id" integer,
                CONSTRAINT "PK_d02db8e25ff2c698fcd3adb54fb" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "device_fingerprint" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "oid" character varying NOT NULL,
                "device_identifier" character varying NOT NULL,
                "crypto_perf_bench" text NOT NULL,
                "usage_limit" integer NOT NULL,
                "in_use" boolean NOT NULL DEFAULT false,
                CONSTRAINT "PK_cf2a26b6c544f89ff65b6227112" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_9225be4e9631e7dc0498c27ea0" ON "device_fingerprint" ("oid")
        `);
    await queryRunner.query(`
            CREATE TABLE "device_sensor_status" (
                "id" SERIAL NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "type_gravity" boolean NOT NULL,
                "type_accelerometer" boolean NOT NULL,
                "type_magnetic_field" boolean NOT NULL,
                "type_gyroscope" boolean NOT NULL,
                "device_id" integer,
                CONSTRAINT "REL_132d7e787bb0857a8c6a943a96" UNIQUE ("device_id"),
                CONSTRAINT "PK_8f9ab6d41ec7c5f9323c093e1bd" PRIMARY KEY ("id")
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
            ALTER TABLE "bl_route_legs"
            ADD CONSTRAINT "FK_a46baae62463da804c3a015b500" FOREIGN KEY ("cargo_tracking_id") REFERENCES "cargo_tracking"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "bl_route_legs"
            ADD CONSTRAINT "FK_ec12b2b8fd367455d46ce630583" FOREIGN KEY ("vessel_id") REFERENCES "vessel"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "bl_route_delivery_info"
            ADD CONSTRAINT "FK_3a4e2ffaa15cbabdc63ed4f4361" FOREIGN KEY ("bl_route_legs_id") REFERENCES "bl_route_legs"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "bl_route_delivery_info"
            ADD CONSTRAINT "FK_36e7cea564f6c5cd99bdca9dca7" FOREIGN KEY ("port_id") REFERENCES "port"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "bl_route_delivery_info"
            ADD CONSTRAINT "FK_3c0a955e56985374d50931424f7" FOREIGN KEY ("port_type_id") REFERENCES "port_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "bl_route_delivery_info"
            ADD CONSTRAINT "FK_3864b71953e85a425e050fe20bc" FOREIGN KEY ("bl_route_delivery_type_id") REFERENCES "bl_route_delivery_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "port"
            ADD CONSTRAINT "FK_38e31c871a3ed1773f39a5dcb8a" FOREIGN KEY ("country_id") REFERENCES "country"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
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
            ALTER TABLE "container"
            ADD CONSTRAINT "FK_5093b3f0f6b00b189cfe6bfa7f1" FOREIGN KEY ("container_type_id") REFERENCES "container_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "container"
            ADD CONSTRAINT "FK_dbbb8c95b47beba7f0fa5ff29bd" FOREIGN KEY ("cargo_tracking_id") REFERENCES "cargo_tracking"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "routing_details"
            ADD CONSTRAINT "FK_e3abf5ec9b487f2e7dc97b8d86a" FOREIGN KEY ("container_id") REFERENCES "container"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "routing_details"
            ADD CONSTRAINT "FK_9a315f2d23f2e2af2287d00d346" FOREIGN KEY ("routing_status_id") REFERENCES "routing_status"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "routing_details"
            ADD CONSTRAINT "FK_d2e6d8dcbb5bb718fbdcb21d2a8" FOREIGN KEY ("vessel_id") REFERENCES "vessel"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "routing_details"
            ADD CONSTRAINT "FK_480efaaea1f954c90620ff2e6ee" FOREIGN KEY ("port_id") REFERENCES "port"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "cookie"
            ADD CONSTRAINT "FK_9678dc4bb89042d4fc9ecec3b28" FOREIGN KEY ("device_id") REFERENCES "device_fingerprint"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "device_build_version"
            ADD CONSTRAINT "FK_391f75017b656588b4f479eb7a1" FOREIGN KEY ("device_build_id") REFERENCES "device_build"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "device_build"
            ADD CONSTRAINT "FK_2d4cbe20043e397c99513f29db7" FOREIGN KEY ("device_id") REFERENCES "device_fingerprint"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "device_screen"
            ADD CONSTRAINT "FK_69a6de7c29020fb741d5034e191" FOREIGN KEY ("device_id") REFERENCES "device_fingerprint"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "device_perf_bench"
            ADD CONSTRAINT "FK_dcf011fdf3ed835f92a445a81c9" FOREIGN KEY ("device_id") REFERENCES "device_fingerprint"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "device_sensor"
            ADD CONSTRAINT "FK_03e9bdd20e30842f6e6c1a3157a" FOREIGN KEY ("device_id") REFERENCES "device_fingerprint"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "device_sensor_status"
            ADD CONSTRAINT "FK_132d7e787bb0857a8c6a943a96d" FOREIGN KEY ("device_id") REFERENCES "device_fingerprint"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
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
            ALTER TABLE "device_sensor_status" DROP CONSTRAINT "FK_132d7e787bb0857a8c6a943a96d"
        `);
    await queryRunner.query(`
            ALTER TABLE "device_sensor" DROP CONSTRAINT "FK_03e9bdd20e30842f6e6c1a3157a"
        `);
    await queryRunner.query(`
            ALTER TABLE "device_perf_bench" DROP CONSTRAINT "FK_dcf011fdf3ed835f92a445a81c9"
        `);
    await queryRunner.query(`
            ALTER TABLE "device_screen" DROP CONSTRAINT "FK_69a6de7c29020fb741d5034e191"
        `);
    await queryRunner.query(`
            ALTER TABLE "device_build" DROP CONSTRAINT "FK_2d4cbe20043e397c99513f29db7"
        `);
    await queryRunner.query(`
            ALTER TABLE "device_build_version" DROP CONSTRAINT "FK_391f75017b656588b4f479eb7a1"
        `);
    await queryRunner.query(`
            ALTER TABLE "cookie" DROP CONSTRAINT "FK_9678dc4bb89042d4fc9ecec3b28"
        `);
    await queryRunner.query(`
            ALTER TABLE "routing_details" DROP CONSTRAINT "FK_480efaaea1f954c90620ff2e6ee"
        `);
    await queryRunner.query(`
            ALTER TABLE "routing_details" DROP CONSTRAINT "FK_d2e6d8dcbb5bb718fbdcb21d2a8"
        `);
    await queryRunner.query(`
            ALTER TABLE "routing_details" DROP CONSTRAINT "FK_9a315f2d23f2e2af2287d00d346"
        `);
    await queryRunner.query(`
            ALTER TABLE "routing_details" DROP CONSTRAINT "FK_e3abf5ec9b487f2e7dc97b8d86a"
        `);
    await queryRunner.query(`
            ALTER TABLE "container" DROP CONSTRAINT "FK_dbbb8c95b47beba7f0fa5ff29bd"
        `);
    await queryRunner.query(`
            ALTER TABLE "container" DROP CONSTRAINT "FK_5093b3f0f6b00b189cfe6bfa7f1"
        `);
    await queryRunner.query(`
            ALTER TABLE "cargo_tracking" DROP CONSTRAINT "FK_421b606776ad38d1158907d81fa"
        `);
    await queryRunner.query(`
            ALTER TABLE "task" DROP CONSTRAINT "FK_8988df3c20ed23453438fe68d83"
        `);
    await queryRunner.query(`
            ALTER TABLE "port" DROP CONSTRAINT "FK_38e31c871a3ed1773f39a5dcb8a"
        `);
    await queryRunner.query(`
            ALTER TABLE "bl_route_delivery_info" DROP CONSTRAINT "FK_3864b71953e85a425e050fe20bc"
        `);
    await queryRunner.query(`
            ALTER TABLE "bl_route_delivery_info" DROP CONSTRAINT "FK_3c0a955e56985374d50931424f7"
        `);
    await queryRunner.query(`
            ALTER TABLE "bl_route_delivery_info" DROP CONSTRAINT "FK_36e7cea564f6c5cd99bdca9dca7"
        `);
    await queryRunner.query(`
            ALTER TABLE "bl_route_delivery_info" DROP CONSTRAINT "FK_3a4e2ffaa15cbabdc63ed4f4361"
        `);
    await queryRunner.query(`
            ALTER TABLE "bl_route_legs" DROP CONSTRAINT "FK_ec12b2b8fd367455d46ce630583"
        `);
    await queryRunner.query(`
            ALTER TABLE "bl_route_legs" DROP CONSTRAINT "FK_a46baae62463da804c3a015b500"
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
            DROP TABLE "device_sensor_status"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_9225be4e9631e7dc0498c27ea0"
        `);
    await queryRunner.query(`
            DROP TABLE "device_fingerprint"
        `);
    await queryRunner.query(`
            DROP TABLE "device_sensor"
        `);
    await queryRunner.query(`
            DROP TABLE "device_perf_bench"
        `);
    await queryRunner.query(`
            DROP TABLE "device_screen"
        `);
    await queryRunner.query(`
            DROP TABLE "device_build"
        `);
    await queryRunner.query(`
            DROP TABLE "device_build_version"
        `);
    await queryRunner.query(`
            DROP TABLE "cookie"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_671324bf91a27587e30e8a59f1"
        `);
    await queryRunner.query(`
            DROP TABLE "vessel"
        `);
    await queryRunner.query(`
            DROP TABLE "routing_details"
        `);
    await queryRunner.query(`
            DROP TABLE "container"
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
            DROP INDEX "public"."IDX_36032fbd3cb0473a27b0c5c3f6"
        `);
    await queryRunner.query(`
            DROP TABLE "container_type"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_9b2099bc798c5ea4ce373f8f1e"
        `);
    await queryRunner.query(`
            DROP TABLE "port"
        `);
    await queryRunner.query(`
            DROP TABLE "bl_route_delivery_info"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_db84873d36b86acfe3dbf36421"
        `);
    await queryRunner.query(`
            DROP TABLE "bl_route_delivery_type"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_dbb90812877f2e18919120a1da"
        `);
    await queryRunner.query(`
            DROP TABLE "port_type"
        `);
    await queryRunner.query(`
            DROP TABLE "bl_route_legs"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_2c5aa339240c0c3ae97fcc9dc4"
        `);
    await queryRunner.query(`
            DROP TABLE "country"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_822fdb2e5e580d61505e386e17"
        `);
    await queryRunner.query(`
            DROP TABLE "routing_status"
        `);
  }
}
