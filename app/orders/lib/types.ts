export type OrderItem = {
  product_id: number;
  product_name: string;
  brand: string;
  quantity: number;
  unit_price: number;
  volume_ml: number;
  image_url: string | null;
};

export type OrderUser = {
  name: string;
  phone: string | null;
  address: string | null;
  address_detail: string;
};

export type OrderForm = {
  name: string;
  phone: string;
  address: string;
  address_detail: string;
};
