
export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  category: 'Sneakers' | 'Heels' | 'Boots' | 'Flats' | 'Sandals';
  image: string;
  rating: number;
  reviews: number;
  soldCount: string;
  discount: number;
  description: string;
  isFlashSale?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}
