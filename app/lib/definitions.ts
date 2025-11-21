// This file contains type definitions for your data.
// It describes the shape of the data, and what data type each property should accept.
// For simplicity of teaching, we're manually defining these types.
// However, these types are generated automatically if you're using an ORM such as Prisma.
export type User = {
  id: string;
  name: string;
  email: string;
  password: string;
};

export type CustomerStatus = 'hot' | 'warm' | 'cool' | 'cold';

export type Customer = {
  id: string;
  name: string;
  phone: string;
  address: string;
  transaction_frequency: number; 
  total_spent: number;          
};

export type StockStatus = 'aman' | 'rendah' | 'kritis';

export type Stock = {
  id: string;
  name: string;
  unit: 'gram' | 'ml' | 'pcs' | 'lembar';
  stock: number;
  min_stock: number;
  price_per_unit: number;
  supplier: string;
};

export type RecipeItem = {
  stock_id: string;
  stock_name: string;
  unit: string;
  amount_needed: number;
};

export type Menu = {
  id: string;
  name: string;
  description: string;
  price: number;
  sold_count: number;
  is_deleted: boolean;
  recipes?: RecipeItem[]; 
};

export type TransactionItem = {
  menu_name: string;
  quantity: number;
  price: number;
  subtotal: number;
};

export type Transaction = {
  id: string;
  customer_name: string; 
  total_amount: number;
  date: string; 
  items?: TransactionItem[]; 
};