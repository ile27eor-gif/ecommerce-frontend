export interface Product {
  id: number | string;
  name: string;
  slug?: string;
  description?: string;
  price: number;
  stock?: number;
  image_url?: string;
  category?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderItem {
  product_id: number | string;
  name?: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: number | string;
  status: string;
  total: number;
  created_at?: string;
  items?: OrderItem[];
}

export interface AuthResponse {
  token?: string;
  access_token?: string;
  data?: {
    token?: string;
    access_token?: string;
  };
  message?: string;
}