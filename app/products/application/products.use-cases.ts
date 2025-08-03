import { inject } from '@adonisjs/core'
import { ProductsRepository } from '../domain/products.repository.js'
import { ProductsEntity } from '../domain/products.entity.js'
import { Product } from '../domain/products.value.js'

@inject()
export class ProductUseCases {
  constructor(private readonly productsRepository: ProductsRepository) {}

  public create = async (product: ProductsEntity) => {
    const newProduct = new Product(product)
    return await this.productsRepository.create(newProduct)
  }
  public getProducts = async () => {
    return await this.productsRepository.getProducts()
  }
  public delete = async (id: string) => {
    return await this.productsRepository.delete(id)
  }
}
