import type { Product } from "./types";

export const catalogLink = (group?: string, category?: string): string => {
  const params = new URLSearchParams();
  if (group) params.set("group", group);
  if (category) params.set("category", category);
  const query = params.toString();
  return query ? `/catalog?${query}` : "/catalog";
};

// Український номер: 0XXXXXXXXX або +380XXXXXXXXX, дозволені пробіли, дужки й дефіси
export const isValidPhone = (phone: string): boolean =>
  /^(\+?38)?0\d{9}$/.test(phone.replace(/[\s()-]/g, ""));

export const getFinalPrice = (product: Product): number =>
  product.onSale && product.discount
    ? Math.round(product.price * (1 - product.discount / 100))
    : product.price;
