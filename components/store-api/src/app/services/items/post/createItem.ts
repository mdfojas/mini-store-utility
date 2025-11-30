import type { CreateItemRequest, ItemResponse } from '#app/shared/types/item';

export async function createItem(data: CreateItemRequest): Promise<ItemResponse> {
  // Mock: create a new item (in memory, not persisted)
  const newItem = {
    id: Math.floor(Math.random() * 1000), // Random ID for now
    ...data,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  return {
    id: newItem.id,
    name: newItem.name,
    price: newItem.price,
    description: newItem.description,
    labels: newItem.labels,
    pricelistId: newItem.pricelistId,
    createdAt: newItem.createdAt.toISOString(),
    updatedAt: newItem.updatedAt.toISOString(),
  };
}
