import type { CreateItemRequest, ItemResponse } from '#app/shared/types/item';
import { Item } from '#app/db/models';

export async function createItem(data: CreateItemRequest): Promise<ItemResponse> {
  const item = await Item.create({
    name: data.name,
    price: data.price,
    description: data.description,
    labels: data.labels || [],
  });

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
