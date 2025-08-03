import { ProductsEntity } from './products.entity.js'

export abstract class ProductsRepository {
  // eslint-disable-next-line prettier/prettier
  abstract create(product: ProductsEntity): Promise<ProductsEntity>;
  // eslint-disable-next-line prettier/prettier
  abstract getProducts(): Promise<[] | ProductsEntity[]>;
  // eslint-disable-next-line prettier/prettier
  abstract delete(id: string): Promise<ProductsEntity | void>;

}
