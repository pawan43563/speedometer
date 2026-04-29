import { Request, Response } from "express";
import { SpeedService } from "../services/speed-service.js";

export class SpeedController {
  constructor(private readonly speedService: SpeedService) {}

  health = (_req: Request, res: Response): void => {
    res.json({ status: "ok", service: "speedometer-backend" });
  };

  history = async (req: Request, res: Response): Promise<void> => {
    const rawLimit = req.query.limit;
    const parsedLimit = Number(rawLimit);
    const limit =
      Number.isInteger(parsedLimit) && parsedLimit > 0
        ? Math.min(parsedLimit, 100) // safety cap
        : 10; // default limit
    const history = await this.speedService.getHistory(limit);
    res.json(history);
  };
}
