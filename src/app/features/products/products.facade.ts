import { Injectable, signal } from '@angular/core';
import { Product } from '../../core/models/product.model';
import { PRODUCTS_DATA } from './data/products.data';

@Injectable({
  providedIn: 'root',
})
export class ProductsFacade {
  private readonly _products = signal<Product[]>(PRODUCTS_DATA);
  public readonly products = this._products.asReadonly();

  public getProductsById(id: string): Product | undefined {
    const products = this.products().find((product) => product.id === id);
    return products;
  }
}
