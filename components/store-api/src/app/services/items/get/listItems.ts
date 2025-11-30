import type { ItemResponse, ListItemsParams, ListItemsResponse } from '#app/shared/types/item';
import { Item } from '#app/db/models';

export async function listItems(params: ListItemsParams = {}): Promise<ListItemsResponse> {
  const limit = params.limit || 100;
  const offset = params.offset || 0;

  const { count, rows } = await Item.findAndCountAll({
    limit,
    offset,
    order: [['createdAt', 'DESC']],
  });

  const items: ItemResponse[] = rows.map((item) => ({
    id: item.id,
    name: item.name,
    price: Number(item.price),
    description: item.description,
    labels: item.labels,
    createdAt: item.createdAt.toISOString(),
    updatedAt: item.updatedAt.toISOString(),
  }));

  return {
    items,
    total: count,
    limit,
    offset,
  };
}
