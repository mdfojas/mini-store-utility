import type { Request, Response, NextFunction } from 'express';
import { getItem } from '#app/services';
import { ValidationError } from '#app/shared';

export async function getItemById(req: Request, res: Response, next: NextFunction) {
  try {
    const id = parseInt(req.params.id, 10);

    if (isNaN(id)) {
      throw new ValidationError('Invalid item ID');
    }

    const item = await getItem(id);
    
    res.json(item);
  } catch (error) {
    next(error);
  }
}
