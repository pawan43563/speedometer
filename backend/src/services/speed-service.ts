import { SpeedRepository } from "../repositories/speed-repository.js";
import { SpeedReading } from "../types/speed-reading.js";

export class SpeedService {
  constructor(private readonly repository: SpeedRepository) {}

  saveReading(deviceId: string, speed: number, timestamp: string): Promise<SpeedReading> {
    return this.repository.create(deviceId, speed, timestamp);
  }

  getLatest(): Promise<SpeedReading | null> {
    return this.repository.getLatest();
  }

  getHistory(limit = 10): Promise<SpeedReading[]> {
    return this.repository.getRecent(limit);
  }
}
