import { ProductsEntity } from './products.entity.js'

export class Product implements ProductsEntity {
  public name: string

  constructor(product: ProductsEntity) {
    this.name = product.name
  }
}
