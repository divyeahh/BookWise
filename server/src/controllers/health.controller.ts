import { Request, Response } from "express";
import { getHealthStatus } from "../services/health.services.js";

export const gethealth = (req: Request, res: Response) => {
    const healthStatus = getHealthStatus();

    res.status(200).json(healthStatus);
}