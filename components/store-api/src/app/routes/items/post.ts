import type { Request, Response, NextFunction } from 'express';
import { createItem as createItemService } from '#app/services';
import { ValidationError } from '#app/shared';

export async function createItem(req: Request, res: Response, next: NextFunction) {
  try {
    const { name, price, description, labels, pricelistId } = req.body;

    // Basic validation
    if (!name || !price || !pricelistId) {
      throw new ValidationError('Missing required fields: name, price, pricelistId', {
        fields: { name, price, pricelistId },
      });
    }

    const item = await createItemService({
      name,
      price,
      description,
      labels,
      pricelistId,
    });

    res.status(201).json(item);
  } catch (error) {
    next(error);
  }
}
