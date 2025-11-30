import type { ItemResponse } from '#app/shared/types/item';
import { NotFoundError } from '#app/shared/errors';

// Mock data for now
const mockItem = {
  id: 1,
  name: 'Laptop',
  price: 999.99,
  description: 'Dell XPS 15',
  labels: ['electronics', 'computers'],
  pricelistId: 1,
  createdAt: new Date('2025-11-30T10:00:00Z'),
  updatedAt: new Date('2025-11-30T10:00:00Z'),
};

export async function getItem(id: number): Promise<ItemResponse> {
  // Mock: always return the same item if id is 1
  if (id === 1) {
    return {
      id: mockItem.id,
      name: mockItem.name,
      price: mockItem.price,
      description: mockItem.description,
      labels: mockItem.labels,
      pricelistId: mockItem.pricelistId,
      createdAt: mockItem.createdAt.toISOString(),
      updatedAt: mockItem.updatedAt.toISOString(),
    };
  }
  
  throw new NotFoundError(`Item with id ${id} not found`, { itemId: id });
}
