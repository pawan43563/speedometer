import { Database } from "../config/database.js";
import { SpeedReading } from "../types/speed-reading.js";

export class SpeedRepository {
  private readonly pool = Database.getPool();

  async create(deviceId: string, speed: number, timestamp: string): Promise<SpeedReading> {
    const { rows } = await this.pool.query<{
      id: number;
      device_id: string;
      speed: number;
      reading_timestamp: string;
      created_at: string;
    }>(
      `WITH upsert_device AS (
         INSERT INTO devices (device_id)
         VALUES ($1)
         ON CONFLICT (device_id) DO NOTHING
       )
       INSERT INTO speed_readings (device_id, speed, reading_timestamp)
       VALUES ($1, $2, $3::timestamptz)
       RETURNING id, device_id, speed, reading_timestamp, created_at`,
      [deviceId, speed, timestamp]
    );

    const row = rows[0];
    return {
      id: row.id,
      deviceId: row.device_id,
      speed: row.speed,
      timestamp: row.reading_timestamp,
      createdAt: row.created_at
    };
  }

  async getLatest(): Promise<SpeedReading | null> {
    const { rows } = await this.pool.query<{
      id: number;
      device_id: string;
      speed: number;
      reading_timestamp: string;
      created_at: string;
    }>(
      `SELECT id, device_id, speed, reading_timestamp, created_at
       FROM speed_readings
       ORDER BY reading_timestamp DESC
       LIMIT 1`
    );

    if (!rows.length) {
      return null;
    }

    const row = rows[0];
    return {
      id: row.id,
      deviceId: row.device_id,
      speed: row.speed,
      timestamp: row.reading_timestamp,
      createdAt: row.created_at
    };
  }

  async getRecent(limit = 10): Promise<SpeedReading[]> {
    const { rows } = await this.pool.query<{
      id: number;
      device_id: string;
      speed: number;
      reading_timestamp: string;
      created_at: string;
    }>(
      `SELECT id, device_id, speed, reading_timestamp, created_at
       FROM speed_readings
       ORDER BY reading_timestamp DESC
       LIMIT $1`,
      [limit]
    );

    return rows.map((row) => ({
      id: row.id,
      deviceId: row.device_id,
      speed: row.speed,
      timestamp: row.reading_timestamp,
      createdAt: row.created_at
    }));
  }
}
