export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  regular_price: number;
  discount_price: number;
  image_url: string;
  stock: number;
  sku: string;
  created_at: string;
}

export interface Country {
  id: string;
  name: string;
  code: string;
  flag: string;
  whatsapp_number: string;
  currency: string;
  is_active: boolean;
  created_at: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
