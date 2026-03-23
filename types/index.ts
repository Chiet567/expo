export interface Product {
  id: string;
  created_at: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  category: string;
  image_url: string | null;
  user_id: string;
}

export interface Animal {
  id: string;
  created_at: string;
  name: string;
  species: string;
  breed: string;
  age: number;
  health_status: 'excellent' | 'good' | 'fair' | 'poor';
  image_url: string | null;
  notes: string;
  user_id: string;
}