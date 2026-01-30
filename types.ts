
export enum UserRole {
  CUSTOMER = 'CUSTOMER',
  MERCHANT = 'MERCHANT'
}

export enum OrderStatus {
  PENDING = 'Pending',
  ACCEPTED = 'Accepted',
  DELIVERED = 'Delivered',
  CANCELLED = 'Cancelled'
}

export interface Product {
  id: string;
  name: string;
  banglaName: string;
  price: number;
  stock: number;
  unit: string;
  image: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  mobile: string;
  address: string;
  note?: string;
  items: CartItem[];
  totalAmount: number;
  status: OrderStatus;
  createdAt: string;
  paymentMethod: 'COD';
  user_id?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface Profile {
  id: string;
  full_name: string;
  email: string;
  role: UserRole;
  created_at: string;
}

export type View = 'LOGIN' | 'REGISTER' | 'DASHBOARD' | 'PRODUCTS' | 'CART' | 'ORDERS' | 'INVENTORY' | 'ANALYTICS' | 'ORDER_SUCCESS' | 'CUSTOMERS';
