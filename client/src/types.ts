export interface Product {
  id: number;
  name: string;
  group: string;
  category: string;
  price: number;
  onSale: boolean;
  discount: number;
  isNew: boolean;
  inStock: boolean;
  image: string;
  description: string;
  fullDescription: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export type DeliveryMethod = "nova" | "courier" | "pickup";
export type PaymentMethod = "cash" | "card";

export interface Customer {
  name: string;
  phone: string;
  email: string;
  delivery: DeliveryMethod;
  city: string;
  address: string;
  payment: PaymentMethod;
  comment: string;
}

// Ціна зі знижкою на момент покупки, тому це не повна копія товару
export interface OrderItem {
  id: number;
  name: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  date: string;
  items: OrderItem[];
  subtotal: number;
  total: number;
  deliveryCost: number;
  customer: Customer;
}
