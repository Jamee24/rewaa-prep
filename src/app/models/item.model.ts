export interface Item {
  id: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  createdAt: string;
}

export type CreateItemDto = Omit<Item, 'id' | 'createdAt'>;
export type UpdateItemDto = Partial<CreateItemDto>;
