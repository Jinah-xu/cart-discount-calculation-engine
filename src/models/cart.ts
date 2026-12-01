export type Category = 'Clothing' | 'Accessories' | 'Electronics';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  category: Category;
  quantity: number;
}

export interface ShoppingCart {
  items: CartItem[];
}