// Item types

export interface Item {
  id: number;
  name: string;
  price: number;
  description?: string;
  labels?: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateItemRequest {
  name: string;
  price: number;
  description?: string;
  labels?: string[];
}

export interface ItemResponse {
  id: number;
  name: string;
  price: number;
  description?: string;
  labels?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface ListItemsParams {
  limit?: number;
  offset?: number;
}

export interface ListItemsResponse {
  items: ItemResponse[];
  total: number;
  limit: number;
  offset: number;
}
