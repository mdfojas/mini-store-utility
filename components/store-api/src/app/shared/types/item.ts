// Item types

export interface Item {
  id: number;
  name: string;
  price: number;
  description?: string;
  labels?: string[];
  pricelistId: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateItemRequest {
  name: string;
  price: number;
  description?: string;
  labels?: string[];
  pricelistId: number;
}

export interface ItemResponse {
  id: number;
  name: string;
  price: number;
  description?: string;
  labels?: string[];
  pricelistId: number;
  createdAt: string;
  updatedAt: string;
}
