import { Pool } from "pg";
import { env } from "./env.js";

class Database {
  private static instance: Pool;

  static getPool(): Pool {
    if (!Database.instance) {
      Database.instance = new Pool({ connectionString: env.databaseUrl });
    }
    return Database.instance;
  }
}

export async function initializeDatabase(): Promise<void> {
  const pool = Database.getPool();
  await pool.query(`
    CREATE TABLE IF NOT EXISTS devices (
      id SERIAL PRIMARY KEY,
      device_id VARCHAR(64) UNIQUE NOT NULL,
      display_name VARCHAR(128),
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS speed_readings (
      id SERIAL PRIMARY KEY,
      device_id VARCHAR(64) NOT NULL REFERENCES devices(device_id),
      speed INTEGER NOT NULL CHECK (speed >= 0),
      reading_timestamp TIMESTAMPTZ NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    INSERT INTO devices (device_id, display_name)
    VALUES ('robot-01', 'Robot 01')
    ON CONFLICT (device_id) DO NOTHING;

    UPDATE speed_readings
    SET device_id = 'robot-01'
    WHERE device_id IS NULL;

    DO $$
    BEGIN
      IF NOT EXISTS (
        SELECT 1
        FROM pg_constraint
        WHERE conname = 'speed_readings_device_id_fkey'

      ) THEN
        ALTER TABLE speed_readings
        ADD CONSTRAINT speed_readings_device_id_fkey
        FOREIGN KEY (device_id) REFERENCES devices(device_id);
      END IF;
    END $$;

    CREATE INDEX IF NOT EXISTS idx_speed_readings_device_ts
    ON speed_readings (device_id, reading_timestamp DESC);
  `);
}

export { Database };
