import type { Request, Response, NextFunction } from 'express';
import { listItems } from '#app/services';

export async function listAllItems(req: Request, res: Response, next: NextFunction) {
  try {
    const limit = req.query.limit ? parseInt(req.query.limit as string, 10) : undefined;
    const offset = req.query.offset ? parseInt(req.query.offset as string, 10) : undefined;

    const result = await listItems({ limit, offset });

    res.json(result);
  } catch (error) {
    next(error);
  }
}
