export type OrderItem = {
  product_id: number;
  product_name: string;
  brand: string;
  quantity: number;
  unit_price: number;
  volume_ml: number;
};

export type OrderUser = {
  name: string;
  phone: string | null;
  address: string | null;
};

export type OrderForm = {
  phone: string;
  address: string;
  detail: string;
};
