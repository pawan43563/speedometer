import { Request, Response } from "express";
import { SimulationService } from "../services/simulation-service.js";

export class SimulationController {
  constructor(private readonly simulationService: SimulationService) {}

  start = (_req: Request, res: Response): void => {
    const response = this.simulationService.start();
    res.status(response.started ? 200 : 409).json(response);
  };

  stop = (_req: Request, res: Response): void => {
    const response = this.simulationService.stop();
    res.status(response.stopped ? 200 : 409).json(response);
  };
}
