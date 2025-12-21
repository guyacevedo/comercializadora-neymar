import { PRODUCTS_DATA } from '../../features/products/data/products.data';

export function getProductsId(): string[] {
  return PRODUCTS_DATA.map((product) => product.id);
}
