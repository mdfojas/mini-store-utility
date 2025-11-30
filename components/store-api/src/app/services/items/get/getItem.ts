import type { ItemResponse } from '#app/shared/types/item';
import { NotFoundError } from '#app/shared/errors';
import { Item } from '#app/db/models';

export async function getItem(id: number): Promise<ItemResponse> {
  const item = await Item.findByPk(id);

  if (!item) {
    throw new NotFoundError(`Item with id ${id} not found`, { itemId: id });
  }

  return {
    id: item.id,
    name: item.name,
    price: Number(item.price),
    description: item.description,
    labels: item.labels,
    createdAt: item.createdAt.toISOString(),
    updatedAt: item.updatedAt.toISOString(),
  };
}
