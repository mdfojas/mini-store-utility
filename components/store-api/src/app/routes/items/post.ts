import type { Request, Response, NextFunction } from 'express';
import { createItem as createItemService } from '#app/services';
import { ValidationError } from '#app/shared';

export async function createItem(req: Request, res: Response, next: NextFunction) {
  try {
    const { name, price, description, labels } = req.body;

    // Basic validation
    if (!name || !price) {
      throw new ValidationError('Missing required fields: name, price', {
        fields: { name, price },
      });
    }

    const item = await createItemService({
      name,
      price,
      description,
      labels,
    });

    res.status(201).json(item);
  } catch (error) {
    next(error);
  }
}
